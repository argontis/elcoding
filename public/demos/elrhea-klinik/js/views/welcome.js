(function () {
  var NS = (window.SIMKlinik = window.SIMKlinik || {});
  NS.views = NS.views || {};

  NS.views.welcome = function (container) {
    var roleCards = [
      {
        role: 'admin',
        route: '/admin/dashboard',
        title: 'Admin Klinik',
        icon: 'shield',
        bg: '#ecfdf5',
        color: '#059669',
        desc: 'Kelola seluruh operasional: dashboard pendapatan, 7 tab laporan, master dokter/layanan/paket/produk, ICD-10, dan pengaturan.',
        cta: 'Masuk sebagai Admin'
      },
      {
        role: 'dokter',
        route: '/dokter/dashboard',
        title: 'Dokter',
        icon: 'stethoscope',
        bg: '#eff6ff',
        color: '#2563eb',
        desc: 'Pantau antrian pasien sendiri, isi Rekam Medis Elektronik 3 langkah (SOAP, ICD-10, tindakan, resep), dan lihat jadwal praktik.',
        cta: 'Masuk sebagai Dokter'
      },
      {
        role: 'karyawan',
        route: '/karyawan/dashboard',
        title: 'Karyawan (Front Office)',
        icon: 'clipboard-list',
        bg: '#fffbeb',
        color: '#d97706',
        desc: 'Daftarkan pasien baru/lama, kelola antrian, siapkan obat resep, catat kunjungan paket multi-visit, kasir, dan follow-up WA.',
        cta: 'Masuk sebagai Karyawan'
      },
      {
        role: 'kasir',
        route: '/kasir/dashboard',
        title: 'Kasir',
        icon: 'receipt',
        bg: '#faf5ff',
        color: '#7e22ce',
        desc: 'Generate invoice dari pemeriksaan selesai, terapkan diskon, proses split payment, dan cetak preview struk thermal 58mm.',
        cta: 'Masuk sebagai Kasir'
      },
      {
        role: 'login',
        route: '/login',
        title: 'Halaman Login & Setup API',
        icon: 'lock',
        bg: '#f3f4f6',
        color: '#374151',
        desc: 'Lihat halaman autentikasi asli, tombol lihat/sembunyikan password, login akun demo cepat, dan dialog Pengaturan Server API.',
        cta: 'Buka Halaman Login'
      }
    ];

    var roleHtml = roleCards.map(function (c) {
      return (
        '<button type="button" class="role-card" data-enter-role="' + c.role + '" data-enter-route="' + c.route + '">' +
          '<div class="role-card-icon" style="background:' + c.bg + ';color:' + c.color + '">' + NS.icon(c.icon, 21) + '</div>' +
          '<h3>' + NS.escapeHtml(c.title) + '</h3>' +
          '<p>' + NS.escapeHtml(c.desc) + '</p>' +
          '<span class="role-card-cta">' + NS.escapeHtml(c.cta) + ' ' + NS.icon('arrow-right', 14) + '</span>' +
        '</button>'
      );
    }).join('');

    var flowHtml = (NS.FLOWS || []).map(function (f, i) {
      return (
        '<button type="button" class="flow-card" data-start-flow="' + NS.escapeHtml(f.id) + '">' +
          '<div class="flow-top">' +
            '<span class="flow-num">' + (i + 1) + '</span>' +
            '<span class="flow-meta">' + NS.escapeHtml(f.roleLabel) + ' · ' + NS.escapeHtml(f.meta) + '</span>' +
          '</div>' +
          '<h3>' + NS.escapeHtml(f.title) + '</h3>' +
          '<p>' + NS.escapeHtml(f.desc) + '</p>' +
          '<span class="role-card-cta">' + NS.icon('play', 13) + ' Mulai Tur Alur Ini</span>' +
        '</button>'
      );
    }).join('');

    container.innerHTML =
      '<div class="welcome-shell">' +
        '<div class="welcome-container">' +
          '<header class="welcome-hero">' +
            '<div class="welcome-logo-wrap">' +
              '<img src="assets/logo-elrhea.png" alt="Logo Elrhea Clinic">' +
            '</div>' +
            '<span class="welcome-pill">' + NS.icon('sparkles', 13) + ' Demo Interaktif · Tanpa Database · HTML, CSS &amp; JS Murni</span>' +
            '<h1 class="welcome-title">Selamat Datang di Demo<br>SIMKlinik — Elrhea Clinic</h1>' +
            '<p class="welcome-subtitle">' +
              'Prototipe interaktif untuk menampilkan seluruh fitur yang telah dibangun pada Sistem Informasi Manajemen Klinik Elrhea (Semarang). ' +
              'Pilih <strong>pengalaman berdasarkan peran</strong> di bawah, atau ikuti <strong>tur terpandu</strong> untuk melihat alur utamanya.' +
            '</p>' +
          '</header>' +

          '<section>' +
            '<div class="welcome-section-head">' +
              '<div>' +
                '<h2 class="welcome-section-title">1. Pilih Pengalaman yang Ingin Dicoba</h2>' +
                '<p class="welcome-section-desc">Eksplorasi bebas sesuai hak akses masing-masing pengguna di klinik.</p>' +
              '</div>' +
            '</div>' +
            '<div class="role-chooser-grid">' + roleHtml + '</div>' +
          '</section>' +

          '<section>' +
            '<div class="welcome-section-head">' +
              '<div>' +
                '<h2 class="welcome-section-title">2. Tur Terpandu — Lihat Apa yang Dikerjakan</h2>' +
                '<p class="welcome-section-desc">Ikuti langkah demi langkah untuk meninjau 6 alur bisnis utama secara cepat.</p>' +
              '</div>' +
            '</div>' +
            '<div class="flow-grid">' + flowHtml + '</div>' +
          '</section>' +

          '<section class="tech-strip">' +
            '<div class="flex flex-wrap items-center justify-between gap-2">' +
              '<div>' +
                '<h2 style="font-size:17px;font-weight:700">Sorotan Teknis Proyek Asli</h2>' +
                '<p class="text-xs" style="color:#94a3b8;margin-top:3px">Semua data pada demo ini tersimpan di browser Anda dan dapat direset kapan saja lewat tombol Reset di bilah atas.</p>' +
              '</div>' +
              '<button type="button" class="btn btn-sm" id="welcome-about-btn" style="background:rgba(255,255,255,0.1);color:#fff;border-color:rgba(255,255,255,0.2)">' +
                NS.icon('info', 14) + ' Lihat Detail Proyek' +
              '</button>' +
            '</div>' +
            '<div class="tech-grid">' +
              '<div class="tech-chip"><strong>Next.js 16 + React 19</strong><span>Antarmuka modern dengan komponen reusable &amp; responsif desktop/mobile</span></div>' +
              '<div class="tech-chip"><strong>Tauri Desktop (.exe)</strong><span>Dipaketkan sebagai aplikasi Windows native (SIMKlinik.exe) untuk klinik</span></div>' +
              '<div class="tech-chip"><strong>Printer Thermal ESC/POS</strong><span>Cetak struk 58mm langsung &amp; export laporan/invoice PDF</span></div>' +
              '<div class="tech-chip"><strong>PHP / SQLite Bridge</strong><span>Sinkronisasi data klinik lokal &amp; API terpadu multi-peran</span></div>' +
              '<div class="tech-chip"><strong>Paket Multi-Kunjungan</strong><span>Bundling layanan &amp; produk dengan kontrol sisa kunjungan otomatis</span></div>' +
            '</div>' +
          '</section>' +
        '</div>' +
      '</div>';

    container.querySelectorAll('[data-enter-role]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var role = btn.getAttribute('data-enter-role');
        var route = btn.getAttribute('data-enter-route');
        NS.showcase.stopFlow();
        if (role !== 'login') {
          NS.store.switchRole(role);
        }
        NS.navigate(route);
      });
    });

    container.querySelectorAll('[data-start-flow]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        NS.showcase.startFlow(btn.getAttribute('data-start-flow'), 0);
      });
    });

    container.querySelector('#welcome-about-btn').addEventListener('click', function () {
      NS.showcase.openAboutModal();
    });
  };
})();
