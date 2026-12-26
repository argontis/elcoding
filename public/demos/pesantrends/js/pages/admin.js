/* Pesantrends Demo — Filament-Inspired Admin Panel (/admin) */
(function () {
    'use strict';

    window.PesantrendsDemo = window.PesantrendsDemo || {};
    var PD = window.PesantrendsDemo;
    PD.pages = PD.pages || {};

    function renderShell(section, title, bodyHtml) {
        var state = PD.store.get();
        var pendingApps = state.applications.filter(function (a) { return a.status === 'submitted' || a.status === 'payment_pending'; }).length;

        var navItems = [
            { group: 'Utama', items: [{ key: 'dashboard', label: 'Dashboard', icon: 'home', href: '#/admin' }] },
            {
                group: 'Katalog', items: [
                    { key: 'schools', label: 'Sekolah', icon: 'graduation-cap', href: '#/admin/schools', badge: state.schools.length },
                    { key: 'import', label: 'Import CSV', icon: 'upload', href: '#/admin/import' }
                ]
            },
            {
                group: 'Onboarding', items: [
                    { key: 'applications', label: 'Pendaftaran', icon: 'file-text', href: '#/admin/applications', badge: pendingApps || null }
                ]
            },
            {
                group: 'Donasi & Bimbel', items: [
                    { key: 'campaigns', label: 'Kampanye', icon: 'heart', href: '#/admin/campaigns', badge: state.campaigns.length },
                    { key: 'donations', label: 'Donasi', icon: 'wallet', href: '#/admin/donations', badge: state.donations.length },
                    { key: 'mentors', label: 'Mentor Bimbel', icon: 'users', href: '#/admin/mentors', badge: state.mentors.length },
                    { key: 'bookings', label: 'Pesanan Bimbel', icon: 'calendar', href: '#/admin/bookings', badge: state.mentorBookings.length }
                ]
            },
            {
                group: 'Konten', items: [
                    { key: 'articles', label: 'Artikel & Testimoni', icon: 'newspaper', href: '#/admin/articles', badge: state.articles.length }
                ]
            }
        ];

        return '' +
            '<div class="admin-shell">' +
            '  <div id="admin-backdrop" class="admin-sidebar-backdrop"></div>' +
            '  <aside id="admin-sidebar" class="admin-sidebar">' +
            '    <a href="#/admin" class="admin-brand">' +
            '      <img src="assets/images/icon.svg" alt="" class="h-6 w-6">' +
            '      <span>Pesantrends Admin</span>' +
            '    </a>' +
            navItems.map(function (sec) {
                return '<div class="admin-nav-section"><div class="admin-nav-heading">' + sec.group + '</div>' +
                    sec.items.map(function (it) {
                        var act = section === it.key;
                        return '<a href="' + it.href + '" class="admin-nav-item ' + (act ? 'is-active' : '') + '">' +
                            PD.icon(it.icon, 'h-4 w-4 shrink-0') +
                            '<span>' + it.label + '</span>' +
                            (it.badge !== undefined && it.badge !== null ? '<span class="admin-nav-badge">' + it.badge + '</span>' : '') +
                            '</a>';
                    }).join('') + '</div>';
            }).join('') +
            '    <div style="margin-top:auto;padding:1rem;border-top:1px solid #f3f4f6;">' +
            '      <a href="#/" class="admin-btn admin-btn--outline" style="width:100%;">' + PD.icon('external-link', 'h-3.5 w-3.5') + '<span>Lihat Situs Publik</span></a>' +
            '    </div>' +
            '  </aside>' +
            '  <div class="admin-main">' +
            '    <header class="admin-topbar">' +
            '      <div style="display:flex;align-items:center;gap:0.75rem;">' +
            '        <button type="button" id="admin-menu-btn" class="admin-btn admin-btn--outline lg:hidden" aria-label="Menu admin">' + PD.icon('menu', 'h-4 w-4') + '</button>' +
            '        <h1 style="font-size:1rem;font-weight:800;margin:0;">' + PD.escapeHtml(title) + '</h1>' +
            '      </div>' +
            '      <div style="display:flex;align-items:center;gap:0.5rem;">' +
            '        <span class="admin-badge admin-badge--amber">Demo Filament UI</span>' +
            '        <a href="#/dashboard" class="admin-btn admin-btn--outline hidden sm:inline-flex">Mode Orang Tua</a>' +
            '      </div>' +
            '    </header>' +
            '    <main class="admin-content demo-view-enter">' + bodyHtml + '</main>' +
            '  </div>' +
            '</div>';
    }

    function bindShellCommon() {
        var btn = document.getElementById('admin-menu-btn');
        var sb = document.getElementById('admin-sidebar');
        var bd = document.getElementById('admin-backdrop');
        if (btn && sb && bd) {
            btn.addEventListener('click', function () { sb.classList.toggle('is-open'); bd.classList.toggle('is-open'); });
            bd.addEventListener('click', function () { sb.classList.remove('is-open'); bd.classList.remove('is-open'); });
        }
    }

    function buildDashboard() {
        var state = PD.store.get();
        var paidApps = state.applications.filter(function (a) { return a.payment && a.payment.status === 'paid'; });
        var pendingApps = state.applications.filter(function (a) { return !a.payment || a.payment.status !== 'paid'; });
        var revenue = paidApps.reduce(function (s, a) { return s + Number(a.payment.amount || 0); }, 0);
        var donationTotal = state.donations.filter(function (d) { return d.status === 'paid'; }).reduce(function (s, d) { return s + Number(d.amount || 0); }, 0);

        var groups = [
            { name: 'Katalog', icon: 'layers', desc: 'Kelola data sekolah, program, fasilitas & import CSV.', links: [['Sekolah', '#/admin/schools'], ['Import CSV', '#/admin/import']] },
            { name: 'Onboarding', icon: 'file-text', desc: 'Pantau pendaftaran santri dan verifikasi pembayaran.', links: [['Pendaftaran', '#/admin/applications']] },
            { name: 'Donasi', icon: 'heart', desc: 'Kelola kampanye penggalangan dana & riwayat donatur.', links: [['Kampanye', '#/admin/campaigns'], ['Donasi', '#/admin/donations']] },
            { name: 'Bimbel', icon: 'users', desc: 'Kelola mentor les privat dan pesanan bimbel online.', links: [['Mentor', '#/admin/mentors'], ['Pesanan', '#/admin/bookings']] },
            { name: 'Konten & SEO', icon: 'newspaper', desc: 'Artikel, testimoni, dan landing page kota SEO.', links: [['Artikel', '#/admin/articles'], ['SEO Kota', '#/sekolah-terbaik']] },
            { name: 'Situs Publik', icon: 'globe', desc: 'Tinjau tampilan langsung yang dilihat orang tua.', links: [['Beranda', '#/'], ['Cari Sekolah', '#/sekolah']] }
        ];

        return '' +
            '<div style="margin-bottom:1.25rem;">' +
            '  <h2 style="font-size:1.35rem;font-weight:800;margin:0;color:#111827;">Selamat Datang di Dashboard Admin</h2>' +
            '  <p style="font-size:0.85rem;color:#6b7280;margin:0.25rem 0 0;">Seluruh statistik di bawah ini terhubung langsung ke aksi Anda di halaman publik &amp; orang tua.</p>' +
            '</div>' +
            '<div class="admin-kpi-grid" style="margin-bottom:1.5rem;">' +
            '  <div class="admin-kpi"><div class="admin-kpi-label"><span>Total Pendaftaran</span>' + PD.icon('file-text', 'h-4 w-4 text-forest-700') + '</div><div class="admin-kpi-value">' + state.applications.length + '</div><div class="admin-kpi-sub" style="color:#12462a;">' + pendingApps.length + ' menunggu proses</div></div>' +
            '  <div class="admin-kpi"><div class="admin-kpi-label"><span>Sudah Bayar (PPDB)</span>' + PD.icon('check-circle', 'h-4 w-4 text-forest-600') + '</div><div class="admin-kpi-value">' + paidApps.length + '</div><div class="admin-kpi-sub" style="color:#166534;">Terverifikasi lunas</div></div>' +
            '  <div class="admin-kpi"><div class="admin-kpi-label"><span>Pendapatan Pendaftaran</span>' + PD.icon('wallet', 'h-4 w-4 text-gold-600') + '</div><div class="admin-kpi-value" style="font-size:1.25rem;">' + PD.formatRupiah(revenue) + '</div><div class="admin-kpi-sub" style="color:#92400e;">Donasi: ' + PD.formatRupiah(donationTotal) + '</div></div>' +
            '  <div class="admin-kpi"><div class="admin-kpi-label"><span>Jumlah Sekolah</span>' + PD.icon('graduation-cap', 'h-4 w-4 text-forest-700') + '</div><div class="admin-kpi-value">' + state.schools.length + '</div><div class="admin-kpi-sub" style="color:#4b5563;">' + state.schools.filter(function (s) { return s.registration_open; }).length + ' pendaftaran buka</div></div>' +
            '</div>' +
            '<div class="admin-card" style="margin-bottom:1.25rem;">' +
            '  <div class="admin-card-head"><div><h3 style="font-size:0.95rem;font-weight:800;margin:0;">Menu Navigasi</h3><p style="font-size:0.75rem;color:#6b7280;margin:0;">Pilih kategori untuk mengelola data</p></div></div>' +
            '  <div class="admin-card-body"><div class="admin-group-grid">' +
            groups.map(function (g) {
                return '<div style="border:1px solid #e5e7eb;border-radius:0.75rem;padding:1rem;background:#fff;">' +
                    '<div style="display:flex;align-items:center;gap:0.75rem;margin-bottom:0.65rem;">' +
                    '  <div style="width:2.35rem;height:2.35rem;border-radius:0.5rem;background:#12462a;color:#fff;display:flex;align-items:center;justify-content:center;">' + PD.icon(g.icon, 'h-4 w-4') + '</div>' +
                    '  <div><div style="font-weight:700;font-size:0.9rem;">' + g.name + '</div><div style="font-size:0.7rem;color:#6b7280;">' + g.links.length + ' menu</div></div>' +
                    '</div>' +
                    '<p style="font-size:0.78rem;color:#4b5563;margin:0 0 0.65rem;line-height:1.45;">' + g.desc + '</p>' +
                    '<div style="display:flex;flex-wrap:wrap;gap:0.4rem;">' + g.links.map(function (lk) { return '<a href="' + lk[1] + '" class="admin-btn admin-btn--outline" style="font-size:0.72rem;padding:0.3rem 0.6rem;">' + lk[0] + ' &rarr;</a>'; }).join('') + '</div>' +
                    '</div>';
            }).join('') +
            '  </div></div>' +
            '</div>';
    }

    function buildSchools() {
        var state = PD.store.get();
        return '' +
            '<div class="admin-card">' +
            '  <div class="admin-card-head">' +
            '    <div><h2 style="font-size:1rem;font-weight:800;margin:0;">Kelola Sekolah (' + state.schools.length + ')</h2><p style="font-size:0.75rem;color:#6b7280;margin:0;">Tambah data baru, ubah status pendaftaran, atau export CSV.</p></div>' +
            '    <div style="display:flex;flex-wrap:wrap;gap:0.5rem;">' +
            '      <button type="button" id="adm-export-csv" class="admin-btn admin-btn--outline">' + PD.icon('download', 'h-3.5 w-3.5') + '<span>Export CSV</span></button>' +
            '      <button type="button" id="adm-open-add-school" class="admin-btn admin-btn--primary">' + PD.icon('plus', 'h-3.5 w-3.5') + '<span>Tambah Sekolah</span></button>' +
            '    </div>' +
            '  </div>' +
            '  <div class="admin-table-wrap"><table class="admin-table">' +
            '    <thead><tr><th>Sekolah</th><th>Tipe</th><th>Kota</th><th>SPP / Bulan</th><th>Status PPDB</th><th>Aksi</th></tr></thead>' +
            '    <tbody>' +
            state.schools.map(function (s) {
                return '<tr>' +
                    '<td><div style="display:flex;align-items:center;gap:0.65rem;"><img src="' + PD.escapeHtml(s.image) + '" alt="" style="width:44px;height:32px;border-radius:6px;object-fit:cover;"><div><div style="font-weight:700;">' + PD.escapeHtml(s.name) + '</div><div style="font-size:0.72rem;color:#6b7280;">Akreditasi ' + PD.escapeHtml(s.accreditation) + ' &middot; ' + s.students_count + ' siswa</div></div></div></td>' +
                    '<td>' + PD.escapeHtml(s.type) + '</td>' +
                    '<td>' + PD.escapeHtml(s.city) + '</td>' +
                    '<td style="font-weight:700;">' + PD.formatRupiah(s.spp_monthly) + '</td>' +
                    '<td><span class="admin-badge ' + (s.registration_open ? 'admin-badge--green' : 'admin-badge--red') + '">' + (s.registration_open ? 'Buka' : 'Tutup') + '</span></td>' +
                    '<td><div style="display:flex;gap:0.35rem;"><button type="button" data-toggle-open="' + s.id + '" class="admin-btn admin-btn--outline" style="font-size:0.72rem;">' + (s.registration_open ? 'Tutup' : 'Buka') + '</button><a href="#/sekolah/' + PD.escapeHtml(s.slug) + '" class="admin-btn admin-btn--outline" style="font-size:0.72rem;">Lihat</a></div></td>' +
                    '</tr>';
            }).join('') +
            '    </tbody></table></div>' +
            '</div>' +
            '<dialog id="adm-add-school-dlg" data-light-dismiss class="demo-dialog w-[92vw] max-w-lg rounded-2xl bg-white shadow-2xl">' +
            '  <div style="padding:1.25rem 1.5rem;">' +
            '    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.85rem;"><h3 style="font-size:1rem;font-weight:800;margin:0;">Tambah Sekolah Baru</h3><button type="button" data-dialog-close style="border:0;background:transparent;font-size:1.3rem;cursor:pointer;">&times;</button></div>' +
            '    <form id="adm-add-school-form" style="display:flex;flex-direction:column;gap:0.75rem;">' +
            '      <div><label style="font-size:0.75rem;font-weight:700;">Nama Sekolah</label><input name="name" required value="Pondok Pesantren Daarut Tauhiid Bandung" class="admin-input" style="margin-top:0.25rem;"></div>' +
            '      <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.65rem;">' +
            '        <div><label style="font-size:0.75rem;font-weight:700;">Kota</label><input name="city" required value="Bandung" class="admin-input" style="margin-top:0.25rem;"></div>' +
            '        <div><label style="font-size:0.75rem;font-weight:700;">Provinsi</label><input name="province" required value="Jawa Barat" class="admin-input" style="margin-top:0.25rem;"></div>' +
            '      </div>' +
            '      <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.65rem;">' +
            '        <div><label style="font-size:0.75rem;font-weight:700;">SPP Bulanan (Rp)</label><input name="spp_monthly" type="number" value="1500000" class="admin-input" style="margin-top:0.25rem;"></div>' +
            '        <div><label style="font-size:0.75rem;font-weight:700;">Uang Pangkal (Rp)</label><input name="uang_pangkal" type="number" value="15000000" class="admin-input" style="margin-top:0.25rem;"></div>' +
            '      </div>' +
            '      <div><label style="font-size:0.75rem;font-weight:700;">Alamat</label><input name="address" value="Jl. Gegerkalong Girang No. 38, Bandung" class="admin-input" style="margin-top:0.25rem;"></div>' +
            '      <div style="display:flex;justify-content:flex-end;gap:0.5rem;margin-top:0.5rem;"><button type="button" data-dialog-close class="admin-btn admin-btn--outline">Batal</button><button type="submit" class="admin-btn admin-btn--primary">Simpan Sekolah</button></div>' +
            '    </form>' +
            '  </div>' +
            '</dialog>';
    }

    function buildApplications() {
        var state = PD.store.get();
        return '' +
            '<div class="admin-card">' +
            '  <div class="admin-card-head"><div><h2 style="font-size:1rem;font-weight:800;margin:0;">Verifikasi Pendaftaran (' + state.applications.length + ')</h2><p style="font-size:0.75rem;color:#6b7280;margin:0;">Perubahan status langsung terlihat di Dashboard Orang Tua &amp; Bukti Pembayaran.</p></div></div>' +
            '  <div class="admin-table-wrap"><table class="admin-table">' +
            '    <thead><tr><th>Kode</th><th>Santri</th><th>Sekolah Tujuan</th><th>Tagihan</th><th>Status</th><th>Aksi Verifikasi</th></tr></thead>' +
            '    <tbody>' +
            state.applications.map(function (a) {
                var s = PD.store.getSchoolById(a.school_id);
                var meta = PD.STATUS_META[a.status] || PD.STATUS_META.submitted;
                return '<tr>' +
                    '<td style="font-family:monospace;font-weight:700;">' + PD.escapeHtml(a.id) + '</td>' +
                    '<td><div style="font-weight:700;">' + PD.escapeHtml(a.student_name) + '</div><div style="font-size:0.72rem;color:#6b7280;">Wali: ' + PD.escapeHtml(a.parent_name) + '</div></td>' +
                    '<td>' + PD.escapeHtml(s ? s.name : '-') + '</td>' +
                    '<td style="font-weight:700;">' + PD.formatRupiah(a.payment ? a.payment.amount : 0) + '</td>' +
                    '<td><span class="admin-badge admin-badge--' + meta.badge + '">' + meta.label + '</span></td>' +
                    '<td><div style="display:flex;flex-wrap:wrap;gap:0.35rem;">' +
                    (a.status !== 'verified' && a.status !== 'paid' ? '<button type="button" data-app-act="verified" data-app-id="' + PD.escapeHtml(a.id) + '" class="admin-btn admin-btn--outline" style="font-size:0.7rem;">Verifikasi</button>' : '') +
                    (a.status !== 'paid' ? '<button type="button" data-app-act="paid" data-app-id="' + PD.escapeHtml(a.id) + '" class="admin-btn admin-btn--primary" style="font-size:0.7rem;">Bayar Manual</button>' : '') +
                    (a.status !== 'rejected' ? '<button type="button" data-app-act="rejected" data-app-id="' + PD.escapeHtml(a.id) + '" class="admin-btn admin-btn--danger" style="font-size:0.7rem;">Tolak</button>' : '') +
                    '<a href="#/bukti/' + PD.escapeHtml(a.id) + '" class="admin-btn admin-btn--outline" style="font-size:0.7rem;">Resi</a>' +
                    '</div></td></tr>';
            }).join('') +
            '    </tbody></table></div>' +
            '</div>';
    }

    function buildCampaigns() {
        var state = PD.store.get();
        return '' +
            '<div class="admin-card">' +
            '  <div class="admin-card-head"><h2 style="font-size:1rem;font-weight:800;margin:0;">Kampanye Penggalangan Dana (' + state.campaigns.length + ')</h2></div>' +
            '  <div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>Kampanye</th><th>Terkumpul</th><th>Target</th><th>Progres</th><th>Unggulan</th></tr></thead><tbody>' +
            state.campaigns.map(function (c) {
                var pct = Math.min(100, Math.round((c.current_amount / c.target_amount) * 100));
                return '<tr><td style="font-weight:700;">' + PD.escapeHtml(c.title) + '</td><td style="font-weight:700;color:#12462a;">' + PD.formatRupiah(c.current_amount) + '</td><td>' + PD.formatRupiah(c.target_amount) + '</td><td><span class="admin-badge admin-badge--blue">' + pct + '%</span></td><td><button type="button" data-toggle-featured="' + c.id + '" class="admin-btn ' + (c.is_featured ? 'admin-btn--gold' : 'admin-btn--outline') + '" style="font-size:0.72rem;">' + (c.is_featured ? 'Unggulan' : 'Standar') + '</button></td></tr>';
            }).join('') + '</tbody></table></div>' +
            '</div>';
    }

    function buildDonations() {
        var state = PD.store.get();
        return '' +
            '<div class="admin-card">' +
            '  <div class="admin-card-head"><h2 style="font-size:1rem;font-weight:800;margin:0;">Riwayat Donasi (' + state.donations.length + ')</h2></div>' +
            '  <div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>Kode</th><th>Donatur</th><th>Kampanye</th><th>Nominal</th><th>Status</th></tr></thead><tbody>' +
            state.donations.map(function (d) {
                var c = PD.store.getCampaignById(d.campaign_id);
                var b = d.status === 'paid' ? 'green' : (d.status === 'pending' ? 'amber' : 'red');
                return '<tr><td style="font-family:monospace;">' + PD.escapeHtml(d.id) + '</td><td><strong>' + PD.escapeHtml(d.donor_name) + '</strong></td><td>' + PD.escapeHtml(c ? c.title : '-') + '</td><td style="font-weight:700;">' + PD.formatRupiah(d.amount) + '</td><td><span class="admin-badge admin-badge--' + b + '">' + d.status + '</span></td></tr>';
            }).join('') + '</tbody></table></div>' +
            '</div>';
    }

    function buildMentors() {
        var state = PD.store.get();
        return '' +
            '<div class="admin-card">' +
            '  <div class="admin-card-head"><h2 style="font-size:1rem;font-weight:800;margin:0;">Mentor Bimbel Online (' + state.mentors.length + ')</h2></div>' +
            '  <div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>Mentor</th><th>Keahlian</th><th>Tarif</th><th>Aksi</th></tr></thead><tbody>' +
            state.mentors.map(function (m) {
                return '<tr><td><div style="display:flex;align-items:center;gap:0.65rem;"><img src="' + PD.escapeHtml(m.image) + '" alt="" style="width:36px;height:36px;border-radius:8px;object-fit:cover;object-position:top;"><div><div style="font-weight:700;">' + PD.escapeHtml(m.name) + '</div><div style="font-size:0.72rem;color:#6b7280;">' + PD.escapeHtml(m.tagline) + '</div></div></div></td><td>' + PD.escapeHtml((m.expertise || []).slice(0, 3).join(', ')) + '</td><td style="font-weight:700;">' + PD.formatRupiah(m.price) + '</td><td><a href="#/bimbel/' + PD.escapeHtml(m.slug) + '" class="admin-btn admin-btn--outline" style="font-size:0.72rem;">Lihat</a></td></tr>';
            }).join('') + '</tbody></table></div>' +
            '</div>';
    }

    function buildBookings() {
        var state = PD.store.get();
        return '' +
            '<div class="admin-card">' +
            '  <div class="admin-card-head"><h2 style="font-size:1rem;font-weight:800;margin:0;">Pesanan Bimbel (' + state.mentorBookings.length + ')</h2></div>' +
            '  <div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>Kode</th><th>Pemesan</th><th>Mentor</th><th>Total</th><th>Status</th></tr></thead><tbody>' +
            state.mentorBookings.map(function (b) {
                var m = PD.store.getMentorById(b.mentor_id);
                return '<tr><td style="font-family:monospace;">' + PD.escapeHtml(b.id) + '</td><td><strong>' + PD.escapeHtml(b.client_name) + '</strong><br><span style="font-size:0.72rem;color:#6b7280;">' + PD.escapeHtml(b.client_whatsapp) + '</span></td><td>' + PD.escapeHtml(m ? m.name : '-') + '</td><td style="font-weight:700;">' + PD.formatRupiah(b.amount) + '</td><td><span class="admin-badge admin-badge--' + (b.status === 'paid' ? 'green' : 'amber') + '">' + b.status + '</span></td></tr>';
            }).join('') + '</tbody></table></div>' +
            '</div>';
    }

    function buildArticles() {
        var state = PD.store.get();
        return '' +
            '<div style="display:flex;flex-direction:column;gap:1.25rem;">' +
            '  <div class="admin-card"><div class="admin-card-head"><h2 style="font-size:1rem;font-weight:800;margin:0;">Artikel (' + state.articles.length + ')</h2></div>' +
            '    <div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>Judul</th><th>Kategori</th><th>Dibaca</th><th>Aksi</th></tr></thead><tbody>' +
            state.articles.map(function (a) {
                return '<tr><td style="font-weight:700;">' + PD.escapeHtml(a.title) + '</td><td><span class="admin-badge admin-badge--blue">' + PD.escapeHtml(a.category) + '</span></td><td>' + PD.formatNumber(a.views) + '</td><td><a href="#/artikel/' + PD.escapeHtml(a.slug) + '" class="admin-btn admin-btn--outline" style="font-size:0.72rem;">Baca</a></td></tr>';
            }).join('') + '</tbody></table></div></div>' +
            '  <div class="admin-card"><div class="admin-card-head"><h2 style="font-size:1rem;font-weight:800;margin:0;">Testimoni Orang Tua (' + state.testimonials.length + ')</h2></div>' +
            '    <div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>Nama</th><th>Ulasan</th><th>Status</th></tr></thead><tbody>' +
            state.testimonials.map(function (t) {
                return '<tr><td><strong>' + PD.escapeHtml(t.name) + '</strong><br><span style="font-size:0.72rem;color:#6b7280;">' + PD.escapeHtml(t.role) + '</span></td><td style="max-width:400px;">"' + PD.escapeHtml(t.quote) + '"</td><td><span class="admin-badge admin-badge--green">' + PD.escapeHtml(t.status) + '</span></td></tr>';
            }).join('') + '</tbody></table></div></div>' +
            '</div>';
    }

    function buildImport() {
        return '' +
            '<div class="admin-card"><div class="admin-card-head"><h2 style="font-size:1rem;font-weight:800;margin:0;">Import Massal Sekolah (CSV Preview)</h2></div>' +
            '  <div class="admin-card-body">' +
            '    <p style="font-size:0.85rem;color:#4b5563;margin:0 0 1rem;">Simulasi alur pratinjau CSV seperti pada halaman <code>/admin/import-schools</code>. Klik tombol di bawah untuk memuat contoh batch CSV dan menambahkan ke katalog.</p>' +
            '    <button type="button" id="adm-load-csv-preview" class="admin-btn admin-btn--primary">' + PD.icon('upload', 'h-4 w-4') + '<span>Muat Contoh Pratinjau CSV (2 Sekolah)</span></button>' +
            '    <div id="adm-csv-preview-box" style="margin-top:1rem;"></div>' +
            '  </div>' +
            '</div>';
    }

    PD.pages.admin = function (params) {
        var section = params.section || 'dashboard';
        var titles = {
            dashboard: 'Dashboard Admin',
            schools: 'Kelola Sekolah',
            applications: 'Verifikasi Pendaftaran',
            campaigns: 'Kampanye Donasi',
            donations: 'Riwayat Donasi',
            mentors: 'Mentor Bimbel',
            bookings: 'Pesanan Bimbel',
            articles: 'Artikel & Testimoni',
            import: 'Import Massal CSV'
        };
        var body = '';
        if (section === 'schools') body = buildSchools();
        else if (section === 'applications') body = buildApplications();
        else if (section === 'campaigns') body = buildCampaigns();
        else if (section === 'donations') body = buildDonations();
        else if (section === 'mentors') body = buildMentors();
        else if (section === 'bookings') body = buildBookings();
        else if (section === 'articles') body = buildArticles();
        else if (section === 'import') body = buildImport();
        else body = buildDashboard();

        return {
            title: (titles[section] || 'Admin') + ' — Pesantrends',
            layout: 'admin',
            html: renderShell(section, titles[section] || 'Dashboard Admin', body),
            bind: function () {
                bindShellCommon();

                document.querySelectorAll('[data-toggle-open]').forEach(function (btn) {
                    btn.addEventListener('click', function () {
                        PD.store.adminToggleSchoolOpen(btn.dataset.toggleOpen);
                        PD.router.render();
                    });
                });

                var addOpen = document.getElementById('adm-open-add-school');
                var addDlg = document.getElementById('adm-add-school-dlg');
                if (addOpen && addDlg) addOpen.addEventListener('click', function () { addDlg.showModal(); });

                var addForm = document.getElementById('adm-add-school-form');
                if (addForm) addForm.addEventListener('submit', function (e) {
                    e.preventDefault();
                    var fd = new FormData(addForm);
                    PD.store.adminAddSchool({
                        name: fd.get('name'),
                        city: fd.get('city'),
                        province: fd.get('province'),
                        spp_monthly: fd.get('spp_monthly'),
                        uang_pangkal: fd.get('uang_pangkal'),
                        address: fd.get('address')
                    });
                    addDlg.close();
                    PD.router.render();
                });

                var exportBtn = document.getElementById('adm-export-csv');
                if (exportBtn) exportBtn.addEventListener('click', function () {
                    var rows = [['ID', 'Nama Sekolah', 'Tipe', 'Kota', 'Provinsi', 'SPP Bulanan', 'Uang Pangkal', 'Status PPDB']];
                    PD.store.get().schools.forEach(function (s) {
                        rows.push([s.id, '"' + s.name.replace(/"/g, '""') + '"', s.type, s.city, s.province, s.spp_monthly, s.uang_pangkal, s.registration_open ? 'Buka' : 'Tutup']);
                    });
                    var blob = new Blob([rows.map(function (r) { return r.join(','); }).join('\n')], { type: 'text/csv;charset=utf-8;' });
                    var url = URL.createObjectURL(blob);
                    var a = document.createElement('a');
                    a.href = url; a.download = 'pesantrends-schools-demo.csv'; a.click();
                    URL.revokeObjectURL(url);
                    PD.notify('File CSV berhasil diunduh.', 'success');
                });

                document.querySelectorAll('[data-app-act]').forEach(function (btn) {
                    btn.addEventListener('click', function () {
                        var act = btn.dataset.appAct;
                        var id = btn.dataset.appId;
                        var note = act === 'rejected' ? 'Dokumen KK belum terbaca jelas, mohon unggah ulang.' : (act === 'paid' ? 'Pembayaran tunai diterima langsung oleh panitia.' : 'Seluruh dokumen telah diverifikasi panitia.');
                        PD.store.adminUpdateApplicationStatus(id, act, note);
                        PD.router.render();
                    });
                });

                document.querySelectorAll('[data-toggle-featured]').forEach(function (btn) {
                    btn.addEventListener('click', function () {
                        PD.store.adminToggleCampaignFeatured(btn.dataset.toggleFeatured);
                        PD.router.render();
                    });
                });

                var csvBtn = document.getElementById('adm-load-csv-preview');
                if (csvBtn) csvBtn.addEventListener('click', function () {
                    var sample = [
                        { name: 'Pesantren Tahfidz Al-Qalam Yogyakarta', city: 'Yogyakarta', province: 'DI Yogyakarta', spp_monthly: 1400000, uang_pangkal: 8500000, address: 'Jl. Kaliurang KM 9, Sleman' },
                        { name: 'SMAIT Bina Insani Semarang', city: 'Semarang', province: 'Jawa Tengah', spp_monthly: 1350000, uang_pangkal: 7200000, address: 'Jl. Pandanaran No. 42, Semarang' }
                    ];
                    var box = document.getElementById('adm-csv-preview-box');
                    box.innerHTML = '<div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>Nama</th><th>Kota</th><th>SPP</th></tr></thead><tbody>' +
                        sample.map(function (r) { return '<tr><td style="font-weight:700;">' + PD.escapeHtml(r.name) + '</td><td>' + PD.escapeHtml(r.city) + '</td><td>' + PD.formatRupiah(r.spp_monthly) + '</td></tr>'; }).join('') +
                        '</tbody></table></div><button type="button" id="adm-commit-csv" class="admin-btn admin-btn--gold" style="margin-top:0.85rem;">Simpan 2 Sekolah ke Katalog</button>';
                    document.getElementById('adm-commit-csv').addEventListener('click', function () {
                        sample.forEach(function (r) { PD.store.adminAddSchool(r); });
                        window.location.hash = '#/admin/schools';
                    });
                });
            }
        };
    };
})();
