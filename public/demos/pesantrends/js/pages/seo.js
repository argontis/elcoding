/* Pesantrends Demo — SEO Pages (Sekolah & Pesantren Terbaik per Kota) */
(function () {
    'use strict';

    window.PesantrendsDemo = window.PesantrendsDemo || {};
    var PD = window.PesantrendsDemo;
    PD.pages = PD.pages || {};

    PD.pages.seoIndex = function (kind) {
        var state = PD.store.get();
        var isPesantren = kind === 'pesantren';
        var base = isPesantren ? 'pesantren-terbaik' : 'sekolah-terbaik';
        var title = isPesantren ? 'Pesantren Terbaik di Indonesia' : 'Sekolah Islam Terbaik di Indonesia';

        return {
            title: title + ' | Pesantrends',
            html: '' +
                '<section class="bg-forest-950 py-12"><div class="container-app">' +
                '  <nav class="text-xs font-semibold text-white/60"><a href="#/" class="hover:text-white">Beranda</a><span class="mx-2">/</span><span class="text-gold-400">' + title + '</span></nav>' +
                '  <h1 class="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">' + title + '</h1>' +
                '  <p class="mt-2 text-sm text-white/70">Temukan pilihan ' + (isPesantren ? 'pondok pesantren' : 'sekolah Islam') + ' berkualitas di kota pilihan Anda.</p>' +
                '</div></section>' +
                PD.layout.renderPesantrenSubnav('') +
                '<section class="bg-white py-10"><div class="container-app">' +
                '  <div class="mb-8"><h2 class="text-lg font-bold text-forest-900">Pilih Kota</h2><p class="text-sm text-ink-soft/70">Halaman landing teroptimasi SEO untuk 8 kota besar Indonesia.</p></div>' +
                '  <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">' +
                state.seoCities.map(function (c) {
                    var count = state.schools.filter(function (s) {
                        var cityMatch = s.city.toLowerCase() === c.name.toLowerCase();
                        return cityMatch && (!isPesantren || s.type.toLowerCase().indexOf('pesantren') !== -1 || s.is_boarding);
                    }).length;
                    return '<a href="#/' + base + '/' + c.slug + '" class="group rounded-2xl border border-forest-100 bg-white p-6 transition hover:border-forest-300 hover:shadow-lg">' +
                        '<div class="flex items-center justify-between"><div><h3 class="font-bold text-forest-900 group-hover:text-forest-700">' + PD.escapeHtml(c.name) + '</h3>' +
                        '<p class="mt-1 text-sm text-ink-soft/70">' + (count || '1–3') + ' pilihan ' + (isPesantren ? 'pesantren' : 'sekolah') + '</p></div>' +
                        PD.icon('chevron-right', 'h-5 w-5 text-forest-400 transition-transform group-hover:translate-x-1') + '</div></a>';
                }).join('') +
                '  </div>' +
                '</div></section>' +
                '<section class="bg-forest-50/50 py-10"><div class="container-app"><h2 class="mb-6 text-lg font-bold text-forest-900">Tips Memilih</h2><div class="grid gap-6 md:grid-cols-3">' +
                [
                    ['graduation-cap', 'Akreditasi & Legalitas', 'Pastikan sekolah memiliki akreditasi yang baik dan legalitas lengkap.'],
                    ['users', 'Tenaga Pengajar', 'Periksa kualitas dan kualifikasi guru serta rasio guru terhadap siswa.'],
                    ['home', 'Fasilitas', 'Lihat fasilitas seperti masjid, asrama, laboratorium, dan perpustakaan.']
                ].map(function (t) {
                    return '<div class="rounded-2xl bg-white p-6 shadow-sm"><div class="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gold-100 text-gold-600">' + PD.icon(t[0], 'h-6 w-6') + '</div><h3 class="font-semibold text-forest-900">' + t[1] + '</h3><p class="mt-2 text-sm text-ink-soft/70">' + t[2] + '</p></div>';
                }).join('') + '</div></div></section>'
        };
    };

    PD.pages.seoCity = function (kind, params) {
        var state = PD.store.get();
        var isPesantren = kind === 'pesantren';
        var base = isPesantren ? 'pesantren-terbaik' : 'sekolah-terbaik';
        var city = state.seoCities.find(function (c) { return c.slug === params.city; }) || { name: params.city, slug: params.city, meta_description: '' };
        var matches = state.schools.filter(function (s) {
            return s.city.toLowerCase() === city.name.toLowerCase();
        });
        if (!matches.length) matches = state.schools.slice(0, 3); // show recommended fallback in demo

        return {
            title: (isPesantren ? 'Pesantren Terbaik di ' : 'Sekolah Islam Terbaik di ') + city.name,
            html: '' +
                '<section class="bg-forest-950 py-12"><div class="container-app">' +
                '  <nav class="text-xs font-semibold text-white/60"><a href="#/" class="hover:text-white">Beranda</a><span class="mx-2">/</span><a href="#/' + base + '" class="hover:text-white">' + (isPesantren ? 'Pesantren Terbaik' : 'Sekolah Terbaik') + '</a><span class="mx-2">/</span><span class="text-gold-400">' + PD.escapeHtml(city.name) + '</span></nav>' +
                '  <h1 class="mt-3 text-2xl font-extrabold text-white sm:text-3xl">' + (isPesantren ? 'Pesantren Terbaik di ' : 'Sekolah Islam Terbaik di ') + PD.escapeHtml(city.name) + '</h1>' +
                '  <p class="mt-2 max-w-2xl text-sm text-white/75">' + PD.escapeHtml(city.meta_description || 'Pilihan terbaik untuk pendidikan Islam putra-putri Anda.') + '</p>' +
                '</div></section>' +
                PD.layout.renderPesantrenSubnav('') +
                '<section class="bg-cream-50 py-10"><div class="container-app">' +
                '  <div class="auto-grid-cards">' + matches.map(function (s) { return PD.renderSchoolCard(s, null); }).join('') + '</div>' +
                '  <div class="mt-8 text-center"><a href="#/sekolah" class="btn-outline !bg-white">Jelajahi Semua Pesantren</a></div>' +
                '</div></section>'
        };
    };
})();
