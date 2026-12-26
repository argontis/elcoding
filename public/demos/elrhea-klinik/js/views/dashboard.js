(function () {
  var NS = (window.SIMKlinik = window.SIMKlinik || {});
  NS.views = NS.views || {};

  function statCardHtml(title, value, iconName, tone) {
    return (
      '<div class="stat-card tone-' + tone + '">' +
        '<div class="stat-icon tone-' + tone + '">' + NS.icon(iconName, 20) + '</div>' +
        '<div class="min-w-0">' +
          '<div class="stat-label">' + NS.escapeHtml(title) + '</div>' +
          '<div class="stat-value">' + NS.escapeHtml(value) + '</div>' +
        '</div>' +
      '</div>'
    );
  }

  function renderKasirDashboard(container) {
    var data = NS.store.getData();
    var rows = data.antrian
      .filter(function (a) { return a.status === 'selesai' || a.status === 'dipanggil'; })
      .map(function (a) {
        var inv = data.invoices.find(function (i) { return Number(i.id_pendaftaran) === a.id; });
        return { ant: a, inv: inv };
      })
      .filter(function (pair) { return !pair.inv || pair.inv.status === 'belum_bayar'; });

    var tableRows = rows.length === 0
      ? '<tr><td colspan="4" class="text-center text-muted" style="padding:36px">Tidak ada data pendaftaran belum bayar.</td></tr>'
      : rows.map(function (pair) {
          var statusText = !pair.inv ? 'belum generate invoice' : 'belum bayar';
          var actionLabel = !pair.inv ? 'Generate Invoice' : 'Bayar';
          return (
            '<tr>' +
              '<td class="font-mono font-bold">' + NS.escapeHtml(pair.ant.no_antrian) + '</td>' +
              '<td><div class="font-medium">' + NS.escapeHtml(pair.ant.nama_pasien) + '</div><div class="text-xs text-muted">' + NS.escapeHtml(pair.ant.nama_layanan) + '</div></td>' +
              '<td>' + NS.ui.statusBadge(statusText) + '</td>' +
              '<td class="text-right">' +
                '<button type="button" class="btn btn-sm ' + (!pair.inv ? 'btn-outline-emerald' : 'btn-primary') + '" data-kasir-action="' + (pair.inv ? 'pay' : 'gen') + '" data-ant-id="' + pair.ant.id + '" data-inv-id="' + (pair.inv ? pair.inv.id : '') + '">' +
                  NS.icon('file-text', 14) + ' ' + actionLabel +
                '</button>' +
              '</td>' +
            '</tr>'
          );
        }).join('');

    var recentPaid = data.invoices.filter(function (i) { return i.status === 'lunas'; }).slice(0, 4);
    var paidRows = recentPaid.map(function (inv) {
      return (
        '<tr>' +
          '<td class="font-mono text-sm">' + NS.escapeHtml(inv.no_invoice) + '</td>' +
          '<td>' + NS.escapeHtml(inv.nama_pasien) + '</td>' +
          '<td class="font-semibold">' + NS.formatRupiah(inv.total) + '</td>' +
          '<td>' + NS.ui.statusBadge(inv.status) + '</td>' +
          '<td class="text-right"><button type="button" class="btn btn-sm btn-ghost" data-view-inv="' + inv.id + '">' + NS.icon('eye', 14) + ' Lihat</button></td>' +
        '</tr>'
      );
    }).join('');

    container.innerHTML =
      '<div class="page-container">' +
        '<div class="page-header">' +
          '<div>' +
            '<h1 class="page-title">Kasir</h1>' +
            '<p class="page-subtitle">Daftar pendaftaran siap proses pembayaran.</p>' +
          '</div>' +
          '<button type="button" class="btn btn-outline btn-sm" id="go-kasir-laporan">' + NS.icon('bar-chart', 14) + ' Laporan Pembayaran</button>' +
        '</div>' +

        '<div class="card">' +
          '<div class="card-header"><h2 class="card-title">Pendaftaran Belum Bayar</h2></div>' +
          '<div class="table-wrap">' +
            '<table class="data-table">' +
              '<thead><tr><th>No. Antrian</th><th>Nama</th><th>Status</th><th class="text-right">Aksi</th></tr></thead>' +
              '<tbody>' + tableRows + '</tbody>' +
            '</table>' +
          '</div>' +
        '</div>' +

        '<div class="card">' +
          '<div class="card-header"><h2 class="card-title">Invoice Lunas Terbaru</h2></div>' +
          '<div class="table-wrap">' +
            '<table class="data-table">' +
              '<thead><tr><th>No. Invoice</th><th>Pasien</th><th>Total</th><th>Status</th><th class="text-right">Aksi</th></tr></thead>' +
              '<tbody>' + paidRows + '</tbody>' +
            '</table>' +
          '</div>' +
        '</div>' +
      '</div>';

    container.querySelector('#go-kasir-laporan').addEventListener('click', function () {
      NS.navigate('/kasir/laporan');
    });

    container.querySelectorAll('[data-kasir-action]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var act = btn.getAttribute('data-kasir-action');
        if (act === 'gen') {
          var inv = NS.store.generateInvoice(btn.getAttribute('data-ant-id'));
          if (inv) {
            NS.ui.toast('Invoice ' + inv.no_invoice + ' berhasil digenerate!', 'success');
            NS.render();
          }
        } else {
          NS.navigate('/kasir/view?id=' + btn.getAttribute('data-inv-id'));
        }
      });
    });

    container.querySelectorAll('[data-view-inv]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        NS.navigate('/kasir/view?id=' + btn.getAttribute('data-view-inv'));
      });
    });
  }

  NS.views.dashboard = function (container, ctx) {
    var role = ctx.role || NS.store.getSession().role;
    if (role === 'kasir') {
      renderKasirDashboard(container);
      return;
    }

    var session = NS.store.getSession();
    var stats = NS.store.getDashboardStats(role);
    var isAdmin = role === 'admin' || role === 'superadmin';
    var isDokter = role === 'dokter';
    var isKaryawan = role === 'karyawan';

    var cardsHtml = '';
    cardsHtml += statCardHtml('Total Antrian' + (isDokter ? ' Saya' : ''), stats.total_antrian, 'clipboard-list', 'blue');
    cardsHtml += statCardHtml('Menunggu', stats.menunggu, 'clock', 'yellow');
    cardsHtml += statCardHtml('Dipanggil', stats.dipanggil, isDokter ? 'phone-call' : 'phone', 'sky');
    cardsHtml += statCardHtml('Selesai', stats.selesai, 'check-circle', 'green');

    if (isKaryawan) {
      cardsHtml += statCardHtml('Invoice Menunggu Bayar', stats.invoice_menunggu, 'file-text', 'orange');
      cardsHtml += statCardHtml('Pendapatan Hari Ini', NS.formatRupiah(stats.total_pendapatan), 'wallet', 'emerald');
    } else if (isAdmin) {
      cardsHtml += statCardHtml('Pendapatan Hari Ini', NS.formatRupiah(stats.total_pendapatan), 'wallet', 'emerald');
    }

    var gridClass = isAdmin ? 'stat-grid-5' : isDokter ? 'stat-grid-4' : 'stat-grid-3';
    var title = isAdmin ? 'Dashboard Admin' : isDokter ? 'Dashboard Dokter' : 'Dashboard Karyawan';
    var greeting = !isAdmin ? 'Selamat datang, ' + session.name : '';

    var infoHtml = isDokter
      ? '<div class="flex items-start gap-3">' + NS.icon('clipboard-list', 20, 'text-muted') +
          '<div><div class="font-semibold">Antrian Hari Ini</div>' +
          '<p class="text-sm text-muted mt-1">Data antrian diperbarui otomatis setiap 30 detik. Anda memiliki <strong class="text-amber">' + stats.menunggu + ' antrian menunggu</strong> dan <strong class="text-blue">' + stats.dipanggil + ' antrian dipanggil</strong>.</p></div>' +
        '</div>'
      : isAdmin
        ? '<p class="text-sm text-muted">Selamat datang di Elrhea Clinic. Gunakan menu di sebelah kiri untuk mengelola klinik Anda. Semua aksi pada demo ini saling terhubung antar peran.</p>'
        : '<p class="text-sm text-muted">Data antrian dan invoice diperbarui secara langsung. Gunakan pintasan di bawah atau menu di sebelah kiri untuk mengelola operasional harian klinik.</p>';

    var lowStock = NS.store.getData().produk.filter(function (p) { return p.is_aktif === 1 && p.stok <= p.stok_minimum; });

    var shortcutsHtml = '';
    if (isAdmin) {
      shortcutsHtml =
        '<button type="button" class="btn btn-primary btn-sm" data-nav="/admin/laporan">' + NS.icon('bar-chart', 14) + ' Buka Laporan</button>' +
        '<button type="button" class="btn btn-outline btn-sm" data-nav="/admin/antrian">' + NS.icon('clipboard-list', 14) + ' Lihat Antrian</button>' +
        '<button type="button" class="btn btn-outline btn-sm" data-nav="/admin/paket-layanan">' + NS.icon('shopping-cart', 14) + ' Paket Layanan</button>' +
        '<button type="button" class="btn btn-outline btn-sm" data-nav="/admin/kasir">' + NS.icon('receipt', 14) + ' Kasir</button>';
    } else if (isDokter) {
      shortcutsHtml =
        '<button type="button" class="btn btn-primary btn-sm" data-nav="/dokter/antrian">' + NS.icon('clipboard-list', 14) + ' Antrian Saya</button>' +
        '<button type="button" class="btn btn-outline btn-sm" data-nav="/dokter/jadwal">' + NS.icon('clock', 14) + ' Jadwal Saya</button>';
    } else {
      shortcutsHtml =
        '<button type="button" class="btn btn-primary btn-sm" data-nav="/karyawan/pendaftaran/buat">' + NS.icon('plus', 14) + ' Buat Pendaftaran</button>' +
        '<button type="button" class="btn btn-outline btn-sm" data-nav="/karyawan/antrian">' + NS.icon('clipboard-list', 14) + ' Antrian</button>' +
        '<button type="button" class="btn btn-outline btn-sm" data-nav="/karyawan/followup">' + NS.icon('message-square', 14) + ' Follow Up WA</button>';
    }

    container.innerHTML =
      '<div class="page-container">' +
        '<div class="page-header">' +
          '<div>' +
            '<h1 class="page-title">' + NS.escapeHtml(title) + '</h1>' +
            (greeting ? '<p class="page-subtitle">' + NS.escapeHtml(greeting) + '</p>' : '') +
          '</div>' +
          '<div class="flex items-center gap-2">' +
            (isDokter ? '<span class="badge badge-neutral">' + NS.icon('refresh', 12) + ' Terakhir: ' + NS.formatWaktu() + '</span>' : '') +
            '<button type="button" class="btn btn-outline btn-sm" id="dash-refresh-btn">' + NS.icon('refresh', 14) + ' Refresh</button>' +
          '</div>' +
        '</div>' +

        '<div class="' + gridClass + '">' + cardsHtml + '</div>' +

        (isAdmin && lowStock.length > 0
          ? '<div class="alert alert-warning">' + NS.icon('alert-triangle', 18) +
              '<div class="flex-1"><strong>Peringatan Stok Menipis (' + lowStock.length + ' produk):</strong> ' +
              lowStock.map(function (p) { return NS.escapeHtml(p.nama_produk) + ' (sisa ' + p.stok + ')'; }).join(', ') +
              '</div>' +
              '<button type="button" class="btn btn-sm btn-outline-amber" data-nav="/admin/produk">Kelola Stok</button>' +
            '</div>'
          : '') +

        '<div class="card">' +
          '<div class="card-header"><h2 class="card-title">Ringkasan Hari Ini</h2></div>' +
          '<div class="card-body">' +
            infoHtml +
            '<div class="flex flex-wrap gap-2 mt-4">' + shortcutsHtml + '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    container.querySelector('#dash-refresh-btn').addEventListener('click', function () {
      NS.render();
      NS.ui.toast('Data dashboard diperbarui', 'info');
    });

    container.querySelectorAll('[data-nav]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        NS.navigate(btn.getAttribute('data-nav'));
      });
    });
  };
})();
