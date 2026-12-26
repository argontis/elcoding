(function () {
  window.SIMKlinik = window.SIMKlinik || {};

  function isoToday(offsetDays) {
    var d = new Date();
    if (offsetDays) d.setDate(d.getDate() + offsetDays);
    var y = d.getFullYear();
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + day;
  }

  function isoDateTime(offsetDays, hhmm) {
    return isoToday(offsetDays) + 'T' + (hhmm || '09:30') + ':00';
  }

  var today = isoToday(0);
  var dMinus1 = isoToday(-1);
  var dMinus2 = isoToday(-2);
  var dMinus3 = isoToday(-3);
  var dMinus5 = isoToday(-5);

  window.SIMKlinik.SEED_DATA = {
    pengaturan: {
      id: 1,
      nama_klinik: 'Elrhea Clinic',
      alamat_klinik: 'Jl Bendo 3, Lempongsari, Gajahmungkur, Semarang, 50231',
      no_telepon_klinik: '(024) 8412-908',
      batas_diskon_karyawan: 20,
      footer_invoice: 'Terima kasih atas kunjungan Anda di Elrhea Clinic. Semoga lekas sembuh dan sehat selalu!'
    },

    pengguna: [
      { id: 1, nama_lengkap: 'Rina Kusuma', username: 'admin', password: 'password', role: 'admin', is_aktif: 1 },
      { id: 2, nama_lengkap: 'dr. Nadia Prameswari, Sp.DVE', username: 'dr.nadia', password: 'password', role: 'dokter', is_aktif: 1 },
      { id: 3, nama_lengkap: 'dr. Dimas Mahendra', username: 'dr.dimas', password: 'password', role: 'dokter', is_aktif: 1 },
      { id: 4, nama_lengkap: 'dr. Larasati Wijaya', username: 'dr.larasati', password: 'password', role: 'dokter', is_aktif: 1 },
      { id: 5, nama_lengkap: 'Siti Rahmawati', username: 'karyawan', password: 'password', role: 'karyawan', is_aktif: 1 },
      { id: 6, nama_lengkap: 'Budi Santoso', username: 'kasir', password: 'password', role: 'kasir', is_aktif: 1 },
      { id: 7, nama_lengkap: 'Dewi Lestari', username: 'dewi.lama', password: 'password', role: 'karyawan', is_aktif: 0 }
    ],

    spesialisasi: [
      { id: 1, nama_spesialisasi: 'Dermatologi & Estetika' },
      { id: 2, nama_spesialisasi: 'Dokter Umum' },
      { id: 3, nama_spesialisasi: 'Anti-Aging & Laser' },
      { id: 4, nama_spesialisasi: 'Konsultasi Kulit & Jerawat' }
    ],

    dokter: [
      { id: 1, id_pengguna: 2, nama_lengkap: 'dr. Nadia Prameswari, Sp.DVE', id_spesialisasi: 1, nama_spesialisasi: 'Dermatologi & Estetika', no_sip: '503/SIP.D/4421/SMG/2024', is_aktif: 1 },
      { id: 2, id_pengguna: 3, nama_lengkap: 'dr. Dimas Mahendra', id_spesialisasi: 2, nama_spesialisasi: 'Dokter Umum', no_sip: '503/SIP.D/4810/SMG/2024', is_aktif: 1 },
      { id: 3, id_pengguna: 4, nama_lengkap: 'dr. Larasati Wijaya', id_spesialisasi: 3, nama_spesialisasi: 'Anti-Aging & Laser', no_sip: '503/SIP.D/5102/SMG/2025', is_aktif: 1 }
    ],

    layanan: [
      { id: 1, nama_layanan: 'Facial Glow Hydrating', kategori: 'kecantikan', harga: 350000, durasi_menit: 60, is_aktif: 1 },
      { id: 2, nama_layanan: 'Chemical Peeling Acne', kategori: 'kecantikan', harga: 450000, durasi_menit: 45, is_aktif: 1 },
      { id: 3, nama_layanan: 'Laser Pico Rejuvenation', kategori: 'kecantikan', harga: 1250000, durasi_menit: 60, is_aktif: 1 },
      { id: 4, nama_layanan: 'Konsultasi Dokter Kulit', kategori: 'konsultasi', harga: 150000, durasi_menit: 20, is_aktif: 1 },
      { id: 5, nama_layanan: 'Konsultasi Dokter Umum', kategori: 'konsultasi', harga: 100000, durasi_menit: 15, is_aktif: 1 },
      { id: 6, nama_layanan: 'Injeksi Vitamin C Booster', kategori: 'medis', harga: 275000, durasi_menit: 20, is_aktif: 1 },
      { id: 7, nama_layanan: 'Microneedling Scar Therapy', kategori: 'medis', harga: 850000, durasi_menit: 60, is_aktif: 1 },
      { id: 8, nama_layanan: 'Skin Booster Hyaluronic', kategori: 'kecantikan', harga: 1850000, durasi_menit: 45, is_aktif: 1 },
      { id: 9, nama_layanan: 'Facial Detox Charcoal (Lama)', kategori: 'kecantikan', harga: 280000, durasi_menit: 50, is_aktif: 0 }
    ],

    produk: [
      { id: 1, nama_produk: 'Elrhea Brightening Serum 30ml', kategori: 'skincare', satuan: 'botol', harga_jual: 185000, stok: 24, stok_minimum: 5, is_aktif: 1 },
      { id: 2, nama_produk: 'Sunscreen SPF 50+ PA++++', kategori: 'skincare', satuan: 'tube', harga_jual: 145000, stok: 19, stok_minimum: 5, is_aktif: 1 },
      { id: 3, nama_produk: 'Gentle Facial Wash Amino', kategori: 'skincare', satuan: 'botol', harga_jual: 95000, stok: 32, stok_minimum: 8, is_aktif: 1 },
      { id: 4, nama_produk: 'Acne Spot Gel Clindamycin', kategori: 'obat', satuan: 'tube', harga_jual: 75000, stok: 14, stok_minimum: 5, is_aktif: 1 },
      { id: 5, nama_produk: 'Tretinoin Cream 0.05%', kategori: 'obat', satuan: 'tube', harga_jual: 88000, stok: 3, stok_minimum: 5, is_aktif: 1 },
      { id: 6, nama_produk: 'Soothing Centella Night Cream', kategori: 'skincare', satuan: 'pot', harga_jual: 165000, stok: 16, stok_minimum: 5, is_aktif: 1 },
      { id: 7, nama_produk: 'Vitamin E + Collagen Caps', kategori: 'suplemen', satuan: 'strip', harga_jual: 120000, stok: 4, stok_minimum: 6, is_aktif: 1 },
      { id: 8, nama_produk: 'Paracetamol 500mg', kategori: 'obat', satuan: 'strip', harga_jual: 15000, stok: 40, stok_minimum: 10, is_aktif: 1 },
      { id: 9, nama_produk: 'Sheet Mask Hydrating Aloe', kategori: 'lainnya', satuan: 'pcs', harga_jual: 35000, stok: 50, stok_minimum: 10, is_aktif: 1 },
      { id: 10, nama_produk: 'Toner Exfoliating AHA 5% (Lama)', kategori: 'skincare', satuan: 'botol', harga_jual: 110000, stok: 0, stok_minimum: 5, is_aktif: 0 }
    ],

    paket_layanan: [
      {
        id: 1,
        nama_paket: 'Paket Acne Clear 4x',
        id_layanan: 2,
        nama_layanan: 'Chemical Peeling Acne',
        harga_layanan: 450000,
        total_kunjungan: 4,
        sisa_kunjungan: 4,
        harga_total: 2480000,
        is_aktif: 1,
        produk: [
          { id_produk: 4, nama_produk: 'Acne Spot Gel Clindamycin', jumlah: 1, harga_satuan: 75000 },
          { id_produk: 3, nama_produk: 'Gentle Facial Wash Amino', jumlah: 1, harga_satuan: 95000 }
        ]
      },
      {
        id: 2,
        nama_paket: 'Paket Glow Bridal 3x',
        id_layanan: 1,
        nama_layanan: 'Facial Glow Hydrating',
        harga_layanan: 350000,
        total_kunjungan: 3,
        sisa_kunjungan: 3,
        harga_total: 2040000,
        is_aktif: 1,
        produk: [
          { id_produk: 1, nama_produk: 'Elrhea Brightening Serum 30ml', jumlah: 1, harga_satuan: 185000 },
          { id_produk: 2, nama_produk: 'Sunscreen SPF 50+ PA++++', jumlah: 1, harga_satuan: 145000 }
        ]
      },
      {
        id: 3,
        nama_paket: 'Paket Laser Rejuve 3x',
        id_layanan: 3,
        nama_layanan: 'Laser Pico Rejuvenation',
        harga_layanan: 1250000,
        total_kunjungan: 3,
        sisa_kunjungan: 3,
        harga_total: 4245000,
        is_aktif: 1,
        produk: [
          { id_produk: 6, nama_produk: 'Soothing Centella Night Cream', jumlah: 1, harga_satuan: 165000 }
        ]
      },
      {
        id: 4,
        nama_paket: 'Paket Basic Care (Lama)',
        id_layanan: 4,
        nama_layanan: 'Konsultasi Dokter Kulit',
        harga_layanan: 150000,
        total_kunjungan: 2,
        sisa_kunjungan: 2,
        harga_total: 490000,
        is_aktif: 0,
        produk: [
          { id_produk: 3, nama_produk: 'Gentle Facial Wash Amino', jumlah: 1, harga_satuan: 95000 }
        ]
      }
    ],

    jadwal: [
      { id: 1, id_dokter: 1, nama_dokter: 'dr. Nadia Prameswari, Sp.DVE', hari: 'senin', jam_mulai: '09:00', jam_selesai: '15:00', kuota: 16, is_aktif: 1 },
      { id: 2, id_dokter: 1, nama_dokter: 'dr. Nadia Prameswari, Sp.DVE', hari: 'rabu', jam_mulai: '09:00', jam_selesai: '16:00', kuota: 18, is_aktif: 1 },
      { id: 3, id_dokter: 1, nama_dokter: 'dr. Nadia Prameswari, Sp.DVE', hari: 'jumat', jam_mulai: '10:00', jam_selesai: '17:00', kuota: 16, is_aktif: 1 },
      { id: 4, id_dokter: 2, nama_dokter: 'dr. Dimas Mahendra', hari: 'selasa', jam_mulai: '08:30', jam_selesai: '14:30', kuota: 20, is_aktif: 1 },
      { id: 5, id_dokter: 2, nama_dokter: 'dr. Dimas Mahendra', hari: 'kamis', jam_mulai: '08:30', jam_selesai: '14:30', kuota: 20, is_aktif: 1 },
      { id: 6, id_dokter: 2, nama_dokter: 'dr. Dimas Mahendra', hari: 'sabtu', jam_mulai: '09:00', jam_selesai: '13:00', kuota: 14, is_aktif: 1 },
      { id: 7, id_dokter: 3, nama_dokter: 'dr. Larasati Wijaya', hari: 'senin', jam_mulai: '13:00', jam_selesai: '19:00', kuota: 12, is_aktif: 1 },
      { id: 8, id_dokter: 3, nama_dokter: 'dr. Larasati Wijaya', hari: 'kamis', jam_mulai: '12:00', jam_selesai: '18:00', kuota: 12, is_aktif: 1 }
    ],

    diagnosa: [
      { id: 1, kode_icd10: 'L70.0', nama_diagnosa: 'Acne vulgaris' },
      { id: 2, kode_icd10: 'L81.1', nama_diagnosa: 'Chloasma (Melasma)' },
      { id: 3, kode_icd10: 'L81.0', nama_diagnosa: 'Postinflammatory hyperpigmentation' },
      { id: 4, kode_icd10: 'L20.9', nama_diagnosa: 'Atopic dermatitis, unspecified' },
      { id: 5, kode_icd10: 'L30.9', nama_diagnosa: 'Dermatitis, unspecified' },
      { id: 6, kode_icd10: 'L21.9', nama_diagnosa: 'Seborrhoeic dermatitis, unspecified' },
      { id: 7, kode_icd10: 'L50.9', nama_diagnosa: 'Urticaria, unspecified' },
      { id: 8, kode_icd10: 'L65.9', nama_diagnosa: 'Nonscarring hair loss, unspecified' },
      { id: 9, kode_icd10: 'L90.5', nama_diagnosa: 'Scar conditions and fibrosis of skin' },
      { id: 10, kode_icd10: 'L71.9', nama_diagnosa: 'Rosacea, unspecified' },
      { id: 11, kode_icd10: 'B35.9', nama_diagnosa: 'Dermatophytosis, unspecified' },
      { id: 12, kode_icd10: 'J06.9', nama_diagnosa: 'Acute upper respiratory infection, unspecified' },
      { id: 13, kode_icd10: 'R51', nama_diagnosa: 'Headache' },
      { id: 14, kode_icd10: 'K30', nama_diagnosa: 'Functional dyspepsia' },
      { id: 15, kode_icd10: 'E55.9', nama_diagnosa: 'Vitamin D deficiency, unspecified' }
    ],

    pasien: [
      {
        id: 1, no_rekam_medis: 'RM-2026-0001', nik: '3374015204960002', nama_lengkap: 'Aulia Putri Maharani',
        tempat_lahir: 'Semarang', tanggal_lahir: '1996-04-12', jenis_kelamin: 'P',
        alamat: 'Jl Pandanaran No. 48, Semarang Tengah', no_telepon: '081229018812', no_whatsapp: '081229018812',
        golongan_darah: 'O', alergi: 'Tidak ada', catatan_kulit: 'Kulit kombinasi cenderung kering di area pipi'
      },
      {
        id: 2, no_rekam_medis: 'RM-2026-0002', nik: '3374026808920004', nama_lengkap: 'Clarissa Amanda Wijaya',
        tempat_lahir: 'Yogyakarta', tanggal_lahir: '1992-08-28', jenis_kelamin: 'P',
        alamat: 'Jl Sisingamangaraja No. 19, Candisari', no_telepon: '081392441109', no_whatsapp: '081392441109',
        golongan_darah: 'A', alergi: 'Parfum beralkohol tinggi', catatan_kulit: 'Sensitif kemerahan, bekas jerawat PIH'
      },
      {
        id: 3, no_rekam_medis: 'RM-2026-0003', nik: '3374051503890001', nama_lengkap: 'Raka Pratama Nugroho',
        tempat_lahir: 'Surabaya', tanggal_lahir: '1989-03-15', jenis_kelamin: 'L',
        alamat: 'Jl Setiabudi No. 112, Banyumanik', no_telepon: '085640219930', no_whatsapp: '085640219930',
        golongan_darah: 'B', alergi: 'Tidak ada', catatan_kulit: 'Berminyak berlebih di T-zone'
      },
      {
        id: 4, no_rekam_medis: 'RM-2026-0004', nik: '3374064911990003', nama_lengkap: 'Nabila Zahra Kinanti',
        tempat_lahir: 'Solo', tanggal_lahir: '1999-11-09', jenis_kelamin: 'P',
        alamat: 'Jl Telaga Bodas Raya No. 7, Gajahmungkur', no_telepon: '082136778801', no_whatsapp: '082136778801',
        golongan_darah: 'AB', alergi: 'Antibiotik golongan sulfa', catatan_kulit: 'Jerawat hormonal aktif (komedo & papul)'
      },
      {
        id: 5, no_rekam_medis: 'RM-2026-0005', nik: '3374036107850005', nama_lengkap: 'Maya Kusumawardhani',
        tempat_lahir: 'Semarang', tanggal_lahir: '1985-07-21', jenis_kelamin: 'P',
        alamat: 'Jl Diponegoro No. 23, Lempongsari', no_telepon: '081127890034', no_whatsapp: '081127890034',
        golongan_darah: 'O', alergi: 'Tidak ada', catatan_kulit: 'Flek melasma ringan di area tulang pipi'
      },
      {
        id: 6, no_rekam_medis: 'RM-2026-0006', nik: '3374082201940002', nama_lengkap: 'Fajar Ramadhan Putra',
        tempat_lahir: 'Bandung', tanggal_lahir: '1994-01-22', jenis_kelamin: 'L',
        alamat: 'Jl Tembalang Selatan II No. 14', no_telepon: '085727664512', no_whatsapp: '085727664512',
        golongan_darah: 'A', alergi: 'Debu & dingin', catatan_kulit: 'Normal'
      },
      {
        id: 7, no_rekam_medis: 'RM-2026-0007', nik: '3374045506970001', nama_lengkap: 'Intan Permatasari',
        tempat_lahir: 'Semarang', tanggal_lahir: '1997-06-15', jenis_kelamin: 'P',
        alamat: 'Jl Ahmad Yani No. 88, Karangkidul', no_telepon: '081228119044', no_whatsapp: '081228119044',
        golongan_darah: 'B', alergi: 'Tidak ada', catatan_kulit: 'Kusam dan dehidrasi ringan'
      },
      {
        id: 8, no_rekam_medis: 'RM-2026-0008', nik: '3374091409900003', nama_lengkap: 'Dionisius Aditya',
        tempat_lahir: 'Salatiga', tanggal_lahir: '1990-09-14', jenis_kelamin: 'L',
        alamat: 'Jl Sultan Agung No. 55, Semarang', no_telepon: '081325009182', no_whatsapp: '081325009182',
        golongan_darah: 'O', alergi: 'Tidak ada', catatan_kulit: 'Scar bekas jerawat ringan di pipi'
      }
    ],

    // 6 today's queue items demonstrating ALL workflow states!
    antrian: [
      {
        id: 1, no_antrian: 'A-001', tanggal: today, created_at: isoDateTime(0, '08:40'),
        id_pasien: 1, nama_pasien: 'Aulia Putri Maharani', no_rekam_medis: 'RM-2026-0001', no_whatsapp: '081229018812',
        id_dokter: 1, nama_dokter: 'dr. Nadia Prameswari, Sp.DVE',
        id_layanan: 1, nama_layanan: 'Facial Glow Hydrating',
        keluhan_utama: 'Kulit terasa kering dan kusam setelah perjalanan luar kota',
        jenis_kunjungan: 'lama', status: 'selesai', catatan: 'Sudah lunas QRIS',
        id_rme: 1, status_rme: 'final', id_paket: null, nama_paket: null, total_kunjungan: 0, sisa_kunjungan: 0, has_invoice: 1
      },
      {
        id: 2, no_antrian: 'A-002', tanggal: today, created_at: isoDateTime(0, '09:05'),
        id_pasien: 2, nama_pasien: 'Clarissa Amanda Wijaya', no_rekam_medis: 'RM-2026-0002', no_whatsapp: '081392441109',
        id_dokter: 3, nama_dokter: 'dr. Larasati Wijaya',
        id_layanan: 3, nama_layanan: 'Laser Pico Rejuvenation',
        keluhan_utama: 'Ingin mencerahkan noda hitam bekas jerawat di pipi kanan',
        jenis_kunjungan: 'kontrol', status: 'selesai', catatan: 'Invoice menunggu pembayaran di kasir',
        id_rme: 2, status_rme: 'final', id_paket: null, nama_paket: null, total_kunjungan: 0, sisa_kunjungan: 0, has_invoice: 1
      },
      {
        id: 3, no_antrian: 'A-003', tanggal: today, created_at: isoDateTime(0, '09:30'),
        id_pasien: 3, nama_pasien: 'Raka Pratama Nugroho', no_rekam_medis: 'RM-2026-0003', no_whatsapp: '085640219930',
        id_dokter: 1, nama_dokter: 'dr. Nadia Prameswari, Sp.DVE',
        id_layanan: 2, nama_layanan: 'Chemical Peeling Acne',
        keluhan_utama: 'Jerawat komedo berulang di area dahi dan hidung',
        jenis_kunjungan: 'baru', status: 'selesai', catatan: 'Obat siap diambil, invoice belum dibuat',
        id_rme: 3, status_rme: 'final', id_paket: null, nama_paket: null, total_kunjungan: 0, sisa_kunjungan: 0, has_invoice: 0
      },
      {
        id: 4, no_antrian: 'A-004', tanggal: today, created_at: isoDateTime(0, '09:50'),
        id_pasien: 4, nama_pasien: 'Nabila Zahra Kinanti', no_rekam_medis: 'RM-2026-0004', no_whatsapp: '082136778801',
        id_dokter: 1, nama_dokter: 'dr. Nadia Prameswari, Sp.DVE',
        id_layanan: 2, nama_layanan: 'Paket Acne Clear 4x',
        keluhan_utama: 'Kunjungan ke-1 paket perawatan jerawat intensif',
        jenis_kunjungan: 'kontrol', status: 'selesai', catatan: 'Paket multi-kunjungan aktif',
        id_rme: null, status_rme: null, id_paket: 1, nama_paket: 'Paket Acne Clear 4x', total_kunjungan: 4, sisa_kunjungan: 3, has_invoice: 1, last_visit_date: today
      },
      {
        id: 5, no_antrian: 'A-005', tanggal: today, created_at: isoDateTime(0, '10:15'),
        id_pasien: 5, nama_pasien: 'Maya Kusumawardhani', no_rekam_medis: 'RM-2026-0005', no_whatsapp: '081127890034',
        id_dokter: 1, nama_dokter: 'dr. Nadia Prameswari, Sp.DVE',
        id_layanan: 4, nama_layanan: 'Konsultasi Dokter Kulit',
        keluhan_utama: 'Flek hitam di pipi semakin terlihat saat terpapar matahari',
        jenis_kunjungan: 'baru', status: 'dipanggil', catatan: 'Sedang berada di ruang periksa 1',
        id_rme: null, status_rme: null, id_paket: null, nama_paket: null, total_kunjungan: 0, sisa_kunjungan: 0, has_invoice: 0
      },
      {
        id: 6, no_antrian: 'A-006', tanggal: today, created_at: isoDateTime(0, '10:35'),
        id_pasien: 6, nama_pasien: 'Fajar Ramadhan Putra', no_rekam_medis: 'RM-2026-0006', no_whatsapp: '085727664512',
        id_dokter: 2, nama_dokter: 'dr. Dimas Mahendra',
        id_layanan: 6, nama_layanan: 'Injeksi Vitamin C Booster',
        keluhan_utama: 'Badan terasa lelah dan ingin boost imunitas',
        jenis_kunjungan: 'lama', status: 'menunggu', catatan: '',
        id_rme: null, status_rme: null, id_paket: null, nama_paket: null, total_kunjungan: 0, sisa_kunjungan: 0, has_invoice: 0
      }
    ],

    rme: [
      {
        id: 1, id_pendaftaran: 1, id_pasien: 1, id_dokter: 1,
        nama_pasien: 'Aulia Putri Maharani', no_rekam_medis: 'RM-2026-0001', nama_dokter: 'dr. Nadia Prameswari, Sp.DVE',
        kode_diagnosa_utama: 'L30.9', nama_diagnosa_utama: 'Dermatitis, unspecified',
        kode_diagnosa_sekunder: '', nama_diagnosa_sekunder: '',
        subjektif: 'Pasien mengeluhkan kulit terasa kering, sedikit bersisik, dan kusam selama 1 minggu terakhir.',
        objektif: 'Kulit wajah dehidrasi ringan, tidak tampak eritema aktif maupun pustula.',
        assesment: 'Xerosis cutis ringan dengan gangguan skin barrier.',
        plan: 'Facial Glow Hydrating, edukasi penggunaan sunscreen rutin dan serum hidrasi.',
        kondisi_masuk: 'Baik, sadar penuh', kondisi_keluar: 'Baik, kulit tampak lembap',
        instruksi_tindak_lanjut: 'Hindari eksfoliasi 5 hari, ulangi pemakaian sunscreen tiap 3-4 jam.',
        status: 'final', updated_at: isoDateTime(0, '09:15'),
        tindakan: [
          { id: 1, id_layanan: 1, nama_layanan: 'Facial Glow Hydrating', harga_saat_itu: 350000, keterangan: 'Sesi standar 60 menit' }
        ],
        resep: {
          id: 1,
          items: [
            { id: 1, id_produk: 1, nama_produk: 'Elrhea Brightening Serum 30ml', jumlah: 1, dosis: '2-3 tetes', aturan_pakai: '2x sehari pagi & malam', keterangan: 'Oles merata', harga_jual: 185000, stok: 24 },
            { id: 2, id_produk: 2, nama_produk: 'Sunscreen SPF 50+ PA++++', jumlah: 1, dosis: '2 ruas jari', aturan_pakai: 'Pagi & ulang siang', keterangan: '', harga_jual: 145000, stok: 19 }
          ]
        }
      },
      {
        id: 2, id_pendaftaran: 2, id_pasien: 2, id_dokter: 3,
        nama_pasien: 'Clarissa Amanda Wijaya', no_rekam_medis: 'RM-2026-0002', nama_dokter: 'dr. Larasati Wijaya',
        kode_diagnosa_utama: 'L81.0', nama_diagnosa_utama: 'Postinflammatory hyperpigmentation',
        kode_diagnosa_sekunder: 'L70.0', nama_diagnosa_sekunder: 'Acne vulgaris',
        subjektif: 'Pasien ingin menghilangkan noda gelap bekas jerawat di area pipi kanan.',
        objektif: 'Tampak makula hiperpigmentasi multipel ringan pada regio bukal dekstra.',
        assesment: 'Post-inflammatory hyperpigmentation pasca acne.',
        plan: 'Laser Pico Rejuvenation 1 sesi, krim malam soothing centella.',
        kondisi_masuk: 'Baik', kondisi_keluar: 'Eritema ringan normal pasca laser',
        instruksi_tindak_lanjut: 'Kompres dingin bila terasa hangat, kontrol 3 minggu lagi.',
        status: 'final', updated_at: isoDateTime(0, '09:50'),
        tindakan: [
          { id: 2, id_layanan: 3, nama_layanan: 'Laser Pico Rejuvenation', harga_saat_itu: 1250000, keterangan: 'Energy gentle toning' }
        ],
        resep: {
          id: 2,
          items: [
            { id: 3, id_produk: 6, nama_produk: 'Soothing Centella Night Cream', jumlah: 1, dosis: 'Tipis merata', aturan_pakai: 'Malam hari selama 7 hari', keterangan: '', harga_jual: 165000, stok: 16 }
          ]
        }
      },
      {
        id: 3, id_pendaftaran: 3, id_pasien: 3, id_dokter: 1,
        nama_pasien: 'Raka Pratama Nugroho', no_rekam_medis: 'RM-2026-0003', nama_dokter: 'dr. Nadia Prameswari, Sp.DVE',
        kode_diagnosa_utama: 'L70.0', nama_diagnosa_utama: 'Acne vulgaris',
        kode_diagnosa_sekunder: '', nama_diagnosa_sekunder: '',
        subjektif: 'Komedo dan jerawat meradang ringan berulang di dahi dan hidung.',
        objektif: 'Komedo terbuka & tertutup pada T-zone, papul eritem 4 buah tanpa nodul.',
        assesment: 'Acne vulgaris derajat ringan.',
        plan: 'Chemical Peeling Acne, terapi topikal Clindamycin + Tretinoin malam.',
        kondisi_masuk: 'Baik', kondisi_keluar: 'Baik tanpa iritasi berat',
        instruksi_tindak_lanjut: 'Hentikan sementara bila kulit mengelupas hebat. Kontrol 2 minggu.',
        status: 'final', updated_at: isoDateTime(0, '10:05'),
        tindakan: [
          { id: 3, id_layanan: 2, nama_layanan: 'Chemical Peeling Acne', harga_saat_itu: 450000, keterangan: 'Salicylic acid 20%' }
        ],
        resep: {
          id: 3,
          items: [
            { id: 4, id_produk: 4, nama_produk: 'Acne Spot Gel Clindamycin', jumlah: 1, dosis: 'Oles tipis', aturan_pakai: '2x sehari pada jerawat aktif', keterangan: 'Sesudah cuci muka', harga_jual: 75000, stok: 14 },
            { id: 5, id_produk: 5, nama_produk: 'Tretinoin Cream 0.05%', jumlah: 1, dosis: 'Seukuran kacang polong', aturan_pakai: '1x sehari malam (selang-seling)', keterangan: 'Stok menipis!', harga_jual: 88000, stok: 3 }
          ]
        }
      }
    ],

    invoices: [
      {
        id: 1, no_invoice: 'INV-2026-0001', id_pendaftaran: 1, id_karyawan: 6,
        nama_pasien: 'Aulia Putri Maharani', no_rekam_medis: 'RM-2026-0001',
        alamat_pasien: 'Jl Pandanaran No. 48, Semarang Tengah', no_whatsapp: '081229018812',
        nama_dokter: 'dr. Nadia Prameswari, Sp.DVE', nama_karyawan: 'Budi Santoso',
        subtotal: 680000, diskon: 0, total: 680000, total_dibayar: 680000, status: 'lunas',
        created_at: isoDateTime(0, '09:20'),
        items: [
          { id: 1, jenis: 'tindakan', nama_item: 'Facial Glow Hydrating', qty: 1, harga_satuan: 350000, subtotal: 350000 },
          { id: 2, jenis: 'produk', nama_item: 'Elrhea Brightening Serum 30ml', qty: 1, harga_satuan: 185000, subtotal: 185000 },
          { id: 3, jenis: 'produk', nama_item: 'Sunscreen SPF 50+ PA++++', qty: 1, harga_satuan: 145000, subtotal: 145000 }
        ],
        pembayaran: [
          { id: 1, metode: 'qris', nominal: 680000, kembalian: 0, waktu_bayar: isoDateTime(0, '09:25'), nama_karyawan: 'Budi Santoso' }
        ]
      },
      {
        id: 2, no_invoice: 'INV-2026-0002', id_pendaftaran: 2, id_karyawan: 6,
        nama_pasien: 'Clarissa Amanda Wijaya', no_rekam_medis: 'RM-2026-0002',
        alamat_pasien: 'Jl Sisingamangaraja No. 19, Candisari', no_whatsapp: '081392441109',
        nama_dokter: 'dr. Larasati Wijaya', nama_karyawan: 'Budi Santoso',
        subtotal: 1415000, diskon: 0, total: 1415000, total_dibayar: 0, status: 'belum_bayar',
        created_at: isoDateTime(0, '09:58'),
        items: [
          { id: 4, jenis: 'tindakan', nama_item: 'Laser Pico Rejuvenation', qty: 1, harga_satuan: 1250000, subtotal: 1250000 },
          { id: 5, jenis: 'produk', nama_item: 'Soothing Centella Night Cream', qty: 1, harga_satuan: 165000, subtotal: 165000 }
        ],
        pembayaran: []
      },
      {
        id: 3, no_invoice: 'INV-2026-0003', id_pendaftaran: 4, id_karyawan: 6,
        nama_pasien: 'Nabila Zahra Kinanti', no_rekam_medis: 'RM-2026-0004',
        alamat_pasien: 'Jl Telaga Bodas Raya No. 7, Gajahmungkur', no_whatsapp: '082136778801',
        nama_dokter: 'dr. Nadia Prameswari, Sp.DVE', nama_karyawan: 'Budi Santoso',
        subtotal: 2480000, diskon: 180000, total: 2300000, total_dibayar: 2300000, status: 'lunas',
        created_at: isoDateTime(0, '10:02'),
        items: [
          { id: 6, jenis: 'layanan', nama_item: 'Paket Acne Clear 4x', qty: 1, harga_satuan: 2480000, subtotal: 2480000 }
        ],
        pembayaran: [
          { id: 2, metode: 'transfer', nominal: 1500000, kembalian: 0, waktu_bayar: isoDateTime(0, '10:04'), nama_karyawan: 'Budi Santoso' },
          { id: 3, metode: 'tunai', nominal: 800000, kembalian: 0, waktu_bayar: isoDateTime(0, '10:04'), nama_karyawan: 'Budi Santoso' }
        ]
      },
      // Historical invoices for rich monthly / range / doctor analytics
      {
        id: 4, no_invoice: 'INV-2026-0094', id_pendaftaran: null, id_karyawan: 6,
        nama_pasien: 'Intan Permatasari', no_rekam_medis: 'RM-2026-0007',
        alamat_pasien: 'Jl Ahmad Yani No. 88, Karangkidul', no_whatsapp: '081228119044',
        nama_dokter: 'dr. Nadia Prameswari, Sp.DVE', nama_karyawan: 'Budi Santoso',
        subtotal: 535000, diskon: 0, total: 535000, total_dibayar: 535000, status: 'lunas',
        created_at: dMinus1 + 'T11:20:00',
        items: [
          { id: 7, jenis: 'tindakan', nama_item: 'Facial Glow Hydrating', qty: 1, harga_satuan: 350000, subtotal: 350000 },
          { id: 8, jenis: 'produk', nama_item: 'Elrhea Brightening Serum 30ml', qty: 1, harga_satuan: 185000, subtotal: 185000 }
        ],
        pembayaran: [
          { id: 4, metode: 'qris', nominal: 535000, kembalian: 0, waktu_bayar: dMinus1 + 'T11:22:00', nama_karyawan: 'Budi Santoso' }
        ]
      },
      {
        id: 5, no_invoice: 'INV-2026-0091', id_pendaftaran: null, id_karyawan: 6,
        nama_pasien: 'Dionisius Aditya', no_rekam_medis: 'RM-2026-0008',
        alamat_pasien: 'Jl Sultan Agung No. 55, Semarang', no_whatsapp: '081325009182',
        nama_dokter: 'dr. Larasati Wijaya', nama_karyawan: 'Budi Santoso',
        subtotal: 995000, diskon: 50000, total: 945000, total_dibayar: 945000, status: 'lunas',
        created_at: dMinus2 + 'T14:15:00',
        items: [
          { id: 9, jenis: 'tindakan', nama_item: 'Microneedling Scar Therapy', qty: 1, harga_satuan: 850000, subtotal: 850000 },
          { id: 10, jenis: 'produk', nama_item: 'Sunscreen SPF 50+ PA++++', qty: 1, harga_satuan: 145000, subtotal: 145000 }
        ],
        pembayaran: [
          { id: 5, metode: 'debit', nominal: 945000, kembalian: 0, waktu_bayar: dMinus2 + 'T14:18:00', nama_karyawan: 'Budi Santoso' }
        ]
      },
      {
        id: 6, no_invoice: 'INV-2026-0088', id_pendaftaran: null, id_karyawan: 6,
        nama_pasien: 'Fajar Ramadhan Putra', no_rekam_medis: 'RM-2026-0006',
        alamat_pasien: 'Jl Tembalang Selatan II No. 14', no_whatsapp: '085727664512',
        nama_dokter: 'dr. Dimas Mahendra', nama_karyawan: 'Budi Santoso',
        subtotal: 395000, diskon: 0, total: 395000, total_dibayar: 395000, status: 'lunas',
        created_at: dMinus3 + 'T10:40:00',
        items: [
          { id: 11, jenis: 'tindakan', nama_item: 'Injeksi Vitamin C Booster', qty: 1, harga_satuan: 275000, subtotal: 275000 },
          { id: 12, jenis: 'produk', nama_item: 'Vitamin E + Collagen Caps', qty: 1, harga_satuan: 120000, subtotal: 120000 }
        ],
        pembayaran: [
          { id: 6, metode: 'tunai', nominal: 400000, kembalian: 5000, waktu_bayar: dMinus3 + 'T10:42:00', nama_karyawan: 'Budi Santoso' }
        ]
      },
      {
        id: 7, no_invoice: 'INV-2026-0084', id_pendaftaran: null, id_karyawan: 6,
        nama_pasien: 'Maya Kusumawardhani', no_rekam_medis: 'RM-2026-0005',
        alamat_pasien: 'Jl Diponegoro No. 23, Lempongsari', no_whatsapp: '081127890034',
        nama_dokter: 'dr. Larasati Wijaya', nama_karyawan: 'Budi Santoso',
        subtotal: 1850000, diskon: 0, total: 1850000, total_dibayar: 1850000, status: 'lunas',
        created_at: dMinus5 + 'T16:10:00',
        items: [
          { id: 13, jenis: 'tindakan', nama_item: 'Skin Booster Hyaluronic', qty: 1, harga_satuan: 1850000, subtotal: 1850000 }
        ],
        pembayaran: [
          { id: 7, metode: 'transfer', nominal: 1850000, kembalian: 0, waktu_bayar: dMinus5 + 'T16:14:00', nama_karyawan: 'Budi Santoso' }
        ]
      }
    ],

    followup: [
      {
        id: 1, id_pasien: 1, nama_pasien: 'Aulia Putri Maharani', no_whatsapp: '081229018812',
        jenis: 'pascakunjungan', status: 'terkirim', tanggal_kirim: isoDateTime(0, '10:00'),
        pesan: 'Halo Aulia Putri Maharani, terima kasih telah mengunjungi Elrhea Clinic. Semoga lekas sembuh! Jika ada keluhan, jangan ragu untuk menghubungi kami.'
      },
      {
        id: 2, id_pasien: 2, nama_pasien: 'Clarissa Amanda Wijaya', no_whatsapp: '081392441109',
        jenis: 'kontrol', status: 'menunggu', tanggal_kirim: null,
        pesan: 'Halo Clarissa Amanda Wijaya, ini pengingat dari Elrhea Clinic. Sudah waktunya untuk kontrol ulang pasca Laser Pico. Silakan buat janji kunjungan kembali. Terima kasih.'
      },
      {
        id: 3, id_pasien: 4, nama_pasien: 'Nabila Zahra Kinanti', no_whatsapp: '082136778801',
        jenis: 'pengingat', status: 'menunggu', tanggal_kirim: null,
        pesan: 'Halo Nabila Zahra Kinanti, ini pengingat dari Elrhea Clinic. Sesi ke-2 Paket Acne Clear 4x Anda dijadwalkan minggu depan. Mohon hadir tepat waktu. Terima kasih.'
      },
      {
        id: 4, id_pasien: 5, nama_pasien: 'Maya Kusumawardhani', no_whatsapp: '081127890034',
        jenis: 'konfirmasi', status: 'terkirim', tanggal_kirim: isoDateTime(-1, '15:20'),
        pesan: 'Halo Maya Kusumawardhani, ini dari Elrhea Clinic. Kami ingin mengkonfirmasi jadwal kunjungan Anda. Mohon konfirmasi ketersediaan Anda. Terima kasih.'
      }
    ]
  };
})();
