/* Pesantrends Demo — Hash Router & Global Interaction Binder */
(function () {
    'use strict';

    window.PesantrendsDemo = window.PesantrendsDemo || {};
    var PD = window.PesantrendsDemo;

    function parseHash() {
        var raw = (window.location.hash || '#/').replace(/^#/, '');
        if (!raw || raw[0] !== '/') raw = '/' + raw;
        var qIdx = raw.indexOf('?');
        var path = qIdx === -1 ? raw : raw.slice(0, qIdx);
        var qs = qIdx === -1 ? '' : raw.slice(qIdx + 1);
        if (path.length > 1 && path.endsWith('/')) path = path.slice(0, -1);
        var query = {};
        if (qs) {
            new URLSearchParams(qs).forEach(function (v, k) { query[k] = v; });
        }
        return { path: path, query: query };
    }

    function matchRoute(path, query) {
        var m;
        if (path === '/' || path === '') return PD.pages.home({}, query);

        // Donations
        if (path === '/bantu-pesantren') return PD.pages.donationsIndex({}, query);
        if ((m = path.match(/^\/bantu-pesantren\/bayar\/([^/]+)$/))) return PD.pages.donationPayment({ id: decodeURIComponent(m[1]) }, query);
        if ((m = path.match(/^\/bantu-pesantren\/sukses\/([^/]+)$/))) return PD.pages.donationResult({ id: decodeURIComponent(m[1]) }, query, true);
        if ((m = path.match(/^\/bantu-pesantren\/gagal\/([^/]+)$/))) return PD.pages.donationResult({ id: decodeURIComponent(m[1]) }, query, false);
        if ((m = path.match(/^\/bantu-pesantren\/([^/]+)$/))) return PD.pages.donationShow({ slug: decodeURIComponent(m[1]) }, query);

        // Schools
        if (path === '/sekolah') return PD.pages.schoolsIndex({}, query);
        if ((m = path.match(/^\/sekolah\/([^/]+)$/))) return PD.pages.schoolShow({ slug: decodeURIComponent(m[1]) }, query);

        // Compare & Calculator
        if (path === '/bandingkan') return PD.pages.compare({}, query);
        if (path === '/kalkulator') return PD.pages.calculator({}, query);

        // Bimbel
        if (path === '/bimbel') return PD.pages.bimbelIndex({}, query);
        if ((m = path.match(/^\/bimbel\/bayar\/([^/]+)$/))) return PD.pages.bimbelPayment({ id: decodeURIComponent(m[1]) }, query);
        if ((m = path.match(/^\/bimbel\/sukses\/([^/]+)$/))) return PD.pages.bimbelSuccess({ id: decodeURIComponent(m[1]) }, query);
        if ((m = path.match(/^\/bimbel\/bukti\/([^/]+)$/))) return PD.pages.bimbelProof({ id: decodeURIComponent(m[1]) }, query);
        if ((m = path.match(/^\/bimbel\/([^/]+)$/))) return PD.pages.bimbelShow({ slug: decodeURIComponent(m[1]) }, query);

        // Articles
        if (path === '/artikel') return PD.pages.articlesIndex({}, query);
        if ((m = path.match(/^\/artikel\/([^/]+)$/))) return PD.pages.articleShow({ slug: decodeURIComponent(m[1]) }, query);

        // SEO pages
        if (path === '/sekolah-terbaik') return PD.pages.seoIndex('sekolah');
        if ((m = path.match(/^\/sekolah-terbaik\/([^/]+)$/))) return PD.pages.seoCity('sekolah', { city: decodeURIComponent(m[1]) });
        if (path === '/pesantren-terbaik') return PD.pages.seoIndex('pesantren');
        if ((m = path.match(/^\/pesantren-terbaik\/([^/]+)$/))) return PD.pages.seoCity('pesantren', { city: decodeURIComponent(m[1]) });

        // Auth & Account
        if (path === '/masuk') return PD.pages.login({}, query);
        if (path === '/daftar') return PD.pages.register({}, query);
        if (path === '/dashboard') return PD.pages.dashboard({}, query);
        if (path === '/profil') return PD.pages.profile({}, query);

        // Onboarding & Receipt
        if (path === '/orang-tua/daftar') return PD.pages.applyWizard({}, query);
        if ((m = path.match(/^\/orang-tua\/pendaftaran\/([^/]+)$/))) return PD.pages.applicationShow({ id: decodeURIComponent(m[1]) }, query);
        if ((m = path.match(/^\/bukti\/([^/]+)$/))) return PD.pages.paymentProof({ id: decodeURIComponent(m[1]) }, query);

        // Admin panel
        if (path === '/admin') return PD.pages.admin({ section: 'dashboard' }, query);
        if ((m = path.match(/^\/admin\/([^/]+)$/))) return PD.pages.admin({ section: decodeURIComponent(m[1]) }, query);

        return {
            title: 'Halaman Tidak Ditemukan — Pesantrends',
            html: '<div class="container-app py-20 text-center"><h1 class="text-3xl font-extrabold text-forest-950">404</h1><p class="mt-2 text-ink-soft">Halaman tidak ditemukan di demo ini.</p><a href="#/" class="btn-primary mt-6">Kembali ke Beranda</a></div>'
        };
    }

    function bindGlobalInteractions() {
        document.querySelectorAll('[data-dialog-open]').forEach(function (btn) {
            btn.addEventListener('click', function () {
                var dlg = document.getElementById(btn.dataset.dialogOpen);
                if (dlg && typeof dlg.showModal === 'function') dlg.showModal();
            });
        });

        document.querySelectorAll('[data-dialog-close]').forEach(function (btn) {
            btn.addEventListener('click', function () {
                var dlg = btn.closest('dialog');
                if (dlg) dlg.close();
            });
        });

        document.querySelectorAll('dialog[data-light-dismiss]').forEach(function (dlg) {
            dlg.addEventListener('click', function (e) {
                if (e.target === dlg) dlg.close();
            });
        });

        document.querySelectorAll('[data-copy-link]').forEach(function (btn) {
            btn.addEventListener('click', function () {
                var url = btn.dataset.copyLink || window.location.href;
                var label = btn.querySelector('[data-copy-label]');
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    navigator.clipboard.writeText(url).then(function () {
                        if (label) {
                            var orig = label.textContent;
                            label.textContent = 'Tautan disalin';
                            setTimeout(function () { label.textContent = orig; }, 1800);
                        }
                        PD.notify('Tautan berhasil disalin.', 'success');
                    }).catch(function () {
                        PD.notify('Salin tautan manual dari address bar.', 'info');
                    });
                } else {
                    PD.notify('Salin tautan manual dari address bar.', 'info');
                }
            });
        });
    }

    PD.router = {
        render: function (shouldScrollTop) {
            var root = document.getElementById('app-root');
            if (!root) return;
            var route = parseHash();
            var page = matchRoute(route.path, route.query);

            document.title = page.title || 'Pesantrends — Demo Interaktif';

            if (page.layout === 'admin') {
                root.innerHTML = page.html;
            } else {
                root.innerHTML = '' +
                    '<div class="min-h-screen flex flex-col bg-white">' +
                    '  <a href="#main-content" class="skip-link">Lewati ke konten utama</a>' +
                    PD.layout.renderNavbar(route.path) +
                    '  <main id="main-content" tabindex="-1" class="flex-1 demo-view-enter">' + page.html + '</main>' +
                    PD.layout.renderFooter() +
                    PD.layout.renderMobileBottomNav(route.path) +
                    '</div>';
                PD.layout.bindChrome();
            }

            bindGlobalInteractions();
            if (typeof page.bind === 'function') {
                page.bind();
            }
            PD.layout.renderHud(route.path);

            if (shouldScrollTop) {
                window.scrollTo({ top: 0, behavior: 'auto' });
            }
        }
    };

    document.addEventListener('DOMContentLoaded', function () {
        window.addEventListener('hashchange', function () {
            PD.router.render(true);
        });
        if (!window.location.hash) {
            window.location.replace('#/');
        }
        PD.router.render(false);
    });
})();
