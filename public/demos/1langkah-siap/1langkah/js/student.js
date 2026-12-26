(function () {
  window.PreviewApp = window.PreviewApp || {};
  window.PreviewApp.LMS = window.PreviewApp.LMS || {};

  function wrapShell(activeKey, title, bodyHtml) {
    var icon = window.PreviewApp.icon;
    var esc = window.PreviewApp.store.escapeHtml;
    var st = window.PreviewApp.store.getState();

    var studentLinks = [
      { key: 'dashboard', href: '#/dashboard', icon: 'home', label: 'Dashboard' },
      { key: 'kursus', href: '#/kursus', icon: 'book', label: 'Katalog Kursus' },
      { key: 'bootcamps', href: '#/bootcamps', icon: 'video', label: 'Bootcamp & QR' },
      { key: 'mentors', href: '#/mentors', icon: 'users', label: 'Mentor 1-on-1' },
      { key: 'events', href: '#/events', icon: 'calendar', label: 'Event' },
      { key: 'komunitas', href: '#/komunitas', icon: 'message', label: 'Komunitas' },
      { key: 'portofolio', href: '#/portofolio', icon: 'award', label: 'Portofolio & XP' }
    ];

    var roleLinks = [
      { key: 'mentor', href: '#/mentor', icon: 'user', label: 'Mentor' },
      { key: 'admin', href: '#/admin', icon: 'shield', label: 'Admin' },
      { key: 'keuangan', href: '#/keuangan', icon: 'wallet', label: 'Keuangan' },
      { key: 'marketing', href: '#/marketing', icon: 'tag', label: 'Marketing' },
      { key: 'superadmin', href: '#/superadmin', icon: 'layers', label: 'Superadmin' }
    ];

    return (
      '<div class="lms-shell" id="lms-shell">' +
        '<div class="lms-backdrop" data-close-drawer></div>' +
        '<aside class="lms-sidebar">' +
          '<div class="lms-sidebar-brand">' +
            '<a href="#/" aria-label="Kembali ke Landing">' + window.PreviewApp.brandLogo(true) + '</a>' +
            '<button type="button" class="icon-btn lms-mobile-menu-btn" data-close-drawer style="color:#a1a1aa;">' + icon('x', '', 18) + '</button>' +
          '</div>' +
          '<nav class="lms-nav" aria-label="Sidebar 1Langkah">' +
            '<div class="lms-nav-group">Siswa</div>' +
            studentLinks.map(function (l) {
              return '<a href="' + l.href + '" class="lms-nav-link' + (activeKey === l.key ? ' active' : '') + '">' + icon(l.icon, '', 16) + '<span>' + l.label + '</span></a>';
            }).join('') +
            '<div class="lms-nav-group">Asesmen</div>' +
            '<a href="../siap/index.html" class="lms-nav-link siap-link">' + icon('fingerprint', '', 16) + '<span>Platform SIAP →</span></a>' +
            '<div class="lms-nav-group">Operasional</div>' +
            roleLinks.map(function (l) {
              return '<a href="' + l.href + '" class="lms-nav-link' + (activeKey === l.key ? ' active' : '') + '">' + icon(l.icon, '', 16) + '<span>' + l.label + '</span></a>';
            }).join('') +
            '<div class="lms-nav-group">Publik</div>' +
            '<a href="#/" class="lms-nav-link">' + icon('globe', '', 16) + '<span>Landing Page</span></a>' +
          '</nav>' +
        '</aside>' +
        '<div class="lms-main">' +
          '<header class="lms-topbar">' +
            '<div class="flex items-center gap-3">' +
              '<button type="button" class="icon-btn lms-mobile-menu-btn" id="lms-open-drawer" aria-label="Buka menu">' + icon('menu', '', 20) + '</button>' +
              '<h1 style="font-size:17px;font-weight:800;letter-spacing:-0.02em;">' + esc(title) + '</h1>' +
            '</div>' +
            '<div class="flex items-center gap-2">' +
              '<a href="../siap/index.html" class="btn-secondary btn-sm">' + icon('fingerprint', '', 14) + '<span>SIAP</span></a>' +
              '<span class="badge badge-red">' + st.currentStudent.xp + ' XP · Lv.' + st.currentStudent.level + '</span>' +
            '</div>' +
          '</header>' +
          '<main class="lms-content">' + bodyHtml + '<div class="dock-spacer"></div></main>' +
        '</div>' +
      '</div>'
    );
  }

  function bindShell() {
    var shell = document.getElementById('lms-shell');
    var openBtn = document.getElementById('lms-open-drawer');
    if (openBtn && shell) {
      openBtn.addEventListener('click', function () { shell.classList.add('sidebar-open'); });
    }
    document.querySelectorAll('[data-close-drawer]').forEach(function (el) {
      el.addEventListener('click', function () { if (shell) shell.classList.remove('sidebar-open'); });
    });
  }

  window.PreviewApp.LMS.wrapShell = wrapShell;
  window.PreviewApp.LMS.bindShell = bindShell;

  window.PreviewApp.LMS.renderDashboard = function (root) {
    var s = window.PreviewApp.store.getState();
    var icon = window.PreviewApp.icon;
    var esc = window.PreviewApp.store.escapeHtml;
    var enrolled = s.courses.filter(function (c) { return c.enrolled; });
    var completed = enrolled.filter(function (c) {
      return c.chapters.length && c.chapters.every(function (ch) { return ch.done; });
    }).length;
    var bcEnrolled = s.bootcamps.filter(function (b) { return b.enrolled; }).length;
    var bcAttended = s.bootcamps.filter(function (b) { return b.attended; }).length;

    var html =
      window.PreviewApp.store.callout('Student LMS', 'Dashboard siswa menampilkan hero banner, KPI aktif, progres chapter langsung, serta pintasan ke Platform SIAP.') +
      '<div class="student-hero" style="background-image:url(\'../shared/assets/dashboard-hero.png\');">' +
        '<div style="max-width:560px;">' +
          '<span style="font-size:12px;font-weight:600;color:#fecaca;">Selamat datang kembali</span>' +
          '<h2 style="font-size:clamp(24px,3.2vw,34px);font-weight:900;margin:4px 0 8px;">' + esc(s.currentStudent.name) + '</h2>' +
          '<p style="font-size:13.5px;line-height:1.6;color:rgba(255,255,255,0.85);margin-bottom:18px;">' + esc(s.currentStudent.bio) + '</p>' +
          '<div class="flex flex-wrap gap-2">' +
            '<a href="#/kursus/1" class="btn-secondary" style="background:#fff;color:#cc0000;border:none;">Lanjut Belajar ' + icon('arrowRight', '', 15) + '</a>' +
            '<a href="#/kursus" class="btn-secondary" style="background:rgba(255,255,255,0.12);color:#fff;border-color:rgba(255,255,255,0.28);">Jelajahi Kursus</a>' +
          '</div>' +
        '</div>' +
        '<div style="width:92px;height:92px;border-radius:999px;background:#991b1b;border:4px solid rgba(255,255,255,0.22);display:grid;place-items:center;font-size:28px;font-weight:900;flex-shrink:0;">RS</div>' +
      '</div>' +

      '<div class="grid-4 mb-6">' +
        '<div class="card card-pad flex items-center gap-3"><span class="stat-icon brand">' + icon('award', '', 19) + '</span><div><b style="font-size:24px;display:block;">' + enrolled.length + '</b><span class="muted" style="font-size:12px;">Kursus Aktif</span></div></div>' +
        '<div class="card card-pad flex items-center gap-3"><span class="stat-icon blue">' + icon('target', '', 19) + '</span><div><b style="font-size:24px;display:block;">' + bcEnrolled + '</b><span class="muted" style="font-size:12px;">Bootcamp Aktif</span></div></div>' +
        '<div class="card card-pad flex items-center gap-3"><span class="stat-icon green">' + icon('checkCircle', '', 19) + '</span><div><b style="font-size:24px;display:block;">' + completed + '</b><span class="muted" style="font-size:12px;">Kursus Selesai</span></div></div>' +
        '<div class="card card-pad flex items-center gap-3"><span class="stat-icon purple">' + icon('qr', '', 19) + '</span><div><b style="font-size:24px;display:block;">' + bcAttended + '</b><span class="muted" style="font-size:12px;">Absensi QR</span></div></div>' +
      '</div>' +

      '<div class="grid-2">' +
        '<section class="card card-pad">' +
          '<div class="flex items-center justify-between mb-4"><h3 class="section-title" style="font-size:16px;">Kursus Saya</h3><a href="#/kursus" style="font-size:12px;font-weight:700;color:#d10000;">Semua →</a></div>' +
          '<div class="flex-col gap-3">' +
            enrolled.map(function (c) {
              var done = c.chapters.filter(function (ch) { return ch.done; }).length;
              var pct = c.chapters.length ? Math.round((done / c.chapters.length) * 100) : 0;
              return (
                '<a href="#/kursus/' + c.id + '" style="padding:14px;border:1px solid #f1f1f3;border-radius:14px;display:block;transition:border-color 0.15s;">' +
                  '<div class="flex justify-between items-center gap-2 mb-2"><b style="font-size:13.5px;">' + esc(c.title) + '</b><span class="badge badge-slate">' + pct + '%</span></div>' +
                  '<div class="progress-track"><div class="progress-fill" style="width:' + pct + '%"></div></div>' +
                  '<p class="muted mt-2" style="font-size:11.5px;">' + done + '/' + c.chapters.length + ' chapter selesai · Mentor: ' + esc(c.mentorName) + '</p>' +
                '</a>'
              );
            }).join('') +
          '</div>' +
        '</section>' +

        '<div class="flex-col gap-4">' +
          '<section class="card card-pad" style="background:linear-gradient(135deg,#18181b,#3b0764);color:#fff;border:none;">' +
            '<div class="flex justify-between items-center mb-3">' +
              '<div><span style="font-size:11px;opacity:0.75;">Level Saat Ini</span><div style="font-size:30px;font-weight:900;">Level ' + s.currentStudent.level + '</div></div>' +
              '<span class="stat-icon" style="background:rgba(255,255,255,0.16);color:#facc15;width:48px;height:48px;">' + icon('trophy', '', 24) + '</span>' +
            '</div>' +
            '<div class="flex justify-between" style="font-size:12px;opacity:0.85;margin-bottom:6px;"><span>' + s.currentStudent.xp + ' XP</span><span>Target Level ' + (s.currentStudent.level + 1) + ': ' + ((s.currentStudent.level + 1) * 250) + ' XP</span></div>' +
            '<div class="progress-track" style="background:rgba(255,255,255,0.18);"><div class="progress-fill" style="width:' + Math.min(100, Math.round((s.currentStudent.xp % 250) / 2.5)) + '%;background:#facc15;"></div></div>' +
          '</section>' +

          '<section class="card card-pad" style="border-color:#f1bcbc;background:#fff8f8;">' +
            '<div class="flex items-center gap-3 mb-2"><span class="stat-icon brand">' + icon('fingerprint', '', 20) + '</span><div><b style="font-size:14.5px;">Asesmen Potensi SIAP</b><p class="muted" style="font-size:12px;">Kenali gaya belajar &amp; kecerdasanmu</p></div></div>' +
            '<div class="flex flex-wrap gap-2 mt-3">' +
              '<a href="../siap/index.html" class="btn-primary btn-sm">Buka SIAP Hub →</a>' +
              '<a href="../siap/index.html#/super-finger" class="btn-secondary btn-sm">Coba Super Finger</a>' +
            '</div>' +
          '</section>' +
        '</div>' +
      '</div>';

    root.innerHTML = wrapShell('dashboard', 'Dashboard Siswa', html);
    bindShell();
  };

  window.PreviewApp.LMS.renderCatalog = function (root) {
    var s = window.PreviewApp.store.getState();
    var esc = window.PreviewApp.store.escapeHtml;
    var store = window.PreviewApp.store;
    var activeCat = window.__lmsCatFilter || 'Semua';
    var searchQ = (window.__lmsSearch || '').toLowerCase();

    var approved = s.courses.filter(function (c) { return c.status === 'approved'; });
    var cats = ['Semua'];
    approved.forEach(function (c) { if (cats.indexOf(c.category) === -1) cats.push(c.category); });

    var filtered = approved.filter(function (c) {
      var okCat = activeCat === 'Semua' || c.category === activeCat;
      var okQ = !searchQ || c.title.toLowerCase().indexOf(searchQ) !== -1 || c.mentorName.toLowerCase().indexOf(searchQ) !== -1;
      return okCat && okQ;
    });

    var html =
      store.callout('Katalog & Moderasi Live', 'Hanya kursus berstatus approved yang tampil di sini. Coba ajukan kursus di peran Mentor lalu setujui di peran Admin!') +
      '<div class="card card-pad mb-4 flex flex-wrap items-center justify-between gap-3">' +
        '<div class="flex flex-wrap gap-2">' +
          cats.map(function (cat) {
            return '<button type="button" data-cat="' + esc(cat) + '" class="' + (cat === activeCat ? 'btn-primary btn-sm' : 'btn-secondary btn-sm') + '">' + esc(cat) + '</button>';
          }).join('') +
        '</div>' +
        '<input type="search" id="catalog-search" class="input" style="max-width:260px;" placeholder="Cari kursus atau mentor…" value="' + esc(window.__lmsSearch || '') + '">' +
      '</div>' +
      '<div class="grid-3">' +
        filtered.map(function (c) {
          var done = c.chapters.filter(function (ch) { return ch.done; }).length;
          var pct = c.chapters.length ? Math.round((done / c.chapters.length) * 100) : 0;
          return (
            '<article class="course-card">' +
              '<div class="course-banner" style="background:linear-gradient(135deg,' + esc(c.color) + ',#18181b);">' +
                '<div class="flex justify-between items-center"><span class="badge" style="background:rgba(255,255,255,0.22);color:#fff;">' + esc(c.category) + '</span><span style="font-size:12px;font-weight:700;">★ ' + c.rating + '</span></div>' +
                '<div style="font-size:12px;opacity:0.9;">' + esc(c.mentorName) + ' · ' + esc(c.mentorCompany) + '</div>' +
              '</div>' +
              '<div class="course-body">' +
                '<h3 style="font-size:15.5px;font-weight:800;line-height:1.35;">' + esc(c.title) + '</h3>' +
                '<p class="muted" style="font-size:12.5px;line-height:1.5;">' + esc(c.shortDescription) + '</p>' +
                '<div class="flex justify-between items-center" style="font-size:12px;margin-top:4px;"><span class="badge badge-slate">' + esc(c.level) + '</span><span class="muted">' + store.formatNumber(c.studentsCount) + ' siswa</span></div>' +
                '<div style="margin-top:auto;padding-top:12px;border-top:1px solid #f1f1f3;display:flex;align-items:center;justify-content:space-between;gap:8px;">' +
                  '<b style="font-size:14.5px;color:#d10000;">' + store.formatRupiah(c.price) + '</b>' +
                  '<a href="#/kursus/' + c.id + '" class="btn-primary btn-sm">' + (c.enrolled ? 'Lanjut (' + pct + '%)' : 'Lihat Detail') + '</a>' +
                '</div>' +
              '</div>' +
            '</article>'
          );
        }).join('') +
      '</div>';

    root.innerHTML = wrapShell('kursus', 'Katalog Kursus', html);
    bindShell();

    root.querySelectorAll('[data-cat]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        window.__lmsCatFilter = btn.getAttribute('data-cat');
        window.PreviewApp.LMS.renderCatalog(root);
      });
    });
    var search = document.getElementById('catalog-search');
    if (search) {
      search.addEventListener('input', function () {
        window.__lmsSearch = search.value;
        window.PreviewApp.LMS.renderCatalog(root);
        var next = document.getElementById('catalog-search');
        if (next) { next.focus(); next.setSelectionRange(next.value.length, next.value.length); }
      });
    }
  };

  window.PreviewApp.LMS.renderCourseDetail = function (root, id) {
    var store = window.PreviewApp.store;
    var esc = store.escapeHtml;
    var icon = window.PreviewApp.icon;
    var s = store.getState();
    var course = s.courses.find(function (c) { return String(c.id) === String(id); }) || s.courses[0];
    var done = course.chapters.filter(function (ch) { return ch.done; }).length;
    var pct = course.chapters.length ? Math.round((done / course.chapters.length) * 100) : 0;

    var html =
      '<div class="mb-4"><a href="#/kursus" class="btn-secondary btn-sm">' + icon('arrowLeft', '', 14) + ' Kembali ke Katalog</a></div>' +
      store.callout('Course Player & Progress API', 'Centang chapter di sebelah kanan untuk melihat progres bar & XP siswa bertambah secara instan.') +
      '<div style="display:grid;grid-template-columns:1.35fr 0.65fr;gap:20px;" class="course-detail-grid">' +
        '<div class="flex-col gap-4">' +
          '<div class="video-stage">' +
            '<button type="button" class="video-play-btn" id="sim-play-btn" aria-label="Putar simulasi video">' + icon('play', '', 26) + '</button>' +
            '<h2 style="font-size:20px;font-weight:800;max-width:460px;">' + esc(course.title) + '</h2>' +
            '<p style="font-size:13px;color:#d4d4d8;">Mentor: ' + esc(course.mentorName) + ' (' + esc(course.mentorCompany) + ') · Preview Player</p>' +
          '</div>' +
          '<div class="card card-pad">' +
            '<div class="flex flex-wrap items-center justify-between gap-2 mb-3">' +
              '<span class="badge badge-red">' + esc(course.category) + '</span>' +
              '<span class="badge badge-slate">' + esc(course.level) + ' · ★ ' + course.rating + '</span>' +
            '</div>' +
            '<h3 class="section-title mb-2">Tentang Kursus</h3>' +
            '<p class="muted" style="font-size:13.5px;line-height:1.7;">' + esc(course.description) + '</p>' +
            (course.enrolled
              ? '<div class="mt-4 pt-3" style="border-top:1px solid #f1f1f3;"><span class="badge badge-green">Sudah Terdaftar · Progres ' + pct + '%</span></div>'
              : '<div class="mt-4 pt-3 flex flex-wrap items-center justify-between gap-3" style="border-top:1px solid #f1f1f3;"><b style="font-size:22px;color:#d10000;">' + store.formatRupiah(course.price) + '</b><a href="#/checkout/' + course.id + '" class="btn-primary">Beli &amp; Daftar Sekarang →</a></div>') +
          '</div>' +
        '</div>' +

        '<aside class="card card-pad">' +
          '<div class="flex justify-between items-center mb-2"><h3 style="font-size:15px;font-weight:800;">Kurikulum Chapter</h3><b style="font-size:13px;color:#d10000;">' + pct + '%</b></div>' +
          '<div class="progress-track mb-4"><div class="progress-fill" style="width:' + pct + '%"></div></div>' +
          '<div class="flex-col gap-2">' +
            course.chapters.map(function (ch, idx) {
              return (
                '<button type="button" class="chapter-row' + (ch.done ? ' done' : '') + '" data-toggle-chapter="' + esc(ch.id) + '" style="width:100%;text-align:left;">' +
                  '<span class="stat-icon ' + (ch.done ? 'green' : 'navy') + '" style="width:28px;height:28px;border-radius:8px;">' + (ch.done ? icon('check', '', 14) : (idx + 1)) + '</span>' +
                  '<div style="flex:1;min-width:0;"><b style="font-size:12.5px;display:block;">' + esc(ch.title) + '</b><span class="muted" style="font-size:11px;">' + esc(ch.duration) + '</span></div>' +
                '</button>'
              );
            }).join('') +
          '</div>' +
        '</aside>' +
      '</div>' +
      '<style>@media (max-width:900px){.course-detail-grid{grid-template-columns:1fr!important;}}</style>';

    root.innerHTML = wrapShell('kursus', 'Detail Kursus', html);
    bindShell();

    var playBtn = document.getElementById('sim-play-btn');
    if (playBtn) {
      playBtn.addEventListener('click', function () {
        store.toast('Simulasi video diputar: ' + course.title, 'info');
      });
    }

    root.querySelectorAll('[data-toggle-chapter]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var chId = btn.getAttribute('data-toggle-chapter');
        if (!course.enrolled) {
          store.toast('Silakan daftar kursus terlebih dahulu melalui Checkout.', 'error');
          return;
        }
        store.updateState(function (st) {
          var targetCourse = st.courses.find(function (c) { return c.id === course.id; });
          var ch = targetCourse.chapters.find(function (x) { return x.id === chId; });
          if (ch) {
            ch.done = !ch.done;
            st.currentStudent.xp += ch.done ? 50 : -50;
            st.currentStudent.level = Math.max(1, Math.floor(st.currentStudent.xp / 250) + 1);
          }
        });
        store.toast('Progres chapter & XP diperbarui!', 'success');
        window.PreviewApp.LMS.renderCourseDetail(root, id);
      });
    });
  };

  window.PreviewApp.LMS.renderBootcamps = function (root) {
    var store = window.PreviewApp.store;
    var esc = store.escapeHtml;
    var icon = window.PreviewApp.icon;
    var s = store.getState();
    var tab = window.__bcTab || 'online';
    var items = s.bootcamps.filter(function (b) { return b.type === tab; });

    var html =
      store.callout('Bootcamp & Absensi QR', 'Simulasikan scan QR absensi untuk bootcamp online maupun offline — otomatis tercatat dan menambah +80 XP.') +
      '<div class="flex gap-2 mb-4">' +
        '<button type="button" data-bc-tab="online" class="' + (tab === 'online' ? 'btn-primary btn-sm' : 'btn-secondary btn-sm') + '">Bootcamp Online</button>' +
        '<button type="button" data-bc-tab="offline" class="' + (tab === 'offline' ? 'btn-primary btn-sm' : 'btn-secondary btn-sm') + '">Bootcamp Offline</button>' +
      '</div>' +
      '<div class="grid-2">' +
        items.map(function (b) {
          return (
            '<div class="card card-pad flex-col gap-3">' +
              '<div class="flex justify-between items-center"><span class="badge ' + (b.type === 'online' ? 'badge-blue' : 'badge-purple') + '">' + (b.type === 'online' ? 'Online Live' : 'Offline Camp') + '</span><span class="badge ' + (b.attended ? 'badge-green' : b.enrolled ? 'badge-amber' : 'badge-slate') + '">' + (b.attended ? 'Hadir ✓' : b.enrolled ? 'Terdaftar' : b.seats) + '</span></div>' +
              '<h3 style="font-size:17px;font-weight:800;">' + esc(b.title) + '</h3>' +
              '<p class="muted" style="font-size:13px;">Mentor: <b>' + esc(b.mentor) + '</b> · ' + esc(b.schedule) + (b.location ? ' · ' + esc(b.location) : '') + '</p>' +
              '<div style="padding:12px;border-radius:12px;background:#fafafa;border:1px solid #f1f1f3;font-size:12.5px;"><b>Sesi Berikutnya:</b> ' + esc(b.nextSession) + '<br><span class="mono muted">Kode QR: ' + esc(b.qrCode) + '</span></div>' +
              '<div class="flex flex-wrap gap-2 mt-2">' +
                (b.enrolled
                  ? '<button type="button" class="btn-primary btn-sm" data-scan-qr="' + esc(b.id) + '" ' + (b.attended ? 'disabled style="opacity:0.6;"' : '') + '>' + icon('qr', '', 14) + ' ' + (b.attended ? 'Sudah Absen' : 'Simulasi Scan QR') + '</button>'
                  : '<button type="button" class="btn-secondary btn-sm" data-enroll-bc="' + esc(b.id) + '">Daftar Bootcamp (' + store.formatRupiah(b.price) + ')</button>') +
              '</div>' +
            '</div>'
          );
        }).join('') +
      '</div>';

    root.innerHTML = wrapShell('bootcamps', 'Bootcamp & Absensi QR', html);
    bindShell();

    root.querySelectorAll('[data-bc-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        window.__bcTab = btn.getAttribute('data-bc-tab');
        window.PreviewApp.LMS.renderBootcamps(root);
      });
    });

    root.querySelectorAll('[data-scan-qr]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var bid = btn.getAttribute('data-scan-qr');
        store.updateState(function (st) {
          var b = st.bootcamps.find(function (x) { return x.id === bid; });
          if (b && !b.attended) {
            b.attended = true;
            st.currentStudent.xp += 80;
          }
        });
        store.addAudit('Student (Rina)', 'Scan QR absensi', bid);
        store.toast('QR terverifikasi! Kehadiran tercatat (+80 XP).', 'success');
        window.PreviewApp.LMS.renderBootcamps(root);
      });
    });

    root.querySelectorAll('[data-enroll-bc]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var bid = btn.getAttribute('data-enroll-bc');
        store.updateState(function (st) {
          var b = st.bootcamps.find(function (x) { return x.id === bid; });
          if (b) b.enrolled = true;
        });
        store.toast('Berhasil mendaftar bootcamp (mode demo)!', 'success');
        window.PreviewApp.LMS.renderBootcamps(root);
      });
    });
  };

  window.PreviewApp.LMS.renderMentors = function (root) {
    var store = window.PreviewApp.store;
    var esc = store.escapeHtml;
    var s = store.getState();

    var html =
      store.callout('Mentor Marketplace', 'Booking sesi 1-on-1 dari halaman ini otomatis muncul di antrean persetujuan pada Dashboard Mentor.') +
      '<div class="grid-2">' +
        s.mentors.map(function (m) {
          return (
            '<div class="card card-pad flex-col gap-3">' +
              '<div class="flex items-center gap-3">' +
                '<span class="stat-icon brand" style="width:52px;height:52px;font-size:17px;">' + esc(m.name.split(' ').map(function (x) { return x[0]; }).join('')) + '</span>' +
                '<div><h3 style="font-size:16px;font-weight:800;">' + esc(m.name) + '</h3><p class="muted" style="font-size:12.5px;">' + esc(m.role) + ' · <b>' + esc(m.company) + '</b></p></div>' +
              '</div>' +
              '<p style="font-size:13px;color:#52525b;">Keahlian: ' + esc(m.expertise) + '</p>' +
              '<div class="flex justify-between items-center" style="font-size:12px;"><span>★ ' + m.rating + ' · ' + m.sessions + ' sesi</span><b style="color:#d10000;">' + store.formatRupiah(m.rate) + '/sesi</b></div>' +
              '<button type="button" class="btn-primary btn-sm" data-book-mentor="' + m.id + '">Book Sesi 1-on-1</button>' +
            '</div>'
          );
        }).join('') +
      '</div>';

    root.innerHTML = wrapShell('mentors', 'Mentor Marketplace', html);
    bindShell();

    root.querySelectorAll('[data-book-mentor]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var mid = Number(btn.getAttribute('data-book-mentor'));
        var m = s.mentors.find(function (x) { return x.id === mid; });
        var dlg = store.openModal(
          'Booking Sesi — ' + m.name,
          '<form id="book-form" class="flex-col gap-3">' +
            '<div><label class="label">Topik Diskusi</label><input name="topic" class="input" required placeholder="Contoh: Review CV & Roadmap Karier"></div>' +
            '<div><label class="label">Jadwal Pilihan</label><input name="date" class="input" required value="03 Jan 2027 · 19:30"></div>' +
            '<button type="submit" class="btn-primary mt-2">Kirim Permintaan Sesi</button>' +
          '</form>'
        );
        dlg.querySelector('#book-form').addEventListener('submit', function (e) {
          e.preventDefault();
          var topic = e.target.topic.value.trim();
          var date = e.target.date.value.trim();
          store.updateState(function (st) {
            st.mentorBookings.unshift({
              id: 'BK-' + Math.floor(200 + Math.random() * 799),
              student: st.currentStudent.name,
              mentorId: m.id,
              mentorName: m.name,
              topic: topic,
              date: date,
              status: 'pending'
            });
          });
          store.addAudit('Student (Rina)', 'Booking mentor', m.name + ' — ' + topic);
          dlg.close();
          store.toast('Permintaan dikirim! Cek antrean di Dashboard Mentor.', 'success');
        });
      });
    });
  };

  window.PreviewApp.LMS.renderEvents = function (root) {
    var store = window.PreviewApp.store;
    var esc = store.escapeHtml;
    var s = store.getState();

    var html =
      '<div class="grid-3">' +
        s.events.map(function (ev) {
          return (
            '<div class="card card-pad flex-col gap-3">' +
              '<span class="badge badge-amber">' + esc(ev.mode) + '</span>' +
              '<h3 style="font-size:16px;font-weight:800;line-height:1.35;">' + esc(ev.title) + '</h3>' +
              '<p class="muted" style="font-size:12.5px;">' + esc(ev.date) + ' · Kuota ' + esc(ev.quota) + '</p>' +
              '<button type="button" data-reg-ev="' + esc(ev.id) + '" class="' + (ev.registered ? 'btn-success-soft' : 'btn-primary btn-sm') + '">' + (ev.registered ? 'Terdaftar ✓' : 'Daftar Event') + '</button>' +
            '</div>'
          );
        }).join('') +
      '</div>';

    root.innerHTML = wrapShell('events', 'Event & Webinar', html);
    bindShell();
    root.querySelectorAll('[data-reg-ev]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-reg-ev');
        store.updateState(function (st) {
          var ev = st.events.find(function (x) { return x.id === id; });
          if (ev) ev.registered = !ev.registered;
        });
        store.toast('Status pendaftaran event diperbarui.', 'success');
        window.PreviewApp.LMS.renderEvents(root);
      });
    });
  };

  window.PreviewApp.LMS.renderForum = function (root) {
    var store = window.PreviewApp.store;
    var esc = store.escapeHtml;
    var icon = window.PreviewApp.icon;
    var s = store.getState();

    var html =
      store.callout('Komunitas & Forum', 'Mendukung posting thread baru, upvote real-time, dan balasan komentar langsung di browser.') +
      '<div class="card card-pad mb-4">' +
        '<h3 style="font-size:14.5px;font-weight:800;margin-bottom:10px;">Buat Diskusi Baru</h3>' +
        '<form id="new-post-form" class="flex-col gap-2">' +
          '<input name="title" class="input" required placeholder="Judul diskusi…">' +
          '<textarea name="body" class="textarea" required placeholder="Tulis pertanyaan atau insight…"></textarea>' +
          '<div class="flex justify-between items-center"><select name="tag" class="select" style="max-width:160px;"><option>Karier</option><option>SIAP</option><option>Teknis</option><option>Bootcamp</option></select><button type="submit" class="btn-primary btn-sm">Posting Thread</button></div>' +
        '</form>' +
      '</div>' +
      '<div class="flex-col gap-4">' +
        s.forumPosts.map(function (p) {
          return (
            '<article class="card card-pad">' +
              '<div class="flex items-center justify-between gap-2 mb-2"><span class="badge badge-slate">' + esc(p.tag) + '</span><span class="muted" style="font-size:11.5px;">' + esc(p.time) + '</span></div>' +
              '<h3 style="font-size:16px;font-weight:800;margin-bottom:6px;">' + esc(p.title) + '</h3>' +
              '<p class="muted" style="font-size:13px;line-height:1.6;">' + esc(p.body) + '</p>' +
              '<div class="flex items-center gap-3 mt-3">' +
                '<button type="button" data-vote="' + esc(p.id) + '" class="' + (p.voted ? 'btn-primary btn-sm' : 'btn-secondary btn-sm') + '">' + icon('thumbUp', '', 13) + ' ' + p.votes + '</button>' +
                '<span class="muted" style="font-size:12px;">Oleh <b>' + esc(p.author) + '</b> (' + esc(p.role) + ') · ' + p.replies.length + ' balasan</span>' +
              '</div>' +
              (p.replies.length ? '<div class="mt-3 flex-col gap-2" style="padding-left:14px;border-left:2px solid #f1f1f3;">' + p.replies.map(function (r) {
                return '<div style="font-size:12.5px;"><b>' + esc(r.author) + '</b> <span class="badge badge-slate" style="font-size:9.5px;">' + esc(r.role) + '</span><p class="muted" style="margin-top:2px;">' + esc(r.text) + '</p></div>';
              }).join('') + '</div>' : '') +
              '<form data-reply-form="' + esc(p.id) + '" class="flex gap-2 mt-3">' +
                '<input name="reply" class="input" style="height:36px;" placeholder="Tulis balasan…">' +
                '<button type="submit" class="btn-secondary btn-sm">Balas</button>' +
              '</form>' +
            '</article>'
          );
        }).join('') +
      '</div>';

    root.innerHTML = wrapShell('komunitas', 'Forum Komunitas', html);
    bindShell();

    document.getElementById('new-post-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var title = e.target.title.value.trim();
      var body = e.target.body.value.trim();
      var tag = e.target.tag.value;
      store.updateState(function (st) {
        st.forumPosts.unshift({ id: 'p-' + Date.now(), author: st.currentStudent.name, role: 'Student', tag: tag, title: title, body: body, votes: 1, voted: true, time: 'Baru saja', replies: [] });
      });
      store.toast('Diskusi berhasil diposting!', 'success');
      window.PreviewApp.LMS.renderForum(root);
    });

    root.querySelectorAll('[data-vote]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var pid = btn.getAttribute('data-vote');
        store.updateState(function (st) {
          var p = st.forumPosts.find(function (x) { return x.id === pid; });
          if (p) { p.voted = !p.voted; p.votes += p.voted ? 1 : -1; }
        });
        window.PreviewApp.LMS.renderForum(root);
      });
    });

    root.querySelectorAll('[data-reply-form]').forEach(function (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var pid = form.getAttribute('data-reply-form');
        var text = form.reply.value.trim();
        if (!text) return;
        store.updateState(function (st) {
          var p = st.forumPosts.find(function (x) { return x.id === pid; });
          if (p) p.replies.push({ author: st.currentStudent.name, role: 'Student', text: text });
        });
        window.PreviewApp.LMS.renderForum(root);
      });
    });
  };

  window.PreviewApp.LMS.renderPortfolio = function (root) {
    var store = window.PreviewApp.store;
    var esc = store.escapeHtml;
    var icon = window.PreviewApp.icon;
    var s = store.getState();

    var html =
      '<div class="card card-pad mb-4" style="background:linear-gradient(125deg,#101011,#27272a);color:#fff;">' +
        '<div class="flex flex-wrap items-center justify-between gap-4">' +
          '<div><span class="badge" style="background:rgba(209,0,0,0.3);color:#ff9494;">Verified Skill Passport</span><h2 style="font-size:24px;font-weight:900;margin-top:8px;">' + esc(s.currentStudent.name) + '</h2><p style="font-size:13px;color:#d4d4d8;margin-top:4px;">' + esc(s.currentStudent.bio) + '</p></div>' +
          '<button type="button" class="btn-secondary btn-sm" id="copy-passport-btn">' + icon('share', '', 14) + ' Salin Link Publik</button>' +
        '</div>' +
      '</div>' +
      '<div class="grid-2">' +
        '<section class="card card-pad"><h3 class="section-title mb-3" style="font-size:16px;">Pencapaian &amp; Badge</h3><div class="flex-col gap-3">' +
          s.achievements.map(function (a) {
            return '<div class="flex items-center gap-3" style="padding:12px;border-radius:12px;background:' + (a.unlocked ? '#f0fdf4' : '#fafafa') + ';border:1px solid ' + (a.unlocked ? '#bbf7d0' : '#f1f1f3') + ';"><span class="stat-icon ' + (a.unlocked ? 'green' : 'navy') + '">' + icon(a.unlocked ? 'award' : 'lock', '', 18) + '</span><div style="flex:1;"><b style="font-size:13px;">' + esc(a.title) + '</b><p class="muted" style="font-size:11.5px;">' + esc(a.desc) + '</p></div><span class="badge ' + (a.unlocked ? 'badge-green' : 'badge-slate') + '">+' + a.xp + ' XP</span></div>';
          }).join('') +
        '</div></section>' +
        '<section class="card card-pad"><h3 class="section-title mb-3" style="font-size:16px;">Leaderboard Pembelajar</h3><div class="flex-col gap-2">' +
          s.leaderboard.map(function (u, i) {
            return '<div class="flex items-center justify-between" style="padding:11px 14px;border-radius:12px;background:#fafafa;"><div class="flex items-center gap-3"><span class="badge ' + (i === 0 ? 'badge-amber' : 'badge-slate') + '">#' + (i + 1) + '</span><b style="font-size:13px;">' + esc(u.name) + '</b></div><span class="muted" style="font-size:12px;">' + u.xp + ' XP · Lv.' + u.level + '</span></div>';
          }).join('') +
        '</div></section>' +
      '</div>';

    root.innerHTML = wrapShell('portofolio', 'Portofolio & Pencapaian', html);
    bindShell();
    document.getElementById('copy-passport-btn').addEventListener('click', function () {
      store.toast('Link Skill Passport disalin: 1langkah.com/portfolio/rina', 'success');
    });
  };

  window.PreviewApp.LMS.renderCheckout = function (root, id) {
    var store = window.PreviewApp.store;
    var esc = store.escapeHtml;
    var s = store.getState();
    var course = s.courses.find(function (c) { return String(c.id) === String(id); }) || s.courses[0];
    var applied = window.__lmsAppliedPromo || null;
    var discount = 0;
    if (applied) {
      discount = applied.type === 'percentage' ? Math.round(course.price * (applied.value / 100)) : Math.min(course.price, applied.value);
    }
    var finalPrice = Math.max(0, course.price - discount);

    var html =
      store.callout('Checkout & Promo Engine', 'Coba kode 1LANGKAH20 (20%) atau HEMAT100K — atau buat kode baru di Dashboard Marketing lalu gunakan di sini!') +
      '<div class="grid-2">' +
        '<div class="card card-pad">' +
          '<h3 class="section-title mb-3">Ringkasan Pembelian</h3>' +
          '<div style="padding:14px;border-radius:14px;background:#fafafa;border:1px solid #e4e4e7;margin-bottom:16px;">' +
            '<b style="font-size:15px;">' + esc(course.title) + '</b>' +
            '<p class="muted mt-2" style="font-size:12.5px;">Mentor: ' + esc(course.mentorName) + ' · ' + esc(course.category) + '</p>' +
          '</div>' +
          '<form id="promo-form" class="flex gap-2 mb-4">' +
            '<input name="code" class="input mono" placeholder="Kode promo (cth: 1LANGKAH20)" value="' + esc(applied ? applied.code : '') + '">' +
            '<button type="submit" class="btn-secondary">Terapkan</button>' +
          '</form>' +
          '<div class="flex-col gap-2" style="font-size:13.5px;border-top:1px solid #f1f1f3;padding-top:14px;">' +
            '<div class="flex justify-between"><span class="muted">Harga Kursus</span><span>' + store.formatRupiah(course.price) + '</span></div>' +
            '<div class="flex justify-between"><span class="muted">Diskon Promo</span><span style="color:#16a34a;">-' + store.formatRupiah(discount) + '</span></div>' +
            '<div class="flex justify-between" style="font-size:17px;font-weight:900;padding-top:8px;border-top:1px solid #f1f1f3;"><span>Total Bayar</span><span style="color:#d10000;">' + store.formatRupiah(finalPrice) + '</span></div>' +
          '</div>' +
        '</div>' +
        '<div class="card card-pad flex-col gap-3">' +
          '<h3 class="section-title">Metode Pembayaran</h3>' +
          '<div style="padding:12px;border:1px solid #f1bcbc;background:#fff8f8;border-radius:12px;font-size:13px;"><b>Xendit Virtual Account / QRIS</b><p class="muted" style="font-size:12px;">Simulasi webhook otomatis + verifikasi di Dashboard Keuangan.</p></div>' +
          '<button type="button" class="btn-primary mt-2" id="confirm-pay-btn">Konfirmasi Pembayaran (Simulasi)</button>' +
          '<a href="#/kursus/' + course.id + '" class="btn-secondary">Batal</a>' +
        '</div>' +
      '</div>';

    root.innerHTML = wrapShell('kursus', 'Checkout Kursus', html);
    bindShell();

    document.getElementById('promo-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var code = e.target.code.value.trim().toUpperCase();
      var found = store.getState().promos.find(function (p) { return p.code.toUpperCase() === code && p.active; });
      if (!found) {
        window.__lmsAppliedPromo = null;
        store.toast('Kode promo tidak ditemukan atau nonaktif.', 'error');
      } else {
        window.__lmsAppliedPromo = found;
        store.toast('Kode ' + found.code + ' berhasil diterapkan!', 'success');
      }
      window.PreviewApp.LMS.renderCheckout(root, id);
    });

    document.getElementById('confirm-pay-btn').addEventListener('click', function () {
      store.updateState(function (st) {
        var target = st.courses.find(function (c) { return c.id === course.id; });
        if (target) { target.enrolled = true; target.studentsCount += 1; }
        st.payments.unshift({
          id: 'INV-' + Math.floor(2700 + Math.random() * 299),
          user: st.currentStudent.name,
          item: course.title,
          amount: finalPrice,
          method: 'QRIS (Simulasi)',
          status: 'pending',
          date: 'Hari ini'
        });
        if (applied) {
          var pr = st.promos.find(function (p) { return p.code === applied.code; });
          if (pr) pr.uses += 1;
        }
      });
      store.addAudit('Student (Rina)', 'Checkout kursus', course.title + ' (' + store.formatRupiah(finalPrice) + ')');
      window.__lmsAppliedPromo = null;
      store.toast('Pembayaran berhasil disimulasikan! Kursus terbuka & masuk antrean Keuangan.', 'success');
      window.location.hash = '#/kursus/' + course.id;
    });
  };
})();
