/* ==========================================================================
   Marhaba Karpet Demo — Exact Seed Data (Ported from Laravel Seeders)
   No database required. Loaded as classic script under window.MarhabaDemo.
   ========================================================================== */
(function (root) {
    'use strict';

    var MD = (root.MarhabaDemo = root.MarhabaDemo || {});

    MD.UNIT_TYPES = {
        sqm: { label: 'm²', option: 'Per Meter Persegi (/ m²)', calc_mode: 'area' },
        meter_lari: { label: 'm lari', option: 'Per Meter Lari (/ m lari)', calc_mode: 'length' },
        half_meter: { label: '0,5 m', option: 'Per Setengah Meter — 50 cm (/ 0,5 m)', calc_mode: 'fixed', unit_step_m: 0.5 },
        quarter_meter: { label: '25 cm', option: 'Per Seperempat Meter — 25 cm (/ 25 cm)', calc_mode: 'fixed', unit_step_m: 0.25 },
        ten_cm: { label: '10 cm', option: 'Per 10 cm (/ 10 cm)', calc_mode: 'fixed', unit_step_m: 0.1 },
        cm: { label: 'cm', option: 'Per Sentimeter (/ cm)', calc_mode: 'fixed', unit_step_m: 0.01 },
        roll: { label: 'roll', option: 'Per Roll (/ roll)', calc_mode: 'fixed' },
        saf: { label: 'saf', option: 'Per Saf / Shaf (/ saf)', calc_mode: 'fixed' },
        pcs: { label: 'pcs', option: 'Per Lembar / Helai (/ pcs)', calc_mode: 'fixed' },
        lembar: { label: 'lembar', option: 'Per Lembar (/ lembar)', calc_mode: 'fixed' },
        box: { label: 'box', option: 'Per Box / Dus (/ box)', calc_mode: 'fixed' },
        tile: { label: 'tile', option: 'Per Keping / Tile (/ tile)', calc_mode: 'fixed' },
        lusin: { label: 'lusin', option: 'Per Lusin — 12 pcs (/ lusin)', calc_mode: 'fixed' },
        kodi: { label: 'kodi', option: 'Per Kodi — 20 pcs (/ kodi)', calc_mode: 'fixed' },
        bal: { label: 'bal', option: 'Per Bal / Karung (/ bal)', calc_mode: 'fixed' },
        paket: { label: 'paket', option: 'Per Paket (/ paket)', calc_mode: 'fixed' },
        set: { label: 'set', option: 'Per Set (/ set)', calc_mode: 'fixed' }
    };

    MD.defaultSizesForUnit = function (unitType) {
        switch (unitType) {
            case 'meter_lari':
                return [
                    { label: 'Roll 1,2 × 6 m (6 m lari)', width_m: 1.2, length_m: 6.0 },
                    { label: 'Roll 1,2 × 12 m (12 m lari)', width_m: 1.2, length_m: 12.0 }
                ];
            case 'half_meter':
                return [{ label: 'Potongan 0,5 m / 50 cm (Qty 2 = 1 m)', width_m: 1.2, length_m: 0.5 }];
            case 'quarter_meter':
                return [{ label: 'Potongan 0,25 m / 25 cm (Qty 4 = 1 m)', width_m: 1.2, length_m: 0.25 }];
            case 'ten_cm':
                return [{ label: 'Potongan 10 cm / 0,1 m (Qty 10 = 1 m)', width_m: 1.2, length_m: 0.1 }];
            case 'cm':
                return [{ label: 'Potongan 1 cm (Qty 50 = 0,5 m)', width_m: 1.2, length_m: 0.01 }];
            case 'roll':
                return [
                    { label: 'Roll 1,2 × 6 m', width_m: 1.2, length_m: 6.0 },
                    { label: 'Roll 1,2 × 12 m', width_m: 1.2, length_m: 12.0 }
                ];
            case 'saf':
                return [{ label: '1 Saf Standar (1,2 × 6 m)', width_m: 1.2, length_m: 6.0 }];
            case 'pcs':
                return [{ label: 'Ukuran Standar (1 Helai)', width_m: 0.8, length_m: 1.2 }];
            case 'lembar':
                return [{ label: 'Ukuran Standar (1 Lembar)', width_m: 1.6, length_m: 2.3 }];
            case 'box':
                return [{ label: '1 Box / Dus (Isi 20 Tile 50×50 cm • 5 m²)', width_m: 2.0, length_m: 2.5 }];
            case 'tile':
                return [{ label: '1 Keping / Tile (50 × 50 cm)', width_m: 0.5, length_m: 0.5 }];
            case 'lusin':
                return [{ label: '1 Lusin (12 pcs)', width_m: null, length_m: null }];
            case 'kodi':
                return [{ label: '1 Kodi (20 pcs)', width_m: null, length_m: null }];
            case 'bal':
                return [{ label: '1 Bal Grosir', width_m: null, length_m: null }];
            case 'paket':
                return [{ label: '1 Paket Standar', width_m: null, length_m: null }];
            case 'set':
                return [{ label: '1 Set Standar', width_m: null, length_m: null }];
            default:
                return [
                    { label: '160 × 230 cm (3,68 m²)', width_m: 1.6, length_m: 2.3 },
                    { label: '200 × 300 cm (6 m²)', width_m: 2.0, length_m: 3.0 }
                ];
        }
    };

    MD.IG_IMAGE_LIBRARY = [
        'images/ig/DZT4AZsx_el_1.jpg',
        'images/ig/DRgl__akpe0_1.jpg',
        'images/ig/DfJHB5CyiLh_1.jpg',
        'images/ig/De8NS5LSyqX_1.webp',
        'images/ig/DgL6ailTKVb_1.webp',
        'images/ig/DeGLjNwyXrY_1.webp',
        'images/ig/Dd5tvZ0T5MZ_1.webp',
        'images/ig/Dfs6ty8y8Lg_1.webp',
        'images/ig/DfQvrpYyehR_1.webp',
        'images/ig/DelbP0bSYlx_1.webp',
        'images/ig/DeLX0qyS_jB_1.webp',
        'images/ig/DgENZccyepd_1.webp',
        'images/ig/Df3VBYaSc1d_1.webp',
        'images/ig/DfiufjxyS_x_1.webp',
        'images/ig/DevMO9Syu83_1.webp',
        'images/ig/DfBTmf6SDGA_1.webp',
        'images/ig/DeqM833SrR1_1.webp',
        'images/ig/Dd-VXEXT7ws_1.webp',
        'images/ig/Dd0GrriyAK3_1.webp',
        'images/ig/Ddp4GyDyapL_1.webp'
    ];

    MD.createSeedData = function () {
        var now = Date.now();
        var isoHoursAgo = function (h) {
            return new Date(now - h * 3600 * 1000).toISOString();
        };

        return {
            settings: {
                store_name: 'Marhaba Karpet',
                store_tagline: 'Binaan Al-Barkat • Khusus Reseller & Distributor Karpet Masjid, Kantor, Permadani',
                store_profile: 'Kami binaan Al-Barkat yang berfokus melayani reseller (jual lagi) serta penyediaan karpet berkualitas tinggi untuk masjid, kantor, hotel, dan hunian. Stok impor asli Turki & Persia langsung dari showroom pusat Tanah Abang.',
                domain_primary: 'karpetmarhaba.com',
                domain_secondary: 'karpetmarhaba.id',
                whatsapp_number: '6281380794779',
                whatsapp_display: '0813 8079 4779',
                email: 'marhabacarpetcenter@gmail.com',
                instagram_handle: '@tanahabangkarpets',
                instagram_url: 'https://www.instagram.com/tanahabangkarpets/',
                instagram_followers: '14.400+',
                branch_policy: 'Hanya 1 Showroom Pusat (Tidak Buka Cabang Lain)',
                address: 'Jl. K.H. Mas Mansyur No.24, RT.6/RW.7, Kb. Kacang, Kec. Tanah Abang, Kota Jakarta Pusat, DKI Jakarta 10240',
                operating_hours: '06.00 – 20.00 WIB (Buka Setiap Hari)',
                shipping_policy: 'Free Ongkir Seluruh Indonesia',
                gmaps_embed_url: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4725.778350956756!2d106.81236481130722!3d-6.1902571606241175!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f69db33cd71f%3A0xbd1c7483259cd612!2sMarhaba%20Karpet!5e1!3m2!1sen!2sid!4v1795999466645!5m2!1sen!2sid'
            },

            categories: [
                { id: 1, slug: 'karpet-masjid', name: 'Karpet Masjid', description: 'Roll karpet masjid impor Turki & Persia, empuk, saf jelas, gratis obras & setting.', sort_order: 1, is_active: true },
                { id: 2, slug: 'karpet-kantor', name: 'Karpet Kantor & Musholla', description: 'Karpet roll musholla kantor, ruang direksi, dan lounge motif modern dari showroom Tanah Abang.', sort_order: 2, is_active: true },
                { id: 3, slug: 'permadani-rumah', name: 'Permadani & Rumah', description: 'Permadani klasik Persia, modern abstrak, minimalis, dan karpet bulu lembut untuk reseller & rumah.', sort_order: 3, is_active: true },
                { id: 4, slug: 'sajadah-imam', name: 'Sajadah Imam & Tebal', description: "Sajadah imam dan sajadah tebal impor Turki motif Ka'bah & Mihrab kualitas grosir.", sort_order: 4, is_active: true }
            ],

            products: [
                {
                    id: 1, category_id: 1,
                    slug: 'karpet-masjid-turki-marun-polkadot-emas',
                    sku: 'MK-MSJ-001',
                    name: 'Karpet Masjid Roll Turki Marun Polkadot & Border Emas',
                    badge: 'Terlaris Masjid & Reseller',
                    image_path: 'images/ig/DZT4AZsx_el_1.jpg',
                    unit_type: 'sqm',
                    price_retail: 430000,
                    price_reseller: 355000,
                    min_reseller_qty: 2,
                    thickness: 'Tebal 15 mm',
                    material: 'Polypropylene Heatset Turki',
                    origin: 'Impor Asli Turki • Padat & Empuk',
                    stock_status: 'Tersedia',
                    description: 'Karpet roll masjid warna merah marun dengan titik geometris rapat dan border ornamen emas klasik. Nyaman untuk sujud lama, anti kempes, dan siap kirim ke seluruh Indonesia.',
                    standard_sizes_json: [
                        { label: 'Roll 1,2 × 6 m (7,2 m²)', width_m: 1.2, length_m: 6.0 },
                        { label: 'Roll 1,2 × 12 m (14,4 m²)', width_m: 1.2, length_m: 12.0 },
                        { label: 'Paket 2 Roll (28,8 m²)', width_m: 2.4, length_m: 12.0 }
                    ],
                    advisor_tags_json: { rooms: ['masjid', 'reseller'], sizes: ['sedang', 'besar'], budgets: ['nyaman', 'premium'] },
                    is_featured: true, sort_order: 1
                },
                {
                    id: 2, category_id: 1,
                    slug: 'paket-grosir-roll-karpet-masjid-turki-persia',
                    sku: 'MK-MSJ-003',
                    name: 'Paket Grosir Roll Karpet Masjid Turki & Persia (Pilihan Motif)',
                    badge: 'Khusus Reseller',
                    image_path: 'images/ig/DRgl__akpe0_1.jpg',
                    unit_type: 'sqm',
                    price_retail: 395000,
                    price_reseller: 320000,
                    min_reseller_qty: 3,
                    thickness: 'Tebal 13–15 mm',
                    material: 'Benang Heatset Rapat Impor',
                    origin: 'Stok Gudang Tanah Abang',
                    stock_status: 'Tersedia',
                    description: 'Pilihan warna hijau, biru toska, merah marun, dan emas langsung dari rak showroom Tanah Abang. Harga grosir khusus mitra reseller binaan Al-Barkat dengan layanan kirim seluruh Indonesia.',
                    standard_sizes_json: [
                        { label: 'Roll 1,2 × 6 m (7,2 m²)', width_m: 1.2, length_m: 6.0 },
                        { label: 'Roll 1,2 × 12 m (14,4 m²)', width_m: 1.2, length_m: 12.0 },
                        { label: 'Paket Reseller 5 Roll (72 m²)', width_m: 6.0, length_m: 12.0 }
                    ],
                    advisor_tags_json: { rooms: ['masjid', 'reseller'], sizes: ['besar'], budgets: ['ekonomis', 'nyaman'] },
                    is_featured: true, sort_order: 3
                },
                {
                    id: 3, category_id: 2,
                    slug: 'karpet-roll-musholla-kantor-marmer-saf',
                    sku: 'MK-KTR-001',
                    name: 'Karpet Roll Musholla Kantor Motif Marmer & Border Saf',
                    badge: 'Dokumentasi Pemasangan',
                    image_path: 'images/ig/DfJHB5CyiLh_1.jpg',
                    unit_type: 'sqm',
                    price_retail: 365000,
                    price_reseller: 295000,
                    min_reseller_qty: 2,
                    thickness: 'Tebal 14 mm',
                    material: 'Polypropylene Heatset Turki',
                    origin: 'Impor Turki • Free Setting & Tukang',
                    stock_status: 'Tersedia',
                    description: 'Hasil pemasangan karpet di musholla kantor — rapi mengikuti sudut dinding & plint untuk kenyamanan jamaah. Tersedia layanan ukur dan setting dari tim Marhaba Karpet.',
                    standard_sizes_json: [
                        { label: 'Roll 1,2 × 6 m (7,2 m²)', width_m: 1.2, length_m: 6.0 },
                        { label: 'Roll 1,2 × 12 m (14,4 m²)', width_m: 1.2, length_m: 12.0 }
                    ],
                    advisor_tags_json: { rooms: ['kantor', 'masjid'], sizes: ['sedang', 'besar'], budgets: ['nyaman', 'premium'] },
                    is_featured: true, sort_order: 4
                },
                {
                    id: 4, category_id: 2,
                    slug: 'karpet-kantor-lounge-geometris-abu-silver',
                    sku: 'MK-KTR-002',
                    name: 'Karpet Kantor & Lounge Geometris Abu-Silver',
                    badge: 'Foto Real Showroom',
                    image_path: 'images/ig/De8NS5LSyqX_1.webp',
                    unit_type: 'sqm',
                    price_retail: 255000,
                    price_reseller: 205000,
                    min_reseller_qty: 2,
                    thickness: 'Tebal 11 mm',
                    material: 'Tenun Heatset Turki Padat',
                    origin: 'Impor Turki • Anti Debu',
                    stock_status: 'Tersedia',
                    description: 'Karpet motif grid arsitektural warna abu-silver modern. Sangat serasi untuk ruang direksi, ruang tunggu tamu kantor, maupun lobi apartemen.',
                    standard_sizes_json: [
                        { label: '160 × 230 cm (3,68 m²)', width_m: 1.6, length_m: 2.3 },
                        { label: '200 × 300 cm (6 m²)', width_m: 2.0, length_m: 3.0 },
                        { label: '240 × 340 cm (8,16 m²)', width_m: 2.4, length_m: 3.4 }
                    ],
                    advisor_tags_json: { rooms: ['kantor', 'rumah'], sizes: ['kecil', 'sedang'], budgets: ['nyaman'] },
                    is_featured: false, sort_order: 5
                },
                {
                    id: 5, category_id: 3,
                    slug: 'permadani-persia-klasik-medali-emas-navy',
                    sku: 'MK-PRM-001',
                    name: 'Permadani Persia Klasik Medali Emas-Navy (Impor)',
                    badge: 'Klasik Impor',
                    image_path: 'images/ig/DgL6ailTKVb_1.webp',
                    unit_type: 'sqm',
                    price_retail: 325000,
                    price_reseller: 265000,
                    min_reseller_qty: 3,
                    thickness: 'Tebal 12 mm',
                    material: 'Tenun Rapat Persia • Rumbai Putih',
                    origin: 'Impor Persia • Obras & Rumbai Rapi',
                    stock_status: 'Tersedia',
                    description: 'Permadani klasik dengan medali tengah emas-biru navy yang mewah, rumbai katun rapi, dan kerapatan benang tinggi. Laris manis untuk ruang tamu maupun stok reseller.',
                    standard_sizes_json: [
                        { label: '160 × 230 cm (3,68 m²)', width_m: 1.6, length_m: 2.3 },
                        { label: '200 × 300 cm (6 m²)', width_m: 2.0, length_m: 3.0 },
                        { label: '240 × 340 cm (8,16 m²)', width_m: 2.4, length_m: 3.4 }
                    ],
                    advisor_tags_json: { rooms: ['rumah', 'reseller'], sizes: ['kecil', 'sedang'], budgets: ['premium'] },
                    is_featured: true, sort_order: 8
                },
                {
                    id: 6, category_id: 3,
                    slug: 'permadani-klasik-persia-merah-marun-emas',
                    sku: 'MK-PRM-002',
                    name: 'Permadani Klasik Persia Merah Marun-Emas',
                    badge: 'Best Seller Klasik',
                    image_path: 'images/ig/DeGLjNwyXrY_1.webp',
                    unit_type: 'sqm',
                    price_retail: 315000,
                    price_reseller: 255000,
                    min_reseller_qty: 3,
                    thickness: 'Tebal 12 mm',
                    material: 'Tenun Rapat Heatset',
                    origin: 'Impor Persia • Motif Medali',
                    stock_status: 'Tersedia',
                    description: 'Permadani klasik merah marun, krem gading, dan aksen emas yang menghadirkan kesan elegan di ruang tamu dan ruang keluarga.',
                    standard_sizes_json: [
                        { label: '160 × 230 cm (3,68 m²)', width_m: 1.6, length_m: 2.3 },
                        { label: '200 × 300 cm (6 m²)', width_m: 2.0, length_m: 3.0 }
                    ],
                    advisor_tags_json: { rooms: ['rumah', 'reseller'], sizes: ['kecil', 'sedang'], budgets: ['nyaman', 'premium'] },
                    is_featured: false, sort_order: 9
                },
                {
                    id: 7, category_id: 3,
                    slug: 'permadani-modern-arabesque-biru-royal-putih',
                    sku: 'MK-PRM-003',
                    name: 'Permadani Modern Arabesque Biru Royal & Putih',
                    badge: 'Warna Favorit',
                    image_path: 'images/ig/Dd5tvZ0T5MZ_1.webp',
                    unit_type: 'sqm',
                    price_retail: 275000,
                    price_reseller: 220000,
                    min_reseller_qty: 3,
                    thickness: 'Tebal 11 mm',
                    material: 'Polypropylene Heatset Turki',
                    origin: 'Impor Turki • Obras Keliling',
                    stock_status: 'Tersedia',
                    description: 'Motif damask arabesque bernuansa biru royal dan putih bersih yang segar untuk interior minimalis modern.',
                    standard_sizes_json: [
                        { label: '160 × 230 cm (3,68 m²)', width_m: 1.6, length_m: 2.3 },
                        { label: '200 × 290 cm (5,8 m²)', width_m: 2.0, length_m: 2.9 }
                    ],
                    advisor_tags_json: { rooms: ['rumah', 'reseller'], sizes: ['kecil', 'sedang'], budgets: ['nyaman'] },
                    is_featured: true, sort_order: 10
                },
                {
                    id: 8, category_id: 3,
                    slug: 'permadani-modern-abstrak-navy-mustard-gold',
                    sku: 'MK-PRM-004',
                    name: 'Permadani Modern Abstrak Navy & Mustard Gold',
                    badge: 'Motif Kekinian',
                    image_path: 'images/ig/Dfs6ty8y8Lg_1.webp',
                    unit_type: 'sqm',
                    price_retail: 265000,
                    price_reseller: 215000,
                    min_reseller_qty: 3,
                    thickness: 'Tebal 10 mm',
                    material: 'Soft Heatset Turki',
                    origin: 'Impor Turki • Mudah Divacuum',
                    stock_status: 'Tersedia',
                    description: 'Perpaduan warna biru navy, krem, dan mustard gold berpola abstrak kontemporer yang cepat laku di pasaran reseller.',
                    standard_sizes_json: [
                        { label: '160 × 230 cm (3,68 m²)', width_m: 1.6, length_m: 2.3 },
                        { label: '200 × 300 cm (6 m²)', width_m: 2.0, length_m: 3.0 }
                    ],
                    advisor_tags_json: { rooms: ['rumah', 'kantor', 'reseller'], sizes: ['kecil', 'sedang'], budgets: ['ekonomis', 'nyaman'] },
                    is_featured: false, sort_order: 11
                },
                {
                    id: 9, category_id: 3,
                    slug: 'permadani-minimalis-gelombang-abu-putih',
                    sku: 'MK-PRM-005',
                    name: 'Permadani Minimalis Gelombang Abu-Putih',
                    badge: 'Minimalis Rumah',
                    image_path: 'images/ig/DfQvrpYyehR_1.webp',
                    unit_type: 'sqm',
                    price_retail: 255000,
                    price_reseller: 205000,
                    min_reseller_qty: 3,
                    thickness: 'Tebal 10 mm',
                    material: 'Polypropylene Anti-Debu',
                    origin: 'Impor Turki • Ringan & Rapi',
                    stock_status: 'Tersedia',
                    description: 'Motif garis gelombang monokrom abu-putih yang sangat pas untuk lantai granit rumah modern atau ruang santai keluarga.',
                    standard_sizes_json: [
                        { label: '160 × 230 cm (3,68 m²)', width_m: 1.6, length_m: 2.3 },
                        { label: '200 × 300 cm (6 m²)', width_m: 2.0, length_m: 3.0 }
                    ],
                    advisor_tags_json: { rooms: ['rumah', 'reseller'], sizes: ['kecil', 'sedang'], budgets: ['ekonomis', 'nyaman'] },
                    is_featured: false, sort_order: 12
                },
                {
                    id: 10, category_id: 3,
                    slug: 'permadani-vintage-persia-medali-biru-dongker',
                    sku: 'MK-PRM-006',
                    name: 'Permadani Vintage Persia Medali Biru Dongker',
                    badge: 'Vintage Turki',
                    image_path: 'images/ig/DelbP0bSYlx_1.webp',
                    unit_type: 'sqm',
                    price_retail: 295000,
                    price_reseller: 240000,
                    min_reseller_qty: 3,
                    thickness: 'Tebal 11 mm',
                    material: 'Silk-Touch Viscose Blend',
                    origin: 'Impor Turki • Rumbai Halus',
                    stock_status: 'Tersedia',
                    description: 'Efek washed vintage biru dongker dengan gradasi warna lembut dan kilau halus, memberi nuansa mewah yang tenang.',
                    standard_sizes_json: [
                        { label: '160 × 230 cm (3,68 m²)', width_m: 1.6, length_m: 2.3 },
                        { label: '200 × 300 cm (6 m²)', width_m: 2.0, length_m: 3.0 }
                    ],
                    advisor_tags_json: { rooms: ['rumah'], sizes: ['sedang'], budgets: ['nyaman', 'premium'] },
                    is_featured: false, sort_order: 13
                },
                {
                    id: 11, category_id: 3,
                    slug: 'permadani-abstrak-hijau-zamrud-putih-gading',
                    sku: 'MK-PRM-007',
                    name: 'Permadani Abstrak Hijau Zamrud & Putih Gading',
                    badge: 'Rumbai Katun',
                    image_path: 'images/ig/DeLX0qyS_jB_1.webp',
                    unit_type: 'sqm',
                    price_retail: 265000,
                    price_reseller: 215000,
                    min_reseller_qty: 3,
                    thickness: 'Tebal 11 mm',
                    material: 'Soft Heatset Turki',
                    origin: 'Impor Turki • Rumbai Rapi',
                    stock_status: 'Tersedia',
                    description: 'Permadani putih gading dengan sentuhan tekstur hijau zamrud yang menyejukkan ruang tamu dan kamar tidur.',
                    standard_sizes_json: [
                        { label: '160 × 230 cm (3,68 m²)', width_m: 1.6, length_m: 2.3 },
                        { label: '200 × 300 cm (6 m²)', width_m: 2.0, length_m: 3.0 }
                    ],
                    advisor_tags_json: { rooms: ['rumah', 'reseller'], sizes: ['kecil', 'sedang'], budgets: ['nyaman'] },
                    is_featured: false, sort_order: 14
                },
                {
                    id: 12, category_id: 3,
                    slug: 'permadani-modern-abstrak-monokrom-hitam-putih',
                    sku: 'MK-PRM-008',
                    name: 'Permadani Modern Abstrak Monokrom Hitam-Putih',
                    badge: 'Interior Modern',
                    image_path: 'images/ig/DgENZccyepd_1.webp',
                    unit_type: 'sqm',
                    price_retail: 260000,
                    price_reseller: 210000,
                    min_reseller_qty: 3,
                    thickness: 'Tebal 10 mm',
                    material: 'Polypropylene Heatset',
                    origin: 'Impor Turki • Obras Abu Rapi',
                    stock_status: 'Tersedia',
                    description: 'Motif abstrak kontras hitam, abu, dan putih gading untuk rumah bergaya modern industrial maupun ruang studio.',
                    standard_sizes_json: [
                        { label: '160 × 230 cm (3,68 m²)', width_m: 1.6, length_m: 2.3 },
                        { label: '200 × 300 cm (6 m²)', width_m: 2.0, length_m: 3.0 }
                    ],
                    advisor_tags_json: { rooms: ['rumah', 'kantor'], sizes: ['kecil', 'sedang'], budgets: ['ekonomis', 'nyaman'] },
                    is_featured: false, sort_order: 15
                },
                {
                    id: 13, category_id: 3,
                    slug: 'permadani-modern-abstrak-terakota-biru-pastel',
                    sku: 'MK-PRM-009',
                    name: 'Permadani Modern Abstrak Terakota & Biru Pastel',
                    badge: 'Tekstur Distressed',
                    image_path: 'images/ig/Df3VBYaSc1d_1.webp',
                    unit_type: 'sqm',
                    price_retail: 270000,
                    price_reseller: 218000,
                    min_reseller_qty: 3,
                    thickness: 'Tebal 10 mm',
                    material: 'Polypropylene Heatset Turki',
                    origin: 'Impor Turki • Anti Pudar',
                    stock_status: 'Tersedia',
                    description: 'Perpaduan artistik terakota hangat dan biru pastel lembut dengan efek tenun vintage modern.',
                    standard_sizes_json: [
                        { label: '160 × 230 cm (3,68 m²)', width_m: 1.6, length_m: 2.3 },
                        { label: '200 × 300 cm (6 m²)', width_m: 2.0, length_m: 3.0 }
                    ],
                    advisor_tags_json: { rooms: ['rumah'], sizes: ['kecil', 'sedang'], budgets: ['nyaman'] },
                    is_featured: false, sort_order: 16
                },
                {
                    id: 14, category_id: 3,
                    slug: 'permadani-klasik-vintage-hitam-zaitun',
                    sku: 'MK-PRM-010',
                    name: 'Permadani Klasik Vintage Hitam-Zaitun',
                    badge: 'Edisi Terbatas',
                    image_path: 'images/ig/DfiufjxyS_x_1.webp',
                    unit_type: 'sqm',
                    price_retail: 285000,
                    price_reseller: 230000,
                    min_reseller_qty: 3,
                    thickness: 'Tebal 11 mm',
                    material: 'Heatset & Polyester Kilau',
                    origin: 'Impor Turki • Motif Medali Gelap',
                    stock_status: 'Tersedia',
                    description: 'Permadani motif medali klasik dengan aksen border hijau zaitun dan dasar hitam-krem yang tegas dan tidak mudah terlihat kotor.',
                    standard_sizes_json: [
                        { label: '160 × 230 cm (3,68 m²)', width_m: 1.6, length_m: 2.3 },
                        { label: '200 × 300 cm (6 m²)', width_m: 2.0, length_m: 3.0 }
                    ],
                    advisor_tags_json: { rooms: ['rumah'], sizes: ['sedang'], budgets: ['nyaman', 'premium'] },
                    is_featured: false, sort_order: 17
                },
                {
                    id: 15, category_id: 3,
                    slug: 'karpet-bulu-timbul-3d-floral-magenta',
                    sku: 'MK-PRM-011',
                    name: 'Karpet Bulu Timbul 3D Floral Magenta-Putih',
                    badge: 'Empuk Ruang Keluarga',
                    image_path: 'images/ig/DevMO9Syu83_1.webp',
                    unit_type: 'sqm',
                    price_retail: 245000,
                    price_reseller: 195000,
                    min_reseller_qty: 3,
                    thickness: 'Tebal 22 mm',
                    material: 'Soft Plush Carving 3D',
                    origin: 'Bulu Tebal Lembut • Favorit Ibu Rumah Tangga',
                    stock_status: 'Tersedia',
                    description: 'Karpet bulu lembut berukir timbul 3D motif bunga magenta & putih bersih. Sangat empuk untuk ruang keluarga dan kamar anak.',
                    standard_sizes_json: [
                        { label: '150 × 200 cm (3 m²)', width_m: 1.5, length_m: 2.0 },
                        { label: '200 × 300 cm (6 m²)', width_m: 2.0, length_m: 3.0 }
                    ],
                    advisor_tags_json: { rooms: ['rumah', 'reseller'], sizes: ['kecil', 'sedang'], budgets: ['ekonomis', 'nyaman'] },
                    is_featured: false, sort_order: 18
                },
                {
                    id: 16, category_id: 4,
                    slug: 'sajadah-imam-tebal-turki-kabah-cokelat-abu',
                    sku: 'MK-SJD-001',
                    name: "Sajadah Imam Tebal Turki Motif Ka'bah (Cokelat & Abu)",
                    badge: 'Impor Turki Tebal',
                    image_path: 'images/ig/DfBTmf6SDGA_1.webp',
                    unit_type: 'pcs',
                    price_retail: 385000,
                    price_reseller: 310000,
                    min_reseller_qty: 5,
                    thickness: 'Tebal 14 mm',
                    material: 'Velvet Heatset Turki + Rumbai',
                    origin: 'Impor Turki • Ukuran Besar 80×120 cm',
                    stock_status: 'Tersedia',
                    description: "Sajadah imam dan sajadah tebal eksklusif motif Ka'bah dengan detail lampu gantung masjid. Sangat empuk di lutut dan laris untuk paket reseller maupun hadiah.",
                    standard_sizes_json: [{ label: 'Ukuran Besar 80 × 120 cm (1 Helai)', width_m: 0.8, length_m: 1.2 }],
                    advisor_tags_json: { rooms: ['masjid', 'reseller'], sizes: ['kecil'], budgets: ['nyaman', 'premium'] },
                    is_featured: true, sort_order: 19
                },
                {
                    id: 17, category_id: 4,
                    slug: 'sajadah-tebal-impor-turki-kabah-abu-silver',
                    sku: 'MK-SJD-002',
                    name: "Sajadah Tebal Impor Turki Motif Ka'bah Abu-Silver",
                    badge: 'Laris Reseller',
                    image_path: 'images/ig/DeqM833SrR1_1.webp',
                    unit_type: 'pcs',
                    price_retail: 375000,
                    price_reseller: 300000,
                    min_reseller_qty: 5,
                    thickness: 'Tebal 14 mm',
                    material: 'Velvet Heatset Turki',
                    origin: 'Impor Turki • Ukuran 80×120 cm',
                    stock_status: 'Tersedia',
                    description: "Sajadah tebal Turki warna abu-silver elegan motif Ka'bah dan ornamen floral pastel di bagian tepi, dilengkapi rumbai katun putih.",
                    standard_sizes_json: [{ label: 'Ukuran Besar 80 × 120 cm (1 Helai)', width_m: 0.8, length_m: 1.2 }],
                    advisor_tags_json: { rooms: ['masjid', 'reseller'], sizes: ['kecil'], budgets: ['nyaman'] },
                    is_featured: false, sort_order: 20
                },
                {
                    id: 18, category_id: 4,
                    slug: 'sajadah-imam-tebal-mihrab-mauve-krem',
                    sku: 'MK-SJD-003',
                    name: 'Sajadah Imam Tebal Motif Mihrab Mauve-Krem',
                    badge: 'Empuk & Lembut',
                    image_path: 'images/ig/Dd-VXEXT7ws_1.webp',
                    unit_type: 'pcs',
                    price_retail: 345000,
                    price_reseller: 275000,
                    min_reseller_qty: 5,
                    thickness: 'Tebal 12 mm',
                    material: 'Velvet Polypropylene Turki',
                    origin: 'Impor Turki • Rumbai Putih',
                    stock_status: 'Tersedia',
                    description: 'Sajadah motif mihrab klasik warna mauve-krem yang lembut dan nyaman untuk ibadah harian maupun hampers keluarga.',
                    standard_sizes_json: [{ label: 'Ukuran 70 × 115 cm (1 Helai)', width_m: 0.7, length_m: 1.15 }],
                    advisor_tags_json: { rooms: ['masjid', 'rumah', 'reseller'], sizes: ['kecil'], budgets: ['ekonomis', 'nyaman'] },
                    is_featured: false, sort_order: 21
                },
                {
                    id: 19, category_id: 4,
                    slug: 'sajadah-imam-turki-kubah-biru-hijau',
                    sku: 'MK-SJD-004',
                    name: 'Sajadah Imam Turki Motif Kubah Biru-Hijau',
                    badge: 'Kualitas Imam',
                    image_path: 'images/ig/Dd0GrriyAK3_1.webp',
                    unit_type: 'pcs',
                    price_retail: 365000,
                    price_reseller: 295000,
                    min_reseller_qty: 5,
                    thickness: 'Tebal 13 mm',
                    material: 'Velvet Heatset Turki',
                    origin: 'Impor Turki • Ukuran Besar',
                    stock_status: 'Tersedia',
                    description: 'Sajadah imam bergambar kubah masjid warna biru langit dan bingkai hijau zaitun dengan detail floral klasik.',
                    standard_sizes_json: [{ label: 'Ukuran 80 × 120 cm (1 Helai)', width_m: 0.8, length_m: 1.2 }],
                    advisor_tags_json: { rooms: ['masjid', 'reseller'], sizes: ['kecil'], budgets: ['nyaman'] },
                    is_featured: false, sort_order: 22
                },
                {
                    id: 20, category_id: 4,
                    slug: 'sajadah-tebal-impor-turki-biru-royal-langit',
                    sku: 'MK-SJD-005',
                    name: 'Sajadah Tebal Impor Turki Biru Royal & Biru Langit',
                    badge: 'Paket Grosir',
                    image_path: 'images/ig/Ddp4GyDyapL_1.webp',
                    unit_type: 'pcs',
                    price_retail: 360000,
                    price_reseller: 290000,
                    min_reseller_qty: 5,
                    thickness: 'Tebal 13 mm',
                    material: 'Benang Halus Turki + Rumbai Emas',
                    origin: 'Impor Turki • Stok Tanah Abang',
                    stock_status: 'Tersedia',
                    description: 'Tersedia varian biru royal motif taman klasik dan biru langit motif pilar masjid, lengkap dengan rumbai cokelat keemasan.',
                    standard_sizes_json: [{ label: 'Ukuran 80 × 120 cm (1 Helai)', width_m: 0.8, length_m: 1.2 }],
                    advisor_tags_json: { rooms: ['masjid', 'reseller'], sizes: ['kecil'], budgets: ['ekonomis', 'nyaman'] },
                    is_featured: false, sort_order: 23
                }
            ],

            addons: [
                { id: 1, slug: 'obras-gratis', name: 'Obras Keliling & Finishing Rapi', pricing_type: 'perimeter', rate: 0, rate_label: 'GRATIS (Promo Marhaba)', is_free_promo: true, is_active: true, sort_order: 1 },
                { id: 2, slug: 'setting-pasang', name: 'Jasa Setting, Ukur & Pasang Tim Marhaba', pricing_type: 'area', rate: 0, rate_label: 'GRATIS (Area Layanan)', is_free_promo: true, is_active: true, sort_order: 2 },
                { id: 3, slug: 'sajadah-imam', name: 'Bonus Sajadah Imam (Pesanan Karpet Masjid)', pricing_type: 'flat', rate: 0, rate_label: 'GRATIS', is_free_promo: true, is_active: true, sort_order: 3 },
                { id: 4, slug: 'antislip', name: 'Tambahan Lapisan Antislip Bawah', pricing_type: 'area', rate: 35000, rate_label: 'Rp 35.000 / m²', is_free_promo: false, is_active: true, sort_order: 4 }
            ],

            portfolios: [
                {
                    id: 1,
                    title: 'Pemasangan Karpet Musholla Kantor',
                    category_label: 'Dokumentasi Asli @tanahabangkarpets',
                    location: 'Jakarta',
                    image_path: 'images/ig/DfJHB5CyiLh_1.jpg',
                    summary: 'Pemasangan karpet roll musholla kantor lengkap dengan pemotongan rapi di sudut dinding dan plint agar jamaah nyaman beribadah.',
                    sort_order: 1
                },
                {
                    id: 2,
                    title: 'Rak Stok Grosir & Reseller Tanah Abang',
                    category_label: 'Showroom Pusat Jl. K.H. Mas Mansyur No. 24',
                    location: 'Tanah Abang, Jakarta Pusat',
                    image_path: 'images/ig/DRgl__akpe0_1.jpg',
                    summary: 'Ratusan roll karpet masjid dan permadani impor Turki & Persia siap pilih langsung untuk reseller maupun proyek DKM seluruh Indonesia.',
                    sort_order: 2
                },
                {
                    id: 3,
                    title: 'Koleksi Roll Karpet Masjid Impor Turki',
                    category_label: 'Dokumentasi Asli @tanahabangkarpets',
                    location: 'Tanah Abang, Jakarta Pusat',
                    image_path: 'images/ig/DZT4AZsx_el_1.jpg',
                    summary: 'Berbagai motif karpet roll masjid impor asli Turki & Persia lengkap dengan layanan free antar sampel, obras keliling, dan setting.',
                    sort_order: 3
                }
            ],

            instagramPosts: [
                { shortcode: 'DgL6ailTKVb', url: 'https://www.instagram.com/p/DgL6ailTKVb/', image_path: 'images/ig/DgL6ailTKVb_1.webp', is_video: false, likes: 1, posted_at: '2026-11-26T01:21:28+00:00' },
                { shortcode: 'DgENZccyepd', url: 'https://www.instagram.com/p/DgENZccyepd/', image_path: 'images/ig/DgENZccyepd_1.webp', is_video: false, likes: 1, posted_at: '2026-11-23T01:33:23+00:00' },
                { shortcode: 'Df3VBYaSc1d', url: 'https://www.instagram.com/p/Df3VBYaSc1d/', image_path: 'images/ig/Df3VBYaSc1d_1.webp', is_video: false, likes: 1, posted_at: '2026-11-18T01:29:53+00:00' },
                { shortcode: 'Dfs6ty8y8Lg', url: 'https://www.instagram.com/p/Dfs6ty8y8Lg/', image_path: 'images/ig/Dfs6ty8y8Lg_1.webp', is_video: false, likes: 1, posted_at: '2026-11-14T00:27:37+00:00' },
                { shortcode: 'DfiufjxyS_x', url: 'https://www.instagram.com/p/DfiufjxyS_x/', image_path: 'images/ig/DfiufjxyS_x_1.webp', is_video: false, likes: 1, posted_at: '2026-11-10T01:28:24+00:00' },
                { shortcode: 'DfQvrpYyehR', url: 'https://www.instagram.com/p/DfQvrpYyehR/', image_path: 'images/ig/DfQvrpYyehR_1.webp', is_video: false, likes: 1, posted_at: '2026-11-03T01:52:28+00:00' },
                { shortcode: 'DfJHB5CyiLh', url: 'https://www.instagram.com/p/DfJHB5CyiLh/', image_path: 'images/ig/DfJHB5CyiLh_1.jpg', is_video: true, likes: 2, posted_at: '2026-10-31T02:46:43+00:00' },
                { shortcode: 'DfBTmf6SDGA', url: 'https://www.instagram.com/p/DfBTmf6SDGA/', image_path: 'images/ig/DfBTmf6SDGA_1.webp', is_video: false, likes: 2, posted_at: '2026-10-28T01:58:29+00:00' },
                { shortcode: 'De8NS5LSyqX', url: 'https://www.instagram.com/p/De8NS5LSyqX/', image_path: 'images/ig/De8NS5LSyqX_1.webp', is_video: false, likes: 2, posted_at: '2026-10-26T02:27:11+00:00' },
                { shortcode: 'DevMO9Syu83', url: 'https://www.instagram.com/p/DevMO9Syu83/', image_path: 'images/ig/DevMO9Syu83_1.webp', is_video: false, likes: 1, posted_at: '2026-10-21T01:07:46+00:00' },
                { shortcode: 'DeqM833SrR1', url: 'https://www.instagram.com/p/DeqM833SrR1/', image_path: 'images/ig/DeqM833SrR1_1.webp', is_video: false, likes: 1, posted_at: '2026-10-19T02:37:52+00:00' },
                { shortcode: 'DelbP0bSYlx', url: 'https://www.instagram.com/p/DelbP0bSYlx/', image_path: 'images/ig/DelbP0bSYlx_1.webp', is_video: false, likes: 1, posted_at: '2026-10-17T06:06:34+00:00' },
                { shortcode: 'DeLX0qyS_jB', url: 'https://www.instagram.com/p/DeLX0qyS_jB/', image_path: 'images/ig/DeLX0qyS_jB_1.webp', is_video: false, likes: 1, posted_at: '2026-10-07T03:16:23+00:00' },
                { shortcode: 'DeGLjNwyXrY', url: 'https://www.instagram.com/p/DeGLjNwyXrY/', image_path: 'images/ig/DeGLjNwyXrY_1.webp', is_video: false, likes: 1, posted_at: '2026-10-05T02:52:56+00:00' },
                { shortcode: 'Dd-VXEXT7ws', url: 'https://www.instagram.com/p/Dd-VXEXT7ws/', image_path: 'images/ig/Dd-VXEXT7ws_1.webp', is_video: false, likes: 1, posted_at: '2026-10-02T01:44:45+00:00' },
                { shortcode: 'Dd5tvZ0T5MZ', url: 'https://www.instagram.com/p/Dd5tvZ0T5MZ/', image_path: 'images/ig/Dd5tvZ0T5MZ_1.webp', is_video: false, likes: 2, posted_at: '2026-09-30T06:41:35+00:00' },
                { shortcode: 'Dd0GrriyAK3', url: 'https://www.instagram.com/p/Dd0GrriyAK3/', image_path: 'images/ig/Dd0GrriyAK3_1.webp', is_video: false, likes: 1, posted_at: '2026-09-28T02:24:05+00:00' },
                { shortcode: 'Ddp4GyDyapL', url: 'https://www.instagram.com/p/Ddp4GyDyapL/', image_path: 'images/ig/Ddp4GyDyapL_1.webp', is_video: false, likes: 1, posted_at: '2026-09-24T03:04:22+00:00' },
                { shortcode: 'DZT4AZsx_el', url: 'https://www.instagram.com/p/DZT4AZsx_el/', image_path: 'images/ig/DZT4AZsx_el_1.jpg', is_video: true, likes: 4, posted_at: '2026-06-08T03:55:33+00:00' },
                { shortcode: 'DRgl__akpe0', url: 'https://www.instagram.com/p/DRgl__akpe0/', image_path: 'images/ig/DRgl__akpe0_1.jpg', is_video: true, likes: 126, posted_at: '2025-11-26T06:16:27+00:00' }
            ],

            orders: [
                {
                    id: 1,
                    invoice_number: 'MK-20261129-001',
                    order_source: 'storefront',
                    buyer_type: 'reseller',
                    customer_name: 'Toko Karpet Berkah (Reseller)',
                    customer_phone: '081299887766',
                    customer_city: 'Bandung, Jawa Barat',
                    customer_address: '',
                    subtotal: 10224000,
                    addons_total: 0,
                    discount_amount: 0,
                    shipping_cost: 0,
                    total_amount: 10224000,
                    dp_amount: 5000000,
                    status: 'Dikonfirmasi WA',
                    payment_status: 'DP',
                    notes: 'Free Ongkir ke ekspedisi Bandung + bonus sajadah imam.',
                    issued_at: isoHoursAgo(24),
                    items: [
                        {
                            product_id: 1,
                            item_name: 'Karpet Masjid Roll Turki Marun Polkadot & Border Emas',
                            size_mode: 'standard',
                            dimension_label: 'Roll 1,2 × 12 m (14,4 m²)',
                            width_m: 1.2,
                            length_m: 12.0,
                            area_sqm: 14.4,
                            qty: 2,
                            unit_price: 355000,
                            addons_json: [
                                { name: 'Obras Keliling & Finishing Rapi', rate_label: 'GRATIS (Promo Marhaba)', amount: 0 },
                                { name: 'Bonus Sajadah Imam (Pesanan Karpet Masjid)', rate_label: 'GRATIS', amount: 0 }
                            ],
                            addons_amount: 0,
                            line_total: 10224000
                        }
                    ]
                },
                {
                    id: 2,
                    invoice_number: 'MK-20261129-002',
                    order_source: 'storefront',
                    buyer_type: 'retail',
                    customer_name: 'PT Maju Bersama Nusantara',
                    customer_phone: '081311223344',
                    customer_city: 'Sudirman, Jakarta Pusat',
                    customer_address: '',
                    subtotal: 3060000,
                    addons_total: 0,
                    discount_amount: 0,
                    shipping_cost: 0,
                    total_amount: 3060000,
                    dp_amount: 0,
                    status: 'Baru',
                    payment_status: 'Belum Bayar',
                    notes: 'Minta tim bawa sampel ke kantor jam 10.00 WIB.',
                    issued_at: isoHoursAgo(5),
                    items: [
                        {
                            product_id: 4,
                            item_name: 'Karpet Kantor & Lounge Geometris Abu-Silver',
                            size_mode: 'standard',
                            dimension_label: '200 × 300 cm (6 m²)',
                            width_m: 2.0,
                            length_m: 3.0,
                            area_sqm: 6.0,
                            qty: 2,
                            unit_price: 255000,
                            addons_json: [
                                { name: 'Jasa Setting, Ukur & Pasang Tim Marhaba', rate_label: 'GRATIS (Area Layanan)', amount: 0 }
                            ],
                            addons_amount: 0,
                            line_total: 3060000
                        }
                    ]
                },
                {
                    id: 3,
                    invoice_number: 'MK-MNL-20261130-001',
                    order_source: 'manual',
                    buyer_type: 'reseller',
                    customer_name: 'H. Ridwan (Reseller Al-Barkat Surabaya)',
                    customer_phone: '081555667788',
                    customer_city: 'Surabaya, Jawa Timur',
                    customer_address: 'Jl. KH Mas Mansyur No. 112, Surabaya',
                    subtotal: 6320000,
                    addons_total: 0,
                    discount_amount: 120000,
                    shipping_cost: 0,
                    total_amount: 6200000,
                    dp_amount: 3000000,
                    status: 'Diproses',
                    payment_status: 'DP',
                    notes: 'Nota Manual showroom Tanah Abang. Free Ongkir kargo ke Surabaya.',
                    issued_at: isoHoursAgo(1),
                    items: [
                        {
                            product_id: 5,
                            item_name: 'Permadani Persia Klasik Medali Emas-Navy (Impor)',
                            size_mode: 'manual',
                            dimension_label: '200 × 300 cm (6 m²)',
                            width_m: 2.0,
                            length_m: 3.0,
                            area_sqm: 6.0,
                            qty: 3,
                            unit_price: 1590000,
                            addons_json: [],
                            addons_amount: 0,
                            line_total: 4770000
                        },
                        {
                            product_id: 16,
                            item_name: "Sajadah Imam Tebal Turki Motif Ka'bah (Cokelat & Abu)",
                            size_mode: 'manual',
                            dimension_label: '80 × 120 cm',
                            width_m: 0.8,
                            length_m: 1.2,
                            area_sqm: 0.96,
                            qty: 5,
                            unit_price: 310000,
                            addons_json: [],
                            addons_amount: 0,
                            line_total: 1550000
                        }
                    ]
                }
            ],

            nextIds: {
                product: 21,
                order: 4
            }
        };
    };
})(window);
