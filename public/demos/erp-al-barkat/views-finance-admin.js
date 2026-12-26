(function (window) {
    'use strict';

    var I = window.AlbarkatIcons;
    var D = window.AlbarkatData;
    var MONTHS_LONG = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];

    function app() { return window.AlbarkatApp; }
    function esc(v) { return D.escapeHtml(v); }
    function pad2(n) { return String(n).padStart(2, '0'); }

    function monthBounds(offsetMonths) {
        var now = new Date();
        var y = now.getFullYear();
        var m = now.getMonth() + (offsetMonths || 0);
        var start = new Date(y, m, 1);
        var end = new Date(y, m + 1, 0);
        return {
            start: start.getFullYear() + '-' + pad2(start.getMonth() + 1) + '-01',
            end: end.getFullYear() + '-' + pad2(end.getMonth() + 1) + '-' + pad2(end.getDate())
        };
    }

    function shiftMonth(isoStart, delta) {
        var parts = String(isoStart || monthBounds(0).start).split('-');
        var start = new Date(Number(parts[0]), Number(parts[1]) - 1 + delta, 1);
        var end = new Date(start.getFullYear(), start.getMonth() + 1, 0);
        return {
            start: start.getFullYear() + '-' + pad2(start.getMonth() + 1) + '-01',
            end: end.getFullYear() + '-' + pad2(end.getMonth() + 1) + '-' + pad2(end.getDate())
        };
    }

    function monthLabel(isoStart) {
        var parts = String(isoStart || monthBounds(0).start).split('-');
        return MONTHS_LONG[(Number(parts[1]) || 1) - 1] + ' ' + parts[0];
    }

    function pushLog(state, user, event, module, subjectId, description, extra) {
        state.activityLogs.unshift({
            id: state.nextIds.log++,
            created_at: D.nowDateTimeIso(),
            causer_name: user.name,
            event: event,
            module: module,
            subject_id: subjectId,
            description: description,
            old: (extra && extra.old) || {},
            attributes: (extra && extra.attributes) || {}
        });
    }

    function ensureUi(ui) {
        var bounds = monthBounds(0);
        if (ui.payMetric === undefined) { ui.payMetric = ''; }
        if (ui.paySearch === undefined) { ui.paySearch = ''; }
        if (ui.payStored === undefined) { ui.payStored = ''; }
        if (ui.expSearch === undefined) { ui.expSearch = ''; }
        if (ui.expType === undefined) { ui.expType = ''; }
        if (ui.expStore === undefined) { ui.expStore = ''; }
        if (ui.piuStore === undefined) { ui.piuStore = ''; }
        if (ui.piuSummary === undefined) { ui.piuSummary = 'all'; }
        if (ui.nerStart === undefined) { ui.nerStart = bounds.start; }
        if (ui.nerEnd === undefined) { ui.nerEnd = bounds.end; }
        if (ui.nerStore === undefined) { ui.nerStore = ''; }
        if (ui.nerFilter === undefined) { ui.nerFilter = 'all'; }
        if (ui.logSearch === undefined) { ui.logSearch = ''; }
        if (ui.logEvent === undefined) { ui.logEvent = ''; }
        if (ui.logModule === undefined) { ui.logModule = ''; }
        return ui;
    }

    function collectPayments(state, storeId) {
        var list = [];
        state.invoices.forEach(function (inv) {
            if (inv.is_cancelled) { return; }
            if (storeId && inv.store_id !== storeId) { return; }
            (inv.payments || []).forEach(function (p) {
                list.push({ inv: inv, pay: p });
            });
        });
        list.sort(function (a, b) {
            return b.pay.date.localeCompare(a.pay.date) || (b.pay.id - a.pay.id);
        });
        return list;
    }

    /* ==================== UANG MASUK ==================== */
    function renderPayments(ctx) {
        var state = ctx.state;
        var ui = ensureUi(ctx.ui);
        var user = ctx.user;
        var canAll = D.canViewAllStores(user.role);
        var scopeStore = canAll ? null : user.store_id;

        var allPays = collectPayments(state, scopeStore);
        var totalCash = 0;
        var totalNonCash = 0;
        var unbanked = 0;
        var banked = 0;
        allPays.forEach(function (x) {
            var amt = Number(x.pay.amount) || 0;
            if (x.pay.is_cash) {
                totalCash += amt;
                if (x.pay.is_stored) { banked += amt; } else { unbanked += amt; }
            } else {
                totalNonCash += amt;
            }
        });

        var cashIn = state.cashTransfers.filter(function (c) {
            return c.status === 'confirmed' && (!scopeStore || c.to_store_id === scopeStore);
        });
        var totalCashIn = cashIn.reduce(function (s, c) { return s + Number(c.amount); }, 0);

        var detailHtml = '';
        if (ui.payMetric) {
            var dTitle = '';
            var dRows = [];
            if (ui.payMetric === 'cash_transfers_in') {
                dTitle = 'Kiriman Cash Cabang Diterima';
                dRows = cashIn.map(function (c) {
                    return { title: c.number, badge: 'Diterima', meta: D.getStoreName(state, c.from_store_id) + ' → ' + D.getStoreName(state, c.to_store_id) + ' · ' + D.formatDateId(c.date), amount: c.amount, action: 'data-fa-action="ct-detail" data-id="' + c.id + '"' };
                });
            } else {
                var subset = allPays.filter(function (x) {
                    if (ui.payMetric === 'total_cash') { return x.pay.is_cash; }
                    if (ui.payMetric === 'total_non_cash') { return !x.pay.is_cash; }
                    if (ui.payMetric === 'unbanked_cash') { return x.pay.is_cash && !x.pay.is_stored; }
                    if (ui.payMetric === 'banked_cash') { return x.pay.is_cash && x.pay.is_stored; }
                    return false;
                });
                var mapTitles = {
                    total_cash: 'Detail Pembayaran Tunai (Cash)',
                    total_non_cash: 'Detail Pembayaran Non-Tunai',
                    unbanked_cash: 'Detail Kas Tunai Belum Disetor',
                    banked_cash: 'Detail Kas Tunai Sudah Disetor'
                };
                dTitle = mapTitles[ui.payMetric] || 'Detail';
                dRows = subset.map(function (x) {
                    return { title: x.inv.invoice_number, badge: x.pay.method, meta: x.inv.customer_name + ' · ' + D.formatDateId(x.pay.date), amount: x.pay.amount, action: 'data-fa-action="pay-detail" data-inv="' + x.inv.id + '" data-pay="' + x.pay.id + '"' };
                });
            }
            detailHtml =
                '<div class="drilldown-panel">' +
                '  <div class="drilldown-head">' +
                '    <div><h3>' + I.svg('search', 'icon') + '<span>' + esc(dTitle) + '</span></h3><p>' + dRows.length + ' transaksi ditemukan</p></div>' +
                '    <button type="button" class="btn btn-ghost-light btn-sm" data-fa-action="pay-metric" data-metric="">' + I.svg('close', 'icon icon-sm') + '<span>Tutup Detail</span></button>' +
                '  </div>' +
                '  <div class="drilldown-list">' +
                (dRows.length ? dRows.map(function (r) {
                    return '<div class="drilldown-row" ' + r.action + '><div><div class="flex-row"><strong class="text-emerald">' + esc(r.title) + '</strong><span class="badge badge-gold">' + esc(r.badge) + '</span></div><div class="cell-sub">' + esc(r.meta) + '</div></div><strong class="tabular">' + D.formatRupiah(r.amount) + '</strong></div>';
                }).join('') : '<div class="empty-state">Belum ada transaksi pada kategori ini.</div>') +
                '  </div>' +
                '</div>';
        }

        var search = (ui.paySearch || '').toLowerCase();
        var tableRows = allPays.filter(function (x) {
            if (ui.payStored === 'stored' && !x.pay.is_stored) { return false; }
            if (ui.payStored === 'unbanked' && x.pay.is_stored) { return false; }
            if (search) {
                var hay = (x.inv.invoice_number + ' ' + x.inv.customer_name + ' ' + x.pay.method).toLowerCase();
                if (hay.indexOf(search) === -1) { return false; }
            }
            return true;
        }).map(function (x) {
            return (
                '<tr class="clickable" data-fa-action="pay-detail" data-inv="' + x.inv.id + '" data-pay="' + x.pay.id + '">' +
                '  <td><span class="cell-link">' + esc(x.inv.invoice_number) + '</span><span class="cell-sub tabular">' + D.formatDateId(x.pay.date) + ' · ' + esc(D.getStoreName(state, x.inv.store_id)) + '</span></td>' +
                '  <td><span class="cell-main">' + esc(x.inv.customer_name) + '</span><span class="cell-sub">' + esc(x.pay.notes || x.pay.reference_number || '-') + '</span></td>' +
                '  <td><div class="badge-wrap" style="margin-top:0;"><span class="badge ' + (x.pay.is_cash ? 'badge-solid-emerald' : 'badge-teal') + '">' + esc(x.pay.method) + '</span>' + (x.pay.is_stored ? '<span class="badge badge-emerald">Sudah Disetor</span>' : '<span class="badge badge-amber">Belum Disetor</span>') + '</div></td>' +
                '  <td class="right fw-bold tabular">' + D.formatRupiah(x.pay.amount) + '</td>' +
                '</tr>'
            );
        }).join('');

        function kpiBtn(key, cls, iconName, label, val, tone) {
            return (
                '<button type="button" class="kpi-card ' + (cls || '') + (ui.payMetric === key ? ' active' : '') + '" data-fa-action="pay-metric" data-metric="' + key + '">' +
                '  <div class="kpi-top"><span class="kpi-label">' + esc(label) + '</span><span class="kpi-icon-box ' + (tone || '') + '">' + I.svg(iconName, 'icon') + '</span></div>' +
                '  <div class="kpi-value">' + esc(val) + '</div>' +
                '  <div class="kpi-hint">' + (ui.payMetric === key ? 'Detail terbuka' : 'Klik untuk lihat detail') + '</div>' +
                '</button>'
            );
        }

        return (
            '<div class="stack-lg">' +
            '  <div class="page-header">' +
            '    <div>' +
            '      <div class="breadcrumbs"><a href="#/beranda">Beranda</a><span>/</span><span>Keuangan</span><span>/</span><span>Uang Masuk</span></div>' +
            '      <h1 class="page-title">Uang Masuk</h1>' +
            '      <p class="page-subtitle">Klik kartu ringkasan untuk detail, atau klik baris pembayaran untuk memverifikasi status setor bank.</p>' +
            '    </div>' +
            '  </div>' +
            '  <div class="kpi-grid-2">' +
            kpiBtn('total_cash', 'kpi-hero', 'cash', 'Total Tunai', D.formatRupiah(totalCash)) +
            kpiBtn('total_non_cash', '', 'card', 'Total Non-Tunai', D.formatRupiah(totalNonCash), 'teal') +
            kpiBtn('unbanked_cash', '', 'clock', 'Kas Tunai Belum Disetor', D.formatRupiah(unbanked), 'amber') +
            kpiBtn('banked_cash', '', 'check', 'Kas Tunai Sudah Disetor', D.formatRupiah(banked)) +
            kpiBtn('cash_transfers_in', 'kpi-span-2', 'transfer', 'Terima Cash Cabang (' + cashIn.length + ' Kiriman Diterima)', D.formatRupiah(totalCashIn)) +
            '  </div>' +
            detailHtml +
            '  <div class="card">' +
            '    <div class="toolbar">' +
            '      <div class="search-wrap">' + I.svg('search', 'icon') + '<input type="text" class="search-input" data-fa-input="paySearch" placeholder="Cari invoice, pelanggan, atau metode..." value="' + esc(ui.paySearch) + '" /></div>' +
            '      <select class="select" style="width:auto;min-width:190px;" data-fa-change="payStored">' +
            '        <option value="">Semua Status Setor</option>' +
            '        <option value="unbanked"' + (ui.payStored === 'unbanked' ? ' selected' : '') + '>Belum Disetor</option>' +
            '        <option value="stored"' + (ui.payStored === 'stored' ? ' selected' : '') + '>Sudah Disetor</option>' +
            '      </select>' +
            '    </div>' +
            '    <div class="table-wrap"><table class="data-table"><thead><tr><th>Invoice &amp; Tanggal</th><th>Pelanggan &amp; Catatan</th><th>Metode &amp; Setor</th><th class="right">Nominal</th></tr></thead><tbody>' +
            (tableRows || '<tr><td colspan="4" class="empty-state">Tidak ada pembayaran sesuai filter.</td></tr>') +
            '    </tbody></table></div>' +
            '  </div>' +
            '</div>'
        );
    }

    /* ==================== KIRIM CASH CABANG ==================== */
    function renderCashTransfers(ctx) {
        var state = ctx.state;
        var rows = state.cashTransfers.map(function (c) {
            var stBadge = c.status === 'pending'
                ? '<span class="badge badge-amber">Menunggu Konfirmasi</span>'
                : (c.status === 'cancelled' ? '<span class="badge badge-stone">Dibatalkan</span>' : '<span class="badge badge-emerald">Diterima</span>');
            return (
                '<tr class="clickable" data-fa-action="ct-detail" data-id="' + c.id + '">' +
                '  <td><span class="cell-link">' + esc(c.number) + '</span><span class="cell-sub tabular">' + D.formatDateId(c.date) + '</span></td>' +
                '  <td><span class="cell-main">' + esc(D.getStoreName(state, c.from_store_id)) + ' &rarr; ' + esc(D.getStoreName(state, c.to_store_id)) + '</span><span class="cell-sub">' + esc(c.notes || '-') + '</span></td>' +
                '  <td>' + stBadge + '</td>' +
                '  <td class="right fw-bold tabular">' + D.formatRupiah(c.amount) + '</td>' +
                '</tr>'
            );
        }).join('');

        return (
            '<div class="stack">' +
            '  <div class="page-header">' +
            '    <div>' +
            '      <div class="breadcrumbs"><a href="#/beranda">Beranda</a><span>/</span><span>Keuangan</span><span>/</span><span>Kirim Cash Cabang</span></div>' +
            '      <h1 class="page-title">Kirim Cash Cabang</h1>' +
            '      <p class="page-subtitle">Konfirmasi 2 tahap. Setelah diterima, mutasi otomatis tampil di Uang Masuk &amp; Buku Kas Bulanan.</p>' +
            '    </div>' +
            '    <button type="button" class="btn btn-primary" data-fa-action="ct-create-modal">' + I.svg('plus', 'icon') + '<span>Kirim Cash</span></button>' +
            '  </div>' +
            '  <div class="card"><div class="table-wrap"><table class="data-table"><thead><tr><th>No. Dokumen</th><th>Dari &rarr; Ke Cabang</th><th>Status</th><th class="right">Nominal</th></tr></thead><tbody>' +
            (rows || '<tr><td colspan="4" class="empty-state">Belum ada pengiriman cash.</td></tr>') +
            '  </tbody></table></div></div>' +
            '</div>'
        );
    }

    /* ==================== UANG KELUAR ==================== */
    function renderExpenses(ctx) {
        var state = ctx.state;
        var ui = ensureUi(ctx.ui);
        var user = ctx.user;
        var canAll = D.canViewAllStores(user.role);
        var search = (ui.expSearch || '').toLowerCase();

        var filtered = state.expenses.filter(function (ex) {
            if (!canAll && ex.store_id !== user.store_id) { return false; }
            if (canAll && ui.expStore && ex.store_id !== Number(ui.expStore)) { return false; }
            if (ui.expType && ex.expense_type !== ui.expType) { return false; }
            if (search) {
                var hay = (ex.category + ' ' + ex.notes).toLowerCase();
                if (hay.indexOf(search) === -1) { return false; }
            }
            return true;
        }).slice().sort(function (a, b) {
            return b.date.localeCompare(a.date) || (b.id - a.id);
        });

        var totalKas = filtered.filter(function (e) { return !e.is_personal; }).reduce(function (s, e) { return s + Number(e.total); }, 0);
        var rows = filtered.map(function (ex) {
            var typeLabel = D.EXPENSE_TYPES[ex.expense_type] || ex.expense_type;
            var badgeCls = ex.is_personal ? 'badge-stone' : (ex.expense_type === 'store' ? 'badge-rose' : 'badge-amber');
            return (
                '<tr>' +
                '  <td><span class="cell-main tabular">' + D.formatDateId(ex.date) + '</span><span class="cell-sub">' + esc(D.getStoreName(state, ex.store_id)) + '</span></td>' +
                '  <td><span class="cell-main">' + esc(ex.category) + '</span><span class="cell-sub">' + esc(ex.notes) + '</span></td>' +
                '  <td><span class="badge ' + badgeCls + '">' + esc(typeLabel) + '</span>' + (ex.is_personal ? ' <span class="badge badge-gold">Non-Kas</span>' : '') + '</td>' +
                '  <td class="right fw-bold tabular text-rose">' + D.formatRupiah(ex.total) + '</td>' +
                '</tr>'
            );
        }).join('');

        return (
            '<div class="stack">' +
            '  <div class="page-header">' +
            '    <div>' +
            '      <div class="breadcrumbs"><a href="#/beranda">Beranda</a><span>/</span><span>Keuangan</span><span>/</span><span>Uang Keluar</span></div>' +
            '      <h1 class="page-title">Uang Keluar (Pengeluaran)</h1>' +
            '      <p class="page-subtitle">Total memotong Buku Kas (sesuai filter): <strong class="text-rose tabular">' + D.formatRupiah(totalKas) + '</strong>. Pengeluaran Pribadi Non-Kas dikecualikan dari Buku Kas.</p>' +
            '    </div>' +
            '    <div class="page-actions">' +
            '      <button type="button" class="btn btn-secondary" data-fa-action="export-expenses">' + I.svg('download', 'icon') + '<span>Export CSV</span></button>' +
            '      <button type="button" class="btn btn-primary" data-fa-action="exp-create-modal">' + I.svg('plus', 'icon') + '<span>Catat Pengeluaran</span></button>' +
            '    </div>' +
            '  </div>' +
            '  <div class="card">' +
            '    <div class="toolbar">' +
            '      <div class="search-wrap">' + I.svg('search', 'icon') + '<input type="text" class="search-input" data-fa-input="expSearch" placeholder="Cari kategori atau catatan..." value="' + esc(ui.expSearch) + '" /></div>' +
            (canAll ? '<select class="select" style="width:auto;min-width:180px;" data-fa-change="expStore"><option value="">Semua Cabang</option>' + state.stores.map(function (s) { return '<option value="' + s.id + '"' + (String(ui.expStore) === String(s.id) ? ' selected' : '') + '>' + esc(s.name) + '</option>'; }).join('') + '</select>' : '') +
            '      <select class="select" style="width:auto;min-width:210px;" data-fa-change="expType">' +
            '        <option value="">Semua Jenis</option>' +
            Object.keys(D.EXPENSE_TYPES).map(function (k) {
                return '<option value="' + k + '"' + (ui.expType === k ? ' selected' : '') + '>' + esc(D.EXPENSE_TYPES[k]) + '</option>';
            }).join('') +
            '      </select>' +
            '    </div>' +
            '    <div class="table-wrap"><table class="data-table"><thead><tr><th>Tanggal &amp; Cabang</th><th>Kategori &amp; Catatan</th><th>Jenis</th><th class="right">Nominal</th></tr></thead><tbody>' +
            (rows || '<tr><td colspan="4" class="empty-state">Tidak ada pengeluaran sesuai filter.</td></tr>') +
            '    </tbody></table></div>' +
            '  </div>' +
            '</div>'
        );
    }

    /* ==================== PIUTANG ==================== */
    function renderPiutang(ctx) {
        var state = ctx.state;
        var ui = ensureUi(ctx.ui);
        var user = ctx.user;
        var canAll = D.canViewAllStores(user.role);
        var storeId = canAll ? (ui.piuStore ? Number(ui.piuStore) : null) : user.store_id;

        var invList = state.invoices.filter(function (inv) {
            if (inv.is_cancelled) { return false; }
            if (storeId && inv.store_id !== storeId) { return false; }
            return D.invoicePaid(inv) < D.invoiceTotal(inv);
        });
        var manualList = state.manualPiutang.filter(function (p) {
            return !storeId || p.store_id === storeId;
        });

        var totInv = invList.reduce(function (s, inv) { return s + (D.invoiceTotal(inv) - D.invoicePaid(inv)); }, 0);
        var totManual = manualList.reduce(function (s, p) { return s + Math.max(0, Number(p.amount) - Number(p.paid_amount)); }, 0);
        var sumSel = ui.piuSummary || 'all';

        var invRows = invList.map(function (inv) {
            var total = D.invoiceTotal(inv);
            var paid = D.invoicePaid(inv);
            var sisa = Math.max(0, total - paid);
            var paySub = inv.payments.length
                ? inv.payments.map(function (p, i) {
                    return '<div class="flex-between" style="font-size:0.78rem;padding:0.3rem 0;border-bottom:1px dashed var(--border-soft);"><span><strong>#' + (i + 1) + '</strong> ' + D.formatDateId(p.date) + ' · <span class="badge badge-gold">' + esc(p.method) + '</span> ' + esc(p.notes || '') + '</span><strong class="text-emerald tabular">' + D.formatRupiah(p.amount) + '</strong></div>';
                }).join('')
                : '<div class="cell-sub" style="font-style:italic;">Belum ada pembayaran tercatat untuk invoice ini.</div>';
            return (
                '<tr class="clickable" data-fa-action="open-inv" data-id="' + inv.id + '">' +
                '  <td><span class="cell-link">' + esc(inv.invoice_number) + '</span><span class="cell-sub tabular">' + D.formatDateId(inv.transaction_date) + ' · ' + inv.payments.length + 'x bayar</span></td>' +
                '  <td><span class="cell-main">' + esc(inv.customer_name) + '</span><span class="cell-sub">' + esc(D.getStoreName(state, inv.store_id)) + '</span></td>' +
                '  <td class="right tabular"><span class="cell-main">' + D.formatRupiah(total) + '</span><span class="cell-sub text-emerald">Dibayar: ' + D.formatRupiah(paid) + '</span></td>' +
                '  <td class="right fw-bold tabular text-rose">' + D.formatRupiah(sisa) + '</td>' +
                '</tr>' +
                '<tr class="sub-row"><td colspan="4"><div style="font-size:0.72rem;font-weight:700;text-transform:uppercase;color:var(--emerald-700);margin-bottom:0.25rem;">Rincian Pembayaran (' + esc(inv.invoice_number) + ')</div>' + paySub + '</td></tr>'
            );
        }).join('');

        var manRows = manualList.map(function (p) {
            var sisa = Math.max(0, Number(p.amount) - Number(p.paid_amount));
            var stBadge = sisa <= 0
                ? '<span class="badge badge-emerald">Lunas</span>'
                : (Number(p.paid_amount) > 0 ? '<span class="badge badge-amber">Sebagian</span>' : '<span class="badge badge-rose">Belum Bayar</span>');
            var paySub = (p.payments && p.payments.length)
                ? '<tr class="sub-row"><td colspan="4">' + p.payments.map(function (pm, idx) {
                    return '<div class="flex-between" style="font-size:0.78rem;padding:0.25rem 0;"><span><strong>#' + (idx + 1) + '</strong> ' + D.formatDateId(pm.date) + ' · <span class="badge ' + (pm.is_cash ? 'badge-solid-emerald' : 'badge-gold') + '">' + esc(pm.method) + (pm.is_cash ? ' · + Kas' : '') + '</span> ' + esc(pm.notes || '') + '</span><strong class="text-emerald tabular">' + D.formatRupiah(pm.amount) + '</strong></div>';
                }).join('') + '</td></tr>'
                : '';
            return (
                '<tr>' +
                '  <td><span class="cell-main tabular">' + D.formatDateId(p.date) + '</span><span class="cell-sub">' + esc(D.getStoreName(state, p.store_id)) + '</span></td>' +
                '  <td><span class="cell-main">' + esc(p.description) + '</span><span class="cell-sub">' + esc(p.notes || '-') + '</span><div class="badge-wrap">' + stBadge + '</div></td>' +
                '  <td class="right tabular"><span class="cell-main">' + D.formatRupiah(p.amount) + '</span><span class="cell-sub text-emerald">Dibayar: ' + D.formatRupiah(p.paid_amount) + '</span></td>' +
                '  <td class="right">' + (sisa > 0 ? '<div class="fw-bold text-rose tabular mb-2">Sisa: ' + D.formatRupiah(sisa) + '</div><button type="button" class="btn btn-primary btn-sm" data-fa-action="piu-pay-modal" data-id="' + p.id + '">Bayar / Lunasi</button>' : '<span class="badge badge-emerald">Selesai</span>') + '</td>' +
                '</tr>' + paySub
            );
        }).join('');

        return (
            '<div class="stack-lg">' +
            '  <div class="page-header">' +
            '    <div>' +
            '      <div class="breadcrumbs"><a href="#/beranda">Beranda</a><span>/</span><span>Keuangan</span><span>/</span><span>Piutang</span></div>' +
            '      <h1 class="page-title">Daftar Piutang</h1>' +
            '      <p class="page-subtitle">Gabungan tagihan invoice belum lunas dan catatan piutang manual. Klik kartu untuk menyaring.</p>' +
            '    </div>' +
            '    <div class="page-actions">' +
            '      <button type="button" class="btn btn-secondary" data-fa-action="export-piutang">' + I.svg('download', 'icon') + '<span>Export CSV</span></button>' +
            '      <button type="button" class="btn btn-primary" data-fa-action="piu-create-modal">' + I.svg('plus', 'icon') + '<span>Tambah Piutang Manual</span></button>' +
            '    </div>' +
            '  </div>' +
            '  <div class="' + (canAll ? 'kpi-grid-4' : 'kpi-grid-3') + '">' +
            (canAll ? '<div class="card card-pad" style="display:flex;flex-direction:column;justify-content:center;"><label class="fw-bold mb-2" style="font-size:0.82rem;">Filter Cabang</label><select class="select" data-fa-change="piuStore"><option value="">Semua Cabang</option>' + state.stores.map(function (s) { return '<option value="' + s.id + '"' + (String(ui.piuStore) === String(s.id) ? ' selected' : '') + '>' + esc(s.name) + '</option>'; }).join('') + '</select></div>' : '') +
            '    <button type="button" class="kpi-card kpi-hero' + (sumSel === 'invoice' ? ' active' : '') + '" data-fa-action="piu-summary" data-val="invoice"><div class="kpi-top"><span class="kpi-label">Piutang Invoice Pelanggan</span><span class="kpi-icon-box">' + I.svg('doc', 'icon') + '</span></div><div class="kpi-value">' + D.formatRupiah(totInv) + '</div><div class="kpi-hint">' + invList.length + ' invoice belum lunas</div></button>' +
            '    <button type="button" class="kpi-card' + (sumSel === 'manual' ? ' active' : '') + '" data-fa-action="piu-summary" data-val="manual"><div class="kpi-top"><span class="kpi-label">Piutang Manual</span><span class="kpi-icon-box amber">' + I.svg('edit', 'icon') + '</span></div><div class="kpi-value">' + D.formatRupiah(totManual) + '</div><div class="kpi-hint">Klik untuk saring</div></button>' +
            '    <button type="button" class="kpi-card kpi-rose' + (sumSel === 'all' ? ' active' : '') + '" data-fa-action="piu-summary" data-val="all"><div class="kpi-top"><span class="kpi-label">Total Semua Piutang</span><span class="kpi-icon-box rose">' + I.svg('clock', 'icon') + '</span></div><div class="kpi-value text-rose">' + D.formatRupiah(totInv + totManual) + '</div><div class="kpi-hint">Tampilkan semua</div></button>' +
            '  </div>' +
            ((sumSel === 'all' || sumSel === 'invoice') ? '<div class="card"><div class="card-header"><div><h3>' + I.svg('doc', 'icon') + '<span>1. Piutang Invoice Pelanggan (' + invList.length + ')</span></h3><p>Klik baris invoice untuk membuka detail &amp; mencatat pelunasan.</p></div></div><div class="table-wrap"><table class="data-table"><thead><tr><th>Tanggal &amp; Invoice</th><th>Pelanggan &amp; Cabang</th><th class="right">Total &amp; Dibayar</th><th class="right">Sisa Piutang</th></tr></thead><tbody>' + (invRows || '<tr><td colspan="4" class="empty-state">Tidak ada tagihan invoice belum lunas.</td></tr>') + '</tbody></table></div></div>' : '') +
            ((sumSel === 'all' || sumSel === 'manual') ? '<div class="card"><div class="card-header"><div><h3>' + I.svg('edit', 'icon') + '<span>2. Catatan Piutang Manual (' + manualList.length + ')</span></h3><p>Pembayaran tunai (Cash) otomatis masuk ke Saldo Buku Kas.</p></div></div><div class="table-wrap"><table class="data-table"><thead><tr><th>Tanggal &amp; Cabang</th><th>Deskripsi &amp; Status</th><th class="right">Nominal</th><th class="right">Aksi</th></tr></thead><tbody>' + (manRows || '<tr><td colspan="4" class="empty-state">Belum ada piutang manual.</td></tr>') + '</tbody></table></div></div>' : '') +
            '</div>'
        );
    }

    /* ==================== UTANG ==================== */
    function renderUtang(ctx) {
        var state = ctx.state;
        var rows = state.utang.map(function (u) {
            var sisa = Math.max(0, Number(u.amount) - Number(u.paid_amount));
            return (
                '<tr>' +
                '  <td><span class="cell-main tabular">' + D.formatDateId(u.date) + '</span><span class="cell-sub">' + esc(D.getStoreName(state, u.store_id)) + '</span></td>' +
                '  <td><span class="cell-main">' + esc(u.description) + '</span><span class="cell-sub">' + esc(u.notes || '-') + '</span></td>' +
                '  <td class="right tabular"><span class="cell-main">' + D.formatRupiah(u.amount) + '</span><span class="cell-sub text-emerald">Dibayar: ' + D.formatRupiah(u.paid_amount) + '</span></td>' +
                '  <td class="right">' + (sisa > 0 ? '<div class="fw-bold text-rose tabular mb-2">Sisa: ' + D.formatRupiah(sisa) + '</div><button type="button" class="btn btn-primary btn-sm" data-fa-action="utg-pay-modal" data-id="' + u.id + '">Bayar / Lunasi</button>' : '<span class="badge badge-emerald">Lunas</span>') + '</td>' +
                '</tr>'
            );
        }).join('');
        var totSisa = state.utang.reduce(function (s, u) { return s + Math.max(0, Number(u.amount) - Number(u.paid_amount)); }, 0);

        return (
            '<div class="stack">' +
            '  <div class="page-header">' +
            '    <div>' +
            '      <div class="breadcrumbs"><a href="#/beranda">Beranda</a><span>/</span><span>Keuangan</span><span>/</span><span>Utang</span></div>' +
            '      <h1 class="page-title">Daftar Utang Supplier</h1>' +
            '      <p class="page-subtitle">Total sisa utang: <strong class="text-rose tabular">' + D.formatRupiah(totSisa) + '</strong>. Pelunasan otomatis tercatat di Uang Keluar.</p>' +
            '    </div>' +
            '    <button type="button" class="btn btn-primary" data-fa-action="utg-create-modal">' + I.svg('plus', 'icon') + '<span>Tambah Utang</span></button>' +
            '  </div>' +
            '  <div class="card"><div class="table-wrap"><table class="data-table"><thead><tr><th>Tanggal &amp; Cabang</th><th>Keterangan</th><th class="right">Total &amp; Dibayar</th><th class="right">Status / Aksi</th></tr></thead><tbody>' +
            (rows || '<tr><td colspan="4" class="empty-state">Tidak ada catatan utang.</td></tr>') +
            '  </tbody></table></div></div>' +
            '</div>'
        );
    }

    /* ==================== LAPORAN KAS BULANAN (NERACA) ==================== */
    function computeNeraca(state, startDate, endDate, storeId) {
        var entries = [];
        state.invoices.forEach(function (inv) {
            if (inv.is_cancelled || (storeId && inv.store_id !== storeId)) { return; }
            inv.payments.forEach(function (p) {
                entries.push({ date: p.date, no: inv.invoice_number, desc: 'Penjualan ' + inv.customer_name, note: p.notes || '', masuk: Number(p.amount), keluar: 0, is_cash: !!p.is_cash, method: p.method, source: 'invoice_payment' });
            });
        });
        state.manualPiutang.forEach(function (mp) {
            if (storeId && mp.store_id !== storeId) { return; }
            (mp.payments || []).forEach(function (pm) {
                if (pm.is_cash) {
                    entries.push({ date: pm.date, no: 'PTG-' + mp.id, desc: 'Pelunasan Piutang Manual (' + mp.description + ')', note: pm.notes || '', masuk: Number(pm.amount), keluar: 0, is_cash: true, method: 'Cash', source: 'manual_piutang_payment' });
                }
            });
        });
        state.cashTransfers.forEach(function (ct) {
            if (ct.status !== 'confirmed') { return; }
            if (storeId && ct.from_store_id !== storeId && ct.to_store_id !== storeId) { return; }
            if (!storeId || ct.to_store_id === storeId) {
                entries.push({ date: ct.date, no: ct.number, desc: 'Terima Cash Cabang (' + D.getStoreName(state, ct.from_store_id) + ')', note: ct.notes || '', masuk: storeId ? Number(ct.amount) : 0, keluar: 0, is_cash: true, method: 'Cash', source: 'cash_transfer', is_internal: !storeId, internal_amount: Number(ct.amount) });
            } else if (ct.from_store_id === storeId) {
                entries.push({ date: ct.date, no: ct.number, desc: 'Kirim Cash ke ' + D.getStoreName(state, ct.to_store_id), note: ct.notes || '', masuk: 0, keluar: Number(ct.amount), is_cash: true, method: 'Cash', source: 'cash_transfer' });
            }
        });
        state.expenses.forEach(function (ex) {
            if (ex.is_personal || (storeId && ex.store_id !== storeId)) { return; }
            entries.push({ date: ex.date, no: 'EXP-' + ex.id, desc: ex.category, note: ex.notes || '', masuk: 0, keluar: Number(ex.total), is_cash: true, expense_type: ex.expense_type, source: 'expense' });
        });

        entries.sort(function (a, b) { return a.date.localeCompare(b.date); });
        var priorIn = 0;
        var priorOut = 0;
        var rows = [];
        var totalMasuk = 0;
        var totalKeluar = 0;
        var cashIn = 0;
        var nonCashIn = 0;

        entries.forEach(function (en) {
            if (en.date < startDate) {
                priorIn += en.masuk;
                priorOut += en.keluar;
            } else if (en.date <= endDate) {
                totalMasuk += en.masuk;
                totalKeluar += en.keluar;
                if (en.source === 'invoice_payment' || en.source === 'manual_piutang_payment') {
                    if (en.is_cash) { cashIn += en.masuk; } else { nonCashIn += en.masuk; }
                }
                rows.push(en);
            }
        });

        var starting = priorIn - priorOut;
        var running = starting;
        rows.forEach(function (r) {
            running += r.masuk - r.keluar;
            r.saldo = running;
        });

        return { priorIn: priorIn, priorOut: priorOut, starting: starting, totalMasuk: totalMasuk, totalKeluar: totalKeluar, ending: starting + totalMasuk - totalKeluar, cashIn: cashIn, nonCashIn: nonCashIn, rows: rows };
    }

    function renderNeraca(ctx) {
        var state = ctx.state;
        var ui = ensureUi(ctx.ui);
        var user = ctx.user;
        var canAll = D.canViewAllStores(user.role);
        var storeId = canAll ? (ui.nerStore ? Number(ui.nerStore) : null) : user.store_id;
        var n = computeNeraca(state, ui.nerStart, ui.nerEnd, storeId);
        var sel = ui.nerFilter || 'all';

        var visibleRows = n.rows.filter(function (r) {
            if (sel === 'masuk') { return r.masuk > 0; }
            if (sel === 'keluar') { return r.keluar > 0; }
            if (sel === 'cash') { return r.masuk > 0 && r.is_cash && (r.source === 'invoice_payment' || r.source === 'manual_piutang_payment'); }
            if (sel === 'non_cash') { return r.masuk > 0 && !r.is_cash && r.source === 'invoice_payment'; }
            return true;
        });

        var startPanel = sel === 'starting'
            ? '<div class="drilldown-panel"><div class="drilldown-head"><div><h3>Rincian Sisa Saldo Bulan Lalu</h3><p>Akumulasi mutasi sebelum ' + D.formatDateId(ui.nerStart) + '</p></div><button type="button" class="btn btn-ghost-light btn-sm" data-fa-action="ner-filter" data-val="all">Tutup Rincian</button></div><div class="card-pad stack" style="gap:0.6rem;"><div class="flex-between info-row"><span>Total Uang Masuk Sebelum Periode Ini</span><strong class="text-emerald tabular">' + D.formatRupiah(n.priorIn) + '</strong></div><div class="flex-between info-row" style="background:var(--rose-50);"><span>Total Pengeluaran Sebelum Periode Ini</span><strong class="text-rose tabular">- ' + D.formatRupiah(n.priorOut) + '</strong></div><div class="flex-between revision-box"><strong>Sisa Saldo Awal Periode</strong><strong class="text-emerald tabular">' + D.formatRupiah(n.starting) + '</strong></div></div></div>'
            : '';

        var ledgerBody = visibleRows.map(function (r) {
            var badge = r.is_internal
                ? '<span class="badge badge-amber">Mutasi Internal (' + D.formatRupiah(r.internal_amount) + ')</span>'
                : (r.masuk > 0
                    ? '<span class="badge badge-emerald">Masuk</span> <span class="badge ' + (r.is_cash ? 'badge-solid-emerald' : 'badge-teal') + '">' + esc(r.method || 'Cash') + '</span>'
                    : '<span class="badge badge-rose">Keluar</span>' + (r.expense_type && r.expense_type !== 'store' ? ' <span class="badge badge-amber">' + esc(D.EXPENSE_TYPES[r.expense_type] || r.expense_type) + '</span>' : ''));
            return (
                '<tr>' +
                '  <td><span class="cell-main tabular">' + D.formatDateId(r.date) + '</span><span class="cell-sub">' + esc(r.no) + '</span></td>' +
                '  <td><div class="flex-row"><strong>' + esc(r.desc) + '</strong>' + badge + '</div>' + (r.note ? '<span class="cell-sub">' + esc(r.note) + '</span>' : '') + '</td>' +
                '  <td class="right tabular ' + (r.masuk > 0 ? 'text-emerald fw-bold' : 'text-muted') + '">' + (r.masuk > 0 ? '+ ' + D.formatRupiah(r.masuk) : '-') + '</td>' +
                '  <td class="right tabular ' + (r.keluar > 0 ? 'text-rose fw-bold' : 'text-muted') + '">' + (r.keluar > 0 ? '- ' + D.formatRupiah(r.keluar) : '-') + '</td>' +
                '  <td class="right fw-bold tabular">' + D.formatRupiah(r.saldo) + '</td>' +
                '</tr>'
            );
        }).join('');

        return (
            '<div class="stack-lg">' +
            '  <div class="page-header">' +
            '    <div>' +
            '      <div class="breadcrumbs"><a href="#/beranda">Beranda</a><span>/</span><span>Keuangan</span><span>/</span><span>Laporan Kas Bulanan</span></div>' +
            '      <h1 class="page-title">Laporan Kas Bulanan (Neraca)</h1>' +
            '      <p class="page-subtitle">Otomatis meneruskan saldo akhir bulan sebelumnya &amp; mengecualikan invoice batal serta pengeluaran pribadi non-kas.</p>' +
            '    </div>' +
            '    <button type="button" class="btn btn-primary" data-fa-action="export-neraca">' + I.svg('download', 'icon') + '<span>Export CSV Neraca</span></button>' +
            '  </div>' +
            '  <div class="card">' +
            '    <div class="filters-bar">' +
            '      <div class="filter-field"><label>' + I.svg('calendar', 'icon') + 'Dari Tanggal</label><input type="date" class="input" data-fa-change="nerStart" value="' + esc(ui.nerStart) + '" /></div>' +
            '      <div class="filter-field"><label>' + I.svg('calendar', 'icon') + 'Sampai Tanggal</label><input type="date" class="input" data-fa-change="nerEnd" value="' + esc(ui.nerEnd) + '" /></div>' +
            (canAll ? '<div class="filter-field"><label>' + I.svg('store', 'icon') + 'Cabang</label><select class="select" data-fa-change="nerStore"><option value="">Semua Cabang</option>' + state.stores.map(function (s) { return '<option value="' + s.id + '"' + (String(ui.nerStore) === String(s.id) ? ' selected' : '') + '>' + esc(s.name) + '</option>'; }).join('') + '</select></div>' : '') +
            '    </div>' +
            '    <div class="toolbar" style="justify-content:space-between;">' +
            '      <div class="flex-row">' +
            '        <button type="button" class="btn btn-secondary btn-sm" data-fa-action="ner-month" data-delta="-1">' + I.svg('chevLeft', 'icon icon-sm') + '<span>Bulan Sebelumnya</span></button>' +
            '        <span class="badge badge-gold" style="padding:0.42rem 0.85rem;font-size:0.82rem;">' + esc(monthLabel(ui.nerStart)) + '</span>' +
            '        <button type="button" class="btn btn-secondary btn-sm" data-fa-action="ner-month" data-delta="1"><span>Bulan Berikutnya</span>' + I.svg('chevRight', 'icon icon-sm') + '</button>' +
            '      </div>' +
            '      <button type="button" class="btn btn-soft-amber btn-sm" data-fa-action="ner-month" data-delta="0">' + I.svg('refresh', 'icon icon-sm') + '<span>Bulan Ini</span></button>' +
            '    </div>' +
            '  </div>' +
            '  <div class="kpi-grid-4">' +
            '    <button type="button" class="kpi-card' + (sel === 'starting' ? ' active' : '') + '" data-fa-action="ner-filter" data-val="starting"><div class="kpi-top"><span class="kpi-label">Sisa Saldo Bulan Lalu</span><span class="kpi-icon-box amber">' + I.svg('ledger', 'icon') + '</span></div><div class="kpi-value">' + D.formatRupiah(n.starting) + '</div><div class="kpi-hint">Klik untuk rincian</div></button>' +
            '    <button type="button" class="kpi-card' + (sel === 'masuk' ? ' active' : '') + '" data-fa-action="ner-filter" data-val="masuk"><div class="kpi-top"><span class="kpi-label">Total Uang Masuk</span><span class="kpi-icon-box">' + I.svg('arrowDown', 'icon') + '</span></div><div class="kpi-value text-emerald">' + D.formatRupiah(n.totalMasuk) + '</div><div class="kpi-hint">Klik untuk saring masuk</div></button>' +
            '    <button type="button" class="kpi-card kpi-rose' + (sel === 'keluar' ? ' active' : '') + '" data-fa-action="ner-filter" data-val="keluar"><div class="kpi-top"><span class="kpi-label">Total Pengeluaran</span><span class="kpi-icon-box rose">' + I.svg('arrowUp', 'icon') + '</span></div><div class="kpi-value text-rose">' + D.formatRupiah(n.totalKeluar) + '</div><div class="kpi-hint">Klik untuk saring keluar</div></button>' +
            '    <button type="button" class="kpi-card kpi-hero' + (sel === 'all' ? ' active' : '') + '" data-fa-action="ner-filter" data-val="all"><div class="kpi-top"><span class="kpi-label">Saldo Akhir Periode</span><span class="kpi-icon-box">' + I.svg('cash', 'icon') + '</span></div><div class="kpi-value">' + D.formatRupiah(n.ending) + '</div><div class="kpi-hint">Tampilkan semua mutasi</div></button>' +
            '  </div>' +
            startPanel +
            '  <div class="card">' +
            '    <div class="card-header">' +
            '      <h3>' + I.svg('ledger', 'icon') + '<span>Buku Kas Mutasi Harian</span></h3>' +
            '      <div class="flex-row">' +
            '        <button type="button" class="btn btn-sm ' + (sel === 'cash' ? 'btn-primary' : 'btn-secondary') + '" data-fa-action="ner-filter" data-val="cash">Penjualan Cash: ' + D.formatRupiah(n.cashIn) + '</button>' +
            '        <button type="button" class="btn btn-sm ' + (sel === 'non_cash' ? 'btn-primary' : 'btn-secondary') + '" data-fa-action="ner-filter" data-val="non_cash">Non-Tunai: ' + D.formatRupiah(n.nonCashIn) + '</button>' +
            (sel !== 'all' ? '<button type="button" class="btn btn-soft-amber btn-sm" data-fa-action="ner-filter" data-val="all">Tampilkan Semua</button>' : '') +
            '      </div>' +
            '    </div>' +
            '    <div class="table-wrap"><table class="data-table"><thead><tr><th>Tanggal &amp; Bukti</th><th>Keterangan</th><th class="right">Masuk</th><th class="right">Keluar</th><th class="right">Saldo</th></tr></thead><tbody>' +
            '      <tr class="ledger-row-in"><td>-</td><td><strong>SISA SALDO BULAN LALU</strong><span class="cell-sub">Diteruskan otomatis dari periode sebelumnya</span></td><td class="right">-</td><td class="right">-</td><td class="right fw-bold tabular">' + D.formatRupiah(n.starting) + '</td></tr>' +
            (ledgerBody || '<tr><td colspan="5" class="empty-state">Tidak ada mutasi pada pilihan filter ini.</td></tr>') +
            '    </tbody><tfoot><tr><td>-</td><td><strong class="text-emerald">SALDO AKHIR PERIODE</strong></td><td class="right text-emerald tabular">' + D.formatRupiah(n.totalMasuk) + '</td><td class="right text-rose tabular">' + D.formatRupiah(n.totalKeluar) + '</td><td class="right text-emerald tabular">' + D.formatRupiah(n.ending) + '</td></tr></tfoot></table></div>' +
            '  </div>' +
            '</div>'
        );
    }

    /* ==================== ADMINISTRASI (SUPER ADMIN) ==================== */
    function renderUsers(ctx) {
        var state = ctx.state;
        var rows = state.users.map(function (u) {
            return (
                '<tr>' +
                '  <td><span class="cell-main">' + esc(u.name) + '</span><span class="cell-sub">@' + esc(u.username) + ' · ' + esc(u.email) + '</span></td>' +
                '  <td><span class="badge badge-gold">' + esc(D.ROLE_LABELS[u.role] || u.role) + '</span></td>' +
                '  <td>' + esc(D.getStoreName(state, u.store_id)) + '</td>' +
                '  <td class="right"><span class="badge ' + (u.is_active ? 'badge-emerald' : 'badge-rose') + '" style="margin-right:0.4rem;">' + (u.is_active ? 'Aktif' : 'Nonaktif') + '</span>' +
                (u.id !== ctx.user.id ? '<button type="button" class="btn btn-secondary btn-sm" data-fa-action="user-toggle" data-id="' + u.id + '">' + (u.is_active ? 'Nonaktifkan' : 'Aktifkan') + '</button>' : '') + '</td>' +
                '</tr>'
            );
        }).join('');
        return (
            '<div class="stack">' +
            '  <div class="page-header"><div><div class="breadcrumbs"><a href="#/beranda">Beranda</a><span>/</span><span>Administrasi</span><span>/</span><span>Pengguna (HR)</span></div><h1 class="page-title">Pengguna (HR)</h1><p class="page-subtitle">Tidak ada batasan minimal 8 karakter kata sandi (contoh demo: <strong>1234</strong>).</p></div><button type="button" class="btn btn-primary" data-fa-action="user-create-modal">' + I.svg('plus', 'icon') + '<span>Tambah Pengguna</span></button></div>' +
            '  <div class="card"><div class="table-wrap"><table class="data-table"><thead><tr><th>Nama &amp; Username</th><th>Peran</th><th>Cabang</th><th class="right">Status</th></tr></thead><tbody>' + rows + '</tbody></table></div></div>' +
            '</div>'
        );
    }

    function renderStores(ctx) {
        var state = ctx.state;
        var cards = state.stores.map(function (s) {
            return (
                '<div class="card card-pad stack" style="gap:0.6rem;">' +
                '  <div class="flex-between"><div class="flex-row"><span class="badge badge-solid-emerald">' + esc(s.code) + '</span>' + (s.is_main ? '<span class="badge badge-gold">Pusat</span>' : '') + '</div><button type="button" class="btn btn-secondary btn-sm" data-fa-action="store-edit-modal" data-id="' + s.id + '">' + I.svg('edit', 'icon icon-sm') + '<span>Edit</span></button></div>' +
                '  <h3 class="font-display" style="margin:0;font-size:1.2rem;">' + esc(s.name) + '</h3>' +
                '  <div class="cell-sub" style="font-size:0.84rem;">' + esc(s.address) + '</div>' +
                '  <div class="cell-sub">Telp: ' + esc(s.phone_number) + ' · Fax: ' + esc(s.fax) + '</div>' +
                '  <div class="cell-sub">' + esc(s.email) + ' · ' + esc(s.website) + '</div>' +
                '</div>'
            );
        }).join('');
        return (
            '<div class="stack">' +
            '  <div class="page-header"><div><div class="breadcrumbs"><a href="#/beranda">Beranda</a><span>/</span><span>Administrasi</span><span>/</span><span>Cabang</span></div><h1 class="page-title">Daftar Cabang</h1><p class="page-subtitle">Informasi kop surat cetak invoice dan kode dokumen per cabang.</p></div></div>' +
            '  <div class="three-col">' + cards + '</div>' +
            '</div>'
        );
    }

    function renderAnnouncements(ctx) {
        var state = ctx.state;
        var rows = state.announcements.map(function (a) {
            return (
                '<tr>' +
                '  <td><span class="cell-main">' + esc(a.title) + '</span><span class="cell-sub">' + esc(a.content) + '</span></td>' +
                '  <td class="tabular">' + D.formatDateId(a.updated_at) + '</td>' +
                '  <td class="right"><span class="badge ' + (a.is_active ? 'badge-emerald' : 'badge-stone') + '" style="margin-right:0.4rem;">' + (a.is_active ? 'Aktif di Beranda' : 'Arsip') + '</span><button type="button" class="btn btn-secondary btn-sm" data-fa-action="ann-toggle" data-id="' + a.id + '">' + (a.is_active ? 'Nonaktifkan' : 'Aktifkan') + '</button></td>' +
                '</tr>'
            );
        }).join('');
        return (
            '<div class="stack">' +
            '  <div class="page-header"><div><div class="breadcrumbs"><a href="#/beranda">Beranda</a><span>/</span><span>Administrasi</span><span>/</span><span>Pengumuman</span></div><h1 class="page-title">Pengumuman</h1><p class="page-subtitle">Perubahan status aktif langsung muncul di banner Beranda.</p></div><button type="button" class="btn btn-primary" data-fa-action="ann-create-modal">' + I.svg('plus', 'icon') + '<span>Buat Pengumuman</span></button></div>' +
            '  <div class="card"><div class="table-wrap"><table class="data-table"><thead><tr><th>Judul &amp; Isi</th><th>Tanggal</th><th class="right">Status</th></tr></thead><tbody>' + rows + '</tbody></table></div></div>' +
            '</div>'
        );
    }

    function renderActivityLogs(ctx) {
        var state = ctx.state;
        var ui = ensureUi(ctx.ui);
        var search = (ui.logSearch || '').toLowerCase();
        var modules = [];
        state.activityLogs.forEach(function (l) { if (modules.indexOf(l.module) === -1) { modules.push(l.module); } });

        var filtered = state.activityLogs.filter(function (l) {
            if (ui.logEvent && l.event !== ui.logEvent) { return false; }
            if (ui.logModule && l.module !== ui.logModule) { return false; }
            if (search && (l.causer_name + ' ' + l.module + ' ' + l.description).toLowerCase().indexOf(search) === -1) { return false; }
            return true;
        });

        var rows = filtered.map(function (log) {
            var badgeCls = log.event === 'created' ? 'badge-emerald' : (log.event === 'updated' ? 'badge-amber' : 'badge-rose');
            var badgeLbl = log.event === 'created' ? 'Dibuat' : (log.event === 'updated' ? 'Diubah' : 'Dihapus');
            return '<tr class="clickable" data-action="open-log" data-log-id="' + log.id + '"><td><span class="cell-main">' + esc(log.causer_name) + '</span><span class="cell-sub tabular">' + esc(log.created_at) + '</span></td><td><span class="badge ' + badgeCls + '">' + badgeLbl + '</span></td><td><span class="cell-main">' + esc(log.module) + '</span><span class="cell-sub">ID #' + log.subject_id + '</span></td><td>' + esc(log.description) + '</td></tr>';
        }).join('');

        return (
            '<div class="stack">' +
            '  <div class="page-header"><div><div class="breadcrumbs"><a href="#/beranda">Beranda</a><span>/</span><span>Administrasi</span><span>/</span><span>Log Aktivitas</span></div><h1 class="page-title">Log Aktivitas Audit</h1><p class="page-subtitle">Klik baris log untuk membandingkan nilai Sebelum &rarr; Sesudah.</p></div></div>' +
            '  <div class="card">' +
            '    <div class="toolbar">' +
            '      <div class="search-wrap">' + I.svg('search', 'icon') + '<input type="text" class="search-input" data-fa-input="logSearch" placeholder="Cari pengguna, modul, atau keterangan..." value="' + esc(ui.logSearch) + '" /></div>' +
            '      <select class="select" style="width:auto;min-width:160px;" data-fa-change="logEvent"><option value="">Semua Aksi</option><option value="created"' + (ui.logEvent === 'created' ? ' selected' : '') + '>Dibuat</option><option value="updated"' + (ui.logEvent === 'updated' ? ' selected' : '') + '>Diubah</option><option value="deleted"' + (ui.logEvent === 'deleted' ? ' selected' : '') + '>Dihapus</option></select>' +
            '      <select class="select" style="width:auto;min-width:190px;" data-fa-change="logModule"><option value="">Semua Modul</option>' + modules.map(function (m) { return '<option value="' + esc(m) + '"' + (ui.logModule === m ? ' selected' : '') + '>' + esc(m) + '</option>'; }).join('') + '</select>' +
            '    </div>' +
            '    <div class="table-wrap"><table class="data-table"><thead><tr><th>Waktu &amp; Pengguna</th><th>Aksi</th><th>Modul</th><th>Keterangan</th></tr></thead><tbody>' + (rows || '<tr><td colspan="4" class="empty-state">Tidak ada log sesuai filter.</td></tr>') + '</tbody></table></div>' +
            '  </div>' +
            '</div>'
        );
    }

    function renderRoute(route, ctx) {
        if (route === 'invoice-payments') { return renderPayments(ctx); }
        if (route === 'cash-transfers') { return renderCashTransfers(ctx); }
        if (route === 'expenses') { return renderExpenses(ctx); }
        if (route === 'piutang-page') { return renderPiutang(ctx); }
        if (route === 'pending-payments') { return renderUtang(ctx); }
        if (route === 'laporan-kas-bulanan') { return renderNeraca(ctx); }
        if (route === 'users') { return renderUsers(ctx); }
        if (route === 'stores') { return renderStores(ctx); }
        if (route === 'announcements') { return renderAnnouncements(ctx); }
        if (route === 'activity-logs') { return renderActivityLogs(ctx); }
        return null;
    }

    function bindEvents() {
        document.addEventListener('click', function (e) {
            var el = e.target.closest('[data-fa-action]');
            if (!el) { return; }
            var act = el.getAttribute('data-fa-action');
            var state = app().getState();
            var ui = ensureUi(app().getUi());
            var user = app().currentUser();

            if (act === 'open-inv') {
                app().navigate('invoices/' + el.getAttribute('data-id'));
            } else if (act === 'pay-metric') {
                var m = el.getAttribute('data-metric') || '';
                ui.payMetric = ui.payMetric === m ? '' : m;
                app().render();
            } else if (act === 'pay-detail') {
                var inv = state.invoices.find(function (x) { return x.id === Number(el.getAttribute('data-inv')); });
                var pay = inv && inv.payments.find(function (p) { return p.id === Number(el.getAttribute('data-pay')); });
                if (inv && pay) {
                    app().openModal({
                        title: 'Detail Pembayaran ' + inv.invoice_number,
                        subtitle: inv.customer_name + ' · ' + D.formatDateId(pay.date),
                        body: '<div class="info-list"><div class="info-row"><div class="info-label">Metode &amp; Nominal</div><div class="info-val text-emerald tabular">' + esc(pay.method) + ' — ' + D.formatRupiah(pay.amount) + '</div></div><div class="info-row"><div class="info-label">Cabang</div><div class="info-val">' + esc(D.getStoreName(state, inv.store_id)) + '</div></div><div class="info-row"><div class="info-label">Status Setor Bank</div><div class="info-val">' + (pay.is_stored ? '<span class="badge badge-emerald">Sudah Disetor</span>' : '<span class="badge badge-amber">Belum Disetor</span>') + '</div></div><div class="info-row"><div class="info-label">Referensi / Catatan</div><div class="info-val">' + esc(pay.reference_number || '-') + ' · ' + esc(pay.notes || '-') + '</div></div></div>',
                        footer: '<button type="button" class="btn btn-secondary" data-action="close-modal">Tutup</button><button type="button" class="btn ' + (pay.is_stored ? 'btn-soft-amber' : 'btn-primary') + '" data-fa-action="pay-toggle-stored" data-inv="' + inv.id + '" data-pay="' + pay.id + '">' + (pay.is_stored ? 'Batalkan Setor' : 'Tandai Sudah Disetor') + '</button>'
                    });
                }
            } else if (act === 'pay-toggle-stored') {
                var invT = state.invoices.find(function (x) { return x.id === Number(el.getAttribute('data-inv')); });
                var payT = invT && invT.payments.find(function (p) { return p.id === Number(el.getAttribute('data-pay')); });
                if (payT) {
                    var oldSt = payT.is_stored ? 'Sudah Disetor' : 'Belum Disetor';
                    payT.is_stored = !payT.is_stored;
                    pushLog(state, user, 'updated', 'Pembayaran Invoice', payT.id, 'Ubah status setor ' + invT.invoice_number, { old: { is_stored: oldSt }, attributes: { is_stored: payT.is_stored ? 'Sudah Disetor' : 'Belum Disetor' } });
                    app().closeModal();
                    app().toast(payT.is_stored ? 'Pembayaran ditandai Sudah Disetor.' : 'Status setor dikembalikan ke Belum Disetor.');
                    app().render();
                }
            } else if (act === 'ct-detail') {
                var ct = state.cashTransfers.find(function (x) { return x.id === Number(el.getAttribute('data-id')); });
                if (ct) {
                    var ft = '<button type="button" class="btn btn-secondary" data-action="close-modal">Tutup</button>';
                    if (ct.status === 'pending') {
                        ft += '<button type="button" class="btn btn-danger" data-fa-action="ct-cancel" data-id="' + ct.id + '">Batalkan</button><button type="button" class="btn btn-primary" data-fa-action="ct-confirm" data-id="' + ct.id + '">Konfirmasi Terima</button>';
                    }
                    app().openModal({
                        title: 'Detail Kirim Cash ' + ct.number,
                        subtitle: D.formatDateId(ct.date) + ' · Status: ' + ct.status,
                        body: '<div class="info-list"><div class="info-row"><div class="info-label">Asal &rarr; Tujuan</div><div class="info-val">' + esc(D.getStoreName(state, ct.from_store_id)) + ' &rarr; ' + esc(D.getStoreName(state, ct.to_store_id)) + '</div></div><div class="info-row"><div class="info-label">Nominal</div><div class="info-val text-emerald tabular">' + D.formatRupiah(ct.amount) + '</div></div><div class="info-row"><div class="info-label">Catatan</div><div class="info-val">' + esc(ct.notes || '-') + '</div></div></div>',
                        footer: ft
                    });
                }
            } else if (act === 'ct-confirm') {
                var ctc = state.cashTransfers.find(function (x) { return x.id === Number(el.getAttribute('data-id')); });
                if (ctc && ctc.status === 'pending') {
                    ctc.status = 'confirmed';
                    pushLog(state, user, 'updated', 'Kirim Cash Cabang', ctc.id, 'Konfirmasi terima cash ' + ctc.number, { old: { status: 'Menunggu Konfirmasi' }, attributes: { status: 'Diterima' } });
                    app().closeModal();
                    app().toast('Kiriman cash diterima & masuk ke Uang Masuk / Buku Kas.');
                    app().render();
                }
            } else if (act === 'ct-cancel') {
                var ctx2 = state.cashTransfers.find(function (x) { return x.id === Number(el.getAttribute('data-id')); });
                if (ctx2 && ctx2.status === 'pending') {
                    ctx2.status = 'cancelled';
                    app().closeModal();
                    app().toast('Kiriman cash dibatalkan.', 'warn');
                    app().render();
                }
            } else if (act === 'ct-create-modal') {
                var sOpts = state.stores.map(function (s) { return '<option value="' + s.id + '">' + esc(s.name) + '</option>'; }).join('');
                app().openModal({
                    title: 'Kirim Cash Antar Cabang',
                    body: '<form id="fa-ct-form" class="form-stack" data-fa-form="ct-create"><div class="field"><label>Dari Cabang</label><select name="from_store_id" class="select">' + sOpts.replace('value="2"', 'value="2" selected') + '</select></div><div class="field"><label>Ke Cabang Tujuan</label><select name="to_store_id" class="select">' + sOpts + '</select></div><div class="field"><label>Nominal Cash</label><div class="input-prefix-wrap"><span class="input-prefix">Rp</span><input type="text" inputmode="numeric" name="amount" class="input tabular" data-rupiah value="1.500.000" required /></div></div><div class="field"><label>Catatan</label><input type="text" name="notes" class="input" placeholder="Setoran tunai mingguan" /></div></form>',
                    footer: '<button type="button" class="btn btn-secondary" data-action="close-modal">Batal</button><button type="submit" form="fa-ct-form" class="btn btn-primary">Kirim Cash</button>'
                });
            } else if (act === 'exp-create-modal') {
                var esOpts = state.stores.map(function (s) { return '<option value="' + s.id + '"' + (s.id === user.store_id ? ' selected' : '') + '>' + esc(s.name) + '</option>'; }).join('');
                var etOpts = Object.keys(D.EXPENSE_TYPES).map(function (k) { return '<option value="' + k + '">' + esc(D.EXPENSE_TYPES[k]) + '</option>'; }).join('');
                app().openModal({
                    title: 'Catat Uang Keluar (Pengeluaran)',
                    body: '<form id="fa-exp-form" class="form-stack" data-fa-form="exp-create"><div class="field"><label>Cabang</label><select name="store_id" class="select">' + esOpts + '</select></div><div class="field"><label>Tanggal</label><input type="date" name="date" class="input" value="' + D.todayIso() + '" required /></div><div class="field"><label>Jenis Pengeluaran</label><select name="expense_type" class="select">' + etOpts + '</select></div><div class="field"><label>Kategori</label><input type="text" name="category" class="input" placeholder="Contoh: Listrik / Transportasi" required /></div><div class="field"><label>Nominal</label><div class="input-prefix-wrap"><span class="input-prefix">Rp</span><input type="text" inputmode="numeric" name="total" class="input tabular" data-rupiah placeholder="500.000" required /></div></div><div class="field"><label>Catatan</label><textarea name="notes" rows="2" class="textarea" placeholder="Detail pengeluaran"></textarea></div></form>',
                    footer: '<button type="button" class="btn btn-secondary" data-action="close-modal">Batal</button><button type="submit" form="fa-exp-form" class="btn btn-primary">Simpan Pengeluaran</button>'
                });
            } else if (act === 'export-expenses') {
                D.downloadCsv('uang-keluar.csv', ['Tanggal', 'Cabang', 'Kategori', 'Jenis', 'Non-Kas', 'Nominal', 'Catatan'], state.expenses.map(function (x) { return [x.date, D.getStoreName(state, x.store_id), x.category, D.EXPENSE_TYPES[x.expense_type] || x.expense_type, x.is_personal ? 'Ya' : 'Tidak', x.total, x.notes]; }));
                app().toast('Data Uang Keluar diekspor ke CSV.');
            } else if (act === 'piu-summary') {
                ui.piuSummary = el.getAttribute('data-val');
                app().render();
            } else if (act === 'piu-create-modal') {
                var psOpts = state.stores.map(function (s) { return '<option value="' + s.id + '">' + esc(s.name) + '</option>'; }).join('');
                app().openModal({
                    title: 'Tambah Piutang Manual',
                    body: '<form id="fa-piu-form" class="form-stack" data-fa-form="piu-create"><div class="field"><label>Cabang</label><select name="store_id" class="select">' + psOpts + '</select></div><div class="field"><label>Deskripsi / Pihak</label><input type="text" name="description" class="input" placeholder="Contoh: Customer B" required /></div><div class="field"><label>Nominal</label><div class="input-prefix-wrap"><span class="input-prefix">Rp</span><input type="text" inputmode="numeric" name="amount" class="input tabular" data-rupiah required /></div></div><div class="field"><label>Catatan</label><input type="text" name="notes" class="input" /></div></form>',
                    footer: '<button type="button" class="btn btn-secondary" data-action="close-modal">Batal</button><button type="submit" form="fa-piu-form" class="btn btn-primary">Simpan Piutang</button>'
                });
            } else if (act === 'piu-pay-modal') {
                var mp = state.manualPiutang.find(function (x) { return x.id === Number(el.getAttribute('data-id')); });
                if (mp) {
                    var sisa = Math.max(0, Number(mp.amount) - Number(mp.paid_amount));
                    app().openModal({
                        title: 'Bayar / Lunasi Piutang Manual',
                        subtitle: mp.description + ' · Sisa: ' + D.formatRupiah(sisa),
                        body: '<form id="fa-piu-pay-form" class="form-stack" data-fa-form="piu-pay" data-id="' + mp.id + '"><div class="field"><label>Metode</label><select name="method" class="select"><option value="Cash">Cash (Masuk Saldo Buku Kas)</option><option value="Transfer">Transfer Bank</option></select></div><div class="field"><label>Nominal</label><div class="input-prefix-wrap"><span class="input-prefix">Rp</span><input type="text" inputmode="numeric" name="amount" class="input tabular" data-rupiah value="' + D.formatRupiah(sisa, false) + '" required /></div></div><div class="field"><label>Catatan</label><input type="text" name="notes" class="input" placeholder="Pelunasan piutang" /></div></form>',
                        footer: '<button type="button" class="btn btn-secondary" data-action="close-modal">Batal</button><button type="submit" form="fa-piu-pay-form" class="btn btn-primary">Simpan Pembayaran</button>'
                    });
                }
            } else if (act === 'export-piutang') {
                D.downloadCsv('daftar-piutang.csv', ['Sumber', 'Tanggal', 'Deskripsi', 'Total', 'Dibayar', 'Sisa'], state.manualPiutang.map(function (p) { return ['Manual', p.date, p.description, p.amount, p.paid_amount, Math.max(0, p.amount - p.paid_amount)]; }));
                app().toast('Data Piutang diekspor ke CSV.');
            } else if (act === 'utg-create-modal') {
                var usOpts = state.stores.map(function (s) { return '<option value="' + s.id + '">' + esc(s.name) + '</option>'; }).join('');
                app().openModal({
                    title: 'Tambah Utang Supplier',
                    body: '<form id="fa-utg-form" class="form-stack" data-fa-form="utg-create"><div class="field"><label>Cabang</label><select name="store_id" class="select">' + usOpts + '</select></div><div class="field"><label>Supplier / Pihak</label><input type="text" name="description" class="input" placeholder="Supplier Karpet" required /></div><div class="field"><label>Nominal</label><div class="input-prefix-wrap"><span class="input-prefix">Rp</span><input type="text" inputmode="numeric" name="amount" class="input tabular" data-rupiah required /></div></div><div class="field"><label>Catatan</label><input type="text" name="notes" class="input" /></div></form>',
                    footer: '<button type="button" class="btn btn-secondary" data-action="close-modal">Batal</button><button type="submit" form="fa-utg-form" class="btn btn-primary">Simpan Utang</button>'
                });
            } else if (act === 'utg-pay-modal') {
                var ut = state.utang.find(function (x) { return x.id === Number(el.getAttribute('data-id')); });
                if (ut) {
                    var sisaU = Math.max(0, Number(ut.amount) - Number(ut.paid_amount));
                    app().openModal({
                        title: 'Bayar / Lunasi Utang',
                        subtitle: ut.description + ' · Sisa: ' + D.formatRupiah(sisaU),
                        body: '<form id="fa-utg-pay-form" class="form-stack" data-fa-form="utg-pay" data-id="' + ut.id + '"><div class="field"><label>Nominal Pembayaran</label><div class="input-prefix-wrap"><span class="input-prefix">Rp</span><input type="text" inputmode="numeric" name="amount" class="input tabular" data-rupiah value="' + D.formatRupiah(sisaU, false) + '" required /></div></div><div class="field"><label>Catatan</label><input type="text" name="notes" class="input" value="Pelunasan utang supplier" /></div></form>',
                        footer: '<button type="button" class="btn btn-secondary" data-action="close-modal">Batal</button><button type="submit" form="fa-utg-pay-form" class="btn btn-primary">Bayar &amp; Catat Uang Keluar</button>'
                    });
                }
            } else if (act === 'ner-filter') {
                ui.nerFilter = el.getAttribute('data-val');
                app().render();
            } else if (act === 'ner-month') {
                var delta = Number(el.getAttribute('data-delta'));
                var b = delta === 0 ? monthBounds(0) : shiftMonth(ui.nerStart, delta);
                ui.nerStart = b.start;
                ui.nerEnd = b.end;
                app().render();
            } else if (act === 'export-neraca') {
                var nd = computeNeraca(state, ui.nerStart, ui.nerEnd, ui.nerStore ? Number(ui.nerStore) : null);
                D.downloadCsv('laporan-kas-bulanan.csv', ['Tanggal', 'No Bukti', 'Keterangan', 'Masuk', 'Keluar', 'Saldo'], nd.rows.map(function (r) { return [r.date, r.no, r.desc, r.masuk, r.keluar, r.saldo]; }));
                app().toast('Laporan Kas Bulanan diekspor ke CSV.');
            } else if (act === 'user-toggle') {
                var usr = state.users.find(function (u) { return u.id === Number(el.getAttribute('data-id')); });
                if (usr) {
                    usr.is_active = !usr.is_active;
                    pushLog(state, user, 'updated', 'Pengguna', usr.id, (usr.is_active ? 'Mengaktifkan' : 'Menonaktifkan') + ' akun ' + usr.username, { old: { is_active: usr.is_active ? 'Tidak' : 'Ya' }, attributes: { is_active: usr.is_active ? 'Ya' : 'Tidak' } });
                    app().toast('Status akun ' + usr.username + ' diperbarui.');
                    app().render();
                }
            } else if (act === 'user-create-modal') {
                var rOpts = Object.keys(D.ROLE_LABELS).map(function (k) { return '<option value="' + k + '">' + esc(D.ROLE_LABELS[k]) + '</option>'; }).join('');
                var us2 = state.stores.map(function (s) { return '<option value="' + s.id + '">' + esc(s.name) + '</option>'; }).join('');
                app().openModal({
                    title: 'Tambah Pengguna Baru',
                    subtitle: 'Tanpa aturan minimal 8 karakter kata sandi',
                    body: '<form id="fa-user-form" class="form-stack" data-fa-form="user-create"><div class="field"><label>Nama Lengkap</label><input type="text" name="name" class="input" required /></div><div class="field"><label>Username</label><input type="text" name="username" class="input" required /></div><div class="field"><label>Kata Sandi</label><input type="text" name="password" class="input" value="1234" required /></div><div class="field"><label>Peran</label><select name="role" class="select">' + rOpts + '</select></div><div class="field"><label>Cabang</label><select name="store_id" class="select">' + us2 + '</select></div></form>',
                    footer: '<button type="button" class="btn btn-secondary" data-action="close-modal">Batal</button><button type="submit" form="fa-user-form" class="btn btn-primary">Simpan Pengguna</button>'
                });
            } else if (act === 'store-edit-modal') {
                var st = state.stores.find(function (s) { return s.id === Number(el.getAttribute('data-id')); });
                if (st) {
                    app().openModal({
                        title: 'Edit Cabang ' + st.code,
                        body: '<form id="fa-store-form" class="form-stack" data-fa-form="store-edit" data-id="' + st.id + '"><div class="field"><label>Nama Cabang</label><input type="text" name="name" class="input" value="' + esc(st.name) + '" required /></div><div class="field"><label>Telepon</label><input type="text" name="phone_number" class="input" value="' + esc(st.phone_number) + '" /></div><div class="field"><label>Alamat Kop Surat</label><textarea name="address" rows="2" class="textarea">' + esc(st.address) + '</textarea></div></form>',
                        footer: '<button type="button" class="btn btn-secondary" data-action="close-modal">Batal</button><button type="submit" form="fa-store-form" class="btn btn-primary">Simpan Perubahan</button>'
                    });
                }
            } else if (act === 'ann-toggle') {
                var an = state.announcements.find(function (a) { return a.id === Number(el.getAttribute('data-id')); });
                if (an) {
                    an.is_active = !an.is_active;
                    app().toast('Pengumuman ' + (an.is_active ? 'diaktifkan di Beranda.' : 'diarsipkan.'));
                    app().render();
                }
            } else if (act === 'ann-create-modal') {
                app().openModal({
                    title: 'Buat Pengumuman Baru',
                    body: '<form id="fa-ann-form" class="form-stack" data-fa-form="ann-create"><div class="field"><label>Judul Pengumuman</label><input type="text" name="title" class="input" required /></div><div class="field"><label>Isi Pengumuman</label><textarea name="content" rows="3" class="textarea" required></textarea></div></form>',
                    footer: '<button type="button" class="btn btn-secondary" data-action="close-modal">Batal</button><button type="submit" form="fa-ann-form" class="btn btn-primary">Terbitkan ke Beranda</button>'
                });
            }
        });

        document.addEventListener('change', function (e) {
            var chg = e.target.getAttribute('data-fa-change');
            if (chg) {
                ensureUi(app().getUi())[chg] = e.target.value;
                app().render();
            }
        });

        document.addEventListener('input', function (e) {
            var key = e.target.getAttribute('data-fa-input');
            if (key) {
                var pos = e.target.selectionStart;
                ensureUi(app().getUi())[key] = e.target.value;
                app().render();
                var next = document.querySelector('[data-fa-input="' + key + '"]');
                if (next) { next.focus(); try { next.setSelectionRange(pos, pos); } catch (err) { /* ignore */ } }
            }
        });

        document.addEventListener('submit', function (e) {
            var key = e.target.getAttribute('data-fa-form');
            if (!key) { return; }
            e.preventDefault();
            var fd = new FormData(e.target);
            var state = app().getState();
            var user = app().currentUser();

            if (key === 'ct-create') {
                var fromId = Number(fd.get('from_store_id'));
                var toId = Number(fd.get('to_store_id'));
                if (fromId === toId) { app().toast('Cabang asal dan tujuan harus berbeda.', 'error'); return; }
                var id = state.nextIds.cashTransfer++;
                state.cashTransfers.unshift({ id: id, number: 'KAS-' + D.todayIso().replace(/-/g, '') + String(id).padStart(4, '0'), date: D.todayIso(), from_store_id: fromId, to_store_id: toId, amount: D.parseRupiah(fd.get('amount')), status: 'pending', notes: String(fd.get('notes') || ''), sender: user.name });
                app().closeModal();
                app().toast('Kiriman cash dibuat (Menunggu Konfirmasi).');
                app().render();
            } else if (key === 'exp-create') {
                var eType = String(fd.get('expense_type') || 'store');
                state.expenses.unshift({ id: state.nextIds.expense++, store_id: Number(fd.get('store_id')), user_id: user.id, date: String(fd.get('date') || D.todayIso()), category: String(fd.get('category')), expense_type: eType, is_personal: eType === 'personal', total: D.parseRupiah(fd.get('total')), notes: String(fd.get('notes') || '') });
                app().closeModal();
                app().toast('Pengeluaran berhasil dicatat.');
                app().render();
            } else if (key === 'piu-create') {
                state.manualPiutang.unshift({ id: state.nextIds.piutang++, store_id: Number(fd.get('store_id')), date: D.todayIso(), description: String(fd.get('description')), notes: String(fd.get('notes') || ''), amount: D.parseRupiah(fd.get('amount')), paid_amount: 0, payments: [] });
                app().closeModal();
                app().toast('Piutang manual ditambahkan.');
                app().render();
            } else if (key === 'piu-pay') {
                var mp = state.manualPiutang.find(function (x) { return x.id === Number(e.target.getAttribute('data-id')); });
                if (mp) {
                    var amt = D.parseRupiah(fd.get('amount'));
                    var meth = String(fd.get('method') || 'Cash');
                    mp.paid_amount = Number(mp.paid_amount) + amt;
                    mp.payments.push({ date: D.todayIso(), method: meth, is_cash: meth === 'Cash', amount: amt, notes: String(fd.get('notes') || '') });
                    app().closeModal();
                    app().toast('Pembayaran piutang dicatat' + (meth === 'Cash' ? ' & masuk ke Saldo Kas.' : '.'));
                    app().render();
                }
            } else if (key === 'utg-create') {
                state.utang.unshift({ id: state.nextIds.utang++, store_id: Number(fd.get('store_id')), date: D.todayIso(), description: String(fd.get('description')), notes: String(fd.get('notes') || ''), amount: D.parseRupiah(fd.get('amount')), paid_amount: 0 });
                app().closeModal();
                app().toast('Catatan utang ditambahkan.');
                app().render();
            } else if (key === 'utg-pay') {
                var ut = state.utang.find(function (x) { return x.id === Number(e.target.getAttribute('data-id')); });
                if (ut) {
                    var uAmt = D.parseRupiah(fd.get('amount'));
                    ut.paid_amount = Number(ut.paid_amount) + uAmt;
                    state.expenses.unshift({ id: state.nextIds.expense++, store_id: ut.store_id, user_id: user.id, date: D.todayIso(), category: 'Pembayaran Utang (' + ut.description + ')', expense_type: 'supplier_purchase', is_personal: false, total: uAmt, notes: String(fd.get('notes') || '') });
                    app().closeModal();
                    app().toast('Pembayaran utang dicatat & otomatis masuk Uang Keluar.');
                    app().render();
                }
            } else if (key === 'user-create') {
                var nm = String(fd.get('name'));
                state.users.push({ id: state.nextIds.user++, name: nm, initials: nm.slice(0, 2).toUpperCase(), username: String(fd.get('username')), password: String(fd.get('password') || '1234'), email: fd.get('username') + '@albarkat.test', role: String(fd.get('role')), store_id: Number(fd.get('store_id')), is_active: true });
                app().closeModal();
                app().toast('Pengguna baru ditambahkan.');
                app().render();
            } else if (key === 'store-edit') {
                var st = state.stores.find(function (s) { return s.id === Number(e.target.getAttribute('data-id')); });
                if (st) {
                    st.name = String(fd.get('name'));
                    st.phone_number = String(fd.get('phone_number') || '');
                    st.address = String(fd.get('address') || '');
                    app().closeModal();
                    app().toast('Data cabang diperbarui.');
                    app().render();
                }
            } else if (key === 'ann-create') {
                state.announcements.unshift({ id: state.nextIds.announcement++, title: String(fd.get('title')), content: String(fd.get('content')), is_active: true, created_by: user.id, updated_at: D.todayIso() });
                app().closeModal();
                app().toast('Pengumuman diterbitkan ke Beranda.');
                app().render();
            }
        });
    }

    document.addEventListener('DOMContentLoaded', bindEvents);

    window.AlbarkatViewsFinanceAdmin = { renderRoute: renderRoute };
})(window);
