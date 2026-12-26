/* Pesantrends Demo — Artikel & Panduan */
(function () {
    'use strict';

    window.PesantrendsDemo = window.PesantrendsDemo || {};
    var PD = window.PesantrendsDemo;
    PD.pages = PD.pages || {};

    function renderArticleCard(a) {
        return '' +
            '<article class="group card-shadow flex flex-col overflow-hidden rounded-2xl border border-forest-100 bg-white transition duration-300 hover:-translate-y-1 hover:border-forest-200">' +
            '  <a href="#/artikel/' + PD.escapeHtml(a.slug) + '" class="block aspect-video overflow-hidden bg-forest-50"><img src="' + PD.escapeHtml(a.image) + '" alt="' + PD.escapeHtml(a.title) + '" class="h-full w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy"></a>' +
            '  <div class="flex flex-1 flex-col p-5">' +
            '    <span class="self-start rounded-full bg-forest-50 px-2.5 py-1 text-xs font-bold text-forest-800">' + PD.escapeHtml(a.category) + '</span>' +
            '    <a href="#/artikel/' + PD.escapeHtml(a.slug) + '" class="mt-3"><h3 class="line-clamp-2 text-base font-extrabold leading-snug text-ink transition group-hover:text-forest-700">' + PD.escapeHtml(a.title) + '</h3></a>' +
            '    <p class="mt-2 line-clamp-2 text-sm leading-relaxed text-ink-soft">' + PD.escapeHtml(a.excerpt) + '</p>' +
            '    <a href="#/artikel/' + PD.escapeHtml(a.slug) + '" class="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-bold text-forest-900"><span>Baca Selengkapnya</span>' + PD.icon('arrow-right', 'h-4 w-4 transition-transform group-hover:translate-x-1') + '</a>' +
            '  </div>' +
            '</article>';
    }

    PD.pages.articlesIndex = function (params, query) {
        var state = PD.store.get();
        var q = String(query.q || '').trim().toLowerCase();
        var cat = query.kategori || '';
        var categories = [];
        state.articles.forEach(function (a) { if (categories.indexOf(a.category) === -1) categories.push(a.category); });

        var filtered = state.articles.filter(function (a) {
            if (cat && a.category !== cat) return false;
            if (q && (a.title + ' ' + a.excerpt + ' ' + a.category).toLowerCase().indexOf(q) === -1) return false;
            return true;
        });
        var popular = state.articles.slice().sort(function (a, b) { return b.views - a.views; }).slice(0, 4);

        return {
            title: 'Artikel & Panduan — Pesantrends',
            html: '' +
                '<section class="bg-linear-to-br from-forest-800 to-forest-950 pb-8 pt-6 text-white sm:pb-10 sm:pt-8">' +
                '  <div class="container-app">' +
                '    <div class="flex flex-wrap items-center gap-3">' +
                '      <a href="#/" class="inline-flex items-center gap-1.5 text-sm font-semibold text-white/80 hover:text-white">' + PD.icon('home', 'h-4 w-4') + '<span>Beranda</span></a>' +
                '      <span class="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-gold-300">' + PD.icon('newspaper', 'h-3.5 w-3.5') + 'Belajar dari Para Ahli</span>' +
                '    </div>' +
                '    <h1 class="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">Artikel &amp; Panduan</h1>' +
                '    <p class="mt-2 text-sm text-white/80">Tips dan panduan pendidikan Islam untuk keluarga Anda.</p>' +
                '  </div>' +
                '</section>' +
                '<section class="bg-cream-50 py-10 sm:py-14"><div class="container-app">' +
                '  <div class="flex flex-wrap items-center justify-between gap-4">' +
                '    <h2 class="text-xl font-extrabold text-forest-950">Artikel Pilihan</h2>' +
                '    <form id="article-search-form" class="relative w-full max-w-sm">' + PD.icon('search', 'pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-soft/70') + '<input name="q" value="' + PD.escapeHtml(query.q || '') + '" placeholder="Cari artikel..." class="card-shadow min-h-12 w-full rounded-xl border border-forest-100 bg-white pl-12 pr-4 text-sm font-medium text-ink focus:border-forest-500 focus:outline-none"></form>' +
                '  </div>' +
                '  <div class="no-scrollbar mt-5 flex gap-2 overflow-x-auto py-1">' +
                '    <a href="#/artikel" class="inline-flex min-h-10 shrink-0 items-center rounded-full border px-4 text-xs font-bold ' + (!cat ? 'border-forest-900 bg-forest-900 text-white' : 'border-[#dbe2dd] bg-white text-ink-soft hover:bg-forest-50') + '">Semua</a>' +
                categories.map(function (c) {
                    return '<a href="#/artikel?kategori=' + encodeURIComponent(c) + '" class="inline-flex min-h-10 shrink-0 items-center rounded-full border px-4 text-xs font-bold ' + (cat === c ? 'border-forest-900 bg-forest-900 text-white' : 'border-[#dbe2dd] bg-white text-ink-soft hover:bg-forest-50') + '">' + PD.escapeHtml(c) + '</a>';
                }).join('') +
                '  </div>' +
                (filtered.length ? '<div class="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">' + filtered.map(renderArticleCard).join('') + '</div>'
                    : '<div class="mt-8 rounded-2xl border border-dashed border-forest-200 bg-white p-10 text-center"><p class="text-sm font-bold text-ink">Artikel tidak ditemukan</p><a href="#/artikel" class="btn-primary mt-4">Semua Artikel</a></div>') +
                '</div></section>' +
                '<section class="bg-white py-12"><div class="container-app"><h2 class="flex items-center gap-2 text-xl font-extrabold text-forest-950">' + PD.icon('trending-up', 'h-5 w-5 text-gold-700') + 'Artikel Terpopuler</h2><div class="mt-6 grid gap-4 sm:grid-cols-2">' +
                popular.map(function (it) {
                    return '<a href="#/artikel/' + PD.escapeHtml(it.slug) + '" class="card-shadow group flex items-center gap-4 rounded-2xl border border-forest-100 bg-white p-4 hover:border-forest-200"><img src="' + PD.escapeHtml(it.image) + '" alt="" class="h-16 w-20 shrink-0 rounded-xl object-cover"><div class="min-w-0"><p class="text-xs font-bold text-gold-700">' + PD.escapeHtml(it.category) + '</p><h3 class="mt-0.5 line-clamp-2 text-sm font-extrabold text-ink group-hover:text-forest-700">' + PD.escapeHtml(it.title) + '</h3><p class="mt-1 text-xs text-ink-soft">' + it.read_minutes + ' min baca · ' + PD.formatNumber(it.views) + ' dibaca</p></div></a>';
                }).join('') + '</div></div></section>',
            bind: function () {
                document.getElementById('article-search-form').addEventListener('submit', function (e) {
                    e.preventDefault();
                    var val = e.target.querySelector('input[name="q"]').value.trim();
                    window.location.hash = '#/artikel' + (val ? '?q=' + encodeURIComponent(val) : '');
                });
            }
        };
    };

    PD.pages.articleShow = function (params) {
        var state = PD.store.get();
        var article = PD.store.getArticleBySlug(params.slug);
        if (!article) return { title: 'Tidak Ditemukan', html: '<div class="container-app py-16 text-center"><p>Artikel tidak ditemukan.</p><a href="#/artikel" class="btn-primary mt-4">Kembali</a></div>' };
        var latest = state.articles.filter(function (a) { return a.id !== article.id; }).slice(0, 4);
        var related = state.articles.filter(function (a) { return a.id !== article.id; }).slice(0, 3);

        return {
            title: article.title + ' — Pesantrends',
            html: '' +
                '<article>' +
                '  <header class="bg-linear-to-br from-forest-800 to-forest-950 pb-10 pt-6 text-white sm:pb-12 sm:pt-8">' +
                '    <div class="container-app">' +
                '      <div class="flex flex-wrap items-center gap-3">' +
                '        <a href="#/artikel" class="inline-flex items-center gap-1.5 text-sm font-semibold text-white/80 hover:text-white">' + PD.icon('arrow-left', 'h-4 w-4') + '<span>Artikel</span></a>' +
                '        <span class="rounded-full bg-white/10 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-gold-300">' + PD.escapeHtml(article.category) + '</span>' +
                '      </div>' +
                '      <h1 class="mt-4 max-w-3xl text-2xl font-extrabold leading-tight tracking-tight sm:text-4xl">' + PD.escapeHtml(article.title) + '</h1>' +
                '      <div class="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-white/80">' +
                '        <span class="flex items-center gap-1.5">' + PD.icon('calendar', 'h-4 w-4 text-gold-300') + PD.formatDateId(article.published_at) + '</span>' +
                '        <span class="flex items-center gap-1.5">' + PD.icon('clock', 'h-4 w-4 text-gold-300') + article.read_minutes + ' min baca</span>' +
                '        <span class="flex items-center gap-1.5">' + PD.icon('eye', 'h-4 w-4 text-gold-300') + PD.formatNumber(article.views) + ' dibaca</span>' +
                '      </div>' +
                '    </div>' +
                '  </header>' +
                '  <div class="bg-cream-50 py-10 sm:py-14"><div class="container-app grid gap-8 lg:grid-cols-[1fr_320px]">' +
                '    <div class="card-shadow rounded-3xl border border-forest-100 bg-white p-5 sm:p-8">' +
                '      <img src="' + PD.escapeHtml(article.image) + '" alt="' + PD.escapeHtml(article.title) + '" class="aspect-video w-full rounded-2xl object-cover">' +
                '      <p class="mt-6 border-l-4 border-gold-500 pl-4 text-base font-semibold leading-relaxed text-ink-soft">' + PD.escapeHtml(article.excerpt) + '</p>' +
                '      <div class="article-body mt-8">' + PD.formatArticleContent(article.content) + '</div>' +
                '      <div class="mt-10 rounded-2xl border border-forest-100 bg-forest-50 p-6"><p class="text-sm font-extrabold text-forest-950">Ingin ikut mendukung santri di Indonesia?</p><p class="mt-1.5 text-sm text-ink-soft">Lihat kampanye penggalangan dana aktif dan salurkan kebaikan Anda melalui Pesantrends.</p><a href="#/bantu-pesantren" class="btn-primary mt-4">' + PD.icon('heart', 'h-4 w-4') + '<span>Bantu Pesantren</span></a></div>' +
                '    </div>' +
                '    <aside><div class="card-shadow sticky top-24 rounded-3xl border border-forest-100 bg-white p-6"><h2 class="text-sm font-extrabold uppercase tracking-wider text-forest-950">Artikel Terbaru</h2><div class="mt-4 space-y-4">' +
                latest.map(function (it) {
                    return '<a href="#/artikel/' + PD.escapeHtml(it.slug) + '" class="group flex gap-3"><img src="' + PD.escapeHtml(it.image) + '" alt="" class="h-14 w-16 shrink-0 rounded-xl object-cover"><div class="min-w-0"><h3 class="line-clamp-2 text-xs font-bold leading-snug text-ink group-hover:text-forest-700">' + PD.escapeHtml(it.title) + '</h3><p class="mt-1 text-[11px] text-ink-soft">' + it.read_minutes + ' min baca</p></div></a>';
                }).join('') +
                '    </div></div></aside>' +
                '  </div></div>' +
                '</article>' +
                '<section class="bg-white py-12"><div class="container-app"><h2 class="text-xl font-extrabold text-forest-950">Artikel Terkait</h2><div class="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">' + related.map(renderArticleCard).join('') + '</div></div></section>'
        };
    };
})();
