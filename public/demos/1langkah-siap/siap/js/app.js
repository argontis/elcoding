(function () {
  window.PreviewApp = window.PreviewApp || {};
  window.PreviewApp.SIAP = window.PreviewApp.SIAP || {};

  function getParts() {
    var path = (window.location.hash || '#/').replace(/^#/, '');
    if (!path.startsWith('/')) path = '/' + path;
    return path.split('/').filter(Boolean);
  }

  function render() {
    var root = document.getElementById('app-root');
    var p = getParts();
    var S = window.PreviewApp.SIAP;
    var activeKey = 'hub';

    if (p.length === 0) {
      activeKey = 'hub';
      S.renderHub(root);
    } else if (p[0] === 'tes') {
      activeKey = 'hub';
      S.renderTest(root, p[1] || 'psycho-geometric');
    } else if (p[0] === 'hasil') {
      activeKey = 'hasil';
      S.renderResults(root, p[1] || null);
    } else if (p[0] === 'super-finger') {
      activeKey = 'super-finger';
      S.renderSuperFinger(root);
    } else if (p[0] === 'v2' && p[1] === 'pusat') {
      activeKey = 'pusat';
      S.renderV2Pusat(root);
    } else if (p[0] === 'v2' && p[1] === 'partner') {
      activeKey = 'partner';
      S.renderV2Partner(root);
    } else if (p[0] === 'v2' && p[1] === 'participant') {
      activeKey = 'participant';
      S.renderV2Participant(root);
    } else if (p[0] === 'v2') {
      activeKey = 'login';
      S.renderV2Login(root);
    } else {
      activeKey = 'hub';
      S.renderHub(root);
    }

    window.scrollTo(0, 0);
    window.PreviewApp.renderDock({
      app: 'siap',
      activeRoute: activeKey,
      onRerender: render,
      routes: [
        { label: 'Hub', href: '#/', match: 'hub' },
        { label: 'Hasil', href: '#/hasil', match: 'hasil' },
        { label: 'Super Finger', href: '#/super-finger', match: 'super-finger' },
        { label: 'v2 Login', href: '#/v2/login', match: 'login' },
        { label: 'Pusat Admin', href: '#/v2/pusat', match: 'pusat' },
        { label: 'Mitra / Dist', href: '#/v2/partner', match: 'partner' },
        { label: 'Peserta', href: '#/v2/participant', match: 'participant' }
      ]
    });
  }

  window.addEventListener('hashchange', render);
  window.addEventListener('DOMContentLoaded', render);
})();
