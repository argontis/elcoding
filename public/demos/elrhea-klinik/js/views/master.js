(function () {
  var NS = (window.SIMKlinik = window.SIMKlinik || {});
  NS.views = NS.views || {};

  var filterState = { layanan: 'aktif', produk: 'aktif', paket: 'aktif' };

  NS.views.pengguna = function (container) {
    var list = NS.store.getData().pengguna;
    var active = list.filter(function (u) { return u.is_aktif === 1; });
    var inactive = list.filter(function (u) { return u.is_aktif === 0; });

    function rowHtml(u) {
      return (
        '<tr>' +
          '<td class="font-medium">' + NS.escapeHtml(u.nama_lengkap) + '</td>' +
          '<td class="font-mono text-sm">' + NS.escapeHtml(u.username) + '</td>' +
          '<td><span class="badge badge-emerald">' + NS.escapeHtml(NS.getRoleLabel(u.role)) + '</span></td>' +
          '<td>' + NS.ui.statusBadge(u.is_aktif ? 'aktif' : 'nonaktif') + '</td>' +
          '<td class="text-right">' +
            '<button type="button" class="btn btn-sm btn-ghost" data-toggle-user="' + u.id + '">' +
              NS.icon(u.is_aktif ? 'toggle-right' : 'toggle-left', 16) + (u.is_aktif ? ' Nonaktifkan' : ' Aktifkan') +
            '</button>' +
          '</td>' +
        '</tr>'
      );
    }

    container.innerHTML =
      '<div class="page-container">' +
        '<div class="page-header">' +
          '<h1 class="page-title">Manajemen Pengguna</h1>' +
          '<button type="button" class="btn btn-primary btn-sm" id="btn-add-user">' + NS.icon('plus', 14) + ' Tambah Pengguna</button>' +
        '</div>' +
        '<div class="card"><div class="card-header"><h2 class="card-title">Pengguna Aktif (' + active.length + ')</h2></div><div class="table-wrap"><table class="data-table"><thead><tr><th>Nama Lengkap</th><th>Username</th><th>Role</th><th>Status</th><th class="text-right">Aksi</th></tr></thead><tbody>' + active.map(rowHtml).join('') + '</tbody></table></div></div>' +
        '<div class="card"><div class="card-header"><h2 class="card-title">Pengguna Nonaktif (' + inactive.length + ')</h2></div><div class="table-wrap"><table class="data-table"><thead><tr><th>Nama Lengkap</th><th>Username</th><th>Role</th><th>Status</th><th class="text-right">Aksi</th></tr></thead><tbody>' + (inactive.map(rowHtml).join('') || '<tr><td colspan="5" class="text-center text-muted" style="padding:20px">Tidak ada pengguna nonaktif</td></tr>') + '</tbody></table></div></div>' +
      '</div>';

    container.querySelector('#btn-add-user').addEventListener('click', function () {
      NS.ui.openModal({
        title: 'Tambah Pengguna Baru',
        size: 'sm',
        bodyHtml:
          '<form id="user-form" class="flex flex-col gap-3">' +
            '<div class="form-group"><label class="form-label">Nama Lengkap</label><input name="nama_lengkap" class="input" required></div>' +
            '<div class="form-group"><label class="form-label">Username</label><input name="username" class="input" required></div>' +
            '<div class="form-group"><label class="form-label">Role</label><select name="role" class="select"><option value="karyawan">Karyawan</option><option value="kasir">Kasir</option><option value="dokter">Dokter</option><option value="admin">Admin</option></select></div>' +
          '</form>',
        footerHtml: '<button type="button" class="btn btn-outline" data-modal-close>Batal</button><button type="submit" form="user-form" class="btn btn-primary">Simpan</button>',
        onMount: function (dlg) {
          dlg.querySelector('#user-form').addEventListener('submit', function (e) {
            e.preventDefault();
            var fd = new FormData(e.target);
            NS.store.upsertMaster('pengguna', { nama_lengkap: fd.get('nama_lengkap'), username: fd.get('username'), role: fd.get('role'), password: 'password', is_aktif: 1 });
            NS.ui.closeModal(); NS.ui.toast('Pengguna ditambahkan', 'success'); NS.render();
          });
        }
      });
    });

    container.querySelectorAll('[data-toggle-user]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var u = list.find(function (x) { return x.id === Number(btn.getAttribute('data-toggle-user')); });
        if (u) { u.is_aktif = u.is_aktif ? 0 : 1; NS.store.upsertMaster('pengguna', u); NS.ui.toast('Status pengguna diperbarui', 'info'); NS.render(); }
      });
    });
  };

  NS.views.dokter = function (container) {
    var data = NS.store.getData();
    var rows = data.dokter.map(function (d) {
      return (
        '<tr>' +
          '<td class="font-medium">' + NS.escapeHtml(d.nama_lengkap) + '</td>' +
          '<td>' + NS.escapeHtml(d.nama_spesialisasi) + '</td>' +
          '<td class="font-mono text-sm">' + NS.escapeHtml(d.no_sip) + '</td>' +
          '<td>' + NS.ui.statusBadge(d.is_aktif ? 'aktif' : 'nonaktif') + '</td>' +
          '<td class="text-right"><button type="button" class="btn btn-sm btn-ghost" data-toggle-dok="' + d.id + '">' + (d.is_aktif ? 'Nonaktifkan' : 'Aktifkan') + '</button></td>' +
        '</tr>'
      );
    }).join('');

    container.innerHTML =
      '<div class="page-container">' +
        '<div class="page-header"><h1 class="page-title">Manajemen Dokter</h1><button type="button" class="btn btn-primary btn-sm" id="btn-add-dok">' + NS.icon('plus', 14) + ' Tambah Dokter</button></div>' +
        '<div class="card"><div class="table-wrap"><table class="data-table"><thead><tr><th>Nama Dokter</th><th>Spesialisasi</th><th>No. SIP</th><th>Status</th><th class="text-right">Aksi</th></tr></thead><tbody>' + rows + '</tbody></table></div></div>' +
      '</div>';

    container.querySelector('#btn-add-dok').addEventListener('click', function () {
      var spOpts = data.spesialisasi.map(function (s) { return '<option value="' + s.id + '">' + NS.escapeHtml(s.nama_spesialisasi) + '</option>'; }).join('');
      NS.ui.openModal({
        title: 'Tambah Dokter', size: 'sm',
        bodyHtml: '<form id="dok-form" class="flex flex-col gap-3"><div class="form-group"><label class="form-label">Nama Lengkap</label><input name="nama_lengkap" class="input" placeholder="dr. ..." required></div><div class="form-group"><label class="form-label">Spesialisasi</label><select name="id_spesialisasi" class="select">' + spOpts + '</select></div><div class="form-group"><label class="form-label">No. SIP</label><input name="no_sip" class="input font-mono" required></div></form>',
        footerHtml: '<button type="button" class="btn btn-outline" data-modal-close>Batal</button><button type="submit" form="dok-form" class="btn btn-primary">Simpan</button>',
        onMount: function (dlg) {
          dlg.querySelector('#dok-form').addEventListener('submit', function (e) {
            e.preventDefault();
            var fd = new FormData(e.target);
            var sp = data.spesialisasi.find(function (s) { return s.id === Number(fd.get('id_spesialisasi')); });
            NS.store.upsertMaster('dokter', { nama_lengkap: fd.get('nama_lengkap'), id_spesialisasi: Number(fd.get('id_spesialisasi')), nama_spesialisasi: sp ? sp.nama_spesialisasi : '-', no_sip: fd.get('no_sip'), is_aktif: 1 });
            NS.ui.closeModal(); NS.ui.toast('Dokter berhasil ditambahkan', 'success'); NS.render();
          });
        }
      });
    });

    container.querySelectorAll('[data-toggle-dok]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var d = data.dokter.find(function (x) { return x.id === Number(btn.getAttribute('data-toggle-dok')); });
        if (d) { d.is_aktif = d.is_aktif ? 0 : 1; NS.store.upsertMaster('dokter', d); NS.ui.toast('Status dokter diperbarui', 'info'); NS.render(); }
      });
    });
  };

  NS.views.spesialisasi = function (container) {
    var list = NS.store.getData().spesialisasi;
    container.innerHTML =
      '<div class="page-container">' +
        '<div class="page-header"><h1 class="page-title">Spesialisasi Dokter</h1><button type="button" class="btn btn-primary btn-sm" id="btn-add-sp">' + NS.icon('plus', 14) + ' Tambah Spesialisasi</button></div>' +
        '<div class="card"><div class="table-wrap"><table class="data-table"><thead><tr><th>ID</th><th>Nama Spesialisasi</th><th class="text-right">Aksi</th></tr></thead><tbody>' +
          list.map(function (s) { return '<tr><td class="font-mono text-sm">#' + s.id + '</td><td class="font-medium">' + NS.escapeHtml(s.nama_spesialisasi) + '</td><td class="text-right"><button type="button" class="btn btn-sm btn-ghost" data-edit-sp="' + s.id + '">' + NS.icon('pencil', 14) + ' Edit</button></td></tr>'; }).join('') +
        '</tbody></table></div></div>' +
      '</div>';

    function openSpModal(item) {
      NS.ui.openModal({
        title: item ? 'Edit Spesialisasi' : 'Tambah Spesialisasi', size: 'sm',
        bodyHtml: '<form id="sp-form"><div class="form-group"><label class="form-label">Nama Spesialisasi</label><input name="nama_spesialisasi" class="input" value="' + NS.escapeHtml(item ? item.nama_spesialisasi : '') + '" required></div></form>',
        footerHtml: '<button type="button" class="btn btn-outline" data-modal-close>Batal</button><button type="submit" form="sp-form" class="btn btn-primary">Simpan</button>',
        onMount: function (dlg) {
          dlg.querySelector('#sp-form').addEventListener('submit', function (e) {
            e.preventDefault();
            NS.store.upsertMaster('spesialisasi', { id: item ? item.id : null, nama_spesialisasi: new FormData(e.target).get('nama_spesialisasi') });
            NS.ui.closeModal(); NS.ui.toast('Spesialisasi disimpan', 'success'); NS.render();
          });
        }
      });
    }
    container.querySelector('#btn-add-sp').addEventListener('click', function () { openSpModal(null); });
    container.querySelectorAll('[data-edit-sp]').forEach(function (btn) {
      btn.addEventListener('click', function () { openSpModal(list.find(function (s) { return s.id === Number(btn.getAttribute('data-edit-sp')); })); });
    });
  };

  NS.views.layanan = function (container, ctx) {
    var readOnly = !!ctx.readOnly;
    var f = readOnly ? 'aktif' : filterState.layanan;
    var list = NS.store.getData().layanan.filter(function (l) { return f === 'aktif' ? l.is_aktif === 1 : l.is_aktif === 0; });

    container.innerHTML =
      '<div class="page-container">' +
        '<div class="page-header">' +
          '<h1 class="page-title">' + (readOnly ? 'Katalog Layanan' : 'Manajemen Layanan') + '</h1>' +
          (!readOnly
            ? '<div class="flex gap-2"><button type="button" class="btn btn-outline btn-sm" id="toggle-lay-filter">' + NS.icon('history', 14) + (f === 'aktif' ? ' Riwayat Nonaktif' : ' Kembali ke Aktif') + '</button><button type="button" class="btn btn-primary btn-sm" id="btn-add-lay">' + NS.icon('plus', 14) + ' Tambah Layanan</button></div>'
            : '') +
        '</div>' +
        '<div class="card"><div class="table-wrap"><table class="data-table"><thead><tr><th>Nama Layanan</th><th>Kategori</th><th class="text-right">Harga</th><th class="text-center">Durasi</th><th>Status</th>' + (!readOnly ? '<th class="text-right">Aksi</th>' : '') + '</tr></thead><tbody>' +
          (list.map(function (l) {
            return '<tr><td class="font-medium">' + NS.escapeHtml(l.nama_layanan) + '</td><td>' + NS.escapeHtml(NS.getKategoriLabel(l.kategori)) + '</td><td class="text-right font-semibold">' + NS.formatRupiah(l.harga) + '</td><td class="text-center">' + l.durasi_menit + ' mnt</td><td>' + NS.ui.statusBadge(l.is_aktif ? 'aktif' : 'nonaktif') + '</td>' +
              (!readOnly ? '<td class="text-right"><button type="button" class="btn btn-sm btn-ghost" data-toggle-lay="' + l.id + '">' + (l.is_aktif ? 'Nonaktifkan' : 'Aktifkan') + '</button></td>' : '') + '</tr>';
          }).join('') || '<tr><td colspan="6" class="text-center text-muted" style="padding:24px">Tidak ada data</td></tr>') +
        '</tbody></table></div></div>' +
      '</div>';

    var tf = container.querySelector('#toggle-lay-filter');
    if (tf) tf.addEventListener('click', function () { filterState.layanan = f === 'aktif' ? 'nonaktif' : 'aktif'; NS.render(); });

    var ab = container.querySelector('#btn-add-lay');
    if (ab) ab.addEventListener('click', function () {
      NS.ui.openModal({
        title: 'Tambah Layanan Baru', size: 'sm',
        bodyHtml: '<form id="lay-form" class="flex flex-col gap-3"><div class="form-group"><label class="form-label">Nama Layanan</label><input name="nama_layanan" class="input" required></div><div class="form-group"><label class="form-label">Kategori</label><select name="kategori" class="select"><option value="kecantikan">Kecantikan</option><option value="medis">Medis</option><option value="konsultasi">Konsultasi</option></select></div><div class="grid-2"><div class="form-group"><label class="form-label">Harga (Rp)</label><input name="harga" type="number" class="input" required></div><div class="form-group"><label class="form-label">Durasi (menit)</label><input name="durasi_menit" type="number" value="30" class="input" required></div></div></form>',
        footerHtml: '<button type="button" class="btn btn-outline" data-modal-close>Batal</button><button type="submit" form="lay-form" class="btn btn-primary">Simpan</button>',
        onMount: function (dlg) {
          dlg.querySelector('#lay-form').addEventListener('submit', function (e) {
            e.preventDefault();
            var fd = new FormData(e.target);
            NS.store.upsertMaster('layanan', { nama_layanan: fd.get('nama_layanan'), kategori: fd.get('kategori'), harga: Number(fd.get('harga')), durasi_menit: Number(fd.get('durasi_menit')), is_aktif: 1 });
            NS.ui.closeModal(); NS.ui.toast('Layanan berhasil ditambahkan', 'success'); NS.render();
          });
        }
      });
    });

    container.querySelectorAll('[data-toggle-lay]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var l = NS.store.getData().layanan.find(function (x) { return x.id === Number(btn.getAttribute('data-toggle-lay')); });
        if (l) { l.is_aktif = l.is_aktif ? 0 : 1; NS.store.upsertMaster('layanan', l); NS.ui.toast('Status layanan diperbarui', 'info'); NS.render(); }
      });
    });
  };

  NS.views.paket = function (container) {
    var data = NS.store.getData();
    var f = filterState.paket;
    var list = data.paket_layanan.filter(function (p) { return f === 'aktif' ? p.is_aktif === 1 : p.is_aktif === 0; });

    container.innerHTML =
      '<div class="page-container">' +
        '<div class="page-header">' +
          '<div><h1 class="page-title">Paket Layanan</h1><p class="page-subtitle">Bundling perawatan multi-kunjungan + produk skincare dengan kalkulasi otomatis</p></div>' +
          '<div class="flex gap-2"><button type="button" class="btn btn-outline btn-sm" id="toggle-pkt-filter">' + NS.icon('history', 14) + (f === 'aktif' ? ' Riwayat Nonaktif' : ' Kembali ke Aktif') + '</button><button type="button" class="btn btn-primary btn-sm" id="btn-add-pkt">' + NS.icon('plus', 14) + ' Tambah Paket</button></div>' +
        '</div>' +
        '<div class="card"><div class="table-wrap"><table class="data-table"><thead><tr><th>Nama Paket</th><th>Layanan Dasar</th><th class="text-center">Kunjungan</th><th>Produk Termasuk</th><th class="text-right">Total Harga</th><th>Status</th></tr></thead><tbody>' +
          (list.map(function (p) {
            var prods = (p.produk || []).map(function (pr) { return NS.escapeHtml(pr.nama_produk + ' (' + pr.jumlah + 'x)'); }).join('<br>');
            return '<tr><td class="font-semibold">' + NS.escapeHtml(p.nama_paket) + '</td><td>' + NS.escapeHtml(p.nama_layanan) + '</td><td class="text-center"><span class="badge badge-paket">' + p.total_kunjungan + 'x</span></td><td class="text-xs text-muted">' + (prods || '-') + '</td><td class="text-right font-bold text-emerald">' + NS.formatRupiah(p.harga_total) + '</td><td>' + NS.ui.statusBadge(p.is_aktif ? 'aktif' : 'nonaktif') + '</td></tr>';
          }).join('') || '<tr><td colspan="6" class="text-center text-muted" style="padding:24px">Tidak ada data</td></tr>') +
        '</tbody></table></div></div>' +
      '</div>';

    container.querySelector('#toggle-pkt-filter').addEventListener('click', function () { filterState.paket = f === 'aktif' ? 'nonaktif' : 'aktif'; NS.render(); });

    container.querySelector('#btn-add-pkt').addEventListener('click', function () {
      var layOpts = data.layanan.filter(function (l) { return l.is_aktif === 1; }).map(function (l) {
        return '<option value="' + l.id + '" data-harga="' + l.harga + '" data-nama="' + NS.escapeHtml(l.nama_layanan) + '">' + NS.escapeHtml(l.nama_layanan + ' — ' + NS.formatRupiah(l.harga)) + '</option>';
      }).join('');
      var prodOpts = data.produk.filter(function (p) { return p.is_aktif === 1; }).map(function (p) {
        return '<option value="' + p.id + '" data-harga="' + p.harga_jual + '" data-nama="' + NS.escapeHtml(p.nama_produk) + '">' + NS.escapeHtml(p.nama_produk + ' — ' + NS.formatRupiah(p.harga_jual)) + '</option>';
      }).join('');

      NS.ui.openModal({
        title: 'Tambah Paket Layanan Multi-Kunjungan', size: 'md',
        bodyHtml:
          '<form id="pkt-form" class="flex flex-col gap-3">' +
            '<div class="form-group"><label class="form-label">Nama Paket</label><input name="nama_paket" class="input" placeholder="cth: Paket Whitening 4x" required></div>' +
            '<div class="grid-2">' +
              '<div class="form-group"><label class="form-label">Layanan Dasar</label><select id="pkt-lay" name="id_layanan" class="select" required>' + layOpts + '</select></div>' +
              '<div class="form-group"><label class="form-label">Total Kunjungan</label><input id="pkt-visits" name="total_kunjungan" type="number" min="1" value="3" class="input" required></div>' +
            '</div>' +
            '<div class="form-group"><label class="form-label">Bonus / Bundel Produk per Kunjungan</label><select id="pkt-prod" name="id_produk" class="select"><option value="">Tanpa produk bundel</option>' + prodOpts + '</select></div>' +
            '<div class="alert alert-emerald"><div>Estimasi Total Harga Paket: <strong id="pkt-total-est">Rp 0</strong></div></div>' +
          '</form>',
        footerHtml: '<button type="button" class="btn btn-outline" data-modal-close>Batal</button><button type="submit" form="pkt-form" class="btn btn-primary">Simpan Paket</button>',
        onMount: function (dlg) {
          var lSel = dlg.querySelector('#pkt-lay');
          var vInp = dlg.querySelector('#pkt-visits');
          var pSel = dlg.querySelector('#pkt-prod');
          var est = dlg.querySelector('#pkt-total-est');
          function calc() {
            var lh = Number(lSel.options[lSel.selectedIndex].getAttribute('data-harga')) || 0;
            var v = Math.max(1, Number(vInp.value) || 1);
            var ph = pSel.value ? (Number(pSel.options[pSel.selectedIndex].getAttribute('data-harga')) || 0) : 0;
            var total = (lh + ph) * v;
            est.textContent = NS.formatRupiah(total);
            return total;
          }
          lSel.addEventListener('change', calc); vInp.addEventListener('input', calc); pSel.addEventListener('change', calc);
          calc();

          dlg.querySelector('#pkt-form').addEventListener('submit', function (e) {
            e.preventDefault();
            var fd = new FormData(e.target);
            var lOpt = lSel.options[lSel.selectedIndex];
            var pOpt = pSel.value ? pSel.options[pSel.selectedIndex] : null;
            var v = Math.max(1, Number(fd.get('total_kunjungan')) || 1);
            NS.store.upsertMaster('paket_layanan', {
              nama_paket: fd.get('nama_paket'),
              id_layanan: Number(lSel.value),
              nama_layanan: lOpt.getAttribute('data-nama'),
              harga_layanan: Number(lOpt.getAttribute('data-harga')),
              total_kunjungan: v,
              sisa_kunjungan: v,
              harga_total: calc(),
              is_aktif: 1,
              produk: pOpt ? [{ id_produk: Number(pSel.value), nama_produk: pOpt.getAttribute('data-nama'), jumlah: 1, harga_satuan: Number(pOpt.getAttribute('data-harga')) }] : []
            });
            NS.ui.closeModal(); NS.ui.toast('Paket layanan berhasil ditambahkan!', 'success'); NS.render();
          });
        }
      });
    });
  };

  NS.views.produk = function (container, ctx) {
    var readOnly = !!ctx.readOnly;
    var f = readOnly ? 'aktif' : filterState.produk;
    var list = NS.store.getData().produk.filter(function (p) { return f === 'aktif' ? p.is_aktif === 1 : p.is_aktif === 0; });

    container.innerHTML =
      '<div class="page-container">' +
        '<div class="page-header">' +
          '<h1 class="page-title">' + (readOnly ? 'Katalog Produk' : 'Manajemen Produk') + '</h1>' +
          (!readOnly
            ? '<div class="flex gap-2"><button type="button" class="btn btn-outline btn-sm" id="toggle-prd-filter">' + NS.icon('history', 14) + (f === 'aktif' ? ' Riwayat Nonaktif' : ' Kembali ke Aktif') + '</button><button type="button" class="btn btn-primary btn-sm" id="btn-add-prd">' + NS.icon('plus', 14) + ' Tambah Produk</button></div>'
            : '') +
        '</div>' +
        '<div class="card"><div class="table-wrap"><table class="data-table"><thead><tr><th>Nama Produk</th><th>Kategori</th><th>Satuan</th><th class="text-right">Harga Jual</th><th class="text-center">Stok</th><th>Status</th>' + (!readOnly ? '<th class="text-right">Aksi</th>' : '') + '</tr></thead><tbody>' +
          (list.map(function (p) {
            var low = p.stok <= p.stok_minimum;
            return '<tr><td class="font-medium">' + NS.escapeHtml(p.nama_produk) + '</td><td>' + NS.escapeHtml(NS.getKategoriLabel(p.kategori)) + '</td><td>' + NS.escapeHtml(p.satuan) + '</td><td class="text-right font-semibold">' + NS.formatRupiah(p.harga_jual) + '</td>' +
              '<td class="text-center">' + (low ? '<span class="badge badge-warning">' + NS.icon('alert-triangle', 11) + ' ' + p.stok + ' (min ' + p.stok_minimum + ')</span>' : p.stok) + '</td>' +
              '<td>' + NS.ui.statusBadge(p.is_aktif ? 'aktif' : 'nonaktif') + '</td>' +
              (!readOnly ? '<td class="text-right"><button type="button" class="btn btn-sm btn-outline" data-restock="' + p.id + '">+5 Stok</button></td>' : '') + '</tr>';
          }).join('') || '<tr><td colspan="7" class="text-center text-muted" style="padding:24px">Tidak ada data</td></tr>') +
        '</tbody></table></div></div>' +
      '</div>';

    var tf = container.querySelector('#toggle-prd-filter');
    if (tf) tf.addEventListener('click', function () { filterState.produk = f === 'aktif' ? 'nonaktif' : 'aktif'; NS.render(); });

    container.querySelectorAll('[data-restock]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var p = NS.store.getData().produk.find(function (x) { return x.id === Number(btn.getAttribute('data-restock')); });
        if (p) { p.stok += 5; NS.store.upsertMaster('produk', p); NS.ui.toast('Stok ' + p.nama_produk + ' ditambah +5!', 'success'); NS.render(); }
      });
    });

    var ab = container.querySelector('#btn-add-prd');
    if (ab) ab.addEventListener('click', function () {
      NS.ui.openModal({
        title: 'Tambah Produk Baru', size: 'sm',
        bodyHtml: '<form id="prd-form" class="flex flex-col gap-3"><div class="form-group"><label class="form-label">Nama Produk</label><input name="nama_produk" class="input" required></div><div class="grid-2"><div class="form-group"><label class="form-label">Kategori</label><select name="kategori" class="select"><option value="skincare">Skincare</option><option value="obat">Obat</option><option value="suplemen">Suplemen</option><option value="lainnya">Lainnya</option></select></div><div class="form-group"><label class="form-label">Satuan</label><input name="satuan" class="input" placeholder="botol/tube" required></div></div><div class="grid-3"><div class="form-group"><label class="form-label">Harga</label><input name="harga_jual" type="number" class="input" required></div><div class="form-group"><label class="form-label">Stok</label><input name="stok" type="number" value="10" class="input" required></div><div class="form-group"><label class="form-label">Stok Min</label><input name="stok_minimum" type="number" value="5" class="input" required></div></div></form>',
        footerHtml: '<button type="button" class="btn btn-outline" data-modal-close>Batal</button><button type="submit" form="prd-form" class="btn btn-primary">Simpan</button>',
        onMount: function (dlg) {
          dlg.querySelector('#prd-form').addEventListener('submit', function (e) {
            e.preventDefault();
            var fd = new FormData(e.target);
            NS.store.upsertMaster('produk', { nama_produk: fd.get('nama_produk'), kategori: fd.get('kategori'), satuan: fd.get('satuan'), harga_jual: Number(fd.get('harga_jual')), stok: Number(fd.get('stok')), stok_minimum: Number(fd.get('stok_minimum')), is_aktif: 1 });
            NS.ui.closeModal(); NS.ui.toast('Produk ditambahkan', 'success'); NS.render();
          });
        }
      });
    });
  };

  NS.views.jadwal = function (container, ctx) {
    var role = ctx.role || NS.store.getSession().role;
    var isDokter = role === 'dokter';
    var readOnly = isDokter || !!ctx.readOnly;
    var list = NS.store.getData().jadwal;
    if (isDokter) {
      var mine = list.filter(function (j) { return j.nama_dokter === NS.store.getSession().name; });
      if (mine.length > 0) list = mine;
    }

    container.innerHTML =
      '<div class="page-container">' +
        '<div class="page-header"><h1 class="page-title">' + (isDokter ? 'Jadwal Praktik Saya' : 'Jadwal Dokter') + '</h1></div>' +
        '<div class="card"><div class="table-wrap"><table class="data-table"><thead><tr><th>Dokter</th><th>Hari</th><th>Jam Praktik</th><th class="text-center">Kuota</th><th>Status</th></tr></thead><tbody>' +
          list.map(function (j) {
            return '<tr><td class="font-medium">' + NS.escapeHtml(j.nama_dokter) + '</td><td>' + NS.escapeHtml(NS.getHariLabel(j.hari)) + '</td><td class="font-mono text-sm">' + NS.escapeHtml(j.jam_mulai + ' - ' + j.jam_selesai) + '</td><td class="text-center">' + j.kuota + ' pasien</td><td>' + NS.ui.statusBadge(j.is_aktif ? 'aktif' : 'nonaktif') + '</td></tr>';
          }).join('') +
        '</tbody></table></div></div>' +
      '</div>';
    void readOnly;
  };

  NS.views.diagnosa = function (container) {
    var q = '';
    function draw() {
      var list = NS.store.getData().diagnosa.filter(function (d) {
        if (!q) return true;
        return d.kode_icd10.toLowerCase().indexOf(q.toLowerCase()) >= 0 || d.nama_diagnosa.toLowerCase().indexOf(q.toLowerCase()) >= 0;
      });
      container.innerHTML =
        '<div class="page-container">' +
          '<div class="page-header"><h1 class="page-title">Diagnosa ICD-10</h1></div>' +
          '<div class="card">' +
            '<div class="card-header"><h2 class="card-title">Referensi ICD-10 (' + list.length + ')</h2>' +
              '<div class="input-with-icon" style="width:min(280px,100%)"><span class="input-icon-prefix">' + NS.icon('search', 15) + '</span><input id="icd-search" class="input input-icon-left" placeholder="Cari kode atau diagnosa..." value="' + NS.escapeHtml(q) + '"></div>' +
            '</div>' +
            '<div class="table-wrap"><table class="data-table"><thead><tr><th>Kode ICD-10</th><th>Nama Diagnosa</th></tr></thead><tbody>' +
              list.map(function (d) { return '<tr><td><span class="badge badge-info font-mono">' + NS.escapeHtml(d.kode_icd10) + '</span></td><td class="font-medium">' + NS.escapeHtml(d.nama_diagnosa) + '</td></tr>'; }).join('') +
            '</tbody></table></div>' +
          '</div>' +
        '</div>';
      var inp = container.querySelector('#icd-search');
      inp.addEventListener('input', function () {
        q = inp.value;
        var pos = inp.selectionStart;
        draw();
        var ni = container.querySelector('#icd-search');
        if (ni) { ni.focus(); try { ni.setSelectionRange(pos, pos); } catch (e) {} }
      });
    }
    draw();
  };

  NS.views.pengaturan = function (container) {
    var cfg = NS.store.getData().pengaturan;
    container.innerHTML =
      '<div class="page-container">' +
        '<h1 class="page-title">Pengaturan Sistem</h1>' +
        '<div class="card">' +
          '<div class="card-header"><h2 class="card-title">Informasi Klinik &amp; Invoice</h2></div>' +
          '<div class="card-body">' +
            '<form id="cfg-form" class="flex flex-col gap-4">' +
              '<div class="form-group"><label class="form-label">Nama Klinik</label><input name="nama_klinik" class="input" value="' + NS.escapeHtml(cfg.nama_klinik) + '" required></div>' +
              '<div class="form-group"><label class="form-label">Alamat Klinik</label><textarea name="alamat_klinik" class="textarea" rows="2">' + NS.escapeHtml(cfg.alamat_klinik) + '</textarea></div>' +
              '<div class="grid-2">' +
                '<div class="form-group"><label class="form-label">No. Telepon Klinik</label><input name="no_telepon_klinik" class="input" value="' + NS.escapeHtml(cfg.no_telepon_klinik) + '"></div>' +
                '<div class="form-group"><label class="form-label">Batas Diskon Karyawan (%)</label><input name="batas_diskon_karyawan" type="number" min="0" max="100" class="input" value="' + NS.escapeHtml(cfg.batas_diskon_karyawan) + '"></div>' +
              '</div>' +
              '<div class="form-group"><label class="form-label">Footer Invoice / Struk Thermal</label><textarea name="footer_invoice" class="textarea" rows="2">' + NS.escapeHtml(cfg.footer_invoice) + '</textarea></div>' +
              '<div><button type="submit" class="btn btn-primary">' + NS.icon('save', 15) + ' Simpan Pengaturan</button></div>' +
            '</form>' +
          '</div>' +
        '</div>' +
      '</div>';

    container.querySelector('#cfg-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var fd = new FormData(e.target);
      NS.store.updatePengaturan({
        nama_klinik: fd.get('nama_klinik'),
        alamat_klinik: fd.get('alamat_klinik'),
        no_telepon_klinik: fd.get('no_telepon_klinik'),
        batas_diskon_karyawan: Number(fd.get('batas_diskon_karyawan')) || 0,
        footer_invoice: fd.get('footer_invoice')
      });
      NS.ui.toast('Pengaturan klinik berhasil disimpan! Header & struk thermal ikut diperbarui.', 'success');
      NS.render();
    });
  };
})();
