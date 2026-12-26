(function () {
  var NS = (window.SIMKlinik = window.SIMKlinik || {});

  var CHART_COLORS = ['#10b981', '#3b82f6', '#8b5cf6', '#f97316', '#ec4899', '#06b6d4', '#eab308'];

  var STATUS_LABEL = {
    menunggu: 'Menunggu',
    dipanggil: 'Dipanggil',
    selesai: 'Selesai',
    batal: 'Batal',
    draft: 'Draft',
    final: 'Final',
    paket: 'Paket',
    lunas: 'Lunas',
    belum_bayar: 'Belum Bayar',
    terkirim: 'Terkirim',
    gagal: 'Gagal',
    aktif: 'Aktif',
    nonaktif: 'Nonaktif',
    'belum generate invoice': 'Belum Generate Invoice',
    'belum bayar': 'Belum Bayar'
  };

  var ui = {};

  ui.statusBadge = function (status, labelOverride) {
    var s = String(status || 'draft').toLowerCase();
    var cssKey = s.replace(/\s+/g, '_');
    if (cssKey === 'belum_generate_invoice' || cssKey === 'belum_bayar') cssKey = 'belum_bayar';
    var label = labelOverride || STATUS_LABEL[s] || status;
    return '<span class="badge badge-' + NS.escapeHtml(cssKey) + '">' + NS.escapeHtml(label) + '</span>';
  };

  ui.toast = function (message, type) {
    var root = document.getElementById('toast-root');
    if (!root) return;
    var t = type || 'success';
    var iconName = t === 'error' ? 'x-circle' : t === 'warning' ? 'alert-triangle' : t === 'info' ? 'info' : 'check-circle';
    var el = document.createElement('div');
    el.className = 'toast-item toast-' + t;
    el.innerHTML = NS.icon(iconName, 17) + '<span>' + NS.escapeHtml(message) + '</span>';
    root.appendChild(el);
    setTimeout(function () {
      el.style.opacity = '0';
      el.style.transform = 'translateX(16px)';
      el.style.transition = 'opacity 0.2s ease, transform 0.2s ease';
      setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 220);
    }, 3200);
  };

  ui.openModal = function (opts) {
    var dlg = document.getElementById('app-dialog');
    if (!dlg) return;
    dlg.className = 'modal-dialog' + (opts.size ? ' modal-' + opts.size : '');
    var descHtml = opts.description ? '<p class="modal-desc">' + NS.escapeHtml(opts.description) + '</p>' : '';
    var footerHtml = opts.footerHtml ? '<div class="modal-footer">' + opts.footerHtml + '</div>' : '';

    dlg.innerHTML =
      '<div class="modal-header">' +
        '<div class="min-w-0">' +
          '<h3 class="modal-title">' + (opts.titleHtml || NS.escapeHtml(opts.title || '')) + '</h3>' +
          descHtml +
        '</div>' +
        '<button type="button" class="btn btn-ghost btn-icon" data-modal-close aria-label="Tutup">' + NS.icon('x', 18) + '</button>' +
      '</div>' +
      '<div class="modal-body">' + (opts.bodyHtml || '') + '</div>' +
      footerHtml;

    dlg.querySelectorAll('[data-modal-close]').forEach(function (btn) {
      btn.addEventListener('click', function () { ui.closeModal(); });
    });

    dlg.onclick = function (ev) {
      if (ev.target === dlg) ui.closeModal();
    };

    if (typeof dlg.showModal === 'function') {
      if (!dlg.open) dlg.showModal();
    } else {
      dlg.setAttribute('open', 'open');
    }

    if (typeof opts.onMount === 'function') {
      opts.onMount(dlg);
    }
  };

  ui.closeModal = function () {
    var dlg = document.getElementById('app-dialog');
    if (!dlg) return;
    if (typeof dlg.close === 'function' && dlg.open) {
      dlg.close();
    } else {
      dlg.removeAttribute('open');
    }
  };

  ui.confirm = function (opts) {
    ui.openModal({
      title: opts.title || 'Konfirmasi',
      description: opts.description || '',
      size: 'sm',
      bodyHtml: opts.bodyHtml || '<p class="text-sm text-muted">Apakah Anda yakin ingin melanjutkan tindakan ini?</p>',
      footerHtml:
        '<button type="button" class="btn btn-outline" data-modal-close>Batal</button>' +
        '<button type="button" class="btn ' + (opts.danger ? 'btn-danger' : 'btn-primary') + '" id="modal-confirm-btn">' + NS.escapeHtml(opts.confirmLabel || 'Ya, Lanjutkan') + '</button>',
      onMount: function (dlg) {
        var btn = dlg.querySelector('#modal-confirm-btn');
        if (btn) {
          btn.addEventListener('click', function () {
            ui.closeModal();
            if (typeof opts.onConfirm === 'function') opts.onConfirm();
          });
        }
      }
    });
  };

  // Pure SVG Bar Chart
  ui.renderBarChart = function (items, opts) {
    if (!items || items.length === 0) {
      return '<div class="empty-state" style="padding:28px 12px"><span class="text-sm">Belum ada data grafik</span></div>';
    }
    var o = opts || {};
    var width = 520;
    var height = o.height || 230;
    var padLeft = 64;
    var padRight = 18;
    var padTop = 22;
    var padBottom = 46;
    var chartW = width - padLeft - padRight;
    var chartH = height - padTop - padBottom;
    var fmt = o.valueFormatter || function (v) { return v.toLocaleString('id-ID'); };
    var shortFmt = o.shortFormatter || function (v) {
      if (v >= 1000000) return (v / 1000000).toFixed(1).replace('.0', '') + 'jt';
      if (v >= 1000) return Math.round(v / 1000) + 'rb';
      return String(v);
    };

    var maxVal = Math.max.apply(null, items.map(function (it) { return Number(it.value) || 0; })) || 1;
    var step = chartW / items.length;
    var barW = Math.min(48, Math.max(16, step * 0.6));

    var gridHtml = '';
    for (var g = 0; g <= 4; g++) {
      var gv = (maxVal / 4) * g;
      var gy = padTop + chartH - (chartH * g) / 4;
      gridHtml += '<line x1="' + padLeft + '" y1="' + gy + '" x2="' + (width - padRight) + '" y2="' + gy + '" stroke="#e5e7eb" stroke-dasharray="3,3" />';
      gridHtml += '<text x="' + (padLeft - 8) + '" y="' + (gy + 4) + '" text-anchor="end" font-size="10.5" fill="#6b7280">' + NS.escapeHtml(shortFmt(gv)) + '</text>';
    }

    var barsHtml = '';
    items.forEach(function (it, idx) {
      var val = Number(it.value) || 0;
      var bh = Math.max(2, (val / maxVal) * chartH);
      var bx = padLeft + idx * step + (step - barW) / 2;
      var by = padTop + chartH - bh;
      var color = it.color || CHART_COLORS[idx % CHART_COLORS.length];
      var lbl = String(it.label || '');
      if (lbl.length > 12) lbl = lbl.slice(0, 11) + '…';

      barsHtml +=
        '<g>' +
          '<title>' + NS.escapeHtml(it.label + ': ' + fmt(val)) + '</title>' +
          '<rect x="' + bx + '" y="' + by + '" width="' + barW + '" height="' + bh + '" rx="5" fill="' + color + '" opacity="0.92" />' +
          '<text x="' + (bx + barW / 2) + '" y="' + (by - 5) + '" text-anchor="middle" font-size="10" font-weight="600" fill="#374151">' + NS.escapeHtml(shortFmt(val)) + '</text>' +
          '<text x="' + (bx + barW / 2) + '" y="' + (padTop + chartH + 18) + '" text-anchor="middle" font-size="10.5" fill="#4b5563">' + NS.escapeHtml(lbl) + '</text>' +
        '</g>';
    });

    return (
      '<div class="chart-box">' +
        '<svg viewBox="0 0 ' + width + ' ' + height + '" class="bar-chart-svg" role="img" aria-label="Grafik Batang">' +
          gridHtml + barsHtml +
        '</svg>' +
      '</div>'
    );
  };

  // Pure SVG Donut Chart
  ui.renderDonutChart = function (items, opts) {
    var filtered = (items || []).filter(function (it) { return Number(it.value) > 0; });
    if (filtered.length === 0) {
      return '<div class="empty-state" style="padding:28px 12px"><span class="text-sm">Belum ada data distribusi</span></div>';
    }
    var o = opts || {};
    var fmt = o.valueFormatter || NS.formatRupiah;
    var total = filtered.reduce(function (s, it) { return s + Number(it.value); }, 0) || 1;
    var size = 160;
    var cx = 80;
    var cy = 80;
    var r = 56;
    var strokeW = 24;
    var circ = 2 * Math.PI * r;
    var offset = 0;

    var segs = '';
    var legend = '';
    filtered.forEach(function (it, idx) {
      var val = Number(it.value);
      var pct = val / total;
      var len = pct * circ;
      var color = it.color || CHART_COLORS[idx % CHART_COLORS.length];
      segs +=
        '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + color + '" stroke-width="' + strokeW + '" ' +
        'stroke-dasharray="' + len.toFixed(2) + ' ' + (circ - len).toFixed(2) + '" ' +
        'stroke-dashoffset="' + (-offset).toFixed(2) + '" transform="rotate(-90 ' + cx + ' ' + cy + ')">' +
        '<title>' + NS.escapeHtml(it.label + ': ' + fmt(val) + ' (' + Math.round(pct * 100) + '%)') + '</title></circle>';
      offset += len;

      legend +=
        '<div class="legend-item">' +
          '<div class="flex items-center gap-2 min-w-0">' +
            '<span class="legend-dot" style="background:' + color + '"></span>' +
            '<span class="truncate">' + NS.escapeHtml(it.label) + '</span>' +
          '</div>' +
          '<span class="font-semibold" style="white-space:nowrap">' + Math.round(pct * 100) + '% · ' + NS.escapeHtml(fmt(val)) + '</span>' +
        '</div>';
    });

    return (
      '<div class="donut-layout">' +
        '<svg width="' + size + '" height="' + size + '" viewBox="0 0 ' + size + ' ' + size + '" role="img" aria-label="Grafik Donut">' +
          segs +
          '<text x="' + cx + '" y="' + (cy - 4) + '" text-anchor="middle" font-size="10.5" fill="#6b7280">Total</text>' +
          '<text x="' + cx + '" y="' + (cy + 13) + '" text-anchor="middle" font-size="11.5" font-weight="700" fill="#111827">' + NS.escapeHtml(filtered.length + ' kat.') + '</text>' +
        '</svg>' +
        '<div class="chart-legend">' + legend + '</div>' +
      '</div>'
    );
  };

  // Authentic 58mm Thermal Receipt Preview
  ui.openThermalReceiptModal = function (inv) {
    var cfg = NS.store.getData().pengaturan;
    var itemsHtml = (inv.items || []).map(function (it) {
      return (
        '<div class="t-item-name">' + NS.escapeHtml(it.nama_item) + '</div>' +
        '<div class="t-row"><span>&nbsp;&nbsp;' + it.qty + ' x ' + NS.formatRupiah(it.harga_satuan) + '</span><span>' + NS.formatRupiah(it.subtotal) + '</span></div>'
      );
    }).join('');

    var paysHtml = (inv.pembayaran || []).map(function (p) {
      return (
        '<div class="t-row"><span>Metode</span><span>' + NS.escapeHtml(String(p.metode).toUpperCase()) + '</span></div>' +
        '<div class="t-row"><span>Nominal</span><span>' + NS.formatRupiah(p.nominal) + '</span></div>' +
        (p.kembalian > 0 ? '<div class="t-row"><span>Kembalian</span><span>' + NS.formatRupiah(p.kembalian) + '</span></div>' : '')
      );
    }).join('');

    var sisa = Math.max(0, (inv.total || 0) - (inv.total_dibayar || 0));
    var statusLabel = inv.status === 'lunas' ? 'LUNAS' : inv.status === 'belum_bayar' ? 'BELUM LUNAS' : String(inv.status).toUpperCase();

    ui.openModal({
      titleHtml: NS.icon('printer', 18) + ' Preview Struk Thermal (58mm)',
      description: 'Meniru keluaran ESC/POS pada aplikasi desktop Tauri Elrhea Clinic.',
      size: 'sm',
      bodyHtml:
        '<div class="thermal-stage">' +
          '<div class="thermal-paper">' +
            '<div class="t-center t-title">' + NS.escapeHtml(String(cfg.nama_klinik || 'ELRHEA CLINIC').toUpperCase()) + '</div>' +
            '<div class="t-center" style="font-size:10.5px;margin-top:2px">' + NS.escapeHtml(cfg.alamat_klinik) + '</div>' +
            '<div class="t-center" style="font-size:10.5px">Telp: ' + NS.escapeHtml(cfg.no_telepon_klinik) + '</div>' +
            '<div class="t-line"></div>' +
            '<div class="t-center t-bold">INVOICE</div>' +
            '<div class="t-center">' + NS.escapeHtml(inv.no_invoice) + '</div>' +
            '<div class="t-line"></div>' +
            '<div class="t-row"><span>Tanggal</span><span>' + NS.escapeHtml(NS.formatTanggalShort(inv.created_at)) + '</span></div>' +
            '<div class="t-row"><span>Jam</span><span>' + NS.escapeHtml(NS.formatWaktu(inv.created_at)) + '</span></div>' +
            '<div class="t-line"></div>' +
            '<div class="t-bold">Pasien:</div>' +
            '<div>' + NS.escapeHtml(inv.nama_pasien || '-') + '</div>' +
            '<div class="t-row"><span>Dokter</span><span style="text-align:right">' + NS.escapeHtml((inv.nama_dokter || '-').replace(', Sp.DVE', '')) + '</span></div>' +
            '<div class="t-row"><span>Kasir</span><span>' + NS.escapeHtml(inv.nama_karyawan || '-') + '</span></div>' +
            '<div class="t-line"></div>' +
            '<div class="t-bold">Daftar Layanan &amp; Produk:</div>' +
            itemsHtml +
            '<div class="t-line"></div>' +
            (inv.diskon > 0
              ? '<div class="t-row"><span>Subtotal</span><span>' + NS.formatRupiah(inv.subtotal) + '</span></div>' +
                '<div class="t-row"><span>Diskon</span><span>- ' + NS.formatRupiah(inv.diskon) + '</span></div>'
              : '') +
            '<div class="t-row t-bold" style="font-size:12.5px"><span>TOTAL</span><span>' + NS.formatRupiah(inv.total) + '</span></div>' +
            '<div class="t-line"></div>' +
            '<div class="t-row"><span>Sudah Bayar</span><span>' + NS.formatRupiah(inv.total_dibayar || 0) + '</span></div>' +
            '<div class="t-row"><span>Sisa Tagihan</span><span>' + NS.formatRupiah(sisa) + '</span></div>' +
            (paysHtml ? '<div class="t-line"></div>' + paysHtml : '') +
            '<div class="t-line"></div>' +
            '<div class="t-center t-bold">STATUS: ' + NS.escapeHtml(statusLabel) + '</div>' +
            '<div class="t-line"></div>' +
            '<div class="t-center" style="font-size:10.5px;margin-top:6px">' + NS.escapeHtml(cfg.footer_invoice || 'Terima kasih atas kunjungan Anda') + '</div>' +
          '</div>' +
        '</div>',
      footerHtml:
        '<button type="button" class="btn btn-outline" data-modal-close>Tutup</button>' +
        '<button type="button" class="btn btn-primary" id="thermal-print-btn">' + NS.icon('printer', 15) + ' Cetak Struk</button>',
      onMount: function (dlg) {
        var btn = dlg.querySelector('#thermal-print-btn');
        if (btn) btn.addEventListener('click', function () {
          try { window.print(); } catch (e) { ui.toast('Dialog cetak dibuka', 'info'); }
        });
      }
    });
  };

  // A4 Printable Invoice Preview
  ui.openInvoicePrintModal = function (inv) {
    var cfg = NS.store.getData().pengaturan;
    var rows = (inv.items || []).map(function (it) {
      return (
        '<tr>' +
          '<td>' + NS.escapeHtml(it.nama_item) + '</td>' +
          '<td>' + NS.escapeHtml(it.jenis) + '</td>' +
          '<td class="text-center">' + it.qty + '</td>' +
          '<td class="text-right">' + NS.formatRupiah(it.harga_satuan) + '</td>' +
          '<td class="text-right font-semibold">' + NS.formatRupiah(it.subtotal) + '</td>' +
        '</tr>'
      );
    }).join('');

    ui.openModal({
      titleHtml: NS.icon('download', 18) + ' Preview Invoice A4 (Export PDF)',
      description: 'Tata letak invoice resmi yang dihasilkan dari @react-pdf/renderer di proyek asli.',
      size: 'lg',
      bodyHtml:
        '<div class="a4-preview">' +
          '<div class="a4-header">' +
            '<div>' +
              '<div style="font-size:22px;font-weight:800;color:#059669">' + NS.escapeHtml(cfg.nama_klinik) + '</div>' +
              '<div class="text-xs text-muted" style="margin-top:3px">' + NS.escapeHtml(cfg.alamat_klinik) + '</div>' +
              '<div class="text-xs text-muted">Telp: ' + NS.escapeHtml(cfg.no_telepon_klinik) + '</div>' +
            '</div>' +
            '<div style="text-align:right">' +
              '<div style="font-size:18px;font-weight:700">INVOICE</div>' +
              '<div class="font-mono text-sm text-muted">' + NS.escapeHtml(inv.no_invoice) + '</div>' +
              '<div style="margin-top:6px">' + ui.statusBadge(inv.status) + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="grid-2 mb-4" style="font-size:13px">' +
            '<div><div class="text-muted text-xs">Pasien</div><div class="font-semibold">' + NS.escapeHtml(inv.nama_pasien) + '</div><div class="text-xs text-muted">' + NS.escapeHtml(inv.no_rekam_medis || '-') + '</div></div>' +
            '<div style="text-align:right"><div class="text-muted text-xs">Tanggal</div><div class="font-semibold">' + NS.escapeHtml(NS.formatTanggalWaktu(inv.created_at)) + '</div><div class="text-xs text-muted">Dokter: ' + NS.escapeHtml(inv.nama_dokter || '-') + '</div></div>' +
          '</div>' +
          '<div class="table-wrap" style="border:1px solid #e5e7eb;border-radius:8px">' +
            '<table class="data-table">' +
              '<thead><tr><th>Item</th><th>Jenis</th><th class="text-center">Qty</th><th class="text-right">Harga</th><th class="text-right">Subtotal</th></tr></thead>' +
              '<tbody>' + rows + '</tbody>' +
            '</table>' +
          '</div>' +
          '<div style="margin-top:16px;margin-left:auto;max-width:280px;font-size:13.5px">' +
            '<div class="info-row"><span class="info-label">Subtotal</span><span class="info-value">' + NS.formatRupiah(inv.subtotal) + '</span></div>' +
            '<div class="info-row"><span class="info-label">Diskon</span><span class="info-value">- ' + NS.formatRupiah(inv.diskon || 0) + '</span></div>' +
            '<div class="info-row" style="font-size:16px"><span class="font-bold text-emerald">TOTAL</span><span class="font-bold text-emerald">' + NS.formatRupiah(inv.total) + '</span></div>' +
            '<div class="info-row"><span class="info-label">Dibayar</span><span class="info-value">' + NS.formatRupiah(inv.total_dibayar || 0) + '</span></div>' +
          '</div>' +
          '<p class="text-xs text-muted text-center" style="margin-top:26px;padding-top:12px;border-top:1px solid #e5e7eb">' + NS.escapeHtml(cfg.footer_invoice) + '</p>' +
        '</div>',
      footerHtml:
        '<button type="button" class="btn btn-outline" data-modal-close>Tutup</button>' +
        '<button type="button" class="btn btn-primary" id="a4-print-btn">' + NS.icon('printer', 15) + ' Cetak / Simpan PDF</button>',
      onMount: function (dlg) {
        var btn = dlg.querySelector('#a4-print-btn');
        if (btn) btn.addEventListener('click', function () {
          try { window.print(); } catch (e) { ui.toast('Dialog cetak dibuka', 'info'); }
        });
      }
    });
  };

  NS.ui = ui;
})();
