(function () {
  window.PreviewApp = window.PreviewApp || {};

  function applyUiFlags() {
    var s = window.PreviewApp.store.getState();
    document.body.classList.toggle('show-notes', !!(s.ui && s.ui.showNotes));
    document.body.classList.toggle('mobile-frame-mode', !!(s.ui && s.ui.mobileFrame));
  }

  window.PreviewApp.renderDock = function (config) {
    // config: { app: '1langkah'|'siap', activeRoute: string, routes: [{label, href, match}], onNavigate: fn }
    var root = document.getElementById('preview-dock');
    if (!root) {
      root = document.createElement('div');
      root.id = 'preview-dock';
      document.body.appendChild(root);
    }

    var store = window.PreviewApp.store;
    var icon = window.PreviewApp.icon;
    var s = store.getState();
    var ui = s.ui || {};
    var esc = store.escapeHtml;

    applyUiFlags();

    if (ui.dockCollapsed) {
      root.innerHTML =
        '<button type="button" class="dock-toggle-pill" data-dock-expand>' +
          '<span class="dock-brand-dot"></span>' +
          '<span>Preview Dock</span>' +
          icon('sparkles', '', 14) +
        '</button>';
      root.querySelector('[data-dock-expand]').addEventListener('click', function () {
        store.updateState(function (st) { st.ui.dockCollapsed = false; });
        window.PreviewApp.renderDock(config);
      });
      return;
    }

    var is1L = config.app === '1langkah';
    var routeButtons = (config.routes || []).map(function (r) {
      var isActive = r.match === config.activeRoute;
      return '<a href="' + esc(r.href) + '" class="dock-route-btn' + (isActive ? ' active' : '') + '">' + esc(r.label) + '</a>';
    }).join('');

    root.innerHTML =
      '<nav class="dock-shell" aria-label="Navigasi Preview Demo">' +
        '<span class="dock-brand" title="Mode Demo Interaktif Tanpa Database">' +
          '<span class="dock-brand-dot"></span>' +
          '<span class="dock-brand-text">Preview Mode</span>' +
        '</span>' +
        '<div class="dock-switcher">' +
          '<a href="' + (is1L ? '#/' : '../1langkah/index.html') + '" class="dock-app-link' + (is1L ? ' active' : '') + '">1Langkah</a>' +
          '<a href="' + (!is1L ? '#/' : '../siap/index.html') + '" class="dock-app-link' + (!is1L ? ' active' : '') + '">SIAP</a>' +
        '</div>' +
        '<span class="dock-divider"></span>' +
        '<div class="dock-routes">' + routeButtons + '</div>' +
        '<span class="dock-divider"></span>' +
        '<div class="dock-actions">' +
          '<button type="button" class="dock-tool-btn' + (ui.showNotes ? ' active' : '') + '" data-dock-notes title="Tampilkan catatan fitur yang dibangun">' +
            icon('info', '', 13) + '<span>Notes</span>' +
          '</button>' +
          '<button type="button" class="dock-tool-btn' + (ui.mobileFrame ? ' active' : '') + '" data-dock-mobile title="Pratinjau frame mobile 390px">' +
            icon('smartphone', '', 13) + '<span>Mobile</span>' +
          '</button>' +
          '<button type="button" class="dock-tool-btn" data-dock-lang title="Ganti Bahasa ID/EN">' +
            (ui.lang === 'en' ? 'EN' : 'ID') +
          '</button>' +
          '<button type="button" class="dock-tool-btn" data-dock-reset title="Reset data demo ke awal">' +
            icon('rotateCcw', '', 13) +
          '</button>' +
          '<button type="button" class="dock-tool-btn" data-dock-collapse title="Sembunyikan dock">' +
            icon('x', '', 13) +
          '</button>' +
        '</div>' +
      '</nav>';

    root.querySelector('[data-dock-notes]').addEventListener('click', function () {
      store.updateState(function (st) { st.ui.showNotes = !st.ui.showNotes; });
      window.PreviewApp.renderDock(config);
      store.toast(store.getState().ui.showNotes ? 'Catatan fitur aktif ditampilkan.' : 'Catatan fitur disembunyikan.', 'info');
    });

    root.querySelector('[data-dock-mobile]').addEventListener('click', function () {
      store.updateState(function (st) { st.ui.mobileFrame = !st.ui.mobileFrame; });
      window.PreviewApp.renderDock(config);
    });

    root.querySelector('[data-dock-lang]').addEventListener('click', function () {
      store.updateState(function (st) { st.ui.lang = st.ui.lang === 'en' ? 'id' : 'en'; });
      if (typeof config.onRerender === 'function') config.onRerender();
      else window.PreviewApp.renderDock(config);
    });

    root.querySelector('[data-dock-reset]').addEventListener('click', function () {
      store.resetState();
      store.toast('Data demo dikembalikan ke kondisi awal.', 'success');
      if (typeof config.onRerender === 'function') config.onRerender();
      else window.location.reload();
    });

    root.querySelector('[data-dock-collapse]').addEventListener('click', function () {
      store.updateState(function (st) { st.ui.dockCollapsed = true; });
      window.PreviewApp.renderDock(config);
    });
  };
})();
