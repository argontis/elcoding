/* ==========================================================================
   Marhaba Karpet Demo — Public Storefront Controller
   Renders dynamic settings, catalog grid, Ecer/Reseller toggle, search,
   category pills, 3-step Advisor, portfolio, IG gallery, and calculator.
   ========================================================================== */
(function (root) {
    'use strict';

    var MD = root.MarhabaDemo;

    function setText(selector, text) {
        document.querySelectorAll(selector).forEach(function (el) { el.textContent = text; });
    }

    function setHref(selector, href) {
        document.querySelectorAll(selector).forEach(function (el) { el.setAttribute('href', href); });
    }

    function applySettings(s) {
        var waNum = MD.sanitizeWaNumber(s.whatsapp_number);
        var waDisp = s.whatsapp_display || '0813 8079 4779';
        var igUrl = s.instagram_url || 'https://www.instagram.com/tanahabangkarpets/';
        var igHandle = s.instagram_handle || '@tanahabangkarpets';

        document.title = (s.store_name || 'Marhaba Karpet') + ' — Reseller & Distributor Karpet Masjid, Kantor, Permadani (Demo)';
        setText('[data-setting="store_name"]', s.store_name || 'Marhaba Karpet');
        setText('[data-setting="store_profile"]', s.store_profile || '');
        setText('[data-setting="domain_primary"]', s.domain_primary || 'karpetmarhaba.com');
        setText('[data-setting="domain_secondary"]', s.domain_secondary || 'karpetmarhaba.id');
        setText('[data-setting="whatsapp_display"]', waDisp);
        setText('[data-setting="instagram_handle"]', igHandle);
        setText('[data-setting="instagram_followers"]', s.instagram_followers || '14.400+');
        setText('[data-setting="branch_policy"]', s.branch_policy || 'Hanya 1 Showroom Pusat (Tidak Buka Cabang Lain)');
        setText('[data-setting="address"]', s.address || '');
        setText('[data-setting="operating_hours"]', s.operating_hours || '06.00 – 20.00 WIB (Buka Setiap Hari)');
        setText('[data-setting="shipping_policy"]', s.shipping_policy || 'Free Ongkir Seluruh Indonesia');
        setText('[data-setting="year"]', String(new Date().getFullYear()));

        setHref('[data-wa-link="header"]', 'https://wa.me/' + waNum + '?text=' + encodeURIComponent('Halo Admin Marhaba Karpet (Binaan Al-Barkat), saya ingin tanya stok & harga reseller.'));
        setHref('[data-wa-link="hero"]', 'https://wa.me/' + waNum + '?text=' + encodeURIComponent('Halo Admin Marhaba Karpet (Binaan Al-Barkat), saya tertarik gabung reseller / tanya harga grosir karpet.'));
        setHref('[data-wa-link="reseller"]', 'https://wa.me/' + waNum + '?text=' + encodeURIComponent('Halo Admin Marhaba Karpet (Binaan Al-Barkat), saya mau daftar jadi reseller / minta pricelist grosir untuk jual lagi.'));
        setHref('[data-wa-link="showroom"]', 'https://wa.me/' + waNum + '?text=' + encodeURIComponent('Halo Admin Marhaba Karpet, saya ingin berkunjung ke showroom Tanah Abang / minta tim bawa sampel karpet.'));
        setHref('[data-wa-link="direct"]', 'https://wa.me/' + waNum);
        setHref('[data-ig-link]', igUrl);

        var mapsIframe = document.getElementById('gmaps-iframe');
        if (mapsIframe && s.gmaps_embed_url) {
            mapsIframe.setAttribute('src', s.gmaps_embed_url);
        }
    }

    function init() {
        var settings = MD.getSettings();
        var categories = MD.getCategories();
        var products = MD.getProducts();
        var portfolios = MD.getPortfolios();
        var igPosts = MD.getInstagramPosts(8);
        var waNumber = MD.sanitizeWaNumber(settings.whatsapp_number);
        var igHandle = settings.instagram_handle || '@tanahabangkarpets';
        var hasAnyPriced = products.some(function (p) { return p.has_price; });

        applySettings(settings);

        // Hide global price toggle if no products have prices
        var toggleWrap = document.getElementById('global-buyer-toggle-wrap');
        var catalogHint = document.getElementById('catalog-price-hint');
        if (toggleWrap) toggleWrap.classList.toggle('hidden', !hasAnyPriced);
        if (catalogHint) {
            catalogHint.innerHTML = hasAnyPriced
                ? 'Geser mode harga untuk membandingkan harga satuan dan <strong class="text-slate-800">Harga Reseller (Jual Lagi)</strong>.'
                : 'Pilih koleksi karpet favorit Anda lalu klik <strong class="text-slate-800">Tanya Harga via WA</strong> untuk penawaran ecer maupun grosir reseller.';
        }

        // Render Category Pills
        var pillsWrap = document.getElementById('category-pills');
        if (pillsWrap) {
            var pillsHtml = '<button type="button" data-category-pill="all" class="shrink-0 rounded-full border border-[#050A24] bg-[#050A24] px-4 py-2 text-xs font-bold text-white transition cursor-pointer">Semua (' + products.length + ')</button>';
            categories.forEach(function (cat) {
                pillsHtml += '<button type="button" data-category-pill="' + MD.escapeHtml(cat.slug) + '" class="shrink-0 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-600 hover:border-slate-400 transition cursor-pointer">' + MD.escapeHtml(cat.name) + '</button>';
            });
            pillsWrap.innerHTML = pillsHtml;
        }

        // Render Product Grid
        var gridEl = document.getElementById('catalog-grid');
        if (gridEl) {
            gridEl.innerHTML = products.map(function (p) {
                var detailUrl = MD.pageUrl('product.html?slug=' + encodeURIComponent(p.slug));
                var stockDot = p.stock_status === 'Tersedia' ? 'bg-emerald-500' : (p.stock_status === 'Pre-Order' ? 'bg-amber-500' : 'bg-red-500');
                var stockText = p.stock_status === 'Tersedia' ? 'text-emerald-700' : (p.stock_status === 'Pre-Order' ? 'text-amber-700' : 'text-red-600');
                var searchHay = [p.name, p.category_name, p.material, p.description, p.sku].join(' ');
                var badgeHtml = p.badge
                    ? '<span class="absolute top-2.5 left-2.5 rounded-full bg-[#050A24]/80 backdrop-blur-md px-2.5 py-1 text-[10px] font-bold text-white ring-1 ring-white/15">' + MD.escapeHtml(p.badge) + '</span>'
                    : '';

                var priceBlock = '';
                if (p.has_price) {
                    priceBlock =
                        '<div>' +
                            '<span data-card-mode-tag class="inline-block rounded-full border border-[#DDE5FF] bg-[#F0F4FF] px-2 py-0.5 text-[10px] font-bold text-[#0D25C9]">Harga Eceran / Satuan</span>' +
                            '<div data-card-active-price class="mt-1 text-sm sm:text-base font-extrabold text-[#050A24] tracking-tight">' + MD.formatRupiah(p.price_retail) + ' / ' + MD.escapeHtml(p.unit_label) + '</div>' +
                            '<div class="text-[10px] text-slate-500">Reseller: <strong class="text-slate-700">' + MD.formatRupiah(p.price_reseller) + '</strong></div>' +
                        '</div>' +
                        '<button type="button" data-open-calc="' + p.id + '" ' + (p.stock_status === 'Habis' ? 'disabled' : '') + ' class="w-full rounded-xl bg-[#050A24] py-2.5 px-3 text-xs font-bold text-white hover:bg-[#0000FE] disabled:bg-slate-300 transition cursor-pointer">' +
                            (p.stock_status === 'Habis' ? 'Stok Habis' : 'Hitung & Buat Nota') +
                        '</button>';
                } else {
                    var waUrl = MD.buildProductWaUrl(p, settings);
                    priceBlock =
                        '<div>' +
                            '<span class="inline-block rounded-full border border-[#DDE5FF] bg-[#F0F4FF] px-2 py-0.5 text-[10px] font-bold text-[#0D25C9]">Info Harga &amp; Stok</span>' +
                            '<div class="mt-1 text-sm sm:text-base font-extrabold text-[#050A24] tracking-tight">Hubungi Admin</div>' +
                            '<div class="text-[10px] text-slate-500">Tanya harga ecer &amp; reseller via WA</div>' +
                        '</div>' +
                        (p.stock_status === 'Habis'
                            ? '<button type="button" disabled class="w-full rounded-xl bg-slate-300 py-2.5 px-3 text-xs font-bold text-white">Stok Habis</button>'
                            : '<a href="' + MD.escapeHtml(waUrl) + '" target="_blank" rel="noopener noreferrer" class="flex w-full items-center justify-center rounded-xl bg-[#168A45] py-2.5 px-3 text-xs font-bold text-white hover:bg-[#116E36] transition">Tanya Harga via WA</a>');
                }

                return (
                    '<article data-product-card ' +
                        'data-category="' + MD.escapeHtml(p.category_slug) + '" ' +
                        'data-search="' + MD.escapeHtml(searchHay) + '" ' +
                        'data-has-price="' + (p.has_price ? '1' : '0') + '" ' +
                        'data-price-retail="' + (Number(p.price_retail) || 0) + '" ' +
                        'data-price-reseller="' + (Number(p.price_reseller) || 0) + '" ' +
                        'data-unit-label="' + MD.escapeHtml(p.unit_label) + '" ' +
                        'data-min-reseller="' + (Number(p.min_reseller_qty) || 3) + '" ' +
                        'class="card-modern flex flex-col overflow-hidden rounded-2xl">' +
                        '<a href="' + MD.escapeHtml(detailUrl) + '" class="relative block aspect-[4/5] bg-slate-100 overflow-hidden group">' +
                            '<img src="' + MD.escapeHtml(MD.assetUrl(p.image_path)) + '" alt="' + MD.escapeHtml(p.name) + '" class="h-full w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" />' +
                            badgeHtml +
                        '</a>' +
                        '<div class="flex flex-1 flex-col justify-between p-3.5">' +
                            '<div>' +
                                '<div class="flex items-center justify-between gap-1.5">' +
                                    '<span class="text-[10px] font-bold uppercase tracking-wider text-[#0D25C9] truncate">' + MD.escapeHtml(p.category_name) + '</span>' +
                                    '<span class="inline-flex items-center gap-1 text-[10px] font-semibold shrink-0 ' + stockText + '">' +
                                        '<span class="h-1.5 w-1.5 rounded-full ' + stockDot + '"></span>' +
                                        MD.escapeHtml(p.stock_status) +
                                    '</span>' +
                                '</div>' +
                                '<h3 class="mt-1 text-xs sm:text-sm font-bold text-slate-900 leading-snug line-clamp-2">' +
                                    '<a href="' + MD.escapeHtml(detailUrl) + '" class="hover:text-[#0000FE] transition">' + MD.escapeHtml(p.name) + '</a>' +
                                '</h3>' +
                                '<p class="mt-1 text-[11px] text-slate-500 line-clamp-1">' + MD.escapeHtml(p.thickness) + ' • ' + MD.escapeHtml(p.material) + '</p>' +
                            '</div>' +
                            '<div class="mt-3 pt-2.5 border-t border-slate-100 space-y-2.5">' + priceBlock + '</div>' +
                        '</div>' +
                    '</article>'
                );
            }).join('');
        }

        // Render Portfolio
        var portfolioGrid = document.getElementById('portfolio-grid');
        if (portfolioGrid) {
            portfolioGrid.innerHTML = portfolios.map(function (it) {
                return (
                    '<article data-reveal-item class="card-modern overflow-hidden rounded-2xl">' +
                        '<img src="' + MD.escapeHtml(MD.assetUrl(it.image_path)) + '" alt="' + MD.escapeHtml(it.title) + '" class="h-48 w-full object-cover" loading="lazy" />' +
                        '<div class="p-4">' +
                            '<span class="inline-block rounded-full bg-[#F0F4FF] px-2.5 py-0.5 text-[10px] font-bold text-[#0D25C9]">' + MD.escapeHtml(it.category_label) + '</span>' +
                            '<h3 class="mt-2 text-sm font-bold text-slate-900">' + MD.escapeHtml(it.title) + '</h3>' +
                            '<p class="mt-1 text-xs text-slate-500 leading-relaxed">' + MD.escapeHtml(it.summary) + '</p>' +
                        '</div>' +
                    '</article>'
                );
            }).join('');
        }

        // Render Instagram Gallery (latest 8)
        var igGrid = document.getElementById('ig-gallery-grid');
        if (igGrid) {
            igGrid.innerHTML = igPosts.map(function (post) {
                return (
                    '<a href="' + MD.escapeHtml(post.url) + '" target="_blank" rel="noopener noreferrer" data-reveal-item class="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs">' +
                        '<img src="' + MD.escapeHtml(MD.assetUrl(post.image_path)) + '" alt="Instagram ' + MD.escapeHtml(igHandle) + ' ' + MD.escapeHtml(post.shortcode) + '" class="aspect-square w-full object-cover group-hover:scale-105 transition duration-500" loading="lazy" />' +
                        '<div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#050A24]/90 via-[#050A24]/30 to-transparent p-3 text-white">' +
                            '<div class="text-[10px] font-bold">' + (post.is_video ? 'Video Reels' : 'Foto Produk') + ' • ' + MD.formatDateShort(post.posted_at) + '</div>' +
                        '</div>' +
                    '</a>'
                );
            }).join('');
        }

        // Interactive Catalog State
        var state = {
            category: 'all',
            search: '',
            catalogExpanded: false,
            buyerType: 'retail',
            advisor: { room: 'masjid', size: 'sedang', budget: 'nyaman' }
        };

        var productCards = Array.prototype.slice.call(document.querySelectorAll('[data-product-card]'));
        var categoryPills = Array.prototype.slice.call(document.querySelectorAll('[data-category-pill]'));
        var searchInput = document.getElementById('catalog-search');
        var emptyStateEl = document.getElementById('catalog-empty-state');
        var moreWrapEl = document.getElementById('catalog-more-wrap');
        var showMoreBtn = document.getElementById('catalog-show-more-btn');
        var buyerBtns = Array.prototype.slice.call(document.querySelectorAll('[data-global-buyer-mode]'));

        function getInitialLimit() {
            return root.innerWidth < 768 ? 4 : 8;
        }

        function syncCatalogCards() {
            var q = state.search.trim().toLowerCase();
            var limit = getInitialLimit();
            var matched = [];

            productCards.forEach(function (card) {
                var cat = card.getAttribute('data-category');
                var hay = (card.getAttribute('data-search') || '').toLowerCase();
                var ok = (state.category === 'all' || cat === state.category) && (!q || hay.indexOf(q) !== -1);
                if (ok) matched.push(card);
                else card.classList.add('hidden');

                if (card.getAttribute('data-has-price') === '0') return;
                var activePrice = state.buyerType === 'reseller'
                    ? Number(card.getAttribute('data-price-reseller'))
                    : Number(card.getAttribute('data-price-retail'));
                var unit = card.getAttribute('data-unit-label') || 'm²';
                var minQty = card.getAttribute('data-min-reseller') || '3';
                var priceEl = card.querySelector('[data-card-active-price]');
                var modeTag = card.querySelector('[data-card-mode-tag]');
                if (priceEl) priceEl.textContent = MD.formatRupiah(activePrice) + ' / ' + unit;
                if (modeTag) {
                    if (state.buyerType === 'reseller') {
                        modeTag.textContent = 'Harga Reseller (Min. ' + minQty + ')';
                        modeTag.classList.add('bg-[#FDF8EC]', 'text-[#8B6214]', 'border-[#EBD6A7]');
                        modeTag.classList.remove('bg-[#F0F4FF]', 'text-[#0D25C9]', 'border-[#DDE5FF]');
                    } else {
                        modeTag.textContent = 'Harga Eceran / Satuan';
                        modeTag.classList.remove('bg-[#FDF8EC]', 'text-[#8B6214]', 'border-[#EBD6A7]');
                        modeTag.classList.add('bg-[#F0F4FF]', 'text-[#0D25C9]', 'border-[#DDE5FF]');
                    }
                }
            });

            var showAll = Boolean(q) || state.catalogExpanded;
            matched.forEach(function (card, idx) {
                card.classList.toggle('hidden', !showAll && idx >= limit);
            });

            if (moreWrapEl && showMoreBtn) {
                var hasMore = !q && matched.length > limit;
                moreWrapEl.classList.toggle('hidden', !hasMore);
                if (hasMore) {
                    var rem = matched.length - limit;
                    showMoreBtn.textContent = state.catalogExpanded
                        ? 'Tampilkan Lebih Sedikit'
                        : ('Selengkapnya (+' + rem + ' Koleksi Lainnya)');
                }
            }

            if (emptyStateEl) emptyStateEl.classList.toggle('hidden', matched.length > 0);
        }

        if (showMoreBtn) {
            showMoreBtn.addEventListener('click', function () {
                var wasExp = state.catalogExpanded;
                var limit = getInitialLimit();
                state.catalogExpanded = !state.catalogExpanded;
                syncCatalogCards();
                if (!wasExp && state.catalogExpanded) {
                    var visible = productCards.filter(function (c) { return !c.classList.contains('hidden'); });
                    if (MD.animateCardsReveal) MD.animateCardsReveal(visible.slice(limit));
                }
            });
        }

        categoryPills.forEach(function (pill) {
            pill.addEventListener('click', function () {
                state.category = pill.getAttribute('data-category-pill') || 'all';
                state.catalogExpanded = false;
                categoryPills.forEach(function (btn) {
                    var active = btn === pill;
                    btn.classList.toggle('bg-[#050A24]', active);
                    btn.classList.toggle('text-white', active);
                    btn.classList.toggle('border-[#050A24]', active);
                    btn.classList.toggle('bg-white', !active);
                    btn.classList.toggle('text-slate-600', !active);
                    btn.classList.toggle('border-slate-200', !active);
                });
                syncCatalogCards();
                var visible = productCards.filter(function (c) { return !c.classList.contains('hidden'); });
                if (MD.animateCardsReveal) MD.animateCardsReveal(visible);
            });
        });

        if (searchInput) {
            searchInput.addEventListener('input', function () {
                state.search = searchInput.value;
                syncCatalogCards();
            });
        }

        buyerBtns.forEach(function (btn) {
            btn.addEventListener('click', function () {
                state.buyerType = btn.getAttribute('data-global-buyer-mode') === 'reseller' ? 'reseller' : 'retail';
                buyerBtns.forEach(function (b) {
                    var active = b === btn;
                    b.classList.toggle('bg-[#050A24]', active);
                    b.classList.toggle('text-white', active);
                    b.classList.toggle('shadow-sm', active);
                    b.classList.toggle('text-slate-600', !active);
                });
                syncCatalogCards();
                if (MD.animatePriceFlip) {
                    MD.animatePriceFlip(document.querySelectorAll('[data-product-card]:not(.hidden) [data-card-active-price]'));
                }
                renderAdvisor(true);
            });
        });

        // 3-Step Advisor
        var ROOM_LABELS = { masjid: 'Masjid / Musholla', kantor: 'Kantor / Ruang Rapat', rumah: 'Ruang Tamu / Keluarga', reseller: 'Stok Reseller (Jual Lagi)' };
        var SIZE_LABELS = { kecil: 'Kecil (< 6 m² / Satuan)', sedang: 'Sedang (6 – 20 m²)', besar: 'Besar / Grosir (> 20 m²)' };
        var BUDGET_LABELS = { ekonomis: 'Harga Ekonomis / Grosir', nyaman: 'Nyaman & Tebal', premium: 'Kualitas Impor Premium' };
        var advisorCardsEl = document.getElementById('advisor-cards');
        var advisorSummaryEl = document.getElementById('advisor-summary-text');
        var advisorWaBtn = document.getElementById('advisor-wa-btn');

        function renderAdvisor(animate) {
            if (!advisorCardsEl) return;
            var adv = state.advisor;
            var avail = products.filter(function (p) { return p.stock_status !== 'Habis'; });
            var scored = avail.map(function (p) {
                var tags = p.advisor_tags_json || {};
                var score = 0;
                if ((tags.rooms || []).indexOf(adv.room) !== -1) score += 5;
                if ((tags.sizes || []).indexOf(adv.size) !== -1) score += 2;
                if ((tags.budgets || []).indexOf(adv.budget) !== -1) score += 2;
                return { product: p, score: score };
            }).sort(function (a, b) {
                return b.score - a.score;
            }).slice(0, 3).map(function (x) { return x.product; });

            if (advisorSummaryEl) {
                advisorSummaryEl.textContent = ROOM_LABELS[adv.room] + ' • ' + SIZE_LABELS[adv.size] + ' • ' + BUDGET_LABELS[adv.budget];
            }
            if (advisorWaBtn) {
                var topNames = scored.map(function (p) { return p.name; }).join(', ');
                var msg = [
                    'Halo Admin Marhaba Karpet (Binaan Al-Barkat),',
                    'Saya butuh rekomendasi karpet / daftar harga dengan kebutuhan:',
                    '- Kebutuhan: ' + ROOM_LABELS[adv.room],
                    '- Perkiraan Skala: ' + SIZE_LABELS[adv.size],
                    '- Prioritas: ' + BUDGET_LABELS[adv.budget],
                    '- Pilihan yang menarik di web: ' + topNames,
                    '',
                    'Mohon info stok terbaru & program Free Ongkir ke lokasi saya.'
                ].join('\n');
                advisorWaBtn.href = 'https://wa.me/' + waNumber + '?text=' + encodeURIComponent(msg);
            }

            advisorCardsEl.innerHTML = scored.map(function (p) {
                var price = state.buyerType === 'reseller' ? p.price_reseller : p.price_retail;
                var waUrl = MD.buildProductWaUrl(p, settings);
                return (
                    '<div class="card-modern flex flex-col justify-between rounded-2xl p-3.5">' +
                        '<div class="flex items-start gap-3">' +
                            '<img src="' + MD.escapeHtml(MD.assetUrl(p.image_path)) + '" alt="' + MD.escapeHtml(p.name) + '" class="h-18 w-18 shrink-0 rounded-xl object-cover border border-slate-100" loading="lazy" />' +
                            '<div class="min-w-0">' +
                                '<span class="inline-block rounded-full bg-[#F0F4FF] px-2 py-0.5 text-[10px] font-bold text-[#0D25C9]">' + MD.escapeHtml(p.category_name) + '</span>' +
                                '<h4 class="mt-1 text-sm font-bold text-slate-900 line-clamp-2">' + MD.escapeHtml(p.name) + '</h4>' +
                                '<p class="mt-0.5 text-xs text-slate-500">' + MD.escapeHtml(p.thickness) + ' • ' + MD.escapeHtml(p.material) + '</p>' +
                            '</div>' +
                        '</div>' +
                        '<div class="mt-3 flex items-center justify-between border-t border-slate-100 pt-2.5">' +
                            '<div>' +
                                (p.has_price
                                    ? '<div class="text-sm font-extrabold text-[#050A24]">' + MD.formatRupiah(price) + ' <span class="text-xs font-normal text-slate-500">/ ' + MD.escapeHtml(p.unit_label) + '</span></div>'
                                    : '<div class="text-sm font-extrabold text-[#050A24]">Hubungi Admin</div>') +
                                '<div class="text-[11px] text-emerald-700 font-semibold">Free Ongkir Indonesia</div>' +
                            '</div>' +
                            (p.has_price
                                ? '<button type="button" data-open-calc="' + p.id + '" class="rounded-xl bg-[#050A24] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#0000FE] transition cursor-pointer">Hitung &amp; Pesan</button>'
                                : '<a href="' + MD.escapeHtml(waUrl) + '" target="_blank" rel="noopener noreferrer" class="rounded-xl bg-[#168A45] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#116E36] transition">Tanya Harga via WA</a>') +
                        '</div>' +
                    '</div>'
                );
            }).join('');

            if (animate && MD.animateCardsReveal) MD.animateCardsReveal(advisorCardsEl.children);
        }

        document.querySelectorAll('[data-advisor-step]').forEach(function (btn) {
            btn.addEventListener('click', function () {
                var step = btn.getAttribute('data-advisor-step');
                var val = btn.getAttribute('data-advisor-value');
                if (!step || !val) return;
                state.advisor[step] = val;
                document.querySelectorAll('[data-advisor-step="' + step + '"]').forEach(function (sib) {
                    var active = sib === btn;
                    sib.classList.toggle('bg-[#050A24]', active);
                    sib.classList.toggle('text-white', active);
                    sib.classList.toggle('border-[#050A24]', active);
                    sib.classList.toggle('bg-white', !active);
                    sib.classList.toggle('text-slate-700', !active);
                    sib.classList.toggle('border-slate-200', !active);
                });
                renderAdvisor(true);
            });
        });

        MD.bindCalculator({
            getProducts: function () { return products; },
            getBuyerType: function () { return state.buyerType; }
        });

        syncCatalogCards();
        renderAdvisor(false);
        MD.initAnimations();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})(window);
