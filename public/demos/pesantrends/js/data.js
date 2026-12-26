/* Pesantrends Demo — Complete Initial Seed Dataset (from Laravel Seeders & checklist.md) */
(function () {
    'use strict';

    window.PesantrendsDemo = window.PesantrendsDemo || {};
    var PD = window.PesantrendsDemo;

    PD.CATEGORY_GROUPS = {
        fasilitas: { label: 'Fasilitas', icon: 'building', categories: ['asrama', 'mosque', 'renovation', 'facilities'] },
        kesehatan: { label: 'Kesehatan', icon: 'heart-pulse', categories: ['medical', 'emergency'] },
        pendidikan: { label: 'Pendidikan', icon: 'book-open', categories: ['scholarship', 'equipment'] }
    };

    PD.CATEGORY_LABELS = {
        asrama: 'Perbaikan Asrama',
        scholarship: 'Beasiswa Santri',
        mosque: 'Renovasi Masjid',
        renovation: 'Renovasi Gedung',
        facilities: 'Peningkatan Fasilitas',
        equipment: 'Peralatan Belajar',
        medical: 'Bantuan Medis',
        emergency: 'Bantuan Darurat'
    };

    PD.STATUS_META = {
        draft: { label: 'Draf', color: 'info', badge: 'gray' },
        submitted: { label: 'Diajukan', color: 'info', badge: 'blue' },
        document_review: { label: 'Review Berkas', color: 'warning', badge: 'amber' },
        verified: { label: 'Terverifikasi', color: 'success', badge: 'green' },
        payment_pending: { label: 'Menunggu Bayar', color: 'warning', badge: 'amber' },
        paid: { label: 'Terbayar', color: 'success', badge: 'green' },
        completed: { label: 'Selesai', color: 'success', badge: 'green' },
        rejected: { label: 'Ditolak', color: 'danger', badge: 'red' },
        cancelled: { label: 'Dibatalkan', color: 'danger', badge: 'gray' }
    };

    PD.getCategoryGroup = function (category) {
        var keys = Object.keys(PD.CATEGORY_GROUPS);
        for (var i = 0; i < keys.length; i++) {
            if (PD.CATEGORY_GROUPS[keys[i]].categories.indexOf(category) !== -1) {
                return keys[i];
            }
        }
        return 'fasilitas';
    };

    PD.PERSONAS = {
        parent: {
            id: 2,
            role: 'parent',
            name: 'Bambang Sudirman',
            email: 'bambang.parent@example.com',
            phone: '081234567890',
            whatsapp: '081234567890'
        },
        admin: {
            id: 1,
            role: 'admin',
            name: 'Admin Pesantrends',
            email: 'admin@pesantrends.id',
            phone: '081122334455',
            whatsapp: '081122334455'
        }
    };

    PD.createInitialState = function () {
        var now = Date.now();
        var daysAgo = function (d) { return new Date(now - d * 86400000).toISOString(); };
        var hoursAgo = function (h) { return new Date(now - h * 3600000).toISOString(); };

        var schools = [
            {
                id: 1,
                name: 'Pesantren Modern Darussalam',
                slug: 'pesantren-modern-darussalam',
                type: 'Pesantren Modern',
                jenjang: ['SMP', 'SMA'],
                city: 'Bogor',
                province: 'Jawa Barat',
                address: 'Jl. K.H. Ahmad Dahlan No. 12, Bogor, Jawa Barat',
                latitude: -6.5971,
                longitude: 106.7990,
                whatsapp_e164: '+6281234567890',
                short_desc: 'Pesantren modern dengan kurikulum nasional dan pendidikan agama komprehensif.',
                description: "Pesantren Modern Darussalam adalah lembaga pendidikan Islam terkemuka yang memadukan kurikulum nasional dengan pendidikan agama yang komprehensif. Berdiri sejak 1985, kami telah mencetak ribuan alumni yang berhasil di berbagai bidang.\n\nDengan sistem asrama modern, pembinaan tahfidz intensif, serta pendekatan pendidikan yang seimbang antara dunia dan akhirat, Darussalam menjadi pilihan utama orang tua Muslim yang menginginkan pendidikan terbaik bagi putra-putrinya.",
                rating: 4.9,
                reviews_count: 312,
                students_count: 1240,
                teacher_ratio: '1:12',
                founded_year: 1985,
                is_boarding: true,
                registration_open: true,
                is_featured: true,
                accreditation: 'A',
                image: 'assets/images/schools/darussalam.jpg',
                badge: 'Pendaftaran Buka',
                tags: ['Tahfidz Quran', 'Pesantren Modern', 'Berasrama'],
                alumni_stats: {
                    'Lulus UN 100%': '100%',
                    'Diterima PTN': '85%',
                    'Hafiz 3 Juz': '120+ alumni',
                    'Beasiswa Luar Negeri': '23 alumni'
                },
                registration_fee: 250000,
                uang_pangkal: 7500000,
                spp_monthly: 1500000,
                asrama_monthly: 500000,
                seragam_fee: 1250000,
                ekskul_fee: 900000,
                study_tour_fee: 1100000,
                facilities: ['Masjid Utama', 'Asrama AC', 'Lab Komputer', 'Lapangan Olahraga', 'Perpustakaan Digital', 'Klinik Kesehatan', 'Kantin Halal', 'Studio Multimedia'],
                programs: ['Tahfidz Quran', 'Bahasa Arab', 'Kitab Kuning', 'STEM & Robotika Islam', 'Leadership & Dakwah'],
                achievements: [
                    { title: 'Juara 1 Olimpiade Matematika Nasional', year: 2024 },
                    { title: 'Peringkat 3 Nasional Tahfidz Quran', year: 2023 },
                    { title: 'Sekolah Terbaik Jawa Barat', year: 2022 }
                ]
            },
            {
                id: 2,
                name: 'SDIT Al-Hikmah',
                slug: 'sdit-al-hikmah',
                type: 'Sekolah Islam Terpadu',
                jenjang: ['SD'],
                city: 'Jakarta',
                province: 'DKI Jakarta',
                address: 'Jl. H. R. Rasuna Said No. 45, Jakarta Selatan, DKI Jakarta',
                latitude: -6.2295,
                longitude: 106.8320,
                whatsapp_e164: '+6281234567891',
                short_desc: 'Sekolah dasar Islam terpadu dengan program full day dan tahsin intensif.',
                description: "SDIT Al-Hikmah adalah sekolah dasar Islam terpadu berbasis full day school yang berkomitmen mencetak generasi Qurani, cerdas, dan berkarakter. Dengan rasio guru dan siswa yang ideal, setiap anak mendapat perhatian penuh dalam proses belajar.\n\nKurikulum memadukan Kurikulum Merdeka dengan penguatan pendidikan agama, tahsin-tahfidz, serta pengembangan karakter sejak dini.",
                rating: 4.8,
                reviews_count: 256,
                students_count: 320,
                teacher_ratio: '1:10',
                founded_year: 2005,
                is_boarding: false,
                registration_open: true,
                is_featured: true,
                accreditation: 'A',
                image: 'assets/images/schools/sdit-alhikmah.jpg',
                badge: 'Pendaftaran Buka',
                tags: ['Full Day', 'Tahfidz Quran', 'Sekolah Islam Terpadu'],
                alumni_stats: {
                    'Lanjut ke SMP Islam': '96%',
                    'Hafiz 3 Juz': '45+ alumni',
                    'Juara MTQ Kota': '8 kali'
                },
                registration_fee: 200000,
                uang_pangkal: 6000000,
                spp_monthly: 1200000,
                asrama_monthly: 0,
                seragam_fee: 950000,
                ekskul_fee: 700000,
                study_tour_fee: 850000,
                facilities: ['Masjid Sekolah', 'Ruang Seni', 'Lab IPA', 'Lapangan Bermain', 'Kantin Sehat', 'Perpustakaan'],
                programs: ['Tahfidz Quran', 'Digital Literacy Islam', 'Olahraga'],
                achievements: [
                    { title: 'Juara 1 Lomba Cipta Puisi Islami Tingkat Provinsi', year: 2024 },
                    { title: 'Sekolah Adiwiyata Mandiri', year: 2023 }
                ]
            },
            {
                id: 3,
                name: 'MA Unggulan Gontor Putri',
                slug: 'ma-unggulan-gontor-putri',
                type: 'Pesantren Modern',
                jenjang: ['SMA', 'Pesantren'],
                city: 'Ponorogo',
                province: 'Jawa Timur',
                address: 'Jl. Raya Siman KM. 4, Ponorogo, Jawa Timur',
                latitude: -7.8620,
                longitude: 111.4530,
                whatsapp_e164: '+6281234567892',
                short_desc: 'Madrasah Aliyah unggulan dengan bahasa Arab dan kitab kuning sebagai pilar utama.',
                description: "MA Unggulan Gontor Putri melanjutkan tradisi pendidikan pesantren dengan penekanan pada penguasaan bahasa Arab, Inggris, dan kitab kuning. Seluruh santri tinggal di asrama dengan pembinaan 24 jam.\n\nEkosistem keilmuan yang kondusif, tradisi berbahasa asing di lingkungan pesantren, serta kurikulum diniyah yang kuat menjadikan lulusannya siap melanjutkan studi ke universitas dalam dan luar negeri.",
                rating: 4.9,
                reviews_count: 428,
                students_count: 2100,
                teacher_ratio: '1:14',
                founded_year: 1976,
                is_boarding: true,
                registration_open: true,
                is_featured: true,
                accreditation: 'A',
                image: 'assets/images/schools/gontor-putri.jpg',
                badge: 'Pendaftaran Buka',
                tags: ['Bahasa Arab', 'Kitab Kuning', 'Berasrama'],
                alumni_stats: {
                    'Diterima PTN & PT Luar Negeri': '80%',
                    'Lulusan Tahfidz': '300+ alumni',
                    'Beasiswa Luar Negeri': '57 alumni'
                },
                registration_fee: 300000,
                uang_pangkal: 9000000,
                spp_monthly: 1800000,
                asrama_monthly: 650000,
                seragam_fee: 1400000,
                ekskul_fee: 1000000,
                study_tour_fee: 1500000,
                facilities: ['Masjid Utama', 'Asrama AC', 'Lab Komputer', 'Perpustakaan Digital', 'Klinik Kesehatan', 'Kantin Halal', 'Lapangan Olahraga'],
                programs: ['Bahasa Arab', 'Kitab Kuning', 'Leadership & Dakwah', 'Tahfidz Al-Quran 30 Juz'],
                achievements: [
                    { title: 'Juara Umum Musabaqah Tilawatil Quran Nasional', year: 2024 },
                    { title: 'Sekolah Berbudaya Lingkungan', year: 2023 },
                    { title: 'Kampus Terbaik Tata Kelola', year: 2022 }
                ]
            },
            {
                id: 4,
                name: 'SMPIT Nurul Fikri',
                slug: 'smpit-nurul-fikri',
                type: 'Sekolah Islam Terpadu',
                jenjang: ['SMP'],
                city: 'Depok',
                province: 'Jawa Barat',
                address: 'Jl. Kelapa Dua Raya No. 88, Depok, Jawa Barat',
                latitude: -6.3810,
                longitude: 106.8340,
                whatsapp_e164: '+6281234567893',
                short_desc: 'SMP Islam terpadu dengan penguatan STEM dan tahfidz pilihan.',
                description: "SMPIT Nurul Fikri menghadirkan pendidikan menengah Islam yang seimbang antara prestasi akademik dan penguatan iman. Program unggulan STEM & Robotika Islam menjadikan siswa terbiasa dengan teknologi tanpa kehilangan jati diri Muslim.\n\nLingkungan sekolah yang hijau dan teduh, didukung guru-guru profesional lulusan universitas ternama.",
                rating: 4.7,
                reviews_count: 198,
                students_count: 680,
                teacher_ratio: '1:13',
                founded_year: 2001,
                is_boarding: false,
                registration_open: true,
                is_featured: true,
                accreditation: 'A',
                image: 'assets/images/schools/smpit-nurulfikri.jpg',
                badge: 'Pendaftaran Buka',
                tags: ['SMPIT Unggulan', 'STEM & Robotika', 'Full Day'],
                alumni_stats: {
                    'Diterima SMA Unggulan': '92%',
                    'Juara Robotik Nasional': '3 kali'
                },
                registration_fee: 250000,
                uang_pangkal: 5500000,
                spp_monthly: 1600000,
                asrama_monthly: 0,
                seragam_fee: 1050000,
                ekskul_fee: 800000,
                study_tour_fee: 950000,
                facilities: ['Masjid Sekolah', 'Lab Komputer', 'Lab IPA', 'Lapangan Olahraga', 'Perpustakaan Digital', 'Kantin Halal', 'Ruang Seni'],
                programs: ['STEM & Robotika Islam', 'Tahfidz Quran', 'Digital Literacy Islam', 'Bahasa Arab'],
                achievements: [
                    { title: 'Juara 2 Robotic Competition Asia', year: 2024 },
                    { title: 'SMP Islam Terbaik Tingkat Kota', year: 2023 }
                ]
            },
            {
                id: 5,
                name: 'Pesantren Darussalam',
                slug: 'pesantren-darussalam',
                type: 'Pesantren Salafi',
                jenjang: ['SMP', 'SMA', 'Pesantren'],
                city: 'Bogor',
                province: 'Jawa Barat',
                address: 'Jl. Raya Cibinong KM. 3, Bogor, Jawa Barat',
                latitude: -6.5200,
                longitude: 106.8600,
                whatsapp_e164: '+6281234567894',
                short_desc: 'Pesantren salafi dengan sorogan kitab kuning dan tahfidz 30 juz.',
                description: "Pesantren Darussalam menghidupkan tradisi keilmuan salaf dengan metode sorogan, bandongan, dan musyawarah kitab kuning. Santri dibina langsung oleh asatidz bersanad dalam naungan kiai.\n\nProgram tahfidz 30 juz dengan target kelulusan sesuai kemampuan masing-masing santri, didukung suasana pesantren yang tenang dan jauh dari hiruk pikuk kota.",
                rating: 4.8,
                reviews_count: 175,
                students_count: 450,
                teacher_ratio: '1:9',
                founded_year: 1972,
                is_boarding: true,
                registration_open: false,
                is_featured: false,
                accreditation: 'A',
                image: 'assets/images/schools/darussalam-2.png',
                badge: null,
                tags: ['Tahfidz Quran', 'Kitab Kuning', 'Pesantren Salafi'],
                alumni_stats: {
                    'Hafiz 30 Juz': '60+ alumni',
                    'Melanjutkan ke Timur Tengah': '35 alumni'
                },
                registration_fee: 150000,
                uang_pangkal: 4000000,
                spp_monthly: 900000,
                asrama_monthly: 350000,
                seragam_fee: 750000,
                ekskul_fee: 450000,
                study_tour_fee: 600000,
                facilities: ['Masjid Utama', 'Perpustakaan', 'Klinik Kesehatan', 'Kantin Halal', 'Lapangan Olahraga'],
                programs: ['Tahfidz Al-Quran 30 Juz', 'Kitab Kuning', 'Bahasa Arab'],
                achievements: [
                    { title: 'Santri Terbaik Musabaqah Hifzil Quran Provinsi', year: 2024 }
                ]
            },
            {
                id: 6,
                name: 'SMPIT Al-Furqan Bandung',
                slug: 'smpit-al-furqan-bandung',
                type: 'Sekolah Islam Terpadu',
                jenjang: ['SMP'],
                city: 'Bandung',
                province: 'Jawa Barat',
                address: 'Jl. Buah Batu No. 210, Bandung, Jawa Barat',
                latitude: -6.9387,
                longitude: 107.6340,
                whatsapp_e164: '+6281234567895',
                short_desc: 'SMPIT dengan program bilingual dan Quran science integration.',
                description: "SMPIT Al-Furqan Bandung menggabungkan keunggulan akademik dengan kedalaman spiritual. Program bilingual dan Quran Science Integration menjadikan siswa mampu memahami sains melalui lensa wahyu.\n\nSekolah berada di lingkungan asri dengan konsep green school dan masjid sebagai pusat kegiatan.",
                rating: 4.6,
                reviews_count: 142,
                students_count: 200,
                teacher_ratio: '1:11',
                founded_year: 2010,
                is_boarding: false,
                registration_open: true,
                is_featured: false,
                accreditation: 'B',
                image: 'assets/images/schools/alfurqan.png',
                badge: null,
                tags: ['Bilingual', 'Quran Science', 'SMPIT'],
                alumni_stats: {
                    'Diterima SMA Favorit': '88%'
                },
                registration_fee: 200000,
                uang_pangkal: 5000000,
                spp_monthly: 1350000,
                asrama_monthly: 0,
                seragam_fee: 900000,
                ekskul_fee: 650000,
                study_tour_fee: 800000,
                facilities: ['Masjid Sekolah', 'Lab Komputer', 'Lab IPA', 'Kantin Sehat', 'Lapangan Bermain'],
                programs: ['Quran Science Integration', 'Bilingual', 'Digital Literacy Islam'],
                achievements: [
                    { title: 'Juara 1 Young Scientist Award Provinsi', year: 2024 }
                ]
            },
            {
                id: 7,
                name: 'SMA IT Al-Izzah',
                slug: 'sma-it-al-izzah',
                type: 'Sekolah Islam Terpadu',
                jenjang: ['SMA'],
                city: 'Surabaya',
                province: 'Jawa Timur',
                address: 'Jl. Darmo Permai No. 55, Surabaya, Jawa Timur',
                latitude: -7.2920,
                longitude: 112.7380,
                whatsapp_e164: '+6281234567896',
                short_desc: 'SMA Islam dengan program international class dan persiapan PTN.',
                description: "SMA IT Al-Izzah menawarkan international class dengan kurikulum Cambridge dipadukan kajian Islam. Penguatan bahasa Inggris dan Arab secara simultan membuka jalan ke universitas dunia.\n\nBimbingan intensif persiapan UTBK memastikan setiap siswa siap bersaing memasuki PTN impian.",
                rating: 4.7,
                reviews_count: 210,
                students_count: 180,
                teacher_ratio: '1:8',
                founded_year: 2008,
                is_boarding: true,
                registration_open: true,
                is_featured: false,
                accreditation: 'A',
                image: 'assets/images/schools/al-izzah.png',
                badge: 'Pendaftaran Buka',
                tags: ['Internasional', 'Bilingual', 'SMA Islam'],
                alumni_stats: {
                    'Diterima PTN': '90%',
                    'Beasiswa Luar Negeri': '19 alumni'
                },
                registration_fee: 300000,
                uang_pangkal: 8500000,
                spp_monthly: 1750000,
                asrama_monthly: 600000,
                seragam_fee: 1300000,
                ekskul_fee: 950000,
                study_tour_fee: 1800000,
                facilities: ['Masjid Sekolah', 'Asrama AC', 'Lab Komputer', 'Studio Multimedia', 'Perpustakaan Digital', 'Kantin Halal'],
                programs: ['Bilingual', 'Leadership & Dakwah', 'Digital Literacy Islam', 'STEM & Robotika Islam'],
                achievements: [
                    { title: 'Best Islamic School Award Jawa Timur', year: 2024 }
                ]
            },
            {
                id: 8,
                name: 'SDIT Insan Cendekia Amanah',
                slug: 'sdit-insan-cendekia-amanah',
                type: 'Sekolah Islam Terpadu',
                jenjang: ['SD'],
                city: 'Jakarta',
                province: 'DKI Jakarta',
                address: 'Jl. Pondok Aren Raya No. 17, Tangerang Selatan, Banten',
                latitude: -6.3230,
                longitude: 106.6840,
                whatsapp_e164: '+6281234567897',
                short_desc: 'SDIT kecil yang hangat dengan fokus tahsin dan karakter.',
                description: "SDIT Insan Cendekia Amanah mengusung konsep sekolah keluarga dengan jumlah siswa per kelas yang kecil. Setiap anak dibimbing tahsin hingga lancar membaca Al-Quran sebelum lulus.\n\nProgram karakter berbasis adab keseharian menjadikan anak-anak tumbuh santun dan mandiri.",
                rating: 4.8,
                reviews_count: 96,
                students_count: 90,
                teacher_ratio: '1:7',
                founded_year: 2015,
                is_boarding: false,
                registration_open: true,
                is_featured: false,
                accreditation: 'B',
                image: 'assets/images/schools/insan-cendekia.jpg',
                badge: null,
                tags: ['Full Day', 'Tahsin', 'Keluarga'],
                alumni_stats: {
                    'Lancar Tahsin': '100%'
                },
                registration_fee: 150000,
                uang_pangkal: 4500000,
                spp_monthly: 1100000,
                asrama_monthly: 0,
                seragam_fee: 800000,
                ekskul_fee: 500000,
                study_tour_fee: 650000,
                facilities: ['Masjid Sekolah', 'Lapangan Bermain', 'Kantin Sehat', 'Perpustakaan'],
                programs: ['Tahfidz Quran', 'Olahraga'],
                achievements: [
                    { title: 'Sekolah Ramah Anak Kota Tangerang Selatan', year: 2023 }
                ]
            }
        ];

        var heroSlides = [
            {
                eyebrow: 'Gerakan Bantu Pesantren',
                title_line_1: 'Bantu pesantren,',
                title_line_2: 'dukung para santri.',
                subtitle: 'Salurkan infak dan sedekah untuk pendidikan, kesehatan, dan tempat tinggal santri di Indonesia.',
                image: 'assets/images/schools/image.png',
                cta_label: 'Lihat Penggalangan Dana',
                cta_url: '#/bantu-pesantren'
            },
            {
                eyebrow: 'Gerakan Bantu Pesantren',
                title_line_1: 'Buku untuk santri,',
                title_line_2: 'bekal masa depan.',
                subtitle: 'Hadirkan perpustakaan dan sarana belajar yang layak bagi ribuan santri di Indonesia.',
                image: 'assets/images/schools/alfurqan.png',
                cta_label: 'Cari Pesantren',
                cta_url: '#/sekolah'
            },
            {
                eyebrow: 'Gerakan Bantu Pesantren',
                title_line_1: 'Santri sehat,',
                title_line_2: 'belajar lebih tenang.',
                subtitle: 'Dukung layanan kesehatan, gizi, dan fasilitas asrama yang nyaman untuk para santri.',
                image: 'assets/images/schools/insan-cendekia.jpg',
                cta_label: 'Bimbel Online',
                cta_url: '#/bimbel'
            }
        ];

        var campaigns = [
            {
                id: 1,
                school_id: 1,
                title: 'Renovasi Asrama Putri Pondok Pesantren Al-Munawwir',
                slug: 'renovasi-asrama-putri-al-munawwir',
                category: 'asrama',
                target_amount: 50000000,
                current_amount: 34250000,
                days_left: 24,
                is_featured: true,
                status: 'active',
                image: 'assets/images/masjid/renov1.jpg',
                start_date: daysAgo(32),
                description: "Pondok Pesantren Al-Munawwir membutuhkan bantuan untuk renovasi asrama putri yang sudah berusia lebih dari 30 tahun. Atap sudah bocor dan perlu diganti.\n\nDonasi Anda akan digunakan untuk:\n- Penggantian atap asrama\n- Pengecatan dinding\n- Perbaikan kamar mandi bersama\n- Penambahan ventilasi udara",
                fundRecipients: [
                    { name: 'Tahap 1: Pembelian Baja Ringan & Genteng', status: 'Tersalurkan', notes: 'Dana sebesar Rp15.000.000 telah disalurkan untuk pembelian material atap asrama putri.' },
                    { name: 'Tahap 2: Pengecatan & Sanitasi Kamar Mandi', status: 'Sedang Berjalan', notes: 'Menunggu pencairan tahap kedua untuk penyelesaian renovasi kamar mandi santriwati.' }
                ]
            },
            {
                id: 2,
                school_id: 2,
                title: "Beasiswa Santri Berprestasi TPQ Imam Syafi'i",
                slug: 'beasiswa-santri-berprestasi-imam-syafii',
                category: 'scholarship',
                target_amount: 25000000,
                current_amount: 19500000,
                days_left: 15,
                is_featured: true,
                status: 'active',
                image: 'assets/images/masjid/renov2.jpg',
                start_date: daysAgo(40),
                description: "Bantu anak-anak berprestasi di TPQ Imam Syafi'i untuk terus belajar mengaji dan menghafal Al-Quran.\n\nBeasiswa ini akan digunakan untuk:\n- Bantuan biaya SPP bulanan\n- Buku-buku bacaan Islam\n- Perlengkapan menghafal Al-Quran",
                fundRecipients: [
                    { name: 'Penyaluran Beasiswa Semester Ganjil', status: 'Tersalurkan', notes: 'Sebanyak 18 santri yatim & dhuafa telah menerima beasiswa SPP dan mushaf Al-Quran.' }
                ]
            },
            {
                id: 3,
                school_id: 3,
                title: "Renovasi Masjid Jami' Al-Ikhlas",
                slug: 'renovasi-masjid-jami-al-ikhlas',
                category: 'mosque',
                target_amount: 100000000,
                current_amount: 62000000,
                days_left: 48,
                is_featured: true,
                status: 'active',
                image: 'assets/images/masjid/renov3.jpg',
                start_date: daysAgo(21),
                description: "Masjid Jami' Al-Ikhlas yang digunakan oleh ratusan warga sekitar dan siswa memerlukan renovasi total.\n\nDana akan digunakan untuk:\n- Perbaikan struktur masjid\n- Sistem sound system\n- Pencahayaan LED\n- AC untuk ruang madrasah",
                fundRecipients: [
                    { name: 'Pekerjaan Struktur & Plafon Masjid', status: 'Tersalurkan', notes: 'Penguatan rangka plafon dan instalasi listrik utama selesai 65%.' }
                ]
            },
            {
                id: 4,
                school_id: 4,
                title: 'Peralatan Laboratorium Komputer',
                slug: 'peralatan-lab-komputer',
                category: 'equipment',
                target_amount: 30000000,
                current_amount: 12750000,
                days_left: 36,
                is_featured: false,
                status: 'active',
                image: 'assets/images/masjid/renov1.jpg',
                start_date: daysAgo(14),
                description: "SDIT Nurul Islam membutuhkan tambahan komputer untuk laboratorium agar siswa bisa belajar teknologi informasi.\n\nDonasi untuk:\n- 10 unit komputer baru\n- Printer laser\n- Software pendidikan",
                fundRecipients: []
            },
            {
                id: 5,
                school_id: 5,
                title: 'Bantuan Medis untuk Santri Yatim',
                slug: 'bantuan-medis-santri-yatim',
                category: 'medical',
                target_amount: 15000000,
                current_amount: 10800000,
                days_left: 11,
                is_featured: true,
                status: 'active',
                image: 'assets/images/masjid/renov2.jpg',
                start_date: daysAgo(27),
                description: "Yayasan memiliki puluhan santri yatim yang membutuhkan bantuan biaya kesehatan.\n\nDana akan digunakan untuk:\n- Check kesehatan rutin\n- Biaya obat-obatan\n- Penanganan darurat",
                fundRecipients: [
                    { name: 'Pemeriksaan Gigi & Kesehatan Umum', status: 'Tersalurkan', notes: '42 santri yatim telah menjalani pemeriksaan kesehatan berkala bersama klinik mitra.' }
                ]
            },
            {
                id: 6,
                school_id: 6,
                title: 'Peningkatan Fasilitas Perpustakaan',
                slug: 'peningkatan-fasilitas-perpustakaan',
                category: 'facilities',
                target_amount: 20000000,
                current_amount: 7400000,
                days_left: 52,
                is_featured: false,
                status: 'active',
                image: 'assets/images/masjid/renov3.jpg',
                start_date: daysAgo(9),
                description: "Perpustakaan MTS Yaa Bunayya membutuhkan rak buku baru dan koleksi buku Islam.\n\nDonasi untuk:\n- 5 rak buku baru\n- 200 buku Islam\n- Meja baca siswa",
                fundRecipients: []
            }
        ];

        var donations = [
            { id: 'DON-2026-101', campaign_id: 1, user_id: 2, donor_name: 'Bambang Sudirman', donor_email: 'bambang.parent@example.com', donor_phone: '081234567890', amount: 500000, donor_message: 'Semoga menjadi amal jariyah untuk keluarga kami.', status: 'paid', created_at: daysAgo(3) },
            { id: 'DON-2026-102', campaign_id: 1, user_id: null, donor_name: 'Hamba Allah', donor_email: 'anon@example.com', donor_phone: '', amount: 1500000, donor_message: 'Bismillah, berkah selalu untuk para santriwati.', status: 'paid', created_at: hoursAgo(18) },
            { id: 'DON-2026-103', campaign_id: 1, user_id: null, donor_name: 'Rina Marlina', donor_email: 'rina@example.com', donor_phone: '', amount: 250000, donor_message: 'Semoga renovasinya segera selesai sebelum musim hujan.', status: 'paid', created_at: daysAgo(1) },
            { id: 'DON-2026-104', campaign_id: 2, user_id: 2, donor_name: 'Bambang Sudirman', donor_email: 'bambang.parent@example.com', donor_phone: '081234567890', amount: 300000, donor_message: 'Semangat menghafal Al-Quran ya nak.', status: 'paid', created_at: daysAgo(7) },
            { id: 'DON-2026-105', campaign_id: 3, user_id: null, donor_name: 'Dr. Hendra Wijaya', donor_email: 'hendra@example.com', donor_phone: '', amount: 2500000, donor_message: 'Semoga masjidnya semakin makmur.', status: 'paid', created_at: daysAgo(2) },
            { id: 'DON-2026-106', campaign_id: 5, user_id: null, donor_name: 'Siti Nurhaliza', donor_email: 'siti@example.com', donor_phone: '', amount: 1000000, donor_message: 'Semoga adik-adik santri selalu diberi kesehatan.', status: 'paid', created_at: hoursAgo(8) }
        ];

        var mentors = [
            {
                id: 1,
                name: 'Ustadz Dr. H. Abdullah Faqih, M.Pd.I',
                slug: 'ustadz-abdullah-faqih',
                tagline: 'Ahli Tahfidz & Metodologi Pembelajaran Al-Quran',
                description: "Ustadz Abdullah Faqih adalah seorang ulama dan educator yang telah mengabdikan lebih dari 20 tahun dalam dunia pendidikan Islam. Lulusan Universitas Al-Azhar Kairo ini spesialis dalam metodologi pengajaran tahfidz Al-Quran yang efektif dan terukur.\n\nBeliau telah membantu ratusan santri melalui program tahfidz intensif dengan pendekatan yang menekankan pemahaman maknanya, bukan sekadar hapalan. Metodenya yang khas menggabungkan teknik tradisional sorogan dengan evaluasi modern berbasis teknologi.",
                expertise: ['Tahfidz Quran', 'Metodologi Pendidikan Islam', 'SMP', 'SMA'],
                price: 250000,
                whatsapp_number: '6281234567801',
                image: 'assets/images/ustad/1.jpg',
                gallery: [
                    { url: 'assets/images/ustad/1.jpg', type: 'Portofolio', caption: 'Sesi Pembinaan Tahfidz Intensif' },
                    { url: 'assets/images/articles/two-boys.png', type: 'Kegiatan', caption: 'Pendampingan Setoran Hafalan Santri' }
                ]
            },
            {
                id: 2,
                name: 'Ustadzah Dr. Nurul Hidayah, M.Si',
                slug: 'ustadzah-nurul-hidayah',
                tagline: 'Spesialis Bahasa Arab & Kitab Kuning',
                description: "Ustadzah Nurul Hidayah adalah alumni UIN Syarif Hidayatullah dan Magister Linguistik Arab dari Universitas Damascus. Dengan pengalaman mengajar lebih dari 15 tahun, beliau spesialis dalam pengajaran bahasa Arab praktis untuk komunikasi sehari-hari.\n\nPendekatannya yang interaktif dan kontekstual membuat siswa dapat terbiasa berbahasa Arab dalam waktu singkat.",
                expertise: ['Bahasa Arab', 'Kitab Kuning', 'SNBT', 'SMA'],
                price: 350000,
                whatsapp_number: '6281234567802',
                image: 'assets/images/ustad/2.jpg',
                gallery: [{ url: 'assets/images/ustad/2.jpg', type: 'Portofolio', caption: 'Ustadzah Dr. Nurul Hidayah, M.Si' }]
            },
            {
                id: 3,
                name: 'Ustadz H. Muhammad Rizki, Lc.',
                slug: 'ustadz-muhammad-rizki',
                tagline: 'Expert Matematika & Persiapan UTBK',
                description: "Ustadz Muhammad Rizki memiliki latar belakang pendidikan dari Universitas Al-Azhar dan Magister Pendidikan Matematika dari UPI Bandung. Beliau dikenal sebagai pengajar matematika yang mampu menjelaskan konsep kompleks dengan cara yang mudah dipahami.",
                expertise: ['Matematika', 'UTBK', 'SNBT', 'SMA'],
                price: 500000,
                whatsapp_number: '6281234567803',
                image: 'assets/images/ustad/3.jpg',
                gallery: [{ url: 'assets/images/ustad/3.jpg', type: 'Portofolio', caption: 'Ustadz H. Muhammad Rizki, Lc.' }]
            },
            {
                id: 4,
                name: 'Ustadz Dr. Ahmad Zainuri, M.Sc',
                slug: 'ustadz-ahmad-zainuri',
                tagline: 'Spesialis Sains & STEM Islam',
                description: "Ustadz Ahmad Zainuri menggabungkan keahlian di bidang sains dan pendidikan Islam. Dengan gelar Master of Science dari University of Edinburgh dan doktor dari Universitas Indonesia, beliau telah mengembangkan kurikulum STEM Islam yang unik.",
                expertise: ['Fisika', 'Kimia', 'STEM', 'SMP', 'SMA'],
                price: 350000,
                whatsapp_number: '6281234567804',
                image: 'assets/images/ustad/4.jpg',
                gallery: [{ url: 'assets/images/ustad/4.jpg', type: 'Portofolio', caption: 'Ustadz Dr. Ahmad Zainuri, M.Sc' }]
            },
            {
                id: 5,
                name: 'Ustadzah Hj. Fatimah Az-Zahra, S.Pd.I',
                slug: 'ustadzah-fatimah-az-zahra',
                tagline: 'Konsultan Pendidikan Anak & Tahsin Al-Quran',
                description: "Ustadzah Fatimah adalah konsultan pendidikan anak usia dini dan dasar yang telah berpengalaman lebih dari 18 tahun. Konsultasinya mencakup metode tahsin Al-Quran untuk anak-anak, pengembangan karakter, dan penyesuaian kurikulum pembelajaran di rumah.",
                expertise: ['Tahsin Quran', 'Bahasa Inggris', 'SD', 'SMP'],
                price: 200000,
                whatsapp_number: '6281234567805',
                image: 'assets/images/ustad/5.jpg',
                gallery: [{ url: 'assets/images/ustad/5.jpg', type: 'Portofolio', caption: 'Ustadzah Hj. Fatimah Az-Zahra, S.Pd.I' }]
            },
            {
                id: 6,
                name: 'Ustadz H. Basyirun, M.A',
                slug: 'ustadz-basyirun',
                tagline: 'Ahli Fiqih & Ushul Fiqih',
                description: "Ustadz Basyirun adalah ulama yang menguasai ilmu fiqih dan ushul fiqih. Dengan gelar Master of Arts dari Universitas Al-Azhar, beliau spesialis memberikan konsultasi hukum Islam sehari-hari dan persiapan ujian masuk lembaga pendidikan Islam.",
                expertise: ['Kitab Kuning', 'Fiqih', 'Bahasa Arab', 'SMA', 'Pesantren'],
                price: 300000,
                whatsapp_number: '6281234567806',
                image: 'assets/images/ustad/6.jpg',
                gallery: [{ url: 'assets/images/ustad/6.jpg', type: 'Portofolio', caption: 'Ustadz H. Basyirun, M.A' }]
            },
            {
                id: 7,
                name: 'Ustadzah Dr. Aisyah Rahman, S.H., M.H.',
                slug: 'ustadzah-aisyah-rahman',
                tagline: 'Spesialis Bahasa Inggris & Soft Skills Islami',
                description: "Ustadzah Aisyah menggabungkan latar belakang hukum Islam dan linguistik dalam mengajar bahasa Inggris. Dengan pengalaman tinggal dan mengajar di Inggris selama 5 tahun, beliau membimbing siswa menguasai bahasa Inggris akademik.",
                expertise: ['Bahasa Inggris', 'Bilingual', 'SNBP', 'SMA'],
                price: 400000,
                whatsapp_number: '6281234567807',
                image: 'assets/images/ustad/7.jpg',
                gallery: [{ url: 'assets/images/ustad/7.jpg', type: 'Portofolio', caption: 'Ustadzah Dr. Aisyah Rahman' }]
            },
            {
                id: 8,
                name: 'Ustadz H. Samsul Arifin, Lc., M.E.Sy.',
                slug: 'ustadz-samsul-arifin',
                tagline: 'Ahli Tajwid & Qiraat Sab’ah',
                description: "Ustadz Samsul Arifin adalah salah satu maestro tajwid dan qiraat di Indonesia. Dengan sanad yang bersambung, beliau menjadi rujukan dalam membaca Al-Quran dengan tartil serta tajwid teoritis dan praktis.",
                expertise: ['Tahfidz Quran', 'Tahsin', 'Bahasa Arab', 'Semua Jenjang'],
                price: 250000,
                whatsapp_number: '6281234567808',
                image: 'assets/images/ustad/8.jpg',
                gallery: [{ url: 'assets/images/ustad/8.jpg', type: 'Portofolio', caption: 'Ustadz H. Samsul Arifin' }]
            },
            {
                id: 9,
                name: 'Ustadz Dr. Yusuf Hamdani, M.Sc',
                slug: 'ustadz-yusuf-hamdani',
                tagline: 'Spesialis Biologi & Persiapan Kedokteran',
                description: "Dengan gelar Master of Science dari IPB University dan doktor dari Universitas Indonesia, Ustadz Yusuf spesialis mengajarkan biologi dengan pendekatan integratif untuk persiapan masuk fakultas kedokteran.",
                expertise: ['Biologi', 'UTBK', 'SNBT', 'SMA'],
                price: 500000,
                whatsapp_number: '6281234567809',
                image: 'assets/images/ustad/9.jpg',
                gallery: [{ url: 'assets/images/ustad/9.jpg', type: 'Portofolio', caption: 'Ustadz Dr. Yusuf Hamdani' }]
            },
            {
                id: 10,
                name: 'Ustadzah Laily Mahmudah, S.Psi., M.Psi',
                slug: 'ustadzah-laily-mahmudah',
                tagline: 'Psikolog Pendidikan & Konselor Remaja',
                description: "Ustadzah Laily adalah psikolog pendidikan yang membantu siswa mengatasi masalah belajar, motivasi, stres ujian, dan bimbingan karier berdasarkan nilai-nilai Islam.",
                expertise: ['Tahsin Quran', 'Bahasa Inggris', 'SD', 'SMP'],
                price: 150000,
                whatsapp_number: '6281234567810',
                image: 'assets/images/ustad/10.jpg',
                gallery: [{ url: 'assets/images/ustad/10.jpg', type: 'Portofolio', caption: 'Ustadzah Laily Mahmudah' }]
            }
        ];

        var mentorBookings = [
            {
                id: 'BMB-2026-001',
                mentor_id: 1,
                client_name: 'Bambang Sudirman',
                client_email: 'bambang.parent@example.com',
                client_whatsapp: '081234567890',
                amount: 250000,
                status: 'paid',
                created_at: daysAgo(5),
                paid_at: daysAgo(5)
            },
            {
                id: 'BMB-2026-002',
                mentor_id: 3,
                client_name: 'Dewi Rahmawati',
                client_email: 'dewi@example.com',
                client_whatsapp: '085711223344',
                amount: 500000,
                status: 'paid',
                created_at: daysAgo(2),
                paid_at: daysAgo(2)
            }
        ];

        var articles = [
            {
                id: 1,
                title: '5 Tips Memilih Pesantren yang Tepat untuk Buah Hati Anda',
                slug: '5-tips-memilih-pesantren-yang-tepat',
                category: 'Panduan Orang Tua',
                excerpt: 'Memilih pesantren bukan sekadar mencari yang paling terkenal. Berikut lima kunci memastikan pesantren tersebut cocok untuk perkembangan spiritual dan akademik anak Anda.',
                image: 'assets/images/articles/two-boys.png',
                read_minutes: 5,
                views: 12400,
                published_at: daysAgo(2),
                content: "Memilih pesantren adalah keputusan besar yang akan membentuk masa depan buah hati Anda. Bukan sekadar soal popularitas atau fasilitas mewah, tetapi kesesuaian antara nilai, metode pendidikan, dan kebutuhan anak.\n\n## 1. Kenali Kebutuhan Anak Terlebih Dahulu\n\nSetiap anak unik. Ada yang cocok dengan lingkungan kompetitif, ada yang butuh pendekatan personal. Perhatikan kesiapan emosional anak untuk tinggal jauh dari orang tua, kemandirian dasar, dan motivasinya sendiri untuk menuntut ilmu.\n\n## 2. Pelajari Kurikulum yang Digunakan\n\nPerhatikan keseimbangan antara pelajaran diniyah (agama) dan umum. Pesantren modern umumnya memadukan Kurikulum Merdeka dengan pendalaman kitab. Pastikan porsinya sesuai dengan harapan keluarga.\n\n## 3. Cek Kredibilitas Pengasuh dan Asatidz\n\nKiai dan asatidz adalah jantung pesantren. Telusuri latar belakang keilmuan mereka, sanad yang dimiliki, dan bagaimana mereka membina santri dalam keseharian.\n\n## 4. Kunjungi Langsung Lingkungan Pesantren\n\nFoto dan video tidak pernah cukup. Datanglah, rasakan suasana, lihat interaksi santri dengan ustadz, kebersihan asrama, dan aktivitas ibadah harian.\n\n## 5. Sesuaikan dengan Kemampuan Finansial\n\nPilih yang transparan soal biaya. Gunakan fitur kalkulator biaya Pesantrends untuk memperkirakan total pengeluaran setahun agar tidak ada beban tak terduga."
            },
            {
                id: 2,
                title: 'Perbedaan Pesantren Salafi, Modern, dan Terpadu: Mana yang Cocok?',
                slug: 'perbedaan-pesantren-salafi-modern-terpadu',
                category: 'Edukasi',
                excerpt: 'Tiga model pesantren ini memiliki pendekatan berbeda dalam memadukan pendidikan agama dan umum. Kenali perbedaannya agar tidak salah pilih.',
                image: 'assets/images/articles/architecture.jpg',
                read_minutes: 7,
                views: 9800,
                published_at: daysAgo(5),
                content: "Di Indonesia, orang tua sering dihadapkan pada tiga pilihan besar: pesantren salafi, pesantren modern, dan sekolah Islam terpadu. Ketiganya baik, tetapi memiliki karakter yang sangat berbeda.\n\n## Pesantren Salafi\n\nMenitikberatkan pada pemahaman kitab kuning dengan metode sorogan dan bandongan. Bahasa pengantar sehari-hari adalah bahasa Arab atau bahasa daerah.\n\n## Pesantren Modern\n\nMemadukan kurikulum pesantren dengan sekolah formal (SMP/SMA/MA), fasilitas asrama modern, dan penguatan bahasa asing. Santri mendapat ijazah formal sekaligus pendalaman diniyah.\n\n## Sekolah Islam Terpadu\n\nSekolah umum dengan penguatan nilai Islam, umumnya non-asrama (full day). Cocok untuk anak usia dini yang belum siap tinggal di asrama."
            },
            {
                id: 3,
                title: 'Biaya Sekolah Islam Swasta 2026: Panduan Lengkap & Realistis',
                slug: 'biaya-sekolah-islam-swasta-2026',
                category: 'Keuangan',
                excerpt: 'Investasi pendidikan Islam terbaik tidak harus menguras kantong. Berikut panduan merencanakan biaya pendidikan anak di sekolah Islam swasta.',
                image: 'assets/images/articles/girls-reading.png',
                read_minutes: 6,
                views: 15300,
                published_at: daysAgo(9),
                content: "Banyak orang tua mengira pendidikan Islam berkualitas selalu mahal. Faktanya, dengan perencanaan yang tepat, biaya tersebut bisa dikelola tanpa mengorbankan kebutuhan keluarga lain.\n\n## Komponen Biaya yang Sering Terlupakan\n\nSelain SPP bulanan, ada uang pangkal, seragam dan perlengkapan, biaya kegiatan ekstrakurikuler, hingga study tour tahunan. Total biaya tahun pertama bisa 30-50% lebih besar dari perkiraan awal.\n\n## Kisaran Realistis 2026\n\n- SDIT di kota besar: Rp1,1 - Rp2,5 juta/bulan\n- SMPIT/SMA Islam: Rp1,3 - Rp3 juta/bulan\n- Pesantren modern (termasuk asrama): Rp2 - Rp4,5 juta/bulan\n\n## Strategi Mengelola Biaya\n\n1. **Mulai dana pendidikan sejak dini** — setidaknya 12 bulan sebelum pendaftaran.\n2. **Manfaatkan diskon pembayaran tahunan** — banyak sekolah memberi potongan 5-10%.\n3. **Cari program beasiswa** — sebagian besar pesantren terkemuka punya beasiswa hafiz dan prestasi."
            },
            {
                id: 4,
                title: 'Kenali Tanda-Tanda Anak Siap Masuk Pesantren',
                slug: 'tanda-anak-siap-masuk-pesantren',
                category: 'Panduan Orang Tua',
                excerpt: 'Tidak semua anak siap untuk tinggal di pesantren. Berikut adalah indikator kesiapan emosional dan spiritual yang perlu diperhatikan.',
                image: 'assets/images/articles/female-students.jpg',
                read_minutes: 4,
                views: 7600,
                published_at: daysAgo(12),
                content: "Mengirim anak ke pesantren adalah ibadah sekaligus amanah besar. Berikut tanda-tanda anak sudah siap:\n\n## Kesiapan Emosional\n\n- Anak bisa merawat dirinya sendiri: mandi, menjaga kebersihan, mengelola barang pribadi.\n- Terbiasa tidur terpisah dari orang tua.\n- Bisa mengungkapkan perasaannya kepada orang dewasa selain orang tua.\n\n## Kesiapan Spiritual\n\n- Menyukai kegiatan ibadah, tidak sekadar patuh.\n- Punya motivasi sendiri untuk belajar agama."
            },
            {
                id: 5,
                title: 'Bagaimana Mempersiapkan Anak untuk Ujian Masuk Sekolah Islam?',
                slug: 'persiapan-ujian-masuk-sekolah-islam',
                category: 'Tips & Trik',
                excerpt: 'Ujian masuk SDIT, SMPIT, dan MA unggulan semakin kompetitif. Panduan persiapan intensif 3 bulan yang terbukti efektif.',
                image: 'assets/images/articles/bookstore.png',
                read_minutes: 8,
                views: 11200,
                published_at: daysAgo(16),
                content: "Sekolah Islam unggulan kini menjadi incaran banyak keluarga. Berikut peta persiapan yang bisa dilakukan orang tua:\n\n## Program Persiapan 3 Bulan\n\n**Bulan pertama — Fondasi:** rutinkan membaca Al-Quran dengan tajwid benar setiap ba'da maghrib, dan kerjakan latihan literasi-numerasi 30 menit per hari.\n\n**Bulan kedua — Pendalaman:** fokus pada hafalan surat pendek dan doa harian yang biasanya diujikan, tambah simulasi tes tertulis dua kali sepekan.\n\n**Bulan ketiga — Penyesuaian:** latihan wawancara dengan skenario umum dan atur jam tidur agar sesuai jadwal ujian."
            },
            {
                id: 6,
                title: 'Program Beasiswa di Sekolah Islam Terbaik Indonesia 2026',
                slug: 'program-beasiswa-sekolah-islam-2026',
                category: 'Keuangan',
                excerpt: 'Daftar beasiswa penuh dan parsial di pesantren dan sekolah Islam swasta terkemuka. Syarat pendaftaran dan tips lolos seleksi.',
                image: 'assets/images/articles/aerial.png',
                read_minutes: 7,
                views: 8900,
                published_at: daysAgo(21),
                content: "Keterbatasan finansial bukan penghalang mendapatkan pendidikan Islam terbaik. Berbagai pesantren dan sekolah Islam terkemuka membuka program beasiswa setiap tahun.\n\n## Jenis Beasiswa yang Umum Tersedia\n\n1. **Beasiswa hafiz** — penuh untuk penghafal 5-30 juz, umumnya di pesantren tahfidz.\n2. **Beasiswa prestasi** — akademik maupun non-akademik (olimpiade, MTQ, robotik).\n3. **Beasiswa dhuafa** — bagi keluarga prasejahtera bekerja sama dengan lembaga filantropi."
            },
            {
                id: 7,
                title: 'Pesantrends Luncurkan Fitur Perbandingan Real-Time Biaya Sekolah',
                slug: 'pesantrends-luncurkan-perbandingan-real-time',
                category: 'Berita',
                excerpt: 'Update terbaru Pesantrends.id memungkinkan orang tua membandingkan rincian biaya hingga 3 sekolah sekaligus dengan transparansi penuh.',
                image: 'assets/images/articles/greenhouse.jpg',
                read_minutes: 3,
                views: 4500,
                published_at: daysAgo(30),
                content: "Jakarta — Pesantrends.id resmi meluncurkan fitur perbandingan real-time biaya sekolah Islam. Kini orang tua dapat membandingkan rincian biaya hingga 3 sekolah sekaligus — dari uang pangkal, SPP bulanan, hingga biaya study tour — dalam satu tampilan.\n\nFitur perbandingan mencakup komponen biaya, fasilitas, program unggulan, hingga statistik alumni. Data diperbarui langsung dari pihak sekolah mitra yang telah diverifikasi."
            }
        ];

        var seoCities = [
            { name: 'Jakarta', slug: 'jakarta', meta_description: 'Temukan sekolah Islam dan pesantren terbaik di Jakarta. Pilihan sekolah berkualitas dengan fasilitas lengkap di ibu kota.' },
            { name: 'Yogyakarta', slug: 'yogyakarta', meta_description: 'Temukan sekolah Islam dan pesantren terbaik di Yogyakarta. Kota pelajar dengan pilihan pendidikan Islam berkualitas.' },
            { name: 'Bandung', slug: 'bandung', meta_description: 'Temukan sekolah Islam dan pesantren terbaik di Bandung. Pilihan sekolah dengan lingkungan yang sejuk dan berkualitas.' },
            { name: 'Surabaya', slug: 'surabaya', meta_description: 'Temukan sekolah Islam dan pesantren terbaik di Surabaya. Kota terbesar di Jawa Timur dengan pilihan pendidikan Islam lengkap.' },
            { name: 'Bogor', slug: 'bogor', meta_description: 'Temukan sekolah Islam dan pesantren terbaik di Bogor. Dekat Jakarta dengan lingkungan asri dan berkualitas.' },
            { name: 'Depok', slug: 'depok', meta_description: 'Temukan sekolah Islam dan pesantren terbaik di Depok. Pilihan sekolah berkualitas di kawasan metropolitan Jakarta.' },
            { name: 'Tangerang', slug: 'tangerang', meta_description: 'Temukan sekolah Islam dan pesantren terbaik di Tangerang. Pilihan pendidikan Islam berkualitas di Banten.' },
            { name: 'Semarang', slug: 'semarang', meta_description: 'Temukan sekolah Islam dan pesantren terbaik di Semarang. Kota Atlas dengan pilihan pendidikan Islam yang beragam.' }
        ];

        var applications = [
            {
                id: 'APP-2026-001',
                school_id: 1,
                user_id: 2,
                student_name: 'Ahmad Fathoni',
                student_nik: '3273012804100005',
                student_gender: 'Laki-laki',
                student_birth_place: 'Bandung',
                student_birth_date: '2012-05-15',
                student_address: 'Jl. Soekarno Hatta No. 45, RT 03/RW 08, Kel. Batununggal, Kota Bandung',
                previous_school: 'SDIT Al-Azhar Bandung',
                target_jenjang: 'SMP',
                parent_name: 'Bambang Sudirman',
                parent_email: 'bambang.parent@example.com',
                parent_phone: '081234567890',
                parent_whatsapp: '081234567890',
                notes: 'Mohon informasi terkait program akselerasi Tahfidz Al-Quran 30 Juz.',
                documents: ['Kartu_Keluarga_Fathoni.pdf', 'Akta_Kelahiran_Fathoni.pdf', 'Rapor_Semester_6.pdf', 'Pas_Foto_3x4.jpg'],
                status: 'paid',
                admin_note: 'Berkas lengkap dan pembayaran telah diterima.',
                created_at: daysAgo(6),
                payment: {
                    id: 'PAY-2026-001',
                    external_id: 'XND-INV-APP-2026-001',
                    provider: 'xendit',
                    payment_method: 'VA Bank Syariah Indonesia',
                    status: 'paid',
                    paid_at: daysAgo(4),
                    breakdown: {
                        biaya_pendaftaran: 250000,
                        spp_bulan_pertama: 1500000,
                        asrama_bulan_pertama: 500000
                    },
                    amount: 2250000
                }
            },
            {
                id: 'APP-2026-002',
                school_id: 3,
                user_id: null,
                student_name: 'Aisyah Putri Ramadhani',
                student_nik: '3578025409100002',
                student_gender: 'Perempuan',
                student_birth_place: 'Surabaya',
                student_birth_date: '2011-09-14',
                student_address: 'Jl. Dharmahusada Indah No. 18, Surabaya',
                previous_school: 'SMPIT Al-Uswah Surabaya',
                target_jenjang: 'SMA',
                parent_name: 'H. Rahmat Hidayat',
                parent_email: 'rahmat.hidayat@example.com',
                parent_phone: '081355667788',
                parent_whatsapp: '081355667788',
                notes: 'Siap mengikuti tes wawancara bahasa Arab.',
                documents: ['KK_Rahmat.pdf', 'Akta_Aisyah.pdf', 'Rapor_SMP.pdf'],
                status: 'submitted',
                admin_note: '',
                created_at: daysAgo(1),
                payment: {
                    id: 'PAY-2026-002',
                    external_id: 'XND-INV-APP-2026-002',
                    provider: 'xendit',
                    payment_method: 'Menunggu Pembayaran',
                    status: 'pending',
                    paid_at: null,
                    breakdown: {
                        biaya_pendaftaran: 300000,
                        spp_bulan_pertama: 1800000,
                        asrama_bulan_pertama: 650000
                    },
                    amount: 2750000
                }
            }
        ];

        var testimonials = [
            { name: 'Ibu Sari R.', role: 'Orang Tua Santri', rating: 5, status: 'Disetujui', quote: 'Alhamdulillah! Berhasil menemukan pesantren yang cocok untuk anak saya dalam 2 hari. Informasinya sangat lengkap dan terpercaya.' },
            { name: 'Bpk. Ahmad F.', role: 'Orang Tua Santri', rating: 5, status: 'Disetujui', quote: 'Fitur perbandingan biaya sangat membantu perencanaan keuangan keluarga kami. Tidak ada biaya tersembunyi!' },
            { name: 'Ibu Dewi M.', role: 'Orang Tua Santri', rating: 5, status: 'Disetujui', quote: 'Sebelumnya bingung harus mulai dari mana, sekarang semua informasi ada di satu tempat. Sangat rekomendasikan!' }
        ];

        return {
            version: 1,
            currentUser: PD.PERSONAS.parent, // Start signed in as demo parent so Dashboard & Onboarding feel alive immediately
            heroSlides: heroSlides,
            schools: schools,
            campaigns: campaigns,
            donations: donations,
            mentors: mentors,
            mentorBookings: mentorBookings,
            articles: articles,
            seoCities: seoCities,
            applications: applications,
            testimonials: testimonials,
            subscribers: [
                { email: 'orangtua.peduli@gmail.com', created_at: daysAgo(10) },
                { email: 'bambang.parent@example.com', created_at: daysAgo(5) }
            ],
            savedSchoolIds: [1, 3],
            compareIds: [1, 3],
            recentSchoolIds: [1, 2, 4],
            applicationDraft: null
        };
    };
})();
