/* ==========================================================
   Slawi Run Demo — Hash-Based Router (works on file:// & HTTP)
   ========================================================== */
(function () {
  window.SlawiRunDemo = window.SlawiRunDemo || {};
  const Pub = window.SlawiRunDemo.PublicViews;
  const Adm = window.SlawiRunDemo.AdminViews;
  const HUD = window.SlawiRunDemo.HUD;

  const routes = [
    { re: /^\/?$/, handler: (root) => Pub.renderHome(root) },
    { re: /^\/events\/?$/, handler: (root) => Pub.renderEventsCatalog(root) },
    { re: /^\/events\/([^/]+)\/paid-list\/?$/, handler: (root, m) => Pub.renderPaidList(root, decodeURIComponent(m[1])) },
    { re: /^\/events\/([^/]+)\/?$/, handler: (root, m) => Pub.renderEventDetail(root, decodeURIComponent(m[1])) },
    { re: /^\/checkout\/pending\/([^/]+)\/?$/, handler: (root, m) => Pub.renderPendingPayment(root, decodeURIComponent(m[1])) },
    { re: /^\/checkout\/success\/([^/]+)\/?$/, handler: (root, m) => Pub.renderTicketSuccess(root, decodeURIComponent(m[1])) },
    { re: /^\/checkout\/([^/]+)\/([^/]+)\/?$/, handler: (root, m) => Pub.renderCheckout(root, decodeURIComponent(m[1]), decodeURIComponent(m[2])) },
    { re: /^\/reregister\/([^/]+)\/?$/, handler: (root, m) => Pub.renderReregister(root, decodeURIComponent(m[1])) },

    // Admin
    { re: /^\/admin\/login\/?$/, handler: (root) => Adm.renderLogin(root) },
    { re: /^\/admin\/dashboard\/?$/, handler: (root) => Adm.renderDashboard(root) },
    { re: /^\/admin\/events\/create\/?$/, handler: (root) => Adm.renderEventForm(root, null) },
    { re: /^\/admin\/events\/([^/]+)\/edit\/?$/, handler: (root, m) => Adm.renderEventForm(root, decodeURIComponent(m[1])) },
    { re: /^\/admin\/events\/?$/, handler: (root) => Adm.renderEvents(root) },
    { re: /^\/admin\/registrations\/create\/?$/, handler: (root) => Adm.renderRegistrationCreate(root) },
    { re: /^\/admin\/registrations\/category\/([^/]+)\/([^/]+)\/?$/, handler: (root, m) => Adm.renderRegistrationsByCategory(root, decodeURIComponent(m[1]), decodeURIComponent(m[2])) },
    { re: /^\/admin\/registrations\/([^/]+)\/?$/, handler: (root, m) => Adm.renderRegistrationDetail(root, decodeURIComponent(m[1])) },
    { re: /^\/admin\/registrations\/?$/, handler: (root) => Adm.renderRegistrationsIndex(root) },
    { re: /^\/admin\/verification\/?$/, handler: (root) => Adm.renderVerification(root) },
    { re: /^\/admin\/payment-methods\/?$/, handler: (root) => Adm.renderPaymentMethods(root) },
    { re: /^\/admin\/apology-emails\/?$/, handler: (root) => Adm.renderApologyEmails(root) },
    { re: /^\/admin\/racepack\/([^/]+)\/?$/, handler: (root, m) => Adm.renderRacepackDetail(root, decodeURIComponent(m[1])) },
    { re: /^\/admin\/racepack\/?$/, handler: (root) => Adm.renderRacepackMonitor(root) },
  ];

  function dispatch() {
    const root = document.getElementById('app');
    if (!root) return;
    Pub.cleanup();

    let hash = window.location.hash || '#/';
    if (!hash.startsWith('#/')) {
      hash = '#/';
    }
    const path = hash.slice(1); // "/events/..."

    for (const r of routes) {
      const match = path.match(r.re);
      if (match) {
        r.handler(root, match);
        HUD.renderHud(hash);
        window.scrollTo({ top: 0, behavior: 'instant' });
        return;
      }
    }

    Pub.renderHome(root);
    HUD.renderHud('#/');
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function start() {
    window.addEventListener('hashchange', dispatch);
    dispatch();
  }

  window.SlawiRunDemo.Router = { start, dispatch };
})();
