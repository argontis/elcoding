/* ==========================================================================
   Marhaba Karpet Demo — Admin Panel Suite Controller
   Handles Login, Shared Sidebar Shell, Dashboard, Orders, Manual Nota,
   Products CRUD (17 unit types + image picker/upload), Catalogue Generator,
   and Store Settings — all persisted via localStorage.
   ========================================================================== */
(function (root) {
    'use strict';

    var MD = root.MarhabaDemo;

    function getAdminView() {
        return (document.documentElement && document.documentElement.getAttribute('data-page')) || '';
    }

    function renderAdminSidebar() {
        var aside = document.getElementById('admin-sidebar');
        if (!aside) return;

        var settings = MD.getSettings();
        var view = getAdminView();
        var links = [
            { key: 'admin-dashboard', label: 'Ringkasan', href: 'index.html', style: 'default' },
            { key: 'admin-manual-nota', label: '+ Buat Nota Manual', href: 'manual-nota.html', style: 'gold' },
            { key: 'admin-orders', label: 'Pesanan & Nota', href: 'orders.html', style: 'default' },
            { key: 'admin-products', label: 'Produk & Harga Reseller', href: 'products.html', style: 'default' },
            { key: 'admin-catalogue', label: 'Katalog Majalah (A4)', href: 'catalogue.html', style: 'default' },
            { key: 'admin-settings', label: 'Pengaturan Toko', href: 'settings.html', style: 'default' }
        ];

        var navHtml = links.map(function (it) {
            var active = view === it.key || (it.key === 'admin-products' && view === 'admin-product-form');
            var cls = 'shrink-0 rounded-xl px-3.5 py-2.5 transition ';
            if (it.style === 'gold') {
                cls += active ? 'bg-[#C99A3B] text-[#06135E]' : 'bg-[#C99A3B]/20 text-[#F6D37A] hover:bg-[#C99A3B]/30';
            } else {
                cls += active ? 'bg-[#0000FE] text-white' : 'text-blue-100 hover:bg-white/10';
            }
            return '<a href="' + it.href + '" class="' + cls + '">' + MD.escapeHtml(it.label) + '</a>';
        }).join('');

        aside.innerHTML =
            '<div class="flex items-center justify-between px-4 py-3.5 border-b border-white/15">' +
                '<a href="index.html" class="flex items-center gap-2.5">' +
                    '<img src="' + MD.escapeHtml(MD.assetUrl('images/logo.jpg')) + '" alt="Marhaba Karpet" class="h-9 w-9 rounded-xl border border-white/25" />' +
                    '<div>' +
                        '<div class="text-sm font-extrabold leading-tight">' + MD.escapeHtml(settings.store_name || 'Marhaba Karpet') + '</div>' +
                        '<div class="text-[11px] text-blue-200">Panel Admin &amp; Nota (Demo)</div>' +
                    '</div>' +
                '</a>' +
                '<a href="../index.html" class="lg:hidden rounded-full bg-white/15 px-3 py-1.5 text-[11px] font-bold">Lihat Toko</a>' +
            '</div>' +
            '<nav class="flex lg:flex-col gap-1.5 overflow-x-auto no-scrollbar px-3 py-2.5 lg:p-4 text-xs font-bold">' + navHtml + '</nav>' +
            '<div class="hidden lg:block mt-auto p-4 border-t border-white/15 space-y-2 text-xs">' +
                '<a href="../index.html" class="block w-full rounded-xl bg-white/10 px-3.5 py-2.5 text-center font-bold hover:bg-white/20">&larr; Kembali ke Toko</a>' +
                '<button type="button" id="admin-logout-btn" class="w-full rounded-xl border border-white/20 px-3.5 py-2 text-center font-semibold text-blue-200 hover:bg-white/10 cursor-pointer">Keluar (Demo Admin)</button>' +
            '</div>';

        var hoursEl = document.getElementById('admin-header-hours');
        if (hoursEl) hoursEl.textContent = 'Showroom Pusat Tanah Abang • ' + (settings.operating_hours || '06.00 – 20.00 WIB');

        var logoutBtn = document.getElementById('admin-logout-btn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', function () {
                MD.logoutAdmin();
                root.location.href = 'login.html';
            });
        }
    }

    // ------------------------------------------------------------------------
    // 1. Login Page
    // ------------------------------------------------------------------------
    function initLogin() {
        var form = document.getElementById('admin-login-form');
        if (!form) return;

        var errEl = document.getElementById('login-error');
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            var email = (document.getElementById('email') || {}).value || '';
            var pass = (document.getElementById('password') || {}).value || '';
            var res = MD.loginAdmin(email, pass);
            if (res.ok) {
                root.location.href = 'index.html';
            } else if (errEl) {
                errEl.textContent = res.message;
                errEl.classList.remove('hidden');
            }
        });

        var instantBtn = document.getElementById('instant-demo-login-btn');
        if (instantBtn) {
            instantBtn.addEventListener('click', function () {
                MD.quickDemoLogin();
                root.location.href = 'index.html';
            });
        }
    }

    // ------------------------------------------------------------------------
    // 2. Dashboard
    // ------------------------------------------------------------------------
    function initDashboard() {
        var orders = MD.getOrders();
        var products = MD.getProducts();
        var totalRev = orders.reduce(function (sum, o) { return sum + (Number(o.total_amount) || 0); }, 0);
        var newOrders = orders.filter(function (o) { return o.status === 'Baru'; }).length;
        var manualCount = orders.filter(function (o) { return o.order_source === 'manual'; }).length;
        var resellerCount = orders.filter(function (o) { return o.buyer_type === 'reseller'; }).length;
        var activeProds = products.filter(function (p) { return p.stock_status !== 'Habis'; }).length;

        var setT = function (id, txt) { var el = document.getElementById(id); if (el) el.textContent = txt; };
        setT('stat-total-orders', String(orders.length));
        setT('stat-new-orders', newOrders + ' pesanan baru');
        setT('stat-total-revenue', MD.formatRupiah(totalRev));
        setT('stat-manual-notas', String(manualCount));
        setT('stat-reseller-orders', resellerCount + ' transaksi reseller');
        setT('stat-active-products', String(activeProds));

        var listEl = document.getElementById('dashboard-recent-orders');
        if (!listEl) return;

        if (orders.length === 0) {
            listEl.innerHTML = '<p class="text-xs text-slate-500">Belum ada transaksi tercatat.</p>';
            return;
        }

        listEl.innerHTML = orders.slice(0, 8).map(function (o) {
            return (
                '<div class="rounded-2xl border border-slate-200 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">' +
                    '<div class="space-y-1">' +
                        '<div class="flex flex-wrap items-center gap-2">' +
                            '<span class="text-xs font-extrabold text-[#06135E]">' + MD.escapeHtml(o.invoice_number) + '</span>' +
                            '<span class="rounded-full px-2 py-0.5 text-[10px] font-bold ' + (o.order_source === 'manual' ? 'bg-[#FDF8EC] text-[#8B6214]' : 'bg-[#EEF2FF] text-[#0A24B8]') + '">' + (o.order_source === 'manual' ? 'Nota Manual' : 'Web Toko') + '</span>' +
                            '<span class="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-700">' + (o.buyer_type === 'reseller' ? 'Reseller' : 'Ecer') + '</span>' +
                        '</div>' +
                        '<div class="text-sm font-bold text-slate-900">' + MD.escapeHtml(o.customer_name) + '</div>' +
                        '<div class="text-xs text-slate-500">' + MD.escapeHtml(o.customer_city || '-') + ' • ' + (o.items || []).length + ' item • ' + MD.formatDateWib(o.issued_at) + '</div>' +
                    '</div>' +
                    '<div class="flex flex-wrap items-center gap-2 sm:text-right">' +
                        '<div class="mr-2">' +
                            '<div class="text-sm font-extrabold text-[#06135E]">' + MD.formatRupiah(o.total_amount) + '</div>' +
                            '<div class="text-[11px] font-bold ' + (o.payment_status === 'Lunas' ? 'text-emerald-700' : 'text-amber-700') + '">' + MD.escapeHtml(o.status) + ' • ' + MD.escapeHtml(o.payment_status) + '</div>' +
                        '</div>' +
                        '<a href="../nota.html?invoice=' + encodeURIComponent(o.invoice_number) + '" class="rounded-full border border-[#0A24B8] bg-[#EEF2FF] px-3 py-1.5 text-xs font-bold text-[#0A24B8]">Lihat / Cetak Nota</a>' +
                    '</div>' +
                '</div>'
            );
        }).join('');
    }

    // ------------------------------------------------------------------------
    // 3. Orders & Notas List
    // ------------------------------------------------------------------------
    function initOrders() {
        var listEl = document.getElementById('orders-list');
        if (!listEl) return;
        var qInput = document.getElementById('orders-filter-q');
        var srcSelect = document.getElementById('orders-filter-source');
        var buyerSelect = document.getElementById('orders-filter-buyer');
        var STATUSES = ['Baru', 'Dikonfirmasi WA', 'Diproses', 'Dikirim', 'Selesai', 'Batal'];
        var PAY_STATUSES = ['Belum Bayar', 'DP', 'Lunas'];

        function render() {
            var q = ((qInput && qInput.value) || '').trim().toLowerCase();
            var src = (srcSelect && srcSelect.value) || '';
            var bt = (buyerSelect && buyerSelect.value) || '';
            var orders = MD.getOrders().filter(function (o) {
                if (src && o.order_source !== src) return false;
                if (bt && o.buyer_type !== bt) return false;
                if (q) {
                    var hay = [o.invoice_number, o.customer_name, o.customer_city, o.customer_phone].join(' ').toLowerCase();
                    if (hay.indexOf(q) === -1) return false;
                }
                return true;
            });

            if (orders.length === 0) {
                listEl.innerHTML = '<div class="rounded-2xl border border-[#DCE3F2] bg-white p-8 text-center text-xs text-slate-500">Belum ada pesanan yang sesuai filter.</div>';
                return;
            }

            listEl.innerHTML = orders.map(function (o) {
                var remaining = Math.max(0, (Number(o.total_amount) || 0) - (Number(o.dp_amount) || 0));
                var itemsHtml = (o.items || []).map(function (it) {
                    return '<div class="flex justify-between gap-2"><span>• ' + MD.escapeHtml(it.item_name) + (it.dimension_label ? ' (' + MD.escapeHtml(it.dimension_label) + ')' : '') + ' × ' + it.qty + '</span><strong class="shrink-0">' + MD.formatRupiah(it.line_total) + '</strong></div>';
                }).join('');
                var statusOpts = STATUSES.map(function (st) {
                    return '<option value="' + st + '" ' + (o.status === st ? 'selected' : '') + '>' + st + '</option>';
                }).join('');
                var payOpts = PAY_STATUSES.map(function (ps) {
                    return '<option value="' + ps + '" ' + (o.payment_status === ps ? 'selected' : '') + '>' + ps + '</option>';
                }).join('');

                return (
                    '<div class="rounded-2xl border border-[#DCE3F2] bg-white p-4 space-y-3 shadow-xs" data-order-card="' + o.id + '">' +
                        '<div class="flex flex-col sm:flex-row sm:items-start justify-between gap-2">' +
                            '<div>' +
                                '<div class="flex flex-wrap items-center gap-2">' +
                                    '<span class="text-sm font-extrabold text-[#06135E]">' + MD.escapeHtml(o.invoice_number) + '</span>' +
                                    '<span class="rounded-full px-2.5 py-0.5 text-[10px] font-bold ' + (o.order_source === 'manual' ? 'bg-[#FDF8EC] text-[#8B6214]' : 'bg-[#EEF2FF] text-[#0A24B8]') + '">' + (o.order_source === 'manual' ? 'Nota Manual' : 'Storefront') + '</span>' +
                                    '<span class="rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-bold text-slate-700">' + (o.buyer_type === 'reseller' ? 'Reseller' : 'Ecer') + '</span>' +
                                '</div>' +
                                '<div class="mt-1 text-sm font-bold text-slate-900">' + MD.escapeHtml(o.customer_name) + '</div>' +
                                '<div class="text-xs text-slate-500">' + MD.escapeHtml(o.customer_city || '-') + ' • ' + MD.escapeHtml(o.customer_phone || 'Tanpa No. HP') + ' • ' + MD.formatDateWib(o.issued_at) + '</div>' +
                            '</div>' +
                            '<div class="sm:text-right">' +
                                '<div class="text-base font-extrabold text-[#06135E]">' + MD.formatRupiah(o.total_amount) + '</div>' +
                                (Number(o.dp_amount) > 0 ? '<div class="text-[11px] text-amber-700 font-semibold">DP ' + MD.formatRupiah(o.dp_amount) + ' • Sisa ' + MD.formatRupiah(remaining) + '</div>' : '') +
                            '</div>' +
                        '</div>' +
                        '<div class="rounded-xl bg-slate-50 px-3 py-2 text-xs text-slate-700 space-y-1">' + itemsHtml + '</div>' +
                        '<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">' +
                            '<div class="flex flex-wrap items-center gap-2">' +
                                '<select data-order-status class="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold">' + statusOpts + '</select>' +
                                '<select data-order-pay class="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold">' + payOpts + '</select>' +
                                '<button type="button" data-save-order-status="' + o.id + '" class="rounded-full bg-[#0A24B8] px-3 py-1.5 text-xs font-bold text-white cursor-pointer">Simpan Status</button>' +
                            '</div>' +
                            '<div class="flex flex-wrap items-center gap-2">' +
                                '<a href="../nota.html?invoice=' + encodeURIComponent(o.invoice_number) + '" class="rounded-full border border-[#0A24B8] bg-[#EEF2FF] px-3 py-1.5 text-xs font-bold text-[#0A24B8]">Cetak Nota</a>' +
                                (o.order_source === 'manual' ? '<a href="manual-nota.html?id=' + encodeURIComponent(o.id) + '" class="rounded-full border border-slate-300 px-3 py-1.5 text-xs font-bold text-slate-700">Edit</a>' : '') +
                                '<a href="' + MD.escapeHtml(MD.buildOrderWaUrl(o)) + '" target="_blank" rel="noopener noreferrer" class="rounded-full bg-[#168A45] px-3 py-1.5 text-xs font-bold text-white">Kirim WA</a>' +
                                '<button type="button" data-delete-order="' + o.id + '" data-invoice="' + MD.escapeHtml(o.invoice_number) + '" class="rounded-full border border-red-200 px-3 py-1.5 text-xs font-bold text-red-600 cursor-pointer">Hapus</button>' +
                            '</div>' +
                        '</div>' +
                    '</div>'
                );
            }).join('');
        }

        listEl.addEventListener('click', function (e) {
            var saveBtn = e.target.closest('[data-save-order-status]');
            if (saveBtn) {
                var id = Number(saveBtn.getAttribute('data-save-order-status'));
                var card = saveBtn.closest('[data-order-card]');
                var st = card.querySelector('[data-order-status]').value;
                var ps = card.querySelector('[data-order-pay]').value;
                MD.updateOrderStatus(id, st, ps);
                MD.toast('Status pesanan berhasil disimpan!', 'success');
                return;
            }
            var delBtn = e.target.closest('[data-delete-order]');
            if (delBtn) {
                var delId = Number(delBtn.getAttribute('data-delete-order'));
                var inv = delBtn.getAttribute('data-invoice');
                if (confirm('Hapus nota ' + inv + '?')) {
                    MD.deleteOrder(delId);
                    MD.toast('Nota ' + inv + ' dihapus.', 'success');
                    render();
                }
            }
        });

        [qInput, srcSelect, buyerSelect].forEach(function (el) {
            if (el) el.addEventListener('input', render);
            if (el) el.addEventListener('change', render);
        });

        render();
    }

    // ------------------------------------------------------------------------
    // 4. Manual Nota Builder (Create & Edit via ?id=...)
    // ------------------------------------------------------------------------
    function initManualNota() {
        var form = document.getElementById('manual-nota-form');
        if (!form) return;

        var params = new URLSearchParams(root.location.search);
        var editId = params.get('id') ? Number(params.get('id')) : null;
        var existing = editId ? MD.getOrderById(editId) : null;
        var products = MD.getProducts();

        var container = document.getElementById('manual-items-container');
        var addBtn = document.getElementById('add-manual-item-btn');
        var buyerSelect = document.getElementById('manual-buyer-type');
        var discountInput = document.getElementById('manual-discount');
        var dpInput = document.getElementById('manual-dp');
        var rowIndex = 0;

        if (existing) {
            var h = document.getElementById('manual-nota-heading');
            var pTitle = document.getElementById('admin-page-title');
            var submitBtn = document.getElementById('manual-submit-btn');
            if (h) h.textContent = 'Edit Nota Manual ' + existing.invoice_number;
            if (pTitle) pTitle.textContent = 'Edit Nota Manual ' + existing.invoice_number;
            if (submitBtn) submitBtn.textContent = 'Simpan Perubahan Nota Manual';
            buyerSelect.value = existing.buyer_type || 'reseller';
            document.getElementById('customer_name').value = existing.customer_name || '';
            document.getElementById('customer_phone').value = existing.customer_phone || '';
            document.getElementById('customer_city').value = existing.customer_city || '';
            document.getElementById('customer_address').value = existing.customer_address || '';
            document.getElementById('status').value = existing.status || 'Dikonfirmasi WA';
            document.getElementById('payment_status').value = existing.payment_status || 'Belum Bayar';
            document.getElementById('notes').value = existing.notes || '';
            discountInput.value = MD.formatNumberId(existing.discount_amount || 0);
            dpInput.value = MD.formatNumberId(existing.dp_amount || 0);
        }

        MD.initRupiahInputs();

        function recalc() {
            var subtotal = 0;
            container.querySelectorAll('[data-manual-row]').forEach(function (row) {
                var qty = Math.max(1, Number(row.querySelector('[data-row-qty]').value) || 1);
                var price = Math.max(0, MD.parseRupiahInput(row.querySelector('[data-row-price]').value));
                var lineTotal = qty * price;
                subtotal += lineTotal;
                row.querySelector('[data-row-total]').textContent = MD.formatRupiah(lineTotal);
            });
            var disc = Math.min(subtotal, Math.max(0, MD.parseRupiahInput(discountInput.value)));
            var total = Math.max(0, subtotal - disc);
            var dp = Math.min(total, Math.max(0, MD.parseRupiahInput(dpInput.value)));
            var sisa = Math.max(0, total - dp);
            document.getElementById('manual-subtotal-preview').textContent = MD.formatRupiah(subtotal);
            document.getElementById('manual-total-preview').textContent = MD.formatRupiah(total);
            document.getElementById('manual-sisa-preview').textContent = MD.formatRupiah(sisa);
        }

        function createRow(prefill) {
            var pf = prefill || {};
            var idx = rowIndex++;
            var row = document.createElement('div');
            row.setAttribute('data-manual-row', '1');
            row.className = 'rounded-xl border border-slate-200 bg-slate-50/70 p-3 space-y-2.5';

            var optsHtml = '<option value="">-- Barang Custom / Tulis Manual --</option>' + products.map(function (p) {
                return '<option value="' + p.id + '" ' + (Number(pf.product_id) === Number(p.id) ? 'selected' : '') + '>' + MD.escapeHtml(p.name) + ' (' + MD.escapeHtml(p.sku) + ') — / ' + MD.escapeHtml(p.unit_label) + '</option>';
            }).join('');

            row.innerHTML =
                '<div class="flex items-center justify-between gap-2">' +
                    '<span class="text-xs font-bold text-[#0A24B8]">Item #' + (idx + 1) + '</span>' +
                    '<button type="button" data-remove-row class="text-xs font-semibold text-red-600 hover:text-red-800 cursor-pointer">Hapus</button>' +
                '</div>' +
                '<div class="grid grid-cols-1 md:grid-cols-2 gap-2.5">' +
                    '<div><label class="block text-xs font-medium text-slate-600 mb-1">Pilih Produk Katalog (Opsional)</label><select data-row-product class="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm">' + optsHtml + '</select></div>' +
                    '<div><label class="block text-xs font-medium text-slate-600 mb-1">Nama Barang di Nota *</label><input type="text" data-row-name required value="' + MD.escapeHtml(pf.item_name || '') + '" placeholder="Contoh: Karpet Masjid Roll 1,2×12m" class="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm" /></div>' +
                '</div>' +
                '<div class="grid grid-cols-2 md:grid-cols-4 gap-2.5 items-end">' +
                    '<div class="col-span-2 md:col-span-1"><label class="block text-xs font-medium text-slate-600 mb-1">Ukuran / Keterangan</label><input type="text" data-row-dim value="' + MD.escapeHtml(pf.dimension_label || '') + '" placeholder="Misal: 14,4 m² / Roll" class="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm" /></div>' +
                    '<div><label class="block text-xs font-medium text-slate-600 mb-1">Qty *</label><input type="number" data-row-qty min="1" required value="' + (Number(pf.qty) || 1) + '" class="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm" /></div>' +
                    '<div><label class="block text-xs font-medium text-slate-600 mb-1">Harga Satuan (Rp) *</label><div class="relative"><span class="pointer-events-none absolute inset-y-0 left-2.5 flex items-center text-xs font-bold text-slate-400">Rp</span><input type="text" inputmode="numeric" autocomplete="off" data-rupiah-input data-row-price required value="' + MD.formatNumberId(pf.unit_price != null ? pf.unit_price : 0) + '" class="w-full rounded-lg border border-slate-300 bg-white pl-8 pr-3 py-2 text-sm" /></div></div>' +
                    '<div class="text-right"><div class="text-[11px] text-slate-500">Subtotal Baris</div><div data-row-total class="text-sm font-bold text-slate-900">Rp 0</div></div>' +
                '</div>';

            var sel = row.querySelector('[data-row-product]');
            var nameEl = row.querySelector('[data-row-name]');
            var dimEl = row.querySelector('[data-row-dim]');
            var priceEl = row.querySelector('[data-row-price]');
            sel.addEventListener('change', function () {
                var picked = products.find(function (p) { return Number(p.id) === Number(sel.value); });
                if (picked) {
                    nameEl.value = picked.name;
                    var sz = Array.isArray(picked.standard_sizes_json) ? picked.standard_sizes_json : [];
                    if (sz[0] && !dimEl.value) dimEl.value = sz[0].label || '';
                    else if (!dimEl.value) dimEl.value = '1 ' + picked.unit_label;
                    var isRes = buyerSelect.value === 'reseller';
                    priceEl.value = MD.formatNumberId(isRes ? picked.price_reseller : picked.price_retail);
                    recalc();
                }
            });

            row.querySelector('[data-remove-row]').addEventListener('click', function () {
                if (container.querySelectorAll('[data-manual-row]').length <= 1) return;
                row.remove();
                recalc();
            });

            MD.attachRupiahInput(priceEl);
            row.querySelector('[data-row-qty]').addEventListener('input', recalc);
            priceEl.addEventListener('input', recalc);
            container.appendChild(row);
            recalc();
        }

        addBtn.addEventListener('click', function () { createRow(); });
        discountInput.addEventListener('input', recalc);
        dpInput.addEventListener('input', recalc);

        if (existing && existing.items && existing.items.length > 0) {
            existing.items.forEach(function (it) { createRow(it); });
        } else {
            createRow();
        }

        form.addEventListener('submit', function (e) {
            e.preventDefault();
            var items = [];
            container.querySelectorAll('[data-manual-row]').forEach(function (row) {
                items.push({
                    product_id: row.querySelector('[data-row-product]').value || null,
                    item_name: row.querySelector('[data-row-name]').value,
                    dimension_label: row.querySelector('[data-row-dim]').value,
                    qty: row.querySelector('[data-row-qty]').value,
                    unit_price: MD.parseRupiahInput(row.querySelector('[data-row-price]').value)
                });
            });

            var saved = MD.saveManualOrder({
                buyer_type: buyerSelect.value,
                customer_name: document.getElementById('customer_name').value,
                customer_phone: document.getElementById('customer_phone').value,
                customer_city: document.getElementById('customer_city').value,
                customer_address: document.getElementById('customer_address').value,
                discount_amount: MD.parseRupiahInput(discountInput.value),
                dp_amount: MD.parseRupiahInput(dpInput.value),
                status: document.getElementById('status').value,
                payment_status: document.getElementById('payment_status').value,
                notes: document.getElementById('notes').value,
                items: items
            }, existing ? existing.id : null);

            if (saved) {
                MD.toast('Nota ' + saved.invoice_number + ' tersimpan!', 'success');
                setTimeout(function () {
                    root.location.href = '../nota.html?invoice=' + encodeURIComponent(saved.invoice_number);
                }, 250);
            }
        });
    }

    // ------------------------------------------------------------------------
    // 5. Products List
    // ------------------------------------------------------------------------
    function initProducts() {
        var grid = document.getElementById('admin-products-grid');
        if (!grid) return;
        var qInput = document.getElementById('prod-filter-q');
        var catSelect = document.getElementById('prod-filter-cat');

        if (catSelect) {
            catSelect.innerHTML = '<option value="">Semua Kategori</option>' + MD.getCategories().map(function (c) {
                return '<option value="' + c.id + '">' + MD.escapeHtml(c.name) + '</option>';
            }).join('');
        }

        function render() {
            var q = ((qInput && qInput.value) || '').trim().toLowerCase();
            var catId = (catSelect && catSelect.value) || '';
            var list = MD.getProducts().filter(function (p) {
                if (catId && String(p.category_id) !== catId) return false;
                if (q) {
                    var hay = [p.name, p.sku, p.category_name, p.material].join(' ').toLowerCase();
                    if (hay.indexOf(q) === -1) return false;
                }
                return true;
            });

            grid.innerHTML = list.map(function (p) {
                var priceInfo = p.has_price
                    ? ('<span>Ecer: <strong class="text-[#06135E]">' + MD.formatRupiah(p.price_retail) + '</strong>/' + MD.escapeHtml(p.unit_label) + '</span>' +
                       '<span>Reseller: <strong class="text-[#8B6214]">' + MD.formatRupiah(p.price_reseller) + '</strong>/' + MD.escapeHtml(p.unit_label) + '</span>')
                    : '<span class="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700">Harga: Hubungi Admin (Tanya via WA)</span>';

                return (
                    '<div class="rounded-2xl border border-[#DCE3F2] bg-white p-3.5 flex gap-3.5 shadow-xs">' +
                        '<img src="' + MD.escapeHtml(MD.assetUrl(p.image_path)) + '" alt="' + MD.escapeHtml(p.name) + '" class="h-22 w-22 shrink-0 rounded-xl object-cover border border-slate-100" />' +
                        '<div class="flex-1 min-w-0 flex flex-col justify-between">' +
                            '<div>' +
                                '<div class="flex items-center justify-between gap-2">' +
                                    '<span class="text-[10px] font-bold text-[#0A24B8] uppercase truncate">' + MD.escapeHtml(p.category_name) + ' • ' + MD.escapeHtml(p.sku) + '</span>' +
                                    '<span class="shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold ' + (p.stock_status === 'Tersedia' ? 'bg-emerald-100 text-emerald-800' : (p.stock_status === 'Pre-Order' ? 'bg-amber-100 text-amber-800' : 'bg-red-100 text-red-800')) + '">' + MD.escapeHtml(p.stock_status) + '</span>' +
                                '</div>' +
                                '<h3 class="mt-0.5 text-sm font-bold text-slate-900 line-clamp-1">' + MD.escapeHtml(p.name) + '</h3>' +
                                '<div class="mt-1 flex flex-wrap gap-3 text-xs">' + priceInfo + '</div>' +
                            '</div>' +
                            '<div class="mt-2.5 flex items-center gap-2">' +
                                '<a href="product-form.html?id=' + p.id + '" class="rounded-full border border-[#0A24B8] bg-[#EEF2FF] px-3 py-1 text-xs font-bold text-[#0A24B8]">Edit Produk</a>' +
                                '<a href="../product.html?slug=' + encodeURIComponent(p.slug) + '" target="_blank" class="rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-600">Lihat Web</a>' +
                                '<button type="button" data-delete-product="' + p.id + '" data-prod-name="' + MD.escapeHtml(p.name) + '" class="rounded-full border border-red-200 px-3 py-1 text-xs font-semibold text-red-600 cursor-pointer">Hapus</button>' +
                            '</div>' +
                        '</div>' +
                    '</div>'
                );
            }).join('') || '<div class="col-span-2 rounded-2xl border border-[#DCE3F2] bg-white p-8 text-center text-xs text-slate-500">Produk tidak ditemukan.</div>';
        }

        grid.addEventListener('click', function (e) {
            var btn = e.target.closest('[data-delete-product]');
            if (!btn) return;
            var id = Number(btn.getAttribute('data-delete-product'));
            var name = btn.getAttribute('data-prod-name');
            if (confirm('Hapus produk "' + name + '"?')) {
                MD.deleteProduct(id);
                MD.toast('Produk dihapus dari katalog demo.', 'success');
                render();
            }
        });

        if (qInput) qInput.addEventListener('input', render);
        if (catSelect) catSelect.addEventListener('change', render);
        render();
    }

    // ------------------------------------------------------------------------
    // 6. Product Create / Edit Form (17 Unit Types + Gallery Picker + Upload)
    // ------------------------------------------------------------------------
    function initProductForm() {
        var form = document.getElementById('product-form');
        if (!form) return;

        var params = new URLSearchParams(root.location.search);
        var editId = params.get('id') ? Number(params.get('id')) : null;
        var existing = editId ? MD.getProductById(editId) : null;

        // Populate Category select
        var catSel = document.getElementById('pf-category');
        catSel.innerHTML = MD.getCategories().map(function (c) {
            return '<option value="' + c.id + '">' + MD.escapeHtml(c.name) + '</option>';
        }).join('');

        // Populate all 17 Unit Types
        var unitSel = document.getElementById('pf-unit');
        unitSel.innerHTML = Object.keys(MD.UNIT_TYPES).map(function (k) {
            return '<option value="' + k + '">' + MD.escapeHtml(MD.UNIT_TYPES[k].option) + '</option>';
        }).join('');

        var imgPathInput = document.getElementById('pf-image-path');
        var imgPreview = document.getElementById('pf-image-preview');
        var pickerGrid = document.getElementById('pf-img-picker');

        function setImagePreview(path) {
            imgPathInput.value = path;
            imgPreview.src = MD.assetUrl(path);
            if (pickerGrid) {
                pickerGrid.querySelectorAll('.mk-img-picker-btn').forEach(function (b) {
                    b.classList.toggle('is-selected', b.getAttribute('data-pick-img') === path);
                });
            }
        }

        if (pickerGrid) {
            pickerGrid.innerHTML = MD.IG_IMAGE_LIBRARY.map(function (p) {
                return '<button type="button" class="mk-img-picker-btn" data-pick-img="' + p + '" title="' + p + '"><img src="' + MD.assetUrl(p) + '" alt="" loading="lazy" /></button>';
            }).join('');
            pickerGrid.addEventListener('click', function (e) {
                var btn = e.target.closest('[data-pick-img]');
                if (btn) setImagePreview(btn.getAttribute('data-pick-img'));
            });
        }

        // Resized local image upload -> Data URL safe for localStorage
        var fileInput = document.getElementById('pf-image-file');
        if (fileInput) {
            fileInput.addEventListener('change', function () {
                var file = fileInput.files && fileInput.files[0];
                if (!file) return;
                var reader = new FileReader();
                reader.onload = function (ev) {
                    var img = new Image();
                    img.onload = function () {
                        var maxSide = 640;
                        var w = img.width;
                        var h = img.height;
                        if (w > maxSide || h > maxSide) {
                            var ratio = Math.min(maxSide / w, maxSide / h);
                            w = Math.round(w * ratio);
                            h = Math.round(h * ratio);
                        }
                        var canvas = document.createElement('canvas');
                        canvas.width = w;
                        canvas.height = h;
                        canvas.getContext('2d').drawImage(img, 0, 0, w, h);
                        var dataUrl = canvas.toDataURL('image/jpeg', 0.78);
                        setImagePreview(dataUrl);
                        MD.toast('Foto dioptimalkan untuk penyimpanan demo.', 'success');
                    };
                    img.src = ev.target.result;
                };
                reader.readAsDataURL(file);
            });
        }

        if (existing) {
            var pTitle = document.getElementById('admin-page-title');
            var submitBtn = document.getElementById('pf-submit-btn');
            if (pTitle) pTitle.textContent = 'Edit Produk: ' + existing.name;
            if (submitBtn) submitBtn.textContent = 'Simpan Perubahan';

            catSel.value = String(existing.category_id);
            document.getElementById('pf-sku').value = existing.sku || '';
            document.getElementById('pf-name').value = existing.name || '';
            unitSel.value = existing.unit_type || 'sqm';
            document.getElementById('pf-stock').value = existing.stock_status || 'Tersedia';
            document.getElementById('pf-price-retail').value = Number(existing.price_retail) > 0 ? MD.formatNumberId(existing.price_retail) : '';
            document.getElementById('pf-price-reseller').value = Number(existing.price_reseller) > 0 ? MD.formatNumberId(existing.price_reseller) : '';
            document.getElementById('pf-min-qty').value = existing.min_reseller_qty || '';
            document.getElementById('pf-badge').value = existing.badge || '';
            document.getElementById('pf-thickness').value = existing.thickness || '';
            document.getElementById('pf-material').value = existing.material || '';
            document.getElementById('pf-origin').value = existing.origin || '';
            document.getElementById('pf-sort').value = String(existing.sort_order || 0);
            document.getElementById('pf-description').value = existing.description || '';
            setImagePreview(existing.image_path || 'images/ig/DRgl__akpe0_1.jpg');
        } else {
            setImagePreview('images/ig/DRgl__akpe0_1.jpg');
        }

        MD.initRupiahInputs();

        form.addEventListener('submit', function (e) {
            e.preventDefault();
            var rawRetail = document.getElementById('pf-price-retail').value.trim();
            var rawReseller = document.getElementById('pf-price-reseller').value.trim();
            var saved = MD.saveProduct({
                category_id: catSel.value,
                sku: document.getElementById('pf-sku').value,
                name: document.getElementById('pf-name').value,
                unit_type: unitSel.value,
                stock_status: document.getElementById('pf-stock').value,
                price_retail: rawRetail === '' ? 0 : MD.parseRupiahInput(rawRetail),
                price_reseller: rawReseller === '' ? 0 : MD.parseRupiahInput(rawReseller),
                min_reseller_qty: document.getElementById('pf-min-qty').value,
                badge: document.getElementById('pf-badge').value,
                thickness: document.getElementById('pf-thickness').value,
                material: document.getElementById('pf-material').value,
                origin: document.getElementById('pf-origin').value,
                sort_order: document.getElementById('pf-sort').value,
                image_path: imgPathInput.value,
                description: document.getElementById('pf-description').value
            }, existing ? existing.id : null);

            if (saved) {
                MD.toast('Produk "' + saved.name + '" berhasil disimpan!', 'success');
                setTimeout(function () { root.location.href = 'products.html'; }, 300);
            }
        });
    }

    // ------------------------------------------------------------------------
    // 7. Magazine Catalogue Generator
    // ------------------------------------------------------------------------
    function initCatalogueGenerator() {
        var form = document.getElementById('catalogue-generator-form');
        if (!form) return;

        var categories = MD.getCategories();
        var allProducts = MD.getProducts();
        var countBadge = document.getElementById('cat-all-count');
        var edInput = document.getElementById('cat-edition');
        if (countBadge) countBadge.textContent = String(allProducts.length);
        if (edInput) edInput.value = 'Edisi ' + MD.indonesianMonthYear();

        var pickerWrap = document.getElementById('cat-products-picker');
        pickerWrap.innerHTML = categories.map(function (cat) {
            var prods = allProducts.filter(function (p) { return Number(p.category_id) === Number(cat.id); });
            if (!prods.length) return '';
            var rows = prods.map(function (p) {
                return (
                    '<label class="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-2.5 cursor-pointer hover:border-[#0A24B8] has-[:checked]:border-[#0A24B8] has-[:checked]:ring-1 has-[:checked]:ring-[#0A24B8]/20">' +
                        '<input type="checkbox" name="products" value="' + p.id + '" checked data-product-checkbox data-cat-id="' + cat.id + '" data-stock-status="' + MD.escapeHtml(p.stock_status) + '" class="h-4 w-4 shrink-0 accent-[#0A24B8]" />' +
                        '<img src="' + MD.escapeHtml(MD.assetUrl(p.image_path)) + '" alt="' + MD.escapeHtml(p.name) + '" class="h-12 w-12 shrink-0 rounded-lg object-cover border border-slate-100" />' +
                        '<div class="min-w-0 flex-1">' +
                            '<div class="text-xs font-bold text-slate-900 line-clamp-1">' + MD.escapeHtml(p.name) + '</div>' +
                            '<div class="mt-0.5 flex items-center gap-2 text-[10px] text-slate-500"><span>' + MD.escapeHtml(p.sku) + '</span><span>•</span><span class="font-semibold ' + (p.stock_status === 'Tersedia' ? 'text-emerald-700' : 'text-amber-700') + '">' + MD.escapeHtml(p.stock_status) + '</span></div>' +
                        '</div>' +
                    '</label>'
                );
            }).join('');
            return (
                '<div class="rounded-2xl border border-slate-200/80 bg-slate-50/50 p-3.5 space-y-3">' +
                    '<label class="flex items-center gap-2 cursor-pointer">' +
                        '<input type="checkbox" checked data-cat-toggle="' + cat.id + '" class="h-4 w-4 accent-[#0A24B8]" />' +
                        '<span class="text-xs font-extrabold text-[#06135E] uppercase tracking-wide">' + MD.escapeHtml(cat.name) + '</span>' +
                        '<span class="rounded-full bg-white border border-slate-200 px-2 py-0.5 text-[10px] font-bold text-slate-600">' + prods.length + ' produk</span>' +
                    '</label>' +
                    '<div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">' + rows + '</div>' +
                '</div>'
            );
        }).join('');

        var productCheckboxes = Array.prototype.slice.call(form.querySelectorAll('[data-product-checkbox]'));
        var catToggles = Array.prototype.slice.call(form.querySelectorAll('[data-cat-toggle]'));
        var autoprintInput = document.getElementById('cat-autoprint-input');

        var THEME_NAMES = { obsidian: 'Atelier Obsidian & Emas', ivory: 'Ivory Minimalis', emerald: 'Royal Zamrud & Emas' };
        var LAYOUT_NAMES = { editorial: 'Editorial Majalah', grid: 'Galeri 4 Produk / Hal', showcase: 'Showcase Besar (2 / Hal)' };
        var PRICE_NAMES = { none: 'Tanpa Harga (WA)', retail: 'Harga Ecer / Proyek', reseller: 'Harga Reseller / Grosir', both: 'Harga Ecer & Reseller' };

        function updateSummary() {
            var theme = (form.querySelector('input[name="theme"]:checked') || {}).value || 'obsidian';
            var layout = (form.querySelector('input[name="layout"]:checked') || {}).value || 'showcase';
            var priceMode = (form.querySelector('select[name="price_mode"]') || {}).value || 'none';
            var inStockOnly = Boolean((form.querySelector('input[name="in_stock_only"]') || {}).checked);
            var showCover = Boolean((form.querySelector('#cb-show-cover') || {}).checked);
            var showToc = Boolean((form.querySelector('#cb-show-toc') || {}).checked);
            var showBack = Boolean((form.querySelector('#cb-show-back') || {}).checked);

            var activeByCat = {};
            var count = 0;
            productCheckboxes.forEach(function (cb) {
                if (!cb.checked) return;
                if (inStockOnly && cb.getAttribute('data-stock-status') === 'Habis') return;
                count++;
                var cid = cb.getAttribute('data-cat-id');
                activeByCat[cid] = (activeByCat[cid] || 0) + 1;
            });

            var pages = (showCover ? 1 : 0) + (showToc ? 1 : 0) + (showBack ? 1 : 0);
            var counts = Object.keys(activeByCat).map(function (k) { return activeByCat[k]; });
            if (counts.length === 0) pages += 1;
            else counts.forEach(function (n) {
                if (layout === 'grid') pages += Math.ceil(n / 4);
                else if (layout === 'showcase') pages += Math.ceil(n / 2);
                else pages += n <= 3 ? 1 : 1 + Math.ceil((n - 3) / 4);
            });

            document.getElementById('summary-theme-label').textContent = THEME_NAMES[theme] || theme;
            document.getElementById('summary-layout-label').textContent = LAYOUT_NAMES[layout] || layout;
            document.getElementById('summary-price-label').textContent = PRICE_NAMES[priceMode] || priceMode;
            document.getElementById('summary-product-count').textContent = count + ' foto produk';
            document.getElementById('summary-page-estimate').textContent = pages + ' halaman A4';

            catToggles.forEach(function (t) {
                var cid = t.getAttribute('data-cat-toggle');
                var grp = productCheckboxes.filter(function (cb) { return cb.getAttribute('data-cat-id') === cid; });
                var chk = grp.filter(function (cb) { return cb.checked; }).length;
                t.checked = chk === grp.length && grp.length > 0;
                t.indeterminate = chk > 0 && chk < grp.length;
            });
        }

        function buildUrl(withAutoprint) {
            var params = new URLSearchParams();
            params.set('title', document.getElementById('cat-title').value.trim());
            params.set('subtitle', document.getElementById('cat-subtitle').value.trim());
            params.set('edition', document.getElementById('cat-edition').value.trim());
            var rec = document.getElementById('cat-recipient').value.trim();
            if (rec) params.set('recipient', rec);
            var intro = document.getElementById('cat-intro').value.trim();
            if (intro) params.set('intro_note', intro);
            params.set('theme', (form.querySelector('input[name="theme"]:checked') || {}).value || 'obsidian');
            params.set('layout', (form.querySelector('input[name="layout"]:checked') || {}).value || 'showcase');
            params.set('price_mode', document.getElementById('cat-price-mode').value || 'none');
            params.set('show_cover', document.getElementById('cb-show-cover').checked ? '1' : '0');
            params.set('show_toc', document.getElementById('cb-show-toc').checked ? '1' : '0');
            params.set('show_back_cover', document.getElementById('cb-show-back').checked ? '1' : '0');
            if (document.getElementById('cb-in-stock').checked) params.set('in_stock_only', '1');
            var checkedIds = productCheckboxes.filter(function (cb) { return cb.checked; }).map(function (cb) { return cb.value; });
            if (checkedIds.length > 0 && checkedIds.length < productCheckboxes.length) {
                params.set('products', checkedIds.join(','));
            }
            if (withAutoprint) params.set('autoprint', '1');
            return '../katalog.html?' + params.toString();
        }

        catToggles.forEach(function (t) {
            t.addEventListener('change', function () {
                var cid = t.getAttribute('data-cat-toggle');
                productCheckboxes.filter(function (cb) { return cb.getAttribute('data-cat-id') === cid; }).forEach(function (cb) {
                    cb.checked = t.checked;
                });
                updateSummary();
            });
        });

        document.getElementById('cat-select-all-btn').addEventListener('click', function () {
            productCheckboxes.forEach(function (cb) { cb.checked = true; });
            updateSummary();
        });
        document.getElementById('cat-clear-all-btn').addEventListener('click', function () {
            productCheckboxes.forEach(function (cb) { cb.checked = false; });
            updateSummary();
        });

        form.addEventListener('change', updateSummary);
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            var url = buildUrl(autoprintInput && autoprintInput.value === '1');
            if (autoprintInput) autoprintInput.value = '0';
            root.open(url, '_blank');
        });

        document.getElementById('cat-print-btn').addEventListener('click', function () {
            root.open(buildUrl(true), '_blank');
        });

        document.getElementById('cat-copy-link-btn').addEventListener('click', function () {
            var relUrl = buildUrl(false);
            var fullUrl = new URL(relUrl, root.location.href).href;
            var fb = document.getElementById('cat-copy-feedback');
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(fullUrl).then(function () {
                    if (fb) { fb.classList.remove('hidden'); setTimeout(function () { fb.classList.add('hidden'); }, 3000); }
                    MD.toast('Link katalog berhasil disalin!', 'success');
                }).catch(function () {
                    root.prompt('Salin tautan katalog majalah ini:', fullUrl);
                });
            } else {
                root.prompt('Salin tautan katalog majalah ini:', fullUrl);
            }
        });

        updateSummary();
    }

    // ------------------------------------------------------------------------
    // 8. Store Settings
    // ------------------------------------------------------------------------
    function initSettings() {
        var form = document.getElementById('settings-form');
        if (!form) return;
        var s = MD.getSettings();
        var keys = [
            'store_name', 'branch_policy', 'store_tagline', 'store_profile',
            'domain_primary', 'domain_secondary', 'whatsapp_number', 'whatsapp_display',
            'instagram_handle', 'instagram_url', 'operating_hours', 'shipping_policy',
            'email', 'address', 'gmaps_embed_url'
        ];
        keys.forEach(function (k) {
            var el = form.querySelector('[name="' + k + '"]');
            if (el) el.value = s[k] || '';
        });

        form.addEventListener('submit', function (e) {
            e.preventDefault();
            var patch = {};
            keys.forEach(function (k) {
                var el = form.querySelector('[name="' + k + '"]');
                if (el) patch[k] = el.value.trim();
            });
            MD.updateSettings(patch);
            renderAdminSidebar();
            MD.toast('Pengaturan toko disimpan & aktif di seluruh halaman!', 'success');
        });
    }

    function boot() {
        renderAdminSidebar();
        var view = getAdminView();
        if (view === 'login') initLogin();
        else if (view === 'admin-dashboard') initDashboard();
        else if (view === 'admin-orders') initOrders();
        else if (view === 'admin-manual-nota') initManualNota();
        else if (view === 'admin-products') initProducts();
        else if (view === 'admin-product-form') initProductForm();
        else if (view === 'admin-catalogue') initCatalogueGenerator();
        else if (view === 'admin-settings') initSettings();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', boot);
    } else {
        boot();
    }
})(window);
