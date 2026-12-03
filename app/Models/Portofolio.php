<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Portofolio extends Model
{
    protected $guarded = [];

    public const REMOVED_TITLES = [
        'Film Islami Kemenag',
        'TOSTEM Prima Cipta',
        'Tutur Bangsa',
    ];

    public const DEFAULT_CATEGORIES = [
        ['name' => 'Platform Edukasi', 'color' => 'blue'],
        ['name' => 'Sistem Informasi Klinik', 'color' => 'emerald'],
    ];

    public const FEATURED_PORTFOLIOS = [
        [
            'title' => '1Langkah',
            'category' => 'Platform Edukasi',
            'client' => '1Langkah',
            'url' => 'https://www.1langkah.com',
            'date' => '2026-12-01',
            'image_path' => 'gambar/portofolio/1langkah.png',
            'content' => '<p><strong>1Langkah</strong> adalah platform pembelajaran berbasis web untuk mengelola dan mengikuti kursus, bootcamp online maupun offline, event, kuis, mentor, serta asesmen psikologi dalam satu aplikasi berbasis <strong>Laravel 12</strong>. Aplikasi ini menyediakan pengalaman belajar terpadu bagi siswa, pengelolaan konten untuk admin dan mentor, serta dashboard operasional bagi tim keuangan dan marketing.</p>'
                . '<h3>Fitur Utama</h3>'
                . '<ul>'
                . '<li>Katalog kursus, bootcamp online/offline, mentor, dan event lengkap dengan materi bab serta video berpelacakan progres.</li>'
                . '<li>Registrasi, login, pengelolaan profil pengguna, dan autentikasi Google OAuth melalui Laravel Socialite.</li>'
                . '<li>Manajemen bootcamp terpadu: pendaftaran, jadwal sesi, absensi QR Code, hingga penerbitan sertifikat.</li>'
                . '<li>Kuis dan tes dengan riwayat percobaan serta hasil, sistem asesmen psikologi SIAP, dan simulasi interaktif Super Finger (MediaPipe &amp; OpenCV.js).</li>'
                . '<li>Forum komunitas, voting diskusi, portofolio publik, pencapaian, serta sistem gamifikasi (XP, level, reward, leaderboard, dan notifikasi).</li>'
                . '<li>Kode promo, verifikasi pembayaran, dan integrasi payment gateway Xendit beserta webhook otomatis.</li>'
                . '<li>Dashboard berbasis 6 peran (<code>student</code>, <code>mentor</code>, <code>marketing</code>, <code>keuangan</code>, <code>admin</code>, <code>superadmin</code>) dengan dukungan antarmuka bahasa Indonesia dan Inggris.</li>'
                . '</ul>'
                . '<h3>Teknologi</h3>'
                . '<p>PHP 8.2+, Laravel 12, Blade Components, Tailwind CSS 4, Vite 7, Laravel Socialite, Intervention Image, QR Code, GSAP, MediaPipe, OpenCV.js, Xendit, PHPUnit, dan MySQL/SQLite.</p>',
        ],
        [
            'title' => 'Pesantrends',
            'category' => 'Platform Edukasi',
            'client' => 'Pesantrends',
            'url' => 'https://pesantrends.com/',
            'date' => '2026-12-01',
            'image_path' => 'gambar/portofolio/pesantrends.png',
            'content' => '<p><strong>Pesantrends</strong> adalah platform pencarian dan edukasi berbasis <strong>Laravel 13</strong> untuk sekolah Islam dan pesantren di Indonesia. Platform ini membantu orang tua mencari serta membandingkan lembaga pendidikan, menghitung estimasi biaya pendidikan, mengajukan pendaftaran sekolah, mendukung kampanye donasi, dan menemukan tutor bimbingan belajar online melalui situs publik serta panel administrasi <strong>Filament 5</strong>.</p>'
                . '<h3>Fitur Utama</h3>'
                . '<ul>'
                . '<li>Pencarian dan filter sekolah/pesantren berdasarkan nama, kota, provinsi, jenjang, jenis lembaga, rating, biaya, popularitas, status asrama, dan peta lokasi (Leaflet).</li>'
                . '<li>Profil sekolah mendetail (fasilitas, program, prestasi, galeri foto, rincian biaya) serta matriks perbandingan hingga 3 lembaga secara berdampingan.</li>'
                . '<li>Kalkulator estimasi biaya pendidikan tahun pertama, artikel edukasi, serta halaman SEO rekomendasi sekolah dan pesantren per kota.</li>'
                . '<li>Dashboard orang tua untuk menyimpan sekolah favorit, mengajukan pendaftaran siswa dengan unggah dokumen serta pembayaran, dan tautan unduhan PDF bertanda tangan.</li>'
                . '<li>Kampanye donasi untuk pesantren serta katalog dan pemesanan tutor bimbingan belajar online dengan integrasi pembayaran Xendit.</li>'
                . '<li>Panel administrasi Filament 5 (<code>/admin</code>) untuk pengelolaan sekolah, pendaftaran, pembayaran, kampanye donasi, mentor, subscriber, artikel, dan SEO kota.</li>'
                . '</ul>'
                . '<h3>Teknologi</h3>'
                . '<p>PHP 8.3+, Laravel 13, Filament 5, Livewire 4, Blade, Tailwind CSS 4, Vite, Spatie Laravel Permission, Xendit, Leaflet, SQLite, dan PHPUnit 12.</p>',
        ],
        [
            'title' => 'Elrhea Clinic',
            'category' => 'Sistem Informasi Klinik',
            'client' => 'Elrhea Clinic',
            'url' => null,
            'date' => '2026-12-03',
            'image_path' => 'gambar/portofolio/elrhea-clinic.png',
            'content' => '<p><strong>Elrhea Clinic (SIMKlinik)</strong> adalah aplikasi Sistem Informasi Manajemen Klinik berbasis <strong>Laravel 13</strong> untuk mengelola seluruh alur pelayanan klinik secara terintegrasi—mulai dari pendaftaran pasien, pengaturan antrian, pemeriksaan, Rekam Medis Elektronik (RME), resep, tagihan dan pembayaran kasir, hingga laporan operasional klinik.</p>'
                . '<h3>Fitur Utama</h3>'
                . '<ul>'
                . '<li>Autentikasi berbasis nama pengguna dengan kontrol akses 5 peran (<code>superadmin</code>, <code>admin</code>, <code>dokter</code>, <code>karyawan</code>, dan <code>kasir</code>) menggunakan Spatie Laravel Permission.</li>'
                . '<li>Manajemen data pasien, pendaftaran kunjungan, dan pengaturan antrian secara real-time dengan pembaruan otomatis.</li>'
                . '<li>Rekam Medis Elektronik (RME) lengkap dengan pencatatan SOAP, master diagnosis ICD-10, tindakan medis, dan resep obat.</li>'
                . '<li>Pengelolaan layanan, paket layanan, stok obat/alkes (produk), serta pengaturan harga.</li>'
                . '<li>Modul kasir untuk pembuatan invoice, penerapan diskon, pembatalan transaksi, dan pencatatan pembayaran.</li>'
                . '<li>Data spesialisasi dan jadwal praktik dokter, dashboard serta laporan kunjungan harian maupun bulanan, dan struktur data Follow-Up WhatsApp.</li>'
                . '</ul>'
                . '<h3>Teknologi</h3>'
                . '<p>PHP 8.3+, Laravel 13, MySQL, Tailwind CSS 4, Vite 8, Alpine.js &amp; Blade, Spatie Laravel Permission, Yajra Laravel DataTables, dan Pest 4.</p>',
        ],
    ];
}
