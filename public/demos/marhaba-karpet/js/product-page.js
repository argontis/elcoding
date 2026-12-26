/* ==========================================================================
   Marhaba Karpet Demo — Product Detail Page Controller (?slug=...)
   ========================================================================== */
(function (root) {
    'use strict';

    var MD = root.MarhabaDemo;

    function init() {
        var settings = MD.getSettings();
        var allProducts = MD.getProducts();
        var params = new URLSearchParams(root.location.search);
        var slug = params.get('slug') || '';
        var product = (slug && MD.getProductBySlug(slug)) || allProducts[0];
        if (!product) return;

        var waNum = MD.sanitizeWaNumber(settings.whatsapp_number);
        var waDisp = settings.whatsapp_display || '0813 8079 4779';
        var igUrl = settings.instagram_url || 'https://www.instagram.com/tanahabangkarpets/';
        var storeName = settings.store_name || 'Marhaba Karpet';

        document.title = product.name + ' — ' + storeName + ' (Demo)';

        // Shared header/footer settings
        document.querySelectorAll('[data-setting="store_name"]').forEach(function (el) { el.textContent = storeName; });
        document.querySelectorAll('[data-setting="whatsapp_display"]').forEach(function (el) { el.textContent = waDisp; });
        document.querySelectorAll('[data-setting="address"]').forEach(function (el) { el.textContent = settings.address || ''; });
        document.querySelectorAll('[data-setting="operating_hours"]').forEach(function (el) { el.textContent = settings.operating_hours || ''; });
        document.querySelectorAll('[data-setting="shipping_policy"]').forEach(function (el) { el.textContent = settings.shipping_policy || ''; });
        document.querySelectorAll('[data-setting="branch_policy"]').forEach(function (el) { el.textContent = settings.branch_policy || ''; });
        document.querySelectorAll('[data-setting="domain_primary"]').forEach(function (el) { el.textContent = settings.domain_primary || 'karpetmarhaba.com'; });
        document.querySelectorAll('[data-setting="domain_secondary"]').forEach(function (el) { el.textContent = settings.domain_secondary || 'karpetmarhaba.id'; });
        document.querySelectorAll('[data-setting="store_profile"]').forEach(function (el) { el.textContent = settings.store_profile || ''; });
        document.querySelectorAll('[data-setting="instagram_handle"]').forEach(function (el) { el.textContent = settings.instagram_handle || '@tanahabangkarpets'; });
        document.querySelectorAll('[data-setting="year"]').forEach(function (el) { el.textContent = String(new Date().getFullYear()); });
        document.querySelectorAll('[data-wa-link="header"]').forEach(function (el) {
            el.href = 'https://wa.me/' + waNum + '?text=' + encodeURIComponent('Halo Admin Marhaba Karpet, saya ingin tanya stok & harga ' + product.name);
        });
        document.querySelectorAll('[data-wa-link="direct"]').forEach(function (el) { el.href = 'https://wa.me/' + waNum; });
        document.querySelectorAll('[data-ig-link]').forEach(function (el) { el.href = igUrl; });

        var setText = function (id, txt) { var el = document.getElementById(id); if (el) el.textContent = txt; };
        setText('bc-category', product.category_name);
        setText('bc-name', product.name);
        setText('pd-sku-heading', 'Spesifikasi Produk (' + product.sku + ')');
        setText('pd-category', product.category_name);
        setText('pd-thickness', product.thickness);
        setText('pd-material', product.material);
        setText('pd-origin', product.origin);
        setText('pd-badge', product.badge || product.category_name);
        setText('pd-name', product.name);
        setText('pd-description', product.description);

        var imgEl = document.getElementById('pd-image');
        if (imgEl) {
            imgEl.src = MD.assetUrl(product.image_path);
            imgEl.alt = product.name;
        }

        // Price Cards or Unpriced Panel
        var priceWrap = document.getElementById('pd-price-cards');
        var calcSection = document.getElementById('pd-calc-section');
        var waSection = document.getElementById('pd-wa-section');

        if (product.has_price) {
            if (priceWrap) {
                priceWrap.innerHTML =
                    '<div class="grid grid-cols-2 gap-3">' +
                        '<div class="rounded-2xl border border-[#DDE5FF] bg-[#F0F4FF] p-3.5">' +
                            '<div class="text-[11px] font-bold text-[#0D25C9]">Harga Ecer / Satuan</div>' +
                            '<div class="text-lg font-extrabold text-[#050A24]">' + MD.formatRupiah(product.price_retail) + ' <span class="text-xs font-medium">/ ' + MD.escapeHtml(product.unit_label) + '</span></div>' +
                        '</div>' +
                        '<div class="rounded-2xl border border-[#EBD6A7] bg-[#FDF8EC] p-3.5">' +
                            '<div class="text-[11px] font-bold text-[#8B6214]">Harga Reseller (Min. ' + (product.min_reseller_qty || 3) + ')</div>' +
                            '<div class="text-lg font-extrabold text-[#6E4B0A]">' + MD.formatRupiah(product.price_reseller) + ' <span class="text-xs font-medium">/ ' + MD.escapeHtml(product.unit_label) + '</span></div>' +
                        '</div>' +
                    '</div>';
            }
            if (calcSection) calcSection.classList.remove('hidden');
            if (waSection) waSection.classList.add('hidden');

            var calc = MD.bindCalculator({
                getProducts: function () { return [product]; },
                getBuyerType: function () { return 'retail'; }
            });
            if (calc) calc.open(product.id);
        } else {
            if (priceWrap) {
                priceWrap.innerHTML =
                    '<div class="rounded-2xl border border-[#DDE5FF] bg-[#F0F4FF] p-4 space-y-1">' +
                        '<div class="text-[11px] font-bold uppercase tracking-wider text-[#0D25C9]">Info Harga Ecer &amp; Grosir Reseller</div>' +
                        '<div class="text-lg font-extrabold text-[#050A24]">Hubungi Admin untuk Harga Terbaik</div>' +
                        '<p class="text-xs text-slate-600">Konsultasikan kebutuhan ukuran, harga ecer maupun harga khusus reseller (jual lagi), serta promo Free Ongkir Seluruh Indonesia langsung via WhatsApp.</p>' +
                    '</div>';
            }
            if (calcSection) calcSection.classList.add('hidden');
            if (waSection) {
                waSection.classList.remove('hidden');
                var waBtn = document.getElementById('pd-wa-inquiry-btn');
                if (waBtn) {
                    if (product.stock_status === 'Habis') {
                        waBtn.outerHTML = '<button type="button" disabled class="w-full rounded-full bg-slate-300 py-3.5 px-5 text-sm font-extrabold text-white">Stok Habis</button>';
                    } else {
                        waBtn.href = MD.buildProductWaUrl(product, settings);
                    }
                }
            }
        }

        // Related Products
        var related = allProducts.filter(function (p) {
            return Number(p.category_id) === Number(product.category_id) && Number(p.id) !== Number(product.id);
        }).slice(0, 4);

        var relSection = document.getElementById('pd-related-section');
        var relGrid = document.getElementById('pd-related-grid');
        if (related.length === 0 && relSection) {
            relSection.classList.add('hidden');
        } else if (relGrid) {
            relGrid.innerHTML = related.map(function (rel) {
                var href = MD.pageUrl('product.html?slug=' + encodeURIComponent(rel.slug));
                return (
                    '<a href="' + MD.escapeHtml(href) + '" class="card-modern rounded-2xl p-2.5">' +
                        '<img src="' + MD.escapeHtml(MD.assetUrl(rel.image_path)) + '" alt="' + MD.escapeHtml(rel.name) + '" class="aspect-[4/5] w-full rounded-xl object-cover" loading="lazy" />' +
                        '<div class="mt-2 text-xs font-bold text-slate-900 line-clamp-2">' + MD.escapeHtml(rel.name) + '</div>' +
                        (rel.has_price
                            ? '<div class="mt-1 text-xs font-extrabold text-[#0D25C9]">' + MD.formatRupiah(rel.price_retail) + ' / ' + MD.escapeHtml(rel.unit_label) + '</div>'
                            : '<div class="mt-1 text-xs font-extrabold text-[#168A45]">Hubungi Admin</div>') +
                    '</a>'
                );
            }).join('');
        }

        MD.initAnimations();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})(window);
