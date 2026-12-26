/* ==========================================================================
   Marhaba Karpet Demo — Digital Nota / Invoice Renderer (?invoice=...)
   Renders both modern on-screen preview and compact B&W print receipt.
   ========================================================================== */
(function (root) {
    'use strict';

    var MD = root.MarhabaDemo;

    function init() {
        var settings = MD.getSettings();
        var orders = MD.getOrders();
        var params = new URLSearchParams(root.location.search);
        var inv = params.get('invoice') || '';
        var order = (inv && MD.getOrderByInvoice(inv)) || orders[0];
        if (!order) return;

        var storeName = settings.store_name || 'Marhaba Karpet';
        var waNum = MD.sanitizeWaNumber(settings.whatsapp_number);
        var waUrl = MD.buildOrderWaUrl(order, settings);
        var remaining = Math.max(0, (Number(order.total_amount) || 0) - (Number(order.dp_amount) || 0));

        document.title = 'Nota ' + order.invoice_number + ' — ' + storeName + ' (Demo)';

        // Shared header/footer settings
        document.querySelectorAll('[data-setting="store_name"]').forEach(function (el) { el.textContent = storeName; });
        document.querySelectorAll('[data-setting="whatsapp_display"]').forEach(function (el) { el.textContent = settings.whatsapp_display || '0813 8079 4779'; });
        document.querySelectorAll('[data-setting="address"]').forEach(function (el) { el.textContent = settings.address || ''; });
        document.querySelectorAll('[data-setting="operating_hours"]').forEach(function (el) { el.textContent = settings.operating_hours || ''; });
        document.querySelectorAll('[data-setting="shipping_policy"]').forEach(function (el) { el.textContent = settings.shipping_policy || ''; });
        document.querySelectorAll('[data-setting="branch_policy"]').forEach(function (el) { el.textContent = settings.branch_policy || ''; });
        document.querySelectorAll('[data-setting="domain_primary"]').forEach(function (el) { el.textContent = settings.domain_primary || 'karpetmarhaba.com'; });
        document.querySelectorAll('[data-setting="domain_secondary"]').forEach(function (el) { el.textContent = settings.domain_secondary || 'karpetmarhaba.id'; });
        document.querySelectorAll('[data-setting="store_profile"]').forEach(function (el) { el.textContent = settings.store_profile || ''; });
        document.querySelectorAll('[data-setting="instagram_handle"]').forEach(function (el) { el.textContent = settings.instagram_handle || '@tanahabangkarpets'; });
        document.querySelectorAll('[data-setting="year"]').forEach(function (el) { el.textContent = String(new Date().getFullYear()); });
        document.querySelectorAll('[data-wa-link="header"]').forEach(function (el) { el.href = 'https://wa.me/' + waNum; });
        document.querySelectorAll('[data-wa-link="direct"]').forEach(function (el) { el.href = 'https://wa.me/' + waNum; });
        document.querySelectorAll('[data-ig-link]').forEach(function (el) { el.href = settings.instagram_url || 'https://www.instagram.com/tanahabangkarpets/'; });

        // Top action bar
        var waBtn = document.getElementById('nota-top-wa-btn');
        if (waBtn) waBtn.href = waUrl;
        var editBtn = document.getElementById('nota-edit-manual-btn');
        if (editBtn) {
            if (order.order_source === 'manual') {
                editBtn.href = MD.pageUrl('admin/manual-nota.html?id=' + encodeURIComponent(order.id));
                editBtn.classList.remove('hidden');
            } else {
                editBtn.classList.add('hidden');
            }
        }

        // Order Switcher pills so reviewers can flip between sample & created orders
        var switcher = document.getElementById('nota-switcher');
        if (switcher && orders.length > 0) {
            switcher.innerHTML = orders.slice(0, 6).map(function (o) {
                var active = o.invoice_number === order.invoice_number;
                return (
                    '<a href="' + MD.escapeHtml(MD.pageUrl('nota.html?invoice=' + encodeURIComponent(o.invoice_number))) + '" ' +
                        'class="shrink-0 rounded-full border px-3 py-1 text-[11px] font-bold transition ' +
                        (active ? 'border-[#050A24] bg-[#050A24] text-white' : 'border-slate-200 bg-white text-slate-600 hover:border-[#0D25C9]') + '">' +
                        MD.escapeHtml(o.invoice_number) + (o.order_source === 'manual' ? ' • Manual' : '') +
                    '</a>'
                );
            }).join('');
        }

        var prodMap = {};
        MD.getProducts().forEach(function (p) { prodMap[p.id] = p; });

        var isManual = order.order_source === 'manual';
        var buyerLabel = order.buyer_type === 'reseller' ? 'Reseller / Grosir (Binaan Al-Barkat)' : 'Pembeli Langsung';

        // 1. Modern Screen Preview
        var screenRows = (order.items || []).map(function (it) {
            var prod = it.product_id ? prodMap[it.product_id] : null;
            var unitSuffix = (!isManual && prod) ? '<span class="text-[10px] text-slate-500"> / ' + MD.escapeHtml(prod.unit_label) + '</span>' : '';
            var addonsHtml = '';
            if (Array.isArray(it.addons_json) && it.addons_json.length > 0) {
                addonsHtml = '<ul class="mt-1 space-y-0.5 text-[11px] text-emerald-700">' + it.addons_json.map(function (a) {
                    var amt = Number(a.amount) > 0 ? MD.formatRupiah(a.amount) : 'GRATIS';
                    return '<li>+ ' + MD.escapeHtml(a.name || '') + ' (' + amt + ')</li>';
                }).join('') + '</ul>';
            }
            return (
                '<tr>' +
                    '<td class="py-3 pr-3 align-top">' +
                        '<div class="font-bold text-slate-900">' + MD.escapeHtml(it.item_name) + '</div>' +
                        (it.dimension_label ? '<div class="text-xs text-slate-500">' + MD.escapeHtml(it.dimension_label) + '</div>' : '') +
                        addonsHtml +
                    '</td>' +
                    '<td class="py-3 px-2 text-center align-top font-semibold">' + (Number(it.qty) || 1) + '</td>' +
                    '<td class="py-3 px-2 text-right align-top">' + MD.formatRupiah(it.unit_price) + unitSuffix + '</td>' +
                    '<td class="py-3 pl-2 text-right align-top font-bold text-slate-900">' + MD.formatRupiah(it.line_total) + '</td>' +
                '</tr>'
            );
        }).join('');

        var screenEl = document.getElementById('nota-screen-root');
        if (screenEl) {
            screenEl.innerHTML =
                '<div class="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b-2 border-[#050A24] pb-5">' +
                    '<div class="flex items-start gap-3.5">' +
                        '<img src="' + MD.escapeHtml(MD.assetUrl('images/logo.jpg')) + '" alt="Logo ' + MD.escapeHtml(storeName) + '" class="h-14 w-14 shrink-0 rounded-xl ring-1 ring-[#0000FE]/20" />' +
                        '<div>' +
                            '<h1 class="text-xl font-extrabold tracking-tight text-[#050A24]">' + MD.escapeHtml(storeName) + '</h1>' +
                            '<p class="text-xs font-bold text-[#0D25C9]">Binaan Al-Barkat • Reseller &amp; Distributor Karpet Masjid, Kantor, Permadani</p>' +
                            '<p class="mt-1 text-[11px] text-slate-600 max-w-md">' + MD.escapeHtml(settings.address || '') + '</p>' +
                            '<p class="text-[11px] text-slate-600">WA: <strong>' + MD.escapeHtml(settings.whatsapp_display || '') + '</strong> • Web: <strong>' + MD.escapeHtml(settings.domain_primary || '') + '</strong> • IG: ' + MD.escapeHtml(settings.instagram_handle || '') + '</p>' +
                        '</div>' +
                    '</div>' +
                    '<div class="sm:text-right shrink-0 space-y-1">' +
                        '<span class="inline-block rounded-full px-3 py-1 text-[11px] font-extrabold uppercase ' + (isManual ? 'bg-[#FDF8EC] text-[#8B6214] border border-[#EBD6A7]' : 'bg-[#F0F4FF] text-[#0D25C9] border border-[#DDE5FF]') + '">' +
                            (isManual ? 'NOTA MANUAL TOKO' : 'NOTA HARGA FIX') +
                        '</span>' +
                        '<div class="text-base font-extrabold text-[#050A24]">' + MD.escapeHtml(order.invoice_number) + '</div>' +
                        '<div class="text-xs text-slate-500">' + MD.formatDateWib(order.issued_at) + '</div>' +
                    '</div>' +
                '</div>' +
                '<div class="grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-2xl border border-slate-200/80 bg-[#FAFAFC] p-4 text-xs">' +
                    '<div class="space-y-1">' +
                        '<div class="text-[11px] uppercase tracking-wider font-semibold text-slate-400">Kepada Yth / Pemesan</div>' +
                        '<div class="text-sm font-extrabold text-slate-900">' + MD.escapeHtml(order.customer_name) + '</div>' +
                        (order.customer_phone ? '<div class="text-slate-600">HP / WA: ' + MD.escapeHtml(order.customer_phone) + '</div>' : '') +
                        '<div class="text-slate-600">Tipe: <strong>' + MD.escapeHtml(buyerLabel) + '</strong></div>' +
                    '</div>' +
                    '<div class="space-y-1 sm:text-right">' +
                        '<div class="text-[11px] uppercase tracking-wider font-semibold text-slate-400">Tujuan Pengiriman &amp; Status</div>' +
                        '<div class="font-bold text-slate-900">' + MD.escapeHtml(order.customer_city || 'Seluruh Indonesia') + '</div>' +
                        (order.customer_address ? '<div class="text-slate-600">' + MD.escapeHtml(order.customer_address) + '</div>' : '') +
                        '<div>Status: <span class="font-bold text-[#0D25C9]">' + MD.escapeHtml(order.status) + '</span> • Pembayaran: <span class="font-bold ' + (order.payment_status === 'Lunas' ? 'text-emerald-700' : 'text-amber-700') + '">' + MD.escapeHtml(order.payment_status) + '</span></div>' +
                    '</div>' +
                '</div>' +
                '<div class="overflow-x-auto">' +
                    '<table class="w-full text-left text-xs sm:text-sm border-collapse">' +
                        '<thead><tr class="border-b-2 border-slate-200 text-[11px] uppercase tracking-wider text-slate-500">' +
                            '<th class="py-2.5 pr-3">Nama Barang &amp; Ukuran</th>' +
                            '<th class="py-2.5 px-2 text-center">Qty</th>' +
                            '<th class="py-2.5 px-2 text-right">Harga Satuan</th>' +
                            '<th class="py-2.5 pl-2 text-right">Jumlah</th>' +
                        '</tr></thead>' +
                        '<tbody class="divide-y divide-slate-100">' + screenRows + '</tbody>' +
                    '</table>' +
                '</div>' +
                '<div class="flex flex-col sm:flex-row justify-between gap-6 border-t-2 border-slate-200 pt-4">' +
                    '<div class="text-xs text-slate-600 max-w-sm space-y-1.5">' +
                        (order.notes ? '<div class="rounded-xl bg-slate-50 border border-slate-200 p-2.5"><strong class="text-slate-800">Catatan:</strong> ' + MD.escapeHtml(order.notes) + '</div>' : '') +
                        '<p><strong>Cabang:</strong> ' + MD.escapeHtml(settings.branch_policy || '') + '</p>' +
                        '<p><strong>Jam Buka:</strong> ' + MD.escapeHtml(settings.operating_hours || '') + '</p>' +
                    '</div>' +
                    '<div class="w-full sm:w-80 space-y-1.5 text-xs rounded-2xl border border-[#DDE5FF] bg-[#F0F4FF]/60 p-4">' +
                        '<div class="flex justify-between text-slate-600"><span>Subtotal Barang</span><strong>' + MD.formatRupiah(order.subtotal) + '</strong></div>' +
                        (Number(order.addons_total) > 0 ? '<div class="flex justify-between text-slate-600"><span>Layanan Tambahan</span><strong>' + MD.formatRupiah(order.addons_total) + '</strong></div>' : '') +
                        (Number(order.discount_amount) > 0 ? '<div class="flex justify-between text-red-600"><span>Diskon / Potongan</span><strong>-' + MD.formatRupiah(order.discount_amount) + '</strong></div>' : '') +
                        '<div class="flex justify-between text-emerald-700 font-bold"><span>Ongkir Seluruh Indonesia</span><span>Rp 0 (GRATIS)</span></div>' +
                        '<div class="flex justify-between border-t border-slate-300 pt-2 text-base font-extrabold text-[#050A24]"><span>Total Tagihan</span><span>' + MD.formatRupiah(order.total_amount) + '</span></div>' +
                        (Number(order.dp_amount) > 0
                            ? '<div class="flex justify-between text-slate-700 pt-1"><span>Uang Muka (DP)</span><strong>' + MD.formatRupiah(order.dp_amount) + '</strong></div>' +
                              '<div class="flex justify-between text-sm font-extrabold text-amber-700"><span>Sisa Pelunasan</span><span>' + MD.formatRupiah(remaining) + '</span></div>'
                            : '') +
                    '</div>' +
                '</div>' +
                '<div class="grid grid-cols-2 gap-6 pt-6 text-center text-xs text-slate-600 border-t border-dashed border-slate-200">' +
                    '<div><div>Penerima / Pembeli,</div><div class="mt-12 border-t border-slate-300 pt-1 font-bold text-slate-800">' + MD.escapeHtml(order.customer_name) + '</div></div>' +
                    '<div><div>Hormat Kami,</div><div class="mt-12 border-t border-slate-300 pt-1 font-bold text-[#050A24]">' + MD.escapeHtml(storeName) + ' (Tanah Abang)</div></div>' +
                '</div>';
        }

        // 2. Compact Print-Only B&W Receipt
        var printRows = (order.items || []).map(function (it, idx) {
            var prod = it.product_id ? prodMap[it.product_id] : null;
            var unitSuffix = (!isManual && prod) ? ('/' + MD.escapeHtml(prod.unit_label)) : '';
            var addonsText = '';
            if (Array.isArray(it.addons_json) && it.addons_json.length > 0) {
                addonsText = '<div class="text-[9.5px]">' + it.addons_json.map(function (a) {
                    return '+ ' + MD.escapeHtml(a.name || '') + ' (' + (Number(a.amount) > 0 ? MD.formatRupiah(a.amount) : 'GRATIS') + ')';
                }).join('; ') + '</div>';
            }
            return (
                '<tr>' +
                    '<td class="text-center">' + (idx + 1) + '</td>' +
                    '<td><span class="font-bold">' + MD.escapeHtml(it.item_name) + '</span>' + (it.dimension_label ? ' — <span>' + MD.escapeHtml(it.dimension_label) + '</span>' : '') + addonsText + '</td>' +
                    '<td class="text-center">' + (Number(it.qty) || 1) + '</td>' +
                    '<td class="text-right">' + MD.formatRupiah(it.unit_price) + unitSuffix + '</td>' +
                    '<td class="text-right font-bold">' + MD.formatRupiah(it.line_total) + '</td>' +
                '</tr>'
            );
        }).join('');

        var printEl = document.getElementById('nota-print-root');
        if (printEl) {
            printEl.innerHTML =
                '<div class="flex items-start justify-between gap-2 border-b border-black pb-1">' +
                    '<div class="flex items-start gap-2">' +
                        '<img src="' + MD.escapeHtml(MD.assetUrl('images/logo.jpg')) + '" alt="MK" class="h-6 w-6 shrink-0 object-cover" />' +
                        '<div class="leading-tight">' +
                            '<div class="text-[12px] font-bold uppercase">' + MD.escapeHtml(storeName) + ' (Binaan Al-Barkat)</div>' +
                            '<div class="text-[10px]">' + MD.escapeHtml(settings.address || '') + '</div>' +
                            '<div class="text-[10px]">WA: ' + MD.escapeHtml(settings.whatsapp_display || '') + ' | ' + MD.escapeHtml(settings.domain_primary || '') + ' | IG: ' + MD.escapeHtml(settings.instagram_handle || '') + '</div>' +
                        '</div>' +
                    '</div>' +
                    '<div class="text-right shrink-0 leading-tight">' +
                        '<div class="text-[11px] font-bold uppercase">' + (isManual ? 'NOTA MANUAL' : 'NOTA PESANAN') + ': ' + MD.escapeHtml(order.invoice_number) + '</div>' +
                        '<div class="text-[10px]">' + MD.formatDateCompact(order.issued_at) + '</div>' +
                        '<div class="text-[10px]">Status: ' + MD.escapeHtml(order.status) + ' | ' + MD.escapeHtml(order.payment_status) + '</div>' +
                    '</div>' +
                '</div>' +
                '<div class="py-1 border-b border-black text-[10.5px] leading-tight">' +
                    '<strong>Kepada:</strong> ' + MD.escapeHtml(order.customer_name) + ' (' + (order.buyer_type === 'reseller' ? 'Reseller' : 'Langsung') + ')' +
                    (order.customer_phone ? ' | <strong>HP:</strong> ' + MD.escapeHtml(order.customer_phone) : '') +
                    ' | <strong>Tujuan:</strong> ' + MD.escapeHtml(order.customer_city || 'Seluruh Indonesia') +
                    (order.customer_address ? ', ' + MD.escapeHtml(order.customer_address) : '') +
                '</div>' +
                '<table class="nota-plain-table mt-1">' +
                    '<thead><tr><th class="text-center w-7">No</th><th class="text-left">Barang / Ukuran</th><th class="text-center w-10">Qty</th><th class="text-right w-24">Harga</th><th class="text-right w-24">Jumlah</th></tr></thead>' +
                    '<tbody>' + printRows + '</tbody>' +
                '</table>' +
                '<div class="mt-1 pt-1 border-t border-black flex items-start justify-between gap-4 text-[10.5px] leading-tight">' +
                    '<div class="flex-1 space-y-1">' +
                        (order.notes ? '<div><strong>Catatan:</strong> ' + MD.escapeHtml(order.notes) + '</div>' : '') +
                        '<div class="text-[9.5px]">' + MD.escapeHtml(settings.branch_policy || '') + ' • Buka ' + MD.escapeHtml(settings.operating_hours || '') + '</div>' +
                        '<div class="pt-1 grid grid-cols-2 gap-4 text-center text-[10px]">' +
                            '<div><div>Penerima,</div><div class="mt-6 border-t border-black pt-0.5 font-bold">' + MD.escapeHtml(order.customer_name) + '</div></div>' +
                            '<div><div>Hormat Kami,</div><div class="mt-6 border-t border-black pt-0.5 font-bold">' + MD.escapeHtml(storeName) + '</div></div>' +
                        '</div>' +
                    '</div>' +
                    '<table class="w-56 shrink-0 border-collapse text-[10.5px]">' +
                        '<tr><td class="py-0.5">Subtotal</td><td class="py-0.5 text-right font-bold">' + MD.formatRupiah(order.subtotal) + '</td></tr>' +
                        (Number(order.addons_total) > 0 ? '<tr><td class="py-0.5">Layanan</td><td class="py-0.5 text-right font-bold">' + MD.formatRupiah(order.addons_total) + '</td></tr>' : '') +
                        (Number(order.discount_amount) > 0 ? '<tr><td class="py-0.5">Diskon</td><td class="py-0.5 text-right font-bold">-' + MD.formatRupiah(order.discount_amount) + '</td></tr>' : '') +
                        '<tr><td class="py-0.5">Ongkir</td><td class="py-0.5 text-right font-bold">Rp 0 (GRATIS)</td></tr>' +
                        '<tr class="border-t border-b border-black font-bold text-[11.5px]"><td class="py-0.5">TOTAL</td><td class="py-0.5 text-right">' + MD.formatRupiah(order.total_amount) + '</td></tr>' +
                        (Number(order.dp_amount) > 0
                            ? '<tr><td class="py-0.5">DP</td><td class="py-0.5 text-right">' + MD.formatRupiah(order.dp_amount) + '</td></tr>' +
                              '<tr class="font-bold"><td class="py-0.5">Sisa</td><td class="py-0.5 text-right">' + MD.formatRupiah(remaining) + '</td></tr>'
                            : '') +
                    '</table>' +
                '</div>';
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})(window);
