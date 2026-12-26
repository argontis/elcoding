/* ==========================================================
   Slawi Run Demo — Client-Side State Store (localStorage)
   ========================================================== */
(function () {
  window.SlawiRunDemo = window.SlawiRunDemo || {};
  const U = window.SlawiRunDemo.Utils;

  const STORAGE_KEY = 'slawirun_demo_state_v1';
  const ADMIN_FEE = 5000;

  function daysFromNow(days) {
    const d = new Date();
    d.setDate(d.getDate() + days);
    return d.toISOString();
  }

  function hoursAgo(hours) {
    const d = new Date();
    d.setHours(d.getHours() - hours);
    return d.toISOString();
  }

  function createSeedData() {
    return {
      admin: {
        loggedIn: true,
        name: 'Admin Slawi Run',
        email: 'admin@slawirun.id',
      },
      settings: {
        whatsappNumber: '6281234567890',
        activeGateway: 'manual',
      },
      events: [
        {
          id: 1,
          title: 'Slawi Run 2026: Tegal Maju',
          slug: 'slawi-run-2026',
          location: 'Slawi, Kab. Tegal',
          venue: 'Alun-Alun Hanggawana, Slawi',
          date: '2026-08-16',
          time: '05:30 WIB',
          image: 'assets/events/event-1.jpg',
          description:
            'Event lari tahunan kebanggaan Kabupaten Tegal dengan rute datar dan rindang melintasi ikon Kota Slawi. Dilengkapi water station tiap 2,5 km, pacer profesional, tim medis siaga, dan festival kuliner UMKM lokal di area finish.',
          slots: 1200,
          registered: 742,
          is_virtual: false,
          is_beginner: true,
          has_medal: true,
          is_weekend: true,
          is_active: true,
          early_bird_until: daysFromNow(18),
          highlights: [
            'Medali finisher eksklusif Slawi Run 2026',
            'Jersey official dry-fit premium',
            'E-sertifikat & hasil waktu resmi',
            'Pos hidrasi, buah segar & tim medis',
          ],
          categories: [
            { id: 101, name: '5K Fun Run', normal_price: 150000, early_bird_price: 135000, limit: 500, base_count: 312 },
            { id: 102, name: '10K Race', normal_price: 225000, early_bird_price: 202500, limit: 400, base_count: 248 },
            { id: 103, name: 'Half Marathon', normal_price: 450000, early_bird_price: 405000, limit: 200, base_count: 118 },
            { id: 104, name: 'Kids Dash 2K', normal_price: 100000, early_bird_price: 90000, limit: 100, base_count: 64 },
          ],
        },
        {
          id: 2,
          title: 'Jakarta City Marathon 2026',
          slug: 'jakarta-marathon-2026',
          location: 'Jakarta',
          venue: 'Monas, Jakarta Pusat',
          date: '2026-11-15',
          time: '05:00 WIB',
          image: 'assets/events/event-2.jpg',
          description:
            'Ajang maraton kota terbesar dengan rute steril melewati landmark ikonik ibu kota. Tersedia kategori jarak pendek hingga Full Marathon 42,195 km berstandar resmi.',
          slots: 5000,
          registered: 4610,
          is_virtual: false,
          is_beginner: false,
          has_medal: true,
          is_weekend: true,
          is_active: true,
          early_bird_until: null,
          highlights: [
            'Medali finisher logam die-cast',
            'Kaos event & finisher tee (42K)',
            'Timing chip terintegrasi',
            'Ambulans & fisioterapi di area finish',
          ],
          categories: [
            { id: 201, name: '5K', normal_price: 175000, early_bird_price: null, limit: 1500, base_count: 1410 },
            { id: 202, name: '10K', normal_price: 250000, early_bird_price: null, limit: 1500, base_count: 1380 },
            { id: 203, name: 'Half Marathon', normal_price: 500000, early_bird_price: null, limit: 1200, base_count: 1090 },
            { id: 204, name: 'Full Marathon', normal_price: 750000, early_bird_price: null, limit: 800, base_count: 730 },
          ],
        },
        {
          id: 3,
          title: 'Bandung Running Festival',
          slug: 'bandung-running-festival-2026',
          location: 'Bandung',
          venue: 'Gedung Sate, Bandung',
          date: '2026-10-04',
          time: '06:00 WIB',
          image: 'assets/events/event-3.svg',
          description:
            'Nikmati udara pagi sejuk Kota Kembang sambil berlari melewati kawasan heritage Bandung. Cocok untuk pelari pemula, komunitas, dan keluarga.',
          slots: 2500,
          registered: 980,
          is_virtual: false,
          is_beginner: true,
          has_medal: true,
          is_weekend: true,
          is_active: true,
          early_bird_until: daysFromNow(25),
          highlights: [
            'Medali finisher edisi heritage',
            'Refreshment kuliner khas Bandung',
            'Live music & zona foto',
            'Goodie bag sponsor resmi',
          ],
          categories: [
            { id: 301, name: '5K', normal_price: 150000, early_bird_price: 135000, limit: 1400, base_count: 580 },
            { id: 302, name: '10K', normal_price: 200000, early_bird_price: 180000, limit: 1100, base_count: 400 },
          ],
        },
        {
          id: 4,
          title: 'Nusantara Virtual Run 2026',
          slug: 'nusantara-virtual-run-2026',
          location: 'Virtual / Online',
          venue: 'Seluruh Indonesia (Aplikasi Lari)',
          date: '2026-09-20',
          time: '00:00 – 23:59 WIB',
          image: 'assets/events/event-4.svg',
          description:
            'Lari dari kota mana saja sesuai jadwalmu! Cukup rekam aktivitas lari melalui Strava atau aplikasi pilihan, unggah bukti jarak, dan medali serta jersey eksklusif dikirim ke alamatmu.',
          slots: 3000,
          registered: 1140,
          is_virtual: true,
          is_beginner: true,
          has_medal: true,
          is_weekend: false,
          is_active: true,
          early_bird_until: null,
          highlights: [
            'Medali finisher dikirim gratis ke rumah',
            'Jersey dry-fit eksklusif',
            'E-sertifikat digital otomatis',
            'Fleksibel lari di mana saja',
          ],
          categories: [
            { id: 401, name: '5K', normal_price: 120000, early_bird_price: null, limit: 1800, base_count: 720 },
            { id: 402, name: '10K', normal_price: 165000, early_bird_price: null, limit: 1200, base_count: 420 },
          ],
        },
        {
          id: 5,
          title: 'Slawi Heritage Run 2025',
          slug: 'slawi-heritage-run-2025',
          location: 'Slawi, Kab. Tegal',
          venue: 'Taman Rakyat Slawi',
          date: '2025-12-14',
          time: '06:00 WIB',
          image: 'assets/events/event-1.jpg',
          description:
            'Edisi spesial penutupan tahun 2025 yang telah sukses diikuti ribuan pelari Jawa Tengah. Pendaftaran telah resmi ditutup.',
          slots: 1000,
          registered: 1000,
          is_virtual: false,
          is_beginner: true,
          has_medal: true,
          is_weekend: true,
          is_active: false,
          early_bird_until: null,
          highlights: [
            'Medali finisher edisi 2025',
            'Kaos official & totebag',
            'Doorprize menarik',
          ],
          categories: [
            { id: 501, name: '5K', normal_price: 130000, early_bird_price: null, limit: 600, base_count: 600 },
            { id: 502, name: '10K', normal_price: 180000, early_bird_price: null, limit: 400, base_count: 400 },
          ],
        },
      ],
      paymentMethods: [
        {
          id: 1,
          name: 'QRIS',
          description: 'Scan QRIS dengan aplikasi e-wallet atau mobile banking apapun',
          icon: 'assets/Logo_QRIS.svg',
          qris_image: 'assets/qris.jpeg',
          placeholder: 'Buka aplikasi pembayaran lalu scan kode QRIS resmi Slawi Run di atas.',
          display_number: null,
          display_order: 1,
          is_active: true,
        },
        {
          id: 2,
          name: 'DANA',
          description: 'Transfer instan melalui dompet digital DANA',
          icon: null,
          placeholder: 'Kirim sesuai nominal total tagihan ke nomor DANA panitia, lalu cantumkan nomor invoice di catatan.',
          display_number: '0812 3456 7890',
          display_order: 2,
          is_active: true,
        },
        {
          id: 3,
          name: 'OVO',
          description: 'Pembayaran mudah melalui dompet digital OVO',
          icon: null,
          placeholder: 'Transfer ke nomor OVO Panitia Slawi Run dan simpan tangkapan layar bukti bayar.',
          display_number: '0821 9876 5432',
          display_order: 3,
          is_active: true,
        },
        {
          id: 4,
          name: 'Bank BCA',
          description: 'Transfer antar bank ke rekening resmi panitia',
          icon: null,
          placeholder: 'Transfer ke rekening BCA a.n. Panitia Slawi Run. Sertakan invoice pada berita transfer.',
          display_number: '1234 5678 90',
          display_order: 4,
          is_active: true,
        },
        {
          id: 5,
          name: 'Bank Mandiri',
          description: 'Transfer melalui Livin’ by Mandiri atau ATM',
          icon: null,
          placeholder: 'Transfer ke rekening Mandiri a.n. Panitia Slawi Run sesuai total tagihan.',
          display_number: '1390 0123 4567 8',
          display_order: 5,
          is_active: true,
        },
      ],
      registrations: [
        {
          id: 1, event_id: 1, event_category_id: 102,
          no_ktp: '3328101405920001', nama_peserta: 'Budi Santoso', nickname: 'BUDI-SLAWI',
          email: 'budi.santoso@email.id', phone: '081234560101', tanggal_lahir: '1992-05-14',
          jenis_kelamin: 'L', ukuran_kaos: 'L-sport', golongan_darah: 'O',
          kontak_darurat_nama: 'Siti Rahma', kontak_darurat_hp: '081234560102',
          invoice_number: 'INV-20260410-SLW001', payment_method: 'QRIS', payment_status: 'paid',
          subtotal: 202500, admin_fee: 5000, total: 207500, is_early_bird: true,
          ticket_email_sent: true, whatsapp_confirmed_at: hoursAgo(42), payment_verified_at: hoursAgo(40),
          is_taken: true, racepack_taken_at: hoursAgo(5), created_at: hoursAgo(44),
        },
        {
          id: 2, event_id: 1, event_category_id: 101,
          no_ktp: '3328105508960002', nama_peserta: 'Rina Wijaya', nickname: 'RINA-RUN',
          email: 'rina.wijaya@email.id', phone: '081345670201', tanggal_lahir: '1996-08-15',
          jenis_kelamin: 'P', ukuran_kaos: 'M-sport', golongan_darah: 'A',
          kontak_darurat_nama: 'Hendra Wijaya', kontak_darurat_hp: '081345670202',
          invoice_number: 'INV-20260410-SLW002', payment_method: 'Midtrans Snap', payment_status: 'paid',
          subtotal: 135000, admin_fee: 5000, total: 140000, is_early_bird: true,
          ticket_email_sent: true, whatsapp_confirmed_at: null, payment_verified_at: hoursAgo(36),
          is_taken: true, racepack_taken_at: hoursAgo(3), created_at: hoursAgo(37),
        },
        {
          id: 3, event_id: 1, event_category_id: 103,
          no_ktp: '3328102203890003', nama_peserta: 'Arif Pratama', nickname: 'PACE430',
          email: 'arif.pratama@email.id', phone: '085611220301', tanggal_lahir: '1989-03-22',
          jenis_kelamin: 'L', ukuran_kaos: 'XL-sport', golongan_darah: 'B',
          kontak_darurat_nama: 'Dewi Lestari', kontak_darurat_hp: '085611220302',
          invoice_number: 'INV-20260411-SLW003', payment_method: 'Bank BCA', payment_status: 'paid',
          subtotal: 405000, admin_fee: 5000, total: 410000, is_early_bird: true,
          ticket_email_sent: true, whatsapp_confirmed_at: hoursAgo(29), payment_verified_at: hoursAgo(27),
          is_taken: false, racepack_taken_at: null, created_at: hoursAgo(30),
        },
        {
          id: 4, event_id: 1, event_category_id: 101,
          no_ktp: '3328106111990004', nama_peserta: 'Nadia Kusuma', nickname: 'NADIA-K',
          email: 'nadia.kusuma@email.id', phone: '082199880401', tanggal_lahir: '1999-11-21',
          jenis_kelamin: 'P', ukuran_kaos: 'S-sport', golongan_darah: 'AB',
          kontak_darurat_nama: 'Tono Kusuma', kontak_darurat_hp: '082199880402',
          invoice_number: 'INV-20260411-SLW004', payment_method: 'iPaymu', payment_status: 'paid',
          subtotal: 135000, admin_fee: 5000, total: 140000, is_early_bird: true,
          ticket_email_sent: true, whatsapp_confirmed_at: null, payment_verified_at: hoursAgo(24),
          is_taken: false, racepack_taken_at: null, created_at: hoursAgo(25),
        },
        {
          id: 5, event_id: 2, event_category_id: 204,
          no_ktp: '3174011204870005', nama_peserta: 'Dimas Saputra', nickname: 'MARATHON-D',
          email: 'dimas.saputra@email.id', phone: '081122330501', tanggal_lahir: '1987-04-12',
          jenis_kelamin: 'L', ukuran_kaos: 'L-sport', golongan_darah: 'O+',
          kontak_darurat_nama: 'Rani Putri', kontak_darurat_hp: '081122330502',
          invoice_number: 'INV-20260411-JKT005', payment_method: 'QRIS', payment_status: 'paid',
          subtotal: 750000, admin_fee: 5000, total: 755000, is_early_bird: false,
          ticket_email_sent: true, whatsapp_confirmed_at: hoursAgo(21), payment_verified_at: hoursAgo(19),
          is_taken: true, racepack_taken_at: hoursAgo(2), created_at: hoursAgo(22),
        },
        {
          id: 6, event_id: 2, event_category_id: 203,
          no_ktp: '3174016807930006', nama_peserta: 'Kartika Sari', nickname: 'TIKA-HM',
          email: 'kartika.sari@email.id', phone: '081277660601', tanggal_lahir: '1993-07-28',
          jenis_kelamin: 'P', ukuran_kaos: 'M-sport', golongan_darah: 'B+',
          kontak_darurat_nama: 'Yoga Pratama', kontak_darurat_hp: '081277660602',
          invoice_number: 'INV-20260412-JKT006', payment_method: 'Midtrans Snap', payment_status: 'paid',
          subtotal: 500000, admin_fee: 5000, total: 505000, is_early_bird: false,
          ticket_email_sent: true, whatsapp_confirmed_at: null, payment_verified_at: hoursAgo(15),
          is_taken: false, racepack_taken_at: null, created_at: hoursAgo(16),
        },
        {
          id: 7, event_id: 3, event_category_id: 302,
          no_ktp: '3273050909940007', nama_peserta: 'Fajar Nugroho', nickname: 'FAJAR-BDG',
          email: 'fajar.nugroho@email.id', phone: '087855440701', tanggal_lahir: '1994-09-09',
          jenis_kelamin: 'L', ukuran_kaos: 'L-sport', golongan_darah: 'A+',
          kontak_darurat_nama: 'Wati Suryani', kontak_darurat_hp: '087855440702',
          invoice_number: 'INV-20260412-BDG007', payment_method: 'DANA', payment_status: 'paid',
          subtotal: 180000, admin_fee: 5000, total: 185000, is_early_bird: true,
          ticket_email_sent: true, whatsapp_confirmed_at: hoursAgo(12), payment_verified_at: hoursAgo(11),
          is_taken: true, racepack_taken_at: hoursAgo(1), created_at: hoursAgo(13),
        },
        {
          id: 8, event_id: 4, event_category_id: 401,
          no_ktp: '3374025102980008', nama_peserta: 'Larasati Dewi', nickname: 'LARAS-V',
          email: 'larasati.dewi@email.id', phone: '085233440801', tanggal_lahir: '1998-02-11',
          jenis_kelamin: 'P', ukuran_kaos: 'XS-sport', golongan_darah: 'O',
          kontak_darurat_nama: 'Bambang Hermawan', kontak_darurat_hp: '085233440802',
          invoice_number: 'INV-20260412-VRT008', payment_method: 'OVO', payment_status: 'paid',
          subtotal: 120000, admin_fee: 5000, total: 125000, is_early_bird: false,
          ticket_email_sent: true, whatsapp_confirmed_at: hoursAgo(10), payment_verified_at: hoursAgo(9),
          is_taken: false, racepack_taken_at: null, created_at: hoursAgo(11),
        },
        // Pending WITH WA confirmation (ready for Admin Verifikasi Pembayaran!)
        {
          id: 9, event_id: 1, event_category_id: 102,
          no_ktp: '3328101808950009', nama_peserta: 'Rizky Ramadhan', nickname: 'RIZKY-10K',
          email: 'rizky.ramadhan@email.id', phone: '081399000901', tanggal_lahir: '1995-08-18',
          jenis_kelamin: 'L', ukuran_kaos: 'XL-sport', golongan_darah: 'B',
          kontak_darurat_nama: 'Agus Setiawan', kontak_darurat_hp: '081399000902',
          invoice_number: 'INV-20260412-SLW009', payment_method: 'QRIS', payment_status: 'pending',
          subtotal: 202500, admin_fee: 5000, total: 207500, is_early_bird: true,
          ticket_email_sent: false, whatsapp_confirmed_at: hoursAgo(2), payment_verified_at: null,
          is_taken: false, racepack_taken_at: null, created_at: hoursAgo(3),
        },
        {
          id: 10, event_id: 1, event_category_id: 101,
          no_ktp: '3328104704970010', nama_peserta: 'Maya Puspita', nickname: 'MAYA-GO',
          email: 'maya.puspita@email.id', phone: '081288111001', tanggal_lahir: '1997-04-07',
          jenis_kelamin: 'P', ukuran_kaos: 'M-sport', golongan_darah: 'O',
          kontak_darurat_nama: 'Eko Prasetyo', kontak_darurat_hp: '081288111002',
          invoice_number: 'INV-20260412-SLW010', payment_method: 'Bank Mandiri', payment_status: 'pending',
          subtotal: 135000, admin_fee: 5000, total: 140000, is_early_bird: true,
          ticket_email_sent: false, whatsapp_confirmed_at: hoursAgo(1), payment_verified_at: null,
          is_taken: false, racepack_taken_at: null, created_at: hoursAgo(2),
        },
        {
          id: 11, event_id: 3, event_category_id: 301,
          no_ktp: '3273011510910011', nama_peserta: 'Gilang Mahendra', nickname: 'GILANG-5K',
          email: 'gilang.m@email.id', phone: '085722331101', tanggal_lahir: '1991-10-15',
          jenis_kelamin: 'L', ukuran_kaos: 'L-sport', golongan_darah: 'A',
          kontak_darurat_nama: 'Indah Permata', kontak_darurat_hp: '085722331102',
          invoice_number: 'INV-20260412-BDG011', payment_method: 'DANA', payment_status: 'pending',
          subtotal: 135000, admin_fee: 5000, total: 140000, is_early_bird: true,
          ticket_email_sent: false, whatsapp_confirmed_at: hoursAgo(1), payment_verified_at: null,
          is_taken: false, racepack_taken_at: null, created_at: hoursAgo(4),
        },
        // Pending WITHOUT WA confirmation
        {
          id: 12, event_id: 2, event_category_id: 202,
          no_ktp: '3175042106900012', nama_peserta: 'Surya Hadi', nickname: 'SURYA-JKT',
          email: 'surya.hadi@email.id', phone: '081900111201', tanggal_lahir: '1990-06-21',
          jenis_kelamin: 'L', ukuran_kaos: '2XL-sport', golongan_darah: 'AB',
          kontak_darurat_nama: 'Sri Wahyuni', kontak_darurat_hp: '081900111202',
          invoice_number: 'INV-20260412-JKT012', payment_method: null, payment_status: 'pending',
          subtotal: 250000, admin_fee: 5000, total: 255000, is_early_bird: false,
          ticket_email_sent: false, whatsapp_confirmed_at: null, payment_verified_at: null,
          is_taken: false, racepack_taken_at: null, created_at: hoursAgo(5),
        },
        {
          id: 13, event_id: 1, event_category_id: 104,
          no_ktp: '3328102901150013', nama_peserta: 'Aisyah Putri', nickname: 'AISYAH-JR',
          email: 'ortu.aisyah@email.id', phone: '081322441301', tanggal_lahir: '2015-01-29',
          jenis_kelamin: 'P', ukuran_kaos: 'XXS', golongan_darah: 'O',
          kontak_darurat_nama: 'Ahmad Fauzi', kontak_darurat_hp: '081322441301',
          invoice_number: 'INV-20260412-SLW013', payment_method: null, payment_status: 'pending',
          subtotal: 90000, admin_fee: 5000, total: 95000, is_early_bird: true,
          ticket_email_sent: false, whatsapp_confirmed_at: null, payment_verified_at: null,
          is_taken: false, racepack_taken_at: null, created_at: hoursAgo(6),
        },
        // Expired sample
        {
          id: 14, event_id: 2, event_category_id: 201,
          no_ktp: '3173020303880014', nama_peserta: 'Anton Wibowo', nickname: 'ANTON-X',
          email: 'anton.w@email.id', phone: '081566771401', tanggal_lahir: '1988-03-03',
          jenis_kelamin: 'L', ukuran_kaos: 'L-sport', golongan_darah: 'B',
          kontak_darurat_nama: 'Lina Marlina', kontak_darurat_hp: '081566771402',
          invoice_number: 'INV-20260409-JKT014', payment_method: 'iPaymu', payment_status: 'expired',
          subtotal: 175000, admin_fee: 5000, total: 180000, is_early_bird: false,
          ticket_email_sent: false, whatsapp_confirmed_at: null, payment_verified_at: null,
          is_taken: false, racepack_taken_at: null, created_at: hoursAgo(72),
        },
      ],
      apologyTokens: [
        {
          id: 1,
          email: 'bagus.setiawan@email.id',
          token: 'slw-recovery-9a8b7c6d',
          created_at: hoursAgo(24),
          expires_at: daysFromNow(6),
          email_sent: false,
          used_at: null,
        },
        {
          id: 2,
          email: 'citra.melati@email.id',
          token: 'slw-recovery-4e5f6a1b',
          created_at: hoursAgo(20),
          expires_at: daysFromNow(6),
          email_sent: false,
          used_at: null,
        },
        {
          id: 3,
          email: 'doni.kurniawan@email.id',
          token: 'slw-recovery-7c2d9e4f',
          created_at: hoursAgo(36),
          expires_at: daysFromNow(5),
          email_sent: true,
          used_at: null,
        },
        {
          id: 4,
          email: 'eka.rahmawati@email.id',
          token: 'slw-recovery-1b2c3d4e',
          created_at: hoursAgo(240),
          expires_at: hoursAgo(48),
          email_sent: false,
          used_at: null,
        },
      ],
      savedInvoices: ['INV-20260412-SLW009', 'INV-20260410-SLW001'],
      nextIds: {
        event: 6,
        category: 600,
        registration: 15,
        paymentMethod: 6,
        apologyToken: 5,
      },
    };
  }

  let state = loadState();
  const listeners = new Set();

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.events) && Array.isArray(parsed.registrations)) {
          return parsed;
        }
      }
    } catch (_) {
      // ignore corrupted storage
    }
    const seed = createSeedData();
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
    } catch (_) {
      // ignore quota/private mode errors
    }
    return seed;
  }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {
      // ignore storage errors
    }
    listeners.forEach((fn) => {
      try { fn(state); } catch (_) { /* noop */ }
    });
  }

  function subscribe(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  }

  function getState() {
    return state;
  }

  function resetDemo() {
    state = createSeedData();
    save();
    return state;
  }

  // ---- Query Helpers ----

  function getEvents() {
    return state.events;
  }

  function getEventBySlug(slug) {
    return state.events.find((e) => e.slug === slug) || null;
  }

  function getEventById(id) {
    return state.events.find((e) => Number(e.id) === Number(id)) || null;
  }

  function getCategory(event, categoryId) {
    if (!event) return null;
    return event.categories.find((c) => Number(c.id) === Number(categoryId)) || null;
  }

  function getCategoryRegistrationCount(categoryId) {
    const catIdNum = Number(categoryId);
    let base = 0;
    for (const ev of state.events) {
      const c = ev.categories.find((x) => Number(x.id) === catIdNum);
      if (c) {
        base = Number(c.base_count) || 0;
        break;
      }
    }
    const live = state.registrations.filter(
      (r) => Number(r.event_category_id) === catIdNum && r.payment_status !== 'expired' && r.payment_status !== 'cancelled'
    ).length;
    return base + live;
  }

  function getRegistrationByInvoice(invoice) {
    return state.registrations.find((r) => r.invoice_number === invoice) || null;
  }

  function getRegistrationById(id) {
    return state.registrations.find((r) => Number(r.id) === Number(id)) || null;
  }

  function getPendingVerificationCount() {
    return state.registrations.filter(
      (r) => r.payment_status === 'pending' && r.whatsapp_confirmed_at
    ).length;
  }

  function getActivePaymentMethods() {
    return state.paymentMethods
      .filter((m) => m.is_active)
      .sort((a, b) => (a.display_order || 0) - (b.display_order || 0));
  }

  function getDashboardStats() {
    const paid = state.registrations.filter((r) => r.payment_status === 'paid');
    const revenue = paid.reduce((sum, r) => sum + (Number(r.total) || 0), 0);
    return {
      total_events: state.events.length,
      active_events: state.events.filter((e) => e.is_active).length,
      total_registrations: state.registrations.length,
      paid_registrations: paid.length,
      total_revenue: revenue,
    };
  }

  function getApologyStats() {
    const now = Date.now();
    const total = state.apologyTokens.length;
    const sent = state.apologyTokens.filter((t) => t.email_sent).length;
    const expired = state.apologyTokens.filter((t) => !t.used_at && new Date(t.expires_at).getTime() <= now).length;
    const pending = state.apologyTokens.filter((t) => !t.email_sent && !t.used_at && new Date(t.expires_at).getTime() > now).length;
    return { total, sent, expired, pending };
  }

  function getTokenByValue(tokenStr) {
    return state.apologyTokens.find((t) => t.token === tokenStr) || null;
  }

  function getSavedNotificationItems() {
    return state.savedInvoices
      .map((inv) => getRegistrationByInvoice(inv))
      .filter(Boolean);
  }

  // ---- Public Registration Mutations ----

  function createRegistration(payload) {
    const event = getEventById(payload.event_id);
    const category = getCategory(event, payload.event_category_id);
    if (!event || !category) throw new Error('Event atau kategori tidak ditemukan.');
    if (!event.is_active) throw new Error('Pendaftaran event ini sudah ditutup.');

    const currentCount = getCategoryRegistrationCount(category.id);
    if (category.limit && currentCount >= category.limit) {
      throw new Error(`Kuota kategori ${category.name} sudah penuh.`);
    }

    const eb = U.isEarlyBirdActive(event) && Boolean(category.early_bird_price);
    const subtotal = eb ? category.early_bird_price : category.normal_price;
    const total = subtotal + ADMIN_FEE;
    const invoice = U.generateInvoice();

    const reg = {
      id: state.nextIds.registration++,
      event_id: event.id,
      event_category_id: category.id,
      no_ktp: payload.no_ktp.trim(),
      nama_peserta: payload.nama_peserta.trim(),
      nickname: payload.nickname.trim(),
      email: payload.email.trim(),
      phone: payload.phone.trim(),
      tanggal_lahir: payload.tanggal_lahir,
      jenis_kelamin: payload.jenis_kelamin,
      ukuran_kaos: payload.ukuran_kaos,
      golongan_darah: payload.golongan_darah,
      kontak_darurat_nama: payload.kontak_darurat_nama.trim(),
      kontak_darurat_hp: payload.kontak_darurat_hp.trim(),
      invoice_number: invoice,
      payment_method: null,
      payment_status: 'pending',
      subtotal,
      admin_fee: ADMIN_FEE,
      total,
      is_early_bird: eb,
      ticket_email_sent: false,
      whatsapp_confirmed_at: null,
      payment_verified_at: null,
      is_taken: false,
      racepack_taken_at: null,
      created_at: new Date().toISOString(),
    };

    state.registrations.unshift(reg);
    event.registered = Math.min(event.slots, (event.registered || 0) + 1);
    if (!state.savedInvoices.includes(invoice)) {
      state.savedInvoices.unshift(invoice);
    }
    save();
    return reg;
  }

  function confirmWhatsApp(invoice, methodName) {
    const reg = getRegistrationByInvoice(invoice);
    if (!reg) return null;
    reg.whatsapp_confirmed_at = new Date().toISOString();
    reg.payment_method = methodName || reg.payment_method || 'QRIS / Transfer';
    save();
    return reg;
  }

  function completePayment(invoice, methodName) {
    const reg = getRegistrationByInvoice(invoice);
    if (!reg) return null;
    reg.payment_status = 'paid';
    reg.payment_method = methodName || reg.payment_method || 'Midtrans Snap';
    reg.payment_verified_at = new Date().toISOString();
    reg.ticket_email_sent = true;
    save();
    return reg;
  }

  function cancelRegistration(invoice) {
    const reg = getRegistrationByInvoice(invoice);
    if (!reg) return false;
    const ev = getEventById(reg.event_id);
    if (ev && ev.registered > 0 && reg.payment_status !== 'cancelled') {
      ev.registered -= 1;
    }
    reg.payment_status = 'cancelled';
    state.savedInvoices = state.savedInvoices.filter((inv) => inv !== invoice);
    save();
    return true;
  }

  function removeSavedInvoice(invoice) {
    state.savedInvoices = state.savedInvoices.filter((inv) => inv !== invoice);
    save();
  }

  function clearSavedInvoices() {
    state.savedInvoices = [];
    save();
  }

  // ---- Admin Mutations ----

  function setAdminLoggedIn(flag, email) {
    state.admin.loggedIn = Boolean(flag);
    if (email) state.admin.email = email;
    save();
  }

  function verifyPayment(regId) {
    const reg = getRegistrationById(regId);
    if (!reg) return null;
    reg.payment_status = 'paid';
    reg.payment_verified_at = new Date().toISOString();
    reg.ticket_email_sent = true;
    if (!reg.payment_method) reg.payment_method = 'Manual Transfer';
    save();
    return reg;
  }

  function skipAndVerifyPayment(regId) {
    const reg = getRegistrationById(regId);
    if (!reg) return null;
    if (!reg.whatsapp_confirmed_at) {
      reg.whatsapp_confirmed_at = new Date().toISOString();
    }
    reg.payment_status = 'paid';
    reg.payment_method = reg.payment_method || 'Verifikasi Langsung Admin';
    reg.payment_verified_at = new Date().toISOString();
    reg.ticket_email_sent = true;
    save();
    return reg;
  }

  function deleteRegistration(regId) {
    const idx = state.registrations.findIndex((r) => Number(r.id) === Number(regId));
    if (idx === -1) return false;
    const [removed] = state.registrations.splice(idx, 1);
    state.savedInvoices = state.savedInvoices.filter((i) => i !== removed.invoice_number);
    save();
    return true;
  }

  function adminCreateRegistration(payload) {
    const event = getEventById(payload.event_id);
    const category = getCategory(event, payload.event_category_id);
    if (!event || !category) throw new Error('Event atau kategori tidak ditemukan.');
    const eb = U.isEarlyBirdActive(event) && Boolean(category.early_bird_price);
    const subtotal = eb ? category.early_bird_price : category.normal_price;
    const reg = {
      id: state.nextIds.registration++,
      event_id: event.id,
      event_category_id: category.id,
      no_ktp: payload.no_ktp.trim(),
      nama_peserta: payload.nama_peserta.trim(),
      nickname: payload.nickname.trim(),
      email: payload.email.trim(),
      phone: payload.phone.trim(),
      tanggal_lahir: payload.tanggal_lahir,
      jenis_kelamin: payload.jenis_kelamin,
      ukuran_kaos: payload.ukuran_kaos,
      golongan_darah: payload.golongan_darah,
      kontak_darurat_nama: payload.kontak_darurat_nama.trim(),
      kontak_darurat_hp: payload.kontak_darurat_hp.trim(),
      invoice_number: U.generateInvoice(),
      payment_method: 'Input Manual Admin',
      payment_status: 'paid',
      subtotal,
      admin_fee: ADMIN_FEE,
      total: subtotal + ADMIN_FEE,
      is_early_bird: eb,
      ticket_email_sent: false,
      whatsapp_confirmed_at: null,
      payment_verified_at: new Date().toISOString(),
      is_taken: false,
      racepack_taken_at: null,
      created_at: new Date().toISOString(),
    };
    state.registrations.unshift(reg);
    event.registered = Math.min(event.slots, (event.registered || 0) + 1);
    save();
    return reg;
  }

  function saveEvent(data) {
    const hasEb = Boolean(data.early_bird_until);
    const mappedCats = (data.categories || []).map((c) => {
      const price = Math.max(0, Number(c.normal_price) || 0);
      return {
        id: c.id ? Number(c.id) : state.nextIds.category++,
        name: String(c.name || '5K').trim(),
        normal_price: price,
        early_bird_price: hasEb ? Math.round(price * 0.9) : null,
        limit: Math.max(1, Number(c.limit) || 200),
        base_count: Number(c.base_count) || 0,
      };
    });

    if (data.id) {
      const ev = getEventById(data.id);
      if (!ev) throw new Error('Event tidak ditemukan.');
      ev.title = data.title.trim();
      ev.location = data.location.trim();
      ev.venue = data.venue.trim();
      ev.date = data.date;
      ev.time = data.time.trim();
      ev.slots = Math.max(1, Number(data.slots) || 100);
      ev.early_bird_until = data.early_bird_until ? new Date(data.early_bird_until).toISOString() : null;
      ev.description = data.description.trim();
      ev.is_active = Boolean(data.is_active);
      ev.is_virtual = Boolean(data.is_virtual);
      ev.is_beginner = Boolean(data.is_beginner);
      ev.has_medal = Boolean(data.has_medal);
      ev.is_weekend = Boolean(data.is_weekend);
      ev.highlights = (data.highlights || []).map((h) => String(h).trim()).filter(Boolean);
      ev.categories = mappedCats;
      save();
      return ev;
    }

    const baseSlug = U.slugify(data.title);
    let slug = baseSlug;
    let suffix = 2;
    while (state.events.some((e) => e.slug === slug)) {
      slug = `${baseSlug}-${suffix++}`;
    }

    const newEv = {
      id: state.nextIds.event++,
      title: data.title.trim(),
      slug,
      location: data.location.trim(),
      venue: data.venue.trim(),
      date: data.date,
      time: data.time.trim(),
      image: 'assets/events/event-3.svg',
      description: data.description.trim(),
      slots: Math.max(1, Number(data.slots) || 100),
      registered: 0,
      is_virtual: Boolean(data.is_virtual),
      is_beginner: Boolean(data.is_beginner),
      has_medal: Boolean(data.has_medal),
      is_weekend: Boolean(data.is_weekend),
      is_active: Boolean(data.is_active),
      early_bird_until: data.early_bird_until ? new Date(data.early_bird_until).toISOString() : null,
      highlights: (data.highlights || []).map((h) => String(h).trim()).filter(Boolean),
      categories: mappedCats,
    };
    state.events.unshift(newEv);
    save();
    return newEv;
  }

  function deleteEvent(eventId) {
    const id = Number(eventId);
    state.events = state.events.filter((e) => Number(e.id) !== id);
    save();
  }

  function updateWhatsappNumber(number) {
    state.settings.whatsappNumber = String(number || '').replace(/[^0-9+]/g, '');
    save();
  }

  function savePaymentMethod(data) {
    if (data.id) {
      const pm = state.paymentMethods.find((m) => Number(m.id) === Number(data.id));
      if (!pm) return null;
      pm.name = data.name.trim();
      pm.description = data.description.trim();
      pm.display_number = data.display_number.trim() || null;
      pm.placeholder = data.placeholder.trim();
      pm.display_order = Number(data.display_order) || 1;
      pm.is_active = Boolean(data.is_active);
      save();
      return pm;
    }
    const pm = {
      id: state.nextIds.paymentMethod++,
      name: data.name.trim(),
      description: data.description.trim(),
      icon: null,
      placeholder: data.placeholder.trim(),
      display_number: data.display_number.trim() || null,
      display_order: Number(data.display_order) || state.paymentMethods.length + 1,
      is_active: Boolean(data.is_active),
    };
    state.paymentMethods.push(pm);
    save();
    return pm;
  }

  function deletePaymentMethod(id) {
    state.paymentMethods = state.paymentMethods.filter((m) => Number(m.id) !== Number(id));
    save();
  }

  function sendApologyEmail(tokenId) {
    const tok = state.apologyTokens.find((t) => Number(t.id) === Number(tokenId));
    if (!tok) return null;
    tok.email_sent = true;
    save();
    return tok;
  }

  function sendAllApologyEmails() {
    const now = Date.now();
    let count = 0;
    state.apologyTokens.forEach((t) => {
      if (!t.email_sent && !t.used_at && new Date(t.expires_at).getTime() > now) {
        t.email_sent = true;
        count++;
      }
    });
    save();
    return count;
  }

  function regenerateExpiredTokens() {
    const now = Date.now();
    let count = 0;
    state.apologyTokens.forEach((t) => {
      if (!t.used_at && new Date(t.expires_at).getTime() <= now) {
        t.token = 'slw-recovery-' + U.generateToken().slice(0, 8);
        t.expires_at = daysFromNow(7);
        t.email_sent = false;
        count++;
      }
    });
    save();
    return count;
  }

  function submitReregistration(tokenStr, payload) {
    const tok = getTokenByValue(tokenStr);
    if (!tok) throw new Error('Token pemulihan tidak valid.');
    if (new Date(tok.expires_at).getTime() <= Date.now()) {
      throw new Error('Token sudah kadaluarsa. Silakan regenerasi di panel admin.');
    }
    const reg = adminCreateRegistration({
      ...payload,
      email: tok.email,
    });
    reg.payment_method = 'Registrasi Ulang (Pemulihan)';
    reg.ticket_email_sent = true;
    tok.used_at = new Date().toISOString();
    tok.email_sent = true;
    if (!state.savedInvoices.includes(reg.invoice_number)) {
      state.savedInvoices.unshift(reg.invoice_number);
    }
    save();
    return reg;
  }

  function confirmRacepack(invoice) {
    const reg = getRegistrationByInvoice(invoice);
    if (!reg) return null;
    reg.is_taken = true;
    reg.racepack_taken_at = new Date().toISOString();
    save();
    return reg;
  }

  window.SlawiRunDemo.Store = {
    ADMIN_FEE,
    getState,
    subscribe,
    resetDemo,
    getEvents,
    getEventBySlug,
    getEventById,
    getCategory,
    getCategoryRegistrationCount,
    getRegistrationByInvoice,
    getRegistrationById,
    getPendingVerificationCount,
    getActivePaymentMethods,
    getDashboardStats,
    getApologyStats,
    getTokenByValue,
    getSavedNotificationItems,
    createRegistration,
    confirmWhatsApp,
    completePayment,
    cancelRegistration,
    removeSavedInvoice,
    clearSavedInvoices,
    setAdminLoggedIn,
    verifyPayment,
    skipAndVerifyPayment,
    deleteRegistration,
    adminCreateRegistration,
    saveEvent,
    deleteEvent,
    updateWhatsappNumber,
    savePaymentMethod,
    deletePaymentMethod,
    sendApologyEmail,
    sendAllApologyEmails,
    regenerateExpiredTokens,
    submitReregistration,
    confirmRacepack,
  };
})();
