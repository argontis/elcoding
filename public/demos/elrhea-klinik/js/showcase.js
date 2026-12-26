(function () {
  var NS = (window.SIMKlinik = window.SIMKlinik || {});
  NS.views = NS.views || {};

  var FLOWS = [
    {
      id: 'pendaftaran',
      title: 'Pendaftaran Pasien & Antrian Real-Time',
      roleLabel: 'Karyawan',
      meta: '3 langkah',
      desc: 'Alur registrasi 2 langkah dengan pencarian pasien cepat, formulir pasien baru, hingga otomatis mendapatkan nomor antrian.',
      steps: [
        {
          role: 'karyawan',
          route: '/karyawan/pendaftaran/buat',
          title: 'Formulir Pendaftaran 2 Langkah',
          description: 'Karyawan mencari pasien lama berdasarkan Nama/NIK/No. RM atau mendaftarkan pasien baru langsung dari satu alur.',
          tip: 'Coba ketik "Aulia" di kolom pencarian pasien atau klik "Daftarkan Pasien Baru".',
          highlight: '#pasien-search-input'
        },
        {
          role: 'karyawan',
          route: '/karyawan/antrian',
          title: 'Daftar Antrian Hari Ini',
          description: 'Pasien yang berhasil didaftarkan langsung masuk ke antrian hari ini lengkap dengan nomor antrian otomatis dan status warna.',
          tip: 'Coba klik tombol "Panggil" pada antrian Fajar Ramadhan Putra (Menunggu).',
          highlight: '.btn-panggil-demo'
        },
        {
          role: 'admin',
          route: '/admin/dashboard',
          title: 'Ringkasan Dashboard Terbarui',
          description: 'Semua perubahan status antrian dan pendapatan otomatis tercermin di kartu KPI pada Dashboard Admin, Dokter, dan Karyawan.',
          tip: 'Klik tombol "Lanjut" atau jelajahi menu lain di bilah samping.'
        }
      ]
    },
    {
      id: 'rme',
      title: 'Rekam Medis Elektronik (RME) 3 Langkah',
      roleLabel: 'Dokter',
      meta: '3 langkah',
      desc: 'Wizard klinis terstruktur: catatan SOAP & diagnosa ICD-10, tindakan/paket layanan, resep obat dengan peringatan stok, lalu finalisasi.',
      steps: [
        {
          role: 'dokter',
          route: '/dokter/antrian',
          title: 'Antrian Khusus Dokter',
          description: 'Dokter hanya melihat pasiennya sendiri lengkap dengan keluhan utama serta aksi "Panggil", "Buat RME", dan "Lihat RME".',
          tip: 'Pasien Maya Kusumawardhani (A-005) berstatus Dipanggil dan siap dibuatkan RME.'
        },
        {
          role: 'dokter',
          route: '/dokter/rme/buat?id_pendaftaran=5',
          title: 'Wizard SOAP, ICD-10, Tindakan & Resep',
          description: 'Langkah 1 mengisi SOAP & pencarian kode ICD-10. Langkah 2 menambah tindakan/paket. Langkah 3 menulis resep dengan pengecekan stok otomatis.',
          tip: 'Klik "Simpan Draft" terlebih dahulu untuk mengaktifkan penambahan tindakan & resep.',
          highlight: '#btn-save-draft-rme'
        },
        {
          role: 'admin',
          route: '/admin/rme',
          title: 'Arsip Rekam Medis Klinik',
          description: 'Semua RME (draft maupun final) tersimpan di arsip dan dapat ditinjau ulang secara rapi kapan saja oleh Admin.',
          tip: 'Klik tombol "Detail" pada salah satu baris untuk melihat tampilan SOAP lengkap.'
        }
      ]
    },
    {
      id: 'paket',
      title: 'Paket Layanan Multi-Kunjungan & Obat',
      roleLabel: 'Admin → Karyawan',
      meta: '3 langkah',
      desc: 'Pengelolaan paket perawatan (contoh: Acne Clear 4x) lengkap dengan bundling produk, sisa kunjungan, dan dialog "Siapkan Obat".',
      steps: [
        {
          role: 'admin',
          route: '/admin/paket-layanan',
          title: 'Master Paket Layanan',
          description: 'Admin membuat paket multi-kunjungan dengan memilih layanan dasar, jumlah sesi, dan produk skincare yang ikut dibundel. Total harga dihitung otomatis.',
          tip: 'Coba klik "Tambah Paket" untuk melihat kalkulasi harga otomatis.'
        },
        {
          role: 'karyawan',
          route: '/karyawan/antrian',
          title: 'Siapkan Obat & Catat Kunjungan Paket',
          description: 'Pada pasien yang selesai diperiksa, karyawan melihat tombol "Siapkan Obat" (daftar resep) dan "Pasien Datang" untuk mengurangi sisa kunjungan paket.',
          tip: 'Klik "Siapkan Obat" pada Raka (A-003) atau "Pasien Datang" pada Nabila (A-004).',
          highlight: '.btn-paket-demo'
        },
        {
          role: 'admin',
          route: '/admin/produk',
          title: 'Peringatan Stok Produk Menipis',
          description: 'Produk yang stoknya menyentuh batas minimum ditandai peringatan kuning/merah agar tim dapat segera melakukan restock.',
          tip: 'Perhatikan Tretinoin Cream 0.05% (Stok: 3) dan Vitamin E (Stok: 4).'
        }
      ]
    },
    {
      id: 'kasir',
      title: 'Kasir, Diskon, Split Payment & Struk Thermal',
      roleLabel: 'Kasir',
      meta: '3 langkah',
      desc: 'Generate invoice dari RME, terapkan diskon persentase, terima pembayaran gabungan (Tunai/Transfer/QRIS/Debit), dan preview struk 58mm.',
      steps: [
        {
          role: 'kasir',
          route: '/kasir/dashboard',
          title: 'Antrian Pembayaran Kasir',
          description: 'Menampilkan daftar pendaftaran yang belum dibuatkan invoice maupun invoice yang menunggu pelunasan.',
          tip: 'Klik "Generate Invoice" pada Raka (A-003) atau "Bayar" pada Clarissa (A-002).'
        },
        {
          role: 'kasir',
          route: '/kasir/view?id=2',
          title: 'Diskon & Split Payment',
          description: 'Kasir dapat menerapkan diskon persentase (tervalidasi batas diskon karyawan) dan membagi pembayaran ke beberapa metode sekaligus.',
          tip: 'Coba terapkan diskon 10% lalu klik "+ Tambah Metode" untuk simulasi split payment.',
          highlight: '#kasir-payment-card'
        },
        {
          role: 'kasir',
          route: '/kasir/view?id=1',
          title: 'Struk Thermal 58mm & Invoice A4',
          description: 'Pada invoice lunas, klik "Struk Thermal (58mm)" untuk melihat format cetak printer kasir ESC/POS atau "Invoice A4" untuk PDF resmi.',
          tip: 'Klik tombol "Struk Thermal" di pojok kanan atas halaman detail invoice.',
          highlight: '#btn-thermal-preview'
        }
      ]
    },
    {
      id: 'laporan',
      title: 'Laporan & Analitik 7 Dimensi',
      roleLabel: 'Admin',
      meta: '2 langkah',
      desc: 'Tujuh tab laporan interaktif (Harian, Bulanan, Layanan, Produk, Dokter, RME, Rentang Tanggal) dengan grafik batang & donut SVG.',
      steps: [
        {
          role: 'admin',
          route: '/admin/laporan',
          title: 'Laporan Keuangan & Operasional',
          description: 'Data dihitung secara langsung dari transaksi demo yang ada. Setiap invoice baru yang Anda lunasi akan otomatis menambah angka laporan!',
          tip: 'Coba pindah-pindah tab: Harian, Bulanan, Layanan, Produk, Dokter, RME, dan Rentang.'
        },
        {
          role: 'admin',
          route: '/admin/pengaturan',
          title: 'Pengaturan Identitas Klinik & Invoice',
          description: 'Ubah nama klinik, alamat, batas maksimal diskon karyawan, atau footer struk — perubahan langsung berlaku di header dan struk thermal.',
          tip: 'Ubah teks footer invoice lalu buka kembali preview struk thermal di Kasir.'
        }
      ]
    },
    {
      id: 'followup',
      title: 'Follow-Up WhatsApp Otomatis',
      roleLabel: 'Karyawan / Admin',
      meta: '2 langkah',
      desc: 'Template pesan pengingat, konfirmasi jadwal, pascakunjungan, dan kontrol ulang lengkap dengan pratinjau gelembung chat WhatsApp.',
      steps: [
        {
          role: 'admin',
          route: '/admin/followup',
          title: 'Daftar & Template Follow-Up WA',
          description: 'Tim klinik dapat memilih pasien dan jenis pesan untuk mengisi otomatis template sapaan Elrhea Clinic serta menandai pesan sudah terkirim.',
          tip: 'Klik "Buat Follow-up" untuk mencoba pratinjau pesan WhatsApp langsung.',
          highlight: '#btn-new-followup'
        },
        {
          role: 'admin',
          route: '/admin/pasien/view?id=2',
          title: 'Profil Lengkap & Riwayat Pasien',
          description: 'Setiap pasien memiliki halaman detail berisi data pribadi, catatan alergi, catatan kulit, dan histori seluruh kunjungan.',
          tip: 'Gunakan fitur ini saat tim perlu meninjau alergi sebelum follow-up atau tindakan.'
        }
      ]
    }
  ];

  NS.FLOWS = FLOWS;

  var showcase = {};

  showcase.startFlow = function (flowId, stepIndex) {
    var flow = FLOWS.find(function (f) { return f.id === flowId; });
    if (!flow) return;
    var idx = Math.max(0, Math.min(flow.steps.length - 1, Number(stepIndex) || 0));
    NS.store.getState().activeTour = { flowId: flowId, stepIndex: idx };
    var step = flow.steps[idx];
    if (step.role) NS.store.switchRole(step.role);
    NS.navigate(step.route);
    showcase.renderTourCard();
  };

  showcase.stopFlow = function () {
    NS.store.getState().activeTour = null;
    clearHighlight();
    showcase.renderTourCard();
  };

  showcase.nextStep = function () {
    var t = NS.store.getState().activeTour;
    if (!t) return;
    var flow = FLOWS.find(function (f) { return f.id === t.flowId; });
    if (!flow) return;
    if (t.stepIndex + 1 < flow.steps.length) {
      showcase.startFlow(t.flowId, t.stepIndex + 1);
    } else {
      showcase.stopFlow();
      NS.ui.toast('Tur selesai! Silakan lanjutkan eksplorasi bebas.', 'success');
    }
  };

  showcase.prevStep = function () {
    var t = NS.store.getState().activeTour;
    if (!t) return;
    if (t.stepIndex > 0) {
      showcase.startFlow(t.flowId, t.stepIndex - 1);
    }
  };

  function clearHighlight() {
    document.querySelectorAll('.tour-highlight').forEach(function (el) {
      el.classList.remove('tour-highlight');
    });
  }

  showcase.applyStepHighlight = function () {
    clearHighlight();
    var t = NS.store.getState().activeTour;
    if (!t) return;
    var flow = FLOWS.find(function (f) { return f.id === t.flowId; });
    if (!flow) return;
    var step = flow.steps[t.stepIndex];
    if (!step || !step.highlight) return;
    setTimeout(function () {
      var el = document.querySelector(step.highlight);
      if (el) {
        el.classList.add('tour-highlight');
      }
    }, 120);
  };

  showcase.openTourMenuModal = function () {
    var html = '<div class="flex flex-col gap-3">';
    FLOWS.forEach(function (f, i) {
      html +=
        '<button type="button" class="flow-card" data-pick-flow="' + NS.escapeHtml(f.id) + '" style="padding:14px 16px">' +
          '<div class="flow-top">' +
            '<span class="flow-num">' + (i + 1) + '</span>' +
            '<span class="flow-meta">' + NS.escapeHtml(f.roleLabel) + ' · ' + NS.escapeHtml(f.meta) + '</span>' +
          '</div>' +
          '<h3>' + NS.escapeHtml(f.title) + '</h3>' +
          '<p>' + NS.escapeHtml(f.desc) + '</p>' +
        '</button>';
    });
    html += '</div>';

    NS.ui.openModal({
      titleHtml: NS.icon('compass', 18) + ' Pilih Tur Demo Terpandu',
      description: 'Ikuti alur singkat untuk melihat fitur-fitur utama yang telah dikerjakan di SIMKlinik.',
      size: 'md',
      bodyHtml: html,
      onMount: function (dlg) {
        dlg.querySelectorAll('[data-pick-flow]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            NS.ui.closeModal();
            showcase.startFlow(btn.getAttribute('data-pick-flow'), 0);
          });
        });
      }
    });
  };

  showcase.openAboutModal = function () {
    NS.ui.openModal({
      titleHtml: NS.icon('info', 18) + ' Tentang Proyek — Elrhea Clinic (SIMKlinik)',
      description: 'Ringkasan sistem asli yang diwakili oleh demo interaktif HTML/CSS/JS ini.',
      size: 'md',
      bodyHtml:
        '<div class="flex flex-col gap-4 text-sm">' +
          '<div class="alert alert-emerald">' +
            NS.icon('sparkles', 18) +
            '<div><strong>Mode Demo Tanpa Database</strong><br>Seluruh data dalam demo ini berjalan 100% di browser menggunakan <code>localStorage</code>. Anda bebas menambah pasien, membuat RME, melunasi invoice, dan mencoba fitur lainnya tanpa memengaruhi data nyata.</div>' +
          '</div>' +
          '<div>' +
            '<h4 class="font-semibold mb-2">Fitur Utama yang Dibangun</h4>' +
            '<ul style="margin:0;padding-left:18px;display:flex;flex-direction:column;gap:5px;color:#374151">' +
              '<li><strong>Multi-Role Access Control (RBAC):</strong> Admin, Dokter, Karyawan (Front Office), dan Kasir.</li>' +
              '<li><strong>Alur Antrian Real-Time:</strong> Pendaftaran pasien, pemanggilan, batal, status RME, &amp; penyiapan obat.</li>' +
              '<li><strong>Rekam Medis Elektronik (RME):</strong> Wizard SOAP, pencarian diagnosa ICD-10, tindakan, resep &amp; peringatan stok.</li>' +
              '<li><strong>Paket Layanan Multi-Kunjungan:</strong> Bundling layanan + produk dengan pelacakan sisa kunjungan.</li>' +
              '<li><strong>Kasir &amp; Struk Thermal:</strong> Diskon persentase, pembayaran terpisah (split payment), preview A4 &amp; printer ESC/POS 58mm.</li>' +
              '<li><strong>Laporan 7 Dimensi:</strong> Harian, Bulanan, Layanan, Produk, Dokter, RME, dan Rentang Tanggal lengkap dengan grafik.</li>' +
              '<li><strong>Follow-Up WhatsApp:</strong> Template pesan otomatis sesuai jenis kunjungan pasien.</li>' +
            '</ul>' +
          '</div>' +
          '<div>' +
            '<h4 class="font-semibold mb-2">Arsitektur Teknologi Proyek Asli</h4>' +
            '<div class="flex flex-wrap gap-2">' +
              '<span class="badge badge-emerald">Next.js 16 &amp; React 19</span>' +
              '<span class="badge badge-info">Tauri 2 Desktop (.exe)</span>' +
              '<span class="badge badge-paket">Tailwind CSS &amp; shadcn/ui</span>' +
              '<span class="badge badge-warning">ESC/POS Thermal Printer</span>' +
              '<span class="badge badge-aktif">PHP / SQLite Bridge API</span>' +
            '</div>' +
          '</div>' +
        '</div>',
      footerHtml: '<button type="button" class="btn btn-primary" data-modal-close>Mengerti</button>'
    });
  };

  showcase.renderPrototypeBar = function (currentPath) {
    var bar = document.getElementById('prototype-bar');
    if (!bar) return;
    var st = NS.store.getState();
    var isWelcome = currentPath === '/welcome';
    var isLogin = currentPath === '/login';
    var activeRole = isLogin ? 'login' : (isWelcome ? '' : st.session.role);

    var roles = [
      { id: 'login', label: 'Login' },
      { id: 'admin', label: 'Admin' },
      { id: 'dokter', label: 'Dokter' },
      { id: 'karyawan', label: 'Karyawan' },
      { id: 'kasir', label: 'Kasir' }
    ];

    var roleButtons = roles.map(function (r) {
      return '<button type="button" class="proto-btn' + (activeRole === r.id ? ' active' : '') + '" data-proto-role="' + r.id + '">' + r.label + '</button>';
    }).join('');

    bar.innerHTML =
      '<div class="proto-group">' +
        '<span class="proto-badge"><span class="proto-dot"></span> Demo Interaktif</span>' +
        '<button type="button" class="proto-btn' + (isWelcome ? ' active' : '') + '" data-proto-home title="Kembali ke Pilih Pengalaman">' +
          NS.icon('home', 14) + '<span>Beranda Demo</span>' +
        '</button>' +
      '</div>' +
      '<div class="proto-group">' +
        '<span class="text-xs" style="color:#94a3b8;margin-right:2px">Peran:</span>' +
        '<div class="proto-segmented">' + roleButtons + '</div>' +
      '</div>' +
      '<div class="proto-group">' +
        '<button type="button" class="proto-btn proto-btn-outline" data-proto-tour>' +
          NS.icon('compass', 14) + '<span>Tur Terpandu</span>' +
        '</button>' +
        '<div class="proto-segmented" title="Ubah Ukuran Layar">' +
          '<button type="button" class="proto-btn' + (!st.mobileFrame ? ' active' : '') + '" data-proto-vp="desktop">' + NS.icon('monitor', 13) + '<span>Desktop</span></button>' +
          '<button type="button" class="proto-btn' + (st.mobileFrame ? ' active' : '') + '" data-proto-vp="mobile">' + NS.icon('smartphone', 13) + '<span>Mobile</span></button>' +
        '</div>' +
        '<button type="button" class="proto-btn" data-proto-about title="Tentang Proyek">' +
          NS.icon('info', 14) + '<span>Tentang</span>' +
        '</button>' +
        '<button type="button" class="proto-btn" data-proto-reset title="Reset Data Demo">' +
          NS.icon('rotate-ccw', 14) + '<span>Reset</span>' +
        '</button>' +
      '</div>';

    bar.querySelector('[data-proto-home]').addEventListener('click', function () {
      showcase.stopFlow();
      NS.navigate('/welcome');
    });

    bar.querySelectorAll('[data-proto-role]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var r = btn.getAttribute('data-proto-role');
        if (r === 'login') {
          NS.navigate('/login');
        } else {
          NS.store.switchRole(r);
          NS.navigate(NS.getDashboardRoute(r));
          NS.ui.toast('Beralih ke tampilan ' + NS.getRoleLabel(r), 'info');
        }
      });
    });

    bar.querySelector('[data-proto-tour]').addEventListener('click', showcase.openTourMenuModal);

    bar.querySelectorAll('[data-proto-vp]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var wantMobile = btn.getAttribute('data-proto-vp') === 'mobile';
        st.mobileFrame = wantMobile;
        var stage = document.getElementById('viewport-stage');
        var frame = document.getElementById('app-frame');
        if (stage) stage.classList.toggle('is-mobile-stage', wantMobile);
        if (frame) frame.classList.toggle('is-mobile-frame', wantMobile);
        if (wantMobile && !st.mobileHintShown && currentPath !== '/welcome' && currentPath !== '/login') {
          st.mobileHintShown = true;
          NS.render();
        } else {
          showcase.renderPrototypeBar(currentPath);
        }
      });
    });

    bar.querySelector('[data-proto-about]').addEventListener('click', showcase.openAboutModal);
    bar.querySelector('[data-proto-reset]').addEventListener('click', function () {
      NS.ui.confirm({
        title: 'Reset Data Demo?',
        description: 'Semua perubahan yang Anda buat akan dikembalikan ke data awal.',
        confirmLabel: 'Reset Data',
        danger: true,
        onConfirm: function () { NS.store.resetDemo(); }
      });
    });
  };

  showcase.renderTourCard = function () {
    var root = document.getElementById('tour-card-root');
    if (!root) return;
    var t = NS.store.getState().activeTour;
    if (!t) {
      root.innerHTML = '';
      clearHighlight();
      return;
    }
    var flow = FLOWS.find(function (f) { return f.id === t.flowId; });
    if (!flow) { root.innerHTML = ''; return; }
    var step = flow.steps[t.stepIndex];
    var isFirst = t.stepIndex === 0;
    var isLast = t.stepIndex === flow.steps.length - 1;

    root.innerHTML =
      '<div class="tour-card" role="dialog" aria-label="Panduan Tur Demo">' +
        '<div class="tour-card-top">' +
          '<span class="tour-step-pill">Langkah ' + (t.stepIndex + 1) + ' / ' + flow.steps.length + '</span>' +
          '<span class="tour-flow-label truncate">' + NS.escapeHtml(flow.title) + '</span>' +
          '<button type="button" class="proto-btn" id="tour-close-btn" style="padding:2px" aria-label="Tutup Tur">' + NS.icon('x', 14) + '</button>' +
        '</div>' +
        '<div class="tour-title">' + NS.escapeHtml(step.title) + '</div>' +
        '<div class="tour-desc">' + NS.escapeHtml(step.description) + '</div>' +
        (step.tip ? '<div class="tour-tip"><strong>Coba sekarang:</strong> ' + NS.escapeHtml(step.tip) + '</div>' : '') +
        '<div class="tour-actions">' +
          '<button type="button" class="proto-btn proto-btn-outline" id="tour-prev-btn"' + (isFirst ? ' disabled style="opacity:0.4"' : '') + '>' + NS.icon('chevron-left', 14) + ' Kembali</button>' +
          '<button type="button" class="btn btn-primary btn-sm" id="tour-next-btn">' + (isLast ? 'Selesai' : 'Lanjut ' + NS.icon('chevron-right', 14)) + '</button>' +
        '</div>' +
      '</div>';

    root.querySelector('#tour-close-btn').addEventListener('click', showcase.stopFlow);
    root.querySelector('#tour-prev-btn').addEventListener('click', showcase.prevStep);
    root.querySelector('#tour-next-btn').addEventListener('click', showcase.nextStep);
    showcase.applyStepHighlight();
  };

  NS.showcase = showcase;
})();
