(function () {
  window.PreviewApp = window.PreviewApp || {};
  window.PreviewApp.LMS = window.PreviewApp.LMS || {};

  var PARTNERS = [
    { name: 'Bakti Merah Putih', file: 'BMP.svg' },
    { name: 'Indonesia Creative Awards', file: 'ICA.svg' },
    { name: 'International Creatives Exchange', file: 'INTENATIONAL CREATIVES EXCHANGE.png' },
    { name: 'Nusantara Creator Rising', file: 'NCR.svg' },
    { name: 'Negeri Kami', file: 'negerikami.svg' },
    { name: 'Pakindo', file: 'pakindo.webp' },
    { name: 'Trade Indonesia', file: 'tradeindonesia.svg' },
    { name: 'Tutur Bangsa', file: 'tuturbangsa.svg' }
  ];

  function openRolePickerModal() {
    var store = window.PreviewApp.store;
    var icon = window.PreviewApp.icon;
    var roles = [
      { label: 'Student Dashboard', desc: 'Kursus, bootcamp QR, forum, XP & checkout promo', href: '#/dashboard', color: 'brand' },
      { label: 'Mentor Console', desc: 'Ajukan kursus baru & terima booking 1-on-1', href: '#/mentor', color: 'blue' },
      { label: 'Admin Operasional', desc: 'Moderasi kursus pending & akun simulasi QR', href: '#/admin', color: 'purple' },
      { label: 'Tim Keuangan', desc: 'Verifikasi pembayaran & laporan omzet', href: '#/keuangan', color: 'green' },
      { label: 'Tim Marketing', desc: 'Buat kode promo yang langsung aktif di checkout', href: '#/marketing', color: 'amber' },
      { label: 'Superadmin', desc: 'Kelola peran pengguna & live audit log', href: '#/superadmin', color: 'navy' }
    ];
    var html =
      '<p style="font-size:13px;color:#52525b;margin-bottom:14px;">Pilih peran untuk langsung menjelajahi dashboard tanpa login atau database:</p>' +
      '<div style="display:grid;gap:10px;">' +
      roles.map(function (r) {
        return (
          '<a href="' + r.href + '" data-close-pick style="display:flex;align-items:center;gap:12px;padding:12px 14px;border:1px solid #e4e4e7;border-radius:14px;transition:background 0.15s;">' +
            '<span class="stat-icon ' + r.color + '">' + icon('arrowRight', '', 16) + '</span>' +
            '<div><b style="font-size:13.5px;display:block;">' + r.label + '</b>' +
            '<span style="font-size:12px;color:#71717a;">' + r.desc + '</span></div>' +
          '</a>'
        );
      }).join('') +
      '<a href="../siap/index.html" style="display:flex;align-items:center;gap:12px;padding:12px 14px;border:1px solid #f1bcbc;background:#fff8f8;border-radius:14px;">' +
        '<span class="stat-icon brand">' + icon('fingerprint', '', 17) + '</span>' +
        '<div><b style="font-size:13.5px;color:#d10000;display:block;">Buka Platform SIAP &amp; B2B2C v2.1 →</b>' +
        '<span style="font-size:12px;color:#71717a;">Tes Psiko-Geometri, Multiple Intelligence, Super Finger &amp; Portal Mitra</span></div>' +
      '</a>' +
      '</div>';

    var dlg = store.openModal('Pilih Peran Demo — 1Langkah', html);
    dlg.querySelectorAll('[data-close-pick]').forEach(function (a) {
      a.addEventListener('click', function () { dlg.close(); });
    });
  }

  window.PreviewApp.LMS.renderLanding = function (root) {
    var store = window.PreviewApp.store;
    var icon = window.PreviewApp.icon;
    var esc = store.escapeHtml;
    var state = store.getState();
    var isEn = state.ui && state.ui.lang === 'en';
    var approvedCourses = state.courses.filter(function (c) { return c.status === 'approved'; }).slice(0, 3);

    var marqueeHtml = PARTNERS.map(function (p) {
      return '<img class="lp-partner-logo" src="../shared/assets/' + encodeURIComponent(p.file) + '" alt="' + esc(p.name) + '" title="' + esc(p.name) + '">';
    }).join('');

    var t = isEn ? {
      courses: 'Courses', bootcamp: 'Bootcamp', mentor: 'Mentors', dashboard: 'Dashboard',
      login: 'Sign In', signup: 'Try Free',
      title1: 'One Step to', title2: 'Accelerate', title3: 'Your Future', title4: 'Career.',
      desc: 'Explore interactive courses, live bootcamps, mentors, and AI-assisted skill passports — interconnected with Platform SIAP assessments.',
      ctaStart: 'Open Student Dashboard', ctaExplore: 'Explore Courses',
      stat1: 'Active Learners', stat2: 'Structured Courses', stat3: 'Completion Rate',
      featEyebrow: 'COMPLETE PLATFORM', featTitle1: 'Everything Built Inside', featTitle2: 'One Integrated Ecosystem',
      featLead: 'Designed with Laravel 12, Blade, Tailwind v4, and modular role dashboards — showcased here in pure HTML, CSS, and JavaScript.'
    } : {
      courses: 'Kursus', bootcamp: 'Bootcamp', mentor: 'Mentor', dashboard: 'Dashboard',
      login: 'Masuk', signup: 'Mulai Demo',
      title1: 'Satu Langkah', title2: 'Akselerasi', title3: 'Karier Masa', title4: 'Depanmu.',
      desc: 'Platform pembelajaran terpadu dengan kursus interaktif, bootcamp online/offline, mentoring, dan portofolio terverifikasi — terhubung langsung ke Platform SIAP.',
      ctaStart: 'Buka Dashboard Siswa', ctaExplore: 'Jelajahi Kursus',
      stat1: 'Siswa Aktif', stat2: 'Kursus & Modul', stat3: 'Tingkat Selesai',
      featEyebrow: 'PLATFORM LENGKAP', featTitle1: 'Seluruh Ekosistem', featTitle2: '1Langkah & Platform SIAP',
      featLead: 'Demo interaktif murni HTML, CSS, dan JavaScript tanpa database untuk menampilkan seluruh fitur yang telah dibangun.'
    };

    var pills = [
      { icon: 'video', text: 'Interactive Courses & Player' },
      { icon: 'qr', text: 'Online & Offline Bootcamp + QR' },
      { icon: 'users', text: 'Mentor Marketplace & Booking' },
      { icon: 'message', text: 'Community Forum & Voting' },
      { icon: 'award', text: 'XP, Leaderboard & Badges' },
      { icon: 'tag', text: 'Promo Codes & Checkout' },
      { icon: 'shield', text: 'Content Moderation Pipeline' },
      { icon: 'fingerprint', text: 'SIAP Psychometric & Super Finger' }
    ];

    root.innerHTML =
      '<header class="lp-nav">' +
        '<a href="#/" style="display:flex;align-items:center;" aria-label="Beranda 1Langkah">' + window.PreviewApp.brandLogo(true) + '</a>' +
        '<nav class="lp-nav-links" aria-label="Menu utama">' +
          '<a href="#/kursus">' + t.courses + '</a>' +
          '<a href="../siap/index.html" class="siap-pill">' + icon('fingerprint', '', 14) + ' SIAP</a>' +
          '<a href="#/bootcamps">' + t.bootcamp + '</a>' +
          '<a href="#/mentors">' + t.mentor + '</a>' +
          '<a href="#/dashboard">' + t.dashboard + '</a>' +
        '</nav>' +
        '<div class="lp-nav-actions">' +
          '<button type="button" class="lp-lang-btn" id="lp-lang-toggle" title="Switch Language">' + (isEn ? 'EN' : 'ID') + '</button>' +
          '<button type="button" class="lp-btn-outline" id="lp-open-roles">' + t.login + '</button>' +
          '<a href="#/dashboard" class="lp-btn-red">' + t.signup + ' ' + icon('arrowRight', '', 14) + '</a>' +
        '</div>' +
      '</header>' +

      '<div class="lp-hero-wrap">' +
        '<div class="lp-glow"></div>' +
        '<section class="lp-hero">' +
          '<div>' +
            '<div class="lp-kicker">' + icon('sparkles', '', 13) + ' AI-POWERED LEARNING EXPERIENCE PLATFORM</div>' +
            '<h1 class="lp-title">' +
              t.title1 + '<br>' +
              '<span class="lp-title-gradient">' + t.title2 + '<br>' + t.title3 + '</span><br>' +
              t.title4 +
            '</h1>' +
            '<p class="lp-subtitle">' + t.desc + '</p>' +
            '<div class="lp-cta-row">' +
              '<a href="#/dashboard" class="lp-cta-primary">' + t.ctaStart + ' ' + icon('arrowRight', '', 16) + '</a>' +
              '<a href="#/kursus" class="lp-cta-secondary">' + t.ctaExplore + '</a>' +
            '</div>' +
            '<div class="lp-stats">' +
              '<div><div class="lp-stat-val">2.000+</div><div class="lp-stat-lbl">' + t.stat1 + '</div></div>' +
              '<div><div class="lp-stat-val">10+</div><div class="lp-stat-lbl">' + t.stat2 + '</div></div>' +
              '<div><div class="lp-stat-val">95%</div><div class="lp-stat-lbl">' + t.stat3 + '</div></div>' +
            '</div>' +
          '</div>' +
          '<div class="lp-hero-art">' +
            '<img src="../shared/assets/landing-hero.png" alt="1Langkah Platform Showcase">' +
          '</div>' +
        '</section>' +

        '<div class="lp-partners" aria-label="Mitra 1Langkah">' +
          '<div class="lp-marquee-track">' +
            '<div class="lp-marquee-group">' + marqueeHtml + '</div>' +
            '<div class="lp-marquee-group" aria-hidden="true">' + marqueeHtml + '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +

      '<section class="lp-section">' +
        '<div class="lp-inner">' +
          store.callout('Preview Mode', 'Aktifkan tombol Notes di Preview Dock bawah kapan saja untuk melihat penjelasan arsitektur & fitur di setiap halaman.') +
          '<div class="lp-section-head">' +
            '<span class="lp-eyebrow">' + icon('sparkles', '', 12) + ' ' + t.featEyebrow + '</span>' +
            '<h2 class="lp-h2">' + t.featTitle1 + '<br><span class="lp-title-gradient">' + t.featTitle2 + '</span></h2>' +
            '<p class="lp-lead">' + t.featLead + '</p>' +
          '</div>' +
          '<div class="grid-3 mb-6">' +
            '<div class="lp-feature-card">' +
              '<span class="stat-icon brand" style="width:48px;height:48px;border-radius:14px;">' + icon('sparkles', '', 22) + '</span>' +
              '<h3 style="font-size:19px;font-weight:800;">AI Learning Assistant</h3>' +
              '<p style="font-size:14px;color:#52525b;line-height:1.6;">Rekomendasi jalur belajar adaptif berdasarkan progres chapter, minat, dan hasil asesmen potensi SIAP.</p>' +
              '<a href="#/dashboard" style="font-size:13px;font-weight:700;color:#d10000;display:inline-flex;align-items:center;gap:6px;margin-top:auto;">Lihat Dashboard ' + icon('arrowRight', '', 14) + '</a>' +
            '</div>' +
            '<div class="lp-feature-card">' +
              '<span class="stat-icon green" style="width:48px;height:48px;border-radius:14px;">' + icon('target', '', 22) + '</span>' +
              '<h3 style="font-size:19px;font-weight:800;">Personalized Learning Path</h3>' +
              '<p style="font-size:14px;color:#52525b;line-height:1.6;">Kurikulum modular berbentuk bab, video, kuis, bootcamp online/offline dengan absensi QR dan pelacakan XP.</p>' +
              '<a href="#/kursus" style="font-size:13px;font-weight:700;color:#15803d;display:inline-flex;align-items:center;gap:6px;margin-top:auto;">Jelajahi Katalog ' + icon('arrowRight', '', 14) + '</a>' +
            '</div>' +
            '<div class="lp-feature-card">' +
              '<span class="stat-icon purple" style="width:48px;height:48px;border-radius:14px;">' + icon('award', '', 22) + '</span>' +
              '<h3 style="font-size:19px;font-weight:800;">Verified Skill Passport</h3>' +
              '<p style="font-size:14px;color:#52525b;line-height:1.6;">Portofolio publik yang bisa dibagikan, lengkap dengan sertifikat digital, pencapaian, dan riwayat asesmen.</p>' +
              '<a href="#/portofolio" style="font-size:13px;font-weight:700;color:#7c3aed;display:inline-flex;align-items:center;gap:6px;margin-top:auto;">Buka Portofolio ' + icon('arrowRight', '', 14) + '</a>' +
            '</div>' +
          '</div>' +
          '<div class="grid-4">' +
            pills.map(function (p) {
              return '<div class="lp-feature-pill"><span class="stat-icon brand" style="width:34px;height:34px;border-radius:10px;">' + icon(p.icon, '', 16) + '</span><span>' + esc(p.text) + '</span></div>';
            }).join('') +
          '</div>' +
        '</div>' +
      '</section>' +

      '<section class="lp-section soft">' +
        '<div class="lp-inner">' +
          '<div class="lp-siap-banner">' +
            '<div>' +
              '<span style="display:inline-flex;align-items:center;gap:6px;font-size:11px;font-weight:800;letter-spacing:0.14em;text-transform:uppercase;color:#ff9494;margin-bottom:12px;">' + icon('fingerprint', '', 14) + ' Folder Terpisah &amp; Terhubung</span>' +
              '<h2 style="font-size:clamp(24px,3vw,36px);font-weight:900;letter-spacing:-0.04em;line-height:1.12;margin-bottom:12px;">Platform SIAP 1Langkah &amp; B2B2C v2.1</h2>' +
              '<p style="font-size:14.5px;line-height:1.65;color:#a1a1aa;max-width:560px;margin-bottom:22px;">Cobain langsung tes <b>Psycho-Geometric</b> &amp; <b>Multiple Intelligence</b> yang bisa dikerjakan, simulator pemindai <b>Super Finger</b>, hingga konsol <b>Pusat Admin, Distributor, Sekolah &amp; Portal Peserta</b>.</p>' +
              '<div class="flex flex-wrap gap-3">' +
                '<a href="../siap/index.html" class="lp-btn-red" style="min-height:44px;padding:0 22px;">Buka Platform SIAP ' + icon('arrowRight', '', 15) + '</a>' +
                '<a href="../siap/index.html#/super-finger" class="lp-btn-outline" style="min-height:44px;padding:0 20px;">Simulasi Super Finger</a>' +
                '<a href="../siap/index.html#/v2/login" class="lp-btn-outline" style="min-height:44px;padding:0 20px;">Portal B2B2C v2.1</a>' +
              '</div>' +
            '</div>' +
            '<div style="display:grid;gap:10px;">' +
              '<div style="padding:14px 16px;border-radius:16px;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.1);display:flex;align-items:center;justify-content:space-between;">' +
                '<span style="font-size:13px;font-weight:700;">■ ▲ ▭ ● 〰 Psycho-Geometric</span><span class="badge badge-green">Playable</span>' +
              '</div>' +
              '<div style="padding:14px 16px;border-radius:16px;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.1);display:flex;align-items:center;justify-content:space-between;">' +
                '<span style="font-size:13px;font-weight:700;">Multiple Intelligence (8 Tipe)</span><span class="badge badge-green">Playable</span>' +
              '</div>' +
              '<div style="padding:14px 16px;border-radius:16px;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.1);display:flex;align-items:center;justify-content:space-between;">' +
                '<span style="font-size:13px;font-weight:700;">B2B2C Tree + Bulk CSV Engine</span><span class="badge badge-amber">Live State</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      '<section class="lp-section">' +
        '<div class="lp-inner">' +
          '<div class="flex flex-wrap items-center justify-between gap-3 mb-4">' +
            '<div><h2 class="section-title" style="font-size:24px;">Kursus Unggulan</h2><p class="muted" style="font-size:14px;margin-top:4px;">Klik untuk mencoba simulasi player, progres chapter, dan checkout promo.</p></div>' +
            '<a href="#/kursus" class="btn-secondary btn-sm">Lihat Semua ' + icon('arrowRight', '', 14) + '</a>' +
          '</div>' +
          '<div class="grid-3">' +
            approvedCourses.map(function (c) {
              var doneCount = c.chapters.filter(function (ch) { return ch.done; }).length;
              var pct = c.chapters.length ? Math.round((doneCount / c.chapters.length) * 100) : 0;
              return (
                '<a href="#/kursus/' + c.id + '" class="course-card">' +
                  '<div class="course-banner" style="background:linear-gradient(135deg,' + esc(c.color) + ',#18181b);">' +
                    '<div class="flex justify-between items-center">' +
                      '<span class="badge" style="background:rgba(255,255,255,0.2);color:#fff;">' + esc(c.category) + '</span>' +
                      '<span style="font-size:12px;font-weight:700;">★ ' + c.rating + '</span>' +
                    '</div>' +
                    '<div style="font-size:12px;opacity:0.9;">' + esc(c.mentorName) + ' · ' + esc(c.mentorCompany) + '</div>' +
                  '</div>' +
                  '<div class="course-body">' +
                    '<h3 style="font-size:15.5px;font-weight:800;line-height:1.35;">' + esc(c.title) + '</h3>' +
                    '<p style="font-size:12.5px;color:#71717a;line-height:1.5;">' + esc(c.shortDescription) + '</p>' +
                    '<div style="margin-top:auto;padding-top:10px;border-top:1px solid #f1f1f3;display:flex;align-items:center;justify-content:space-between;">' +
                      '<b style="font-size:14px;color:#d10000;">' + store.formatRupiah(c.price) + '</b>' +
                      (c.enrolled ? '<span class="badge badge-green">Terdaftar · ' + pct + '%</span>' : '<span class="badge badge-slate">' + esc(c.level) + '</span>') +
                    '</div>' +
                  '</div>' +
                '</a>'
              );
            }).join('') +
          '</div>' +
        '</div>' +
      '</section>' +

      '<section class="lp-section soft">' +
        '<div class="lp-inner">' +
          '<div class="lp-section-head" style="margin-bottom:28px;">' +
            '<span class="lp-eyebrow">' + icon('layers', '', 12) + ' Multi-Role Demo</span>' +
            '<h2 class="lp-h2" style="font-size:clamp(22px,2.8vw,32px);">Jelajahi Semua Peran dalam 1 Klik</h2>' +
            '<p class="lp-lead" style="font-size:14px;">Perubahan yang Anda lakukan di satu peran (mis. Mentor submit kursus atau Marketing buat promo) langsung terasa di peran lain.</p>' +
          '</div>' +
          '<div class="grid-3">' +
            [
              { href: '#/dashboard', title: 'Student', badge: 'Belajar & XP', desc: 'Dashboard, kursus player, bootcamp QR, forum, portofolio & checkout.', cls: 'brand' },
              { href: '#/mentor', title: 'Mentor', badge: 'Submit Kursus', desc: 'Ajukan kursus baru (masuk antrean Admin) & kelola booking 1-on-1.', cls: 'blue' },
              { href: '#/admin', title: 'Admin', badge: 'Moderasi', desc: 'Setujui kursus mentor agar langsung tampil di katalog & akun simulasi QR.', cls: 'purple' },
              { href: '#/keuangan', title: 'Keuangan', badge: 'Verifikasi', desc: 'Approve/reject bukti pembayaran & pantau omzet real-time.', cls: 'green' },
              { href: '#/marketing', title: 'Marketing', badge: 'Promo Engine', desc: 'Buat kode promo baru yang langsung bisa dipakai di checkout siswa.', cls: 'amber' },
              { href: '#/superadmin', title: 'Superadmin', badge: 'Audit Log', desc: 'Ubah peran pengguna & pantau jejak aktivitas live lintas peran.', cls: 'navy' }
            ].map(function (role) {
              return (
                '<a href="' + role.href + '" class="lp-role-card">' +
                  '<div class="flex items-center justify-between">' +
                    '<b style="font-size:16px;">' + role.title + '</b>' +
                    '<span class="badge badge-slate">' + role.badge + '</span>' +
                  '</div>' +
                  '<p style="font-size:13px;color:#52525b;line-height:1.5;">' + role.desc + '</p>' +
                  '<span style="font-size:12px;font-weight:700;color:#d10000;margin-top:auto;">Masuk sebagai ' + role.title + ' →</span>' +
                '</a>'
              );
            }).join('') +
          '</div>' +
        '</div>' +
      '</section>' +

      '<footer style="background:#0a0a0b;color:#a1a1aa;padding:34px clamp(18px,4vw,48px) 98px;border-top:1px solid rgba(255,255,255,0.08);">' +
        '<div style="max-width:1320px;margin:0 auto;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px;">' +
          '<div>' + window.PreviewApp.brandLogo(true) + '<p style="font-size:12px;margin-top:8px;">Interactive HTML/CSS/JS Preview · Zero Database · LocalStorage Powered</p></div>' +
          '<div class="flex flex-wrap gap-3" style="font-size:13px;">' +
            '<a href="#/dashboard" style="color:#e4e4e7;">LMS Demo</a>' +
            '<a href="../siap/index.html" style="color:#ff9494;font-weight:700;">Platform SIAP →</a>' +
            '<a href="../PLAN.md" style="color:#a1a1aa;">Phase Plan</a>' +
          '</div>' +
        '</div>' +
      '</footer>';

    document.getElementById('lp-lang-toggle').addEventListener('click', function () {
      store.updateState(function (s) { s.ui.lang = s.ui.lang === 'en' ? 'id' : 'en'; });
      window.PreviewApp.LMS.renderLanding(root);
      if (window.PreviewApp.LMS.syncDock) window.PreviewApp.LMS.syncDock();
    });

    document.getElementById('lp-open-roles').addEventListener('click', openRolePickerModal);
  };
})();
