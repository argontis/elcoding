(function () {
  window.PreviewApp = window.PreviewApp || {};

  window.PreviewApp.getSeedData = function () {
    return {
      ui: {
        lang: 'id',
        showNotes: false,
        mobileFrame: false,
        dockCollapsed: false
      },
      currentStudent: {
        name: 'Rina Saputri',
        email: 'rina.saputri@email.com',
        bio: 'Product enthusiast & pembelajar aktif yang sedang membangun karier di teknologi digital.',
        xp: 1240,
        level: 6
      },
      courses: [
        {
          id: 1,
          title: 'Full-Stack Web Development Bootcamp',
          shortDescription: 'Belajar Full-Stack Web Development dari nol.',
          description: 'Kuasai skill praktis dari dasar hingga mahir dalam program intensif ini. Dirancang oleh Rudi Yesaya dari Google dengan materi yang langsung applicable di industri.',
          mentorName: 'Rudi Yesaya',
          mentorCompany: 'Google',
          category: 'Programming',
          level: 'Intermediate',
          badge: 'Bestseller',
          rating: 4.9,
          studentsCount: 12400,
          price: 799000,
          color: '#4f46e5',
          status: 'approved',
          enrolled: true,
          chapters: [
            { id: 'c1-1', title: 'Pengantar Arsitektur Web Modern', duration: '18:20', done: true },
            { id: 'c1-2', title: 'HTML Semantik, CSS Grid & Responsive UI', duration: '34:10', done: true },
            { id: 'c1-3', title: 'JavaScript Interaktif & State Management', duration: '42:00', done: true },
            { id: 'c1-4', title: 'REST API, Database & Autentikasi', duration: '51:15', done: false },
            { id: 'c1-5', title: 'Deployment & Portofolio Proyek Akhir', duration: '28:40', done: false }
          ]
        },
        {
          id: 2,
          title: 'Data Science & Machine Learning Masterclass',
          shortDescription: 'Dari data mentah sampai model siap produksi.',
          description: 'Pelajari alur lengkap data science: pembersihan data, visualisasi, model ML, dan deployment. Studi kasus nyata dari industri e-commerce.',
          mentorName: 'Siti Rahayu',
          mentorCompany: 'Tokopedia',
          category: 'Data Science',
          level: 'Intermediate',
          badge: 'Popular',
          rating: 4.8,
          studentsCount: 8900,
          price: 899000,
          color: '#db2777',
          status: 'approved',
          enrolled: true,
          chapters: [
            { id: 'c2-1', title: 'Eksplorasi & Pembersihan Data', duration: '25:00', done: true },
            { id: 'c2-2', title: 'Visualisasi Insight dengan Chart Interaktif', duration: '31:45', done: false },
            { id: 'c2-3', title: 'Model Klasifikasi & Evaluasi Akurasi', duration: '48:10', done: false },
            { id: 'c2-4', title: 'Deployment Model ke API', duration: '36:20', done: false }
          ]
        },
        {
          id: 3,
          title: 'Flutter & Firebase – Build Real Apps',
          shortDescription: 'Buat aplikasi nyata dengan Flutter dan Firebase.',
          description: 'Bangun aplikasi mobile cross-platform lengkap dengan backend Firebase, autentikasi, dan deployment ke Play Store / App Store.',
          mentorName: 'Budi Santoso',
          mentorCompany: 'Startup Edukasi',
          category: 'Mobile',
          level: 'Beginner',
          badge: 'New',
          rating: 4.7,
          studentsCount: 5600,
          price: 649000,
          color: '#0284c7',
          status: 'approved',
          enrolled: false,
          chapters: [
            { id: 'c3-1', title: 'Setup Flutter & Widget Dasar', duration: '22:15', done: false },
            { id: 'c3-2', title: 'Navigasi, Form & Validasi', duration: '29:30', done: false },
            { id: 'c3-3', title: 'Integrasi Firebase Auth & Firestore', duration: '44:00', done: false }
          ]
        },
        {
          id: 4,
          title: 'DevOps with Docker & Kubernetes',
          shortDescription: 'Implementasi Docker, K8s, dan pipeline CI/CD.',
          description: 'Pelajari manajemen container, orkestrasi, CI/CD, dan best practice operasional untuk menjalankan aplikasi skala produksi.',
          mentorName: 'Dewi Lestari',
          mentorCompany: 'Gojek',
          category: 'DevOps',
          level: 'Advanced',
          badge: 'Top Rated',
          rating: 4.9,
          studentsCount: 7200,
          price: 849000,
          color: '#059669',
          status: 'approved',
          enrolled: true,
          chapters: [
            { id: 'c4-1', title: 'Containerization dengan Docker', duration: '30:10', done: true },
            { id: 'c4-2', title: 'Docker Compose & Networking', duration: '27:45', done: true },
            { id: 'c4-3', title: 'CI/CD Pipeline Otomatis', duration: '39:20', done: true },
            { id: 'c4-4', title: 'Kubernetes Deployment & Scaling', duration: '46:00', done: false }
          ]
        },
        {
          id: 5,
          title: 'Laravel 12 – Web Development Mudah',
          shortDescription: 'Framework Laravel 12 untuk pembuatan aplikasi web cepat.',
          description: 'Belajar Laravel secara praktis: routing, Eloquent, API, Blade components, dan deployment untuk developer modern.',
          mentorName: 'Ahmad Fauzi',
          mentorCompany: 'Freelance',
          category: 'Programming',
          level: 'Beginner',
          badge: 'Trending',
          rating: 4.6,
          studentsCount: 3800,
          price: 599000,
          color: '#d10000',
          status: 'approved',
          enrolled: false,
          chapters: [
            { id: 'c5-1', title: 'Routing, Controller & Blade', duration: '24:00', done: false },
            { id: 'c5-2', title: 'Eloquent ORM & Migration', duration: '33:15', done: false },
            { id: 'c5-3', title: 'Auth, Middleware & Testing', duration: '38:40', done: false }
          ]
        },
        {
          id: 6,
          title: 'UI/UX Design for Mobile & Web',
          shortDescription: 'Desain UI/UX praktis untuk produk digital.',
          description: 'Pelajari prinsip desain antarmuka, prototyping, design tokens, dan user testing untuk membuat produk yang intuitif dan menarik.',
          mentorName: 'Budi Santoso',
          mentorCompany: 'Startup Edukasi',
          category: 'Design',
          level: 'Beginner',
          badge: 'Design',
          rating: 4.5,
          studentsCount: 4200,
          price: 549000,
          color: '#d97706',
          status: 'approved',
          enrolled: false,
          chapters: [
            { id: 'c6-1', title: 'Design Thinking & User Research', duration: '21:00', done: false },
            { id: 'c6-2', title: 'Wireframe, Grid & Typography', duration: '29:50', done: false },
            { id: 'c6-3', title: 'Interactive Prototyping & Testing', duration: '35:10', done: false }
          ]
        },
        {
          id: 7,
          title: 'AI Prompt Engineering untuk Kreator & UMKM',
          shortDescription: 'Otomasi konten, riset, dan operasional harian dengan AI.',
          description: 'Kelas baru yang diajukan oleh mentor untuk membantu kreator dan pemilik UMKM memanfaatkan AI secara praktis dan aman.',
          mentorName: 'Siti Rahayu',
          mentorCompany: 'Tokopedia',
          category: 'Data Science',
          level: 'Beginner',
          badge: 'Pending Review',
          rating: 4.8,
          studentsCount: 0,
          price: 399000,
          color: '#7c3aed',
          status: 'pending',
          enrolled: false,
          chapters: [
            { id: 'c7-1', title: 'Dasar Prompt Terstruktur', duration: '19:40', done: false },
            { id: 'c7-2', title: 'Workflow Konten & Analisis', duration: '28:15', done: false }
          ]
        }
      ],
      bootcamps: [
        {
          id: 'b1',
          type: 'online',
          title: 'Career Accelerator: Full-Stack & AI Product',
          mentor: 'Rudi Yesaya',
          schedule: 'Senin & Kamis · 19:30 WIB',
          nextSession: 'Sesi 4 — Integrasi API & Demo Live',
          seats: '24 / 30 peserta',
          qrCode: 'BC-ON-2026-04',
          enrolled: true,
          attended: false,
          price: 1490000
        },
        {
          id: 'b2',
          type: 'online',
          title: 'Data Analytics Intensive Cohort 8',
          mentor: 'Siti Rahayu',
          schedule: 'Selasa & Jumat · 20:00 WIB',
          nextSession: 'Sesi 2 — Dashboard Storytelling',
          seats: '18 / 25 peserta',
          qrCode: 'BC-ON-2026-08',
          enrolled: false,
          attended: false,
          price: 1290000
        },
        {
          id: 'b3',
          type: 'offline',
          title: 'Workshop Kreatif & Branding Bandung',
          mentor: 'Budi Santoso',
          schedule: 'Sabtu, 16 Jan · 09:00 WIB',
          location: 'Creative Hub Bandung',
          nextSession: 'Hari 1 — Audit Brand & Studio Practice',
          seats: '32 / 40 peserta',
          qrCode: 'BC-OFF-BDG-01',
          enrolled: true,
          attended: false,
          price: 650000
        },
        {
          id: 'b4',
          type: 'offline',
          title: 'Leadership & Career Readiness Camp',
          mentor: 'Dewi Lestari',
          schedule: 'Minggu, 24 Jan · 08:30 WIB',
          location: 'ICE Center Jakarta Selatan',
          nextSession: 'Hari 1 — Simulasi Pitch & Mentoring',
          seats: '21 / 35 peserta',
          qrCode: 'BC-OFF-JKT-02',
          enrolled: false,
          attended: false,
          price: 750000
        }
      ],
      mentors: [
        { id: 301, name: 'Rudi Yesaya', role: 'Staff Engineer', company: 'Google', expertise: 'Full-Stack, System Design', rating: 4.9, sessions: 142, rate: 250000 },
        { id: 302, name: 'Siti Rahayu', role: 'Lead Data Scientist', company: 'Tokopedia', expertise: 'Data Science, ML, AI', rating: 4.8, sessions: 98, rate: 225000 },
        { id: 303, name: 'Budi Santoso', role: 'Product Designer', company: 'Startup Edukasi', expertise: 'UI/UX, Flutter, Product', rating: 4.7, sessions: 86, rate: 175000 },
        { id: 304, name: 'Dewi Lestari', role: 'Principal SRE', company: 'Gojek', expertise: 'DevOps, Kubernetes, Cloud', rating: 4.9, sessions: 114, rate: 240000 }
      ],
      mentorBookings: [
        { id: 'BK-101', student: 'Rina Saputri', mentorId: 301, mentorName: 'Rudi Yesaya', topic: 'Review Portofolio Full-Stack', date: '29 Des 2026 · 19:00', status: 'pending' },
        { id: 'BK-102', student: 'Dimas Pratama', mentorId: 302, mentorName: 'Siti Rahayu', topic: 'Roadmap Data Analyst 2027', date: '30 Des 2026 · 20:00', status: 'accepted' }
      ],
      events: [
        { id: 'e1', title: 'Edu Creative Fest 2026 — Talent & Career Day', date: '10 Jan 2027', mode: 'Hybrid · Jakarta & Zoom', registered: true, quota: '420 / 500' },
        { id: 'e2', title: 'Webinar: Mengenal Potensi Lewat SIAP', date: '18 Jan 2027', mode: 'Online · Zoom', registered: false, quota: '215 / 300' },
        { id: 'e3', title: 'Demo Day Bootcamp Batch 12', date: '02 Feb 2027', mode: 'Offline · Bandung', registered: false, quota: '88 / 120' }
      ],
      forumPosts: [
        {
          id: 'p1',
          author: 'Rina Saputri',
          role: 'Student',
          tag: 'Karier',
          title: 'Tips membagi waktu antara bootcamp malam dan kerja penuh waktu?',
          body: 'Minggu ini mulai sesi API dan proyek akhir. Buat teman-teman yang lulus cohort sebelumnya, strategi belajar harian apa yang paling efektif?',
          votes: 18,
          voted: false,
          time: '2 jam lalu',
          replies: [
            { author: 'Rudi Yesaya', role: 'Mentor', text: 'Gunakan blok 45 menit setiap pagi untuk review rekaman dan fokus coding praktik di sesi malam.' },
            { author: 'Fajar Nugraha', role: 'Student', text: 'Checklist per chapter di halaman kursus sangat membantu memantau target mingguan.' }
          ]
        },
        {
          id: 'p2',
          author: 'Nadia Putri',
          role: 'Student',
          tag: 'SIAP',
          title: 'Hasil Psycho Geometric saya dominan Triangle + Square, cocoknya jalur mana?',
          body: 'Setelah mencoba tes di Platform SIAP, kombinasi saya berorientasi target sekaligus detail. Tertarik ke Product Management atau Data.',
          votes: 24,
          voted: true,
          time: '5 jam lalu',
          replies: [
            { author: 'Dr. Andini Putri', role: 'Mitra SIAP', text: 'Kombinasi itu kuat untuk peran Product Manager, Project Lead, maupun Business Analyst yang butuh ketegasan dan kerapian data.' }
          ]
        },
        {
          id: 'p3',
          author: 'Ahmad Fauzi',
          role: 'Mentor',
          tag: 'Laravel',
          title: 'Best practice memisahkan route subdomain utama & SIAP',
          body: 'Kami baru saja memisahkan 1langkah.com dan siap.1langkah.com agar portal B2B2C mitra sekolah tetap cepat dan terisolasi.',
          votes: 14,
          voted: false,
          time: '1 hari lalu',
          replies: []
        }
      ],
      achievements: [
        { id: 'a1', title: 'Langkah Pertama', desc: 'Menyelesaikan modul pertama di 1Langkah', unlocked: true, xp: 100 },
        { id: 'a2', title: 'Penjelajah Potensi', desc: 'Mencoba asesmen di Platform SIAP', unlocked: true, xp: 150 },
        { id: 'a3', title: 'Konsisten 7 Hari', desc: 'Belajar 7 hari berturut-turut', unlocked: true, xp: 200 },
        { id: 'a4', title: 'Lulusan Bootcamp', desc: 'Menyelesaikan seluruh chapter bootcamp', unlocked: false, xp: 500 }
      ],
      leaderboard: [
        { name: 'Fajar Nugraha', xp: 1890, level: 8 },
        { name: 'Nadia Putri', xp: 1620, level: 7 },
        { name: 'Rina Saputri', xp: 1240, level: 6 },
        { name: 'Dimas Pratama', xp: 1110, level: 5 }
      ],
      promos: [
        { id: 'PR-1', code: '1LANGKAH20', name: 'Diskon Pelajar 20%', channel: 'lms', type: 'percentage', value: 20, active: true, uses: 42 },
        { id: 'PR-2', code: 'HEMAT100K', name: 'Potongan Bootcamp Rp100.000', channel: 'lms', type: 'fixed', value: 100000, active: true, uses: 19 },
        { id: 'PR-3', code: 'SIAPEDUCREATIVEFEST2026', name: 'Voucher Edu Creative Fest 2026', channel: 'siap', type: 'percentage', value: 50, active: true, uses: 64 }
      ],
      payments: [
        { id: 'INV-2601', user: 'Rina Saputri', item: 'Full-Stack Web Development Bootcamp', amount: 639200, method: 'Xendit VA', status: 'verified', date: '24 Des 2026' },
        { id: 'INV-2602', user: 'Bagas Prakoso', item: 'Data Science & ML Masterclass', amount: 899000, method: 'Transfer Manual', status: 'pending', date: '26 Des 2026' },
        { id: 'INV-2603', user: 'Tari Melinda', item: 'SIAP Paket Lengkap + Super Finger', amount: 500000, method: 'QRIS', status: 'pending', date: '26 Des 2026' },
        { id: 'INV-2604', user: 'SMA Negeri 8 Bandung', item: 'Paket Unlimited Teacher 1 Tahun', amount: 4500000, method: 'Invoice Sekolah', status: 'verified', date: '20 Des 2026' }
      ],
      simAccounts: [
        { id: 'SIM-01', label: 'Booth Demo Jakarta', code: 'QR-SIM-JKT26', role: 'Student + SIAP Bypass', active: true },
        { id: 'SIM-02', label: 'Showcase Mitra Sekolah', code: 'QR-SIM-SCH26', role: 'Full SIAP Access', active: true }
      ],
      users: [
        { id: 1, name: 'Rina Saputri', email: 'rina.saputri@email.com', role: 'student', status: 'active' },
        { id: 2, name: 'Rudi Yesaya', email: 'rudi@1langkah.com', role: 'mentor', status: 'active' },
        { id: 3, name: 'Siti Rahayu', email: 'siti@1langkah.com', role: 'mentor', status: 'active' },
        { id: 4, name: 'Admin Operasional', email: 'admin@1langkah.com', role: 'admin', status: 'active' },
        { id: 5, name: 'Tim Keuangan', email: 'keuangan@1langkah.com', role: 'keuangan', status: 'active' },
        { id: 6, name: 'Tim Marketing', email: 'marketing@1langkah.com', role: 'marketing', status: 'active' }
      ],
      auditLogs: [
        { id: 'LOG-1', time: 'Hari ini, 18:40', actor: 'Mentor (Siti Rahayu)', action: 'Mengajukan kursus baru', target: 'AI Prompt Engineering untuk Kreator & UMKM' },
        { id: 'LOG-2', time: 'Hari ini, 17:15', actor: 'Pusat Admin', action: 'Membuat batch sekolah', target: 'SMA Negeri 8 Bandung (BLK-SMA8-2026)' },
        { id: 'LOG-3', time: 'Hari ini, 15:02', actor: 'Distributor Jawa Barat', action: 'Transfer 150 token', target: 'Klinik Psikologi Tumbuh' }
      ],
      // ── Platform SIAP B2C & v2.1 B2B2C Data ──
      siapPricing: {
        unlockPrice: 35000,
        normalUnlockPrice: 150000,
        superFingerPromo: 99000,
        superFingerNormal: 350000,
        bundlePrice: 500000
      },
      siapAssessments: [
        {
          slug: 'psycho-geometric',
          title: 'Psycho Geometric Test',
          subtitle: 'Eksplorasi 5 kecenderungan kepribadian & gaya belajarmu berbasis lima bentuk geometri.',
          questionCount: 6,
          fullQuestionCount: 25,
          durationMinutes: 5,
          unlockPrice: 35000,
          normalPrice: 150000,
          badge: '5 kecerdasan geometri',
          bg: '#FDF0EA',
          accent: '#B84323',
          categories: {
            square: {
              name: 'Square (Kotak)',
              symbol: '■',
              color: '#4783C8',
              label: 'Terstruktur • Teliti • Sistematis',
              description: 'Cenderung menyukai keteraturan, kejelasan, konsistensi, dan langkah yang terencana. Nyaman ketika tujuan, aturan, serta ekspektasi dijelaskan dengan rinci.',
              strengths: 'Teliti, terorganisasi, konsisten, dapat diandalkan, memperhatikan detail, dan kuat menjaga kualitas.',
              learningStyle: 'Gunakan agenda belajar, checklist, rangkuman bertingkat, dan tabel perbandingan. Pecah tugas besar menjadi tahapan kecil.',
              communication: 'Komunikasi jelas, spesifik, runtut, dan berbasis fakta.',
              career: 'Analis data pemula, Akuntansi/Keuangan, Administrasi, Quality Control, Perencanaan Operasional, Teknik.'
            },
            triangle: {
              name: 'Triangle (Segitiga)',
              symbol: '▲',
              color: '#DF2020',
              label: 'Berorientasi tujuan • Tegas • Penggerak',
              description: 'Berorientasi pada tujuan, hasil, tantangan, dan kemajuan. Menikmati kesempatan mengambil inisiatif, membuat keputusan, dan melihat dampak tindakan.',
              strengths: 'Berani mengambil inisiatif, fokus pada target, tegas, cepat bertindak, dan mampu menggerakkan orang menuju hasil.',
              learningStyle: 'Target yang menantang, pembelajaran berbasis proyek, studi kasus, kompetisi sehat, dan penerapan langsung.',
              communication: 'Langsung, ringkas, tegas, dan berorientasi keputusan.',
              career: 'Pengembangan bisnis, Manajemen proyek, Product Management, Kepemimpinan organisasi, Operasi.'
            },
            rectangle: {
              name: 'Rectangle (Persegi Panjang)',
              symbol: '▭',
              color: '#D18637',
              label: 'Eksploratif • Transisi • Mencari arah',
              description: 'Memahami fase transisi atau pencarian arah. Terbuka pada perubahan, sedang mencoba peran atau cara baru, dan menata ulang prioritas.',
              strengths: 'Terbuka pada perubahan, mau mencoba, adaptif, peka terhadap pengalaman baru, dan kaya perspektif.',
              learningStyle: 'Variasi metode, eksperimen belajar 1–2 minggu, portofolio, dan umpan balik berkala.',
              communication: 'Berikan waktu untuk merumuskan jawaban dan gunakan pertanyaan terbuka.',
              career: 'Riset eksploratif, Pengembangan konsep, Proyek lintas fungsi, Peran generalis tahap awal.'
            },
            circle: {
              name: 'Circle (Lingkaran)',
              symbol: '●',
              color: '#439D8A',
              label: 'Empatik • Kolaboratif • Harmonis',
              description: 'Menghargai hubungan, keharmonisan, kerja sama, dan kenyamanan emosional. Peka terhadap suasana tim dan kebutuhan orang lain.',
              strengths: 'Pendengar yang baik, empatik, komunikatif, menjaga keharmonisan, dan kuat membangun kolaborasi.',
              learningStyle: 'Diskusi kelompok, belajar bersama mentor, studi kasus manusia, dan suasana belajar yang suportif.',
              communication: 'Hangat, menghargai perasaan, kolaboratif, dan mendengarkan secara aktif.',
              career: 'Psikologi, HR/People Development, Pendidikan, Konseling, Layanan Pelanggan, Community Management.'
            },
            squiggle: {
              name: 'Squiggle (Zig-zag)',
              symbol: '〰',
              color: '#8065CF',
              label: 'Kreatif • Imajinatif • Inovatif',
              description: 'Berpikir di luar kebiasaan, penuh ide spontan, menyukai kebebasan berekspresi, dan cepat melihat peluang kreatif baru.',
              strengths: 'Kreatif, inovatif, penuh ide segar, fleksibel, berani bereksperimen, dan kuat dalam storytelling.',
              learningStyle: 'Mind-mapping visual, proyek kreatif, brainstorming, dan tantangan terbuka yang memberi ruang eksperimen.',
              communication: 'Ekspresif, inspiratif, penuh analogi, dan fokus pada gambaran besar.',
              career: 'Desain Produk, Creative Direction, Branding, Konten Kreator, Kewirausahaan Kreatif, Inovasi Produk.'
            }
          },
          questions: [
            {
              text: 'Saat memulai proyek kelompok baru, peran apa yang paling membuatmu nyaman?',
              options: [
                { label: 'Menyusun jadwal, checklist, dan pembagian tugas rapi', cat: 'square' },
                { label: 'Menentukan target utama dan memimpin pengambilan keputusan', cat: 'triangle' },
                { label: 'Mencoba beberapa peran dulu sambil melihat arah tim', cat: 'rectangle' },
                { label: 'Memastikan semua anggota nyaman dan saling mendengar', cat: 'circle' },
                { label: 'Melontarkan ide-ide unik dan konsep kreatif di luar kebiasaan', cat: 'squiggle' }
              ]
            },
            {
              text: 'Cara belajar seperti apa yang paling cepat membuatmu paham?',
              options: [
                { label: 'Catatan terstruktur, contoh konkret, dan langkah berurutan', cat: 'square' },
                { label: 'Langsung mengerjakan studi kasus yang menantang target', cat: 'triangle' },
                { label: 'Mencoba variasi metode sampai menemukan yang paling pas', cat: 'rectangle' },
                { label: 'Diskusi santai dan saling menjelaskan dengan teman', cat: 'circle' },
                { label: 'Mind-map visual dan bereksperimen lewat proyek kreatif', cat: 'squiggle' }
              ]
            },
            {
              text: 'Ketika menghadapi masalah mendadak, respons pertamamu adalah...',
              options: [
                { label: 'Mengumpulkan data detail lalu menganalisis akar masalah', cat: 'square' },
                { label: 'Memilih solusi paling cepat dan berdampak besar', cat: 'triangle' },
                { label: 'Meninjau ulang situasi karena masih ada banyak kemungkinan', cat: 'rectangle' },
                { label: 'Berdiskusi dengan pihak terkait agar keputusan tetap harmonis', cat: 'circle' },
                { label: 'Mencari sudut pandang baru yang belum terpikirkan orang lain', cat: 'squiggle' }
              ]
            },
            {
              text: 'Lingkungan kerja atau belajar yang ideal bagimu adalah...',
              options: [
                { label: 'Teratur, tenang, dengan standar kualitas yang jelas', cat: 'square' },
                { label: 'Kompetitif, cepat, dan menghargai pencapaian nyata', cat: 'triangle' },
                { label: 'Fleksibel karena saya masih mengeksplorasi minat terbaik', cat: 'rectangle' },
                { label: 'Hangat, suportif, dan penuh semangat kebersamaan', cat: 'circle' },
                { label: 'Dinamis, bebas berekspresi, dan tidak terlalu kaku aturan', cat: 'squiggle' }
              ]
            },
            {
              text: 'Hal yang paling sering diapresiasi orang lain darimu adalah...',
              options: [
                { label: 'Ketelitian dan konsistensi menyelesaikan detail', cat: 'square' },
                { label: 'Keberanian bertindak dan fokus mencapai hasil', cat: 'triangle' },
                { label: 'Keterbukaan mencoba hal baru saat situasi berubah', cat: 'rectangle' },
                { label: 'Empati dan kemampuan menenangkan suasana tim', cat: 'circle' },
                { label: 'Ide segar yang bikin proyek terasa hidup', cat: 'squiggle' }
              ]
            },
            {
              text: 'Jika diberi waktu bebas satu hari penuh, kegiatan mana yang paling menarik?',
              options: [
                { label: 'Merapikan rencana bulan depan, catatan, atau keuangan', cat: 'square' },
                { label: 'Menyelesaikan target penting yang sudah lama tertunda', cat: 'triangle' },
                { label: 'Mencoba hobi atau kelas singkat baru untuk eksplorasi', cat: 'rectangle' },
                { label: 'Menghabiskan waktu berkualitas dengan keluarga/sahabat', cat: 'circle' },
                { label: 'Membuat karya seni, desain, video, atau eksperimen seru', cat: 'squiggle' }
              ]
            }
          ]
        },
        {
          slug: 'multiple-intelligence',
          title: 'Multiple Intelligence Test',
          subtitle: 'Kenali 8 jenis kecerdasan majemuk untuk merancang gaya belajar dan arah karier terbaikmu.',
          questionCount: 8,
          fullQuestionCount: 40,
          durationMinutes: 10,
          unlockPrice: 35000,
          normalPrice: 150000,
          badge: '8 jenis kecerdasan',
          bg: '#F0EBFA',
          accent: '#7351A5',
          categories: {
            linguistic: { name: 'Linguistik (Bahasa)', symbol: 'Aa', color: '#7c3aed', description: 'Peka terhadap kata, tulisan, storytelling, dan komunikasi verbal.', career: 'Penulis, Jurnalis, Hukum, Public Speaking, Content Strategist.' },
            logical: { name: 'Logis-Matematis', symbol: '∑', color: '#2563eb', description: 'Kuat dalam pola, logika, angka, analisis data, dan pemecahan masalah.', career: 'Software Engineer, Data Scientist, Analis Keuangan, Peneliti.' },
            visual: { name: 'Visual-Spasial', symbol: '◈', color: '#db2777', description: 'Berpikir lewat gambar, ruang, warna, komposisi, dan desain.', career: 'UI/UX Designer, Arsitek, Ilustrator, Film & Creative Director.' },
            kinesthetic: { name: 'Kinestetik-Jasmani', symbol: '⚡', color: '#ea580c', description: 'Belajar optimal melalui gerak, praktik langsung, dan keterampilan fisik.', career: 'Atlet, Dokter Bedah, Kreator Kriya, Perfomer, Teknisi Ahli.' },
            musical: { name: 'Musikal', symbol: '♪', color: '#0891b2', description: 'Peka terhadap ritme, nada, melodi, dan struktur audio.', career: 'Komposer, Produser Audio, Sound Designer, Pendidik Musik.' },
            interpersonal: { name: 'Interpersonal', symbol: '◎', color: '#059669', description: 'Mudah memahami emosi, niat, dan dinamika interaksi orang lain.', career: 'HR, Psikolog, Guru, Manajer Komunitas, Pemimpin Tim.' },
            intrapersonal: { name: 'Intrapersonal', symbol: '◉', color: '#4f46e5', description: 'Sangat mengenal diri sendiri, nilai hidup, refleksi, dan motivasi batin.', career: 'Konselor, Coach, Peneliti, Founder Mandiri, Penulis Reflektif.' },
            naturalist: { name: 'Naturalis', symbol: '✿', color: '#16a34a', description: 'Peka terhadap alam, ekosistem, klasifikasi, dan pola lingkungan.', career: 'Biolog, Agritech, Lingkungan Hidup, Dokter Hewan, Pariwisata Alam.' }
          },
          questions: [
            { text: 'Saya mudah menjelaskan ide rumit lewat tulisan, cerita, atau presentasi lisan.', cat: 'linguistic' },
            { text: 'Saya senang memecahkan teka-teki logika, membaca grafik, atau menganalisis pola data.', cat: 'logical' },
            { text: 'Saya cepat memahami konsep bila disajikan dalam diagram, sketsa, atau visual menarik.', cat: 'visual' },
            { text: 'Saya lebih cepat belajar ketika langsung mempraktikkan dengan tangan dan gerakan tubuh.', cat: 'kinesthetic' },
            { text: 'Saya mudah mengingat melodi lagu dan peka terhadap ritme atau perubahan suara.', cat: 'musical' },
            { text: 'Teman sering curhat ke saya karena saya mudah memahami perasaan orang lain.', cat: 'interpersonal' },
            { text: 'Saya rutin melakukan refleksi diri untuk tahu kekuatan dan hal yang ingin diperbaiki.', cat: 'intrapersonal' },
            { text: 'Saya suka mengamati fenomena alam, tanaman, cuaca, atau isu keberlanjutan lingkungan.', cat: 'naturalist' }
          ]
        }
      ],
      siapAttempts: [
        {
          id: 'ATT-1001',
          participantName: 'Ahmad Rizky',
          activationCode: 'SIAP-USER-2026',
          assessmentSlug: 'psycho-geometric',
          assessmentTitle: 'Psycho Geometric Test',
          completedAt: '25 Des 2026 · 14:20',
          dominantKey: 'triangle',
          scores: { square: 22, triangle: 36, rectangle: 12, circle: 16, squiggle: 14 },
          isUnlocked: false,
          sharedWithParticipant: true,
          partnerId: 'TCH-TMBU',
          source: 'b2b'
        },
        {
          id: 'ATT-1002',
          participantName: 'Rina Saputri',
          activationCode: null,
          assessmentSlug: 'multiple-intelligence',
          assessmentTitle: 'Multiple Intelligence Test',
          completedAt: '24 Des 2026 · 10:05',
          dominantKey: 'logical',
          scores: { linguistic: 72, logical: 90, visual: 82, kinesthetic: 60, musical: 55, interpersonal: 78, intrapersonal: 80, naturalist: 64 },
          isUnlocked: true,
          sharedWithParticipant: true,
          partnerId: 'TCH-SMA8',
          source: 'b2c'
        }
      ],
      superFingerResult: null,
      // ── SIAP v2.1 B2B2C Hierarchy (from SiapB2bDemoSeeder.php) ──
      siapPartners: [
        {
          id: 'DIST-JB01',
          code: 'DIST-JB01',
          type: 'distributor',
          orgName: 'Distributor Jawa Barat',
          orgType: 'distributor',
          picName: 'Raka Pradana',
          email: 'dist@1langkah.com',
          city: 'Bandung',
          parentId: null,
          tokens: 1000,
          consumedTokens: 420,
          status: 'active',
          subscription: null
        },
        {
          id: 'DIST-BDG1',
          code: 'DIST-BDG1',
          type: 'distributor',
          orgName: 'Sub-Distributor Bandung',
          orgType: 'distributor',
          picName: 'Maya Lestari',
          email: 'subdist@1langkah.com',
          city: 'Bandung',
          parentId: 'DIST-JB01',
          tokens: 300,
          consumedTokens: 110,
          status: 'active',
          subscription: null
        },
        {
          id: 'TCH-SMA8',
          code: 'TCH-SMA8',
          type: 'teacher',
          orgName: 'SMA Negeri 8 Bandung',
          orgType: 'school',
          picName: 'Drs. Hendra Wijaya',
          email: 'sekolah@1langkah.com',
          city: 'Bandung',
          parentId: 'DIST-BDG1',
          tokens: 0,
          consumedTokens: 280,
          status: 'active',
          subscription: {
            packageName: 'Paket Unlimited Teacher 1 Tahun',
            expiresAt: '26 Des 2027'
          }
        },
        {
          id: 'TCH-TMBU',
          code: 'TCH-TMBU',
          type: 'teacher',
          orgName: 'Klinik Psikologi Tumbuh',
          orgType: 'psychologist',
          picName: 'Dr. Andini Putri',
          email: 'mitra@tumbuh.id',
          city: 'Jakarta Selatan',
          parentId: 'DIST-JB01',
          tokens: 250,
          consumedTokens: 64,
          status: 'active',
          subscription: null
        }
      ],
      siapPackages: [
        { id: 'PKG-1', name: 'Starter 100 Token', type: 'token', tokens: 100, price: 2500000, active: true },
        { id: 'PKG-2', name: 'Growth 500 Token', type: 'token', tokens: 500, price: 10000000, active: true },
        { id: 'PKG-3', name: 'Paket Unlimited Teacher 1 Tahun', type: 'subscription', tokens: 0, price: 4500000, active: true },
        { id: 'PKG-4', name: 'Paket Distributor Wilayah 1 Tahun', type: 'subscription', tokens: 0, price: 15000000, active: true }
      ],
      siapBulkBatches: [
        {
          id: 'BATCH-1',
          schoolName: 'SMA Negeri 8 Bandung',
          quantity: 3,
          unitPrice: 20000,
          status: 'paid',
          createdAt: '20 Des 2026',
          codes: [
            { code: 'BLK-SMA8-2026', used: false, usedBy: null },
            { code: 'BLK-SMA8-2027', used: true, usedBy: 'Rina Saputri' },
            { code: 'BLK-SMA8-2028', used: false, usedBy: null }
          ]
        }
      ],
      siapVouchers: [
        { id: 'VCH-1', code: 'FINAL19K', product: 'Psycho Geometric Full', finalPrice: 19000, used: 18, active: true },
        { id: 'VCH-2', code: 'FEST79K', product: 'Super Finger Promo', finalPrice: 79000, used: 31, active: true }
      ],
      siapParticipants: [
        { id: 'P-001', partnerId: 'TCH-TMBU', name: 'Ahmad Rizky', email: 'ahmad.rizky@email.com', activationCode: 'SIAP-USER-2026', status: 'invited' },
        { id: 'P-002', partnerId: 'TCH-TMBU', name: 'Salma Khairunnisa', email: 'salma@email.com', activationCode: 'SIAP-SLMA-2026', status: 'completed' },
        { id: 'P-003', partnerId: 'TCH-SMA8', name: 'Bima Aryo', email: 'bima@sman8.sch.id', activationCode: 'SIAP-SMA8-001', status: 'completed' },
        { id: 'P-004', partnerId: 'TCH-SMA8', name: 'Citra Kirana', email: 'citra@sman8.sch.id', activationCode: 'SIAP-SMA8-002', status: 'invited' }
      ],
      siapSessions: [
        {
          id: 'SES-1',
          code: 'SIAP-26-DEMO',
          partnerId: 'TCH-TMBU',
          title: 'Pemetaan Potensi Demo',
          assessmentSlug: 'psycho-geometric',
          assessmentTitle: 'Psycho Geometric Test',
          duration: 15,
          participantCount: 2,
          completedCount: 1,
          status: 'active',
          entitlement: 'token'
        },
        {
          id: 'SES-2',
          code: 'SIAP-SMA8-XII',
          partnerId: 'TCH-SMA8',
          title: 'Asesmen Penjurusan Kelas XII',
          assessmentSlug: 'multiple-intelligence',
          assessmentTitle: 'Multiple Intelligence Test',
          duration: 20,
          participantCount: 2,
          completedCount: 1,
          status: 'active',
          entitlement: 'unlimited'
        }
      ],
      siapTransactions: [
        { id: 'TRX-901', partner: 'Distributor Jawa Barat', item: 'Top-up 1.000 Token', amount: 18000000, status: 'paid', date: '12 Des 2026' },
        { id: 'TRX-902', partner: 'SMA Negeri 8 Bandung', item: 'Unlimited Teacher 1 Tahun', amount: 4500000, status: 'paid', date: '20 Des 2026' },
        { id: 'TRX-903', partner: 'Klinik Psikologi Tumbuh', item: 'Transfer 150 Token (Induk)', amount: 0, status: 'internal', date: '26 Des 2026' }
      ],
      activePartnerId: 'DIST-JB01',
      activeParticipantCode: 'SIAP-USER-2026'
    };
  };
})();
