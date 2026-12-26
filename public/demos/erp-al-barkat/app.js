(function (window) {
    'use strict';

    var I = window.AlbarkatIcons;
    var D = window.AlbarkatData;
    var VC = window.AlbarkatViewsCore;

    var NAV_GROUPS = [
        {
            label: null,
            items: [
                { route: 'beranda', label: 'Beranda', icon: 'home' },
                { route: 'template-import', label: 'Template CSV / Excel', icon: 'upload' }
            ]
        },
        {
            label: 'Penjualan',
            items: [
                { route: 'invoices', label: 'Daftar Invoice', icon: 'doc' },
                { route: 'statistik-penjualan', label: 'Statistik & Laporan', icon: 'chart' }
            ]
        },
        {
            label: 'Gudang',
            items: [
                { route: 'products', label: 'Master Karpet', icon: 'cube' },
                { route: 'product-transfers', label: 'Transfer & Stok', icon: 'transfer', badgeKey: 'pendingTransfers' },
                { route: 'pembelian-barang', label: 'Beli dari Supplier', icon: 'cart' }
            ]
        },
        {
            label: 'Keuangan',
            items: [
                { route: 'invoice-payments', label: 'Uang Masuk', icon: 'arrowDown' },
                { route: 'cash-transfers', label: 'Kirim Cash Cabang', icon: 'transfer', badgeKey: 'pendingCash' },
                { route: 'expenses', label: 'Uang Keluar', icon: 'arrowUp' },
                { route: 'piutang-page', label: 'Piutang', icon: 'clock' },
                { route: 'pending-payments', label: 'Utang', icon: 'alert' },
                { route: 'laporan-kas-bulanan', label: 'Laporan Kas Bulanan', icon: 'ledger' }
            ]
        },
        {
            label: 'Administrasi',
            adminOnly: true,
            items: [
                { route: 'users', label: 'Pengguna (HR)', icon: 'users' },
                { route: 'stores', label: 'Cabang', icon: 'store' },
                { route: 'announcements', label: 'Pengumuman', icon: 'megaphone' },
                { route: 'activity-logs', label: 'Log Aktivitas', icon: 'shield' }
            ]
        }
    ];

    var ROUTE_META = {
        beranda: { title: 'Beranda', phase: 'Phase 2' },
        'template-import': { title: 'Template CSV / Excel', phase: 'Phase 2' },
        invoices: { title: 'Daftar Invoice', phase: 'Phase 3' },
        'statistik-penjualan': { title: 'Statistik & Laporan', phase: 'Phase 3' },
        products: { title: 'Master Karpet', phase: 'Phase 3' },
        'product-transfers': { title: 'Transfer & Stok', phase: 'Phase 3' },
        'pembelian-barang': { title: 'Beli dari Supplier', phase: 'Phase 3' },
        'invoice-payments': { title: 'Uang Masuk', phase: 'Phase 4' },
        'cash-transfers': { title: 'Kirim Cash Cabang', phase: 'Phase 4' },
        expenses: { title: 'Uang Keluar', phase: 'Phase 4' },
        'piutang-page': { title: 'Piutang', phase: 'Phase 4' },
        'pending-payments': { title: 'Utang', phase: 'Phase 4' },
        'laporan-kas-bulanan': { title: 'Laporan Kas Bulanan', phase: 'Phase 4' },
        users: { title: 'Pengguna (HR)', phase: 'Phase 4' },
        stores: { title: 'Cabang', phase: 'Phase 4' },
        announcements: { title: 'Pengumuman', phase: 'Phase 4' },
        'activity-logs': { title: 'Log Aktivitas Audit', phase: 'Phase 4' }
    };

    var state = D.createInitialState();
    var ui = {
        sidebarCollapsed: false,
        mobileNavOpen: false,
        dashboardMetric: '',
        auditSearch: '',
        auditEvent: '',
        importModule: 'products',
        importDryRun: true,
        importResult: null,
        loginUsername: 'superadmin',
        loginError: ''
    };

    var clockTimer = null;

    function currentUser() {
        return state.users.find(function (u) { return u.id === state.currentUserId; }) || state.users[0];
    }

    function getRoute() {
        var raw = (window.location.hash || '').replace(/^#\/?/, '');
        return raw || 'beranda';
    }

    function navigate(route) {
        ui.mobileNavOpen = false;
        var target = '#/' + String(route || 'beranda').replace(/^#\/?/, '');
        if (window.location.hash === target) {
            render();
        } else {
            window.location.hash = target;
        }
    }

    function toast(message, type) {
        var region = document.getElementById('toast-region');
        if (!region) {
            return;
        }
        var el = document.createElement('div');
        el.className = 'toast' + (type === 'error' ? ' toast-error' : (type === 'warn' ? ' toast-warn' : ''));
        var iconName = type === 'error' ? 'warn' : (type === 'warn' ? 'alert' : 'check');
        el.innerHTML = I.svg(iconName, 'icon') + '<span>' + D.escapeHtml(message) + '</span>';
        region.appendChild(el);
        setTimeout(function () {
            if (el.parentNode) {
                el.parentNode.removeChild(el);
            }
        }, 3400);
    }

    function openModal(opts) {
        var dialog = document.getElementById('app-modal');
        if (!dialog) {
            return;
        }
        dialog.className = 'app-modal' + (opts.wide ? ' modal-wide' : '');
        dialog.innerHTML =
            '<div class="modal-header">' +
            '  <div>' +
            '    <h3>' + D.escapeHtml(opts.title || 'Detail') + '</h3>' +
            (opts.subtitle ? '<p>' + D.escapeHtml(opts.subtitle) + '</p>' : '') +
            '  </div>' +
            '  <button type="button" class="modal-close-btn" data-action="close-modal" aria-label="Tutup">' + I.svg('close', 'icon icon-sm') + '</button>' +
            '</div>' +
            '<div class="modal-body">' + (opts.body || '') + '</div>' +
            (opts.footer ? '<div class="modal-footer">' + opts.footer + '</div>' : '');
        if (!dialog.open) {
            dialog.showModal();
        }
    }

    function closeModal() {
        var dialog = document.getElementById('app-modal');
        if (dialog && dialog.open) {
            dialog.close();
        }
    }

    function openNotifDrawer() {
        var drawer = document.getElementById('notif-drawer');
        if (!drawer) {
            return;
        }
        var items = state.notifications;
        var unread = items.filter(function (n) { return !n.read; }).length;
        drawer.innerHTML =
            '<div class="modal-header">' +
            '  <div>' +
            '    <h3>Notifikasi Pengawasan</h3>' +
            '    <p>' + unread + ' notifikasi belum dibaca</p>' +
            '  </div>' +
            '  <button type="button" class="modal-close-btn" data-action="close-notif" aria-label="Tutup">' + I.svg('close', 'icon icon-sm') + '</button>' +
            '</div>' +
            '<div style="padding:0.75rem 1.2rem;border-bottom:1px solid var(--border-soft);display:flex;justify-content:space-between;align-items:center;background:#f8fbf9;">' +
            '  <span class="cell-sub" style="margin:0;">Peringatan anti-fraud &amp; konfirmasi cabang</span>' +
            '  <button type="button" class="btn btn-secondary btn-sm" data-action="notif-read-all">Tandai Dibaca</button>' +
            '</div>' +
            '<div style="overflow-y:auto;max-height:calc(100vh - 135px);">' +
            (items.length
                ? items.map(function (n) {
                    var badgeCls = n.type === 'danger' ? 'badge-rose' : (n.type === 'warn' ? 'badge-amber' : 'badge-teal');
                    return (
                        '<div class="notif-item' + (n.read ? '' : ' unread') + '" data-action="notif-open" data-notif-id="' + n.id + '">' +
                        '  <div class="flex-between mb-2"><span class="badge ' + badgeCls + '">' + D.escapeHtml(n.title) + '</span><span class="cell-sub tabular" style="margin:0;">' + D.escapeHtml(n.time) + '</span></div>' +
                        '  <div style="font-size:0.84rem;color:var(--ink);">' + D.escapeHtml(n.message) + '</div>' +
                        '</div>'
                    );
                }).join('')
                : '<div class="empty-state">Tidak ada notifikasi.</div>') +
            '</div>';
        if (!drawer.open) {
            drawer.showModal();
        }
    }

    function closeNotifDrawer() {
        var drawer = document.getElementById('notif-drawer');
        if (drawer && drawer.open) {
            drawer.close();
        }
    }

    function openActivityDiffModal(logId) {
        var log = state.activityLogs.find(function (l) { return l.id === Number(logId); });
        if (!log) {
            return;
        }
        var esc = D.escapeHtml;
        var oldObj = log.old || {};
        var newObj = log.attributes || {};
        var keys = Object.keys(oldObj).concat(Object.keys(newObj)).filter(function (k, idx, arr) {
            return arr.indexOf(k) === idx;
        });

        var revHtml = '';
        if (log.revision_reason || (log.old_total !== undefined && log.new_total !== undefined)) {
            revHtml =
                '<div class="revision-box mb-3">' +
                '  <div class="fw-bold text-amber mb-2">Detail Revisi</div>' +
                (log.old_total !== undefined ? '<div class="mb-2">Total Tagihan: <span class="tabular">' + D.formatRupiah(log.old_total) + '</span> &rarr; <strong class="text-emerald tabular">' + D.formatRupiah(log.new_total) + '</strong></div>' : '') +
                '  <div><strong>Alasan Revisi:</strong> ' + esc(log.revision_reason || '-') + '</div>' +
                '</div>';
        }

        var rowsHtml = keys.length
            ? keys.map(function (k) {
                return (
                    '<tr>' +
                    '  <td class="fw-bold">' + esc(k) + '</td>' +
                    '  <td class="diff-old">' + esc(oldObj[k] !== undefined ? oldObj[k] : '-') + '</td>' +
                    '  <td class="diff-new">' + esc(newObj[k] !== undefined ? newObj[k] : '-') + '</td>' +
                    '</tr>'
                );
            }).join('')
            : '<tr><td colspan="3" class="empty-state">Tidak ada detail perubahan kolom yang tercatat.</td></tr>';

        openModal({
            title: 'Detail Perubahan Aktivitas',
            subtitle: log.module + ' · ' + log.causer_name + ' · ' + log.created_at,
            wide: true,
            body:
                '<p style="margin:0 0 0.85rem;font-size:0.9rem;">' + esc(log.description) + '</p>' +
                revHtml +
                '<div class="table-wrap" style="border:1px solid var(--border);border-radius:0.75rem;">' +
                '  <table class="data-table">' +
                '    <thead><tr><th>Kolom</th><th>Nilai Sebelum</th><th>Nilai Sesudah</th></tr></thead>' +
                '    <tbody>' + rowsHtml + '</tbody>' +
                '  </table>' +
                '</div>',
            footer: '<button type="button" class="btn btn-primary" data-action="close-modal">Tutup</button>'
        });
    }

    function navBadges() {
        return {
            pendingTransfers: state.productTransfers.filter(function (t) { return t.status === 'pending'; }).length,
            pendingCash: state.cashTransfers.filter(function (c) { return c.status === 'pending'; }).length
        };
    }

    function buildSidebarHtml(activeRoute, user) {
        var badges = navBadges();
        var activeBase = activeRoute.split('/')[0] || 'beranda';
        var groupsHtml = NAV_GROUPS.map(function (g) {
            if (g.adminOnly && user.role !== 'super_admin') {
                return '';
            }
            var items = g.items.filter(function (it) { return D.canAccess(user.role, it.route); });
            if (!items.length) {
                return '';
            }
            return (
                '<div class="nav-group">' +
                (g.label ? '<div class="nav-group-label">' + D.escapeHtml(g.label) + '</div>' : '') +
                items.map(function (it) {
                    var isAct = activeBase === it.route;
                    var badgeVal = it.badgeKey ? badges[it.badgeKey] : 0;
                    return (
                        '<a href="#/' + it.route + '" class="nav-item' + (isAct ? ' active' : '') + '" title="' + D.escapeHtml(it.label) + '">' +
                        I.svg(it.icon, 'icon') +
                        '<span class="nav-label">' + D.escapeHtml(it.label) + '</span>' +
                        (badgeVal > 0 ? '<span class="nav-badge">' + badgeVal + '</span>' : '') +
                        '</a>'
                    );
                }).join('') +
                '</div>'
            );
        }).join('');

        return (
            '<aside class="sidebar">' +
            '  <div class="sidebar-brand">' +
            '    <a href="#/beranda" class="brand-link">' +
            '      <span class="brand-logo-frame"><img src="assets/images/logo.PNG" alt="Al-Barkat" /></span>' +
            '      <div class="brand-text">' +
            '        <div class="brand-name">Al-Barkat</div>' +
            '        <div class="brand-sub">Oriental Carpets</div>' +
            '      </div>' +
            '    </a>' +
            '    <button type="button" class="sidebar-collapse-btn" data-action="toggle-collapse" title="Perkecil / Perlebar Sidebar">' +
            I.svg(ui.sidebarCollapsed ? 'chevRight' : 'chevLeft', 'icon icon-sm') +
            '    </button>' +
            '  </div>' +
            '  <nav class="sidebar-nav">' + groupsHtml + '</nav>' +
            '  <div class="sidebar-footer">' +
            '    <button type="button" class="logout-btn" data-action="logout" title="Keluar">' +
            I.svg('logout', 'icon') +
            '<span class="logout-label">Keluar</span>' +
            '    </button>' +
            '  </div>' +
            '</aside>' +
            '<div class="sidebar-scrim" data-action="close-mobile-nav"></div>'
        );
    }

    function renderPhasePlaceholder(routeKey) {
        var meta = ROUTE_META[routeKey] || { title: routeKey, phase: 'Phase 3/4' };
        return (
            '<div class="stack">' +
            '  <div class="page-header">' +
            '    <div>' +
            '      <div class="breadcrumbs"><a href="#/beranda">Beranda</a><span>/</span><span>' + D.escapeHtml(meta.title) + '</span></div>' +
            '      <h1 class="page-title">' + D.escapeHtml(meta.title) + '</h1>' +
            '      <p class="page-subtitle">Dijadwalkan pada ' + D.escapeHtml(meta.phase) + ' di preview/PLAN.md</p>' +
            '    </div>' +
            '    <a href="#/beranda" class="btn btn-secondary">' + I.svg('chevLeft', 'icon icon-sm') + '<span>Kembali ke Beranda</span></a>' +
            '  </div>' +
            '  <div class="card card-pad">' +
            '    <div class="empty-state">' +
            '      <div style="margin-bottom:0.65rem;color:var(--emerald-600);">' + I.svg('sparkle', 'icon icon-xl') + '</div>' +
            '      <strong style="display:block;font-size:1.05rem;color:var(--ink);">Modul ' + D.escapeHtml(meta.title) + ' siap dibangun di ' + D.escapeHtml(meta.phase) + '</strong>' +
            '      <p style="margin:0.4rem 0 0;">Saat ini Phase 2 sudah aktif: coba Login, Beranda (klik kartu statistik &amp; baris log aktivitas), Penggantian Peran, Notifikasi, dan Template CSV / Excel.</p>' +
            '    </div>' +
            '  </div>' +
            '</div>'
        );
    }

    function renderUnauthorized(routeKey, user) {
        return (
            '<div class="card card-pad">' +
            '  <div class="empty-state">' +
            '    <div style="color:var(--rose-700);margin-bottom:0.5rem;">' + I.svg('shield', 'icon icon-xl') + '</div>' +
            '    <strong style="display:block;font-size:1.05rem;color:var(--ink);">Akses Dibatasi</strong>' +
            '    <p style="margin:0.35rem 0 1rem;">Peran <strong>' + D.escapeHtml(D.ROLE_LABELS[user.role]) + '</strong> tidak memiliki akses ke halaman <code>' + D.escapeHtml(routeKey) + '</code>.</p>' +
            '    <a href="#/' + D.defaultRouteForRole(user.role) + '" class="btn btn-primary">Kembali ke Halaman Utama</a>' +
            '  </div>' +
            '</div>'
        );
    }

    function resolvePageContent(route, ctx) {
        var base = route.split('/')[0] || 'beranda';
        if (!D.canAccess(ctx.user.role, route)) {
            return renderUnauthorized(base, ctx.user);
        }
        if (base === 'beranda') {
            return VC.renderDashboard(ctx);
        }
        if (base === 'template-import') {
            return VC.renderTemplateImport(ctx);
        }
        var SG = window.AlbarkatViewsSalesGudang;
        if (SG && typeof SG.renderRoute === 'function') {
            var sgHtml = SG.renderRoute(route, ctx);
            if (sgHtml !== null) {
                return sgHtml;
            }
        }
        var FA = window.AlbarkatViewsFinanceAdmin;
        if (FA && typeof FA.renderRoute === 'function') {
            var faHtml = FA.renderRoute(route, ctx);
            if (faHtml !== null) {
                return faHtml;
            }
        }
        return renderPhasePlaceholder(base);
    }

    function updateClocks() {
        var now = new Date();
        var wibDate = new Intl.DateTimeFormat('id-ID', {
            timeZone: 'Asia/Jakarta',
            weekday: 'short',
            day: '2-digit',
            month: 'short',
            year: 'numeric'
        }).format(now);
        var wibTime = new Intl.DateTimeFormat('id-ID', {
            timeZone: 'Asia/Jakarta',
            hour: '2-digit',
            minute: '2-digit',
            hour12: false
        }).format(now).replace('.', ':');

        var topDate = document.getElementById('topbar-wib-date');
        var topTime = document.getElementById('topbar-wib-time');
        if (topDate) { topDate.textContent = wibDate; }
        if (topTime) { topTime.textContent = wibTime + ' WIB'; }

        var loginTime = document.getElementById('login-clock-time');
        var loginDate = document.getElementById('login-clock-date');
        if (loginTime) { loginTime.textContent = wibTime; }
        if (loginDate) {
            loginDate.textContent = new Intl.DateTimeFormat('id-ID', {
                timeZone: 'Asia/Jakarta',
                weekday: 'long',
                day: 'numeric',
                month: 'long',
                year: 'numeric'
            }).format(now);
        }
    }

    function render() {
        var root = document.getElementById('app');
        if (!root) {
            return;
        }
        var route = getRoute();
        var user = currentUser();
        var ctx = { state: state, ui: ui, user: user, route: route, app: window.AlbarkatApp };

        if (route === 'login') {
            root.innerHTML = VC.renderLogin(ctx);
            updateClocks();
            return;
        }

        var unreadNotifs = state.notifications.filter(function (n) { return !n.read; }).length;
        var base = route.split('/')[0] || 'beranda';
        var pageTitle = (ROUTE_META[base] && ROUTE_META[base].title) || 'Al-Barkat ERP';
        var shellCls = 'app-shell' + (ui.sidebarCollapsed ? ' sidebar-collapsed' : '') + (ui.mobileNavOpen ? ' mobile-nav-open' : '');

        var activeUsers = state.users.filter(function (u) { return u.is_active; });
        var roleOptions = activeUsers.map(function (u) {
            return '<option value="' + u.id + '"' + (u.id === user.id ? ' selected' : '') + '>' + D.escapeHtml(D.ROLE_LABELS[u.role] + ' — ' + u.username) + '</option>';
        }).join('');

        root.innerHTML =
            '<div class="' + shellCls + '">' +
            buildSidebarHtml(route, user) +
            '  <div class="main-wrap">' +
            '    <header class="topbar">' +
            '      <div class="topbar-left">' +
            '        <button type="button" class="mobile-menu-btn" data-action="open-mobile-nav" aria-label="Buka Menu">' + I.svg('menu', 'icon') + '</button>' +
            '        <div class="topbar-brand-crumb">' +
            '          <strong>' + D.escapeHtml(pageTitle) + '</strong>' +
            '          <span class="demo-chip">Preview Demo /baru</span>' +
            '        </div>' +
            '      </div>' +
            '      <div class="topbar-right">' +
            '        <div class="wib-pill">' + I.svg('calendar', 'icon') + '<span id="topbar-wib-date">-</span><span>&bull;</span><strong id="topbar-wib-time" class="tabular">--:-- WIB</strong></div>' +
            '        <div class="role-switcher" title="Ganti peran pengguna untuk mencoba hak akses">' +
            '          <label for="role-select">Peran:</label>' +
            '          <select id="role-select" data-action="switch-user">' + roleOptions + '</select>' +
            '        </div>' +
            '        <button type="button" class="icon-btn" data-action="reset-demo" title="Reset Data Demo">' + I.svg('refresh', 'icon') + '</button>' +
            (user.role === 'super_admin'
                ? '<button type="button" class="icon-btn" data-action="open-notif" title="Notifikasi Pengawasan">' + I.svg('bell', 'icon') + (unreadNotifs > 0 ? '<span class="notif-count">' + unreadNotifs + '</span>' : '') + '</button>'
                : '') +
            '        <div class="user-avatar-chip">' +
            '          <span class="avatar-circle">' + D.escapeHtml(user.initials || 'AB') + '</span>' +
            '          <div class="user-meta"><strong>' + D.escapeHtml(user.username) + '</strong><span>' + D.escapeHtml(D.ROLE_LABELS[user.role] || user.role) + '</span></div>' +
            '        </div>' +
            '      </div>' +
            '    </header>' +
            '    <main class="content">' + resolvePageContent(route, ctx) + '</main>' +
            '  </div>' +
            '</div>';

        updateClocks();
    }

    function attemptLogin(username, password) {
        var found = state.users.find(function (u) {
            return u.username.toLowerCase() === String(username || '').trim().toLowerCase();
        });
        ui.loginUsername = username;
        if (!found || found.password !== String(password || '')) {
            ui.loginError = 'Username atau kata sandi tidak cocok. (Password demo: 1234)';
            render();
            return;
        }
        if (!found.is_active) {
            ui.loginError = 'Akun Anda saat ini nonaktif. Silakan hubungi Super Admin untuk mengaktifkan kembali akses.';
            render();
            return;
        }
        ui.loginError = '';
        state.currentUserId = found.id;
        toast('Berhasil masuk sebagai ' + found.name);
        navigate(D.defaultRouteForRole(found.role));
    }

    function bindEvents() {
        document.addEventListener('click', function (e) {
            var target = e.target.closest('[data-action]');
            if (!target) {
                return;
            }
            var action = target.getAttribute('data-action');
            if (action === 'toggle-collapse') {
                ui.sidebarCollapsed = !ui.sidebarCollapsed;
                render();
            } else if (action === 'open-mobile-nav') {
                ui.mobileNavOpen = true;
                render();
            } else if (action === 'close-mobile-nav') {
                ui.mobileNavOpen = false;
                render();
            } else if (action === 'logout') {
                ui.loginError = '';
                navigate('login');
            } else if (action === 'close-modal') {
                closeModal();
            } else if (action === 'open-notif') {
                openNotifDrawer();
            } else if (action === 'close-notif') {
                closeNotifDrawer();
            } else if (action === 'notif-read-all') {
                state.notifications.forEach(function (n) { n.read = true; });
                openNotifDrawer();
                render();
                toast('Semua notifikasi ditandai sudah dibaca.');
            } else if (action === 'notif-open') {
                var nid = Number(target.getAttribute('data-notif-id'));
                var notif = state.notifications.find(function (n) { return n.id === nid; });
                if (notif) {
                    notif.read = true;
                    closeNotifDrawer();
                    navigate(notif.route || 'beranda');
                }
            } else if (action === 'reset-demo') {
                state = D.createInitialState();
                ui.dashboardMetric = '';
                ui.auditSearch = '';
                ui.auditEvent = '';
                ui.importResult = null;
                toast('Data demo berhasil direset ke kondisi awal.');
                render();
            } else if (action === 'quick-login') {
                attemptLogin(target.getAttribute('data-username'), '1234');
            } else if (action === 'dash-metric') {
                var m = target.getAttribute('data-metric') || '';
                ui.dashboardMetric = ui.dashboardMetric === m ? '' : m;
                render();
            } else if (action === 'open-log') {
                openActivityDiffModal(target.getAttribute('data-log-id'));
            } else if (action === 'import-module') {
                ui.importModule = target.getAttribute('data-module');
                ui.importResult = null;
                render();
            } else if (action === 'import-download-sample') {
                var mod = VC.IMPORT_MODULES[ui.importModule || 'products'];
                D.downloadCsv('template-' + (ui.importModule || 'products') + '.csv', mod.headers, mod.sample);
                toast('Template CSV ' + mod.label + ' diunduh.');
            }
        });

        document.addEventListener('change', function (e) {
            var el = e.target;
            if (el.getAttribute('data-action') === 'switch-user') {
                var uid = Number(el.value);
                var u = state.users.find(function (x) { return x.id === uid; });
                if (u) {
                    state.currentUserId = u.id;
                    ui.dashboardMetric = '';
                    toast('Beralih peran ke ' + u.name);
                    var curRoute = getRoute();
                    if (!D.canAccess(u.role, curRoute)) {
                        navigate(D.defaultRouteForRole(u.role));
                    } else {
                        render();
                    }
                }
                return;
            }
            var uiKey = el.getAttribute('data-ui-change');
            if (uiKey) {
                ui[uiKey] = el.value;
                render();
                return;
            }
            var toggleKey = el.getAttribute('data-ui-toggle');
            if (toggleKey) {
                ui[toggleKey] = !!el.checked;
                render();
            }
        });

        document.addEventListener('input', function (e) {
            var el = e.target;
            if (el.hasAttribute('data-rupiah')) {
                var num = D.parseRupiah(el.value);
                el.value = num > 0 ? D.formatRupiah(num, false) : '';
                return;
            }
            var uiKey = el.getAttribute('data-ui-input');
            if (uiKey) {
                var pos = el.selectionStart;
                ui[uiKey] = el.value;
                render();
                var next = document.querySelector('[data-ui-input="' + uiKey + '"]');
                if (next) {
                    next.focus();
                    try { next.setSelectionRange(pos, pos); } catch (err) { /* ignore */ }
                }
            }
        });

        document.addEventListener('submit', function (e) {
            var form = e.target;
            var key = form.getAttribute('data-form');
            if (!key) {
                return;
            }
            e.preventDefault();
            var fd = new FormData(form);
            if (key === 'login') {
                attemptLogin(fd.get('username'), fd.get('password'));
            } else if (key === 'template-import') {
                var activeMod = VC.IMPORT_MODULES[ui.importModule || 'products'];
                var dryRun = !!ui.importDryRun;
                ui.importResult = {
                    dryRun: dryRun,
                    moduleLabel: activeMod.label,
                    headline: activeMod.sample.length + ' baris contoh diperiksa tanpa kesalahan.',
                    rows: activeMod.sample.map(function (r) {
                        return [r[0], r[1], r[2] || '-', r[r.length - 1]];
                    })
                };
                toast(dryRun ? 'Validasi simulasi selesai: 0 kesalahan.' : 'Import simulasi berhasil.');
                render();
            }
        });

        ['app-modal', 'notif-drawer'].forEach(function (id) {
            var d = document.getElementById(id);
            if (d) {
                d.addEventListener('click', function (e) {
                    if (e.target === d) {
                        d.close();
                    }
                });
            }
        });

        window.addEventListener('hashchange', function () {
            render();
        });
    }

    window.AlbarkatApp = {
        getState: function () { return state; },
        getUi: function () { return ui; },
        currentUser: currentUser,
        navigate: navigate,
        render: render,
        toast: toast,
        openModal: openModal,
        closeModal: closeModal,
        openActivityDiffModal: openActivityDiffModal
    };

    document.addEventListener('DOMContentLoaded', function () {
        if (!window.location.hash) {
            window.location.hash = '#/beranda';
        }
        bindEvents();
        render();
        clockTimer = setInterval(updateClocks, 15000);
        void clockTimer;
    });
})(window);
