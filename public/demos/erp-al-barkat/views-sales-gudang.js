(function (window) {
    'use strict';

    var I = window.AlbarkatIcons;
    var D = window.AlbarkatData;

    function app() {
        return window.AlbarkatApp;
    }

    function esc(v) {
        return D.escapeHtml(v);
    }

    function findSizeInfo(state, sizeId) {
        var target = Number(sizeId);
        for (var i = 0; i < state.products.length; i++) {
            var p = state.products[i];
            for (var j = 0; j < p.variants.length; j++) {
                var v = p.variants[j];
                for (var k = 0; k < v.sizes.length; k++) {
                    var s = v.sizes[k];
                    if (s.id === target) {
                        return { product: p, variant: v, size: s };
                    }
                }
            }
        }
        return null;
    }

    function allSizeEntries(state) {
        var list = [];
        state.products.forEach(function (p) {
            p.variants.forEach(function (v) {
                v.sizes.forEach(function (s) {
                    list.push({ product: p, variant: v, size: s });
                });
            });
        });
        return list;
    }

    function statusBadge(status) {
        if (status === 'paid') {
            return '<span class="badge badge-emerald">Lunas</span>';
        }
        if (status === 'partial') {
            return '<span class="badge badge-amber">Sebagian (DP)</span>';
        }
        if (status === 'cancelled') {
            return '<span class="badge badge-stone">Dibatalkan</span>';
        }
        return '<span class="badge badge-rose">Belum Bayar</span>';
    }

    function statusLabel(status) {
        if (status === 'paid') { return 'Lunas'; }
        if (status === 'partial') { return 'Sebagian (DP)'; }
        if (status === 'cancelled') { return 'Dibatalkan'; }
        return 'Belum Bayar';
    }

    function pushLog(state, user, event, module, subjectId, description, extra) {
        var entry = {
            id: state.nextIds.log++,
            created_at: D.nowDateTimeIso(),
            causer_name: user.name,
            event: event,
            module: module,
            subject_id: subjectId,
            description: description,
            old: (extra && extra.old) || {},
            attributes: (extra && extra.attributes) || {}
        };
        if (extra && extra.revision_reason) {
            entry.revision_reason = extra.revision_reason;
            entry.old_total = extra.old_total;
            entry.new_total = extra.new_total;
        }
        state.activityLogs.unshift(entry);
    }

    function pushNotif(state, type, title, message, route) {
        state.notifications.unshift({
            id: state.nextIds.notif++,
            type: type,
            title: title,
            message: message,
            time: D.nowDateTimeIso(),
            read: false,
            route: route
        });
    }

    function monthStartIso() {
        var d = new Date();
        return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-01';
    }

    function ensureUi(ui) {
        if (ui.invSearch === undefined) { ui.invSearch = ''; }
        if (ui.invStatus === undefined) { ui.invStatus = ''; }
        if (ui.invStore === undefined) { ui.invStore = ''; }
        if (ui.invDraftItems === undefined) { ui.invDraftItems = null; }
        if (ui.statStart === undefined) { ui.statStart = D.subDaysIso(30); }
        if (ui.statEnd === undefined) { ui.statEnd = D.todayIso(); }
        if (ui.statStore === undefined) { ui.statStore = ''; }
        if (ui.statMetric === undefined) { ui.statMetric = 'revenue'; }
        if (ui.statDetailType === undefined) { ui.statDetailType = ''; }
        if (ui.statDetailValue === undefined) { ui.statDetailValue = ''; }
        if (ui.prodSearch === undefined) { ui.prodSearch = ''; }
        if (ui.trfTab === undefined) { ui.trfTab = 'all'; }
        if (ui.purSearch === undefined) { ui.purSearch = ''; }
        return ui;
    }

    function initDraftItems(state) {
        var entries = allSizeEntries(state);
        var first = entries[0];
        return [
            {
                size_id: first ? first.size.id : '',
                qty: 1,
                unit: first ? first.size.unit : 'Pcs',
                price: first ? first.size.price : 0
            }
        ];
    }

    /* ==================== INVOICES ==================== */
    function renderInvoices(ctx) {
        var state = ctx.state;
        var ui = ensureUi(ctx.ui);
        var user = ctx.user;
        var canAll = D.canViewAllStores(user.role);
        var isSuper = user.role === 'super_admin';
        var search = (ui.invSearch || '').toLowerCase();

        var filtered = state.invoices.filter(function (inv) {
            if (!canAll && inv.store_id !== user.store_id) { return false; }
            if (canAll && ui.invStore && inv.store_id !== Number(ui.invStore)) { return false; }
            var st = D.invoiceStatus(inv);
            if (ui.invStatus && st !== ui.invStatus) { return false; }
            if (search) {
                var hay = (inv.invoice_number + ' ' + inv.customer_name + ' ' + (inv.customer_phone || '')).toLowerCase();
                if (hay.indexOf(search) === -1) { return false; }
            }
            return true;
        }).slice().sort(function (a, b) {
            return b.transaction_date.localeCompare(a.transaction_date) || (b.id - a.id);
        });

        var storeFilterHtml = canAll
            ? '<select class="select" style="width:auto;min-width:190px;" data-sg-change="invStore">' +
              '<option value="">Semua Cabang</option>' +
              state.stores.map(function (s) {
                  return '<option value="' + s.id + '"' + (String(ui.invStore) === String(s.id) ? ' selected' : '') + '>' + esc(s.name) + '</option>';
              }).join('') +
              '</select>'
            : '';

        var rowsHtml = filtered.length
            ? filtered.map(function (inv) {
                var total = D.invoiceTotal(inv);
                var paid = D.invoicePaid(inv);
                var sisa = Math.max(0, total - paid);
                var st = D.invoiceStatus(inv);
                var below = isSuper && !inv.is_cancelled && D.isBelowCatalog(inv);
                return (
                    '<tr class="clickable" data-sg-action="open-invoice" data-id="' + inv.id + '">' +
                    '  <td>' +
                    '    <span class="cell-link">' + esc(inv.invoice_number) + '</span>' +
                    '    <span class="cell-sub tabular">' + D.formatDateId(inv.transaction_date) + ' · ' + esc(D.getStoreName(state, inv.store_id)) + '</span>' +
                    '  </td>' +
                    '  <td>' +
                    '    <span class="cell-main">' + esc(inv.customer_name) + '</span>' +
                    '    <span class="cell-sub">' + esc(inv.customer_phone || '-') + '</span>' +
                    '  </td>' +
                    '  <td class="right tabular">' +
                    '    <span class="cell-main">' + D.formatRupiah(total) + '</span>' +
                    (sisa > 0 && !inv.is_cancelled ? '<span class="cell-sub text-rose">Sisa: ' + D.formatRupiah(sisa) + '</span>' : '<span class="cell-sub text-emerald">Dibayar: ' + D.formatRupiah(paid) + '</span>') +
                    '  </td>' +
                    '  <td>' +
                    '    <div class="badge-wrap" style="margin-top:0;">' +
                    statusBadge(st) +
                    (below ? '<span class="badge badge-amber">' + I.svg('warn', 'icon icon-sm') + 'Di Bawah Katalog</span>' : '') +
                    '    </div>' +
                    '  </td>' +
                    '</tr>'
                );
            }).join('')
            : '<tr><td colspan="4" class="empty-state">Tidak ada invoice sesuai filter.</td></tr>';

        var canCreate = user.role === 'super_admin' || user.role === 'admin_toko';

        return (
            '<div class="stack">' +
            '  <div class="page-header">' +
            '    <div>' +
            '      <div class="breadcrumbs"><a href="#/beranda">Beranda</a><span>/</span><span>Penjualan</span><span>/</span><span>Daftar Invoice</span></div>' +
            '      <h1 class="page-title">Daftar Invoice</h1>' +
            '      <p class="page-subtitle">Klik baris invoice untuk melihat detail, tambah pembayaran, revisi, atau cetak nota.</p>' +
            '    </div>' +
            '    <div class="page-actions">' +
            '      <button type="button" class="btn btn-secondary" data-sg-action="export-invoices">' + I.svg('download', 'icon') + '<span>Export CSV</span></button>' +
            (canCreate ? '<a href="#/invoices/create" class="btn btn-primary">' + I.svg('plus', 'icon') + '<span>Buat Invoice</span></a>' : '') +
            '    </div>' +
            '  </div>' +
            '  <div class="card">' +
            '    <div class="toolbar">' +
            '      <div class="search-wrap">' + I.svg('search', 'icon') +
            '        <input type="text" class="search-input" data-sg-input="invSearch" placeholder="Cari nomor invoice, nama pelanggan, atau HP..." value="' + esc(ui.invSearch) + '" />' +
            '      </div>' +
            storeFilterHtml +
            '      <select class="select" style="width:auto;min-width:170px;" data-sg-change="invStatus">' +
            '        <option value="">Semua Status</option>' +
            '        <option value="paid"' + (ui.invStatus === 'paid' ? ' selected' : '') + '>Lunas</option>' +
            '        <option value="partial"' + (ui.invStatus === 'partial' ? ' selected' : '') + '>Sebagian (DP)</option>' +
            '        <option value="unpaid"' + (ui.invStatus === 'unpaid' ? ' selected' : '') + '>Belum Bayar</option>' +
            '        <option value="cancelled"' + (ui.invStatus === 'cancelled' ? ' selected' : '') + '>Dibatalkan</option>' +
            '      </select>' +
            '    </div>' +
            '    <div class="table-wrap">' +
            '      <table class="data-table">' +
            '        <thead><tr><th>No. Invoice</th><th>Pelanggan</th><th class="right">Tagihan</th><th>Status</th></tr></thead>' +
            '        <tbody>' + rowsHtml + '</tbody>' +
            '      </table>' +
            '    </div>' +
            '  </div>' +
            '</div>'
        );
    }

    function renderInvoiceCreate(ctx) {
        var state = ctx.state;
        var ui = ensureUi(ctx.ui);
        var user = ctx.user;
        var canAll = D.canViewAllStores(user.role);
        if (!ui.invDraftItems || !ui.invDraftItems.length) {
            ui.invDraftItems = initDraftItems(state);
        }
        var draftStore = ui.invDraftStore ? Number(ui.invDraftStore) : user.store_id;
        var entries = allSizeEntries(state);
        var grandTotal = ui.invDraftItems.reduce(function (sum, it) {
            return sum + (Number(it.qty) || 0) * (Number(it.price) || 0);
        }, 0);

        var itemsHtml = ui.invDraftItems.map(function (it, idx) {
            var info = findSizeInfo(state, it.size_id);
            var catalogHint = info ? 'Harga katalog: ' + D.formatRupiah(info.size.price) : '';
            var subtotal = (Number(it.qty) || 0) * (Number(it.price) || 0);
            var options = entries.map(function (e) {
                var stk = (e.size.stock && e.size.stock[draftStore]) || 0;
                return '<option value="' + e.size.id + '"' + (Number(it.size_id) === e.size.id ? ' selected' : '') + '>' +
                    esc(e.product.name + ' — ' + e.variant.name + ' (' + e.size.size + ') · Stok: ' + stk + ' ' + e.size.unit) +
                    '</option>';
            }).join('');

            return (
                '<div class="repeater-item">' +
                '  <div class="repeater-head">' +
                '    <span>Karpet #' + (idx + 1) + '</span>' +
                (ui.invDraftItems.length > 1
                    ? '<button type="button" class="btn btn-soft-amber btn-sm" data-sg-action="inv-remove-item" data-idx="' + idx + '">' + I.svg('close', 'icon icon-sm') + '<span>Hapus</span></button>'
                    : '') +
                '  </div>' +
                '  <div class="field">' +
                '    <label>Karpet &amp; Ukuran (Stok Cabang)</label>' +
                '    <select class="select" data-sg-draft-size="' + idx + '" required>' + options + '</select>' +
                '  </div>' +
                '  <div class="field">' +
                '    <label>Jumlah (Qty)</label>' +
                '    <input type="number" min="0.5" step="0.5" class="input tabular" data-sg-draft-qty="' + idx + '" value="' + esc(it.qty) + '" required />' +
                '  </div>' +
                '  <div class="field">' +
                '    <label>Satuan</label>' +
                '    <select class="select" data-sg-draft-unit="' + idx + '">' +
                '      <option value="Roll"' + (it.unit === 'Roll' ? ' selected' : '') + '>Roll</option>' +
                '      <option value="Pcs"' + (it.unit === 'Pcs' ? ' selected' : '') + '>Pcs</option>' +
                '      <option value="Meter"' + (it.unit === 'Meter' ? ' selected' : '') + '>Meter</option>' +
                '    </select>' +
                '  </div>' +
                '  <div class="field">' +
                '    <label>Harga Satuan</label>' +
                '    <div class="input-prefix-wrap"><span class="input-prefix">Rp</span>' +
                '      <input type="text" inputmode="numeric" class="input tabular" data-rupiah data-sg-draft-price="' + idx + '" value="' + (it.price > 0 ? D.formatRupiah(it.price, false) : '') + '" placeholder="1.500.000" required />' +
                '    </div>' +
                (catalogHint ? '<span class="hint">' + esc(catalogHint) + ' (menjual di bawah katalog mengirim notifikasi ke Super Admin)</span>' : '') +
                '  </div>' +
                '  <div class="info-row"><div class="info-label">Subtotal Item</div><div class="info-val text-emerald tabular">' + D.formatRupiah(subtotal) + '</div></div>' +
                '</div>'
            );
        }).join('');

        return (
            '<div class="stack">' +
            '  <div class="page-header">' +
            '    <div>' +
            '      <div class="breadcrumbs"><a href="#/beranda">Beranda</a><span>/</span><a href="#/invoices">Daftar Invoice</a><span>/</span><span>Buat Invoice</span></div>' +
            '      <h1 class="page-title">Buat Invoice Baru</h1>' +
            '      <p class="page-subtitle">Formulir vertikal penuh tanpa scroll horizontal. Stok cabang berkurang otomatis saat disimpan.</p>' +
            '    </div>' +
            '    <a href="#/invoices" class="btn btn-secondary">' + I.svg('chevLeft', 'icon icon-sm') + '<span>Batal &amp; Kembali</span></a>' +
            '  </div>' +
            '  <form class="stack" data-sg-form="invoice-create">' +
            '    <div class="card">' +
            '      <div class="card-header"><h3>' + I.svg('users', 'icon') + '<span>Informasi Invoice &amp; Pelanggan</span></h3></div>' +
            '      <div class="card-pad form-stack">' +
            '        <div class="field">' +
            '          <label>Cabang Penjualan</label>' +
            '          <select name="store_id" class="select" data-sg-change="invDraftStore"' + (canAll ? '' : ' disabled') + '>' +
            state.stores.map(function (s) {
                return '<option value="' + s.id + '"' + (draftStore === s.id ? ' selected' : '') + '>' + esc(s.name) + '</option>';
            }).join('') +
            '          </select>' +
            '        </div>' +
            '        <div class="field"><label>Tanggal Transaksi</label><input type="date" name="transaction_date" class="input" value="' + D.todayIso() + '" max="' + D.todayIso() + '" required /></div>' +
            '        <div class="field"><label>Nama Pelanggan</label><input type="text" name="customer_name" class="input" placeholder="Contoh: Masjid Al-Mukhlisin / Bpk. Ahmad" required /></div>' +
            '        <div class="field"><label>No. WhatsApp / Telepon</label><input type="text" name="customer_phone" class="input" placeholder="0812xxxxxxxx" /></div>' +
            '        <div class="field"><label>Alamat Pelanggan</label><textarea name="customer_address" rows="2" class="textarea" placeholder="Alamat pengiriman / lokasi pemasangan"></textarea></div>' +
            '        <div class="field"><label>Catatan Invoice</label><textarea name="notes" rows="2" class="textarea" placeholder="Catatan tambahan (opsional)"></textarea></div>' +
            '      </div>' +
            '    </div>' +
            '    <div class="card">' +
            '      <div class="card-header">' +
            '        <h3>' + I.svg('cart', 'icon') + '<span>Daftar Karpet yang Dijual</span></h3>' +
            '        <button type="button" class="btn btn-secondary btn-sm" data-sg-action="inv-add-item">' + I.svg('plus', 'icon icon-sm') + '<span>Tambah Karpet</span></button>' +
            '      </div>' +
            '      <div class="card-pad form-stack">' + itemsHtml +
            '        <div class="revision-box flex-between">' +
            '          <strong>Total Tagihan Invoice</strong>' +
            '          <strong id="inv-draft-total" class="text-emerald tabular" style="font-size:1.2rem;">' + D.formatRupiah(grandTotal) + '</strong>' +
            '        </div>' +
            '      </div>' +
            '    </div>' +
            '    <div class="card">' +
            '      <div class="card-header"><h3>' + I.svg('cash', 'icon') + '<span>Pembayaran Awal (Opsional)</span></h3></div>' +
            '      <div class="card-pad form-stack">' +
            '        <div class="field">' +
            '          <label>Metode Pembayaran</label>' +
            '          <select name="pay_method" class="select">' +
            '            <option value="Cash">Cash (Tunai)</option>' +
            '            <option value="Transfer">Transfer Bank</option>' +
            '            <option value="QRIS">QRIS</option>' +
            '          </select>' +
            '        </div>' +
            '        <div class="field">' +
            '          <label>Nominal Dibayar Sekarang</label>' +
            '          <div class="input-prefix-wrap"><span class="input-prefix">Rp</span>' +
            '            <input type="text" inputmode="numeric" name="pay_amount" class="input tabular" data-rupiah placeholder="Kosongkan jika belum bayar / tempo" />' +
            '          </div>' +
            '        </div>' +
            '        <div class="field"><label>No. Referensi (Opsional)</label><input type="text" name="pay_ref" class="input" placeholder="Contoh: BCA-123456" /></div>' +
            '        <div class="flex-row mt-2">' +
            '          <button type="submit" class="btn btn-primary">' + I.svg('check', 'icon') + '<span>Simpan Invoice</span></button>' +
            '          <a href="#/invoices" class="btn btn-secondary">Batal</a>' +
            '        </div>' +
            '      </div>' +
            '    </div>' +
            '  </form>' +
            '</div>'
        );
    }

    function renderInvoiceDetail(ctx, invId) {
        var state = ctx.state;
        var user = ctx.user;
        var inv = state.invoices.find(function (x) { return x.id === Number(invId); });
        if (!inv) {
            return '<div class="card card-pad"><div class="empty-state"><strong>Invoice tidak ditemukan.</strong><div class="mt-3"><a href="#/invoices" class="btn btn-primary">Kembali ke Daftar Invoice</a></div></div></div>';
        }
        var isSuper = user.role === 'super_admin';
        var canCost = D.canViewCostPrice(user.role);
        var total = D.invoiceTotal(inv);
        var paid = D.invoicePaid(inv);
        var sisa = Math.max(0, total - paid);
        var st = D.invoiceStatus(inv);

        var itemsRows = inv.items.map(function (it) {
            var sub = Number(it.qty) * Number(it.price);
            var discounted = it.catalog_price > 0 && Number(it.price) < Number(it.catalog_price);
            return (
                '<tr>' +
                '  <td><span class="cell-main">' + esc(it.product_name) + '</span><span class="cell-sub">' + esc(it.variant_name + ' (' + it.size + ')') + '</span></td>' +
                '  <td class="right tabular">' + esc(it.qty + ' ' + it.unit) + '</td>' +
                '  <td class="right tabular">' +
                '    <span class="' + (isSuper && discounted ? 'fw-bold text-amber' : '') + '">' + D.formatRupiah(it.price) + '</span>' +
                (isSuper && it.catalog_price ? '<span class="cell-sub">Katalog: ' + D.formatRupiah(it.catalog_price) + '</span>' : '') +
                (canCost && it.cost_price ? '<span class="cell-sub" style="color:var(--sky-800);">Modal: ' + D.formatRupiah(it.cost_price) + '</span>' : '') +
                (isSuper && discounted ? '<div class="badge-wrap" style="justify-content:flex-end;"><span class="badge badge-amber">Di Bawah Katalog</span></div>' : '') +
                '  </td>' +
                '  <td class="right fw-bold tabular">' + D.formatRupiah(sub) + '</td>' +
                '</tr>'
            );
        }).join('');

        var payRows = inv.payments.length
            ? inv.payments.map(function (p) {
                return (
                    '<tr>' +
                    '  <td><span class="cell-main">' + esc(p.method) + '</span><span class="cell-sub tabular">' + esc(p.created_at || D.formatDateId(p.date)) + '</span></td>' +
                    '  <td><span class="cell-main">' + esc(p.reference_number || '-') + '</span><span class="cell-sub">' + esc(p.notes || '') + '</span></td>' +
                    '  <td>' + (p.is_stored ? '<span class="badge badge-emerald">Sudah Disetor</span>' : '<span class="badge badge-amber">Belum Disetor</span>') + '</td>' +
                    '  <td class="right fw-bold tabular">' + D.formatRupiah(p.amount) + '</td>' +
                    '</tr>'
                );
            }).join('')
            : '<tr><td colspan="4" class="empty-state">Belum ada pembayaran tercatat untuk invoice ini.</td></tr>';

        var revHtml = inv.revisions && inv.revisions.length
            ? '<div class="card">' +
              '  <div class="card-header"><h3>' + I.svg('edit', 'icon') + '<span>Riwayat Revisi Invoice (' + inv.revisions.length + ')</span></h3></div>' +
              '  <div class="card-pad stack">' +
              inv.revisions.map(function (r) {
                  return (
                      '<div class="revision-box">' +
                      '  <div class="flex-between mb-2">' +
                      '    <div class="flex-row"><span class="badge badge-amber">Direvisi</span><strong>' + esc(r.user_name) + '</strong><span class="cell-sub tabular" style="margin:0;">' + esc(r.date) + '</span></div>' +
                      '    <strong class="text-emerald tabular">' + D.formatRupiah(r.old_total) + ' &rarr; ' + D.formatRupiah(r.new_total) + '</strong>' +
                      '  </div>' +
                      '  <div><strong class="text-amber">Alasan Revisi:</strong> ' + esc(r.reason) + '</div>' +
                      '</div>'
                  );
              }).join('') +
              '  </div>' +
              '</div>'
            : '';

        return (
            '<div class="stack">' +
            '  <div class="page-header">' +
            '    <div>' +
            '      <div class="breadcrumbs"><a href="#/beranda">Beranda</a><span>/</span><a href="#/invoices">Daftar Invoice</a><span>/</span><span>' + esc(inv.invoice_number) + '</span></div>' +
            '      <h1 class="page-title">' + esc(inv.invoice_number) + '</h1>' +
            '      <p class="page-subtitle">' + esc(inv.customer_name) + ' · ' + esc(D.getStoreName(state, inv.store_id)) + ' · ' + D.formatDateId(inv.transaction_date) + '</p>' +
            '    </div>' +
            '    <div class="page-actions">' +
            '      <a href="#/invoices" class="btn btn-secondary">' + I.svg('chevLeft', 'icon icon-sm') + '<span>Kembali</span></a>' +
            (!inv.is_cancelled && sisa > 0 ? '<button type="button" class="btn btn-primary" data-sg-action="inv-add-payment-modal" data-id="' + inv.id + '">' + I.svg('cash', 'icon') + '<span>Tambah Pembayaran</span></button>' : '') +
            '      <button type="button" class="btn btn-secondary" data-sg-action="inv-print" data-id="' + inv.id + '">' + I.svg('print', 'icon') + '<span>Cetak Invoice</span></button>' +
            '      <button type="button" class="btn btn-secondary" data-sg-action="inv-wa" data-id="' + inv.id + '">' + I.svg('chat', 'icon') + '<span>Kirim WhatsApp</span></button>' +
            (!inv.is_cancelled ? '<button type="button" class="btn btn-soft-amber" data-sg-action="inv-revise-modal" data-id="' + inv.id + '">' + I.svg('edit', 'icon') + '<span>Revisi</span></button>' : '') +
            (!inv.is_cancelled ? '<button type="button" class="btn btn-danger" data-sg-action="inv-cancel-modal" data-id="' + inv.id + '">' + I.svg('warn', 'icon') + '<span>Batalkan</span></button>' : '') +
            '    </div>' +
            '  </div>' +
            '  <div class="card">' +
            '    <div class="card-header"><h3>' + I.svg('doc', 'icon') + '<span>Ringkasan Tagihan</span></h3>' + statusBadge(st) + '</div>' +
            '    <div class="card-pad info-list">' +
            '      <div class="info-row"><div class="info-label">Pelanggan &amp; Kontak</div><div class="info-val">' + esc(inv.customer_name) + ' · ' + esc(inv.customer_phone || '-') + '</div></div>' +
            '      <div class="info-row"><div class="info-label">Alamat</div><div class="info-val">' + esc(inv.customer_address || '-') + '</div></div>' +
            '      <div class="info-row"><div class="info-label">Total Tagihan</div><div class="info-val text-emerald tabular" style="font-size:1.25rem;">' + D.formatRupiah(total) + '</div></div>' +
            '      <div class="info-row"><div class="info-label">Sudah Dibayar / Sisa</div><div class="info-val tabular">' + D.formatRupiah(paid) + ' / <span class="' + (sisa > 0 && !inv.is_cancelled ? 'text-rose' : 'text-emerald') + '">' + D.formatRupiah(inv.is_cancelled ? 0 : sisa) + '</span></div></div>' +
            '      <div class="info-row"><div class="info-label">Catatan</div><div class="info-val">' + esc(inv.notes || '-') + '</div></div>' +
            '    </div>' +
            '  </div>' +
            '  <div class="card">' +
            '    <div class="card-header"><h3>' + I.svg('cart', 'icon') + '<span>Barang Terjual (' + inv.items.length + ' item)</span></h3></div>' +
            '    <div class="table-wrap"><table class="data-table"><thead><tr><th>Karpet &amp; Ukuran</th><th class="right">Qty</th><th class="right">Harga Jual</th><th class="right">Subtotal</th></tr></thead><tbody>' + itemsRows + '</tbody></table></div>' +
            '  </div>' +
            '  <div class="card">' +
            '    <div class="card-header"><h3>' + I.svg('cash', 'icon') + '<span>Riwayat Pembayaran (' + inv.payments.length + ')</span></h3></div>' +
            '    <div class="table-wrap"><table class="data-table"><thead><tr><th>Tanggal &amp; Metode</th><th>Referensi &amp; Catatan</th><th>Status Setor</th><th class="right">Nominal</th></tr></thead><tbody>' + payRows + '</tbody></table></div>' +
            '  </div>' +
            revHtml +
            '</div>'
        );
    }

    /* ==================== STATISTIK PENJUALAN ==================== */
    function renderStatistik(ctx) {
        var state = ctx.state;
        var ui = ensureUi(ctx.ui);
        var user = ctx.user;
        var canAll = D.canViewAllStores(user.role);
        var storeId = canAll ? (ui.statStore ? Number(ui.statStore) : null) : user.store_id;

        var activeInvs = state.invoices.filter(function (inv) {
            if (inv.is_cancelled) { return false; }
            if (storeId && inv.store_id !== storeId) { return false; }
            if (ui.statStart && inv.transaction_date < ui.statStart) { return false; }
            if (ui.statEnd && inv.transaction_date > ui.statEnd) { return false; }
            return true;
        });

        var totalRevenue = activeInvs.reduce(function (s, inv) { return s + D.invoiceTotal(inv); }, 0);
        var totalQty = 0;
        var unitCounts = {};
        activeInvs.forEach(function (inv) {
            inv.items.forEach(function (it) {
                totalQty += Number(it.qty) || 0;
                unitCounts[it.unit] = (unitCounts[it.unit] || 0) + (Number(it.qty) || 0);
            });
        });
        var qtySummary = Object.keys(unitCounts).map(function (u) { return unitCounts[u] + ' ' + u; }).join(', ') || '0';
        var avg = activeInvs.length ? totalRevenue / activeInvs.length : 0;

        // Commission 5% vs 10%
        var com = { count5: 0, total5: 0, count10: 0, total10: 0 };
        activeInvs.forEach(function (inv) {
            var invTot = D.invoiceTotal(inv);
            var is10 = inv.items.some(function (it) {
                return it.cost_price > 0 && Number(it.price) >= Number(it.cost_price) * 2;
            });
            if (is10) {
                com.count10++;
                com.total10 += invTot;
            } else {
                com.count5++;
                com.total5 += invTot;
            }
        });
        var c5 = com.total5 * 0.05;
        var c10 = com.total10 * 0.1;

        // Daily aggregation
        var dailyMap = {};
        activeInvs.forEach(function (inv) {
            var d = inv.transaction_date;
            if (!dailyMap[d]) { dailyMap[d] = { date: d, revenue: 0, qty: 0 }; }
            dailyMap[d].revenue += D.invoiceTotal(inv);
            inv.items.forEach(function (it) { dailyMap[d].qty += Number(it.qty) || 0; });
        });
        var daily = Object.keys(dailyMap).sort().map(function (k) { return dailyMap[k]; });
        var maxVal = daily.reduce(function (m, x) {
            var v = ui.statMetric === 'qty' ? x.qty : x.revenue;
            return v > m ? v : m;
        }, 0);

        // Status & Method breakdowns
        var statusMap = {
            paid: { label: 'Lunas', count: 0, total: 0 },
            partial: { label: 'Sebagian (DP)', count: 0, total: 0 },
            unpaid: { label: 'Belum Bayar', count: 0, total: 0 }
        };
        var methodMap = {};
        activeInvs.forEach(function (inv) {
            var st = D.invoiceStatus(inv);
            if (statusMap[st]) {
                statusMap[st].count++;
                statusMap[st].total += D.invoiceTotal(inv);
            }
            inv.payments.forEach(function (p) {
                if (!methodMap[p.method]) { methodMap[p.method] = { count: 0, total: 0 }; }
                methodMap[p.method].count++;
                methodMap[p.method].total += Number(p.amount);
            });
        });

        // Drilldown
        var dt = ui.statDetailType;
        var dv = ui.statDetailValue;
        var detailHtml = '';
        if (dt) {
            var dTitle = '';
            var dRows = [];
            if (dt === 'revenue' || dt === 'invoices' || dt === 'average') {
                dTitle = dt === 'average' ? 'Detail Nominal Per Invoice (Tertinggi)' : 'Detail Invoice Periode Ini';
                var listInv = activeInvs.slice();
                if (dt === 'average') { listInv.sort(function (a, b) { return D.invoiceTotal(b) - D.invoiceTotal(a); }); }
                dRows = listInv.map(function (inv) {
                    return { title: inv.invoice_number, badge: statusLabel(D.invoiceStatus(inv)), meta: inv.customer_name + ' · ' + D.formatDateId(inv.transaction_date), amount: D.invoiceTotal(inv), route: 'invoices/' + inv.id };
                });
            } else if (dt === 'items') {
                dTitle = 'Detail Karpet Terjual';
                activeInvs.forEach(function (inv) {
                    inv.items.forEach(function (it) {
                        dRows.push({ title: it.product_name + ' — ' + it.variant_name, badge: it.qty + ' ' + it.unit, meta: inv.invoice_number + ' · ' + it.size, amount: Number(it.qty) * Number(it.price), route: 'invoices/' + inv.id });
                    });
                });
            } else if (dt === 'date') {
                dTitle = 'Detail Penjualan Tanggal ' + D.formatDateId(dv);
                dRows = activeInvs.filter(function (inv) { return inv.transaction_date === dv; }).map(function (inv) {
                    return { title: inv.invoice_number, badge: statusLabel(D.invoiceStatus(inv)), meta: inv.customer_name, amount: D.invoiceTotal(inv), route: 'invoices/' + inv.id };
                });
            } else if (dt === 'status') {
                dTitle = 'Detail Invoice Berstatus: ' + ((statusMap[dv] && statusMap[dv].label) || dv);
                dRows = activeInvs.filter(function (inv) { return D.invoiceStatus(inv) === dv; }).map(function (inv) {
                    return { title: inv.invoice_number, badge: D.getStoreName(state, inv.store_id), meta: inv.customer_name + ' · ' + D.formatDateId(inv.transaction_date), amount: D.invoiceTotal(inv), route: 'invoices/' + inv.id };
                });
            } else if (dt === 'method') {
                dTitle = 'Detail Pembayaran Metode: ' + dv;
                activeInvs.forEach(function (inv) {
                    inv.payments.forEach(function (p) {
                        if (p.method === dv) {
                            dRows.push({ title: inv.invoice_number, badge: p.is_stored ? 'Sudah Disetor' : 'Belum Disetor', meta: inv.customer_name + ' · ' + D.formatDateId(p.date), amount: p.amount, route: 'invoices/' + inv.id });
                        }
                    });
                });
            }
            detailHtml =
                '<div class="drilldown-panel">' +
                '  <div class="drilldown-head">' +
                '    <div><h3>' + I.svg('search', 'icon') + '<span>' + esc(dTitle) + '</span></h3><p>' + dRows.length + ' baris detail ditemukan</p></div>' +
                '    <button type="button" class="btn btn-ghost-light btn-sm" data-sg-action="stat-clear-detail">' + I.svg('close', 'icon icon-sm') + '<span>Tutup Detail</span></button>' +
                '  </div>' +
                '  <div class="drilldown-list">' +
                (dRows.length ? dRows.map(function (r) {
                    return '<a href="#/' + r.route + '" class="drilldown-row"><div><div class="flex-row"><strong class="text-emerald">' + esc(r.title) + '</strong><span class="badge badge-gold">' + esc(r.badge) + '</span></div><div class="cell-sub">' + esc(r.meta) + '</div></div><strong class="tabular">' + D.formatRupiah(r.amount) + '</strong></a>';
                }).join('') : '<div class="empty-state">Tidak ada data pada pilihan ini.</div>') +
                '  </div>' +
                '</div>';
        }

        function statKpi(key, hero, iconName, label, val, tone) {
            var act = dt === key ? ' active' : '';
            return (
                '<button type="button" class="kpi-card ' + (hero ? 'kpi-hero' : '') + act + '" data-sg-action="stat-detail" data-type="' + key + '" data-value="">' +
                '  <div class="kpi-top"><span class="kpi-label">' + esc(label) + '</span><span class="kpi-icon-box ' + (tone || '') + '">' + I.svg(iconName, 'icon') + '</span></div>' +
                '  <div class="kpi-value">' + esc(val) + '</div>' +
                '  <div class="kpi-hint">' + (dt === key ? 'Detail ditampilkan di bawah' : 'Klik untuk lihat detail') + '</div>' +
                '</button>'
            );
        }

        return (
            '<div class="stack-lg">' +
            '  <div class="page-header">' +
            '    <div>' +
            '      <div class="breadcrumbs"><a href="#/beranda">Beranda</a><span>/</span><span>Penjualan</span><span>/</span><span>Statistik &amp; Laporan</span></div>' +
            '      <h1 class="page-title">Statistik &amp; Laporan Penjualan</h1>' +
            '      <p class="page-subtitle">Klik kartu KPI, batang grafik harian, atau baris ringkasan untuk membuka detail.</p>' +
            '    </div>' +
            '  </div>' +
            '  <div class="card">' +
            '    <div class="filters-bar">' +
            '      <div class="filter-field"><label>' + I.svg('calendar', 'icon') + 'Dari Tanggal</label><input type="date" class="input" data-sg-change="statStart" value="' + esc(ui.statStart) + '" /></div>' +
            '      <div class="filter-field"><label>' + I.svg('calendar', 'icon') + 'Sampai Tanggal</label><input type="date" class="input" data-sg-change="statEnd" value="' + esc(ui.statEnd) + '" /></div>' +
            (canAll ? '<div class="filter-field"><label>' + I.svg('store', 'icon') + 'Cabang</label><select class="select" data-sg-change="statStore"><option value="">Semua Cabang</option>' + state.stores.map(function (s) { return '<option value="' + s.id + '"' + (String(ui.statStore) === String(s.id) ? ' selected' : '') + '>' + esc(s.name) + '</option>'; }).join('') + '</select></div>' : '') +
            '      <div class="filter-field"><label>' + I.svg('chart', 'icon') + 'Tampilan Grafik</label>' +
            '        <div class="seg-toggle">' +
            '          <button type="button" class="' + (ui.statMetric === 'revenue' ? 'active' : '') + '" data-sg-action="stat-metric" data-value="revenue">Nilai (Rp)</button>' +
            '          <button type="button" class="' + (ui.statMetric === 'qty' ? 'active' : '') + '" data-sg-action="stat-metric" data-value="qty">Qty</button>' +
            '        </div>' +
            '      </div>' +
            '    </div>' +
            '  </div>' +
            '  <div class="kpi-grid-4">' +
            statKpi('revenue', true, 'cash', 'Total Penjualan', D.formatRupiah(totalRevenue)) +
            statKpi('items', false, 'cube', 'Total Karpet Terjual', qtySummary, 'amber') +
            statKpi('invoices', false, 'doc', 'Jumlah Invoice', String(activeInvs.length)) +
            statKpi('average', false, 'calc', 'Rata-Rata / Invoice', D.formatRupiah(avg)) +
            '  </div>' +
            '  <div class="card card-pad">' +
            '    <div class="flex-between mb-3"><h3 class="card-title">' + I.svg('calc', 'icon') + '<span>Ringkasan Komisi Penjualan (5% vs 10%)</span></h3><span class="cell-sub" style="margin:0;">Jual &lt; 2× modal masuk 5% · Jual &ge; 2× modal masuk 10%</span></div>' +
            '    <div class="three-col">' +
            '      <div class="info-row"><div class="info-label">Kategori 5% (' + com.count5 + ' invoice)</div><div class="info-val tabular">' + D.formatRupiah(com.total5) + '</div><div class="cell-sub text-emerald fw-bold">Komisi 5%: ' + D.formatRupiah(c5) + '</div></div>' +
            '      <div class="info-row" style="background:var(--gold-tint);border-color:rgba(198,139,44,0.35);"><div class="info-label text-amber">Kategori 10% (' + com.count10 + ' invoice)</div><div class="info-val tabular">' + D.formatRupiah(com.total10) + '</div><div class="cell-sub text-amber fw-bold">Komisi 10%: ' + D.formatRupiah(c10) + '</div></div>' +
            '      <div class="kpi-card kpi-hero" style="cursor:default;"><div class="kpi-label">Total Estimasi Komisi</div><div class="kpi-value">' + D.formatRupiah(c5 + c10) + '</div><div class="kpi-hint">Dari ' + D.formatRupiah(totalRevenue) + '</div></div>' +
            '    </div>' +
            '  </div>' +
            detailHtml +
            '  <div class="card card-pad">' +
            '    <div class="flex-between mb-3"><h3 class="card-title">' + I.svg('chart', 'icon') + '<span>Penjualan Harian (' + (ui.statMetric === 'qty' ? 'Unit Terjual' : 'Nominal Rupiah') + ')</span></h3><span class="cell-sub" style="margin:0;">Klik batang hari untuk melihat detail invoice</span></div>' +
            (daily.length ? daily.map(function (d) {
                var val = ui.statMetric === 'qty' ? d.qty : d.revenue;
                var pct = maxVal > 0 ? Math.max(4, Math.round((val / maxVal) * 100)) : 0;
                var isAct = dt === 'date' && dv === d.date;
                return (
                    '<button type="button" class="bar-row' + (isAct ? ' active' : '') + '" data-sg-action="stat-detail" data-type="date" data-value="' + d.date + '">' +
                    '  <span class="bar-date tabular">' + D.formatDateId(d.date, 'dayMonth') + '</span>' +
                    '  <span class="bar-track"><span class="bar-fill" style="display:block;width:' + pct + '%;"></span></span>' +
                    '  <span class="bar-val tabular">' + (ui.statMetric === 'qty' ? d.qty + ' unit' : D.formatRupiah(d.revenue)) + '</span>' +
                    '</button>'
                );
            }).join('') : '<div class="empty-state">Belum ada transaksi penjualan pada rentang tanggal ini.</div>') +
            '  </div>' +
            '  <div class="two-col">' +
            '    <div class="card">' +
            '      <div class="card-header"><div><h3>' + I.svg('check', 'icon') + '<span>Ringkasan Status Pembayaran</span></h3><p>Klik baris untuk detail invoice.</p></div></div>' +
            '      <div class="table-wrap"><table class="data-table"><thead><tr><th>Status</th><th class="right">Invoice</th><th class="right">Total Nilai</th></tr></thead><tbody>' +
            Object.keys(statusMap).map(function (sk) {
                var r = statusMap[sk];
                var isAct = dt === 'status' && dv === sk;
                return '<tr class="clickable' + (isAct ? ' selected-row' : '') + '" data-sg-action="stat-detail" data-type="status" data-value="' + sk + '"><td>' + esc(r.label) + '</td><td class="right tabular">' + r.count + '</td><td class="right fw-bold tabular">' + D.formatRupiah(r.total) + '</td></tr>';
            }).join('') +
            '      </tbody></table></div>' +
            '    </div>' +
            '    <div class="card">' +
            '      <div class="card-header"><div><h3>' + I.svg('card', 'icon') + '<span>Ringkasan Metode Pembayaran</span></h3><p>Klik baris untuk detail transaksi.</p></div></div>' +
            '      <div class="table-wrap"><table class="data-table"><thead><tr><th>Metode</th><th class="right">Transaksi</th><th class="right">Total Diterima</th></tr></thead><tbody>' +
            (Object.keys(methodMap).length ? Object.keys(methodMap).map(function (mk) {
                var r = methodMap[mk];
                var isAct = dt === 'method' && dv === mk;
                return '<tr class="clickable' + (isAct ? ' selected-row' : '') + '" data-sg-action="stat-detail" data-type="method" data-value="' + esc(mk) + '"><td>' + esc(mk) + '</td><td class="right tabular">' + r.count + '</td><td class="right fw-bold tabular">' + D.formatRupiah(r.total) + '</td></tr>';
            }).join('') : '<tr><td colspan="3" class="empty-state">Belum ada pembayaran pada periode ini.</td></tr>') +
            '      </tbody></table></div>' +
            '    </div>' +
            '  </div>' +
            '</div>'
        );
    }

    /* ==================== MASTER KARPET ==================== */
    function productTotalStock(product, storeId) {
        var total = 0;
        product.variants.forEach(function (v) {
            v.sizes.forEach(function (s) {
                if (storeId) {
                    total += Number((s.stock && s.stock[storeId]) || 0);
                } else {
                    Object.keys(s.stock || {}).forEach(function (k) { total += Number(s.stock[k] || 0); });
                }
            });
        });
        return total;
    }

    function renderProducts(ctx) {
        var state = ctx.state;
        var ui = ensureUi(ctx.ui);
        var user = ctx.user;
        var canAll = D.canViewAllStores(user.role) || user.role === 'admin_gudang';
        var search = (ui.prodSearch || '').toLowerCase();

        var filtered = state.products.filter(function (p) {
            if (!search) { return true; }
            var vMatch = p.variants.some(function (v) { return v.name.toLowerCase().indexOf(search) !== -1; });
            return p.name.toLowerCase().indexOf(search) !== -1 || vMatch;
        });

        var rows = filtered.map(function (p) {
            var thumb = (p.variants[0] && p.variants[0].image) || 'assets/images/al-abeer.jpg';
            var stk = productTotalStock(p, canAll ? null : user.store_id);
            return (
                '<tr class="clickable" data-sg-action="open-product" data-id="' + p.id + '">' +
                '  <td><div class="flex-row" style="flex-wrap:nowrap;"><img src="' + esc(thumb) + '" alt="' + esc(p.name) + '" class="product-thumb" /><div><span class="cell-link">' + esc(p.name) + '</span><span class="cell-sub">' + p.variants.length + ' varian motif</span></div></div></td>' +
                '  <td>' + p.variants.map(function (v) { return '<span class="badge badge-gold" style="margin:0.12rem;">' + esc(v.name) + ' · ' + esc(v.ketebalan) + '</span>'; }).join('') + '</td>' +
                '  <td class="right fw-bold tabular"><span class="badge ' + (stk > 0 ? 'badge-emerald' : 'badge-stone') + '">' + stk + ' unit</span></td>' +
                '</tr>'
            );
        }).join('');

        return (
            '<div class="stack">' +
            '  <div class="page-header">' +
            '    <div>' +
            '      <div class="breadcrumbs"><a href="#/beranda">Beranda</a><span>/</span><span>Gudang</span><span>/</span><span>Master Karpet</span></div>' +
            '      <h1 class="page-title">Master Karpet</h1>' +
            '      <p class="page-subtitle">Cakupan stok: ' + (canAll ? 'Semua Cabang' : esc(D.getStoreName(state, user.store_id))) + '. Klik baris untuk melihat foto varian &amp; ketersediaan cabang.</p>' +
            '    </div>' +
            '    <div class="page-actions">' +
            ((user.role === 'super_admin' || user.role === 'admin_toko') ? '<button type="button" class="btn btn-secondary" data-sg-action="prod-word-preview">' + I.svg('doc', 'icon') + '<span>Laporan Word (Read-Only)</span></button>' : '') +
            '      <button type="button" class="btn btn-primary" data-sg-action="prod-create-modal">' + I.svg('plus', 'icon') + '<span>Tambah Karpet</span></button>' +
            '    </div>' +
            '  </div>' +
            '  <div class="card">' +
            '    <div class="toolbar"><div class="search-wrap">' + I.svg('search', 'icon') + '<input type="text" class="search-input" data-sg-input="prodSearch" placeholder="Cari merk atau varian karpet..." value="' + esc(ui.prodSearch) + '" /></div></div>' +
            '    <div class="table-wrap"><table class="data-table"><thead><tr><th>Merk Karpet</th><th>Varian &amp; Ketebalan</th><th class="right">Total Stok</th></tr></thead><tbody>' +
            (rows || '<tr><td colspan="3" class="empty-state">Karpet tidak ditemukan.</td></tr>') +
            '    </tbody></table></div>' +
            '  </div>' +
            '</div>'
        );
    }

    function renderProductDetail(ctx, prodId) {
        var state = ctx.state;
        var user = ctx.user;
        var prod = state.products.find(function (p) { return p.id === Number(prodId); });
        if (!prod) {
            return '<div class="card card-pad"><div class="empty-state"><strong>Karpet tidak ditemukan.</strong><div class="mt-3"><a href="#/products" class="btn btn-primary">Kembali</a></div></div></div>';
        }
        var canAll = D.canViewAllStores(user.role) || user.role === 'admin_gudang';
        var canCost = D.canViewCostPrice(user.role);
        var scopeLabel = canAll ? 'Semua Cabang' : D.getStoreName(state, user.store_id);

        var cards = prod.variants.map(function (v) {
            var sizesHtml = v.sizes.map(function (s) {
                var qty = canAll
                    ? Object.keys(s.stock || {}).reduce(function (a, k) { return a + Number(s.stock[k] || 0); }, 0)
                    : Number((s.stock && s.stock[user.store_id]) || 0);
                return (
                    '<div class="size-box">' +
                    '  <div style="display:flex;flex-direction:column;gap:0.3rem;">' +
                    '    <div class="flex-row"><strong>' + esc(s.size) + '</strong><span class="badge badge-gold">' + esc(s.unit) + '</span></div>' +
                    '    <span class="badge badge-amber tabular">Harga Original: ' + D.formatRupiah(s.price) + '</span>' +
                    (canCost ? '<span class="badge badge-sky tabular">Harga Modal: ' + D.formatRupiah(s.cost_price) + '</span>' : '') +
                    '  </div>' +
                    '  <span class="badge ' + (qty > 0 ? 'badge-emerald' : 'badge-stone') + ' tabular">Stok: ' + qty + ' ' + esc(s.unit) + '</span>' +
                    '</div>'
                );
            }).join('');

            return (
                '<div class="variant-card">' +
                '  <img src="' + esc(v.image) + '" alt="' + esc(v.name) + '" class="variant-img" />' +
                '  <div class="variant-body">' +
                '    <div>' +
                '      <div class="flex-between mb-3"><h3 class="font-display" style="margin:0;font-size:1.12rem;">' + esc(v.name) + '</h3><span class="badge badge-gold">Ketebalan: ' + esc(v.ketebalan) + '</span></div>' +
                '      <div style="font-size:0.72rem;font-weight:700;text-transform:uppercase;color:var(--ink-muted);margin-bottom:0.5rem;">Ukuran &amp; Stok (' + esc(scopeLabel) + ')</div>' +
                '      <div class="stack" style="gap:0.55rem;">' + sizesHtml + '</div>' +
                '    </div>' +
                (canAll ? '<button type="button" class="btn btn-soft-amber" style="width:100%;" data-sg-action="prod-availability" data-prod="' + prod.id + '" data-variant="' + v.id + '">' + I.svg('store', 'icon') + '<span>Cek Ketersediaan Cabang</span></button>' : '') +
                '  </div>' +
                '</div>'
            );
        }).join('');

        return (
            '<div class="stack">' +
            '  <div class="page-header">' +
            '    <div>' +
            '      <div class="breadcrumbs"><a href="#/beranda">Beranda</a><span>/</span><a href="#/products">Master Karpet</a><span>/</span><span>' + esc(prod.name) + '</span></div>' +
            '      <h1 class="page-title">' + esc(prod.name) + '</h1>' +
            '      <p class="page-subtitle">' + prod.variants.length + ' varian terdaftar</p>' +
            '    </div>' +
            '    <a href="#/products" class="btn btn-secondary">' + I.svg('chevLeft', 'icon icon-sm') + '<span>Kembali ke Daftar</span></a>' +
            '  </div>' +
            '  <div class="product-grid">' + cards + '</div>' +
            '</div>'
        );
    }

    /* ==================== TRANSFER & STOK ==================== */
    function renderTransfers(ctx) {
        var state = ctx.state;
        var ui = ensureUi(ctx.ui);
        var tab = ui.trfTab || 'all';

        var filtered = state.productTransfers.filter(function (t) {
            if (tab === 'pending') { return t.status === 'pending'; }
            if (tab === 'out') { return t.type === 'out'; }
            if (tab === 'in') { return t.type === 'in'; }
            return true;
        });

        var pendingCount = state.productTransfers.filter(function (t) { return t.status === 'pending'; }).length;

        var rows = filtered.map(function (t) {
            var routeLabel = t.type === 'in'
                ? 'Supplier (' + (t.supplier_name || '-') + ') → ' + D.getStoreName(state, t.to_store_id)
                : D.getStoreName(state, t.from_store_id) + ' → ' + (t.destination_type === 'customer' ? 'Pelanggan: ' + t.customer_name : D.getStoreName(state, t.to_store_id));
            var stBadge = t.status === 'pending'
                ? '<span class="badge badge-amber">Menunggu Konfirmasi</span>'
                : (t.status === 'cancelled' ? '<span class="badge badge-stone">Dibatalkan</span>' : '<span class="badge badge-emerald">Selesai</span>');
            var totalQty = t.items.reduce(function (s, i) { return s + Number(i.qty); }, 0);
            return (
                '<tr class="clickable" data-sg-action="trf-detail" data-id="' + t.id + '">' +
                '  <td><span class="cell-link">' + esc(t.transnumber) + '</span><span class="cell-sub tabular">' + D.formatDateId(t.date) + '</span></td>' +
                '  <td><span class="badge ' + (t.type === 'in' ? 'badge-teal' : 'badge-gold') + '">' + t.type.toUpperCase() + '</span></td>' +
                '  <td><span class="cell-main">' + esc(routeLabel) + '</span><span class="cell-sub">' + totalQty + ' unit · ' + esc(t.notes || '-') + '</span></td>' +
                '  <td>' + stBadge + '</td>' +
                '</tr>'
            );
        }).join('');

        return (
            '<div class="stack">' +
            '  <div class="page-header">' +
            '    <div>' +
            '      <div class="breadcrumbs"><a href="#/beranda">Beranda</a><span>/</span><span>Gudang</span><span>/</span><span>Transfer &amp; Stok</span></div>' +
            '      <h1 class="page-title">Transfer &amp; Stok</h1>' +
            '      <p class="page-subtitle">Konfirmasi 2 tahap antar cabang dan cetak Surat Jalan. Klik baris untuk detail.</p>' +
            '    </div>' +
            '    <button type="button" class="btn btn-primary" data-sg-action="trf-create-modal">' + I.svg('plus', 'icon') + '<span>Buat Transfer Stok</span></button>' +
            '  </div>' +
            '  <div class="card">' +
            '    <div class="toolbar">' +
            '      <div class="tabs">' +
            '        <button type="button" class="tab-btn' + (tab === 'all' ? ' active' : '') + '" data-sg-action="trf-tab" data-tab="all">Semua</button>' +
            '        <button type="button" class="tab-btn' + (tab === 'pending' ? ' active' : '') + '" data-sg-action="trf-tab" data-tab="pending">Menunggu Konfirmasi (' + pendingCount + ')</button>' +
            '        <button type="button" class="tab-btn' + (tab === 'out' ? ' active' : '') + '" data-sg-action="trf-tab" data-tab="out">OUT</button>' +
            '        <button type="button" class="tab-btn' + (tab === 'in' ? ' active' : '') + '" data-sg-action="trf-tab" data-tab="in">IN</button>' +
            '      </div>' +
            '    </div>' +
            '    <div class="table-wrap"><table class="data-table"><thead><tr><th>No. Transfer</th><th>Jenis</th><th>Asal &rarr; Tujuan</th><th>Status</th></tr></thead><tbody>' +
            (rows || '<tr><td colspan="4" class="empty-state">Belum ada data transfer pada tab ini.</td></tr>') +
            '    </tbody></table></div>' +
            '  </div>' +
            '</div>'
        );
    }

    /* ==================== BELI DARI SUPPLIER ==================== */
    function renderSupplierPurchases(ctx) {
        var state = ctx.state;
        var ui = ensureUi(ctx.ui);
        var search = (ui.purSearch || '').toLowerCase();

        var filtered = state.supplierPurchases.filter(function (p) {
            if (!search) { return true; }
            return (p.number + ' ' + p.supplier_name + ' ' + p.product_name).toLowerCase().indexOf(search) !== -1;
        });

        var rows = filtered.map(function (p) {
            var total = Number(p.qty) * Number(p.unit_cost);
            return (
                '<tr class="clickable" data-sg-action="pur-detail" data-id="' + p.id + '">' +
                '  <td><span class="cell-link">' + esc(p.number) + '</span><span class="cell-sub tabular">' + D.formatDateId(p.date) + ' · ' + esc(D.getStoreName(state, p.store_id)) + '</span></td>' +
                '  <td><span class="cell-main">' + esc(p.supplier_name) + '</span><span class="cell-sub">' + esc(p.product_name) + ' (' + p.qty + ' ' + esc(p.unit) + ')</span></td>' +
                '  <td class="right fw-bold tabular">' + D.formatRupiah(total) + '</td>' +
                '  <td>' + (p.status === 'paid' ? '<span class="badge badge-emerald">Lunas (' + esc(p.method) + ')</span>' : '<span class="badge badge-rose">Belum Bayar (Utang)</span>') + '</td>' +
                '</tr>'
            );
        }).join('');

        return (
            '<div class="stack">' +
            '  <div class="page-header">' +
            '    <div>' +
            '      <div class="breadcrumbs"><a href="#/beranda">Beranda</a><span>/</span><span>Gudang</span><span>/</span><span>Beli dari Supplier</span></div>' +
            '      <h1 class="page-title">Beli dari Supplier</h1>' +
            '      <p class="page-subtitle">Otomatis menambah stok cabang, dan masuk ke <strong>Utang</strong> (bila belum bayar) atau <strong>Uang Keluar</strong> (bila lunas).</p>' +
            '    </div>' +
            '    <button type="button" class="btn btn-primary" data-sg-action="pur-create-modal">' + I.svg('plus', 'icon') + '<span>Catat Pembelian</span></button>' +
            '  </div>' +
            '  <div class="card">' +
            '    <div class="toolbar"><div class="search-wrap">' + I.svg('search', 'icon') + '<input type="text" class="search-input" data-sg-input="purSearch" placeholder="Cari nomor PO, supplier, atau karpet..." value="' + esc(ui.purSearch) + '" /></div></div>' +
            '    <div class="table-wrap"><table class="data-table"><thead><tr><th>No. PO &amp; Cabang</th><th>Supplier &amp; Barang</th><th class="right">Total</th><th>Status</th></tr></thead><tbody>' +
            (rows || '<tr><td colspan="4" class="empty-state">Belum ada pembelian supplier.</td></tr>') +
            '    </tbody></table></div>' +
            '  </div>' +
            '</div>'
        );
    }

    /* ==================== MODALS ==================== */
    function openAvailabilityModal(prodId, variantId) {
        var state = app().getState();
        var prod = state.products.find(function (p) { return p.id === Number(prodId); });
        if (!prod) { return; }
        var variant = prod.variants.find(function (v) { return v.id === Number(variantId); });
        if (!variant) { return; }

        var body = '<div class="stack">' + variant.sizes.map(function (s) {
            var total = state.stores.reduce(function (sum, st) { return sum + Number((s.stock && s.stock[st.id]) || 0); }, 0);
            var storeRows = state.stores.map(function (st) {
                var qty = Number((s.stock && s.stock[st.id]) || 0);
                return '<div class="flex-between" style="padding:0.65rem 1rem;border-bottom:1px solid var(--border-soft);"><span class="flex-row">' + I.svg('store', 'icon icon-sm') + '<strong>' + esc(st.name) + '</strong></span><span class="badge ' + (qty > 0 ? 'badge-emerald' : 'badge-stone') + ' tabular">' + qty + ' ' + esc(s.unit) + '</span></div>';
            }).join('');
            return (
                '<div class="card">' +
                '  <div class="card-header"><span class="fw-bold">Ukuran ' + esc(s.size) + ' (' + esc(s.unit) + ')</span><span class="badge badge-solid-emerald tabular">Total: ' + total + ' ' + esc(s.unit) + '</span></div>' +
                storeRows +
                '</div>'
            );
        }).join('') + '</div>';

        app().openModal({
            title: 'Ketersediaan Stok: ' + prod.name + ' — ' + variant.name,
            subtitle: 'Ketebalan: ' + variant.ketebalan + ' (tata letak vertikal antar cabang)',
            body: body,
            footer: '<button type="button" class="btn btn-primary" data-action="close-modal">Tutup</button>'
        });
    }

    function openAddPaymentModal(invId) {
        var inv = app().getState().invoices.find(function (x) { return x.id === Number(invId); });
        if (!inv) { return; }
        var sisa = Math.max(0, D.invoiceTotal(inv) - D.invoicePaid(inv));
        app().openModal({
            title: 'Tambah Pembayaran',
            subtitle: inv.invoice_number + ' · Sisa tagihan: ' + D.formatRupiah(sisa),
            body:
                '<form id="sg-pay-form" class="form-stack" data-sg-form="invoice-payment" data-id="' + inv.id + '">' +
                '  <div class="field"><label>Tanggal Pembayaran</label><input type="date" name="date" class="input" value="' + D.todayIso() + '" required /></div>' +
                '  <div class="field"><label>Metode</label><select name="method" class="select"><option value="Cash">Cash (Tunai)</option><option value="Transfer">Transfer Bank</option><option value="QRIS">QRIS</option></select></div>' +
                '  <div class="field"><label>Nominal</label><div class="input-prefix-wrap"><span class="input-prefix">Rp</span><input type="text" inputmode="numeric" name="amount" class="input tabular" data-rupiah value="' + D.formatRupiah(sisa, false) + '" required /></div></div>' +
                '  <div class="field"><label>No. Referensi (Opsional)</label><input type="text" name="reference_number" class="input" placeholder="BCA-xxxxx" /></div>' +
                '  <div class="field"><label>Catatan</label><input type="text" name="notes" class="input" placeholder="Pelunasan / cicilan" /></div>' +
                '</form>',
            footer: '<button type="button" class="btn btn-secondary" data-action="close-modal">Batal</button><button type="submit" form="sg-pay-form" class="btn btn-primary">Simpan Pembayaran</button>'
        });
    }

    function openPrintInvoiceModal(invId) {
        var state = app().getState();
        var inv = state.invoices.find(function (x) { return x.id === Number(invId); });
        if (!inv) { return; }
        var store = state.stores.find(function (s) { return s.id === inv.store_id; }) || state.stores[0];
        var total = D.invoiceTotal(inv);
        var paid = D.invoicePaid(inv);
        var rows = inv.items.map(function (it) {
            return '<tr><td style="padding:6px;border-bottom:1px solid #e2e8f0;">' + esc(it.product_name + ' - ' + it.variant_name + ' (' + it.size + ')') + '</td><td style="padding:6px;border-bottom:1px solid #e2e8f0;text-align:right;">' + it.qty + ' ' + esc(it.unit) + '</td><td style="padding:6px;border-bottom:1px solid #e2e8f0;text-align:right;">' + D.formatRupiah(it.price) + '</td><td style="padding:6px;border-bottom:1px solid #e2e8f0;text-align:right;font-weight:700;">' + D.formatRupiah(it.qty * it.price) + '</td></tr>';
        }).join('');
        app().openModal({
            title: 'Pratinjau Cetak Invoice',
            subtitle: 'Preview tampilan nota resmi (desain cetak legacy tetap utuh)',
            wide: true,
            body:
                '<div class="print-sheet">' +
                '  <div class="print-kop">' +
                '    <div class="flex-row"><img src="assets/images/logo.PNG" alt="Al-Barkat" /><div><div class="font-display" style="font-size:1.2rem;font-weight:700;">' + esc(store.name) + '</div><div style="font-size:0.74rem;color:#475569;">' + esc(store.address) + ' · Telp: ' + esc(store.phone_number) + '</div></div></div>' +
                '    <div style="text-align:right;"><strong style="font-size:1rem;">INVOICE</strong><div style="font-size:0.78rem;">' + esc(inv.invoice_number) + '</div><div style="font-size:0.75rem;color:#475569;">' + D.formatDateId(inv.transaction_date) + '</div></div>' +
                '  </div>' +
                '  <div style="margin-bottom:0.85rem;"><strong>Kepada:</strong> ' + esc(inv.customer_name) + ' (' + esc(inv.customer_phone || '-') + ')<br/><span>' + esc(inv.customer_address || '-') + '</span></div>' +
                '  <table style="width:100%;border-collapse:collapse;margin-bottom:0.85rem;"><thead><tr style="background:#f1f5f9;"><th style="padding:6px;text-align:left;">Barang</th><th style="padding:6px;text-align:right;">Qty</th><th style="padding:6px;text-align:right;">Harga</th><th style="padding:6px;text-align:right;">Subtotal</th></tr></thead><tbody>' + rows + '</tbody></table>' +
                '  <div style="text-align:right;"><div>Total: <strong>' + D.formatRupiah(total) + '</strong></div><div>Dibayar: <strong>' + D.formatRupiah(paid) + '</strong></div><div>Sisa: <strong style="color:#be123c;">' + D.formatRupiah(Math.max(0, total - paid)) + '</strong></div></div>' +
                '</div>',
            footer: '<button type="button" class="btn btn-secondary" data-action="close-modal">Tutup</button><button type="button" class="btn btn-primary" onclick="window.print()">Cetak Sekarang</button>'
        });
    }

    function openWaModal(invId) {
        var inv = app().getState().invoices.find(function (x) { return x.id === Number(invId); });
        if (!inv) { return; }
        var total = D.invoiceTotal(inv);
        var paid = D.invoicePaid(inv);
        var msg = 'Assalamualaikum ' + inv.customer_name + ',\nBerikut ringkasan Invoice *' + inv.invoice_number + '* (' + D.formatDateId(inv.transaction_date) + '):\nTotal: ' + D.formatRupiah(total) + '\nDibayar: ' + D.formatRupiah(paid) + '\nSisa: ' + D.formatRupiah(Math.max(0, total - paid)) + '\nTerima kasih telah berbelanja di Al-Barkat Oriental Carpets.';
        app().openModal({
            title: 'Kirim Ringkasan via WhatsApp',
            subtitle: 'Tujuan: ' + (inv.customer_phone || 'Nomor belum diisi'),
            body: '<div class="field"><label>Isi Pesan WhatsApp</label><textarea id="wa-msg-text" class="textarea" rows="7" readonly>' + esc(msg) + '</textarea></div>',
            footer: '<button type="button" class="btn btn-secondary" data-action="close-modal">Tutup</button><button type="button" class="btn btn-primary" data-sg-action="copy-wa">Salin Pesan</button>'
        });
    }

    function openReviseModal(invId) {
        var inv = app().getState().invoices.find(function (x) { return x.id === Number(invId); });
        if (!inv || !inv.items.length) { return; }
        var oldTotal = D.invoiceTotal(inv);
        app().openModal({
            title: 'Revisi Harga Invoice',
            subtitle: inv.invoice_number + ' · Total saat ini: ' + D.formatRupiah(oldTotal),
            body:
                '<form id="sg-rev-form" class="form-stack" data-sg-form="invoice-revise" data-id="' + inv.id + '">' +
                '  <div class="field"><label>Harga Satuan Baru (' + esc(inv.items[0].variant_name) + ')</label><div class="input-prefix-wrap"><span class="input-prefix">Rp</span><input type="text" inputmode="numeric" name="new_price" class="input tabular" data-rupiah value="' + D.formatRupiah(inv.items[0].price, false) + '" required /></div></div>' +
                '  <div class="field"><label>Alasan Revisi (Wajib)</label><textarea name="reason" rows="3" class="textarea" placeholder="Contoh: Kesepakatan potongan harga pelanggan lama" required></textarea></div>' +
                '</form>',
            footer: '<button type="button" class="btn btn-secondary" data-action="close-modal">Batal</button><button type="submit" form="sg-rev-form" class="btn btn-primary">Simpan Revisi</button>'
        });
    }

    function openCancelInvoiceModal(invId) {
        var inv = app().getState().invoices.find(function (x) { return x.id === Number(invId); });
        if (!inv) { return; }
        app().openModal({
            title: 'Batalkan Invoice?',
            subtitle: inv.invoice_number + ' · ' + D.formatRupiah(D.invoiceTotal(inv)),
            body: '<p style="margin:0;">Membatalkan invoice ini akan <strong>mengembalikan stok</strong> ke cabang asal dan mengirim notifikasi pengawasan ke <strong>Super Admin</strong>.</p>',
            footer: '<button type="button" class="btn btn-secondary" data-action="close-modal">Kembali</button><button type="button" class="btn btn-danger" data-sg-action="inv-cancel-confirm" data-id="' + inv.id + '">Ya, Batalkan Invoice</button>'
        });
    }

    function openCreateProductModal() {
        app().openModal({
            title: 'Tambah Karpet / Merk Baru',
            subtitle: 'Pengecekan duplikat merk tidak membedakan huruf besar/kecil',
            body:
                '<form id="sg-prod-form" class="form-stack" data-sg-form="product-create">' +
                '  <div class="field"><label>Nama Merk Karpet</label><input type="text" name="name" class="input" placeholder="Contoh: Turki Imperial" required /></div>' +
                '  <div class="field"><label>Nama Varian Motif</label><input type="text" name="variant_name" class="input" placeholder="Contoh: Turki Imperial 1" required /></div>' +
                '  <div class="field"><label>Ketebalan</label><input type="text" name="ketebalan" class="input" value="14mm" /></div>' +
                '  <div class="field"><label>Ukuran</label><input type="text" name="size" class="input" value="120cm x 600cm" required /></div>' +
                '  <div class="field"><label>Satuan</label><select name="unit" class="select"><option value="Roll">Roll</option><option value="Pcs">Pcs</option><option value="Meter">Meter</option></select></div>' +
                '  <div class="field"><label>Harga Original (Katalog)</label><div class="input-prefix-wrap"><span class="input-prefix">Rp</span><input type="text" inputmode="numeric" name="price" class="input tabular" data-rupiah value="1.800.000" required /></div></div>' +
                '  <div class="field"><label>Harga Pokok / Modal</label><div class="input-prefix-wrap"><span class="input-prefix">Rp</span><input type="text" inputmode="numeric" name="cost_price" class="input tabular" data-rupiah value="1.000.000" required /></div></div>' +
                '  <div class="field"><label>Stok Awal (Cabang Aktif)</label><input type="number" min="0" name="stock" class="input tabular" value="5" required /></div>' +
                '</form>',
            footer: '<button type="button" class="btn btn-secondary" data-action="close-modal">Batal</button><button type="submit" form="sg-prod-form" class="btn btn-primary">Simpan Karpet</button>'
        });
    }

    function openTransferDetailModal(trfId) {
        var state = app().getState();
        var t = state.productTransfers.find(function (x) { return x.id === Number(trfId); });
        if (!t) { return; }
        var itemsHtml = t.items.map(function (it) {
            return '<tr><td>' + esc(it.product_name) + '</td><td>' + esc(it.variant_name + ' · ' + it.ketebalan + ' · ' + it.size) + '</td><td class="right fw-bold tabular">' + it.qty + ' ' + esc(it.unit) + '</td></tr>';
        }).join('');
        var footer = '<button type="button" class="btn btn-secondary" data-action="close-modal">Tutup</button><button type="button" class="btn btn-secondary" data-sg-action="trf-print-sj" data-id="' + t.id + '">' + I.svg('print', 'icon icon-sm') + '<span>Cetak Surat Jalan</span></button>';
        if (t.status === 'pending') {
            footer += '<button type="button" class="btn btn-danger" data-sg-action="trf-cancel" data-id="' + t.id + '">Batalkan</button><button type="button" class="btn btn-primary" data-sg-action="trf-confirm" data-id="' + t.id + '">Konfirmasi Terima</button>';
        }
        app().openModal({
            title: 'Detail Transfer ' + t.transnumber,
            subtitle: t.type.toUpperCase() + ' · ' + D.formatDateId(t.date) + ' · Status: ' + t.status,
            wide: true,
            body:
                '<div class="info-list mb-3">' +
                '  <div class="info-row"><div class="info-label">Asal &rarr; Tujuan</div><div class="info-val">' + esc(t.type === 'in' ? 'Supplier: ' + t.supplier_name : D.getStoreName(state, t.from_store_id) + ' → ' + (t.destination_type === 'customer' ? t.customer_name : D.getStoreName(state, t.to_store_id))) + '</div></div>' +
                '  <div class="info-row"><div class="info-label">Catatan</div><div class="info-val">' + esc(t.notes || '-') + '</div></div>' +
                '</div>' +
                '<div class="table-wrap" style="border:1px solid var(--border);border-radius:0.75rem;"><table class="data-table"><thead><tr><th>Nama Barang (Merk)</th><th>Keterangan</th><th class="right">Qty</th></tr></thead><tbody>' + itemsHtml + '</tbody></table></div>',
            footer: footer
        });
    }

    function openSuratJalanModal(trfId) {
        var state = app().getState();
        var t = state.productTransfers.find(function (x) { return x.id === Number(trfId); });
        if (!t) { return; }
        var rows = t.items.map(function (it) {
            return '<tr><td style="padding:6px;border-bottom:1px solid #e2e8f0;font-weight:700;">' + esc(it.product_name) + '</td><td style="padding:6px;border-bottom:1px solid #e2e8f0;">' + esc(it.variant_name + ', ' + it.ketebalan + ', ' + it.size + (t.notes ? ' — ' + t.notes : '')) + '</td><td style="padding:6px;border-bottom:1px solid #e2e8f0;text-align:right;">' + it.qty + ' ' + esc(it.unit) + '</td></tr>';
        }).join('');
        app().openModal({
            title: 'Pratinjau Surat Jalan',
            subtitle: t.transnumber,
            wide: true,
            body:
                '<div class="print-sheet">' +
                '  <div class="print-kop"><div class="flex-row"><img src="assets/images/logo.PNG" alt="Al-Barkat" /><div><div class="font-display" style="font-size:1.15rem;font-weight:700;">SURAT JALAN</div><div style="font-size:0.76rem;color:#475569;">' + esc(t.transnumber) + ' · ' + D.formatDateId(t.date) + '</div></div></div><div style="text-align:right;"><strong>Tujuan:</strong><br/>' + esc(t.destination_type === 'customer' ? t.customer_name : D.getStoreName(state, t.to_store_id)) + '</div></div>' +
                '  <table style="width:100%;border-collapse:collapse;"><thead><tr style="background:#f1f5f9;"><th style="padding:6px;text-align:left;">Nama Barang</th><th style="padding:6px;text-align:left;">Keterangan</th><th style="padding:6px;text-align:right;">Qty</th></tr></thead><tbody>' + rows + '</tbody></table>' +
                '</div>',
            footer: '<button type="button" class="btn btn-secondary" data-action="close-modal">Tutup</button><button type="button" class="btn btn-primary" onclick="window.print()">Cetak Surat Jalan</button>'
        });
    }

    function openCreateTransferModal() {
        var state = app().getState();
        var sizeOpts = allSizeEntries(state).map(function (e) {
            return '<option value="' + e.size.id + '">' + esc(e.product.name + ' - ' + e.variant.name + ' (' + e.size.size + ')') + '</option>';
        }).join('');
        var storeOpts = state.stores.map(function (s) { return '<option value="' + s.id + '">' + esc(s.name) + '</option>'; }).join('');
        app().openModal({
            title: 'Buat Transfer Stok Antar Cabang',
            subtitle: 'Status awal: Menunggu Konfirmasi cabang tujuan',
            body:
                '<form id="sg-trf-form" class="form-stack" data-sg-form="transfer-create">' +
                '  <div class="field"><label>Dari Cabang</label><select name="from_store_id" class="select">' + storeOpts + '</select></div>' +
                '  <div class="field"><label>Ke Cabang Tujuan</label><select name="to_store_id" class="select">' + storeOpts.replace('value="2"', 'value="2" selected') + '</select></div>' +
                '  <div class="field"><label>Karpet &amp; Ukuran</label><select name="size_id" class="select">' + sizeOpts + '</select></div>' +
                '  <div class="field"><label>Jumlah (Qty)</label><input type="number" min="1" name="qty" class="input tabular" value="2" required /></div>' +
                '  <div class="field"><label>Catatan</label><input type="text" name="notes" class="input" placeholder="Restock cabang" /></div>' +
                '</form>',
            footer: '<button type="button" class="btn btn-secondary" data-action="close-modal">Batal</button><button type="submit" form="sg-trf-form" class="btn btn-primary">Kirim Transfer</button>'
        });
    }

    function openCreatePurchaseModal() {
        var state = app().getState();
        var sizeOpts = allSizeEntries(state).map(function (e) {
            return '<option value="' + e.size.id + '">' + esc(e.product.name + ' - ' + e.variant.name + ' (' + e.size.size + ')') + '</option>';
        }).join('');
        var storeOpts = state.stores.map(function (s) { return '<option value="' + s.id + '">' + esc(s.name) + '</option>'; }).join('');
        app().openModal({
            title: 'Catat Pembelian dari Supplier',
            subtitle: 'Otomatis memperbarui stok, modal, serta Utang / Uang Keluar',
            body:
                '<form id="sg-pur-form" class="form-stack" data-sg-form="purchase-create">' +
                '  <div class="field"><label>Cabang Penerima</label><select name="store_id" class="select">' + storeOpts + '</select></div>' +
                '  <div class="field"><label>Nama Supplier</label><input type="text" name="supplier_name" class="input" placeholder="PT Karpet Istanbul Jaya" required /></div>' +
                '  <div class="field"><label>Karpet &amp; Ukuran</label><select name="size_id" class="select">' + sizeOpts + '</select></div>' +
                '  <div class="field"><label>Qty Masuk</label><input type="number" min="1" name="qty" class="input tabular" value="3" required /></div>' +
                '  <div class="field"><label>Harga Satuan (Modal)</label><div class="input-prefix-wrap"><span class="input-prefix">Rp</span><input type="text" inputmode="numeric" name="unit_cost" class="input tabular" data-rupiah value="950.000" required /></div></div>' +
                '  <div class="field"><label>Status Pembayaran</label><select name="method" class="select"><option value="Transfer">Lunas — Transfer (Masuk Uang Keluar)</option><option value="Cash">Lunas — Cash (Masuk Uang Keluar)</option><option value="Belum Bayar">Belum Bayar (Masuk Daftar Utang)</option></select></div>' +
                '  <div class="field"><label>Catatan</label><input type="text" name="notes" class="input" placeholder="Catatan nota supplier" /></div>' +
                '</form>',
            footer: '<button type="button" class="btn btn-secondary" data-action="close-modal">Batal</button><button type="submit" form="sg-pur-form" class="btn btn-primary">Simpan Pembelian</button>'
        });
    }

    /* ==================== ROUTE DISPATCH ==================== */
    function renderRoute(route, ctx) {
        if (route === 'invoices') { return renderInvoices(ctx); }
        if (route === 'invoices/create') { return renderInvoiceCreate(ctx); }
        if (route.indexOf('invoices/') === 0) { return renderInvoiceDetail(ctx, route.split('/')[1]); }
        if (route === 'statistik-penjualan') { return renderStatistik(ctx); }
        if (route === 'products') { return renderProducts(ctx); }
        if (route.indexOf('products/') === 0) { return renderProductDetail(ctx, route.split('/')[1]); }
        if (route === 'product-transfers') { return renderTransfers(ctx); }
        if (route === 'pembelian-barang') { return renderSupplierPurchases(ctx); }
        return null;
    }

    function bindEvents() {
        document.addEventListener('click', function (e) {
            var el = e.target.closest('[data-sg-action]');
            if (!el) { return; }
            var act = el.getAttribute('data-sg-action');
            var state = app().getState();
            var ui = ensureUi(app().getUi());
            var user = app().currentUser();

            if (act === 'open-invoice') {
                app().navigate('invoices/' + el.getAttribute('data-id'));
            } else if (act === 'export-invoices') {
                var rows = state.invoices.map(function (inv) {
                    return [inv.invoice_number, inv.transaction_date, D.getStoreName(state, inv.store_id), inv.customer_name, D.invoiceTotal(inv), D.invoicePaid(inv), statusLabel(D.invoiceStatus(inv))];
                });
                D.downloadCsv('daftar-invoice.csv', ['No Invoice', 'Tanggal', 'Cabang', 'Pelanggan', 'Total', 'Dibayar', 'Status'], rows);
                app().toast('Daftar invoice berhasil diekspor ke CSV.');
            } else if (act === 'inv-add-item') {
                if (!ui.invDraftItems) { ui.invDraftItems = initDraftItems(state); }
                var first = allSizeEntries(state)[0];
                ui.invDraftItems.push({ size_id: first.size.id, qty: 1, unit: first.size.unit, price: first.size.price });
                app().render();
            } else if (act === 'inv-remove-item') {
                var idx = Number(el.getAttribute('data-idx'));
                if (ui.invDraftItems && ui.invDraftItems.length > 1) {
                    ui.invDraftItems.splice(idx, 1);
                    app().render();
                }
            } else if (act === 'inv-add-payment-modal') {
                openAddPaymentModal(el.getAttribute('data-id'));
            } else if (act === 'inv-print') {
                openPrintInvoiceModal(el.getAttribute('data-id'));
            } else if (act === 'inv-wa') {
                openWaModal(el.getAttribute('data-id'));
            } else if (act === 'copy-wa') {
                var box = document.getElementById('wa-msg-text');
                if (box && navigator.clipboard) {
                    navigator.clipboard.writeText(box.value).catch(function () {});
                }
                app().toast('Pesan WhatsApp disalin ke clipboard.');
            } else if (act === 'inv-revise-modal') {
                openReviseModal(el.getAttribute('data-id'));
            } else if (act === 'inv-cancel-modal') {
                openCancelInvoiceModal(el.getAttribute('data-id'));
            } else if (act === 'inv-cancel-confirm') {
                var inv = state.invoices.find(function (x) { return x.id === Number(el.getAttribute('data-id')); });
                if (inv && !inv.is_cancelled) {
                    inv.is_cancelled = true;
                    inv.cancelled_by = user.name;
                    inv.items.forEach(function (it) {
                        var info = findSizeInfo(state, it.size_id);
                        if (info) { info.size.stock[inv.store_id] = Number(info.size.stock[inv.store_id] || 0) + Number(it.qty); }
                    });
                    pushNotif(state, 'danger', 'Invoice Dibatalkan', inv.invoice_number + ' dibatalkan oleh ' + user.name + '. Stok dikembalikan.', 'invoices/' + inv.id);
                    pushLog(state, user, 'deleted', 'Invoice Penjualan', inv.id, 'Membatalkan invoice ' + inv.invoice_number, { old: { status: 'Aktif' }, attributes: { status: 'Dibatalkan' } });
                    app().closeModal();
                    app().toast('Invoice dibatalkan & stok cabang dipulihkan.', 'warn');
                    app().render();
                }
            } else if (act === 'stat-metric') {
                ui.statMetric = el.getAttribute('data-value');
                app().render();
            } else if (act === 'stat-detail') {
                var t = el.getAttribute('data-type');
                var v = el.getAttribute('data-value') || '';
                if (ui.statDetailType === t && ui.statDetailValue === v) {
                    ui.statDetailType = '';
                    ui.statDetailValue = '';
                } else {
                    ui.statDetailType = t;
                    ui.statDetailValue = v;
                }
                app().render();
            } else if (act === 'stat-clear-detail') {
                ui.statDetailType = '';
                ui.statDetailValue = '';
                app().render();
            } else if (act === 'open-product') {
                app().navigate('products/' + el.getAttribute('data-id'));
            } else if (act === 'prod-availability') {
                openAvailabilityModal(el.getAttribute('data-prod'), el.getAttribute('data-variant'));
            } else if (act === 'prod-create-modal') {
                openCreateProductModal();
            } else if (act === 'prod-word-preview') {
                app().openModal({
                    title: 'Ekspor Laporan Stok Word (.docx)',
                    subtitle: 'Mode Read-Only terkunci untuk melindungi data stok',
                    body: '<p style="margin:0;">Pada aplikasi <code>/baru</code> produksi, tombol ini mengunduh file Word <strong>.docx</strong> berisi daftar seluruh karpet &amp; stok cabang dengan proteksi <code>DocProtect::READ_ONLY</code>.</p>',
                    footer: '<button type="button" class="btn btn-primary" data-action="close-modal">Mengerti</button>'
                });
            } else if (act === 'trf-tab') {
                ui.trfTab = el.getAttribute('data-tab');
                app().render();
            } else if (act === 'trf-detail') {
                openTransferDetailModal(el.getAttribute('data-id'));
            } else if (act === 'trf-print-sj') {
                openSuratJalanModal(el.getAttribute('data-id'));
            } else if (act === 'trf-create-modal') {
                openCreateTransferModal();
            } else if (act === 'trf-confirm') {
                var tr = state.productTransfers.find(function (x) { return x.id === Number(el.getAttribute('data-id')); });
                if (tr && tr.status === 'pending') {
                    tr.status = 'confirmed';
                    tr.items.forEach(function (it) {
                        var info = findSizeInfo(state, it.size_id);
                        if (info) {
                            if (tr.from_store_id) { info.size.stock[tr.from_store_id] = Math.max(0, Number(info.size.stock[tr.from_store_id] || 0) - Number(it.qty)); }
                            if (tr.to_store_id) { info.size.stock[tr.to_store_id] = Number(info.size.stock[tr.to_store_id] || 0) + Number(it.qty); }
                        }
                    });
                    pushLog(state, user, 'updated', 'Transfer Stok', tr.id, 'Konfirmasi terima transfer ' + tr.transnumber, { old: { status: 'Menunggu Konfirmasi' }, attributes: { status: 'Selesai' } });
                    app().closeModal();
                    app().toast('Transfer dikonfirmasi & stok cabang diperbarui.');
                    app().render();
                }
            } else if (act === 'trf-cancel') {
                var trc = state.productTransfers.find(function (x) { return x.id === Number(el.getAttribute('data-id')); });
                if (trc && trc.status === 'pending') {
                    trc.status = 'cancelled';
                    pushLog(state, user, 'deleted', 'Transfer Stok', trc.id, 'Membatalkan transfer ' + trc.transnumber, { old: { status: 'Menunggu Konfirmasi' }, attributes: { status: 'Dibatalkan' } });
                    app().closeModal();
                    app().toast('Transfer dibatalkan.', 'warn');
                    app().render();
                }
            } else if (act === 'pur-create-modal') {
                openCreatePurchaseModal();
            } else if (act === 'pur-detail') {
                var p = state.supplierPurchases.find(function (x) { return x.id === Number(el.getAttribute('data-id')); });
                if (p) {
                    app().openModal({
                        title: 'Detail Pembelian ' + p.number,
                        subtitle: p.supplier_name + ' · ' + D.formatDateId(p.date),
                        body: '<div class="info-list"><div class="info-row"><div class="info-label">Cabang</div><div class="info-val">' + esc(D.getStoreName(state, p.store_id)) + '</div></div><div class="info-row"><div class="info-label">Barang</div><div class="info-val">' + esc(p.product_name) + ' (' + p.qty + ' ' + esc(p.unit) + ')</div></div><div class="info-row"><div class="info-label">Harga Satuan / Total</div><div class="info-val tabular">' + D.formatRupiah(p.unit_cost) + ' / <span class="text-emerald">' + D.formatRupiah(p.qty * p.unit_cost) + '</span></div></div><div class="info-row"><div class="info-label">Status &amp; Catatan</div><div class="info-val">' + esc(p.method) + ' — ' + esc(p.notes || '-') + '</div></div></div>',
                        footer: '<button type="button" class="btn btn-primary" data-action="close-modal">Tutup</button>'
                    });
                }
            }
        });

        document.addEventListener('change', function (e) {
            var el = e.target;
            var ui = ensureUi(app().getUi());
            var state = app().getState();
            var chg = el.getAttribute('data-sg-change');
            if (chg) {
                ui[chg] = el.value;
                app().render();
                return;
            }
            if (el.hasAttribute('data-sg-draft-size')) {
                var idx = Number(el.getAttribute('data-sg-draft-size'));
                var info = findSizeInfo(state, el.value);
                if (info && ui.invDraftItems && ui.invDraftItems[idx]) {
                    ui.invDraftItems[idx].size_id = info.size.id;
                    ui.invDraftItems[idx].unit = info.size.unit;
                    ui.invDraftItems[idx].price = info.size.price;
                    app().render();
                }
            } else if (el.hasAttribute('data-sg-draft-unit')) {
                var uIdx = Number(el.getAttribute('data-sg-draft-unit'));
                if (ui.invDraftItems && ui.invDraftItems[uIdx]) {
                    ui.invDraftItems[uIdx].unit = el.value;
                }
            }
        });

        document.addEventListener('input', function (e) {
            var el = e.target;
            var ui = ensureUi(app().getUi());
            var key = el.getAttribute('data-sg-input');
            if (key) {
                var pos = el.selectionStart;
                ui[key] = el.value;
                app().render();
                var next = document.querySelector('[data-sg-input="' + key + '"]');
                if (next) {
                    next.focus();
                    try { next.setSelectionRange(pos, pos); } catch (err) { /* ignore */ }
                }
                return;
            }
            if (el.hasAttribute('data-sg-draft-qty') || el.hasAttribute('data-sg-draft-price')) {
                var isQty = el.hasAttribute('data-sg-draft-qty');
                var idx = Number(el.getAttribute(isQty ? 'data-sg-draft-qty' : 'data-sg-draft-price'));
                if (ui.invDraftItems && ui.invDraftItems[idx]) {
                    if (isQty) { ui.invDraftItems[idx].qty = Number(el.value) || 0; }
                    else { ui.invDraftItems[idx].price = D.parseRupiah(el.value); }
                    var totEl = document.getElementById('inv-draft-total');
                    if (totEl) {
                        var sum = ui.invDraftItems.reduce(function (a, b) { return a + (Number(b.qty) || 0) * (Number(b.price) || 0); }, 0);
                        totEl.textContent = D.formatRupiah(sum);
                    }
                }
            }
        });

        document.addEventListener('submit', function (e) {
            var form = e.target;
            var key = form.getAttribute('data-sg-form');
            if (!key) { return; }
            e.preventDefault();
            var fd = new FormData(form);
            var state = app().getState();
            var ui = ensureUi(app().getUi());
            var user = app().currentUser();

            if (key === 'invoice-create') {
                var storeId = ui.invDraftStore ? Number(ui.invDraftStore) : user.store_id;
                var storeObj = state.stores.find(function (s) { return s.id === storeId; }) || state.stores[0];
                var newId = state.nextIds.invoice++;
                var invNo = 'INV-' + D.todayIso().replace(/-/g, '') + String(newId).padStart(3, '0') + storeObj.code;
                var items = (ui.invDraftItems || []).map(function (it) {
                    var info = findSizeInfo(state, it.size_id);
                    if (info) {
                        info.size.stock[storeId] = Math.max(0, Number(info.size.stock[storeId] || 0) - Number(it.qty));
                    }
                    return {
                        product_id: info ? info.product.id : 1,
                        variant_id: info ? info.variant.id : 1,
                        size_id: info ? info.size.id : 1,
                        product_name: info ? info.product.name : '-',
                        variant_name: info ? info.variant.name : '-',
                        size: info ? info.size.size : '-',
                        unit: it.unit,
                        qty: Number(it.qty) || 1,
                        price: Number(it.price) || 0,
                        catalog_price: info ? info.size.price : 0,
                        cost_price: info ? info.size.cost_price : 0
                    };
                });
                var payAmt = D.parseRupiah(fd.get('pay_amount'));
                var payMethod = String(fd.get('pay_method') || 'Cash');
                var payments = payAmt > 0 ? [{
                    id: state.nextIds.payment++,
                    date: String(fd.get('transaction_date') || D.todayIso()),
                    created_at: D.nowDateTimeIso(),
                    method: payMethod,
                    is_cash: payMethod === 'Cash',
                    amount: payAmt,
                    is_stored: payMethod !== 'Cash',
                    reference_number: String(fd.get('pay_ref') || ''),
                    notes: 'Pembayaran awal saat pembuatan invoice',
                    user_id: user.id
                }] : [];
                var newInv = {
                    id: newId,
                    invoice_number: invNo,
                    store_id: storeId,
                    user_id: user.id,
                    customer_name: String(fd.get('customer_name') || 'Pelanggan'),
                    customer_phone: String(fd.get('customer_phone') || ''),
                    customer_address: String(fd.get('customer_address') || ''),
                    notes: String(fd.get('notes') || ''),
                    transaction_date: String(fd.get('transaction_date') || D.todayIso()),
                    is_cancelled: false,
                    items: items,
                    payments: payments,
                    revisions: []
                };
                state.invoices.unshift(newInv);
                if (D.isBelowCatalog(newInv)) {
                    pushNotif(state, 'warn', 'Harga Di Bawah Katalog', invNo + ' oleh ' + user.name + ' memiliki harga di bawah katalog.', 'invoices/' + newId);
                }
                pushLog(state, user, 'created', 'Invoice Penjualan', newId, 'Membuat invoice ' + invNo + ' untuk ' + newInv.customer_name, { attributes: { invoice_number: invNo, total_amount: D.formatRupiah(D.invoiceTotal(newInv)) } });
                ui.invDraftItems = null;
                app().toast('Invoice ' + invNo + ' berhasil disimpan.');
                app().navigate('invoices/' + newId);
            } else if (key === 'invoice-payment') {
                var inv = state.invoices.find(function (x) { return x.id === Number(form.getAttribute('data-id')); });
                var amt = D.parseRupiah(fd.get('amount'));
                if (inv && amt > 0) {
                    var method = String(fd.get('method') || 'Cash');
                    inv.payments.push({
                        id: state.nextIds.payment++,
                        date: String(fd.get('date') || D.todayIso()),
                        created_at: D.nowDateTimeIso(),
                        method: method,
                        is_cash: method === 'Cash',
                        amount: amt,
                        is_stored: method !== 'Cash',
                        reference_number: String(fd.get('reference_number') || ''),
                        notes: String(fd.get('notes') || ''),
                        user_id: user.id
                    });
                    pushLog(state, user, 'created', 'Pembayaran Invoice', inv.id, 'Pembayaran ' + D.formatRupiah(amt) + ' untuk ' + inv.invoice_number, { attributes: { method: method, amount: D.formatRupiah(amt) } });
                    app().closeModal();
                    app().toast('Pembayaran berhasil dicatat.');
                    app().render();
                }
            } else if (key === 'invoice-revise') {
                var revInv = state.invoices.find(function (x) { return x.id === Number(form.getAttribute('data-id')); });
                if (revInv && revInv.items.length) {
                    var oldTot = D.invoiceTotal(revInv);
                    var oldPrice = revInv.items[0].price;
                    var newPrice = D.parseRupiah(fd.get('new_price'));
                    revInv.items[0].price = newPrice;
                    var newTot = D.invoiceTotal(revInv);
                    var reason = String(fd.get('reason') || '').trim();
                    revInv.revisions.unshift({ date: D.nowDateTimeIso(), user_name: user.name, old_total: oldTot, new_total: newTot, reason: reason });
                    pushLog(state, user, 'updated', 'Invoice Penjualan', revInv.id, 'Revisi harga ' + revInv.invoice_number, {
                        revision_reason: reason,
                        old_total: oldTot,
                        new_total: newTot,
                        old: { price: D.formatRupiah(oldPrice), total: D.formatRupiah(oldTot) },
                        attributes: { price: D.formatRupiah(newPrice), total: D.formatRupiah(newTot) }
                    });
                    if (D.isBelowCatalog(revInv)) {
                        pushNotif(state, 'warn', 'Revisi Di Bawah Katalog', revInv.invoice_number + ' direvisi menjadi ' + D.formatRupiah(newTot) + ' oleh ' + user.name + '.', 'invoices/' + revInv.id);
                    }
                    app().closeModal();
                    app().toast('Revisi invoice tersimpan dan tercatat di Log Aktivitas.');
                    app().render();
                }
            } else if (key === 'product-create') {
                var pName = String(fd.get('name') || '').trim();
                var dup = state.products.find(function (p) { return p.name.toLowerCase() === pName.toLowerCase(); });
                if (dup) {
                    app().openModal({
                        title: 'Merk Karpet Sudah Ada',
                        subtitle: 'Deteksi duplikat (case-insensitive)',
                        body: '<p style="margin:0;">Merk <strong>' + esc(dup.name) + '</strong> sudah terdaftar di Master Karpet. Gunakan halaman detail merk tersebut atau masukkan nama merk lain.</p>',
                        footer: '<button type="button" class="btn btn-secondary" data-sg-action="prod-create-modal">Ganti Nama Merk</button><button type="button" class="btn btn-primary" data-sg-action="open-product" data-id="' + dup.id + '">Buka ' + esc(dup.name) + '</button>'
                    });
                    return;
                }
                var newPid = state.nextIds.product++;
                var stockMap = { 1: 0, 2: 0, 3: 0 };
                stockMap[user.store_id] = Number(fd.get('stock')) || 0;
                state.products.unshift({
                    id: newPid,
                    name: pName,
                    variants: [{
                        id: state.nextIds.variant++,
                        name: String(fd.get('variant_name') || pName + ' 1'),
                        ketebalan: String(fd.get('ketebalan') || '14mm'),
                        image: 'assets/images/al-abeer.jpg',
                        sizes: [{
                            id: state.nextIds.size++,
                            size: String(fd.get('size') || '120cm x 600cm'),
                            unit: String(fd.get('unit') || 'Roll'),
                            price: D.parseRupiah(fd.get('price')),
                            cost_price: D.parseRupiah(fd.get('cost_price')),
                            stock: stockMap
                        }]
                    }]
                });
                pushLog(state, user, 'created', 'Produk Karpet', newPid, 'Menambahkan merk karpet ' + pName, { attributes: { merk: pName } });
                app().closeModal();
                app().toast('Merk karpet ' + pName + ' berhasil ditambahkan.');
                app().navigate('products/' + newPid);
            } else if (key === 'transfer-create') {
                var fromId = Number(fd.get('from_store_id'));
                var toId = Number(fd.get('to_store_id'));
                if (fromId === toId) {
                    app().toast('Cabang asal dan tujuan tidak boleh sama.', 'error');
                    return;
                }
                var info = findSizeInfo(state, fd.get('size_id'));
                var tid = state.nextIds.productTransfer++;
                var tNum = 'TRF-OUT-' + D.todayIso().replace(/-/g, '') + String(tid).padStart(3, '0');
                state.productTransfers.unshift({
                    id: tid,
                    transnumber: tNum,
                    type: 'out',
                    destination_type: 'store',
                    status: 'pending',
                    date: D.todayIso(),
                    from_store_id: fromId,
                    to_store_id: toId,
                    supplier_name: '',
                    customer_name: '',
                    notes: String(fd.get('notes') || ''),
                    items: [{
                        product_name: info.product.name,
                        variant_name: info.variant.name,
                        ketebalan: info.variant.ketebalan,
                        size: info.size.size,
                        unit: info.size.unit,
                        qty: Number(fd.get('qty')) || 1,
                        size_id: info.size.id
                    }]
                });
                pushLog(state, user, 'created', 'Transfer Stok', tid, 'Membuat transfer ' + tNum + ' (Menunggu Konfirmasi)', { attributes: { transnumber: tNum } });
                app().closeModal();
                app().toast('Transfer ' + tNum + ' dibuat (Menunggu Konfirmasi).');
                app().render();
            } else if (key === 'purchase-create') {
                var pStore = Number(fd.get('store_id'));
                var pInfo = findSizeInfo(state, fd.get('size_id'));
                var qty = Number(fd.get('qty')) || 1;
                var unitCost = D.parseRupiah(fd.get('unit_cost'));
                var method = String(fd.get('method') || 'Transfer');
                var isUnpaid = method === 'Belum Bayar';
                var pid = state.nextIds.purchase++;
                var pNum = 'PO-' + D.todayIso().replace(/-/g, '') + String(pid).padStart(2, '0');
                if (pInfo) {
                    pInfo.size.stock[pStore] = Number(pInfo.size.stock[pStore] || 0) + qty;
                    pInfo.size.cost_price = unitCost;
                }
                state.supplierPurchases.unshift({
                    id: pid,
                    number: pNum,
                    date: D.todayIso(),
                    store_id: pStore,
                    supplier_name: String(fd.get('supplier_name')),
                    product_name: pInfo ? (pInfo.variant.name + ' (' + pInfo.size.size + ')') : '-',
                    qty: qty,
                    unit: pInfo ? pInfo.size.unit : 'Roll',
                    unit_cost: unitCost,
                    method: method,
                    status: isUnpaid ? 'unpaid' : 'paid',
                    notes: String(fd.get('notes') || '')
                });
                if (isUnpaid) {
                    state.utang.unshift({ id: state.nextIds.utang++, store_id: pStore, date: D.todayIso(), description: String(fd.get('supplier_name')), notes: 'Dari pembelian ' + pNum, amount: qty * unitCost, paid_amount: 0 });
                } else {
                    state.expenses.unshift({ id: state.nextIds.expense++, store_id: pStore, user_id: user.id, date: D.todayIso(), category: 'Pembelian Karpet dari Supplier', expense_type: 'supplier_purchase', is_personal: false, total: qty * unitCost, notes: 'Lunas ' + pNum + ' (' + fd.get('supplier_name') + ')' });
                }
                app().closeModal();
                app().toast(isUnpaid ? 'Pembelian tersimpan, stok ditambah & masuk daftar Utang.' : 'Pembelian lunas tersimpan, stok ditambah & masuk Uang Keluar.');
                app().render();
            }
        });
    }

    document.addEventListener('DOMContentLoaded', bindEvents);

    window.AlbarkatViewsSalesGudang = {
        renderRoute: renderRoute
    };
})(window);
