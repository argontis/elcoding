<?php

namespace App\Support;

class PublicEventCatalog
{
    public static function webinars(): array
    {
        return [
            'ai-engineer' => [
                'key' => 'ai-engineer',
                'type' => 'webinar',
                'badge_live' => 'LIVE WEBINAR',
                'title' => 'AI & Machine Learning Essentials',
                'desc' => 'Pelajari fundamental kecerdasan buatan dan bagaimana menerapkannya dalam proyek nyata dari nol.',
                'speaker' => 'Budi Pratama',
                'role' => 'Lead AI Engineer at TechCorp',
                'avatar' => 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
                'banner' => 'gambar/webinar/webinar-ai.jpg',
                'date' => 'Sabtu, 24 Agustus 2026',
                'time' => '10:00 - 12:00 WIB',
                'location' => 'Zoom Meeting',
                'loc_sub' => 'Link dikirim H-1 acara',
                'price' => 0,
                'original_price' => null,
            ],
            'cloud-backend' => [
                'key' => 'cloud-backend',
                'type' => 'webinar',
                'badge_live' => 'LIVE WEBINAR',
                'title' => 'Modern Cloud & Microservices',
                'desc' => 'Membangun Scalable Backend dengan Node.js & Docker secara profesional.',
                'speaker' => 'Sarah Amelia',
                'role' => 'Cloud Architect',
                'avatar' => 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=150',
                'banner' => 'gambar/webinar/webinar-cloud.jpg',
                'date' => 'Jumat, 05 September 2026',
                'time' => '19:30 - 21:30 WIB',
                'location' => 'Zoom Meeting',
                'loc_sub' => 'Link dikirim H-1 acara',
                'price' => 0,
                'original_price' => null,
            ],
            'web-security' => [
                'key' => 'web-security',
                'type' => 'webinar',
                'badge_live' => 'LIVE WEBINAR',
                'title' => 'Cybersecurity Fundamentals',
                'desc' => 'Fundamental Web Security: Mencegah SQL Injection & XSS pada aplikasi web.',
                'speaker' => 'Rizky Fauzi',
                'role' => 'Certified Security Specialist',
                'avatar' => 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
                'banner' => 'gambar/webinar/webinar-security.jpg',
                'date' => 'Sabtu, 12 September 2026',
                'time' => '19:30 - 21:30 WIB',
                'location' => 'Zoom Meeting',
                'loc_sub' => 'Link dikirim H-1 acara',
                'price' => 0,
                'original_price' => null,
            ],
            'seminar-coding' => [
                'key' => 'seminar-coding',
                'type' => 'webinar',
                'badge_live' => 'SPECIAL SEMINAR',
                'title' => 'Seminar Coding: From Zero to Coder',
                'desc' => 'Langkah terstruktur memulai karir coding dari nol hingga siap membangun proyek pertama.',
                'speaker' => 'Tim Mentor Elcoding',
                'role' => 'Senior Software Engineers',
                'avatar' => 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
                'banner' => 'gambar/webinar/seminar-coding.jpg',
                'date' => 'Sabtu, 10 Oktober 2026',
                'time' => '09:00 - 11:00 WIB',
                'location' => 'Zoom Meeting',
                'loc_sub' => 'Link dikirim setelah konfirmasi',
                'price' => 49000,
                'original_price' => 79000,
            ],
        ];
    }

    public static function workshops(): array
    {
        return [
            'nextjs' => [
                'key' => 'nextjs',
                'type' => 'workshop',
                'tag' => '🛠️ Hands-on Workshop',
                'title' => 'Membangun Web App Production-Ready dengan Next.js 15 & Prisma',
                'schedule' => '2 Hari Intensif (Sabtu & Minggu, 19.00 WIB)',
                'location' => 'Online Live Class (Zoom)',
                'banner' => 'gambar/workshop/workshop-nextjs.jpg',
                'normal_price' => 'Rp 500.000',
                'discount' => '- Rp 301.000',
                'total' => 'Rp 199.000',
                'price' => 199000,
                'highlights' => [
                    'Sesi Live Coding & Tanya Jawab',
                    'Akses Source Code & Repository',
                    'E-Sertifikat Resmi',
                ],
            ],
            'figma' => [
                'key' => 'figma',
                'type' => 'workshop',
                'tag' => '🎨 Design Sprint',
                'title' => 'Membuat Scalable Design System & Interactive Prototype di Figma',
                'schedule' => '1 Hari Full (Sabtu, 09.00 - 16.00 WIB)',
                'location' => 'Online Live Class (Zoom)',
                'banner' => 'gambar/workshop/workshop-figma.jpg',
                'normal_price' => 'Rp 450.000',
                'discount' => '- Rp 301.000',
                'total' => 'Rp 149.000',
                'price' => 149000,
                'highlights' => [
                    'Hands-on Design System & Component Library',
                    'Portfolio Asset Kit Included',
                    'E-Sertifikat Resmi & Review Langsung',
                ],
            ],
            'devops' => [
                'key' => 'devops',
                'type' => 'workshop',
                'tag' => '🚀 DevOps Crash Course',
                'title' => 'Automasi Deployment App Menggunakan Docker & GitHub Actions',
                'schedule' => '2 Hari (Sabtu-Minggu, 19.00 WIB)',
                'location' => 'Online Live Class (Zoom)',
                'banner' => 'gambar/workshop/workshop-devops.jpg',
                'normal_price' => 'Rp 550.000',
                'discount' => '- Rp 301.000',
                'total' => 'Rp 249.000',
                'price' => 249000,
                'highlights' => [
                    'Live Docker & CI/CD Hands-on Practice',
                    'Cloud Sandbox Access Included',
                    'E-Sertifikat Resmi',
                ],
            ],
        ];
    }

    public static function bootcamps(): array
    {
        return [
            'bootcamp-web-dev' => [
                'key' => 'bootcamp-web-dev',
                'type' => 'bootcamp',
                'badge' => 'Bootcamp Intensif',
                'title' => 'Bootcamp Full Stack Web Dev',
                'schedule' => '12 Minggu Pembelajaran Intensif',
                'location' => 'Online / Hybrid Live Mentoring',
                'normal_price' => 'Rp 5.000.000',
                'discount' => '- Rp 2.500.000',
                'total' => 'Rp 2.500.000',
                'price' => 2500000,
                'highlights' => [
                    '12 Minggu Pembelajaran Intensif',
                    'Live Mentoring Mingguan 1-on-1',
                    'Review Portofolio Akhir & Persiapan Karir',
                ],
            ],
            'bootcamp-flutter' => [
                'key' => 'bootcamp-flutter',
                'type' => 'bootcamp',
                'badge' => 'Bootcamp Intensif',
                'title' => 'Mobile App Development - Flutter',
                'schedule' => '10 Minggu Pembelajaran Intensif',
                'location' => 'Online / Hybrid Live Mentoring',
                'normal_price' => 'Rp 4.500.000',
                'discount' => '- Rp 2.250.000',
                'total' => 'Rp 2.250.000',
                'price' => 2250000,
                'highlights' => [
                    '10 Minggu Pembelajaran Intensif',
                    'iOS & Android App Mastery',
                    'Build Real Project & Mentoring 1-on-1',
                ],
            ],
            'bootcamp-ui-ux' => [
                'key' => 'bootcamp-ui-ux',
                'type' => 'bootcamp',
                'badge' => 'Bootcamp Intensif',
                'title' => 'UI/UX Design & Product Strategy',
                'schedule' => '8 Minggu Pembelajaran Intensif',
                'location' => 'Online / Hybrid Live Mentoring',
                'normal_price' => 'Rp 3.800.000',
                'discount' => '- Rp 1.900.000',
                'total' => 'Rp 1.900.000',
                'price' => 1900000,
                'highlights' => [
                    '8 Minggu Pembelajaran Intensif',
                    'Figma Mastery & Prototyping',
                    'Build Design System & Portfolio',
                ],
            ],
        ];
    }

    public static function findWebinar(?string $key): array
    {
        $items = self::webinars();
        $normalized = is_string($key) ? trim($key) : '';

        return $items[$normalized] ?? $items['ai-engineer'];
    }

    public static function findWorkshop(?string $key): array
    {
        $items = self::workshops();
        $normalized = is_string($key) ? trim($key) : '';

        return $items[$normalized] ?? $items['nextjs'];
    }

    public static function findBootcamp(?string $key): array
    {
        $items = self::bootcamps();
        $normalized = is_string($key) ? trim($key) : '';

        return $items[$normalized] ?? $items['bootcamp-web-dev'];
    }

    /**
     * Resolve authoritative event details from the catalog when type+key match,
     * preventing client-side price tampering on paid events.
     *
     * @return array{type: string, key: string|null, title: string, price: int, schedule: string, location: string}
     */
    public static function resolveItem(?string $type, ?string $key, ?string $fallbackName, mixed $fallbackAmount): array
    {
        $normalizedType = is_string($type) ? strtolower(trim($type)) : '';
        $normalizedKey = is_string($key) ? trim($key) : '';

        if ($normalizedType === 'webinar' && $normalizedKey !== '' && isset(self::webinars()[$normalizedKey])) {
            $item = self::webinars()[$normalizedKey];

            return [
                'type' => 'webinar',
                'key' => $item['key'],
                'title' => $item['title'],
                'price' => (int) $item['price'],
                'schedule' => trim($item['date'] . ($item['time'] ? ' • ' . $item['time'] : '')),
                'location' => $item['location'],
            ];
        }

        if ($normalizedType === 'workshop' && $normalizedKey !== '' && isset(self::workshops()[$normalizedKey])) {
            $item = self::workshops()[$normalizedKey];

            return [
                'type' => 'workshop',
                'key' => $item['key'],
                'title' => $item['title'],
                'price' => (int) $item['price'],
                'schedule' => $item['schedule'],
                'location' => $item['location'],
            ];
        }

        if ($normalizedType === 'bootcamp' && $normalizedKey !== '' && isset(self::bootcamps()[$normalizedKey])) {
            $item = self::bootcamps()[$normalizedKey];

            return [
                'type' => 'bootcamp',
                'key' => $item['key'],
                'title' => $item['title'],
                'price' => (int) $item['price'],
                'schedule' => $item['schedule'],
                'location' => $item['location'],
            ];
        }

        $title = trim((string) $fallbackName) !== '' ? trim((string) $fallbackName) : 'Event & Webinar';
        $price = is_numeric($fallbackAmount) ? max(0, (int) $fallbackAmount) : 0;

        return [
            'type' => $normalizedType !== '' ? $normalizedType : 'event',
            'key' => $normalizedKey !== '' ? $normalizedKey : null,
            'title' => $title,
            'price' => $price,
            'schedule' => 'Jadwal menyusul',
            'location' => 'Online (Zoom Meeting)',
        ];
    }
}
