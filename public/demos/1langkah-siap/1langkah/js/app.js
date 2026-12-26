(function () {
  window.PreviewApp = window.PreviewApp || {};
  window.PreviewApp.LMS = window.PreviewApp.LMS || {};

  function getRouteInfo() {
    var hash = window.location.hash || '#/';
    var path = hash.replace(/^#/, '');
    if (!path.startsWith('/')) path = '/' + path;
    var parts = path.split('/').filter(Boolean);
    return { path: path, parts: parts };
  }

  function render() {
    var root = document.getElementById('app-root');
    var info = getRouteInfo();
    var p = info.parts;
    var LMS = window.PreviewApp.LMS;
    var activeKey = 'landing';

    if (p.length === 0) {
      activeKey = 'landing';
      LMS.renderLanding(root);
    } else if (p[0] === 'dashboard') {
      activeKey = 'dashboard';
      LMS.renderDashboard(root);
    } else if (p[0] === 'kursus' && p[1]) {
      activeKey = 'kursus';
      LMS.renderCourseDetail(root, p[1]);
    } else if (p[0] === 'kursus') {
      activeKey = 'kursus';
      LMS.renderCatalog(root);
    } else if (p[0] === 'checkout') {
      activeKey = 'kursus';
      LMS.renderCheckout(root, p[1] || '1');
    } else if (p[0] === 'bootcamps') {
      activeKey = 'bootcamps';
      LMS.renderBootcamps(root);
    } else if (p[0] === 'mentors') {
      activeKey = 'mentors';
      LMS.renderMentors(root);
    } else if (p[0] === 'events') {
      activeKey = 'events';
      LMS.renderEvents(root);
    } else if (p[0] === 'komunitas') {
      activeKey = 'komunitas';
      LMS.renderForum(root);
    } else if (p[0] === 'portofolio') {
      activeKey = 'portofolio';
      LMS.renderPortfolio(root);
    } else if (p[0] === 'mentor') {
      activeKey = 'mentor';
      LMS.renderMentor(root);
    } else if (p[0] === 'admin') {
      activeKey = 'admin';
      LMS.renderAdmin(root);
    } else if (p[0] === 'keuangan') {
      activeKey = 'keuangan';
      LMS.renderKeuangan(root);
    } else if (p[0] === 'marketing') {
      activeKey = 'marketing';
      LMS.renderMarketing(root);
    } else if (p[0] === 'superadmin') {
      activeKey = 'superadmin';
      LMS.renderSuperadmin(root);
    } else {
      activeKey = 'landing';
      LMS.renderLanding(root);
    }

    window.scrollTo(0, 0);
    syncDock(activeKey);
  }

  function syncDock(activeKey) {
    window.PreviewApp.renderDock({
      app: '1langkah',
      activeRoute: activeKey,
      onRerender: render,
      routes: [
        { label: 'Landing', href: '#/', match: 'landing' },
        { label: 'Student', href: '#/dashboard', match: 'dashboard' },
        { label: 'Courses', href: '#/kursus', match: 'kursus' },
        { label: 'Mentor', href: '#/mentor', match: 'mentor' },
        { label: 'Admin', href: '#/admin', match: 'admin' },
        { label: 'Finance', href: '#/keuangan', match: 'keuangan' },
        { label: 'Marketing', href: '#/marketing', match: 'marketing' },
        { label: 'Superadmin', href: '#/superadmin', match: 'superadmin' }
      ]
    });
  }

  window.PreviewApp.LMS.syncDock = function () { syncDock('landing'); };

  window.addEventListener('hashchange', render);
  window.addEventListener('DOMContentLoaded', render);
})();
