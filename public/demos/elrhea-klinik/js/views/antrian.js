(function () {
  var NS = (window.SIMKlinik = window.SIMKlinik || {});
  NS.views = NS.views || {};

  function openSiapkanObatModal(item) {
    var data = NS.store.getData();
    var rme = item.id_rme ? data.rme.find(function (r) { return r.id === Number(item.id_rme); }) : null;
    var items = (rme && rme.resep && rme.resep.items) ? rme.resep.items : [];

    var bodyHtml =
      '<div class="flex flex-col gap-3">' +
        '<div style="background:#f9fafb;border:1px solid #e5e7eb;border-radius:8px;padding:12px">' +
          '<div class="font-semibold">' + NS.escapeHtml(item.nama_pasien) + '</div>' +
          '<div class="text-xs text-muted">' + NS.escapeHtml(item.no_antrian) + ' · ' + NS.escapeHtml(item.nama_dokter) + '</div>' +
        '</div>';

    if (items.length === 0) {
      bodyHtml += '<div class="empty-state" style="padding:24px">' + NS.icon('package', 34) + '<p class="text-sm">Tidak ada obat yang diresepkan.</p></div>';
    } else {
      bodyHtml += '<div class="text-sm font-semibold">Daftar Obat yang Harus Disiapkan:</div><div>';
      items.forEach(function (ob) {
        bodyHtml +=
          '<div class="info-row" style="align-items:center">' +
            '<div>' +
              '<div class="font-medium">' + NS.escapeHtml(ob.nama_produk) + '</div>' +
              '<div class="text-xs text-muted">' + ob.jumlah + 'x · ' + NS.escapeHtml(ob.dosis || '-') + ' · ' + NS.escapeHtml(ob.aturan_pakai || '-') + '</div>' +
            '</div>' +
            '<span class="badge ' + (ob.stok <= 5 ? 'badge-warning' : 'badge-aktif') + '">Stok: ' + ob.stok + '</span>' +
          '</div>';
      });
      bodyHtml += '</div>';
    }
    bodyHtml += '</div>';

    NS.ui.openModal({
      titleHtml: NS.icon('package', 18) + ' Siapkan Obat',
      size: 'sm',
      bodyHtml: bodyHtml,
      footerHtml:
        '<button type="button" class="btn btn-outline" data-modal-close>Tutup</button>' +
        '<button type="button" class="btn btn-primary" id="obat-done-btn">' + NS.icon('check', 14) + ' Obat Sudah Siap</button>',
      onMount: function (dlg) {
        dlg.querySelector('#obat-done-btn').addEventListener('click', function () {
          NS.ui.closeModal();
          NS.ui.toast('Obat untuk ' + item.nama_pasien + ' telah ditandai siap diserahkan.', 'success');
        });
      }
    });
  }

  NS.views.antrian = function (container, ctx) {
    var role = ctx.role || NS.store.getSession().role;
    var isAdmin = role === 'admin' || role === 'superadmin';
    var isDokter = role === 'dokter';
    var isKaryawan = role === 'karyawan';
    var isStaff = isAdmin || isKaryawan;

    var all = NS.store.getData().antrian;
    var rows = all;
    if (isDokter) {
      var mine = all.filter(function (a) { return a.nama_dokter === NS.store.getSession().name; });
      if (mine.length > 0) rows = mine;
    }

    function renderActions(item) {
      var btns = [];
      if (item.status === 'menunggu' && (isStaff || isDokter)) {
        btns.push(
          '<button type="button" class="btn btn-sm btn-outline btn-panggil-demo" data-act="panggil" data-id="' + item.id + '">' +
            NS.icon(isDokter ? 'phone-call' : 'phone', 13) + ' Panggil' +
          '</button>'
        );
      }
      if (item.status === 'dipanggil' && (isDokter || isKaryawan)) {
        btns.push(
          '<button type="button" class="btn btn-sm btn-outline-emerald" data-act="buat-rme" data-id="' + item.id + '">' +
            NS.icon('file-text', 13) + ' Buat RME' +
          '</button>'
        );
      }
      if (item.status === 'selesai' && isDokter && item.id_rme) {
        btns.push(
          '<button type="button" class="btn btn-sm btn-ghost" data-act="lihat-rme" data-id="' + item.id_rme + '">' +
            NS.icon('file-text', 13) + ' Lihat RME' +
          '</button>'
        );
      }
      if (item.status === 'selesai' && (isKaryawan || isAdmin) && item.id_rme) {
        btns.push(
          '<button type="button" class="btn btn-sm btn-outline-amber btn-paket-demo" data-act="obat" data-id="' + item.id + '">' +
            NS.icon('package', 13) + ' Siapkan Obat' +
          '</button>'
        );
      }
      if (item.status === 'selesai' && (isKaryawan || isAdmin) && (item.sisa_kunjungan || 0) > 0 && item.has_invoice) {
        btns.push(
          '<button type="button" class="btn btn-sm btn-outline-purple btn-paket-demo" data-act="datang" data-id="' + item.id + '">' +
            NS.icon('user-check', 13) + ' Pasien Datang (' + item.sisa_kunjungan + 'x)' +
          '</button>'
        );
      }
      if ((item.status === 'menunggu' || item.status === 'dipanggil') && isAdmin) {
        btns.push(
          '<button type="button" class="btn btn-sm btn-outline-danger" data-act="batal" data-id="' + item.id + '">' +
            NS.icon('x-circle', 13) + ' Batalkan' +
          '</button>'
        );
      }
      return btns.join('');
    }

    var desktopRows = rows.map(function (it) {
      return (
        '<tr>' +
          '<td class="font-mono font-bold" style="font-size:15px">' + NS.escapeHtml(it.no_antrian) + '</td>' +
          '<td>' +
            '<div class="font-medium">' + NS.escapeHtml(it.nama_pasien) + '</div>' +
            '<div class="text-xs text-muted">' + NS.escapeHtml(it.no_rekam_medis) + (it.id_paket ? ' · <span class="badge badge-paket" style="font-size:10px;padding:1px 6px">Sisa ' + it.sisa_kunjungan + '/' + it.total_kunjungan + 'x</span>' : '') + '</div>' +
          '</td>' +
          (!isDokter ? '<td>' + NS.escapeHtml(it.nama_dokter) + '</td>' : '') +
          '<td>' + NS.escapeHtml(it.nama_layanan || '-') + '</td>' +
          (isDokter ? '<td class="text-sm text-muted" style="max-width:200px">' + NS.escapeHtml(it.keluhan_utama || '-') + '</td>' : '') +
          '<td>' + NS.ui.statusBadge(it.status) + '</td>' +
          (isAdmin ? '<td>' + (it.id_rme ? NS.ui.statusBadge(it.status_rme || 'draft') : '<span class="text-muted">-</span>') + '</td>' : '') +
          '<td class="text-right"><div class="flex items-center justify-end gap-2 flex-wrap">' + renderActions(it) + '</div></td>' +
        '</tr>'
      );
    }).join('');

    var mobileCards = rows.map(function (it) {
      return (
        '<div class="mobile-record-card">' +
          '<div class="flex items-center justify-between gap-2">' +
            '<span class="font-mono font-bold text-lg">' + NS.escapeHtml(it.no_antrian) + '</span>' +
            NS.ui.statusBadge(it.status) +
          '</div>' +
          '<div class="font-semibold">' + NS.escapeHtml(it.nama_pasien) + '</div>' +
          (!isDokter ? '<div class="text-xs text-muted">' + NS.escapeHtml(it.nama_dokter) + '</div>' : '') +
          '<div class="text-sm">' + NS.escapeHtml(it.nama_layanan || '-') + '</div>' +
          (it.id_paket ? '<div><span class="badge badge-paket">Paket · Sisa ' + it.sisa_kunjungan + '/' + it.total_kunjungan + 'x</span></div>' : '') +
          '<div class="mobile-record-actions">' + renderActions(it) + '</div>' +
        '</div>'
      );
    }).join('');

    container.innerHTML =
      '<div class="page-container">' +
        '<div class="page-header">' +
          '<div>' +
            '<h1 class="page-title">' + (isDokter ? 'Antrian Saya Hari Ini' : 'Antrian Hari Ini') + '</h1>' +
            '<p class="page-subtitle">' + rows.length + ' pasien terdaftar · Pembaruan langsung antar peran</p>' +
          '</div>' +
          '<div class="flex flex-wrap gap-2">' +
            '<button type="button" class="btn btn-outline btn-sm" id="ant-refresh-btn">' + NS.icon('refresh', 14) + ' Refresh</button>' +
            (isKaryawan || isAdmin
              ? '<button type="button" class="btn btn-primary btn-sm" id="ant-new-btn">' + NS.icon('plus', 14) + ' Buat Pendaftaran</button>'
              : '') +
          '</div>' +
        '</div>' +

        '<div class="card">' +
          '<div class="card-header"><h2 class="card-title">' + (isDokter ? 'Daftar Antrian' : 'Antrian Aktif') + '</h2></div>' +
          '<div class="desktop-only">' +
            '<div class="table-wrap">' +
              '<table class="data-table">' +
                '<thead><tr>' +
                  '<th>No. Antrian</th>' +
                  '<th>Pasien</th>' +
                  (!isDokter ? '<th>Dokter</th>' : '') +
                  '<th>Layanan</th>' +
                  (isDokter ? '<th>Keluhan</th>' : '') +
                  '<th>Status</th>' +
                  (isAdmin ? '<th>RME</th>' : '') +
                  '<th class="text-right">Aksi</th>' +
                '</tr></thead>' +
                '<tbody>' + (desktopRows || '<tr><td colspan="7" class="text-center text-muted" style="padding:36px">Tidak ada antrian hari ini</td></tr>') + '</tbody>' +
              '</table>' +
            '</div>' +
          '</div>' +
          '<div class="mobile-only card-body-tight">' +
            '<div class="mobile-record-list">' + (mobileCards || '<div class="empty-state">Tidak ada antrian hari ini</div>') + '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    container.querySelector('#ant-refresh-btn').addEventListener('click', function () {
      NS.render();
      NS.ui.toast('Daftar antrian diperbarui', 'info');
    });

    var newBtn = container.querySelector('#ant-new-btn');
    if (newBtn) {
      newBtn.addEventListener('click', function () {
        NS.navigate('/' + (isAdmin ? 'admin' : 'karyawan') + '/pendaftaran/buat');
      });
    }

    container.querySelectorAll('[data-act]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var act = btn.getAttribute('data-act');
        var id = Number(btn.getAttribute('data-id'));
        var item = NS.store.getData().antrian.find(function (a) { return a.id === id; });

        if (act === 'panggil') {
          NS.store.updateAntrianStatus(id, 'dipanggil');
          NS.ui.toast('Pasien ' + (item ? item.nama_pasien : '') + ' berhasil dipanggil!', 'success');
          NS.render();
        } else if (act === 'buat-rme') {
          NS.navigate('/dokter/rme/buat?id_pendaftaran=' + id);
        } else if (act === 'lihat-rme') {
          NS.navigate('/dokter/rme/view?id=' + id);
        } else if (act === 'obat' && item) {
          openSiapkanObatModal(item);
        } else if (act === 'datang') {
          var updated = NS.store.recordPaketKunjungan(id);
          if (updated) {
            NS.ui.toast('Kunjungan paket dicatat! Sisa kunjungan: ' + updated.sisa_kunjungan + 'x', 'success');
            NS.render();
          }
        } else if (act === 'batal') {
          NS.ui.confirm({
            title: 'Batalkan Antrian?',
            description: 'Antrian ' + (item ? item.no_antrian + ' (' + item.nama_pasien + ')' : '') + ' akan ditandai batal.',
            confirmLabel: 'Ya, Batalkan',
            danger: true,
            onConfirm: function () {
              NS.store.updateAntrianStatus(id, 'batal');
              NS.ui.toast('Antrian dibatalkan', 'info');
              NS.render();
            }
          });
        }
      });
    });
  };
})();
