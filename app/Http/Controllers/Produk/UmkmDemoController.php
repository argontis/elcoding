<?php

namespace App\Http\Controllers\Produk;

use App\Http\Controllers\Controller;
use App\Models\Setting;
use Illuminate\Support\Collection;

class UmkmDemoController extends Controller
{
    /**
     * Daftar 4 produk SaaS mobile-first untuk UMKM Jabodetabek.
     */
    public static function getCatalogItems(): array
    {
        return [
            'laundry' => [
                'slug' => 'laundry',
                'name' => 'Kasir Laundry HP',
                'category' => 'Laundry Kiloan & Satuan',
                'badge' => 'Paling Laris Jabodetabek',
                'price' => 49000,
                'price_label' => 'Rp 49.000/bln',
                'shop_name' => 'Laundry Berkah Margonda',
                'shop_location' => 'Margonda, Depok',
                'theme_color' => '#0284C7',
                'theme_light' => '#E0F2FE',
                'icon' => 'fa-solid fa-shirt',
                'tagline' => 'Catat timbangan, status cucian, & kirim nota langsung ke WA pelanggan.',
                'bullets' => [
                    'Cukup pakai HP Android tanpa laptop',
                    'Kirim nota & info "cucian siap" 1 klik ke WA',
                    'Pantau omzet Tunai vs QRIS tiap malam',
                ],
                'cta_label' => '+ Catat Cucian Baru',
                'list_tab_label' => 'Cucian',
                'preview' => [
                    'gradient' => 'linear-gradient(135deg, #E0F2FE 0%, #BAE6FD 55%, #F0F9FF 100%)',
                    'hero_label' => 'Omzet Hari Ini',
                    'hero_value' => 'Rp 129.000',
                    'split_left' => 'Tunai: Rp 65rb',
                    'split_right' => 'QRIS: Rp 64rb',
                    'rows' => [
                        [
                            'title' => 'Mas Dimas • Express 3kg',
                            'badge' => 'Siap Diambil',
                            'badge_bg' => '#E0F2FE',
                            'badge_color' => '#0369A1',
                            'price' => 'Rp 36.000',
                        ],
                        [
                            'title' => 'Bu Ratna • Komplit 5kg',
                            'badge' => 'Dicuci',
                            'badge_bg' => '#FEF3C7',
                            'badge_color' => '#B45309',
                            'price' => 'Rp 35.000',
                        ],
                    ],
                    'wa_bubble' => 'Nota #LDR-102 terkirim ke WA Mas Dimas ✓',
                ],
            ],
            'kost' => [
                'slug' => 'kost',
                'name' => 'Juragan Kost HP',
                'category' => 'Kost & Kontrakan',
                'badge' => 'Anti Nunggak WA',
                'price' => 49000,
                'price_label' => 'Rp 49.000/bln',
                'shop_name' => 'Kost Putra Mawar',
                'shop_location' => 'Beji, Depok',
                'theme_color' => '#059669',
                'theme_light' => '#D1FAE5',
                'icon' => 'fa-solid fa-house-user',
                'tagline' => 'Cek kamar kosong/terisi & tagih sewa bulanan lewat WhatsApp otomatis.',
                'bullets' => [
                    'Cek kamar lunas, nunggak, & kosong dari HP',
                    'Tagih anak kost cukup 1 klik ke WhatsApp',
                    'Rekap pemasukan sewa & biaya perbaikan rapi',
                ],
                'cta_label' => '+ Tambah Kamar / Catat Bayar',
                'list_tab_label' => 'Kamar',
                'preview' => [
                    'gradient' => 'linear-gradient(135deg, #D1FAE5 0%, #A7F3D0 55%, #ECFDF5 100%)',
                    'hero_label' => 'Sewa Terkumpul Bulan Ini',
                    'hero_value' => 'Rp 3.650.000',
                    'split_left' => '3 Kamar Lunas',
                    'split_right' => '2 Belum Bayar',
                    'rows' => [
                        [
                            'title' => 'Kamar 02 • Bagas (AC)',
                            'badge' => 'Belum Bayar',
                            'badge_bg' => '#FEE2E2',
                            'badge_color' => '#B91C1C',
                            'price' => 'Rp 1.150.000',
                        ],
                        [
                            'title' => 'Kamar 01 • Rizky (AC+KM)',
                            'badge' => 'Lunas',
                            'badge_bg' => '#D1FAE5',
                            'badge_color' => '#047857',
                            'price' => 'Rp 1.450.000',
                        ],
                    ],
                    'wa_bubble' => 'Pengingat sewa terkirim ke WA Kamar 02 ✓',
                ],
            ],
            'bengkel' => [
                'slug' => 'bengkel',
                'name' => 'Bengkel & Servis HP',
                'category' => 'Bengkel Motor & Konter Servis',
                'badge' => 'Nota & Garansi WA',
                'price' => 79000,
                'price_label' => 'Rp 79.000/bln',
                'shop_name' => 'Bengkel & Servis Jaya',
                'shop_location' => 'Bekasi Timur',
                'theme_color' => '#EA580C',
                'theme_light' => '#FFEDD5',
                'icon' => 'fa-solid fa-screwdriver-wrench',
                'tagline' => 'Tanda terima servis, pantau pengerjaan, & hitung komisi mekanik/teknisi.',
                'bullets' => [
                    'Nota tanda terima & garansi langsung ke WA',
                    'Lacak status: Menunggu, Dikerjakan, Siap Diambil',
                    'Hitung komisi mekanik / teknisi otomatis',
                ],
                'cta_label' => '+ Catat Servis Baru',
                'list_tab_label' => 'Servis',
                'preview' => [
                    'gradient' => 'linear-gradient(135deg, #FFEDD5 0%, #FED7AA 55%, #FFF7ED 100%)',
                    'hero_label' => 'Omzet Servis Hari Ini',
                    'hero_value' => 'Rp 550.000',
                    'split_left' => 'Tunai: Rp 215rb',
                    'split_right' => 'QRIS: Rp 335rb',
                    'rows' => [
                        [
                            'title' => 'Kak Kevin • Baterai iPhone 11',
                            'badge' => 'Siap Diambil',
                            'badge_bg' => '#E0F2FE',
                            'badge_color' => '#0369A1',
                            'price' => 'Rp 150.000',
                        ],
                        [
                            'title' => 'Pak Slamet • Vario 125',
                            'badge' => 'Dikerjakan',
                            'badge_bg' => '#FEF3C7',
                            'badge_color' => '#B45309',
                            'price' => 'Rp 85.000',
                        ],
                    ],
                    'wa_bubble' => 'Tanda terima & garansi masuk WA Kak Kevin ✓',
                ],
            ],
            'barbershop' => [
                'slug' => 'barbershop',
                'name' => 'Barbershop & Salon HP',
                'category' => 'Pangkas Rambut & Grooming',
                'badge' => 'Hitung Komisi Otomatis',
                'price' => 49000,
                'price_label' => 'Rp 49.000/bln',
                'shop_name' => 'Pangkas Rapi Mas Budi',
                'shop_location' => 'Ciledug, Tangerang',
                'theme_color' => '#7C3AED',
                'theme_light' => '#EDE9FE',
                'icon' => 'fa-solid fa-scissors',
                'tagline' => 'Kasir cepat 3 ketukan, hitung komisi kapster otomatis, & pantau dari HP.',
                'bullets' => [
                    'Catat potong rambut & produk hanya 5 detik',
                    'Bagi hasil / komisi kapster dihitung otomatis',
                    'Laporan tutup toko langsung masuk ke WA owner',
                ],
                'cta_label' => '+ Catat Transaksi Cukur',
                'list_tab_label' => 'Transaksi',
                'preview' => [
                    'gradient' => 'linear-gradient(135deg, #EDE9FE 0%, #DDD6FE 55%, #F5F3FF 100%)',
                    'hero_label' => 'Omzet Cukur Hari Ini',
                    'hero_value' => 'Rp 205.000',
                    'split_left' => 'Tunai: Rp 105rb',
                    'split_right' => 'QRIS: Rp 100rb',
                    'rows' => [
                        [
                            'title' => 'Bang Rudi (Komisi 40%)',
                            'badge' => 'Rp 40.000',
                            'badge_bg' => '#EDE9FE',
                            'badge_color' => '#6D28D9',
                            'price' => '2 Cukur',
                        ],
                        [
                            'title' => 'Mas Fajar (Komisi 40%)',
                            'badge' => 'Rp 32.000',
                            'badge_bg' => '#EDE9FE',
                            'badge_color' => '#6D28D9',
                            'price' => '2 Transaksi',
                        ],
                    ],
                    'wa_bubble' => 'Laporan tutup toko terkirim ke WA Owner ✓',
                ],
            ],
        ];
    }

    /**
     * Ambil nomor WhatsApp admin Elcoding secara aman.
     */
    public static function getWhatsappNumber(): string
    {
        try {
            $raw = Setting::getValue('contact_whatsapp_chat', '6281476652656');
            $cleaned = preg_replace('/[^0-9]/', '', (string) $raw);
            if ($cleaned === '') {
                return '6281476652656';
            }
            if (str_starts_with($cleaned, '0')) {
                return '62' . substr($cleaned, 1);
            }
            return $cleaned;
        } catch (\Throwable $e) {
            return '6281476652656';
        }
    }

    /**
     * Tampilkan demo interaktif SaaS UMKM berbasis HP (Mobile-First).
     */
    public function show(string $vertical = 'laundry')
    {
        $allDemos = self::getCatalogItems();

        if (!array_key_exists($vertical, $allDemos)) {
            $vertical = 'laundry';
        }

        $activeDemo = $allDemos[$vertical];
        $waNumber = self::getWhatsappNumber();
        $initialData = $this->getDemoSeedData($vertical);

        return view('produk.umkm-demo', [
            'vertical' => $vertical,
            'activeDemo' => $activeDemo,
            'allDemos' => $allDemos,
            'waNumber' => $waNumber,
            'initialData' => $initialData,
        ]);
    }

    /**
     * Data contoh realistis Jabodetabek untuk masing-masing vertikal usaha.
     */
    private function getDemoSeedData(string $vertical): array
    {
        return match ($vertical) {
            'laundry' => [
                'presets' => [
                    ['id' => 'cuci-komplit', 'label' => 'Cuci Komplit', 'price' => 7000, 'unit' => 'kg'],
                    ['id' => 'cuci-express', 'label' => 'Cuci Express 1 Hari', 'price' => 12000, 'unit' => 'kg'],
                    ['id' => 'setrika-saja', 'label' => 'Setrika Saja', 'price' => 5000, 'unit' => 'kg'],
                    ['id' => 'bedcover', 'label' => 'Bedcover / Selimut', 'price' => 30000, 'unit' => 'pcs'],
                ],
                'staff' => [],
                'records' => [
                    [
                        'id' => 'LDR-104',
                        'customer' => 'Mbak Siti (Kost Melati)',
                        'phone' => '081288994411',
                        'item' => 'Cuci Komplit',
                        'qty' => 4,
                        'unit' => 'kg',
                        'unit_price' => 7000,
                        'amount' => 28000,
                        'payment' => 'QRIS',
                        'status' => 'Baru Masuk',
                        'time' => '10:15',
                        'note' => 'Pisahkan baju putih',
                    ],
                    [
                        'id' => 'LDR-103',
                        'customer' => 'Bu Ratna',
                        'phone' => '081311223344',
                        'item' => 'Cuci Komplit',
                        'qty' => 5,
                        'unit' => 'kg',
                        'unit_price' => 7000,
                        'amount' => 35000,
                        'payment' => 'Tunai',
                        'status' => 'Dicuci',
                        'time' => '09:40',
                        'note' => 'Pewangi lavender',
                    ],
                    [
                        'id' => 'LDR-102',
                        'customer' => 'Mas Dimas',
                        'phone' => '085777889900',
                        'item' => 'Cuci Express 1 Hari',
                        'qty' => 3,
                        'unit' => 'kg',
                        'unit_price' => 12000,
                        'amount' => 36000,
                        'payment' => 'QRIS',
                        'status' => 'Siap Diambil',
                        'time' => '08:50',
                        'note' => 'Ambil sore jam 5',
                    ],
                    [
                        'id' => 'LDR-101',
                        'customer' => 'Pak Hendra',
                        'phone' => '081122339988',
                        'item' => 'Bedcover / Selimut',
                        'qty' => 1,
                        'unit' => 'pcs',
                        'unit_price' => 30000,
                        'amount' => 30000,
                        'payment' => 'Tunai',
                        'status' => 'Diambil',
                        'time' => '08:10',
                        'note' => 'Lunas di kasir',
                    ],
                ],
                'daily_expense' => 25000,
                'expense_label' => 'Beli Deterjen & Plastik',
            ],

            'kost' => [
                'presets' => [
                    ['id' => 'kamar-kipas', 'label' => 'Kamar Kipas', 'price' => 750000, 'unit' => 'bln'],
                    ['id' => 'kamar-ac', 'label' => 'Kamar AC', 'price' => 1150000, 'unit' => 'bln'],
                    ['id' => 'kamar-ac-km', 'label' => 'Kamar AC + KM Dalam', 'price' => 1450000, 'unit' => 'bln'],
                ],
                'staff' => [],
                'records' => [
                    [
                        'id' => 'KMR-01',
                        'room' => 'Kamar 01',
                        'customer' => 'Rizky Pratama (Karyawan SCBD)',
                        'phone' => '081280011223',
                        'item' => 'Kamar AC + KM Dalam',
                        'qty' => 1,
                        'unit' => 'bln',
                        'unit_price' => 1450000,
                        'amount' => 1450000,
                        'payment' => 'QRIS',
                        'status' => 'Lunas',
                        'due_date' => 'Tgl 01',
                        'note' => 'Bayar tepat waktu',
                    ],
                    [
                        'id' => 'KMR-02',
                        'room' => 'Kamar 02',
                        'customer' => 'Bagas Kurniawan (Mahasiswa UI)',
                        'phone' => '085712340099',
                        'item' => 'Kamar AC',
                        'qty' => 1,
                        'unit' => 'bln',
                        'unit_price' => 1150000,
                        'amount' => 1150000,
                        'payment' => 'QRIS',
                        'status' => 'Belum Bayar',
                        'due_date' => 'Jatuh Tempo Hari Ini',
                        'note' => 'Belum kirim bukti transfer',
                    ],
                    [
                        'id' => 'KMR-03',
                        'room' => 'Kamar 03',
                        'customer' => 'Fajar Nugroho (Staff Gudang)',
                        'phone' => '081344556611',
                        'item' => 'Kamar Kipas',
                        'qty' => 1,
                        'unit' => 'bln',
                        'unit_price' => 750000,
                        'amount' => 750000,
                        'payment' => 'Tunai',
                        'status' => 'Lunas',
                        'due_date' => 'Tgl 03',
                        'note' => 'Titip ke penjaga kost',
                    ],
                    [
                        'id' => 'KMR-04',
                        'room' => 'Kamar 04',
                        'customer' => 'Deni Saputra (Kurir Ekspedisi)',
                        'phone' => '081900112233',
                        'item' => 'Kamar Kipas',
                        'qty' => 1,
                        'unit' => 'bln',
                        'unit_price' => 750000,
                        'amount' => 750000,
                        'payment' => 'Tunai',
                        'status' => 'Belum Bayar',
                        'due_date' => 'Telat 3 Hari',
                        'note' => 'Janji bayar habis gajian',
                    ],
                    [
                        'id' => 'KMR-05',
                        'room' => 'Kamar 05',
                        'customer' => 'Andre Wijaya (IT Support)',
                        'phone' => '081233445566',
                        'item' => 'Kamar AC + KM Dalam',
                        'qty' => 1,
                        'unit' => 'bln',
                        'unit_price' => 1450000,
                        'amount' => 1450000,
                        'payment' => 'QRIS',
                        'status' => 'Lunas',
                        'due_date' => 'Tgl 05',
                        'note' => 'Langganan tahunan',
                    ],
                    [
                        'id' => 'KMR-06',
                        'room' => 'Kamar 06',
                        'customer' => 'Belum Ada Penyewa',
                        'phone' => '',
                        'item' => 'Kamar AC',
                        'qty' => 1,
                        'unit' => 'bln',
                        'unit_price' => 1150000,
                        'amount' => 1150000,
                        'payment' => '-',
                        'status' => 'Kosong',
                        'due_date' => 'Siap Huni',
                        'note' => 'Sudah dibersihkan',
                    ],
                ],
                'daily_expense' => 350000,
                'expense_label' => 'Token Listrik & Air PAM',
            ],

            'bengkel' => [
                'presets' => [
                    ['id' => 'oli-matic', 'label' => 'Ganti Oli Matic', 'price' => 65000, 'unit' => 'paket'],
                    ['id' => 'servis-ringan', 'label' => 'Servis Ringan Motor', 'price' => 85000, 'unit' => 'paket'],
                    ['id' => 'lcd-android', 'label' => 'Ganti LCD HP Android', 'price' => 250000, 'unit' => 'unit'],
                    ['id' => 'baterai-hp', 'label' => 'Ganti Baterai HP', 'price' => 150000, 'unit' => 'unit'],
                ],
                'staff' => [
                    ['name' => 'Mas Agus', 'role' => 'Mekanik Motor', 'commission_rate' => 0.30],
                    ['name' => 'Mas Dedi', 'role' => 'Teknisi HP', 'commission_rate' => 0.30],
                ],
                'records' => [
                    [
                        'id' => 'SRV-204',
                        'customer' => 'Mas Yoga',
                        'phone' => '081288771122',
                        'device' => 'Honda Beat (B 4821 KXY)',
                        'item' => 'Ganti Oli Matic',
                        'qty' => 1,
                        'unit' => 'paket',
                        'unit_price' => 65000,
                        'amount' => 65000,
                        'staff' => 'Mas Agus',
                        'payment' => 'Tunai',
                        'status' => 'Selesai',
                        'time' => '10:05',
                        'note' => 'Oli MPX2 + cek ban',
                    ],
                    [
                        'id' => 'SRV-203',
                        'customer' => 'Pak Slamet',
                        'phone' => '081355667788',
                        'device' => 'Honda Vario 125 (B 6190 EFG)',
                        'item' => 'Servis Ringan Motor',
                        'qty' => 1,
                        'unit' => 'paket',
                        'unit_price' => 85000,
                        'amount' => 85000,
                        'staff' => 'Mas Agus',
                        'payment' => 'QRIS',
                        'status' => 'Dikerjakan',
                        'time' => '09:30',
                        'note' => 'Tarikan agak brebet',
                    ],
                    [
                        'id' => 'SRV-202',
                        'customer' => 'Mbak Tari',
                        'phone' => '085699887766',
                        'device' => 'Xiaomi Redmi Note 11',
                        'item' => 'Ganti LCD HP Android',
                        'qty' => 1,
                        'unit' => 'unit',
                        'unit_price' => 250000,
                        'amount' => 250000,
                        'staff' => 'Mas Dedi',
                        'payment' => 'QRIS',
                        'status' => 'Menunggu Part',
                        'time' => '09:00',
                        'note' => 'Garansi 30 hari',
                    ],
                    [
                        'id' => 'SRV-201',
                        'customer' => 'Kak Kevin',
                        'phone' => '081188990077',
                        'device' => 'iPhone 11',
                        'item' => 'Ganti Baterai HP',
                        'qty' => 1,
                        'unit' => 'unit',
                        'unit_price' => 150000,
                        'amount' => 150000,
                        'staff' => 'Mas Dedi',
                        'payment' => 'Tunai',
                        'status' => 'Siap Diambil',
                        'time' => '08:25',
                        'note' => 'Battery health 100%',
                    ],
                ],
                'daily_expense' => 70000,
                'expense_label' => 'Belanja Busi & Baut',
            ],

            'barbershop' => [
                'presets' => [
                    ['id' => 'cukur-dewasa', 'label' => 'Cukur Dewasa', 'price' => 35000, 'unit' => 'org'],
                    ['id' => 'cukur-komplit', 'label' => 'Cukur + Cuci + Pijat', 'price' => 50000, 'unit' => 'org'],
                    ['id' => 'cukur-anak', 'label' => 'Cukur Anak', 'price' => 25000, 'unit' => 'org'],
                    ['id' => 'pomade', 'label' => 'Pomade / Hair Tonic', 'price' => 45000, 'unit' => 'pcs'],
                ],
                'staff' => [
                    ['name' => 'Bang Rudi', 'role' => 'Kapster Senior', 'commission_rate' => 0.40],
                    ['name' => 'Mas Fajar', 'role' => 'Kapster', 'commission_rate' => 0.40],
                    ['name' => 'Bang Toni', 'role' => 'Kapster', 'commission_rate' => 0.40],
                ],
                'records' => [
                    [
                        'id' => 'BRB-305',
                        'customer' => 'Mas Ilham',
                        'phone' => '081277665544',
                        'item' => 'Cukur + Cuci + Pijat',
                        'qty' => 1,
                        'unit' => 'org',
                        'unit_price' => 50000,
                        'amount' => 50000,
                        'staff' => 'Bang Rudi',
                        'payment' => 'QRIS',
                        'status' => 'Selesai',
                        'time' => '10:10',
                        'note' => 'Two block rapi',
                    ],
                    [
                        'id' => 'BRB-304',
                        'customer' => 'Mas Arif',
                        'phone' => '081322334455',
                        'item' => 'Cukur Dewasa',
                        'qty' => 1,
                        'unit' => 'org',
                        'unit_price' => 35000,
                        'amount' => 35000,
                        'staff' => 'Mas Fajar',
                        'payment' => 'Tunai',
                        'status' => 'Selesai',
                        'time' => '09:45',
                        'note' => 'Low fade',
                    ],
                    [
                        'id' => 'BRB-303',
                        'customer' => 'Dik Rafi',
                        'phone' => '085788991100',
                        'item' => 'Cukur Anak',
                        'qty' => 1,
                        'unit' => 'org',
                        'unit_price' => 25000,
                        'amount' => 25000,
                        'staff' => 'Bang Toni',
                        'payment' => 'Tunai',
                        'status' => 'Selesai',
                        'time' => '09:20',
                        'note' => 'Model sekolah',
                    ],
                    [
                        'id' => 'BRB-302',
                        'customer' => 'Pak Hendro',
                        'phone' => '081199002211',
                        'item' => 'Cukur + Cuci + Pijat',
                        'qty' => 1,
                        'unit' => 'org',
                        'unit_price' => 50000,
                        'amount' => 50000,
                        'staff' => 'Bang Rudi',
                        'payment' => 'QRIS',
                        'status' => 'Selesai',
                        'time' => '08:55',
                        'note' => 'Pelanggan tetap',
                    ],
                    [
                        'id' => 'BRB-301',
                        'customer' => 'Mas Bima',
                        'phone' => '081211009988',
                        'item' => 'Pomade / Hair Tonic',
                        'qty' => 1,
                        'unit' => 'pcs',
                        'unit_price' => 45000,
                        'amount' => 45000,
                        'staff' => 'Mas Fajar',
                        'payment' => 'Tunai',
                        'status' => 'Selesai',
                        'time' => '08:30',
                        'note' => 'Waterbased',
                    ],
                ],
                'daily_expense' => 20000,
                'expense_label' => 'Silet, Tisu Leher & Bedak',
            ],
        };
    }
}
