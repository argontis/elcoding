(function () {
  var NS = (window.SIMKlinik = window.SIMKlinik || {});
  NS.views = NS.views || {};

  var paymentEntries = [{ jumlah: '', metode: 'tunai' }];
  var currentInvId = null;

  NS.views.kasirList = function (container, ctx) {
    var role = ctx.role || NS.store.getSession().role;
    var basePath = role === 'karyawan' ? '/karyawan/kasir' : '/admin/kasir';
    var data = NS.store.getData();
    var list = data.invoices;

    var desktopRows = list.map(function (inv) {
      return (
        '<tr>' +
          '<td class="font-mono font-semibold text-sm">' + NS.escapeHtml(inv.no_invoice) + '</td>' +
          '<td class="font-medium">' + NS.escapeHtml(inv.nama_pasien) + '</td>' +
          '<td>' + NS.formatRupiah(inv.total) + '</td>' +
          '<td>' + NS.formatRupiah(inv.total_dibayar || 0) + '</td>' +
          '<td>' + NS.ui.statusBadge(inv.status) + '</td>' +
          '<td class="text-sm text-muted">' + NS.escapeHtml(NS.formatTanggalShort(inv.created_at)) + '</td>' +
          '<td class="text-right">' +
            '<div class="flex justify-end gap-1">' +
              '<button type="button" class="btn btn-sm btn-ghost" data-inv-thermal="' + inv.id + '" title="Struk Thermal">' + NS.icon('printer', 14) + '</button>' +
              '<button type="button" class="btn btn-sm btn-outline" data-inv-detail="' + inv.id + '">' + NS.icon('eye', 14) + ' Detail</button>' +
            '</div>' +
          '</td>' +
        '</tr>'
      );
    }).join('');

    var mobileCards = list.map(function (inv) {
      return (
        '<div class="mobile-record-card">' +
          '<div class="flex justify-between items-start gap-2">' +
            '<div><div class="font-mono text-xs font-semibold">' + NS.escapeHtml(inv.no_invoice) + '</div><div class="font-semibold">' + NS.escapeHtml(inv.nama_pasien) + '</div></div>' +
            NS.ui.statusBadge(inv.status) +
          '</div>' +
          '<div class="flex justify-between text-sm"><span class="text-muted">Total</span><strong>' + NS.formatRupiah(inv.total) + '</strong></div>' +
          '<div class="mobile-record-actions">' +
            '<button type="button" class="btn btn-sm btn-primary" data-inv-detail="' + inv.id + '">' + NS.icon('eye', 14) + ' Detail</button>' +
            '<button type="button" class="btn btn-sm btn-outline" data-inv-thermal="' + inv.id + '">' + NS.icon('printer', 14) + ' Struk</button>' +
          '</div>' +
        '</div>'
      );
    }).join('');

    container.innerHTML =
      '<div class="page-container">' +
        '<div class="page-header">' +
          '<h1 class="page-title">Kasir</h1>' +
          '<button type="button" class="btn btn-primary" id="btn-gen-invoice">' + NS.icon('file-text', 15) + ' Generate Invoice</button>' +
        '</div>' +
        '<div class="card">' +
          '<div class="card-header"><h2 class="card-title">Daftar Invoice (' + list.length + ')</h2></div>' +
          '<div class="desktop-only table-wrap">' +
            '<table class="data-table">' +
              '<thead><tr><th>No. Invoice</th><th>Pasien</th><th>Total</th><th>Dibayar</th><th>Status</th><th>Tanggal</th><th class="text-right">Aksi</th></tr></thead>' +
              '<tbody>' + desktopRows + '</tbody>' +
            '</table>' +
          '</div>' +
          '<div class="mobile-only card-body-tight"><div class="mobile-record-list">' + mobileCards + '</div></div>' +
        '</div>' +
      '</div>';

    container.querySelector('#btn-gen-invoice').addEventListener('click', function () {
      var pending = data.antrian.filter(function (a) { return a.status === 'selesai' && !a.has_invoice; });
      if (role === 'karyawan') {
        var opts = pending.map(function (p) {
          return '<option value="' + p.id + '">' + NS.escapeHtml(p.no_antrian + ' — ' + p.nama_pasien + ' (' + p.nama_layanan + ')') + '</option>';
        }).join('');
        NS.ui.openModal({
          title: 'Generate Invoice',
          description: 'Pilih pendaftaran selesai untuk dibuatkan invoice.',
          size: 'sm',
          bodyHtml: pending.length === 0
            ? '<p class="text-sm text-muted">Tidak ada pendaftaran selesai yang menunggu invoice.</p>'
            : '<div class="form-group"><label class="form-label">Pendaftaran Selesai</label><select id="pick-pend-inv" class="select">' + opts + '</select></div>',
          footerHtml: pending.length === 0
            ? '<button type="button" class="btn btn-outline" data-modal-close>Tutup</button>'
            : '<button type="button" class="btn btn-outline" data-modal-close>Batal</button><button type="button" class="btn btn-primary" id="do-gen-one">Generate</button>',
          onMount: function (dlg) {
            var b = dlg.querySelector('#do-gen-one');
            if (b) b.addEventListener('click', function () {
              var id = dlg.querySelector('#pick-pend-inv').value;
              var inv = NS.store.generateInvoice(id);
              NS.ui.closeModal();
              if (inv) NS.ui.toast('Invoice ' + inv.no_invoice + ' berhasil digenerate!', 'success');
              NS.render();
            });
          }
        });
      } else {
        var created = NS.store.generateAllPendingInvoices();
        if (created.length > 0) {
          NS.ui.toast(created.length + ' invoice berhasil digenerate otomatis!', 'success');
          NS.render();
        } else {
          NS.ui.toast('Tidak ada pendaftaran selesai yang memerlukan invoice.', 'info');
        }
      }
    });

    container.querySelectorAll('[data-inv-detail]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        NS.navigate(basePath + '/view?id=' + btn.getAttribute('data-inv-detail'));
      });
    });

    container.querySelectorAll('[data-inv-thermal]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var inv = data.invoices.find(function (i) { return i.id === Number(btn.getAttribute('data-inv-thermal')); });
        if (inv) NS.ui.openThermalReceiptModal(inv);
      });
    });
  };

  NS.views.kasirDetail = function (container, ctx) {
    var role = ctx.role || NS.store.getSession().role;
    var backHref = role === 'kasir' ? '/kasir/dashboard' : role === 'karyawan' ? '/karyawan/kasir' : '/admin/kasir';
    var id = Number(ctx.query.id);
    var inv = NS.store.getData().invoices.find(function (i) { return i.id === id; });

    if (currentInvId !== id) {
      currentInvId = id;
      paymentEntries = [{ jumlah: '', metode: 'tunai' }];
    }

    if (!inv) {
      container.innerHTML = '<div class="page-container"><button type="button" class="btn btn-ghost btn-sm" id="inv-back-btn">' + NS.icon('arrow-left', 14) + ' Kembali</button><div class="alert alert-danger">Invoice tidak ditemukan.</div></div>';
      container.querySelector('#inv-back-btn').addEventListener('click', function () { NS.navigate(backHref); });
      return;
    }

    var sisa = Math.max(0, (inv.total || 0) - (inv.total_dibayar || 0));
    var itemRows = (inv.items || []).map(function (it) {
      return (
        '<tr>' +
          '<td class="font-medium">' + NS.escapeHtml(it.nama_item) + '</td>' +
          '<td><span class="badge badge-neutral">' + NS.escapeHtml(it.jenis) + '</span></td>' +
          '<td class="text-center">' + it.qty + '</td>' +
          '<td class="text-right">' + NS.formatRupiah(it.harga_satuan) + '</td>' +
          '<td class="text-right font-semibold">' + NS.formatRupiah(it.subtotal) + '</td>' +
        '</tr>'
      );
    }).join('');

    var payHistoryRows = (inv.pembayaran || []).map(function (p) {
      return (
        '<tr>' +
          '<td>' + NS.escapeHtml(NS.getMetodeLabel(p.metode)) + '</td>' +
          '<td class="font-semibold">' + NS.formatRupiah(p.nominal) + '</td>' +
          '<td>' + NS.formatRupiah(p.kembalian || 0) + '</td>' +
          '<td class="text-sm text-muted">' + NS.escapeHtml(NS.formatTanggalWaktu(p.waktu_bayar)) + '</td>' +
        '</tr>'
      );
    }).join('');

    var payInputsHtml = paymentEntries.map(function (pe, idx) {
      return (
        '<div class="flex flex-wrap gap-2 items-end" data-pay-row="' + idx + '">' +
          '<div class="form-group" style="flex:1;min-width:130px">' +
            '<label class="form-label text-xs">Metode Pembayaran</label>' +
            '<select class="select" data-pay-metode="' + idx + '">' +
              '<option value="tunai"' + (pe.metode === 'tunai' ? ' selected' : '') + '>Tunai</option>' +
              '<option value="transfer"' + (pe.metode === 'transfer' ? ' selected' : '') + '>Transfer</option>' +
              '<option value="qris"' + (pe.metode === 'qris' ? ' selected' : '') + '>QRIS</option>' +
              '<option value="debit"' + (pe.metode === 'debit' ? ' selected' : '') + '>Kartu Debit</option>' +
            '</select>' +
          '</div>' +
          '<div class="form-group" style="flex:1.4;min-width:150px">' +
            '<label class="form-label text-xs">Nominal (Rp)</label>' +
            '<input type="number" class="input font-mono" min="0" placeholder="' + sisa + '" data-pay-jumlah="' + idx + '" value="' + NS.escapeHtml(pe.jumlah) + '">' +
          '</div>' +
          (paymentEntries.length > 1
            ? '<button type="button" class="btn btn-icon btn-outline-danger" data-pay-remove="' + idx + '" title="Hapus">' + NS.icon('trash', 14) + '</button>'
            : '') +
        '</div>'
      );
    }).join('');

    container.innerHTML =
      '<div class="page-container">' +
        '<div class="page-header">' +
          '<div class="flex items-center gap-3">' +
            '<button type="button" class="btn btn-ghost btn-icon" id="inv-back-btn">' + NS.icon('arrow-left', 18) + '</button>' +
            '<div>' +
              '<h1 class="page-title font-mono">' + NS.escapeHtml(inv.no_invoice) + '</h1>' +
              '<p class="page-subtitle">' + NS.escapeHtml(inv.nama_pasien) + ' · ' + NS.escapeHtml(NS.formatTanggalWaktu(inv.created_at)) + '</p>' +
            '</div>' +
          '</div>' +
          '<div class="flex flex-wrap items-center gap-2">' +
            NS.ui.statusBadge(inv.status) +
            '<button type="button" class="btn btn-outline btn-sm" id="btn-a4-preview">' + NS.icon('download', 14) + ' Invoice A4</button>' +
            '<button type="button" class="btn btn-primary btn-sm" id="btn-thermal-preview">' + NS.icon('printer', 14) + ' Struk Thermal (58mm)</button>' +
          '</div>' +
        '</div>' +

        '<div class="grid-2">' +
          '<div class="card">' +
            '<div class="card-header"><h2 class="card-title">Informasi Tagihan</h2></div>' +
            '<div class="card-body">' +
              '<div class="info-row"><span class="info-label">Pasien</span><span class="info-value">' + NS.escapeHtml(inv.nama_pasien) + '</span></div>' +
              '<div class="info-row"><span class="info-label">No. RM</span><span class="info-value font-mono">' + NS.escapeHtml(inv.no_rekam_medis || '-') + '</span></div>' +
              '<div class="info-row"><span class="info-label">Dokter</span><span class="info-value">' + NS.escapeHtml(inv.nama_dokter || '-') + '</span></div>' +
              '<div class="info-row"><span class="info-label">Kasir</span><span class="info-value">' + NS.escapeHtml(inv.nama_karyawan || '-') + '</span></div>' +
            '</div>' +
          '</div>' +
          '<div class="card">' +
            '<div class="card-header"><h2 class="card-title">Ringkasan Biaya</h2></div>' +
            '<div class="card-body">' +
              '<div class="info-row"><span class="info-label">Subtotal</span><span class="info-value">' + NS.formatRupiah(inv.subtotal) + '</span></div>' +
              '<div class="info-row"><span class="info-label">Diskon</span><span class="info-value text-red">- ' + NS.formatRupiah(inv.diskon || 0) + '</span></div>' +
              '<div class="info-row"><span class="font-bold">Total Tagihan</span><span class="font-bold text-lg text-emerald">' + NS.formatRupiah(inv.total) + '</span></div>' +
              '<div class="info-row"><span class="info-label">Sudah Dibayar</span><span class="info-value">' + NS.formatRupiah(inv.total_dibayar || 0) + '</span></div>' +
              '<div class="info-row"><span class="info-label">Sisa Tagihan</span><span class="info-value font-bold ' + (sisa > 0 ? 'text-amber' : 'text-emerald') + '">' + NS.formatRupiah(sisa) + '</span></div>' +
            '</div>' +
          '</div>' +
        '</div>' +

        '<div class="card">' +
          '<div class="card-header"><h2 class="card-title">Rincian Item</h2></div>' +
          '<div class="table-wrap">' +
            '<table class="data-table">' +
              '<thead><tr><th>Nama Item</th><th>Jenis</th><th class="text-center">Qty</th><th class="text-right">Harga Satuan</th><th class="text-right">Subtotal</th></tr></thead>' +
              '<tbody>' + itemRows + '</tbody>' +
            '</table>' +
          '</div>' +
        '</div>' +

        (inv.status !== 'lunas'
          ? '<div class="grid-2" id="kasir-payment-card">' +
              '<div class="card">' +
                '<div class="card-header"><h2 class="card-title">Terapkan Diskon (%)</h2></div>' +
                '<div class="card-body">' +
                  '<form id="diskon-form" class="flex gap-2 items-end">' +
                    '<div class="form-group" style="flex:1">' +
                      '<label class="form-label text-xs">Persentase Diskon ' + (role === 'karyawan' ? '(Maks. ' + NS.store.getData().pengaturan.batas_diskon_karyawan + '%)' : '') + '</label>' +
                      '<input id="diskon-persen-input" type="number" min="0" max="100" step="1" class="input" placeholder="cth: 10" required>' +
                    '</div>' +
                    '<button type="submit" class="btn btn-outline-emerald">Terapkan</button>' +
                  '</form>' +
                '</div>' +
              '</div>' +
              '<div class="card">' +
                '<div class="card-header">' +
                  '<h2 class="card-title">Proses Pembayaran</h2>' +
                  '<button type="button" class="btn btn-ghost btn-sm" id="add-pay-method-btn">' + NS.icon('plus', 13) + ' Tambah Metode</button>' +
                '</div>' +
                '<div class="card-body">' +
                  '<form id="payment-form" class="flex flex-col gap-3">' +
                    payInputsHtml +
                    '<div class="flex flex-wrap justify-between items-center gap-2" style="background:#f9fafb;border:1px solid #e5e7eb;border-radius:8px;padding:10px 12px">' +
                      '<div class="text-sm"><span class="text-muted">Total Bayar:</span> <strong id="live-pay-total">Rp 0</strong></div>' +
                      '<div class="text-sm"><span class="text-muted">Kembalian:</span> <strong id="live-pay-change" class="text-emerald">Rp 0</strong></div>' +
                    '</div>' +
                    '<button type="button" class="btn btn-outline btn-sm" id="fill-exact-btn">Isi Nominal Pas (' + NS.formatRupiah(sisa) + ')</button>' +
                    '<button type="submit" class="btn btn-primary w-full">' + NS.icon('check-circle', 15) + ' Konfirmasi Pembayaran</button>' +
                  '</form>' +
                '</div>' +
              '</div>' +
            '</div>'
          : '') +

        '<div class="card">' +
          '<div class="card-header"><h2 class="card-title">Riwayat Pembayaran</h2></div>' +
          '<div class="table-wrap">' +
            '<table class="data-table">' +
              '<thead><tr><th>Metode</th><th>Nominal</th><th>Kembalian</th><th>Waktu Bayar</th></tr></thead>' +
              '<tbody>' + (payHistoryRows || '<tr><td colspan="4" class="text-center text-muted" style="padding:20px">Belum ada pembayaran</td></tr>') + '</tbody>' +
            '</table>' +
          '</div>' +
        '</div>' +
      '</div>';

    container.querySelector('#inv-back-btn').addEventListener('click', function () { NS.navigate(backHref); });
    container.querySelector('#btn-thermal-preview').addEventListener('click', function () { NS.ui.openThermalReceiptModal(inv); });
    container.querySelector('#btn-a4-preview').addEventListener('click', function () { NS.ui.openInvoicePrintModal(inv); });

    var dForm = container.querySelector('#diskon-form');
    if (dForm) {
      dForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var pct = container.querySelector('#diskon-persen-input').value;
        var res = NS.store.applyInvoiceDiskon(inv.id, pct);
        if (res.ok) {
          NS.ui.toast('Diskon ' + pct + '% berhasil diterapkan!', 'success');
          NS.render();
        } else {
          NS.ui.toast(res.error, 'error');
        }
      });
    }

    var addMethod = container.querySelector('#add-pay-method-btn');
    if (addMethod) {
      addMethod.addEventListener('click', function () {
        paymentEntries.push({ jumlah: '', metode: 'qris' });
        NS.render();
      });
    }

    container.querySelectorAll('[data-pay-remove]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        paymentEntries.splice(Number(btn.getAttribute('data-pay-remove')), 1);
        NS.render();
      });
    });

    function updateLiveTotals() {
      var sum = paymentEntries.reduce(function (s, p) { return s + (Number(p.jumlah) || 0); }, 0);
      var tEl = container.querySelector('#live-pay-total');
      var cEl = container.querySelector('#live-pay-change');
      if (tEl) tEl.textContent = NS.formatRupiah(sum);
      if (cEl) cEl.textContent = NS.formatRupiah(Math.max(0, sum - sisa));
    }

    container.querySelectorAll('[data-pay-metode]').forEach(function (sel) {
      sel.addEventListener('change', function () {
        paymentEntries[Number(sel.getAttribute('data-pay-metode'))].metode = sel.value;
      });
    });
    container.querySelectorAll('[data-pay-jumlah]').forEach(function (inp) {
      inp.addEventListener('input', function () {
        paymentEntries[Number(inp.getAttribute('data-pay-jumlah'))].jumlah = inp.value;
        updateLiveTotals();
      });
    });

    var fillBtn = container.querySelector('#fill-exact-btn');
    if (fillBtn) {
      fillBtn.addEventListener('click', function () {
        paymentEntries = [{ jumlah: String(sisa), metode: paymentEntries[0].metode }];
        NS.render();
      });
    }

    var pForm = container.querySelector('#payment-form');
    if (pForm) {
      pForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var res = NS.store.addPembayaran(inv.id, paymentEntries.map(function (p) {
          return { metode: p.metode, nominal: Number(p.jumlah) || 0 };
        }));
        if (res.ok) {
          paymentEntries = [{ jumlah: '', metode: 'tunai' }];
          NS.ui.toast(res.lunas ? 'Pembayaran lunas! Silakan cetak struk thermal.' : 'Pembayaran sebagian berhasil dicatat.', 'success');
          NS.render();
        } else {
          NS.ui.toast(res.error, 'error');
        }
      });
    }
    updateLiveTotals();
  };
})();
