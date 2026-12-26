/* ==========================================================================
   Marhaba Karpet Demo — Figma-Style Floating Showcase Bar & Feature Tour
   Auto-injects onto every page in preview/ (hidden during print).
   ========================================================================== */
(function (root) {
    'use strict';

    var MD = (root.MarhabaDemo = root.MarhabaDemo || {});
    var COLLAPSE_KEY = 'mk_demo_bar_collapsed';

    function getCurrentPageKey() {
        return (document.documentElement && document.documentElement.getAttribute('data-page')) || 'storefront';
    }

    function isCollapsed() {
        try { return root.sessionStorage.getItem(COLLAPSE_KEY) === '1'; } catch (e) { return false; }
    }

    function setCollapsed(val) {
        try { root.sessionStorage.setItem(COLLAPSE_KEY, val ? '1' : '0'); } catch (e) { /* ignore */ }
    }

    function buildTourModal() {
        var existing = document.getElementById('mk-demo-tour');
        if (existing) return existing;

        var modal = document.createElement('div');
        modal.id = 'mk-demo-tour';
        modal.className = 'no-print mk-hidden';
        modal.setAttribute('role', 'dialog');
        modal.setAttribute('aria-modal', 'true');
        modal.setAttribute('aria-labelledby', 'mk-tour-title');

        var groups = [
            {
                title: '1. Storefront & Katalog Publik',
                items: [
                    { href: MD.pageUrl('index.html?intro=1'), title: 'Luxury Silk-Curtain Intro', desc: 'Animasi pembuka tirai beludru emas sebelum masuk ke beranda.' },
                    { href: MD.pageUrl('index.html#katalog'), title: 'Toggle Harga Ecer vs Reseller', desc: '20 produk asli @tanahabangkarpets, pencarian & filter kategori.' },
                    { href: MD.pageUrl('index.html#bantu-pilih'), title: 'Bantu Pilih Karpet (3-Tap Advisor)', desc: 'Rekomendasi pintar tanpa API + kirim ringkasan ke WhatsApp.' },
                    { href: MD.pageUrl('product.html?slug=karpet-masjid-turki-marun-polkadot-emas'), title: 'Halaman Detail Produk', desc: 'Spesifikasi lengkap, kalkulator tertanam & produk sejenis.' }
                ]
            },
            {
                title: '2. Kalkulator Harga Fix & Nota Digital',
                items: [
                    { href: MD.pageUrl('index.html#katalog'), title: 'Kalkulator m² / m lari / Satuan', desc: 'Hitung ukuran standar, custom, potongan cepat & add-on.' },
                    { href: MD.pageUrl('nota.html?invoice=MK-20261129-001'), title: 'Nota Harga Fix (Web Storefront)', desc: 'Tampilan layar modern + layout cetak PDF hitam-putih padat.' },
                    { href: MD.pageUrl('nota.html?invoice=MK-MNL-20261130-001'), title: 'Nota Manual Multi-Item + DP', desc: 'Contoh nota grosir reseller dengan diskon & sisa pelunasan.' },
                    { href: MD.pageUrl('index.html#showroom'), title: 'Showroom Pusat & Google Maps', desc: 'Informasi cabang tunggal Tanah Abang & galeri Instagram.' }
                ]
            },
            {
                title: '3. Katalog Majalah A4 (Lookbook PDF)',
                items: [
                    { href: MD.pageUrl('katalog.html?theme=obsidian&layout=showcase&price_mode=none'), title: 'Tema Atelier Obsidian & Emas', desc: 'Sampul gelap mewah, layout Showcase 2 produk/halaman A4.' },
                    { href: MD.pageUrl('katalog.html?theme=ivory&layout=editorial&price_mode=retail'), title: 'Tema Ivory Minimalis (Editorial)', desc: '1 produk unggulan + grid pendamping dengan harga ecer.' },
                    { href: MD.pageUrl('katalog.html?theme=emerald&layout=grid&price_mode=both'), title: 'Tema Royal Zamrud (Grid 4/Hal)', desc: 'Cocok untuk proposal masjid — harga ecer & reseller.' },
                    { href: MD.pageUrl('admin/catalogue.html'), title: 'Generator Katalog Majalah', desc: 'Pilih produk, tema, layout & estimasi halaman A4 otomatis.' }
                ]
            },
            {
                title: '4. Panel Admin & Operasional (Tanpa DB)',
                items: [
                    { href: MD.pageUrl('admin/login.html'), title: 'Login Admin Demo', desc: 'Akun demo siap pakai (1 klik masuk tanpa database).' },
                    { href: MD.pageUrl('admin/index.html'), title: 'Dashboard Ringkasan', desc: 'Statistik omzet, pesanan baru & nota manual secara real-time.' },
                    { href: MD.pageUrl('admin/manual-nota.html'), title: 'Buat Nota Manual Toko', desc: 'Tambah banyak baris barang, auto-fill katalog, diskon & DP.' },
                    { href: MD.pageUrl('admin/products.html'), title: 'Kelola Produk & Harga Kosong', desc: '17 tipe satuan & opsi "Hubungi Admin" (Tanya Harga via WA).' }
                ]
            }
        ];

        var groupsHtml = groups.map(function (g) {
            var itemsHtml = g.items.map(function (it) {
                return (
                    '<a href="' + MD.escapeHtml(it.href) + '" class="mk-tour-item">' +
                        '<div>' +
                            '<div class="mk-tour-item-title">' + MD.escapeHtml(it.title) + '</div>' +
                            '<div class="mk-tour-item-desc">' + MD.escapeHtml(it.desc) + '</div>' +
                        '</div>' +
                        '<span class="mk-tour-arrow">&rarr;</span>' +
                    '</a>'
                );
            }).join('');
            return (
                '<div class="mk-tour-group">' +
                    '<div class="mk-tour-group-title">' + MD.escapeHtml(g.title) + '</div>' +
                    itemsHtml +
                '</div>'
            );
        }).join('');

        modal.innerHTML =
            '<div class="mk-tour-panel" data-modal-panel>' +
                '<div class="mk-tour-header">' +
                    '<div>' +
                        '<div style="font-size:10px;font-weight:800;letter-spacing:0.18em;text-transform:uppercase;color:#F6D37A;">Tur Fitur Interaktif &bull; Pure HTML/CSS/JS</div>' +
                        '<h2 id="mk-tour-title" style="margin:4px 0 0;font-size:20px;font-weight:800;">Apa yang Dikerjakan di Marhaba Karpet</h2>' +
                        '<p style="margin:4px 0 0;font-size:12px;color:rgba(226,232,240,0.9);">Klik salah satu kartu untuk langsung melompat ke layar atau fitur tersebut. Semua perubahan disimpan sementara di browser (localStorage).</p>' +
                    '</div>' +
                    '<button type="button" class="mk-tour-close" id="mk-tour-close-btn" aria-label="Tutup">&times;</button>' +
                '</div>' +
                '<div class="mk-tour-body">' + groupsHtml + '</div>' +
                '<div class="mk-tour-footer">' +
                    '<span><strong>Info Demo:</strong> Tanpa database &amp; tanpa server backend. Akun admin: <code>admin@karpetmarhaba.com</code> / <code>marhaba2026</code></span>' +
                    '<button type="button" id="mk-tour-reset-btn" style="border:1px solid #CBD5E1;background:#ffffff;color:#0F172A;border-radius:999px;padding:6px 12px;font-size:11px;font-weight:800;cursor:pointer;">Reset Data Demo</button>' +
                '</div>' +
            '</div>';

        document.body.appendChild(modal);

        function closeTour() {
            modal.classList.add('mk-hidden');
        }

        modal.querySelector('#mk-tour-close-btn').addEventListener('click', closeTour);
        modal.addEventListener('click', function (e) {
            if (e.target === modal) closeTour();
        });
        root.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && !modal.classList.contains('mk-hidden')) closeTour();
        });
        modal.querySelector('#mk-tour-reset-btn').addEventListener('click', function () {
            if (confirm('Reset seluruh data demo (produk, pesanan, nota & pengaturan) kembali ke data awal?')) {
                MD.resetDemo();
                MD.toast('Data demo berhasil direset ke kondisi awal.', 'success');
                setTimeout(function () { root.location.reload(); }, 450);
            }
        });

        return modal;
    }

    function renderBar() {
        var pageKey = getCurrentPageKey();
        var old = document.getElementById('mk-demo-bar');
        if (old) old.remove();

        document.body.classList.add('mk-has-demo-bar');
        if (pageKey.indexOf('admin') === 0) document.body.classList.add('mk-is-admin');
        if (pageKey === 'login') document.body.classList.add('mk-is-login');
        if (pageKey === 'magazine') document.body.classList.add('mk-is-magazine');
        if (pageKey === 'nota') document.body.classList.add('mk-is-nota');

        var bar = document.createElement('div');
        bar.id = 'mk-demo-bar';
        bar.className = 'no-print';
        bar.setAttribute('aria-label', 'Navigasi Demo Interaktif');

        if (isCollapsed()) {
            bar.innerHTML =
                '<button type="button" class="mk-demo-pill-collapsed" id="mk-demo-expand-btn">' +
                    '<span class="mk-demo-dot"></span>' +
                    '<span>DEMO MODE</span>' +
                    '<span style="color:#ffffff;">&#9650;</span>' +
                '</button>';
            document.body.appendChild(bar);
            bar.querySelector('#mk-demo-expand-btn').addEventListener('click', function () {
                setCollapsed(false);
                renderBar();
            });
            return;
        }

        var isAdminSection = pageKey.indexOf('admin') === 0;
        var navItems = [
            { key: 'storefront', label: 'Storefront', href: MD.pageUrl('index.html') },
            { key: 'product', label: 'Produk', href: MD.pageUrl('product.html?slug=karpet-masjid-turki-marun-polkadot-emas') },
            { key: 'nota', label: 'Nota', href: MD.pageUrl('nota.html?invoice=MK-20261129-001') },
            { key: 'magazine', label: 'Katalog A4', href: MD.pageUrl('katalog.html') },
            { key: 'login', label: 'Login', href: MD.pageUrl('admin/login.html') },
            { key: 'admin', label: 'Admin', href: MD.pageUrl('admin/index.html'), active: isAdminSection }
        ];

        var linksHtml = navItems.map(function (it) {
            var active = typeof it.active === 'boolean' ? it.active : (pageKey === it.key);
            return '<a href="' + MD.escapeHtml(it.href) + '" class="mk-demo-link' + (active ? ' is-active' : '') + '">' + MD.escapeHtml(it.label) + '</a>';
        }).join('');

        var replayBtnHtml = pageKey === 'storefront'
            ? '<button type="button" class="mk-demo-link mk-demo-btn-icon" id="mk-demo-replay-btn" title="Putar ulang animasi intro">Intro</button>'
            : '';

        bar.innerHTML =
            '<div class="mk-demo-bar-inner">' +
                '<span class="mk-demo-badge" title="Demo statis tanpa database">' +
                    '<span class="mk-demo-dot"></span>' +
                    '<span>DEMO</span>' +
                '</span>' +
                '<div class="mk-demo-links">' + linksHtml + '</div>' +
                '<span class="mk-demo-divider"></span>' +
                '<button type="button" class="mk-demo-link mk-demo-btn-gold" id="mk-demo-tour-btn">Fitur Demo</button>' +
                replayBtnHtml +
                '<button type="button" class="mk-demo-link mk-demo-btn-icon" id="mk-demo-reset-btn" title="Reset data demo ke awal">Reset</button>' +
                '<button type="button" class="mk-demo-link mk-demo-btn-icon" id="mk-demo-collapse-btn" title="Sembunyikan bar demo">&times;</button>' +
            '</div>';

        document.body.appendChild(bar);

        bar.querySelector('#mk-demo-tour-btn').addEventListener('click', function () {
            var modal = buildTourModal();
            modal.classList.remove('mk-hidden');
            if (MD.animateModalOpen) MD.animateModalOpen(modal);
        });

        var replayBtn = bar.querySelector('#mk-demo-replay-btn');
        if (replayBtn) {
            replayBtn.addEventListener('click', function () {
                if (MD.replayIntro) MD.replayIntro();
            });
        }

        bar.querySelector('#mk-demo-reset-btn').addEventListener('click', function () {
            if (confirm('Reset seluruh data demo kembali ke data awal?')) {
                MD.resetDemo();
                MD.toast('Data demo berhasil direset.', 'success');
                setTimeout(function () { root.location.reload(); }, 400);
            }
        });

        bar.querySelector('#mk-demo-collapse-btn').addEventListener('click', function () {
            setCollapsed(true);
            renderBar();
        });
    }

    function initDemoBar() {
        renderBar();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initDemoBar);
    } else {
        initDemoBar();
    }
})(window);
