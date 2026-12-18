/* =========================================================================
   ICE.CORP — SHARED BILINGUAL ENGINE, TOPBAR, HEADER, FOOTER, LEDGER & MODALS
   Visual key synchronized with https://ice.or.id/ & ICE.CORP logo identity
   ========================================================================= */
(function (global) {
  'use strict';

  const WA_PHONE = '6285718041993';
  const LANG_KEY = 'ice_corp_lang';
  const LEDGER_KEY = 'ice_corp_ledger_v1';

  const DEFAULT_LEDGER_DEALS = [
    { id: 'd1', project: 'Web Silver — Klinik Sehat Sentosa', amount: 12000000, picSales: 'Raka Pratama', picProd: 'Tim Dev Alpha' },
    { id: 'd2', project: 'TradeIndonesia Katalog & Video Ad', amount: 8500000, picSales: 'Dina Kusuma', picProd: 'Tim Media ICE' },
    { id: 'd3', project: 'Negeri Kami — Tari 38 Provinsi Gala', amount: 24000000, picSales: 'Sari Wulandari', picProd: 'Tim Budaya ICE' }
  ];

  const ALL_9_DOMAINS = [
    { id: 'tradeindonesia', name: 'TradeIndonesia', domain: 'tradeindonesia.co.id', url: 'https://tradeindonesia.co.id', localUrl: 'trade-indonesia.html', desc: { id: 'Katalog & Iklan Portal B2B', en: 'B2B Catalog & Portal Ads' } },
    { id: 'pakindo', name: 'PAKINDO', domain: 'pakistanindonesia.com', url: 'https://pakistanindonesia.com', localUrl: 'pakindo.html', desc: { id: 'Hukum WNA, 20 Wisata, Toko Pakistan', en: 'Legal WNA, 20 Tours, Apparel Store' } },
    { id: '1langkah', name: '1Langkah', domain: '1langkah.com', url: 'https://1langkah.com', localUrl: '1langkah.html', desc: { id: 'Pelatihan & Silabus Kustom', en: 'Customizable Training Portal' } },
    { id: 'negerikami', name: 'Negeri Kami', domain: 'negerikami.id', url: 'https://negerikami.id', localUrl: 'negeri-kami.html', desc: { id: 'Tari 38 Provinsi & Baju Adat', en: '38-Province Dance & Attire' } },
    { id: 'tuturbangsa', name: 'Tutur Bangsa', domain: 'tuturbangsa.com', url: 'https://tuturbangsa.com', localUrl: 'tutur-bangsa.html', desc: { id: 'Roadshow Daerah & Bedah Buku', en: 'Regional Roadshow & Book Review' } },
    { id: 'attaulkarim', name: 'Atta Ul Karim', domain: 'attaulkarim.id', url: 'https://attaulkarim.id', localUrl: 'atta-ul-karim.html', desc: { id: 'Web Pribadi & Press Kit Pendiri', en: 'Founder Hub & Press Kit' } },
    { id: 'baktimerahputih', name: 'Bakti Merah Putih', domain: 'baktimerahputih.id', url: 'https://baktimerahputih.id', localUrl: 'index.html#ecosystem', desc: { id: 'Gerakan Sosial & Kemitraan CSR', en: 'Social & CSR Partnerships' } },
    { id: 'ica', name: 'Indonesia Creative Awards', domain: 'indonesiaawards.id', url: 'https://indonesiaawards.id', localUrl: 'index.html#ecosystem', desc: { id: 'Apresiasi Industri Kreatif', en: 'Creative Industry Awards' } },
    { id: 'iceorg', name: 'ICE Organization', domain: 'ice.or.id', url: 'https://ice.or.id', localUrl: 'index.html#ecosystem', desc: { id: 'Induk Ekosistem ICE', en: 'ICE Parent Hub' } }
  ];

  const SHARED_I18N = {
    id: {
      brand_sub: 'ICE DIGITAL WORKS · EKOSISTEM ICE',
      topbar_hours: 'Senin – Jumat: 09.00 – 17.00 WIB',
      nav_home: 'Beranda',
      nav_ecosystem: 'Ekosistem',
      nav_modules: 'Modul',
      nav_agency: 'ICE Digital Works',
      nav_pricing: 'Paket Web',
      nav_org: 'Struktur',
      nav_founder: 'Atta Ul Karim',
      nav_client_form: 'Form Klien',
      nav_cta: 'Pesan Web (5 Hari)',
      dock_home: 'Beranda',
      dock_eco: 'Ekosistem',
      dock_digital: 'Digital',
      dock_form: 'Form Klien',
      dock_menu: 'Menu',
      mega_title: 'DIREKTORI EKOSISTEM ICE (09 DOMAIN AKTIF)',
      mega_view_all: 'Lihat Semua',
      mega_open_hub: 'Buka Hub',
      footer_tagline: 'Hub penghubung komersial & agensi digital di bawah naungan International Creatives Exchange (ICE) Indonesia.',
      footer_mod_title: 'Explore',
      footer_dir_title: 'Featured Programs',
      footer_contact_title: 'Get In Touch',
      footer_internal_btn: 'Portal Internal (35/30/35)',
      ledger_eyebrow: 'PORTAL INTERNAL KEUANGAN ICE CORP',
      ledger_title: 'Simulasi & Buku Besar Komisi (35 / 30 / 35)',
      l_project: 'Nama Proyek / Klien',
      l_project_ph: 'Contoh: Web Silver Klinik Sehat',
      l_value: 'Nilai Proyek (IDR)',
      l_pic_sales: 'PIC Bawa Tamu (35%)',
      l_pic_prod: 'PIC Gak Bawa Tamu / Produksi (30%)',
      l_add_btn: 'Catat ke Buku Besar',
      l_export_csv: 'Ekspor CSV',
      l_reset_demo: 'Reset Data Demo',
      l_bawa_tamu: 'Bawa Tamu (Sales / Referral)',
      l_produksi: 'Gak Bawa Tamu (Tim Produksi)',
      l_petty: 'Petty Cash (Operasional)',
      l_col_proj: 'Proyek',
      l_col_val: 'Nilai Deal',
      l_col_sales: '35% Bawa Tamu',
      l_col_prod: '30% Produksi',
      l_col_petty: '35% Petty Cash',
      l_total_row: 'Total Akumulasi',
      drawer_service_lbl: 'Pilih Layanan Spesifik',
      drawer_name_lbl: 'Nama Lengkap / Instansi *',
      drawer_name_ph: 'Nama Anda atau Perusahaan',
      drawer_wa_lbl: 'Nomor WhatsApp *',
      drawer_wa_ph: 'Contoh: 0812-3456-7890',
      drawer_notes_lbl: 'Detail Kebutuhan / Tanggal Acara',
      drawer_notes_ph: 'Tuliskan lokasi, estimasi tanggal, atau detail pertanyaan Anda...',
      drawer_submit_wa: 'Kirim Permintaan via WhatsApp',
      drawer_err: 'Mohon isi Nama dan Nomor WhatsApp Anda.',
      zoom_btn: 'Perbesar',
      visit_live: 'Kunjungi Situs Aktif'
    },
    en: {
      brand_sub: 'ICE DIGITAL WORKS · ICE ECOSYSTEM',
      topbar_hours: 'Mon – Fri: 09:00 – 17:00 WIB',
      nav_home: 'Home',
      nav_ecosystem: 'Ecosystem',
      nav_modules: 'Modules',
      nav_agency: 'ICE Digital Works',
      nav_pricing: 'Web Packages',
      nav_org: 'Structure',
      nav_founder: 'Atta Ul Karim',
      nav_client_form: 'Client Form',
      nav_cta: 'Order Web (5 Days)',
      dock_home: 'Home',
      dock_eco: 'Ecosystem',
      dock_digital: 'Digital',
      dock_form: 'Client Form',
      dock_menu: 'Menu',
      mega_title: 'LIVE ICE ECOSYSTEM DIRECTORY (09 DOMAINS)',
      mega_view_all: 'View All',
      mega_open_hub: 'Open Hub',
      footer_tagline: 'Commercial hub & digital engineering studio uniting all platforms under International Creatives Exchange (ICE).',
      footer_mod_title: 'Explore',
      footer_dir_title: 'Featured Programs',
      footer_contact_title: 'Get In Touch',
      footer_internal_btn: 'Internal Portal (35/30/35)',
      ledger_eyebrow: 'ICE CORP INTERNAL FINANCE PORTAL',
      ledger_title: 'Commission Simulator & Ledger (35 / 30 / 35)',
      l_project: 'Project / Client Name',
      l_project_ph: 'e.g. Silver Web Klinik Sehat',
      l_value: 'Deal Value (IDR)',
      l_pic_sales: 'PIC Bawa Tamu (35%)',
      l_pic_prod: 'PIC Production Team (30%)',
      l_add_btn: 'Record to Ledger',
      l_export_csv: 'Export CSV',
      l_reset_demo: 'Reset Demo',
      l_bawa_tamu: 'Bawa Tamu (Sales / Referral)',
      l_produksi: 'Gak Bawa Tamu (Production)',
      l_petty: 'Petty Cash (Operations)',
      l_col_proj: 'Project',
      l_col_val: 'Deal Value',
      l_col_sales: '35% Sales',
      l_col_prod: '30% Prod',
      l_col_petty: '35% Petty',
      l_total_row: 'Cumulative Total',
      drawer_service_lbl: 'Select Specific Service',
      drawer_name_lbl: 'Full Name / Organization *',
      drawer_name_ph: 'Your Name or Company',
      drawer_wa_lbl: 'WhatsApp Number *',
      drawer_wa_ph: 'e.g. +62 812-3456-7890',
      drawer_notes_lbl: 'Requirement Details / Event Date',
      drawer_notes_ph: 'Share location, preferred date, or specific questions...',
      drawer_submit_wa: 'Send Inquiry via WhatsApp',
      drawer_err: 'Please enter your Name and WhatsApp Number.',
      zoom_btn: 'Zoom',
      visit_live: 'Visit Live Site'
    }
  };

  let currentLang = 'id';
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved === 'id' || saved === 'en') currentLang = saved;
  } catch (e) { }

  let pageConfig = { activeNav: 'home', onLangChange: null };
  let ledgerInputVal = 15000000;
  let ledgerDeals = loadLedgerDeals();
  let currentDrawerCtx = null;

  function loadLedgerDeals() {
    try {
      const raw = localStorage.getItem(LEDGER_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length) return parsed;
      }
    } catch (e) { }
    return DEFAULT_LEDGER_DEALS.slice();
  }

  function saveLedgerDeals() {
    try { localStorage.setItem(LEDGER_KEY, JSON.stringify(ledgerDeals)); } catch (e) { }
  }

  function st(key) {
    return (SHARED_I18N[currentLang] && SHARED_I18N[currentLang][key]) || key;
  }

  function formatIDR(num) {
    const n = Number(num) || 0;
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(n);
  }

  function openWhatsApp(messageText) {
    window.open(`https://wa.me/${WA_PHONE}?text=${encodeURIComponent(messageText)}`, '_blank', 'noopener,noreferrer');
  }

  function escHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getApiUrl(path) {
    const pathname = window.location.pathname || '';
    const idx = pathname.toLowerCase().indexOf('/icecorp');
    const base = idx !== -1 ? pathname.slice(0, idx) : '';
    return base + path;
  }

  function socialLinksMarkup(cls = 'topbar-social-link') {
    return `
      <a href="https://ice.or.id" target="_blank" rel="noopener noreferrer" class="${cls}" aria-label="ICE Organization Website">
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="8" cy="8" r="6"/><path d="M2 8h12M8 2a9 9 0 0 1 0 12M8 2a9 9 0 0 0 0 12"/></svg>
      </a>
      <a href="https://wa.me/${WA_PHONE}" target="_blank" rel="noopener noreferrer" class="${cls}" aria-label="WhatsApp ICE Corp">
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M13.5 7.8a5.5 5.5 0 0 1-8.1 4.8L2.5 13.5l.9-2.8a5.5 5.5 0 1 1 10.1-2.9Z"/></svg>
      </a>
      <a href="mailto:contact@ice.or.id" class="${cls}" aria-label="Email ICE Corp">
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="3.5" width="12" height="9" rx="1.5"/><path d="m2.5 4.5 5.5 4 5.5-4"/></svg>
      </a>
    `;
  }

  function injectChrome() {
    if (document.getElementById('ice-shared-header')) return;

    const topbar = document.createElement('div');
    topbar.id = 'ice-shared-topbar';
    topbar.className = 'site-topbar';
    topbar.innerHTML = `
      <div class="container topbar-inner">
        <div class="topbar-left">
          <a href="https://wa.me/${WA_PHONE}" target="_blank" rel="noopener noreferrer" class="topbar-item topbar-link">
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M13.5 7.8a5.5 5.5 0 0 1-8.1 4.8L2.5 13.5l.9-2.8a5.5 5.5 0 1 1 10.1-2.9Z"/></svg>
            <span>WhatsApp: +62 857-1804-1993</span>
          </a>
          <span class="topbar-item topbar-hours">
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="8" cy="8" r="6"/><path d="M8 4.8V8l2.2 1.4"/></svg>
            <span data-shared-i18n="topbar_hours">${st('topbar_hours')}</span>
          </span>
        </div>

        <div class="topbar-right">
          <div class="topbar-lang-wrap" role="group" aria-label="Language Switcher">
            <span class="topbar-item" style="gap: 5px;">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="8" cy="8" r="6"/><path d="M2 8h12M8 2a9 9 0 0 1 0 12M8 2a9 9 0 0 0 0 12"/></svg>
            </span>
            <button type="button" class="topbar-lang-btn ${currentLang === 'id' ? 'active' : ''}" data-lang-switch="id">ID</button>
            <span style="opacity: 0.35;">|</span>
            <button type="button" class="topbar-lang-btn ${currentLang === 'en' ? 'active' : ''}" data-lang-switch="en">EN</button>
          </div>
          <div class="topbar-socials">
            ${socialLinksMarkup()}
          </div>
        </div>
      </div>
    `;

    const header = document.createElement('header');
    header.id = 'ice-shared-header';
    header.className = 'site-header';
    header.innerHTML = `
      <div class="container header-inner">
        <a href="index.html" class="brand-mark">
          <img src="assets/img/ice-corp-mark.png" alt="ICE.CORP Logo" class="brand-logo-mark" width="47" height="36" />
          <span class="brand-text-col">
            <span class="brand-title">ICE<span class="brand-dot">.</span>CORP</span>
            <span class="brand-sub" data-shared-i18n="brand_sub">${st('brand_sub')}</span>
          </span>
        </a>

        <nav class="desktop-nav" aria-label="Main Navigation">
          <div class="dropdown-wrap">
            <button type="button" class="nav-dropdown-trigger" id="eco-dropdown-btn" aria-expanded="false">
              <span data-shared-i18n="nav_ecosystem">${st('nav_ecosystem')}</span>
              <svg class="icon" viewBox="0 0 16 16"><path d="M4 6l4 4 4-4"/></svg>
            </button>
            <div class="mega-dropdown" id="eco-mega-menu">
              <div class="mega-header">
                <span data-shared-i18n="mega_title">${st('mega_title')}</span>
                <a href="index.html#ecosystem" style="color: var(--ice-gold-warm); font-weight: 700;" data-shared-i18n="mega_view_all">${st('mega_view_all')}</a>
              </div>
              <div class="mega-grid" id="mega-menu-grid"></div>
            </div>
          </div>

          <a href="index.html#agency" class="nav-link" data-nav="agency" data-shared-i18n="nav_agency">${st('nav_agency')}</a>
          <a href="index.html#pricing" class="nav-link" data-nav="pricing" data-shared-i18n="nav_pricing">${st('nav_pricing')}</a>
          <a href="pakindo.html" class="nav-link" data-nav="pakindo">PAKINDO</a>
          <a href="negeri-kami.html" class="nav-link" data-nav="negerikami">Negeri Kami</a>
          <a href="index.html#struktur-organisasi" class="nav-link" data-nav="org" data-shared-i18n="nav_org">${st('nav_org')}</a>
          <a href="atta-ul-karim.html" class="nav-link" data-nav="founder" data-shared-i18n="nav_founder">${st('nav_founder')}</a>
          <a href="form.html" class="nav-link" data-nav="form" data-shared-i18n="nav_client_form">${st('nav_client_form')}</a>
        </nav>

        <div class="header-controls">
          <div class="lang-toggle-mobile" role="group" aria-label="Mobile Language Switcher">
            <button type="button" class="lang-btn ${currentLang === 'id' ? 'active' : ''}" data-lang-switch="id">ID</button>
            <button type="button" class="lang-btn ${currentLang === 'en' ? 'active' : ''}" data-lang-switch="en">EN</button>
          </div>

          <a href="index.html#onboarding" class="btn btn-pill-brand header-cta-desktop">
            <span data-shared-i18n="nav_cta">${st('nav_cta')}</span>
            <svg class="icon" viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4"/></svg>
          </a>

          <button type="button" class="mobile-toggle-btn" id="mobile-menu-btn" aria-label="Menu" aria-expanded="false">
            <svg class="icon icon-grid" viewBox="0 0 24 24" aria-hidden="true">
              <rect x="3" y="3" width="7.5" height="7.5" rx="2" />
              <rect x="13.5" y="3" width="7.5" height="7.5" rx="2" />
              <rect x="3" y="13.5" width="7.5" height="7.5" rx="2" />
              <rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2" />
            </svg>
          </button>
        </div>
      </div>

      <div class="mobile-drawer-nav" id="mobile-nav">
        <div class="mobile-nav-list">
          <a href="index.html#ecosystem"><span data-shared-i18n="nav_ecosystem">${st('nav_ecosystem')}</span><span>→</span></a>
          <a href="pakindo.html"><span>PAKINDO (Hukum, 20 Wisata, Toko)</span><span>→</span></a>
          <a href="negeri-kami.html"><span>Negeri Kami (38 Provinsi &amp; Baju Adat)</span><span>→</span></a>
          <a href="trade-indonesia.html"><span>TradeIndonesia (Katalog &amp; Iklan)</span><span>→</span></a>
          <a href="tutur-bangsa.html"><span>Tutur Bangsa (Daerah &amp; Bedah Buku)</span><span>→</span></a>
          <a href="1langkah.html"><span>1Langkah (Pelatihan Kustom)</span><span>→</span></a>
          <a href="index.html#struktur-organisasi"><span data-shared-i18n="nav_org">${st('nav_org')}</span><span>→</span></a>
          <a href="atta-ul-karim.html"><span>Atta Ul Karim</span><span>→</span></a>
          <a href="form.html"><span data-shared-i18n="nav_client_form">${st('nav_client_form')}</span><span>→</span></a>
          <a href="index.html#agency"><span data-shared-i18n="nav_agency">${st('nav_agency')}</span><span>→</span></a>
        </div>
        <a href="index.html#onboarding" class="btn btn-brand" style="width: 100%;">
          <span data-shared-i18n="nav_cta">${st('nav_cta')}</span>
          <svg class="icon" viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4"/></svg>
        </a>
      </div>
    `;

    document.body.prepend(header);
    document.body.prepend(topbar);

    const footer = document.createElement('footer');
    footer.id = 'ice-shared-footer';
    footer.className = 'site-footer';
    footer.innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div>
            <a href="index.html" class="footer-brand-lockup" aria-label="ICE.CORP Home">
              <img src="assets/img/ice-corp-mark.png" alt="ICE.CORP Logo" width="44" height="34" loading="lazy" />
              <div>
                <div class="footer-brand-title">ICE.CORP</div>
                <div class="footer-brand-sub">INTERNATIONAL CREATIVES EXCHANGE</div>
              </div>
            </a>
            <p class="footer-tagline" data-shared-i18n="footer_tagline">${st('footer_tagline')}</p>
            <div class="footer-socials">
              ${socialLinksMarkup('footer-social-btn')}
            </div>
          </div>

          <div>
            <div class="footer-col-title" data-shared-i18n="footer_mod_title">${st('footer_mod_title')}</div>
            <div class="footer-links" id="footer-modules-grid"></div>
          </div>

          <div>
            <div class="footer-col-title" data-shared-i18n="footer_dir_title">${st('footer_dir_title')}</div>
            <div class="footer-links" id="footer-domains-grid"></div>
          </div>

          <div>
            <div class="footer-col-title" data-shared-i18n="footer_contact_title">${st('footer_contact_title')}</div>
            <ul class="footer-contact-list">
              <li class="footer-contact-item">
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M8 14s4.5-4.1 4.5-7.8a4.5 4.5 0 1 0-9 0C3.5 9.9 8 14 8 14Z"/><circle cx="8" cy="6.2" r="1.5"/></svg>
                <span>Jl. RS. Fatmawati Raya No.28 AA 1, Lt. 2, Cilandak, Jakarta Selatan 12420</span>
              </li>
              <li class="footer-contact-item">
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="3.5" width="12" height="9" rx="1.5"/><path d="m2.5 4.5 5.5 4 5.5-4"/></svg>
                <a href="mailto:contact@ice.or.id">contact@ice.or.id</a>
              </li>
              <li class="footer-contact-item">
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M13.5 7.8a5.5 5.5 0 0 1-8.1 4.8L2.5 13.5l.9-2.8a5.5 5.5 0 1 1 10.1-2.9Z"/></svg>
                <a href="https://wa.me/${WA_PHONE}" target="_blank" rel="noopener noreferrer">+62 857-1804-1993</a>
              </li>
              <li class="footer-contact-item">
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="8" cy="8" r="6"/><path d="M8 4.8V8l2.2 1.4"/></svg>
                <span data-shared-i18n="topbar_hours">${st('topbar_hours')}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div class="footer-bottom-bar">
        <div class="container footer-bottom">
          <span>&copy; 2024–2026 ICE.CORP · INTERNATIONAL CREATIVES EXCHANGE</span>
          <button type="button" class="ledger-trigger" id="open-ledger-btn" data-shared-i18n="footer_internal_btn">
            ${st('footer_internal_btn')}
          </button>
        </div>
      </div>
    `;
    document.body.appendChild(footer);

    // Native <dialog> elements: Quick Inquiry Drawer, Commission Ledger Modal, Screenshot Lightbox
    const dialogsWrap = document.createElement('div');
    dialogsWrap.innerHTML = `
      <dialog id="quick-drawer" class="drawer-dialog" aria-labelledby="drawer-title">
        <div class="panel-head">
          <div>
            <div class="mono" style="font-size: 10px; letter-spacing: 0.14em; text-transform: uppercase; color: var(--brand-teal);" id="drawer-eyebrow">ICE.CORP</div>
            <h3 class="serif" style="font-size: 26px; line-height: 1.15; margin-top: 2px;" id="drawer-title">Layanan</h3>
          </div>
          <button type="button" class="panel-close" id="drawer-close-btn" aria-label="Close">
            <svg class="icon" viewBox="0 0 16 16"><path d="M3 3l10 10M13 3L3 13"/></svg>
          </button>
        </div>
        <div class="panel-body" id="drawer-body"></div>
      </dialog>

      <dialog id="ledger-dialog" class="ice-dialog" aria-labelledby="ledger-dialog-title">
        <div class="panel-head">
          <div>
            <div class="mono" style="font-size: 10px; letter-spacing: 0.14em; text-transform: uppercase; color: var(--brand-teal);" data-shared-i18n="ledger_eyebrow">${st('ledger_eyebrow')}</div>
            <h3 class="serif" style="font-size: 26px; line-height: 1.15; margin-top: 2px;" id="ledger-dialog-title" data-shared-i18n="ledger_title">${st('ledger_title')}</h3>
          </div>
          <button type="button" class="panel-close" id="ledger-close-btn" aria-label="Close">
            <svg class="icon" viewBox="0 0 16 16"><path d="M3 3l10 10M13 3L3 13"/></svg>
          </button>
        </div>
        <div class="panel-body" id="ledger-modal-body"></div>
      </dialog>

      <dialog id="lightbox-dialog" class="lightbox-dialog" aria-labelledby="lb-title">
        <div class="panel-head">
          <div>
            <div class="mono" style="font-size: 10px; letter-spacing: 0.14em; text-transform: uppercase; color: var(--brand-cyan);" id="lb-domain"></div>
            <h3 class="serif" style="font-size: 24px; line-height: 1.15; margin-top: 2px; color: #FFFFFF;" id="lb-title">Preview</h3>
          </div>
          <div style="display: flex; align-items: center; gap: 10px;">
            <a href="#" target="_blank" rel="noopener noreferrer" id="lb-visit" class="btn btn-paper-solid btn-sm">
              <span data-shared-i18n="visit_live">${st('visit_live')}</span>
              <svg class="icon" viewBox="0 0 16 16"><path d="M4 12L12 4M6 4h6v6"/></svg>
            </a>
            <button type="button" class="panel-close" id="lb-close-btn" aria-label="Close">
              <svg class="icon" viewBox="0 0 16 16"><path d="M3 3l10 10M13 3L3 13"/></svg>
            </button>
          </div>
        </div>
        <div style="padding: 16px; background-color: #04162D;">
          <img id="lb-img" src="" alt="" style="width: 100%; max-height: 74vh; object-fit: contain; margin: 0 auto;" />
        </div>
      </dialog>
    `;
    document.body.appendChild(dialogsWrap);

    const backTopBtn = document.createElement('button');
    backTopBtn.type = 'button';
    backTopBtn.id = 'ice-back-to-top';
    backTopBtn.className = 'ice-back-to-top';
    backTopBtn.setAttribute('aria-label', 'Back to top');
    backTopBtn.innerHTML = '<svg class="icon" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 10l5-5 5 5"/></svg>';
    backTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    document.body.appendChild(backTopBtn);

    const mobileDock = document.createElement('nav');
    mobileDock.id = 'ice-mobile-dock';
    mobileDock.className = 'ice-mobile-dock';
    mobileDock.setAttribute('aria-label', 'Mobile Quick Navigation');
    mobileDock.innerHTML = `
      <a href="index.html" class="ice-dock-item" data-dock="home">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5.5v-6h-5v6H4a1 1 0 0 1-1-1z"/></svg>
        <span data-shared-i18n="dock_home">${st('dock_home')}</span>
      </a>
      <a href="index.html#ecosystem" class="ice-dock-item" data-dock="ecosystem">
        <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>
        <span data-shared-i18n="dock_eco">${st('dock_eco')}</span>
      </a>
      <a href="index.html#agency" class="ice-dock-item" data-dock="agency">
        <svg viewBox="0 0 24 24" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
        <span data-shared-i18n="dock_digital">${st('dock_digital')}</span>
      </a>
      <a href="form.html" class="ice-dock-item" data-dock="form">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>
        <span data-shared-i18n="dock_form">${st('dock_form')}</span>
      </a>
      <button type="button" class="ice-dock-item" id="ice-dock-menu-btn" aria-label="Menu">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
        <span data-shared-i18n="dock_menu">${st('dock_menu')}</span>
      </button>
    `;
    document.body.appendChild(mobileDock);

    bindChromeEvents();
  }

  function bindChromeEvents() {
    document.querySelectorAll('[data-lang-switch]').forEach(btn => {
      btn.addEventListener('click', () => setLanguage(btn.dataset.langSwitch));
    });

    const headerEl = document.getElementById('ice-shared-header');
    const backTopEl = document.getElementById('ice-back-to-top');
    const syncScroll = () => {
      if (headerEl) headerEl.classList.toggle('is-scrolled', window.scrollY > 24);
      if (backTopEl) backTopEl.classList.toggle('visible', window.scrollY > 360);
    };
    window.addEventListener('scroll', syncScroll, { passive: true });
    syncScroll();

    const ecoBtn = document.getElementById('eco-dropdown-btn');
    const ecoMenu = document.getElementById('eco-mega-menu');
    ecoBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = ecoMenu.classList.toggle('open');
      ecoBtn.setAttribute('aria-expanded', String(open));
    });

    document.addEventListener('click', (e) => {
      if (!ecoMenu.contains(e.target) && e.target !== ecoBtn) {
        ecoMenu.classList.remove('open');
        ecoBtn.setAttribute('aria-expanded', 'false');
      }
    });

    const mobileBtn = document.getElementById('mobile-menu-btn');
    const mobileNav = document.getElementById('mobile-nav');
    const toggleMobileDrawer = () => {
      const open = mobileNav.classList.toggle('open');
      mobileBtn.setAttribute('aria-expanded', String(open));
    };
    mobileBtn.addEventListener('click', toggleMobileDrawer);
    const dockMenuBtn = document.getElementById('ice-dock-menu-btn');
    if (dockMenuBtn) {
      dockMenuBtn.addEventListener('click', toggleMobileDrawer);
    }
    mobileNav.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        mobileNav.classList.remove('open');
        mobileBtn.setAttribute('aria-expanded', 'false');
      });
    });

    document.getElementById('open-ledger-btn').addEventListener('click', openLedgerModal);
    document.getElementById('drawer-close-btn').addEventListener('click', () => document.getElementById('quick-drawer').close());
    document.getElementById('ledger-close-btn').addEventListener('click', () => document.getElementById('ledger-dialog').close());
    document.getElementById('lb-close-btn').addEventListener('click', () => document.getElementById('lightbox-dialog').close());

    ['quick-drawer', 'ledger-dialog', 'lightbox-dialog'].forEach(id => {
      const dlg = document.getElementById(id);
      dlg.addEventListener('click', (e) => {
        if (e.target === dlg) dlg.close();
      });
    });
  }

  function renderChromeContent() {
    document.querySelectorAll('[data-shared-i18n]').forEach(el => {
      const k = el.getAttribute('data-shared-i18n');
      if (SHARED_I18N[currentLang][k]) el.textContent = SHARED_I18N[currentLang][k];
    });

    document.querySelectorAll('[data-lang-switch]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.langSwitch === currentLang);
    });

    document.querySelectorAll('.desktop-nav .nav-link').forEach(link => {
      link.classList.toggle('active', link.dataset.nav === pageConfig.activeNav);
    });

    const dockTarget = pageConfig.activeNav === 'home'
      ? 'home'
      : pageConfig.activeNav === 'form'
        ? 'form'
        : pageConfig.activeNav === 'agency'
          ? 'agency'
          : 'ecosystem';
    document.querySelectorAll('.ice-mobile-dock .ice-dock-item[data-dock]').forEach(item => {
      item.classList.toggle('active', item.dataset.dock === dockTarget);
    });

    const megaGrid = document.getElementById('mega-menu-grid');
    if (megaGrid) {
      megaGrid.innerHTML = ALL_9_DOMAINS.map(item => `
        <div class="mega-item">
          <div>
            <span class="mega-item-title">${item.name}</span>
            <span class="mega-item-domain">${item.domain}</span>
          </div>
          <div class="mega-item-links">
            <a href="${item.localUrl}" class="mega-pill primary">${st('mega_open_hub')} →</a>
            <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="mega-pill" aria-label="Visit ${item.domain}">↗</a>
          </div>
        </div>
      `).join('');
    }

    const modulesGrid = document.getElementById('footer-modules-grid');
    if (modulesGrid) {
      const exploreLinks = currentLang === 'id'
        ? [
            { label: 'Tentang ICE Corp', href: 'index.html#founder' },
            { label: 'Struktur Organisasi', href: 'index.html#struktur-organisasi' },
            { label: 'Ekosistem Platform', href: 'index.html#ecosystem' },
            { label: 'Cara Kami Bekerja', href: 'index.html#methodology' },
            { label: 'Paket Website', href: 'index.html#pricing' },
            { label: 'Form Onboarding', href: 'index.html#onboarding' },
            { label: 'Form Biodata Klien', href: 'form.html' }
          ]
        : [
            { label: 'About ICE Corp', href: 'index.html#founder' },
            { label: 'Organizational Structure', href: 'index.html#struktur-organisasi' },
            { label: 'Ecosystem Platforms', href: 'index.html#ecosystem' },
            { label: 'How We Work', href: 'index.html#methodology' },
            { label: 'Website Packages', href: 'index.html#pricing' },
            { label: 'Onboarding Form', href: 'index.html#onboarding' },
            { label: 'Client Biodata Form', href: 'form.html' }
          ];
      modulesGrid.innerHTML = exploreLinks.map(m => `
        <a href="${m.href}" class="footer-domain-link">
          <span>${m.label}</span>
        </a>
      `).join('');
    }

    const domainsGrid = document.getElementById('footer-domains-grid');
    if (domainsGrid) {
      const featured = [
        { label: 'TradeIndonesia', href: 'trade-indonesia.html' },
        { label: 'PAKINDO', href: 'pakindo.html' },
        { label: '1Langkah Training', href: '1langkah.html' },
        { label: 'Negeri Kami Festival', href: 'negeri-kami.html' },
        { label: 'Tutur Bangsa Media', href: 'tutur-bangsa.html' },
        { label: 'Atta Ul Karim', href: 'atta-ul-karim.html' }
      ];
      domainsGrid.innerHTML = featured.map(item => `
        <a href="${item.href}" class="footer-domain-link">
          <span>${item.label}</span>
        </a>
      `).join('');
    }

    if (currentDrawerCtx && document.getElementById('quick-drawer').open) {
      renderQuickDrawer();
    }
    if (document.getElementById('ledger-dialog').open) {
      renderLedgerModal();
    }
  }

  function setLanguage(lang) {
    if (lang !== 'id' && lang !== 'en') return;
    currentLang = lang;
    document.documentElement.lang = lang;
    try { localStorage.setItem(LANG_KEY, lang); } catch (e) { }
    renderChromeContent();
    if (typeof pageConfig.onLangChange === 'function') {
      pageConfig.onLangChange(lang);
    }
  }

  function openQuickDrawer(ctx) {
    currentDrawerCtx = ctx;
    renderQuickDrawer();
    document.getElementById('quick-drawer').showModal();
  }

  function renderQuickDrawer() {
    if (!currentDrawerCtx) return;
    const eyebrow = typeof currentDrawerCtx.eyebrow === 'object' ? currentDrawerCtx.eyebrow[currentLang] : currentDrawerCtx.eyebrow;
    const title = typeof currentDrawerCtx.title === 'object' ? currentDrawerCtx.title[currentLang] : currentDrawerCtx.title;
    const options = Array.isArray(currentDrawerCtx.options)
      ? currentDrawerCtx.options.map(o => (typeof o === 'object' ? o[currentLang] : o))
      : [];
    const selectedIdx = currentDrawerCtx.selectedIdx || 0;

    document.getElementById('drawer-eyebrow').textContent = eyebrow || 'ICE.CORP';
    document.getElementById('drawer-title').textContent = title || 'Layanan';

    document.getElementById('drawer-body').innerHTML = `
      <form id="shared-drawer-form" novalidate>
        <div class="form-field">
          <label class="form-label" for="sd-service">${st('drawer_service_lbl')}</label>
          <select id="sd-service" class="form-select">
            ${options.map((opt, idx) => `<option value="${escHtml(opt)}" ${idx === selectedIdx ? 'selected' : ''}>${escHtml(opt)}</option>`).join('')}
          </select>
        </div>
        <div class="form-field">
          <label class="form-label" for="sd-name">${st('drawer_name_lbl')}</label>
          <input type="text" id="sd-name" class="form-input" placeholder="${escHtml(st('drawer_name_ph'))}" required />
        </div>
        <div class="form-field">
          <label class="form-label" for="sd-wa">${st('drawer_wa_lbl')}</label>
          <input type="tel" id="sd-wa" class="form-input" placeholder="${escHtml(st('drawer_wa_ph'))}" required />
        </div>
        <div class="form-field">
          <label class="form-label" for="sd-notes">${st('drawer_notes_lbl')}</label>
          <textarea id="sd-notes" class="form-textarea" placeholder="${escHtml(st('drawer_notes_ph'))}"></textarea>
        </div>
        <div class="form-error" id="sd-error"></div>
        <button type="submit" class="btn btn-brand" style="width: 100%;">
          <span>${st('drawer_submit_wa')}</span>
          <svg class="icon" viewBox="0 0 16 16"><path d="M4 12L12 4M6 4h6v6"/></svg>
        </button>
      </form>
    `;

    document.getElementById('shared-drawer-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const service = document.getElementById('sd-service').value;
      const nameEl = document.getElementById('sd-name');
      const waEl = document.getElementById('sd-wa');
      const notes = document.getElementById('sd-notes').value.trim();
      const errEl = document.getElementById('sd-error');

      const name = nameEl.value.trim();
      const wa = waEl.value.trim();
      nameEl.setAttribute('aria-invalid', String(!name));
      waEl.setAttribute('aria-invalid', String(!wa));

      if (!name || !wa) {
        errEl.textContent = st('drawer_err');
        return;
      }

      const msg = currentLang === 'id'
        ? `Halo ICE Corp, saya ingin mengajukan permintaan untuk *${title}*:\n\n• Layanan: ${service}\n• Nama/Instansi: ${name}\n• WhatsApp: ${wa}\n• Catatan: ${notes || '-'}`
        : `Hello ICE Corp, I would like to submit an inquiry for *${title}*:\n\n• Service: ${service}\n• Name/Org: ${name}\n• WhatsApp: ${wa}\n• Notes: ${notes || '-'}`;

      openWhatsApp(msg);
      document.getElementById('quick-drawer').close();
    });
  }

  function openLightbox(src, title, url, domainLabel) {
    const dlg = document.getElementById('lightbox-dialog');
    document.getElementById('lb-img').src = src;
    document.getElementById('lb-img').alt = title;
    document.getElementById('lb-title').textContent = title;
    document.getElementById('lb-domain').textContent = (domainLabel || url || '').toUpperCase();
    const visit = document.getElementById('lb-visit');
    if (url) {
      visit.href = url;
      visit.style.display = 'inline-flex';
    } else {
      visit.style.display = 'none';
    }
    dlg.showModal();
  }

  function openLedgerModal() {
    renderLedgerModal();
    document.getElementById('ledger-dialog').showModal();
  }

  function renderLedgerModal() {
    const salesShare = Math.round(ledgerInputVal * 0.35);
    const prodShare = Math.round(ledgerInputVal * 0.30);
    const pettyShare = ledgerInputVal - salesShare - prodShare;

    const totalAmount = ledgerDeals.reduce((acc, d) => acc + (Number(d.amount) || 0), 0);
    const totalSales = ledgerDeals.reduce((acc, d) => acc + Math.round((Number(d.amount) || 0) * 0.35), 0);
    const totalProd = ledgerDeals.reduce((acc, d) => acc + Math.round((Number(d.amount) || 0) * 0.30), 0);
    const totalPetty = totalAmount - totalSales - totalProd;

    const body = document.getElementById('ledger-modal-body');
    body.innerHTML = `
      <form id="ledger-add-form" style="margin-bottom: 20px;">
        <div class="form-grid-2">
          <div class="form-field">
            <label class="form-label" for="lg-project">${st('l_project')}</label>
            <input type="text" id="lg-project" class="form-input" placeholder="${escHtml(st('l_project_ph'))}" required />
          </div>
          <div class="form-field">
            <label class="form-label" for="lg-amount">${st('l_value')}</label>
            <input type="number" id="lg-amount" class="form-input mono" value="${ledgerInputVal}" min="0" step="100000" required />
          </div>
        </div>

        <div class="form-grid-2">
          <div class="form-field">
            <label class="form-label" for="lg-sales">${st('l_pic_sales')}</label>
            <input type="text" id="lg-sales" class="form-input" placeholder="Nama Sales / Mitra" />
          </div>
          <div class="form-field">
            <label class="form-label" for="lg-prod">${st('l_pic_prod')}</label>
            <input type="text" id="lg-prod" class="form-input" placeholder="Tim Developer / Ops" />
          </div>
        </div>

        <div class="split-visual" aria-label="35% / 30% / 35% Allocation">
          <div style="width: 35%; background-color: var(--brand-teal);"></div>
          <div style="width: 30%; background-color: var(--brand-cyan);"></div>
          <div style="width: 35%; background-color: var(--brand-olive);"></div>
        </div>

        <div class="split-cards">
          <div class="split-card">
            <div class="mono" style="font-size: 10px; color: var(--brand-teal);">35% · ${st('l_bawa_tamu')}</div>
            <div class="mono" style="font-size: 16px; font-weight: 600; margin-top: 6px;" id="live-sales-val">${formatIDR(salesShare)}</div>
          </div>
          <div class="split-card">
            <div class="mono" style="font-size: 10px; color: var(--brand-teal-mid);">30% · ${st('l_produksi')}</div>
            <div class="mono" style="font-size: 16px; font-weight: 600; margin-top: 6px;" id="live-prod-val">${formatIDR(prodShare)}</div>
          </div>
          <div class="split-card">
            <div class="mono" style="font-size: 10px; color: var(--brand-olive);">35% · ${st('l_petty')}</div>
            <div class="mono" style="font-size: 16px; font-weight: 600; margin-top: 6px;" id="live-petty-val">${formatIDR(pettyShare)}</div>
          </div>
        </div>

        <div style="display: flex; flex-wrap: wrap; gap: 8px; align-items: center;">
          <button type="submit" class="btn btn-brand btn-sm">${st('l_add_btn')}</button>
          <button type="button" class="btn btn-outline btn-sm" id="ledger-export-btn">${st('l_export_csv')}</button>
          <button type="button" class="btn btn-outline btn-sm" id="ledger-reset-btn">${st('l_reset_demo')}</button>
        </div>
      </form>

      <div class="ledger-table-wrap">
        <table class="ledger-table">
          <thead>
            <tr>
              <th>${st('l_col_proj')}</th>
              <th>${st('l_col_val')}</th>
              <th>${st('l_col_sales')}</th>
              <th>${st('l_col_prod')}</th>
              <th>${st('l_col_petty')}</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            ${ledgerDeals.map((deal, idx) => {
      const s = Math.round(deal.amount * 0.35);
      const p = Math.round(deal.amount * 0.30);
      const pt = deal.amount - s - p;
      return `
                <tr>
                  <td>
                    <strong>${escHtml(deal.project)}</strong>
                    <div class="mono" style="font-size: 10px; color: var(--ink-muted);">${escHtml(deal.picSales)} / ${escHtml(deal.picProd)}</div>
                  </td>
                  <td class="mono">${formatIDR(deal.amount)}</td>
                  <td class="mono" style="color: var(--brand-teal);">${formatIDR(s)}</td>
                  <td class="mono" style="color: var(--brand-teal-mid);">${formatIDR(p)}</td>
                  <td class="mono" style="color: var(--brand-olive);">${formatIDR(pt)}</td>
                  <td><button type="button" class="mega-pill" data-del-deal="${idx}" aria-label="Delete">✕</button></td>
                </tr>
              `;
    }).join('')}
          </tbody>
          <tfoot>
            <tr>
              <td>${st('l_total_row')} (${ledgerDeals.length})</td>
              <td class="mono">${formatIDR(totalAmount)}</td>
              <td class="mono" style="color: var(--brand-teal);">${formatIDR(totalSales)}</td>
              <td class="mono" style="color: var(--brand-teal-mid);">${formatIDR(totalProd)}</td>
              <td class="mono" style="color: var(--brand-olive);">${formatIDR(totalPetty)}</td>
              <td></td>
            </tr>
          </tfoot>
        </table>
      </div>
    `;

    document.getElementById('lg-amount').addEventListener('input', (e) => {
      const val = Math.max(0, parseInt(e.target.value, 10) || 0);
      ledgerInputVal = val;
      const s = Math.round(val * 0.35);
      const p = Math.round(val * 0.30);
      const pt = val - s - p;
      document.getElementById('live-sales-val').textContent = formatIDR(s);
      document.getElementById('live-prod-val').textContent = formatIDR(p);
      document.getElementById('live-petty-val').textContent = formatIDR(pt);
    });

    document.getElementById('ledger-add-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const project = document.getElementById('lg-project').value.trim();
      const amount = Math.max(0, parseInt(document.getElementById('lg-amount').value, 10) || 0);
      const picSales = document.getElementById('lg-sales').value.trim() || 'Sales PIC';
      const picProd = document.getElementById('lg-prod').value.trim() || 'Production Team';
      if (!project || amount <= 0) return;
      ledgerDeals.unshift({ id: 'd' + Date.now(), project, amount, picSales, picProd });
      saveLedgerDeals();
      renderLedgerModal();
    });

    body.querySelectorAll('[data-del-deal]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.getAttribute('data-del-deal'), 10);
        ledgerDeals.splice(idx, 1);
        saveLedgerDeals();
        renderLedgerModal();
      });
    });

    document.getElementById('ledger-export-btn').addEventListener('click', () => {
      const rows = [['Project', 'PIC Bawa Tamu', 'PIC Produksi', 'Deal Value', '35% Bawa Tamu', '30% Gak Bawa Tamu', '35% Petty Cash']];
      ledgerDeals.forEach(d => {
        const s = Math.round(d.amount * 0.35);
        const p = Math.round(d.amount * 0.30);
        const pt = d.amount - s - p;
        rows.push([`"${d.project.replace(/"/g, '""')}"`, `"${d.picSales}"`, `"${d.picProd}"`, d.amount, s, p, pt]);
      });
      const csv = rows.map(r => r.join(',')).join('\n');
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'ice-corp-commission-ledger-35-30-35.csv';
      a.click();
    });

    document.getElementById('ledger-reset-btn').addEventListener('click', () => {
      ledgerDeals = DEFAULT_LEDGER_DEALS.slice();
      saveLedgerDeals();
      renderLedgerModal();
    });
  }

  function initPage(config) {
    pageConfig = Object.assign({ activeNav: 'home', onLangChange: null }, config || {});
    injectChrome();
    setLanguage(currentLang);
  }

  global.ICECorp = {
    WA_PHONE,
    ALL_9_DOMAINS,
    initPage,
    setLanguage,
    getLang: () => currentLang,
    formatIDR,
    openWhatsApp,
    openQuickDrawer,
    openLightbox,
    openLedgerModal,
    escHtml,
    getApiUrl
  };
})(window);
