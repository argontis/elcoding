/* ==========================================================================
   Marhaba Karpet Demo — A4 Editorial Magazine Lookbook Engine
   Exact JS port of CatalogueController.php + magazine.blade.php
   Includes live theme/layout/price_mode switcher in Studio Toolbar.
   ========================================================================== */
(function (root) {
    'use strict';

    var MD = root.MarhabaDemo;

    function parseBool(val, def) {
        if (val === null || val === undefined || val === '') return def;
        var s = String(val).toLowerCase().trim();
        if (s === '0' || s === 'false' || s === 'off' || s === 'no') return false;
        if (s === '1' || s === 'true' || s === 'on' || s === 'yes') return true;
        return def;
    }

    function parseIdList(params, key) {
        var vals = params.getAll(key).concat(params.getAll(key + '[]'));
        var out = [];
        vals.forEach(function (v) {
            String(v || '').split(',').forEach(function (part) {
                var n = parseInt(part.trim(), 10);
                if (!isNaN(n) && n > 0 && out.indexOf(n) === -1) out.push(n);
            });
        });
        return out;
    }

    function chunkProducts(items, layout) {
        var chunks = [];
        var i;
        if (layout === 'grid') {
            for (i = 0; i < items.length; i += 4) chunks.push(items.slice(i, i + 4));
            return chunks;
        }
        if (layout === 'showcase') {
            for (i = 0; i < items.length; i += 2) chunks.push(items.slice(i, i + 2));
            return chunks;
        }
        // editorial: 1 spotlight + 2 companions (3 items) on opener, then 2x2 grid (4 items)
        chunks.push(items.slice(0, 3));
        var rest = items.slice(3);
        for (i = 0; i < rest.length; i += 4) chunks.push(rest.slice(i, i + 4));
        return chunks;
    }

    MD.buildMagazinePages = function (products, categories, opts) {
        var layout = opts.layout || 'showcase';
        var showCover = opts.show_cover !== false;
        var showToc = opts.show_toc !== false;
        var showBackCover = opts.show_back_cover !== false;

        var pages = [];
        var tocEntries = [];
        var pageNumber = 1;

        if (showCover) pages.push({ type: 'cover', page_number: pageNumber++ });
        var tocPageIndex = null;
        var tocPageNumber = null;
        if (showToc) {
            tocPageIndex = pages.length;
            tocPageNumber = pageNumber++;
            pages.push(null);
        }

        var grouped = {};
        products.forEach(function (p) {
            if (!grouped[p.category_id]) grouped[p.category_id] = [];
            grouped[p.category_id].push(p);
        });

        var chapterNum = 0;
        categories.forEach(function (cat) {
            var catProducts = grouped[cat.id];
            if (!catProducts || !catProducts.length) return;
            chapterNum++;
            var chapterLabel = String(chapterNum).padStart(2, '0');
            tocEntries.push({
                chapter: chapterLabel,
                name: cat.name,
                description: cat.description,
                count: catProducts.length,
                page: pageNumber
            });
            var chunks = chunkProducts(catProducts, layout);
            chunks.forEach(function (chunk, cIdx) {
                pages.push({
                    type: 'category_page',
                    is_opener: cIdx === 0,
                    chapter: chapterLabel,
                    category: cat,
                    items: chunk,
                    page_number: pageNumber++
                });
            });
        });

        if (chapterNum === 0) pages.push({ type: 'empty', page_number: pageNumber++ });
        if (showBackCover) pages.push({ type: 'back_cover', page_number: pageNumber++ });
        if (tocPageIndex !== null) pages[tocPageIndex] = { type: 'toc', page_number: tocPageNumber };

        return { pages: pages, tocEntries: tocEntries };
    };

    function renderPriceBadge(product, priceMode, settings) {
        var waUrl = MD.buildProductWaUrl(product, settings);
        var showRetail = priceMode === 'retail' && Number(product.price_retail) > 0;
        var showReseller = priceMode === 'reseller' && Number(product.price_reseller) > 0;
        var showBoth = priceMode === 'both' && product.has_price;

        if (showBoth) {
            return (
                '<div class="pt-2 border-t flex items-center justify-between gap-2" style="border-color: var(--mag-line);">' +
                    '<div class="space-y-0.5 leading-tight">' +
                        (Number(product.price_retail) > 0 ? '<div class="text-[8.5pt] font-extrabold" style="color: var(--mag-ink);">Ecer: ' + MD.formatRupiah(product.price_retail) + ' <span class="font-normal text-[7.5pt]" style="color: var(--mag-muted);">/ ' + MD.escapeHtml(product.unit_label) + '</span></div>' : '') +
                        (Number(product.price_reseller) > 0 ? '<div class="text-[8pt] font-bold" style="color: var(--mag-gold);">Reseller: ' + MD.formatRupiah(product.price_reseller) + ' <span class="font-normal text-[7pt]" style="color: var(--mag-muted);">/ ' + MD.escapeHtml(product.unit_label) + '</span></div>' : '') +
                    '</div>' +
                    '<a href="' + MD.escapeHtml(waUrl) + '" target="_blank" rel="noopener noreferrer" class="shrink-0 rounded-full bg-[#168A45] px-2.5 py-1 text-[7.5pt] font-bold text-white">Pesan WA</a>' +
                '</div>'
            );
        }
        if (showRetail) {
            return (
                '<div class="pt-2 border-t flex items-center justify-between gap-2" style="border-color: var(--mag-line);">' +
                    '<div class="leading-tight">' +
                        '<div class="text-[7pt] font-bold uppercase tracking-wider" style="color: var(--mag-muted);">Harga Ecer / Proyek</div>' +
                        '<div class="text-[10pt] font-extrabold" style="color: var(--mag-ink);">' + MD.formatRupiah(product.price_retail) + ' <span class="text-[7.5pt] font-normal" style="color: var(--mag-muted);">/ ' + MD.escapeHtml(product.unit_label) + '</span></div>' +
                    '</div>' +
                    '<a href="' + MD.escapeHtml(waUrl) + '" target="_blank" rel="noopener noreferrer" class="shrink-0 rounded-full bg-[#168A45] px-2.5 py-1 text-[7.5pt] font-bold text-white">Pesan WA</a>' +
                '</div>'
            );
        }
        if (showReseller) {
            return (
                '<div class="pt-2 border-t flex items-center justify-between gap-2" style="border-color: var(--mag-line);">' +
                    '<div class="leading-tight">' +
                        '<div class="text-[7pt] font-bold uppercase tracking-wider" style="color: var(--mag-gold);">Harga Reseller (Min. ' + (product.min_reseller_qty || 3) + ')</div>' +
                        '<div class="text-[10pt] font-extrabold" style="color: var(--mag-ink);">' + MD.formatRupiah(product.price_reseller) + ' <span class="text-[7.5pt] font-normal" style="color: var(--mag-muted);">/ ' + MD.escapeHtml(product.unit_label) + '</span></div>' +
                    '</div>' +
                    '<a href="' + MD.escapeHtml(waUrl) + '" target="_blank" rel="noopener noreferrer" class="shrink-0 rounded-full bg-[#168A45] px-2.5 py-1 text-[7.5pt] font-bold text-white">Pesan WA</a>' +
                '</div>'
            );
        }
        return (
            '<div class="pt-2 border-t flex items-center justify-between gap-2" style="border-color: var(--mag-line);">' +
                '<div class="leading-tight">' +
                    '<div class="text-[7pt] font-bold uppercase tracking-wider" style="color: var(--mag-muted);">Info Harga &amp; Grosir</div>' +
                    '<div class="text-[9pt] font-extrabold" style="color: var(--mag-accent);">Hubungi Admin</div>' +
                '</div>' +
                '<a href="' + MD.escapeHtml(waUrl) + '" target="_blank" rel="noopener noreferrer" class="shrink-0 rounded-full bg-[#168A45] px-2.5 py-1 text-[7.5pt] font-bold text-white">Tanya Harga via WA</a>' +
            '</div>'
        );
    }

    function fitPagesToViewport() {
        var stack = document.getElementById('mag-pages-stack');
        if (!stack) return;
        var available = Math.max(280, root.innerWidth - 32);
        var a4Px = 794;
        var scale = available < a4Px ? Math.min(1, available / a4Px) : 1;
        stack.querySelectorAll('.mag-page').forEach(function (p) {
            p.style.zoom = scale < 1 ? String(scale) : '';
        });
    }

    function waitForImagesAndPrint() {
        var imgs = Array.prototype.slice.call(document.querySelectorAll('.mag-page img'));
        Promise.all(imgs.map(function (img) {
            if (img.complete) return Promise.resolve();
            return new Promise(function (resolve) {
                img.addEventListener('load', resolve, { once: true });
                img.addEventListener('error', resolve, { once: true });
            });
        })).then(function () { root.print(); });
    }

    function init() {
        var settings = MD.getSettings();
        var categories = MD.getCategories();
        var allProducts = MD.getProducts();
        var params = new URLSearchParams(root.location.search);

        var defaultEdition = 'Edisi ' + MD.indonesianMonthYear();
        var config = {
            title: (params.get('title') || '').trim() || 'Koleksi Karpet Eksklusif',
            subtitle: (params.get('subtitle') || '').trim() || 'Kurasi Karpet Masjid, Kantor & Permadani Impor Turki & Persia',
            edition: (params.get('edition') || '').trim() || defaultEdition,
            recipient: (params.get('recipient') || '').trim() || null,
            intro_note: (params.get('intro_note') || '').trim() || null,
            theme: ['obsidian', 'ivory', 'emerald'].indexOf(params.get('theme')) !== -1 ? params.get('theme') : 'obsidian',
            layout: ['editorial', 'grid', 'showcase'].indexOf(params.get('layout')) !== -1 ? params.get('layout') : 'showcase',
            price_mode: ['none', 'retail', 'reseller', 'both'].indexOf(params.get('price_mode')) !== -1 ? params.get('price_mode') : 'none',
            show_cover: parseBool(params.get('show_cover'), true),
            show_toc: parseBool(params.get('show_toc'), true),
            show_back_cover: parseBool(params.get('show_back_cover'), true),
            in_stock_only: parseBool(params.get('in_stock_only'), false),
            autoprint: parseBool(params.get('autoprint'), false)
        };

        var catIds = parseIdList(params, 'categories');
        var prodIds = parseIdList(params, 'products');

        var products = allProducts.filter(function (p) {
            if (prodIds.length > 0 && prodIds.indexOf(Number(p.id)) === -1) return false;
            if (prodIds.length === 0 && catIds.length > 0 && catIds.indexOf(Number(p.category_id)) === -1) return false;
            if (config.in_stock_only && p.stock_status === 'Habis') return false;
            return true;
        });

        // Sort matching Laravel query order (category sort_order, product sort_order, id)
        var catOrderMap = {};
        categories.forEach(function (c) { catOrderMap[c.id] = c.sort_order || 0; });
        products.sort(function (a, b) {
            return (catOrderMap[a.category_id] || 0) - (catOrderMap[b.category_id] || 0)
                || (a.sort_order || 0) - (b.sort_order || 0)
                || (a.id || 0) - (b.id || 0);
        });

        var coverProducts = products.slice().sort(function (a, b) {
            return (b.is_featured ? 1 : 0) - (a.is_featured ? 1 : 0)
                || (a.sort_order || 0) - (b.sort_order || 0)
                || (a.id || 0) - (b.id || 0);
        }).slice(0, 3);

        var waNum = MD.sanitizeWaNumber(settings.whatsapp_number);
        var waDisplay = settings.whatsapp_display || '0813 8079 4779';
        var storeName = settings.store_name || 'Marhaba Karpet';
        var logoSrc = MD.assetUrl('images/logo.jpg');
        var showroomImg = MD.assetUrl('images/ig/DRgl__akpe0_1.jpg');

        function render() {
            document.body.setAttribute('data-theme', config.theme);
            document.title = config.title + ' — ' + storeName + ' (Katalog A4)';

            var built = MD.buildMagazinePages(products, categories, config);
            var pages = built.pages;
            var tocEntries = built.tocEntries;

            var titleEl = document.getElementById('mag-bar-title');
            var metaEl = document.getElementById('mag-bar-meta');
            var waEl = document.getElementById('mag-bar-wa');
            if (titleEl) titleEl.textContent = config.title;
            if (metaEl) metaEl.textContent = 'Total ' + pages.length + ' Halaman A4 • ' + products.length + ' Koleksi Produk';
            if (waEl) waEl.href = 'https://wa.me/' + waNum + '?text=' + encodeURIComponent('Halo Admin Marhaba Karpet, saya ingin konsultasi mengenai katalog: ' + config.title + ' (' + config.edition + ').');

            // Highlight quick switcher buttons
            document.querySelectorAll('[data-mag-set-theme]').forEach(function (b) {
                b.classList.toggle('is-active', b.getAttribute('data-mag-set-theme') === config.theme);
            });
            document.querySelectorAll('[data-mag-set-layout]').forEach(function (b) {
                b.classList.toggle('is-active', b.getAttribute('data-mag-set-layout') === config.layout);
            });
            document.querySelectorAll('[data-mag-set-price]').forEach(function (b) {
                b.classList.toggle('is-active', b.getAttribute('data-mag-set-price') === config.price_mode);
            });

            var stack = document.getElementById('mag-pages-stack');
            if (!stack) return;

            stack.innerHTML = pages.map(function (page) {
                var pageStr = String(page.page_number).padStart(2, '0');

                if (page.type === 'cover') {
                    var c0 = coverProducts[0];
                    var c1 = coverProducts[1];
                    var c2 = coverProducts[2];
                    var collageHtml = '';
                    if (c0) {
                        collageHtml =
                            '<div class="grid grid-cols-12 gap-3 h-[126mm]">' +
                                '<div class="' + (c1 ? 'col-span-7' : 'col-span-12') + ' relative overflow-hidden rounded-2xl border" style="border-color: var(--mag-cover-border);">' +
                                    '<img src="' + MD.escapeHtml(MD.assetUrl(c0.image_path)) + '" alt="' + MD.escapeHtml(c0.name) + '" class="h-full w-full object-cover" />' +
                                    '<div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-3.5 text-white">' +
                                        '<div class="text-[8pt] font-bold uppercase tracking-[0.2em] text-[#F6D37A]">Pilihan Utama</div>' +
                                        '<div class="mag-serif text-[12pt] font-semibold leading-snug line-clamp-1">' + MD.escapeHtml(c0.name) + '</div>' +
                                    '</div>' +
                                '</div>' +
                                (c1
                                    ? '<div class="col-span-5 flex flex-col gap-3">' +
                                        '<div class="relative flex-1 overflow-hidden rounded-2xl border" style="border-color: var(--mag-cover-border);">' +
                                            '<img src="' + MD.escapeHtml(MD.assetUrl(c1.image_path)) + '" alt="' + MD.escapeHtml(c1.name) + '" class="h-full w-full object-cover" />' +
                                            '<div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-2.5 text-white">' +
                                                '<div class="text-[8.5pt] font-bold leading-tight line-clamp-1">' + MD.escapeHtml(c1.name) + '</div>' +
                                            '</div>' +
                                        '</div>' +
                                        (c2
                                            ? '<div class="relative flex-1 overflow-hidden rounded-2xl border" style="border-color: var(--mag-cover-border);">' +
                                                '<img src="' + MD.escapeHtml(MD.assetUrl(c2.image_path)) + '" alt="' + MD.escapeHtml(c2.name) + '" class="h-full w-full object-cover" />' +
                                                '<div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-2.5 text-white">' +
                                                    '<div class="text-[8.5pt] font-bold leading-tight line-clamp-1">' + MD.escapeHtml(c2.name) + '</div>' +
                                                '</div>' +
                                            '</div>'
                                            : '') +
                                    '</div>'
                                    : '') +
                            '</div>';
                    }

                    return (
                        '<article class="mag-page mag-cover-surface flex flex-col justify-between p-[14mm]">' +
                            '<div class="pointer-events-none absolute inset-[8mm] border" style="border-color: var(--mag-cover-border);"></div>' +
                            '<div class="relative z-10 flex items-center justify-between gap-4 border-b pb-4" style="border-color: var(--mag-cover-border);">' +
                                '<div class="flex items-center gap-3">' +
                                    '<img src="' + MD.escapeHtml(logoSrc) + '" alt="Marhaba Karpet" class="h-11 w-11 rounded-xl object-cover ring-1" />' +
                                    '<div class="leading-tight">' +
                                        '<div class="text-[11px] font-extrabold uppercase tracking-[0.26em]" style="color: var(--mag-gold-soft);">' + MD.escapeHtml(storeName.toUpperCase()) + '</div>' +
                                        '<div class="text-[10px] tracking-[0.18em] uppercase" style="color: var(--mag-cover-muted);">Binaan Al-Barkat &bull; Tanah Abang, Jakarta</div>' +
                                    '</div>' +
                                '</div>' +
                                '<div class="rounded-full border px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.2em]" style="border-color: var(--mag-cover-border); background: var(--mag-cover-panel); color: var(--mag-gold-soft);">' + MD.escapeHtml(config.edition) + '</div>' +
                            '</div>' +
                            '<div class="relative z-10 my-auto py-4 space-y-5">' +
                                '<div class="space-y-3">' +
                                    '<div class="text-[10px] font-bold uppercase tracking-[0.28em]" style="color: var(--mag-gold-soft);">Katalog Resmi &bull; Lookbook Koleksi</div>' +
                                    '<h1 class="mag-serif text-[36pt] font-semibold leading-[1.06] tracking-tight">' + MD.escapeHtml(config.title) + '</h1>' +
                                    '<div class="h-[2px] w-28 mag-gold-rule"></div>' +
                                    '<p class="text-[11pt] leading-relaxed max-w-[145mm]" style="color: var(--mag-cover-muted);">' + MD.escapeHtml(config.subtitle) + '</p>' +
                                    (config.recipient
                                        ? '<div class="inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-[10pt]" style="border-color: var(--mag-cover-border); background: var(--mag-cover-panel);"><span class="uppercase tracking-wider text-[8.5pt] font-bold" style="color: var(--mag-gold-soft);">Disiapkan Khusus Untuk:</span><strong>' + MD.escapeHtml(config.recipient) + '</strong></div>'
                                        : '') +
                                '</div>' +
                                collageHtml +
                            '</div>' +
                            '<div class="relative z-10 flex items-center justify-between gap-4 border-t pt-3.5 text-[8.5pt]" style="border-color: var(--mag-cover-border); color: var(--mag-cover-muted);">' +
                                '<div class="font-semibold">Impor Turki &amp; Persia &bull; Gratis Obras &amp; Setting &bull; <span style="color: var(--mag-gold-soft);">Free Ongkir Seluruh Indonesia</span></div>' +
                                '<div class="text-right font-bold" style="color: var(--mag-cover-text);">WA ' + MD.escapeHtml(waDisplay) + ' &bull; ' + MD.escapeHtml(settings.domain_primary || '') + '</div>' +
                            '</div>' +
                        '</article>'
                    );
                }

                if (page.type === 'toc') {
                    var introText = config.intro_note ||
                        ('Selamat datang di edisi kurasi resmi ' + storeName + ' (Binaan Al-Barkat). Setiap koleksi kami hadirkan langsung dari showroom pusat di Tanah Abang, mengutamakan kerapatan benang, kenyamanan sujud, serta ketahanan motif untuk masjid, musholla kantor, hunian, maupun mitra reseller di seluruh Nusantara.');
                    var tocHtml = tocEntries.map(function (entry) {
                        return (
                            '<div class="space-y-0.5">' +
                                '<div class="flex items-baseline">' +
                                    '<span class="mag-serif text-[13pt] font-semibold mr-2.5" style="color: var(--mag-gold);">' + MD.escapeHtml(entry.chapter) + '</span>' +
                                    '<span class="text-[11pt] font-extrabold" style="color: var(--mag-ink);">' + MD.escapeHtml(entry.name) + '</span>' +
                                    '<span class="mag-dotted-leader"></span>' +
                                    '<span class="text-[8.5pt] font-semibold mr-2" style="color: var(--mag-muted);">' + entry.count + ' produk</span>' +
                                    '<span class="mag-serif text-[12pt] font-bold" style="color: var(--mag-accent);">Hal. ' + String(entry.page).padStart(2, '0') + '</span>' +
                                '</div>' +
                                (entry.description ? '<p class="pl-8 text-[8pt] leading-snug line-clamp-1" style="color: var(--mag-muted);">' + MD.escapeHtml(entry.description) + '</p>' : '') +
                            '</div>'
                        );
                    }).join('') || '<p class="text-[9.5pt]" style="color: var(--mag-muted);">Belum ada kategori produk terpilih.</p>';

                    return (
                        '<article class="mag-page flex flex-col justify-between p-[14mm]">' +
                            '<div class="flex items-center justify-between border-b pb-2.5 text-[8pt] uppercase tracking-[0.2em]" style="border-color: var(--mag-line); color: var(--mag-muted);">' +
                                '<span class="font-bold" style="color: var(--mag-accent);">' + MD.escapeHtml(storeName.toUpperCase()) + ' &mdash; KATALOG KOLEKSI</span>' +
                                '<span>' + MD.escapeHtml(config.edition) + '</span>' +
                            '</div>' +
                            '<div class="my-auto grid grid-cols-12 gap-8 py-4 items-stretch">' +
                                '<div class="col-span-5 flex flex-col justify-between space-y-5 border-r pr-6" style="border-color: var(--mag-line);">' +
                                    '<div class="space-y-3">' +
                                        '<div class="text-[8.5pt] font-extrabold uppercase tracking-[0.24em]" style="color: var(--mag-gold);">Kata Pengantar Kurator</div>' +
                                        '<h2 class="mag-serif text-[22pt] font-semibold leading-tight">Kualitas Showroom Pusat dalam Setiap Helai.</h2>' +
                                        '<div class="h-[2px] w-16 mag-gold-rule"></div>' +
                                        '<p class="text-[9.5pt] leading-[1.65]" style="color: var(--mag-muted);">' + MD.escapeHtml(introText) + '</p>' +
                                    '</div>' +
                                    '<div class="rounded-2xl border p-4 space-y-2.5 text-[8.5pt]" style="border-color: var(--mag-line); background: var(--mag-card-bg);">' +
                                        '<div class="text-[8pt] font-extrabold uppercase tracking-[0.2em]" style="color: var(--mag-accent);">Keunggulan Layanan Kami</div>' +
                                        '<ul class="space-y-1.5" style="color: var(--mag-ink);">' +
                                            '<li><strong>&bull; Binaan Al-Barkat:</strong> Fokus melayani mitra reseller &amp; proyek masjid.</li>' +
                                            '<li><strong>&bull; Hanya 1 Showroom Pusat:</strong> Jl. K.H. Mas Mansyur No.24, Tanah Abang.</li>' +
                                            '<li><strong>&bull; Jam Buka:</strong> ' + MD.escapeHtml(settings.operating_hours || '06.00 – 20.00 WIB') + ' Setiap Hari.</li>' +
                                            '<li><strong>&bull; Gratis Layanan:</strong> Obras, setting ruangan &amp; Free Ongkir se-Indonesia.</li>' +
                                        '</ul>' +
                                    '</div>' +
                                '</div>' +
                                '<div class="col-span-7 flex flex-col justify-between space-y-5">' +
                                    '<div class="space-y-3">' +
                                        '<div class="text-[8.5pt] font-extrabold uppercase tracking-[0.24em]" style="color: var(--mag-gold);">Indeks Edisi</div>' +
                                        '<h2 class="mag-serif text-[24pt] font-semibold leading-none">Daftar Isi</h2>' +
                                        '<div class="pt-2 space-y-3.5">' + tocHtml + '</div>' +
                                    '</div>' +
                                    '<div class="relative h-[68mm] overflow-hidden rounded-2xl border" style="border-color: var(--mag-line);">' +
                                        '<img src="' + MD.escapeHtml(showroomImg) + '" alt="Showroom Marhaba Karpet" class="h-full w-full object-cover" />' +
                                        '<div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-3.5 text-white flex items-end justify-between">' +
                                            '<div>' +
                                                '<div class="text-[7.5pt] font-bold uppercase tracking-[0.2em] text-[#F6D37A]">Showroom Pusat Tanah Abang</div>' +
                                                '<div class="mag-serif text-[11pt] font-semibold">Stok Roll &amp; Permadani Siap Kirim Seluruh Indonesia</div>' +
                                            '</div>' +
                                            '<span class="text-[8pt] font-bold text-white/90">' + products.length + ' Koleksi</span>' +
                                        '</div>' +
                                    '</div>' +
                                '</div>' +
                            '</div>' +
                            '<div class="flex items-center justify-between border-t pt-2.5 text-[8pt]" style="border-color: var(--mag-line); color: var(--mag-muted);">' +
                                '<span>' + MD.escapeHtml(settings.domain_primary || '') + ' &bull; WhatsApp ' + MD.escapeHtml(waDisplay) + ' &bull; IG ' + MD.escapeHtml(settings.instagram_handle || '') + '</span>' +
                                '<span class="font-extrabold" style="color: var(--mag-ink);">Hal. ' + pageStr + '</span>' +
                            '</div>' +
                        '</article>'
                    );
                }

                if (page.type === 'category_page') {
                    var cat = page.category;
                    var items = page.items;
                    var isOpener = page.is_opener;
                    var bodyHtml = '';

                    if (config.layout === 'editorial' && isOpener) {
                        var spot = items[0];
                        var comps = items.slice(1);
                        bodyHtml = '<div class="h-full flex flex-col gap-3.5">';
                        if (spot) {
                            bodyHtml +=
                                '<div class="grid grid-cols-12 overflow-hidden rounded-2xl border shadow-xs ' + (comps.length === 0 ? 'h-[165mm]' : 'h-[104mm]') + '" style="border-color: var(--mag-line); background: var(--mag-card-bg);">' +
                                    '<div class="col-span-6 relative overflow-hidden bg-slate-100">' +
                                        '<img src="' + MD.escapeHtml(MD.assetUrl(spot.image_path)) + '" alt="' + MD.escapeHtml(spot.name) + '" class="h-full w-full object-cover" />' +
                                        (spot.badge ? '<span class="absolute top-3 left-3 rounded-full px-2.5 py-0.5 text-[7.5pt] font-bold uppercase tracking-wider text-white" style="background: var(--mag-cover-bg);">' + MD.escapeHtml(spot.badge) + '</span>' : '') +
                                    '</div>' +
                                    '<div class="col-span-6 p-5 flex flex-col justify-between">' +
                                        '<div class="space-y-2">' +
                                            '<div class="flex items-center justify-between gap-2 text-[7.5pt] font-bold uppercase tracking-wider">' +
                                                '<span style="color: var(--mag-accent);">' + MD.escapeHtml(spot.sku) + '</span>' +
                                                '<span class="' + (spot.stock_status === 'Tersedia' ? 'text-emerald-700' : 'text-amber-700') + '">&bull; ' + MD.escapeHtml(spot.stock_status) + '</span>' +
                                            '</div>' +
                                            '<h3 class="mag-serif text-[16pt] font-semibold leading-tight line-clamp-2">' + MD.escapeHtml(spot.name) + '</h3>' +
                                            '<div class="h-[1.5px] w-12 mag-gold-rule"></div>' +
                                            '<p class="text-[8.5pt] leading-relaxed line-clamp-3" style="color: var(--mag-muted);">' + MD.escapeHtml(spot.description) + '</p>' +
                                            '<div class="grid grid-cols-2 gap-x-3 gap-y-1 pt-1 text-[8pt] border-t" style="border-color: var(--mag-line);">' +
                                                '<div><span style="color: var(--mag-muted);">Ketebalan:</span> <strong>' + MD.escapeHtml(spot.thickness) + '</strong></div>' +
                                                '<div><span style="color: var(--mag-muted);">Satuan:</span> <strong>/ ' + MD.escapeHtml(spot.unit_label) + '</strong></div>' +
                                                '<div class="col-span-2 truncate"><span style="color: var(--mag-muted);">Bahan:</span> <strong>' + MD.escapeHtml(spot.material) + '</strong></div>' +
                                                '<div class="col-span-2 truncate"><span style="color: var(--mag-muted);">Asal:</span> <strong>' + MD.escapeHtml(spot.origin) + '</strong></div>' +
                                            '</div>' +
                                        '</div>' +
                                        renderPriceBadge(spot, config.price_mode, settings) +
                                    '</div>' +
                                '</div>';
                        }
                        if (comps.length > 0) {
                            bodyHtml += '<div class="grid grid-cols-2 gap-3.5 flex-1">' + comps.map(function (prod) {
                                return (
                                    '<div class="flex flex-col overflow-hidden rounded-2xl border shadow-xs h-[116mm]" style="border-color: var(--mag-line); background: var(--mag-card-bg);">' +
                                        '<div class="relative h-[58mm] overflow-hidden bg-slate-100 shrink-0">' +
                                            '<img src="' + MD.escapeHtml(MD.assetUrl(prod.image_path)) + '" alt="' + MD.escapeHtml(prod.name) + '" class="h-full w-full object-cover" />' +
                                            (prod.badge ? '<span class="absolute top-2.5 left-2.5 rounded-full px-2 py-0.5 text-[7pt] font-bold text-white" style="background: rgba(5,10,36,0.82);">' + MD.escapeHtml(prod.badge) + '</span>' : '') +
                                        '</div>' +
                                        '<div class="flex-1 p-3.5 flex flex-col justify-between">' +
                                            '<div class="space-y-1">' +
                                                '<div class="flex items-center justify-between text-[7.5pt] font-bold"><span style="color: var(--mag-accent);">' + MD.escapeHtml(prod.sku) + '</span><span class="' + (prod.stock_status === 'Tersedia' ? 'text-emerald-700' : 'text-amber-700') + '">' + MD.escapeHtml(prod.stock_status) + '</span></div>' +
                                                '<h3 class="mag-serif text-[12pt] font-semibold leading-snug line-clamp-2">' + MD.escapeHtml(prod.name) + '</h3>' +
                                                '<p class="text-[8pt] line-clamp-1" style="color: var(--mag-muted);">' + MD.escapeHtml(prod.thickness) + ' &bull; ' + MD.escapeHtml(prod.material) + '</p>' +
                                                '<p class="text-[8pt] leading-snug line-clamp-2" style="color: var(--mag-muted);">' + MD.escapeHtml(prod.description) + '</p>' +
                                            '</div>' +
                                            renderPriceBadge(prod, config.price_mode, settings) +
                                        '</div>' +
                                    '</div>'
                                );
                            }).join('') + '</div>';
                        }
                        bodyHtml += '</div>';
                    } else if (config.layout === 'showcase') {
                        bodyHtml = '<div class="h-full flex flex-col gap-4 justify-start">' + items.map(function (prod, idx) {
                            return (
                                '<div class="grid grid-cols-12 overflow-hidden rounded-2xl border shadow-xs ' + (isOpener ? 'h-[108mm]' : 'h-[120mm]') + '" style="border-color: var(--mag-line); background: var(--mag-card-bg);">' +
                                    '<div class="col-span-6 relative overflow-hidden bg-slate-100 ' + (idx % 2 === 1 ? 'order-2' : '') + '">' +
                                        '<img src="' + MD.escapeHtml(MD.assetUrl(prod.image_path)) + '" alt="' + MD.escapeHtml(prod.name) + '" class="h-full w-full object-cover" />' +
                                        (prod.badge ? '<span class="absolute top-3 left-3 rounded-full px-2.5 py-0.5 text-[7.5pt] font-bold text-white" style="background: rgba(5,10,36,0.82);">' + MD.escapeHtml(prod.badge) + '</span>' : '') +
                                    '</div>' +
                                    '<div class="col-span-6 p-5 flex flex-col justify-between ' + (idx % 2 === 1 ? 'order-1' : '') + '">' +
                                        '<div class="space-y-2">' +
                                            '<div class="flex items-center justify-between text-[7.5pt] font-bold uppercase tracking-wider"><span style="color: var(--mag-accent);">' + MD.escapeHtml(prod.sku) + '</span><span class="' + (prod.stock_status === 'Tersedia' ? 'text-emerald-700' : 'text-amber-700') + '">&bull; ' + MD.escapeHtml(prod.stock_status) + '</span></div>' +
                                            '<h3 class="mag-serif text-[16pt] font-semibold leading-tight line-clamp-2">' + MD.escapeHtml(prod.name) + '</h3>' +
                                            '<div class="h-[1.5px] w-12 mag-gold-rule"></div>' +
                                            '<p class="text-[8.5pt] leading-relaxed line-clamp-3" style="color: var(--mag-muted);">' + MD.escapeHtml(prod.description) + '</p>' +
                                            '<div class="grid grid-cols-2 gap-x-3 gap-y-1 pt-1.5 text-[8pt] border-t" style="border-color: var(--mag-line);">' +
                                                '<div><span style="color: var(--mag-muted);">Tebal:</span> <strong>' + MD.escapeHtml(prod.thickness) + '</strong></div>' +
                                                '<div><span style="color: var(--mag-muted);">Satuan:</span> <strong>/ ' + MD.escapeHtml(prod.unit_label) + '</strong></div>' +
                                                '<div class="col-span-2 truncate"><span style="color: var(--mag-muted);">Bahan:</span> <strong>' + MD.escapeHtml(prod.material) + '</strong></div>' +
                                                '<div class="col-span-2 truncate"><span style="color: var(--mag-muted);">Asal:</span> <strong>' + MD.escapeHtml(prod.origin) + '</strong></div>' +
                                            '</div>' +
                                        '</div>' +
                                        renderPriceBadge(prod, config.price_mode, settings) +
                                    '</div>' +
                                '</div>'
                            );
                        }).join('') + '</div>';
                    } else {
                        bodyHtml = '<div class="grid grid-cols-2 gap-3.5 h-full content-start">' + items.map(function (prod) {
                            return (
                                '<div class="flex flex-col overflow-hidden rounded-2xl border shadow-xs ' + (isOpener ? 'h-[112mm]' : 'h-[124mm]') + '" style="border-color: var(--mag-line); background: var(--mag-card-bg);">' +
                                    '<div class="relative ' + (isOpener ? 'h-[56mm]' : 'h-[66mm]') + ' overflow-hidden bg-slate-100 shrink-0">' +
                                        '<img src="' + MD.escapeHtml(MD.assetUrl(prod.image_path)) + '" alt="' + MD.escapeHtml(prod.name) + '" class="h-full w-full object-cover" />' +
                                        (prod.badge ? '<span class="absolute top-2.5 left-2.5 rounded-full px-2 py-0.5 text-[7pt] font-bold text-white" style="background: rgba(5,10,36,0.82);">' + MD.escapeHtml(prod.badge) + '</span>' : '') +
                                    '</div>' +
                                    '<div class="flex-1 p-3.5 flex flex-col justify-between">' +
                                        '<div class="space-y-1">' +
                                            '<div class="flex items-center justify-between text-[7.5pt] font-bold"><span style="color: var(--mag-accent);">' + MD.escapeHtml(prod.sku) + '</span><span class="' + (prod.stock_status === 'Tersedia' ? 'text-emerald-700' : 'text-amber-700') + '">' + MD.escapeHtml(prod.stock_status) + '</span></div>' +
                                            '<h3 class="mag-serif text-[12pt] font-semibold leading-snug line-clamp-2">' + MD.escapeHtml(prod.name) + '</h3>' +
                                            '<p class="text-[8pt] line-clamp-1" style="color: var(--mag-muted);">' + MD.escapeHtml(prod.thickness) + ' &bull; ' + MD.escapeHtml(prod.material) + '</p>' +
                                            '<p class="text-[8pt] leading-snug line-clamp-2" style="color: var(--mag-muted);">' + MD.escapeHtml(prod.description) + '</p>' +
                                        '</div>' +
                                        renderPriceBadge(prod, config.price_mode, settings) +
                                    '</div>' +
                                '</div>'
                            );
                        }).join('') + '</div>';
                    }

                    return (
                        '<article class="mag-page flex flex-col justify-between p-[13mm]">' +
                            '<div class="space-y-3">' +
                                '<div class="flex items-center justify-between border-b pb-2 text-[8pt] uppercase tracking-[0.2em]" style="border-color: var(--mag-line); color: var(--mag-muted);">' +
                                    '<span class="font-bold" style="color: var(--mag-accent);">BAB ' + MD.escapeHtml(page.chapter) + ' &bull; ' + MD.escapeHtml(cat.name.toUpperCase()) + '</span>' +
                                    '<span>' + MD.escapeHtml(storeName) + ' &bull; ' + MD.escapeHtml(config.edition) + '</span>' +
                                '</div>' +
                                (isOpener
                                    ? '<div class="flex items-end justify-between gap-4 pb-1">' +
                                        '<div class="space-y-1 max-w-[140mm]">' +
                                            '<div class="text-[8pt] font-extrabold uppercase tracking-[0.24em]" style="color: var(--mag-gold);">Koleksi Bab ' + MD.escapeHtml(page.chapter) + '</div>' +
                                            '<h2 class="mag-serif text-[23pt] font-semibold leading-none">' + MD.escapeHtml(cat.name) + '</h2>' +
                                            (cat.description ? '<p class="text-[9pt] leading-snug line-clamp-2" style="color: var(--mag-muted);">' + MD.escapeHtml(cat.description) + '</p>' : '') +
                                        '</div>' +
                                        '<div class="h-[2px] w-24 shrink-0 mag-gold-rule mb-2"></div>' +
                                    '</div>'
                                    : '') +
                            '</div>' +
                            '<div class="flex-1 py-3 flex flex-col justify-center">' + bodyHtml + '</div>' +
                            '<div class="flex items-center justify-between border-t pt-2 text-[8pt]" style="border-color: var(--mag-line); color: var(--mag-muted);">' +
                                '<span>' + MD.escapeHtml(settings.domain_primary || '') + ' &bull; WA ' + MD.escapeHtml(waDisplay) + ' &bull; Free Ongkir Seluruh Indonesia</span>' +
                                '<span class="font-extrabold" style="color: var(--mag-ink);">Hal. ' + pageStr + '</span>' +
                            '</div>' +
                        '</article>'
                    );
                }

                if (page.type === 'empty') {
                    return (
                        '<article class="mag-page flex flex-col items-center justify-center p-[18mm] text-center space-y-4">' +
                            '<h2 class="mag-serif text-[24pt] font-semibold">Belum Ada Produk Terpilih</h2>' +
                            '<p class="text-[10pt] max-w-md" style="color: var(--mag-muted);">Silakan kembali ke Generator Katalog Majalah dan pilih minimal satu produk untuk diterbitkan.</p>' +
                        '</article>'
                    );
                }

                return (
                    '<article class="mag-page mag-cover-surface flex flex-col justify-between p-[16mm]">' +
                        '<div class="pointer-events-none absolute inset-[8mm] border" style="border-color: var(--mag-cover-border);"></div>' +
                        '<div class="relative z-10 flex items-center justify-between border-b pb-4" style="border-color: var(--mag-cover-border);">' +
                            '<div class="flex items-center gap-3">' +
                                '<img src="' + MD.escapeHtml(logoSrc) + '" alt="Marhaba Karpet" class="h-11 w-11 rounded-xl object-cover" />' +
                                '<div>' +
                                    '<div class="text-[11px] font-extrabold uppercase tracking-[0.24em]" style="color: var(--mag-gold-soft);">' + MD.escapeHtml(storeName.toUpperCase()) + '</div>' +
                                    '<div class="text-[10px] tracking-[0.16em] uppercase" style="color: var(--mag-cover-muted);">Reseller &amp; Distributor Karpet Impor</div>' +
                                '</div>' +
                            '</div>' +
                            '<div class="text-right text-[9pt] font-bold" style="color: var(--mag-gold-soft);">' + MD.escapeHtml(config.edition) + '</div>' +
                        '</div>' +
                        '<div class="relative z-10 my-auto space-y-6">' +
                            '<div class="space-y-3 max-w-[155mm]">' +
                                '<div class="text-[9pt] font-bold uppercase tracking-[0.28em]" style="color: var(--mag-gold-soft);">Konsultasi, Pemesanan &amp; Kemitraan Reseller</div>' +
                                '<h2 class="mag-serif text-[30pt] font-semibold leading-[1.1]">Siap Membantu Kebutuhan Karpet Masjid, Kantor &amp; Reseller Anda.</h2>' +
                                '<div class="h-[2px] w-24 mag-gold-rule"></div>' +
                                '<p class="text-[10pt] leading-relaxed" style="color: var(--mag-cover-muted);">' + MD.escapeHtml(settings.store_profile || '') + '</p>' +
                            '</div>' +
                            '<div class="grid grid-cols-2 gap-4">' +
                                '<div class="rounded-2xl border p-5 space-y-2" style="border-color: var(--mag-cover-border); background: var(--mag-cover-panel);">' +
                                    '<div class="text-[8.5pt] font-extrabold uppercase tracking-[0.2em]" style="color: var(--mag-gold-soft);">Showroom Pusat (Satu-Satunya)</div>' +
                                    '<div class="text-[10pt] font-bold">' + MD.escapeHtml(settings.branch_policy || '') + '</div>' +
                                    '<p class="text-[9pt] leading-relaxed" style="color: var(--mag-cover-muted);">' + MD.escapeHtml(settings.address || '') + '</p>' +
                                    '<div class="text-[9pt] pt-1"><strong>Jam Buka:</strong> ' + MD.escapeHtml(settings.operating_hours || '') + '</div>' +
                                '</div>' +
                                '<div class="rounded-2xl border p-5 space-y-2" style="border-color: var(--mag-cover-border); background: var(--mag-cover-panel);">' +
                                    '<div class="text-[8.5pt] font-extrabold uppercase tracking-[0.2em]" style="color: var(--mag-gold-soft);">Kontak Resmi &amp; Pemesanan</div>' +
                                    '<div class="mag-serif text-[18pt] font-bold">' + MD.escapeHtml(waDisplay) + '</div>' +
                                    '<div class="text-[9pt]" style="color: var(--mag-cover-muted);">' +
                                        '<div>Website: <strong style="color: var(--mag-cover-text);">' + MD.escapeHtml(settings.domain_primary || '') + '</strong> / ' + MD.escapeHtml(settings.domain_secondary || '') + '</div>' +
                                        '<div>Instagram: <strong style="color: var(--mag-cover-text);">' + MD.escapeHtml(settings.instagram_handle || '') + '</strong></div>' +
                                    '</div>' +
                                    '<div class="pt-1.5"><span class="inline-block rounded-full bg-[#168A45] px-3 py-1 text-[8.5pt] font-extrabold text-white">FREE ONGKIR SELURUH INDONESIA</span></div>' +
                                '</div>' +
                            '</div>' +
                        '</div>' +
                        '<div class="relative z-10 flex items-center justify-between border-t pt-4 text-[8.5pt]" style="border-color: var(--mag-cover-border); color: var(--mag-cover-muted);">' +
                            '<span>&copy; ' + new Date().getFullYear() + ' ' + MD.escapeHtml(storeName) + ' &bull; Binaan Al-Barkat</span>' +
                            '<span class="font-bold" style="color: var(--mag-gold-soft);">Hal. ' + pageStr + '</span>' +
                        '</div>' +
                    '</article>'
                );
            }).join('');

            fitPagesToViewport();
        }

        // Quick switcher bindings in studio toolbar
        document.querySelectorAll('[data-mag-set-theme]').forEach(function (btn) {
            btn.addEventListener('click', function () {
                config.theme = btn.getAttribute('data-mag-set-theme');
                render();
            });
        });
        document.querySelectorAll('[data-mag-set-layout]').forEach(function (btn) {
            btn.addEventListener('click', function () {
                config.layout = btn.getAttribute('data-mag-set-layout');
                render();
            });
        });
        document.querySelectorAll('[data-mag-set-price]').forEach(function (btn) {
            btn.addEventListener('click', function () {
                config.price_mode = btn.getAttribute('data-mag-set-price');
                render();
            });
        });

        var printBtn = document.getElementById('mag-print-btn');
        if (printBtn) printBtn.addEventListener('click', waitForImagesAndPrint);

        var copyBtn = document.getElementById('mag-copy-url-btn');
        if (copyBtn) {
            copyBtn.addEventListener('click', function () {
                var p = new URLSearchParams(root.location.search);
                p.set('theme', config.theme);
                p.set('layout', config.layout);
                p.set('price_mode', config.price_mode);
                p.delete('autoprint');
                var url = root.location.href.split('?')[0] + '?' + p.toString();
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    navigator.clipboard.writeText(url).then(function () {
                        MD.toast('Link katalog majalah disalin!', 'success');
                    }).catch(function () {
                        root.prompt('Salin tautan katalog ini:', url);
                    });
                } else {
                    root.prompt('Salin tautan katalog ini:', url);
                }
            });
        }

        root.addEventListener('resize', fitPagesToViewport);
        render();

        if (config.autoprint) {
            root.addEventListener('load', function () {
                setTimeout(waitForImagesAndPrint, 300);
            });
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})(window);
