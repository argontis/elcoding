/* Pesantrends Demo — Public Shell (Navbar, Expandable Menu, Footer, Mobile Bottom Nav & Showcase HUD) */
(function () {
    'use strict';

    window.PesantrendsDemo = window.PesantrendsDemo || {};
    var PD = window.PesantrendsDemo;
    var hudMinimized = false;
    var hudExpanded = false;

    PD.layout = {
        renderNavbar: function (routePath) {
            var user = PD.store.get().currentUser;
            var isHome = routePath === '/';
            var isPesantren = /^\/(sekolah|bandingkan|kalkulator|sekolah-terbaik|pesantren-terbaik)/.test(routePath);
            var isBimbel = /^\/bimbel/.test(routePath);
            var isArticles = /^\/artikel/.test(routePath);
            var navLinkClass = 'text-ink-soft hover:text-forest-600 hover:bg-forest-50';
            var navActiveClass = 'text-forest-600 bg-forest-50';

            return '' +
                '<header id="main-header" class="sticky top-0 z-50 border-b border-forest-100 bg-white/95 text-forest-900 backdrop-blur">' +
                '  <nav class="container-wide flex h-16 items-center justify-between gap-4 md:h-[78px]" aria-label="Navigasi utama">' +
                '    <a href="#/" class="inline-flex items-center gap-2.5" aria-label="Pesantrends — Beranda">' +
                '      <img src="assets/images/logo-green.svg" alt="Pesantrends" class="h-5 w-auto sm:h-6">' +
                '    </a>' +
                '    <div class="hidden h-full items-center justify-center gap-6 md:flex lg:gap-8">' +
                '      <a href="#/" class="inline-flex h-full items-center border-b-[3px] text-sm font-semibold transition ' + (isHome ? 'border-forest-900 text-forest-900' : 'border-transparent text-ink-soft hover:text-forest-900') + '">Beranda</a>' +
                '      <a href="#/sekolah" class="inline-flex h-full items-center border-b-[3px] text-sm font-semibold transition ' + (isPesantren ? 'border-forest-900 text-forest-900' : 'border-transparent text-ink-soft hover:text-forest-900') + '">Pesantren</a>' +
                '      <a href="#/bimbel" class="inline-flex h-full items-center border-b-[3px] text-sm font-semibold transition ' + (isBimbel ? 'border-forest-900 text-forest-900' : 'border-transparent text-ink-soft hover:text-forest-900') + '">Bimbel</a>' +
                '      <a href="#/artikel" class="inline-flex h-full items-center border-b-[3px] text-sm font-semibold transition ' + (isArticles ? 'border-forest-900 text-forest-900' : 'border-transparent text-ink-soft hover:text-forest-900') + '">Artikel</a>' +
                '    </div>' +
                '    <div class="flex items-center justify-end gap-2 sm:gap-3">' +
                '      <a href="#/bantu-pesantren" class="inline-flex min-h-11 items-center gap-2 rounded-full bg-forest-900 px-4 text-sm font-bold text-white transition hover:bg-forest-950 lg:px-5">' +
                '        ' + PD.icon('heart', 'h-4 w-4') +
                '        <span class="hidden lg:inline">Bantu Pesantren</span>' +
                '        <span class="lg:hidden">Donasi</span>' +
                '      </a>' +
                '      <button id="menu-toggle" data-menu-toggle type="button" class="flex min-h-11 min-w-11 items-center justify-center rounded-xl p-2 text-forest-900 transition hover:bg-forest-50" aria-label="Buka menu" aria-expanded="false" aria-controls="mobile-menu">' +
                '        <span data-icon-menu class="block">' + PD.icon('menu', 'h-6 w-6') + '</span>' +
                '        <span data-icon-close class="hidden">' + PD.icon('x', 'h-6 w-6') + '</span>' +
                '      </button>' +
                '    </div>' +
                '  </nav>' +
                '  <div id="mobile-menu" class="menu-panel bg-white px-4 transition-all duration-200 ease-snappy" data-menu-panel>' +
                '    <div class="max-h-[85dvh] overflow-y-auto py-4 lg:max-h-[70dvh]" data-menu-links>' +
                '      <div class="hidden lg:block">' +
                '        <div class="container-app mx-auto">' +
                '          <div class="flex items-center justify-center gap-2 py-4">' +
                '            <a href="#/" class="group flex flex-col items-center gap-1.5 rounded-2xl px-4 py-3 text-sm font-semibold transition-all ' + (isHome ? navActiveClass : navLinkClass) + '">' +
                '              <div class="rounded-xl bg-gradient-to-br from-forest-100 to-forest-200 p-2.5">' + PD.icon('home', 'h-5 w-5 text-forest-600') + '</div>' +
                '              <span class="text-xs">Beranda</span>' +
                '            </a>' +
                '            <a href="#/sekolah" class="group flex flex-col items-center gap-1.5 rounded-2xl px-4 py-3 text-sm font-semibold transition-all ' + (/^\/sekolah/.test(routePath) ? navActiveClass : navLinkClass) + '">' +
                '              <div class="rounded-xl bg-gradient-to-br from-blue-100 to-blue-200 p-2.5">' + PD.icon('search', 'h-5 w-5 text-blue-600') + '</div>' +
                '              <span class="text-xs">Cari Sekolah</span>' +
                '            </a>' +
                '            <a href="#/bantu-pesantren" class="group flex flex-col items-center gap-1.5 rounded-2xl px-4 py-3 text-sm font-semibold transition-all ' + (/^\/bantu-pesantren/.test(routePath) ? navActiveClass : navLinkClass) + '">' +
                '              <div class="rounded-xl bg-gradient-to-br from-rose-100 to-rose-200 p-2.5">' + PD.icon('heart', 'h-5 w-5 text-rose-600') + '</div>' +
                '              <span class="text-xs">Bantu</span>' +
                '            </a>' +
                '            <a href="#/bimbel" class="group flex flex-col items-center gap-1.5 rounded-2xl px-4 py-3 text-sm font-semibold transition-all ' + (isBimbel ? navActiveClass : navLinkClass) + '">' +
                '              <div class="rounded-xl bg-gradient-to-br from-violet-100 to-violet-200 p-2.5">' + PD.icon('graduation-cap', 'h-5 w-5 text-violet-600') + '</div>' +
                '              <span class="text-xs">Bimbel</span>' +
                '            </a>' +
                '            <a href="#/artikel" class="group flex flex-col items-center gap-1.5 rounded-2xl px-4 py-3 text-sm font-semibold transition-all ' + (isArticles ? navActiveClass : navLinkClass) + '">' +
                '              <div class="rounded-xl bg-gradient-to-br from-amber-100 to-amber-200 p-2.5">' + PD.icon('newspaper', 'h-5 w-5 text-amber-600') + '</div>' +
                '              <span class="text-xs">Artikel</span>' +
                '            </a>' +
                '            <a href="#/bandingkan" class="group flex flex-col items-center gap-1.5 rounded-2xl px-4 py-3 text-sm font-semibold transition-all ' + (routePath === '/bandingkan' ? navActiveClass : navLinkClass) + '">' +
                '              <div class="rounded-xl bg-gradient-to-br from-teal-100 to-teal-200 p-2.5">' + PD.icon('scale', 'h-5 w-5 text-teal-600') + '</div>' +
                '              <span class="text-xs">Bandingkan</span>' +
                '            </a>' +
                '            <a href="#/kalkulator" class="group flex flex-col items-center gap-1.5 rounded-2xl px-4 py-3 text-sm font-semibold transition-all ' + (routePath === '/kalkulator' ? navActiveClass : navLinkClass) + '">' +
                '              <div class="rounded-xl bg-gradient-to-br from-cyan-100 to-cyan-200 p-2.5">' + PD.icon('calculator', 'h-5 w-5 text-cyan-600') + '</div>' +
                '              <span class="text-xs">Kalkulator</span>' +
                '            </a>' +
                '            <a href="#/admin" class="group flex flex-col items-center gap-1.5 rounded-2xl px-4 py-3 text-sm font-semibold transition-all ' + navLinkClass + '">' +
                '              <div class="rounded-xl bg-gradient-to-br from-gray-100 to-gray-200 p-2.5">' + PD.icon('shield-check', 'h-5 w-5 text-gray-600') + '</div>' +
                '              <span class="text-xs">Admin</span>' +
                '            </a>' +
                (user ? (
                    '<a href="#/dashboard" class="group flex flex-col items-center gap-1.5 rounded-2xl bg-forest-600 px-5 py-3 text-sm font-semibold text-white transition-all hover:bg-forest-700">' +
                    '  <div class="rounded-xl bg-white/20 p-2.5">' + PD.icon('user', 'h-5 w-5 text-white') + '</div>' +
                    '  <span class="text-xs">Dashboard</span>' +
                    '</a>'
                ) : (
                    '<a href="#/masuk" class="group flex flex-col items-center gap-1.5 rounded-2xl px-4 py-3 text-sm font-semibold transition-all ' + navLinkClass + '">' +
                    '  <div class="rounded-xl bg-gradient-to-br from-gray-100 to-gray-200 p-2.5">' + PD.icon('log-in', 'h-5 w-5 text-gray-600') + '</div>' +
                    '  <span class="text-xs">Masuk</span>' +
                    '</a>' +
                    '<a href="#/daftar" class="group flex flex-col items-center gap-1.5 rounded-2xl bg-forest-600 px-4 py-3 text-sm font-semibold text-white transition-all hover:bg-forest-700">' +
                    '  <div class="rounded-xl bg-white/20 p-2.5">' + PD.icon('user-plus', 'h-5 w-5 text-white') + '</div>' +
                    '  <span class="text-xs">Daftar</span>' +
                    '</a>'
                )) +
                '          </div>' +
                '        </div>' +
                '      </div>' +
                '      <div class="space-y-4 lg:hidden">' +
                '        <div>' +
                '          <p class="px-3 text-[11px] font-extrabold uppercase tracking-wider text-ink-soft/70">Menu Utama</p>' +
                '          <div class="mt-1 flex flex-col gap-0.5">' +
                '            <a href="#/" class="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-bold ' + (isHome ? 'bg-forest-50 text-forest-900' : 'text-ink-soft hover:bg-forest-50') + '">' + PD.icon('home', 'h-4 w-4') + '<span>Beranda</span></a>' +
                '            <a href="#/sekolah" class="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-bold ' + (/^\/sekolah/.test(routePath) ? 'bg-forest-50 text-forest-900' : 'text-ink-soft hover:bg-forest-50') + '">' + PD.icon('search', 'h-4 w-4') + '<span>Cari Sekolah</span></a>' +
                '            <a href="#/bantu-pesantren" class="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-bold ' + (/^\/bantu-pesantren/.test(routePath) ? 'bg-forest-50 text-forest-900' : 'text-ink-soft hover:bg-forest-50') + '">' + PD.icon('heart', 'h-4 w-4') + '<span>Bantu Pesantren</span></a>' +
                '            <a href="#/bimbel" class="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-bold ' + (isBimbel ? 'bg-forest-50 text-forest-900' : 'text-ink-soft hover:bg-forest-50') + '">' + PD.icon('graduation-cap', 'h-4 w-4') + '<span>Bimbel Online</span></a>' +
                '            <a href="#/artikel" class="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-bold ' + (isArticles ? 'bg-forest-50 text-forest-900' : 'text-ink-soft hover:bg-forest-50') + '">' + PD.icon('newspaper', 'h-4 w-4') + '<span>Artikel</span></a>' +
                '          </div>' +
                '        </div>' +
                '        <div class="border-t border-forest-100/70 pt-3">' +
                '          <p class="px-3 text-[11px] font-extrabold uppercase tracking-wider text-ink-soft/70">Eksplorasi &amp; Fitur</p>' +
                '          <div class="mt-1 flex flex-col gap-0.5">' +
                '            <a href="#/sekolah-terbaik" class="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-bold text-ink-soft hover:bg-forest-50"><span class="flex items-center gap-3">' + PD.icon('trophy', 'h-4 w-4 text-gold-500') + '<span>Sekolah Terbaik</span></span><span class="rounded-full bg-gold-100 px-2 py-0.5 text-[10px] font-extrabold text-gold-700">Top</span></a>' +
                '            <a href="#/pesantren-terbaik" class="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-bold text-ink-soft hover:bg-forest-50"><span class="flex items-center gap-3">' + PD.icon('sparkles', 'h-4 w-4 text-forest-600') + '<span>Pesantren Terbaik</span></span><span class="rounded-full bg-forest-100 px-2 py-0.5 text-[10px] font-extrabold text-forest-800">Pilihan</span></a>' +
                '            <a href="#/bandingkan" class="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-bold text-ink-soft hover:bg-forest-50">' + PD.icon('scale', 'h-4 w-4') + '<span>Bandingkan Sekolah</span></a>' +
                '            <a href="#/kalkulator" class="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-bold text-ink-soft hover:bg-forest-50">' + PD.icon('calculator', 'h-4 w-4') + '<span>Kalkulator Biaya</span></a>' +
                '            <a href="#/admin" class="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-bold text-ink-soft hover:bg-forest-50">' + PD.icon('shield-check', 'h-4 w-4') + '<span>Panel Admin</span></a>' +
                '          </div>' +
                '        </div>' +
                '        <div class="border-t border-forest-100/70 pb-1 pt-3">' +
                (user ? '<a href="#/dashboard" class="btn-primary w-full justify-center">' + PD.icon('user', 'h-4 w-4') + '<span>Dashboard Saya</span></a>'
                      : '<div class="flex gap-2.5"><a href="#/masuk" class="btn-outline flex-1 justify-center">Masuk</a><a href="#/daftar" class="btn-primary flex-1 justify-center">Daftar Gratis</a></div>') +
                '        </div>' +
                '      </div>' +
                '    </div>' +
                '  </div>' +
                '</header>';
        },

        renderFooter: function () {
            return '' +
                '<footer class="bg-forest-950 pb-20 text-white md:pb-0">' +
                '  <div class="container-app py-10">' +
                '    <div class="flex flex-wrap items-start justify-between gap-6">' +
                '      <div>' +
                '        <a href="#/" class="inline-flex items-center gap-2.5" aria-label="Pesantrends — Beranda">' +
                '          <img src="assets/images/logo.svg" alt="Logo Pesantrends" class="h-5 w-auto">' +
                '        </a>' +
                '        <p class="mt-2 max-w-sm text-sm leading-relaxed text-white/80">' +
                '          Salurkan infak dan sedekah untuk membantu pesantren dan santri di Indonesia.' +
                '        </p>' +
                '        <form id="footer-newsletter-form" class="mt-4 flex max-w-xs gap-2">' +
                '          <input type="email" name="email" required placeholder="Email untuk info &amp; newsletter" class="min-h-10 flex-1 rounded-xl border border-white/20 bg-white/10 px-3 text-xs text-white placeholder:text-white/60 focus:border-gold-300 focus:outline-none">' +
                '          <button type="submit" class="btn-gold !min-h-10 !px-3.5 !py-2 text-xs">Daftar</button>' +
                '        </form>' +
                '      </div>' +
                '      <nav class="flex flex-wrap gap-x-5 gap-y-2 text-sm" aria-label="Tautan footer">' +
                '        <a href="#/bantu-pesantren" class="text-white/85 transition hover:text-white hover:underline">Bantu Pesantren</a>' +
                '        <a href="#/sekolah" class="text-white/85 transition hover:text-white hover:underline">Cari Pesantren</a>' +
                '        <a href="#/bandingkan" class="text-white/85 transition hover:text-white hover:underline">Bandingkan Pesantren</a>' +
                '        <a href="#/kalkulator" class="text-white/85 transition hover:text-white hover:underline">Kalkulator Biaya</a>' +
                '        <a href="#/bimbel" class="text-white/85 transition hover:text-white hover:underline">Bimbel</a>' +
                '        <a href="#/admin" class="text-gold-300 transition hover:text-white hover:underline">Admin Demo</a>' +
                '      </nav>' +
                '    </div>' +
                '    <div class="mt-7 flex flex-wrap items-center justify-between gap-2 border-t border-white/15 pt-5 text-sm text-white/75">' +
                '      <span>&copy; 2026 Pesantrends.id — Demo Interaktif Statis (Tanpa Database)</span>' +
                '      <span class="text-xs text-white/60">Semua transaksi &amp; form disimulasikan di browser</span>' +
                '    </div>' +
                '  </div>' +
                '</footer>';
        },

        renderMobileBottomNav: function (routePath) {
            var user = PD.store.get().currentUser;
            var items = [
                { href: '#/', icon: 'home', label: 'Beranda', active: routePath === '/' },
                { href: '#/sekolah', icon: 'graduation-cap', label: 'Pesantren', active: /^\/(sekolah|bandingkan|kalkulator|sekolah-terbaik|pesantren-terbaik)/.test(routePath) },
                { href: '#/artikel', icon: 'newspaper', label: 'Artikel', active: /^\/artikel/.test(routePath) },
                { href: user ? '#/dashboard' : '#/masuk', icon: 'user', label: 'Profil', active: /^\/(dashboard|profil|masuk|daftar|orang-tua)/.test(routePath) }
            ];
            return '<nav class="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 border-t border-forest-100 bg-white/95 backdrop-blur md:hidden safe-bottom" id="mobile-bottom-nav" aria-label="Navigasi utama">' +
                items.map(function (it) {
                    return '<a href="' + it.href + '" class="flex min-h-16 flex-col items-center justify-center gap-1 py-2 text-xs font-bold transition-colors ' + (it.active ? 'text-forest-900' : 'text-ink-soft hover:text-forest-900') + '" ' + (it.active ? 'aria-current="page"' : '') + '>' +
                        '<span class="flex h-7 w-12 items-center justify-center rounded-full ' + (it.active ? 'bg-forest-100 text-forest-900' : 'bg-transparent text-ink-soft') + '">' + PD.icon(it.icon, 'h-5 w-5') + '</span>' +
                        '<span>' + it.label + '</span>' +
                        '</a>';
                }).join('') +
                '</nav>';
        },

        renderPesantrenSubnav: function (active) {
            return '' +
                '<div class="border-b border-forest-100 bg-white">' +
                '  <div class="container-app">' +
                '    <div class="grid grid-cols-2 gap-3 py-3 md:flex md:items-center md:gap-2.5 md:py-2.5">' +
                '      <a href="#/sekolah" class="flex min-h-20 flex-col items-center justify-center gap-2 rounded-2xl border px-3 py-3 text-center text-xs font-bold transition md:min-h-11 md:flex-row md:rounded-xl md:px-4 md:py-2 md:text-sm ' + (active === 'schools' ? 'border-forest-800 bg-forest-800 text-white' : 'border-forest-200 bg-forest-50 text-forest-900 hover:bg-forest-100') + '">' +
                '        <span class="flex size-9 items-center justify-center rounded-xl md:size-auto md:bg-transparent ' + (active === 'schools' ? 'bg-white/15' : 'bg-white') + '">' + PD.icon('search', 'h-4 w-4') + '</span>' +
                '        <span>Cari Pesantren</span>' +
                '      </a>' +
                '      <a href="#/bandingkan" class="flex min-h-20 flex-col items-center justify-center gap-2 rounded-2xl border px-3 py-3 text-center text-xs font-bold transition md:min-h-11 md:flex-row md:rounded-xl md:px-4 md:py-2 md:text-sm ' + (active === 'compare' ? 'border-forest-800 bg-forest-800 text-white' : 'border-forest-200 bg-forest-50 text-forest-900 hover:bg-forest-100') + '">' +
                '        <span class="flex size-9 items-center justify-center rounded-xl md:size-auto md:bg-transparent ' + (active === 'compare' ? 'bg-white/15' : 'bg-white') + '">' + PD.icon('scale', 'h-4 w-4') + '</span>' +
                '        <span>Bandingkan Pesantren</span>' +
                '      </a>' +
                '      <div class="col-span-2 hidden items-center gap-2 md:ml-auto md:flex">' +
                '        <a href="#/sekolah-terbaik" class="inline-flex min-h-11 items-center gap-1.5 rounded-xl px-3 text-xs font-semibold text-ink-soft transition hover:bg-forest-50 hover:text-forest-900">' + PD.icon('trophy', 'h-3.5 w-3.5 text-gold-600') + '<span>Sekolah Terbaik</span></a>' +
                '        <a href="#/pesantren-terbaik" class="inline-flex min-h-11 items-center gap-1.5 rounded-xl px-3 text-xs font-semibold text-ink-soft transition hover:bg-forest-50 hover:text-forest-900">' + PD.icon('sparkles', 'h-3.5 w-3.5 text-forest-600') + '<span>Pesantren Terbaik</span></a>' +
                '        <a href="#/kalkulator" class="inline-flex min-h-11 items-center gap-1.5 rounded-xl px-3 text-xs font-semibold text-ink-soft transition hover:bg-forest-50 hover:text-forest-900">' + PD.icon('calculator', 'h-3.5 w-3.5 text-forest-700') + '<span>Kalkulator</span></a>' +
                '      </div>' +
                '    </div>' +
                '  </div>' +
                '</div>';
        },

        bindChrome: function () {
            var toggle = document.getElementById('menu-toggle');
            var panel = document.getElementById('mobile-menu');
            if (toggle && panel) {
                var iconMenu = toggle.querySelector('[data-icon-menu]');
                var iconClose = toggle.querySelector('[data-icon-close]');
                var closeMenu = function () {
                    panel.classList.remove('is-open');
                    if (iconMenu) iconMenu.classList.remove('hidden');
                    if (iconClose) iconClose.classList.add('hidden');
                    toggle.setAttribute('aria-expanded', 'false');
                };
                toggle.addEventListener('click', function (e) {
                    e.stopPropagation();
                    var isOpen = panel.classList.toggle('is-open');
                    if (iconMenu) iconMenu.classList.toggle('hidden', isOpen);
                    if (iconClose) iconClose.classList.toggle('hidden', !isOpen);
                    toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
                });
                panel.addEventListener('click', function (e) {
                    if (e.target.closest('a')) closeMenu();
                });
                document.addEventListener('click', function (e) {
                    if (panel.classList.contains('is-open') && !e.target.closest('#mobile-menu') && !e.target.closest('#menu-toggle')) {
                        closeMenu();
                    }
                });
            }

            var nl = document.getElementById('footer-newsletter-form');
            if (nl) {
                nl.addEventListener('submit', function (e) {
                    e.preventDefault();
                    var email = nl.querySelector('input[name="email"]').value;
                    if (PD.store.addSubscriber(email)) {
                        nl.reset();
                    }
                });
            }
        },

        /* Figma-style Horizontal Floating Dock Widget */
        renderHud: function (routePath) {
            var root = document.getElementById('demo-hud-root');
            if (!root) return;
            var user = PD.store.get().currentUser;
            var currentRole = !user ? 'guest' : (user.role === 'admin' ? 'admin' : 'parent');

            if (hudMinimized) {
                root.innerHTML = '' +
                    '<div class="demo-hud">' +
                    '  <button type="button" id="hud-restore-btn" class="demo-hud-pill" aria-expanded="false" aria-label="Buka panel Jelajah Fitur">' +
                    '    <span class="demo-hud-dot" aria-hidden="true"></span>' +
                    '    <span>Jelajah Fitur</span>' +
                    '  </button>' +
                    '</div>';
                document.getElementById('hud-restore-btn').addEventListener('click', function () {
                    hudMinimized = false;
                    PD.layout.renderHud(routePath);
                });
                return;
            }

            var dockItems = [
                { label: 'Beranda', href: '#/', match: function (p) { return p === '/'; } },
                { label: 'Donasi', href: '#/bantu-pesantren', match: function (p) { return /^\/bantu-pesantren/.test(p); } },
                { label: 'Pesantren', href: '#/sekolah', match: function (p) { return /^\/(sekolah|sekolah-terbaik|pesantren-terbaik)/.test(p); } },
                { label: 'Bandingkan', href: '#/bandingkan', match: function (p) { return p === '/bandingkan'; } },
                { label: 'Kalkulator', href: '#/kalkulator', match: function (p) { return p === '/kalkulator'; } },
                { label: 'Bimbel', href: '#/bimbel', match: function (p) { return /^\/bimbel/.test(p); } },
                { label: 'Artikel', href: '#/artikel', match: function (p) { return /^\/artikel/.test(p); } },
                { label: 'Daftar', href: '#/orang-tua/daftar', match: function (p) { return /^\/(orang-tua|bukti)/.test(p); } },
                { label: 'Dashboard', href: '#/dashboard', match: function (p) { return /^\/(dashboard|profil|masuk|daftar)/.test(p); } },
                { label: 'Admin', href: '#/admin', match: function (p) { return /^\/admin/.test(p); } }
            ];

            var groups = [
                {
                    title: 'Publik & Donasi',
                    links: [
                        ['Beranda', '#/'],
                        ['Donasi', '#/bantu-pesantren'],
                        ['Detail Kampanye', '#/bantu-pesantren/renovasi-asrama-putri-al-munawwir']
                    ]
                },
                {
                    title: 'Direktori & Alat Bantu',
                    links: [
                        ['Cari Pesantren', '#/sekolah'],
                        ['Detail Sekolah', '#/sekolah/pesantren-modern-darussalam'],
                        ['Bandingkan', '#/bandingkan'],
                        ['Kalkulator Biaya', '#/kalkulator'],
                        ['SEO Sekolah', '#/sekolah-terbaik'],
                        ['SEO Pesantren', '#/pesantren-terbaik']
                    ]
                },
                {
                    title: 'Bimbel & Artikel',
                    links: [
                        ['Bimbel Online', '#/bimbel'],
                        ['Detail Mentor', '#/bimbel/ustadz-abdullah-faqih'],
                        ['Artikel', '#/artikel'],
                        ['Baca Artikel', '#/artikel/5-tips-memilih-pesantren-yang-tepat']
                    ]
                },
                {
                    title: 'Orang Tua & PPDB',
                    links: [
                        ['Masuk / Daftar', '#/masuk'],
                        ['Dashboard', '#/dashboard'],
                        ['Wizard 5 Langkah', '#/orang-tua/daftar'],
                        ['Bukti Bayar (A4)', '#/bukti/APP-2026-001']
                    ]
                },
                {
                    title: 'Panel Admin',
                    links: [
                        ['Dashboard Admin', '#/admin'],
                        ['Kelola Sekolah', '#/admin/schools'],
                        ['Verifikasi Daftar', '#/admin/applications'],
                        ['Kampanye & Donasi', '#/admin/campaigns'],
                        ['Import CSV', '#/admin/import']
                    ]
                }
            ];

            var trayHtml = hudExpanded ? (
                '<div class="demo-tray" role="dialog" aria-label="Jelajah Fitur Pesantrends">' +
                '  <div class="demo-tray-header">' +
                '    <div>' +
                '      <div style="font-size:0.84rem;font-weight:800;">Jelajah Semua Fitur — Pesantrends Preview</div>' +
                '      <div style="font-size:0.68rem;color:#f6d894;">Demo Statis HTML / CSS / JS · Tanpa Database</div>' +
                '    </div>' +
                '    <button type="button" id="hud-tray-close" aria-label="Tutup daftar lengkap" style="background:rgba(255,255,255,0.14);border:0;color:#fff;width:28px;height:28px;border-radius:8px;cursor:pointer;font-size:1rem;">&times;</button>' +
                '  </div>' +
                '  <div class="demo-tray-body">' +
                '    <div class="demo-tray-grid">' +
                groups.map(function (g) {
                    return '<div class="demo-tray-col"><div class="demo-hud-group-title">' + g.title + '</div><div class="demo-hud-links">' +
                        g.links.map(function (lk) {
                            var isCur = ('#' + routePath) === lk[1];
                            return '<a href="' + lk[1] + '" class="demo-hud-link ' + (isCur ? 'is-current' : '') + '" data-hud-nav>' + lk[0] + '</a>';
                        }).join('') +
                        '</div></div>';
                }).join('') +
                '    </div>' +
                '    <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.75rem;border-top:1px solid #e0ede4;padding-top:0.75rem;">' +
                '      <div style="display:flex;flex-wrap:wrap;align-items:center;gap:0.5rem;">' +
                '        <span class="demo-hud-label" style="margin:0;">Mode Pengguna:</span>' +
                '        <div class="demo-persona-grid">' +
                '          <button type="button" data-hud-persona="guest" class="demo-persona-btn ' + (currentRole === 'guest' ? 'is-active' : '') + '">Pengunjung</button>' +
                '          <button type="button" data-hud-persona="parent" class="demo-persona-btn ' + (currentRole === 'parent' ? 'is-active' : '') + '">Orang Tua</button>' +
                '          <button type="button" data-hud-persona="admin" class="demo-persona-btn ' + (currentRole === 'admin' ? 'is-active' : '') + '">Admin</button>' +
                '        </div>' +
                '      </div>' +
                '      <button type="button" data-hud-reset class="demo-hud-reset">' + PD.icon('refresh', 'h-3.5 w-3.5') + '<span>Reset Data Demo</span></button>' +
                '    </div>' +
                '  </div>' +
                '</div>'
            ) : '';

            root.innerHTML = '' +
                '<div class="demo-hud">' +
                trayHtml +
                '  <nav class="demo-dock" aria-label="Navigasi cepat demo">' +
                '    <button type="button" id="hud-brand-toggle" class="demo-dock-brand" aria-expanded="' + (hudExpanded ? 'true' : 'false') + '" title="Lihat semua halaman">' +
                '      <span class="demo-hud-dot" aria-hidden="true"></span>' +
                '      <span>Jelajah</span>' +
                '    </button>' +
                '    <div class="demo-dock-scroll">' +
                dockItems.map(function (it) {
                    var active = it.match(routePath);
                    return '<a href="' + it.href + '" class="demo-dock-link ' + (active ? 'is-current' : '') + '"' + (active ? ' aria-current="page"' : '') + '>' + it.label + '</a>';
                }).join('') +
                '    </div>' +
                '    <span class="demo-dock-divider demo-dock-divider--personas" aria-hidden="true"></span>' +
                '    <div class="demo-dock-personas" role="group" aria-label="Mode pengguna">' +
                '      <button type="button" data-hud-persona="guest" class="demo-dock-btn ' + (currentRole === 'guest' ? 'is-active' : '') + '">Guest</button>' +
                '      <button type="button" data-hud-persona="parent" class="demo-dock-btn ' + (currentRole === 'parent' ? 'is-active' : '') + '">Ortu</button>' +
                '      <button type="button" data-hud-persona="admin" class="demo-dock-btn ' + (currentRole === 'admin' ? 'is-active' : '') + '">Admin</button>' +
                '    </div>' +
                '    <span class="demo-dock-divider" aria-hidden="true"></span>' +
                '    <div class="demo-dock-actions">' +
                '      <button type="button" id="hud-expand-btn" class="demo-dock-btn ' + (hudExpanded ? 'is-active' : '') + '" aria-expanded="' + (hudExpanded ? 'true' : 'false') + '">Semua</button>' +
                '      <button type="button" data-hud-reset class="demo-dock-btn demo-dock-btn--icon demo-dock-btn--reset" title="Reset Data Demo" aria-label="Reset Data Demo">' + PD.icon('refresh', 'h-3.5 w-3.5') + '</button>' +
                '      <button type="button" id="hud-min-btn" class="demo-dock-btn demo-dock-btn--icon" title="Ciutkan widget" aria-label="Ciutkan widget">&minus;</button>' +
                '    </div>' +
                '  </nav>' +
                '</div>';

            var toggleExpand = function () {
                hudExpanded = !hudExpanded;
                PD.layout.renderHud(routePath);
            };
            document.getElementById('hud-brand-toggle').addEventListener('click', toggleExpand);
            document.getElementById('hud-expand-btn').addEventListener('click', toggleExpand);
            document.getElementById('hud-min-btn').addEventListener('click', function () {
                hudExpanded = false;
                hudMinimized = true;
                PD.layout.renderHud(routePath);
            });
            var closeTray = document.getElementById('hud-tray-close');
            if (closeTray) {
                closeTray.addEventListener('click', function () {
                    hudExpanded = false;
                    PD.layout.renderHud(routePath);
                });
            }
            root.querySelectorAll('[data-hud-persona]').forEach(function (btn) {
                btn.addEventListener('click', function () {
                    var role = btn.getAttribute('data-hud-persona');
                    PD.store.setPersona(role);
                    if (role === 'admin') {
                        window.location.hash = '#/admin';
                    } else if (role === 'parent') {
                        window.location.hash = '#/dashboard';
                    } else if (/^\/(admin|dashboard|profil)/.test(routePath)) {
                        window.location.hash = '#/';
                    } else {
                        PD.router.render();
                    }
                });
            });
            root.querySelectorAll('[data-hud-nav]').forEach(function (a) {
                a.addEventListener('click', function () {
                    hudExpanded = false;
                });
            });
            root.querySelectorAll('[data-hud-reset]').forEach(function (btn) {
                btn.addEventListener('click', function () {
                    PD.store.resetDemo();
                    PD.router.render();
                });
            });
        }
    };
})();
