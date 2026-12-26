(function () {
  var NS = (window.SIMKlinik = window.SIMKlinik || {});
  NS.views = NS.views || {};

  var searchTerm = '';

  NS.views.pasienList = function (container, ctx) {
    var role = ctx.role || NS.store.getSession().role;
    var basePath = role === 'karyawan' ? '/karyawan/pasien' : '/admin/pasien';
    var list = NS.store.getData().pasien;

    var filtered = list.filter(function (p) {
      if (!searchTerm) return true;
      var q = searchTerm.toLowerCase();
      return (
        p.nama_lengkap.toLowerCase().indexOf(q) >= 0 ||
        String(p.nik).toLowerCase().indexOf(q) >= 0 ||
        String(p.no_rekam_medis).toLowerCase().indexOf(q) >= 0
      );
    });

    var rows = filtered.map(function (p) {
      return (
        '<tr>' +
          '<td class="font-mono text-sm">' + NS.escapeHtml(p.no_rekam_medis) + '</td>' +
          '<td class="font-mono text-sm text-muted">' + NS.escapeHtml(p.nik) + '</td>' +
          '<td class="font-medium">' + NS.escapeHtml(p.nama_lengkap) + '</td>' +
          '<td>' + NS.escapeHtml(p.no_telepon || '-') + '</td>' +
          '<td>' + NS.escapeHtml(p.tanggal_lahir ? NS.formatTanggalShort(p.tanggal_lahir) : '-') + '</td>' +
          '<td>' + (p.jenis_kelamin === 'L' ? 'Laki-laki' : 'Perempuan') + '</td>' +
          '<td class="text-right"><button type="button" class="btn btn-sm btn-ghost" data-view-pasien="' + p.id + '">' + NS.icon('eye', 14) + ' Detail</button></td>' +
        '</tr>'
      );
    }).join('');

    container.innerHTML =
      '<div class="page-container">' +
        '<div class="page-header">' +
          '<h1 class="page-title">Daftar Pasien</h1>' +
          '<button type="button" class="btn btn-primary btn-sm" id="btn-add-pasien">' + NS.icon('user-plus', 14) + ' Tambah Pasien</button>' +
        '</div>' +
        '<div class="card">' +
          '<div class="card-header">' +
            '<h2 class="card-title">Total: ' + filtered.length + ' pasien</h2>' +
            '<div class="input-with-icon" style="width:min(280px, 100%)">' +
              '<span class="input-icon-prefix">' + NS.icon('search', 15) + '</span>' +
              '<input id="pasien-filter-input" class="input input-icon-left" type="text" placeholder="Cari nama / NIK / No. RM..." value="' + NS.escapeHtml(searchTerm) + '">' +
            '</div>' +
          '</div>' +
          '<div class="table-wrap">' +
            '<table class="data-table">' +
              '<thead><tr><th>No. RM</th><th>NIK</th><th>Nama</th><th>Telepon</th><th>Tgl Lahir</th><th>JK</th><th class="text-right">Aksi</th></tr></thead>' +
              '<tbody>' + (rows || '<tr><td colspan="7" class="text-center text-muted" style="padding:32px">Tidak ada data pasien</td></tr>') + '</tbody>' +
            '</table>' +
          '</div>' +
        '</div>' +
      '</div>';

    var inp = container.querySelector('#pasien-filter-input');
    inp.addEventListener('input', function () {
      searchTerm = inp.value;
      var cursorPos = inp.selectionStart;
      NS.render();
      var nextInp = document.querySelector('#pasien-filter-input');
      if (nextInp) { nextInp.focus(); try { nextInp.setSelectionRange(cursorPos, cursorPos); } catch (e) {} }
    });

    container.querySelector('#btn-add-pasien').addEventListener('click', function () {
      NS.navigate((role === 'karyawan' ? '/karyawan' : '/admin') + '/pendaftaran/buat/pasienbaru');
    });

    container.querySelectorAll('[data-view-pasien]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        NS.navigate(basePath + '/view?id=' + btn.getAttribute('data-view-pasien'));
      });
    });
  };

  NS.views.pasienDetail = function (container, ctx) {
    var role = ctx.role || NS.store.getSession().role;
    var backHref = role === 'karyawan' ? '/karyawan/pasien' : '/admin/pasien';
    var id = Number(ctx.query.id);
    var data = NS.store.getData();
    var p = data.pasien.find(function (x) { return x.id === id; });

    if (!p) {
      container.innerHTML = '<div class="page-container"><button type="button" class="btn btn-ghost btn-sm" id="pas-back-btn">' + NS.icon('arrow-left', 14) + ' Kembali</button><div class="alert alert-danger">Pasien tidak ditemukan.</div></div>';
      container.querySelector('#pas-back-btn').addEventListener('click', function () { NS.navigate(backHref); });
      return;
    }

    var historyRows = [];
    data.antrian.filter(function (a) { return a.id_pasien === p.id; }).forEach(function (a) {
      var inv = data.invoices.find(function (i) { return Number(i.id_pendaftaran) === a.id; });
      historyRows.push({
        tanggal: a.created_at, no_antrian: a.no_antrian, dokter: a.nama_dokter,
        layanan: a.nama_layanan, keluhan: a.keluhan_utama, status: a.status,
        total: inv ? inv.total : null
      });
    });
    data.invoices.filter(function (i) { return !i.id_pendaftaran && i.nama_pasien === p.nama_lengkap; }).forEach(function (i) {
      historyRows.push({
        tanggal: i.created_at, no_antrian: '-', dokter: i.nama_dokter,
        layanan: (i.items && i.items[0]) ? i.items[0].nama_item : '-', keluhan: '-',
        status: i.status, total: i.total
      });
    });

    var hHtml = historyRows.map(function (h) {
      return (
        '<tr>' +
          '<td class="text-sm">' + NS.escapeHtml(NS.formatTanggalWaktu(h.tanggal)) + '</td>' +
          '<td class="font-mono">' + NS.escapeHtml(h.no_antrian) + '</td>' +
          '<td>' + NS.escapeHtml(h.dokter || '-') + '</td>' +
          '<td>' + NS.escapeHtml(h.layanan || '-') + '</td>' +
          '<td class="text-sm text-muted" style="max-width:200px">' + NS.escapeHtml(h.keluhan || '-') + '</td>' +
          '<td>' + NS.ui.statusBadge(h.status) + '</td>' +
          '<td class="text-right font-semibold">' + (h.total !== null ? NS.formatRupiah(h.total) : '-') + '</td>' +
        '</tr>'
      );
    }).join('');

    container.innerHTML =
      '<div class="page-container">' +
        '<div class="page-header">' +
          '<div class="flex items-center gap-3">' +
            '<button type="button" class="btn btn-ghost btn-icon" id="pas-back-btn">' + NS.icon('arrow-left', 18) + '</button>' +
            '<div><h1 class="page-title">Detail Pasien</h1><p class="page-subtitle">' + NS.escapeHtml(p.nama_lengkap) + ' · <span class="font-mono">' + NS.escapeHtml(p.no_rekam_medis) + '</span></p></div>' +
          '</div>' +
        '</div>' +
        '<div class="grid-2">' +
          '<div class="card"><div class="card-header"><h2 class="card-title">Informasi Pribadi</h2></div><div class="card-body">' +
            '<div class="info-row"><span class="info-label">NIK</span><span class="info-value font-mono">' + NS.escapeHtml(p.nik) + '</span></div>' +
            '<div class="info-row"><span class="info-label">Nama Lengkap</span><span class="info-value">' + NS.escapeHtml(p.nama_lengkap) + '</span></div>' +
            '<div class="info-row"><span class="info-label">Tempat, Tgl Lahir</span><span class="info-value">' + NS.escapeHtml((p.tempat_lahir || '-') + ', ' + (p.tanggal_lahir ? NS.formatTanggal(p.tanggal_lahir) : '-')) + '</span></div>' +
            '<div class="info-row"><span class="info-label">Jenis Kelamin</span><span class="info-value">' + (p.jenis_kelamin === 'L' ? 'Laki-laki' : 'Perempuan') + '</span></div>' +
            '<div class="info-row"><span class="info-label">Alamat</span><span class="info-value">' + NS.escapeHtml(p.alamat || '-') + '</span></div>' +
            '<div class="info-row"><span class="info-label">No. Telepon</span><span class="info-value">' + NS.escapeHtml(p.no_telepon || '-') + '</span></div>' +
            '<div class="info-row"><span class="info-label">No. WhatsApp</span><span class="info-value">' + NS.escapeHtml(p.no_whatsapp || '-') + '</span></div>' +
          '</div></div>' +
          '<div class="card"><div class="card-header"><h2 class="card-title">Informasi Medis</h2></div><div class="card-body">' +
            '<div class="info-row"><span class="info-label">Golongan Darah</span><span class="info-value">' + NS.escapeHtml(p.golongan_darah || '-') + '</span></div>' +
            '<div class="info-row"><span class="info-label">Alergi</span><span class="info-value ' + (p.alergi && p.alergi !== 'Tidak ada' ? 'text-red font-semibold' : '') + '">' + NS.escapeHtml(p.alergi || '-') + '</span></div>' +
            '<div class="info-row"><span class="info-label">Catatan Kulit</span><span class="info-value">' + NS.escapeHtml(p.catatan_kulit || '-') + '</span></div>' +
          '</div></div>' +
        '</div>' +
        '<div class="card">' +
          '<div class="card-header"><h2 class="card-title">Riwayat Kunjungan</h2></div>' +
          '<div class="table-wrap"><table class="data-table">' +
            '<thead><tr><th>Tanggal</th><th>No. Antrian</th><th>Dokter</th><th>Layanan</th><th>Keluhan</th><th>Status</th><th class="text-right">Total</th></tr></thead>' +
            '<tbody>' + (hHtml || '<tr><td colspan="7" class="text-center text-muted" style="padding:28px">Belum ada riwayat kunjungan</td></tr>') + '</tbody>' +
          '</table></div>' +
        '</div>' +
      '</div>';

    container.querySelector('#pas-back-btn').addEventListener('click', function () { NS.navigate(backHref); });
  };
})();
