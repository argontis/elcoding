<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Mitra;
use App\Models\ProgramKursus;
use App\Models\Portofolio;
use App\Models\KategoriPortofolio;
use App\Models\Artikel;
use App\Models\Setting;

class AdminSeeder extends Seeder
{
    public function run(): void
    {
        foreach (Mitra::LEGACY_PARTNER_MAP as $mitra) {
            Mitra::firstOrCreate(['logo_path' => $mitra['logo_path']], $mitra);
        }

        ProgramKursus::create(['title' => 'Bootcamp Intensif Full Stack Web Dev', 'duration' => '4 Bulan', 'price' => 'Rp2.500.000', 'badge' => 'Recommended']);
        ProgramKursus::create(['title' => 'Mastering Skill UI/UX Design', 'duration' => '3 Bulan', 'price' => 'Rp1.800.000', 'badge' => 'Terlaris']);
        ProgramKursus::create(['title' => 'Professional Class Digital Marketing', 'duration' => '2 Bulan', 'price' => 'Rp1.500.000', 'badge' => 'Reguler']);

        foreach (Portofolio::DEFAULT_CATEGORIES as $cat) {
            KategoriPortofolio::firstOrCreate(['name' => $cat['name']], ['color' => $cat['color']]);
        }

        Portofolio::whereIn('title', Portofolio::REMOVED_TITLES)->delete();
        foreach (Portofolio::FEATURED_PORTFOLIOS as $item) {
            Portofolio::updateOrCreate(['title' => $item['title']], $item);
        }

        Artikel::create(['title' => 'Mengapa Belajar Pemrograman Adalah Investasi Terbaik untuk Masa Depan Anda', 'author' => 'Admin Elcoding', 'category' => 'Teknologi', 'status' => 'Published', 'published_at' => '2026-06-24', 'content' => "Di era digital yang berkembang dengan sangat pesat, kemampuan pemrograman atau coding telah berubah dari sekadar keahlian teknis khusus menjadi salah satu keterampilan dasar yang paling dicari oleh berbagai industri di seluruh dunia.\n\nBanyak orang mengira bahwa coding hanya diperuntukkan bagi mereka yang ingin menjadi software engineer atau IT support. Faktanya, pemahaman dasar tentang cara kerja perangkat lunak dan logika pemrograman dapat memberikan keuntungan kompetitif yang besar di hampir setiap bidang karier."]);
        Artikel::create(['title' => '5 Tips Memilih Bootcamp Web Developer yang Tepat', 'author' => 'Admin Elcoding', 'category' => 'Edukasi', 'status' => 'Published', 'published_at' => '2026-06-20', 'content' => "Memilih bootcamp yang tepat adalah langkah penting. Pastikan Anda mempertimbangkan:\n1. Kurikulum yang up to date\n2. Mentor yang berpengalaman\n3. Fokus pada praktik (project-based)\n4. Dukungan penyaluran kerja\n5. Fasilitas yang memadai"]);
        Artikel::create(['title' => 'Mengenal Perbedaan UI dan UX Design untuk Pemula', 'author' => 'Tim Kreatif', 'category' => 'Desain', 'status' => 'Draft', 'published_at' => '2026-06-18', 'content' => "User Interface (UI) dan User Experience (UX) adalah dua hal yang berbeda. UI fokus pada tampilan antarmuka (warna, tombol, tipografi), sedangkan UX berfokus pada kemudahan dan pengalaman pengguna saat menggunakan aplikasi. Keduanya harus berjalan beriringan untuk menciptakan produk digital yang sukses."]);

        $defaultSettings = [
            ['key' => 'contact_address', 'value' => 'Ruko Citraland, Tegal, Jawa Tengah, Indonesia 52111'],
            ['key' => 'contact_phone', 'value' => '+62 814-7665-2656'],
            ['key' => 'contact_whatsapp_chat', 'value' => '6281476652656'],
            ['key' => 'contact_email', 'value' => 'elcoding.id@gmail.com'],
            ['key' => 'social_facebook', 'value' => '#'],
            ['key' => 'social_instagram', 'value' => '#'],
            ['key' => 'social_youtube', 'value' => '#'],
            ['key' => 'contact_map_iframe', 'value' => 'https://maps.google.com/maps?q=Azzahra%20Computer%20Tegal&t=&z=17&ie=UTF8&iwloc=&output=embed']
        ];
        
        foreach ($defaultSettings as $setting) {
            Setting::updateOrCreate(['key' => $setting['key']], $setting);
        }
    }
}
