(function () {
  var NS = (window.SIMKlinik = window.SIMKlinik || {});

  function getNavItems(role) {
    if (role === 'admin' || role === 'superadmin') {
      return [
        { href: '/admin/dashboard', label: 'Dashboard', icon: 'layout-dashboard' },
        { href: '/admin/laporan', label: 'Laporan', icon: 'bar-chart' },
        { href: '/admin/pengguna', label: 'Pengguna', icon: 'users' },
        { href: '/admin/dokter', label: 'Dokter', icon: 'stethoscope' },
        { href: '/admin/spesialisasi', label: 'Spesialisasi', icon: 'stethoscope' },
        { href: '/admin/layanan', label: 'Layanan', icon: 'briefcase' },
        { href: '/admin/paket-layanan', label: 'Paket Layanan', icon: 'shopping-cart' },
        { href: '/admin/produk', label: 'Produk', icon: 'package' },
        { href: '/admin/jadwal-dokter', label: 'Jadwal Dokter', icon: 'calendar' },
        { href: '/admin/diagnosa', label: 'Diagnosa ICD-10', icon: 'file-text' },
        { href: '/admin/pasien', label: 'Pasien', icon: 'heart' },
        { href: '/admin/antrian', label: 'Antrian', icon: 'clipboard-list' },
        { href: '/admin/rme', label: 'Rekam Medis', icon: 'file-text' },
        { href: '/admin/kasir', label: 'Kasir', icon: 'receipt' },
        { href: '/admin/pendaftaran/buat', label: 'Pendaftaran', icon: 'user-plus' },
        { href: '/admin/followup', label: 'Follow Up WA', icon: 'message-square' },
        { href: '/admin/pengaturan', label: 'Pengaturan', icon: 'settings' }
      ];
    }
    if (role === 'dokter') {
      return [
        { href: '/dokter/dashboard', label: 'Dashboard', icon: 'layout-dashboard' },
        { href: '/dokter/antrian', label: 'Antrian Saya', icon: 'clipboard-list' },
        { href: '/dokter/jadwal', label: 'Jadwal Saya', icon: 'clock' }
      ];
    }
    if (role === 'kasir') {
      return [
        { href: '/kasir/dashboard', label: 'Dashboard', icon: 'layout-dashboard' },
        { href: '/kasir/laporan', label: 'Laporan Pembayaran', icon: 'receipt' }
      ];
    }
    return [
      { href: '/karyawan/dashboard', label: 'Dashboard', icon: 'layout-dashboard' },
      { href: '/karyawan/antrian', label: 'Antrian', icon: 'clipboard-list' },
      { href: '/karyawan/pendaftaran/buat', label: 'Pendaftaran', icon: 'file-text' },
      { href: '/karyawan/pasien', label: 'Pasien', icon: 'heart' },
      { href: '/karyawan/kasir', label: 'Kasir', icon: 'receipt' },
      { href: '/karyawan/followup', label: 'Follow Up WA', icon: 'message-square' },
      { href: '/karyawan/katalog/produk', label: 'Katalog Produk', icon: 'shopping-cart' },
      { href: '/karyawan/katalog/layanan', label: 'Katalog Layanan', icon: 'tag' },
      { href: '/karyawan/katalog/jadwal', label: 'Jadwal Dokter', icon: 'calendar' },
      { href: '/karyawan/laporan', label: 'Laporan', icon: 'bar-chart' }
    ];
  }

  function parseHash() {
    var raw = window.location.hash || '';
    if (!raw || raw === '#' || raw === '#/') {
      return { path: '/welcome', query: {} };
    }
    var cleaned = raw.charAt(0) === '#' ? raw.slice(1) : raw;
    if (cleaned.charAt(0) !== '/') cleaned = '/' + cleaned;
    var parts = cleaned.split('?');
    var path = parts[0].replace(/\/+$/, '') || '/welcome';
    var query = {};
    if (parts[1]) {
      parts[1].split('&').forEach(function (kv) {
        if (!kv) return;
        var eq = kv.indexOf('=');
        if (eq >= 0) {
          query[decodeURIComponent(kv.slice(0, eq))] = decodeURIComponent(kv.slice(eq + 1));
        } else {
          query[decodeURIComponent(kv)] = '';
        }
      });
    }
    return { path: path, query: query };
  }

  NS.navigate = function (to) {
    var nextHash = '#' + (to.charAt(0) === '/' ? to : '/' + to);
    if (window.location.hash === nextHash) {
      NS.render();
    } else {
      window.location.hash = nextHash;
    }
  };

  function resolveRoute(path, query) {
    var map = {
      '/admin/dashboard': { role: 'admin', fn: NS.views.dashboard },
      '/admin/laporan': { role: 'admin', fn: NS.views.laporan },
      '/admin/pengguna': { role: 'admin', fn: NS.views.pengguna },
      '/admin/dokter': { role: 'admin', fn: NS.views.dokter },
      '/admin/spesialisasi': { role: 'admin', fn: NS.views.spesialisasi },
      '/admin/layanan': { role: 'admin', fn: NS.views.layanan },
      '/admin/paket-layanan': { role: 'admin', fn: NS.views.paket },
      '/admin/produk': { role: 'admin', fn: NS.views.produk },
      '/admin/jadwal-dokter': { role: 'admin', fn: NS.views.jadwal },
      '/admin/diagnosa': { role: 'admin', fn: NS.views.diagnosa },
      '/admin/pasien': { role: 'admin', fn: NS.views.pasienList },
      '/admin/pasien/view': { role: 'admin', fn: NS.views.pasienDetail },
      '/admin/antrian': { role: 'admin', fn: NS.views.antrian },
      '/admin/rme': { role: 'admin', fn: NS.views.rmeList },
      '/admin/rme/view': { role: 'admin', fn: NS.views.rmeDetail },
      '/admin/kasir': { role: 'admin', fn: NS.views.kasirList },
      '/admin/kasir/view': { role: 'admin', fn: NS.views.kasirDetail },
      '/admin/pendaftaran/buat': { role: 'admin', fn: NS.views.pendaftaran },
      '/admin/pendaftaran/buat/pasienbaru': { role: 'admin', subRoute: 'pasienbaru', fn: NS.views.pendaftaran },
      '/admin/followup': { role: 'admin', fn: NS.views.followup },
      '/admin/pengaturan': { role: 'admin', fn: NS.views.pengaturan },

      '/dokter/dashboard': { role: 'dokter', fn: NS.views.dashboard },
      '/dokter/antrian': { role: 'dokter', fn: NS.views.antrian },
      '/dokter/jadwal': { role: 'dokter', fn: NS.views.jadwal },
      '/dokter/rme/buat': { role: 'dokter', fn: NS.views.rmeBuat },
      '/dokter/rme/buat/view': { role: 'dokter', fn: NS.views.rmeBuat },
      '/dokter/rme/view': { role: 'dokter', fn: NS.views.rmeDetail },

      '/karyawan/dashboard': { role: 'karyawan', fn: NS.views.dashboard },
      '/karyawan/antrian': { role: 'karyawan', fn: NS.views.antrian },
      '/karyawan/pendaftaran/buat': { role: 'karyawan', fn: NS.views.pendaftaran },
      '/karyawan/pendaftaran/buat/pasienbaru': { role: 'karyawan', subRoute: 'pasienbaru', fn: NS.views.pendaftaran },
      '/karyawan/pasien': { role: 'karyawan', fn: NS.views.pasienList },
      '/karyawan/pasien/view': { role: 'karyawan', fn: NS.views.pasienDetail },
      '/karyawan/kasir': { role: 'karyawan', fn: NS.views.kasirList },
      '/karyawan/kasir/view': { role: 'karyawan', fn: NS.views.kasirDetail },
      '/karyawan/followup': { role: 'karyawan', fn: NS.views.followup },
      '/karyawan/katalog/produk': { role: 'karyawan', readOnly: true, fn: NS.views.produk },
      '/karyawan/katalog/layanan': { role: 'karyawan', readOnly: true, fn: NS.views.layanan },
      '/karyawan/katalog/jadwal': { role: 'karyawan', readOnly: true, fn: NS.views.jadwal },
      '/karyawan/laporan': { role: 'karyawan', fn: NS.views.laporan },

      '/kasir': { role: 'kasir', fn: NS.views.dashboard },
      '/kasir/dashboard': { role: 'kasir', fn: NS.views.dashboard },
      '/kasir/laporan': { role: 'kasir', fn: NS.views.laporan },
      '/kasir/view': { role: 'kasir', fn: NS.views.kasirDetail }
    };

    var hit = map[path];
    if (!hit) {
      return { role: 'admin', fn: NS.views.dashboard, query: query };
    }
    return {
      role: hit.role,
      readOnly: !!hit.readOnly,
      subRoute: hit.subRoute || null,
      fn: hit.fn,
      query: query
    };
  }

  function renderNavLinks(items, currentPath) {
    return items.map(function (it) {
      var active = currentPath === it.href || currentPath.indexOf(it.href + '/') === 0;
      return (
        '<button type="button" class="nav-item' + (active ? ' active' : '') + '" data-sidebar-nav="' + it.href + '" title="' + NS.escapeHtml(it.label) + '">' +
          NS.icon(it.icon, 16) +
          '<span class="nav-label">' + NS.escapeHtml(it.label) + '</span>' +
        '</button>'
      );
    }).join('');
  }

  NS.render = function () {
    var frame = document.getElementById('app-frame');
    if (!frame) return;
    var parsed = parseHash();
    var path = parsed.path;
    var query = parsed.query;
    var st = NS.store.getState();

    // Update top prototype bar
    NS.showcase.renderPrototypeBar(path);

    if (path === '/welcome') {
      NS.views.welcome(frame);
      NS.showcase.renderTourCard();
      return;
    }

    if (path === '/login') {
      NS.views.login(frame);
      NS.showcase.renderTourCard();
      return;
    }

    var route = resolveRoute(path, query);
    // Keep role consistent with active route unless RME buat opened by karyawan
    if (!(path.indexOf('/dokter/rme/buat') === 0 && st.session.role === 'karyawan')) {
      if (st.session.role !== route.role) {
        NS.store.switchRole(route.role);
      }
    }

    var session = NS.store.getSession();
    var cfg = NS.store.getData().pengaturan;
    var navItems = getNavItems(session.role);
    var navHtml = renderNavLinks(navItems, path);

    var showOnboardingHint = st.mobileFrame && st.mobileHintShown && !st._mobileHintDismissed;

    frame.innerHTML =
      '<div class="app-shell">' +
        '<aside class="sidebar' + (st.sidebarCollapsed ? ' collapsed' : '') + '" aria-label="Navigasi Utama">' +
          '<div class="sidebar-header">' +
            '<div class="sidebar-brand">' +
              '<img src="assets/logo-elrhea.png" alt="Elrhea Clinic">' +
              '<span class="sidebar-brand-text">' + NS.escapeHtml(cfg.nama_klinik) + '</span>' +
            '</div>' +
            '<button type="button" class="btn btn-ghost btn-icon" id="sidebar-collapse-btn" title="Ciutkan / Lebarkan Menu">' +
              NS.icon(st.sidebarCollapsed ? 'chevron-right' : 'chevron-left', 16) +
            '</button>' +
          '</div>' +
          '<nav class="sidebar-nav">' + navHtml + '</nav>' +
          '<div class="sidebar-footer">' +
            '<div class="sidebar-user-meta">' +
              '<div class="sidebar-user-name">' + NS.escapeHtml(session.name) + '</div>' +
              '<div class="sidebar-user-role">' + NS.escapeHtml(NS.getRoleLabel(session.role)) + '</div>' +
            '</div>' +
            '<button type="button" class="btn btn-ghost w-full" style="justify-content:' + (st.sidebarCollapsed ? 'center' : 'flex-start') + ';color:#dc2626" id="sidebar-logout-btn">' +
              NS.icon('log-out', 16) +
              (!st.sidebarCollapsed ? '<span>Keluar</span>' : '') +
            '</button>' +
          '</div>' +
        '</aside>' +

        '<div class="main-column">' +
          '<header class="top-header">' +
            '<div class="top-header-left">' +
              '<img src="assets/logo-elrhea.png" alt="Elrhea Clinic">' +
              '<span class="top-header-title">' + NS.escapeHtml(cfg.nama_klinik) + '</span>' +
            '</div>' +
            '<div class="top-header-right">' +
              '<div>' +
                '<div class="top-header-user">' + NS.escapeHtml(session.name) + '</div>' +
                '<div class="top-header-role">' + NS.escapeHtml(NS.getRoleLabel(session.role)) + '</div>' +
              '</div>' +
            '</div>' +
          '</header>' +
          '<main class="page-content" id="main-page-view"></main>' +
        '</div>' +

        '<button type="button" class="mobile-fab" id="mobile-menu-fab" aria-label="Buka Menu">' + NS.icon('menu', 22) + '</button>' +
        '<div class="mobile-drawer-backdrop' + (st.mobileDrawerOpen ? ' open' : '') + '" id="mobile-drawer-backdrop"></div>' +
        '<aside class="mobile-drawer' + (st.mobileDrawerOpen ? ' open' : '') + '" aria-label="Menu Navigasi Mobile">' +
          '<div class="mobile-drawer-header">' +
            '<div class="sidebar-brand"><img src="assets/logo-elrhea.png" alt="Elrhea Clinic"><span class="sidebar-brand-text">' + NS.escapeHtml(cfg.nama_klinik) + '</span></div>' +
            '<button type="button" class="btn btn-ghost btn-icon" id="mobile-drawer-close">' + NS.icon('x', 18) + '</button>' +
          '</div>' +
          '<div class="sidebar-nav">' + navHtml + '</div>' +
          '<div class="sidebar-footer">' +
            '<button type="button" class="btn btn-ghost w-full" style="justify-content:flex-start;color:#dc2626" id="mobile-logout-btn">' + NS.icon('log-out', 16) + '<span>Keluar</span></button>' +
          '</div>' +
        '</aside>' +
        (showOnboardingHint
          ? '<div class="mobile-onboarding-hint" id="mobile-hint-overlay" role="button" aria-label="Tutup petunjuk">' +
              '<div class="mobile-onboarding-bubble">Ketuk tombol ini untuk membuka navigasi</div>' +
              '<span class="mobile-onboarding-ring"></span>' +
            '</div>'
          : '') +
      '</div>';

    var mainEl = frame.querySelector('#main-page-view');
    if (typeof route.fn === 'function') {
      route.fn(mainEl, route);
    }

    // Bind shell controls
    var colBtn = frame.querySelector('#sidebar-collapse-btn');
    if (colBtn) colBtn.addEventListener('click', function () {
      st.sidebarCollapsed = !st.sidebarCollapsed;
      NS.render();
    });

    frame.querySelectorAll('[data-sidebar-nav]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        st.mobileDrawerOpen = false;
        NS.navigate(btn.getAttribute('data-sidebar-nav'));
      });
    });

    var logoutBtn = frame.querySelector('#sidebar-logout-btn');
    if (logoutBtn) logoutBtn.addEventListener('click', function () { NS.store.logout(); });
    var mLogout = frame.querySelector('#mobile-logout-btn');
    if (mLogout) mLogout.addEventListener('click', function () { NS.store.logout(); });

    var fab = frame.querySelector('#mobile-menu-fab');
    var bd = frame.querySelector('#mobile-drawer-backdrop');
    var drClose = frame.querySelector('#mobile-drawer-close');
    function setDrawer(open) {
      st.mobileDrawerOpen = open;
      var dr = frame.querySelector('.mobile-drawer');
      if (dr) dr.classList.toggle('open', open);
      if (bd) bd.classList.toggle('open', open);
    }
    if (fab) fab.addEventListener('click', function () { setDrawer(true); });
    if (bd) bd.addEventListener('click', function () { setDrawer(false); });
    if (drClose) drClose.addEventListener('click', function () { setDrawer(false); });

    var hint = frame.querySelector('#mobile-hint-overlay');
    if (hint) hint.addEventListener('click', function () {
      st._mobileHintDismissed = true;
      hint.remove();
    });

    NS.showcase.renderTourCard();
  };

  window.addEventListener('hashchange', function () {
    NS.render();
  });

  document.addEventListener('DOMContentLoaded', function () {
    if (!window.location.hash) {
      window.location.hash = '#/welcome';
    } else {
      NS.render();
    }
  });
})();
