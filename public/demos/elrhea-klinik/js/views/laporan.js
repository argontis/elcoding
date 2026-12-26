(function () {
  var NS = (window.SIMKlinik = window.SIMKlinik || {});
  NS.views = NS.views || {};

  var activeTab = 'harian';

  function miniStat(label, val, icon, tone) {
    return (
      '<div class="stat-card tone-' + tone + '" style="padding:14px">' +
        '<div class="stat-icon tone-' + tone + '" style="width:38px;height:38px">' + NS.icon(icon, 18) + '</div>' +
        '<div class="min-w-0"><div class="stat-label">' + NS.escapeHtml(label) + '</div><div class="stat-value" style="font-size:17px">' + NS.escapeHtml(val) + '</div></div>' +
      '</div>'
    );
  }

  NS.views.laporan = function (container, ctx) {
    var role = ctx.role || NS.store.getSession().role;
    var data = NS.store.getData();
    var isKasir = role === 'kasir';

    var today = NS.todayISO();
    var allInvoices = data.invoices;
    var todayInvoices = allInvoices.filter(function (i) { return String(i.created_at).slice(0, 10) === today; });

    var repHarian = NS.store.computeLaporanFromInvoices(todayInvoices);
    var repAll = NS.store.computeLaporanFromInvoices(allInvoices);

    var tabs = isKasir
      ? [{ id: 'harian', label: 'Harian' }, { id: 'bulanan', label: 'Semua Pembayaran' }]
      : [
          { id: 'harian', label: 'Harian' },
          { id: 'bulanan', label: 'Bulanan' },
          { id: 'layanan', label: 'Layanan' },
          { id: 'produk', label: 'Produk' },
          { id: 'dokter', label: 'Dokter' },
          { id: 'rme', label: 'RME' },
          { id: 'range', label: 'Rentang Tanggal' }
        ];

    if (!tabs.some(function (t) { return t.id === activeTab; })) activeTab = 'harian';

    var tabsHtml = tabs.map(function (t) {
      return '<button type="button" class="tab-btn' + (activeTab === t.id ? ' active' : '') + '" data-lap-tab="' + t.id + '">' + t.label + '</button>';
    }).join('');

    var bodyHtml = '';

    if (activeTab === 'harian') {
      var invRows = repHarian.invoices.map(function (inv) {
        return '<tr><td class="font-mono text-sm">' + NS.escapeHtml(inv.no_invoice) + '</td><td>' + NS.escapeHtml(inv.nama_pasien) + '</td><td>' + NS.escapeHtml(inv.nama_dokter) + '</td><td class="text-right font-semibold">' + NS.formatRupiah(inv.total) + '</td><td>' + NS.ui.statusBadge(inv.status) + '</td></tr>';
      }).join('');

      bodyHtml =
        '<div class="stat-grid-4">' +
          miniStat('Pendapatan Hari Ini', NS.formatRupiah(repHarian.total_pendapatan), 'wallet', 'emerald') +
          miniStat('Total Invoice', repHarian.total_invoice, 'receipt', 'blue') +
          miniStat('Total Pasien', data.antrian.length, 'users', 'purple') +
          miniStat('Selesai Diperiksa', data.antrian.filter(function (a) { return a.status === 'selesai'; }).length, 'check-circle', 'green') +
        '</div>' +
        '<div class="grid-2">' +
          '<div class="card"><div class="card-header"><h3 class="card-title">Breakdown Metode Pembayaran</h3></div><div class="card-body">' +
            NS.ui.renderDonutChart(repHarian.per_metode.map(function (m) { return { label: NS.getMetodeLabel(m.metode), value: m.total }; })) +
          '</div></div>' +
          '<div class="card"><div class="card-header"><h3 class="card-title">Pendapatan per Dokter Hari Ini</h3></div><div class="card-body">' +
            NS.ui.renderBarChart(repHarian.per_dokter.map(function (d) { return { label: d.nama_dokter.replace('dr. ', '').replace(', Sp.DVE', ''), value: d.total_pendapatan }; }), { valueFormatter: NS.formatRupiah }) +
          '</div></div>' +
        '</div>' +
        '<div class="card"><div class="card-header"><h3 class="card-title">Daftar Invoice Hari Ini</h3></div><div class="table-wrap"><table class="data-table"><thead><tr><th>No. Invoice</th><th>Pasien</th><th>Dokter</th><th class="text-right">Total</th><th>Status</th></tr></thead><tbody>' +
          (invRows || '<tr><td colspan="5" class="text-center text-muted" style="padding:24px">Belum ada invoice hari ini</td></tr>') +
        '</tbody></table></div></div>';
    } else if (activeTab === 'bulanan' || activeTab === 'range') {
      var perHariBars = repAll.per_hari.map(function (h) {
        return { label: h.hari.slice(5), value: h.pendapatan };
      });
      var labelJudul = activeTab === 'bulanan' ? 'Ringkasan Bulan Berjalan' : 'Ringkasan Rentang Tanggal';
      bodyHtml =
        '<div class="stat-grid-4">' +
          miniStat('Total Pendapatan', NS.formatRupiah(repAll.total_pendapatan), 'wallet', 'emerald') +
          miniStat('Total Invoice', repAll.total_invoice, 'receipt', 'blue') +
          miniStat('Total Pasien', data.pasien.length, 'users', 'purple') +
          miniStat('Rata-rata Invoice', NS.formatRupiah(repAll.total_invoice ? Math.round(repAll.total_pendapatan / repAll.total_invoice) : 0), 'bar-chart', 'orange') +
        '</div>' +
        '<div class="grid-2">' +
          '<div class="card"><div class="card-header"><h3 class="card-title">Tren Pendapatan Harian (' + labelJudul + ')</h3></div><div class="card-body">' +
            NS.ui.renderBarChart(perHariBars, { valueFormatter: NS.formatRupiah }) +
          '</div></div>' +
          '<div class="card"><div class="card-header"><h3 class="card-title">Distribusi Metode Bayar</h3></div><div class="card-body">' +
            NS.ui.renderDonutChart(repAll.per_metode.map(function (m) { return { label: NS.getMetodeLabel(m.metode), value: m.total }; })) +
          '</div></div>' +
        '</div>' +
        '<div class="card"><div class="card-header"><h3 class="card-title">Rekap Harian</h3></div><div class="table-wrap"><table class="data-table"><thead><tr><th>Tanggal</th><th class="text-center">Jumlah Invoice</th><th class="text-right">Pendapatan Lunas</th></tr></thead><tbody>' +
          repAll.per_hari.map(function (h) {
            return '<tr><td class="font-mono">' + NS.escapeHtml(NS.formatTanggalShort(h.hari)) + '</td><td class="text-center">' + h.jumlah_invoice + '</td><td class="text-right font-semibold">' + NS.formatRupiah(h.pendapatan) + '</td></tr>';
          }).join('') +
        '</tbody></table></div></div>';
    } else if (activeTab === 'layanan') {
      bodyHtml =
        '<div class="grid-2">' +
          '<div class="card"><div class="card-header"><h3 class="card-title">Per Kategori Layanan</h3></div><div class="card-body">' +
            NS.ui.renderDonutChart(repAll.per_kategori_layanan.map(function (k) { return { label: NS.getKategoriLabel(k.kategori), value: k.total }; })) +
          '</div></div>' +
          '<div class="card"><div class="card-header"><h3 class="card-title">Layanan Terpopuler</h3></div><div class="card-body">' +
            NS.ui.renderBarChart(repAll.top_layanan.slice(0, 5).map(function (x) { return { label: x.nama.split(' ').slice(0, 2).join(' '), value: x.total }; }), { valueFormatter: NS.formatRupiah }) +
          '</div></div>' +
        '</div>' +
        '<div class="card"><div class="card-header"><h3 class="card-title">Rincian Pendapatan Layanan</h3></div><div class="table-wrap"><table class="data-table"><thead><tr><th>Layanan</th><th>Kategori</th><th class="text-center">Jumlah</th><th class="text-right">Total</th></tr></thead><tbody>' +
          repAll.top_layanan.map(function (l) {
            return '<tr><td class="font-medium">' + NS.escapeHtml(l.nama) + '</td><td>' + NS.escapeHtml(NS.getKategoriLabel(l.kategori)) + '</td><td class="text-center">' + l.jumlah + '</td><td class="text-right font-semibold">' + NS.formatRupiah(l.total) + '</td></tr>';
          }).join('') +
        '</tbody></table></div></div>';
    } else if (activeTab === 'produk') {
      bodyHtml =
        '<div class="grid-2">' +
          '<div class="card"><div class="card-header"><h3 class="card-title">Per Kategori Produk</h3></div><div class="card-body">' +
            NS.ui.renderDonutChart(repAll.per_kategori_produk.map(function (k) { return { label: NS.getKategoriLabel(k.kategori), value: k.total }; })) +
          '</div></div>' +
          '<div class="card"><div class="card-header"><h3 class="card-title">Produk Terlaris</h3></div><div class="card-body">' +
            NS.ui.renderBarChart(repAll.top_produk.slice(0, 5).map(function (x) { return { label: x.nama.split(' ').slice(0, 2).join(' '), value: x.total }; }), { valueFormatter: NS.formatRupiah }) +
          '</div></div>' +
        '</div>' +
        '<div class="card"><div class="card-header"><h3 class="card-title">Rincian Penjualan Produk</h3></div><div class="table-wrap"><table class="data-table"><thead><tr><th>Produk</th><th>Kategori</th><th class="text-center">Terjual</th><th class="text-right">Total</th></tr></thead><tbody>' +
          repAll.top_produk.map(function (p) {
            return '<tr><td class="font-medium">' + NS.escapeHtml(p.nama) + '</td><td>' + NS.escapeHtml(NS.getKategoriLabel(p.kategori)) + '</td><td class="text-center">' + p.jumlah + '</td><td class="text-right font-semibold">' + NS.formatRupiah(p.total) + '</td></tr>';
          }).join('') +
        '</tbody></table></div></div>';
    } else if (activeTab === 'dokter') {
      bodyHtml =
        '<div class="card"><div class="card-header"><h3 class="card-title">Performa Dokter</h3></div><div class="card-body">' +
          NS.ui.renderBarChart(repAll.per_dokter.map(function (d) { return { label: d.nama_dokter.replace('dr. ', '').replace(', Sp.DVE', ''), value: d.total_pendapatan }; }), { valueFormatter: NS.formatRupiah }) +
        '</div></div>' +
        '<div class="card"><div class="card-header"><h3 class="card-title">Tabel Kontribusi Dokter</h3></div><div class="table-wrap"><table class="data-table"><thead><tr><th>Dokter</th><th class="text-center">Jumlah Transaksi</th><th class="text-right">Rata-rata</th><th class="text-right">Total Pendapatan</th></tr></thead><tbody>' +
          repAll.per_dokter.map(function (d) {
            return '<tr><td class="font-medium">' + NS.escapeHtml(d.nama_dokter) + '</td><td class="text-center">' + d.jumlah_pasien + '</td><td class="text-right">' + NS.formatRupiah(d.rata_rata) + '</td><td class="text-right font-semibold text-emerald">' + NS.formatRupiah(d.total_pendapatan) + '</td></tr>';
          }).join('') +
        '</tbody></table></div></div>';
    } else if (activeTab === 'rme') {
      var rmeTotal = data.rme.length;
      var rmeFinal = data.rme.filter(function (r) { return r.status === 'final'; }).length;
      var rmeDraft = rmeTotal - rmeFinal;
      var rmeByDoc = {};
      data.rme.forEach(function (r) { rmeByDoc[r.nama_dokter] = (rmeByDoc[r.nama_dokter] || 0) + 1; });

      bodyHtml =
        '<div class="stat-grid-3">' +
          miniStat('Total Rekam Medis', rmeTotal, 'file-text', 'blue') +
          miniStat('Status Final', rmeFinal, 'check-circle', 'green') +
          miniStat('Status Draft', rmeDraft, 'clock', 'yellow') +
        '</div>' +
        '<div class="grid-2">' +
          '<div class="card"><div class="card-header"><h3 class="card-title">Status RME</h3></div><div class="card-body">' +
            NS.ui.renderDonutChart([{ label: 'Final', value: rmeFinal, color: '#10b981' }, { label: 'Draft', value: rmeDraft, color: '#f59e0b' }], { valueFormatter: function (v) { return v + ' RME'; } }) +
          '</div></div>' +
          '<div class="card"><div class="card-header"><h3 class="card-title">RME per Dokter</h3></div><div class="card-body">' +
            NS.ui.renderBarChart(Object.keys(rmeByDoc).map(function (k) { return { label: k.replace('dr. ', '').replace(', Sp.DVE', ''), value: rmeByDoc[k] }; }), { valueFormatter: function (v) { return v + ' RME'; }, shortFormatter: function (v) { return String(Math.round(v)); } }) +
          '</div></div>' +
        '</div>';
    }

    container.innerHTML =
      '<div class="page-container">' +
        '<div class="page-header">' +
          '<div><h1 class="page-title">' + (isKasir ? 'Laporan Pembayaran' : 'Laporan Klinik') + '</h1><p class="page-subtitle">Dihitung otomatis dari transaksi demo — lunasi invoice di Kasir untuk melihat angka bertambah!</p></div>' +
          '<button type="button" class="btn btn-primary btn-sm" id="btn-export-laporan">' + NS.icon('download', 14) + ' Export PDF / Cetak</button>' +
        '</div>' +
        '<div class="tabs-list">' + tabsHtml + '</div>' +
        bodyHtml +
      '</div>';

    container.querySelectorAll('[data-lap-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeTab = btn.getAttribute('data-lap-tab');
        NS.render();
      });
    });

    container.querySelector('#btn-export-laporan').addEventListener('click', function () {
      NS.ui.openModal({
        titleHtml: NS.icon('download', 18) + ' Export Laporan PDF',
        description: 'Pada aplikasi asli, tombol ini menghasilkan file PDF menggunakan @react-pdf/renderer.',
        size: 'sm',
        bodyHtml:
          '<div class="alert alert-emerald">' + NS.icon('check-circle', 18) +
            '<span>Laporan tab <strong>' + NS.escapeHtml(activeTab.toUpperCase()) + '</strong> siap dicetak atau disimpan sebagai PDF melalui dialog cetak browser.</span>' +
          '</div>',
        footerHtml:
          '<button type="button" class="btn btn-outline" data-modal-close>Tutup</button>' +
          '<button type="button" class="btn btn-primary" id="lap-print-btn">' + NS.icon('printer', 14) + ' Cetak Sekarang</button>',
        onMount: function (dlg) {
          dlg.querySelector('#lap-print-btn').addEventListener('click', function () {
            NS.ui.closeModal();
            try { window.print(); } catch (e) {}
          });
        }
      });
    });
  };
})();
