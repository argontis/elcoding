(function (window) {
    'use strict';

    function pad2(n) {
        return String(n).padStart(2, '0');
    }

    function toIsoDate(d) {
        return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
    }

    function todayIso() {
        return toIsoDate(new Date());
    }

    function subDaysIso(days) {
        var d = new Date();
        d.setDate(d.getDate() - days);
        return toIsoDate(d);
    }

    function lastMonthIso(day) {
        var d = new Date();
        d.setDate(1);
        d.setMonth(d.getMonth() - 1);
        var maxDay = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
        d.setDate(Math.min(day || 11, maxDay));
        return toIsoDate(d);
    }

    function nowDateTimeIso() {
        var d = new Date();
        return toIsoDate(d) + ' ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes());
    }

    function subDaysDateTimeIso(days, hhmm) {
        return subDaysIso(days) + ' ' + (hhmm || '10:30');
    }

    var MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
    var MONTHS_LONG = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
    var DAYS_LONG = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];

    function parseLocalDate(iso) {
        if (!iso) {
            return null;
        }
        var datePart = String(iso).slice(0, 10);
        var parts = datePart.split('-');
        if (parts.length !== 3) {
            return null;
        }
        return new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    }

    function formatDateId(iso, style) {
        var d = parseLocalDate(iso);
        if (!d || isNaN(d.getTime())) {
            return iso || '-';
        }
        if (style === 'short') {
            return pad2(d.getDate()) + '/' + pad2(d.getMonth() + 1) + '/' + d.getFullYear();
        }
        if (style === 'dayMonth') {
            return pad2(d.getDate()) + ' ' + MONTHS_SHORT[d.getMonth()];
        }
        if (style === 'weekday') {
            return DAYS_LONG[d.getDay()] + ', ' + pad2(d.getDate()) + ' ' + MONTHS_LONG[d.getMonth()] + ' ' + d.getFullYear();
        }
        return pad2(d.getDate()) + ' ' + MONTHS_SHORT[d.getMonth()] + ' ' + d.getFullYear();
    }

    function formatRupiah(value, withPrefix) {
        var num = Math.round(Number(value) || 0);
        var neg = num < 0;
        var absStr = String(Math.abs(num)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
        if (withPrefix === false) {
            return (neg ? '-' : '') + absStr;
        }
        return (neg ? '-Rp ' : 'Rp ') + absStr;
    }

    function parseRupiah(str) {
        if (typeof str === 'number') {
            return isFinite(str) ? str : 0;
        }
        var cleaned = String(str || '').replace(/[^\d]/g, '');
        return cleaned ? Number(cleaned) : 0;
    }

    function escapeHtml(value) {
        return String(value === null || value === undefined ? '' : value)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function downloadCsv(filename, headers, rows) {
        function cell(v) {
            var s = String(v === null || v === undefined ? '' : v);
            if (/[",\n\r]/.test(s)) {
                return '"' + s.replace(/"/g, '""') + '"';
            }
            return s;
        }
        var lines = [headers.map(cell).join(',')];
        rows.forEach(function (row) {
            lines.push(row.map(cell).join(','));
        });
        var blob = new Blob(['\uFEFF' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(function () {
            URL.revokeObjectURL(url);
        }, 1000);
    }

    var ROLE_LABELS = {
        super_admin: 'Super Admin',
        admin_toko: 'Admin Toko',
        admin_gudang: 'Admin Gudang',
        admin_acc: 'Admin Keuangan'
    };

    var ADMIN_ONLY_ROUTES = ['users', 'stores', 'announcements', 'activity-logs'];

    var ROLE_ALLOWED = {
        super_admin: null,
        admin_toko: ['beranda', 'template-import', 'invoices', 'invoices/create', 'statistik-penjualan', 'products', 'product-transfers', 'pembelian-barang', 'invoice-payments', 'cash-transfers', 'expenses', 'piutang-page', 'pending-payments', 'laporan-kas-bulanan'],
        admin_gudang: ['beranda', 'template-import', 'products', 'product-transfers', 'pembelian-barang'],
        admin_acc: ['beranda', 'template-import', 'invoices', 'statistik-penjualan', 'invoice-payments', 'cash-transfers', 'expenses', 'piutang-page', 'pending-payments', 'laporan-kas-bulanan']
    };

    function baseRoute(route) {
        var clean = String(route || 'beranda').replace(/^#\/?/, '').split('?')[0];
        if (clean.indexOf('invoices/create') === 0) {
            return 'invoices/create';
        }
        return clean.split('/')[0] || 'beranda';
    }

    function canAccess(role, route) {
        if (route === 'login') {
            return true;
        }
        var key = baseRoute(route);
        if (role === 'super_admin') {
            return true;
        }
        if (ADMIN_ONLY_ROUTES.indexOf(key) !== -1) {
            return false;
        }
        var allowed = ROLE_ALLOWED[role];
        if (!allowed) {
            return true;
        }
        return allowed.indexOf(key) !== -1;
    }

    function canViewAllStores(role) {
        return role === 'super_admin' || role === 'admin_acc';
    }

    function canViewCostPrice(role) {
        return role === 'super_admin' || role === 'admin_gudang';
    }

    function defaultRouteForRole(role) {
        if (role === 'admin_acc') {
            return 'invoice-payments';
        }
        if (role === 'admin_gudang') {
            return 'products';
        }
        return 'beranda';
    }

    function createInitialState() {
        var today = todayIso();
        var d1 = subDaysIso(1);
        var d2 = subDaysIso(2);
        var d3 = subDaysIso(3);
        var d4 = subDaysIso(4);
        var d5 = subDaysIso(5);
        var lm = lastMonthIso(11);
        var lm2 = lastMonthIso(13);

        var stores = [
            {
                id: 1,
                code: 'PST',
                name: 'Istana Al-Barkat Pusat',
                is_main: true,
                phone_number: '0813-8999-6500',
                fax: '(021) 7666 270',
                email: 'al_barkat0007@yahoo.com',
                website: 'www.albarkat-carpets.com',
                address: 'Jl. RS. Fatmawati Raya No.28 AA 1, Cipete Selatan, Cilandak, Jakarta Selatan 12420'
            },
            {
                id: 2,
                code: 'KMG',
                name: 'Cabang Kemang',
                is_main: false,
                phone_number: '021-7199-8800',
                fax: '(021) 7199 8801',
                email: 'kemang@albarkat-carpets.com',
                website: 'www.albarkat-carpets.com',
                address: 'Jl. Kemang Raya No.45, Bangka, Mampang Prapatan, Jakarta Selatan'
            },
            {
                id: 3,
                code: 'KLG',
                name: 'Cabang Kelapa Gading',
                is_main: false,
                phone_number: '021-4585-9900',
                fax: '(021) 4585 9901',
                email: 'kelapagading@albarkat-carpets.com',
                website: 'www.albarkat-carpets.com',
                address: 'Jl. Boulevard Raya Blok QA3 No.12, Kelapa Gading, Jakarta Utara'
            }
        ];

        var users = [
            {
                id: 1,
                username: 'superadmin',
                password: '1234',
                name: 'Haji Malik (Super Admin)',
                initials: 'HM',
                email: 'superadmin@albarkat.test',
                store_id: 1,
                role: 'super_admin',
                is_active: true
            },
            {
                id: 2,
                username: 'admintoko',
                password: '1234',
                name: 'Siti Aminah (Admin Kemang)',
                initials: 'SA',
                email: 'admintoko@albarkat.test',
                store_id: 2,
                role: 'admin_toko',
                is_active: true
            },
            {
                id: 3,
                username: 'admingudang',
                password: '1234',
                name: 'Budi Santoso (Admin Gudang)',
                initials: 'BS',
                email: 'admingudang@albarkat.test',
                store_id: 1,
                role: 'admin_gudang',
                is_active: true
            },
            {
                id: 4,
                username: 'adminacc',
                password: '1234',
                name: 'Dewi Lestari (Admin Keuangan)',
                initials: 'DL',
                email: 'adminacc@albarkat.test',
                store_id: 1,
                role: 'admin_acc',
                is_active: true
            },
            {
                id: 5,
                username: 'staffnonaktif',
                password: '1234',
                name: 'Rudi Hartono (Nonaktif)',
                initials: 'RH',
                email: 'staffnonaktif@albarkat.test',
                store_id: 3,
                role: 'admin_toko',
                is_active: false
            }
        ];

        var catalogSeed = [
            { id: 1, name: 'Al-Abeer', img1: 'assets/images/al-abeer.jpg', img2: 'assets/images/qatar.jpg' },
            { id: 2, name: 'Afghan Beljik', img1: 'assets/images/afghan-beljik.jpeg', img2: 'assets/images/vintage.jpeg' },
            { id: 3, name: 'Al Mubarak', img1: 'assets/images/qatar.jpg', img2: 'assets/images/al-abeer.jpg' },
            { id: 4, name: 'Abstract', img1: 'assets/images/abstrak.jpg', img2: 'assets/images/vintage.jpeg' },
            { id: 5, name: 'Irani', img1: 'assets/images/al-abeer.jpg', img2: 'assets/images/afghan-beljik.jpeg' },
            { id: 6, name: 'Vintage Minimalist', img1: 'assets/images/vintage.jpeg', img2: 'assets/images/abstrak.jpg' }
        ];

        var sizeTemplates = [
            { size: '120cm x 600cm', unit: 'Roll', price: 1500000, cost_price: 850000 },
            { size: '120cm x 1200cm', unit: 'Roll', price: 2500000, cost_price: 1200000 },
            { size: '200cm x 300cm', unit: 'Pcs', price: 2000000, cost_price: 1050000 }
        ];

        var vid = 1;
        var sid = 1;
        var products = catalogSeed.map(function (p, pi) {
            return {
                id: p.id,
                name: p.name,
                variants: [1, 2].map(function (vn) {
                    var currentVid = vid++;
                    return {
                        id: currentVid,
                        name: p.name + ' ' + vn,
                        ketebalan: vn === 1 ? '14mm' : '16mm',
                        image: vn === 1 ? p.img1 : p.img2,
                        sizes: sizeTemplates.map(function (st, si) {
                            var currentSid = sid++;
                            return {
                                id: currentSid,
                                size: st.size,
                                unit: st.unit,
                                price: st.price,
                                cost_price: st.cost_price,
                                stock: {
                                    1: 14 + ((pi * 3 + vn + si) % 10),
                                    2: 6 + ((pi * 2 + vn + si) % 7),
                                    3: 5 + ((pi + vn * 2 + si) % 8)
                                }
                            };
                        })
                    };
                })
            };
        });

        var announcements = [
            {
                id: 1,
                title: 'Target Tutup Kas Harian Pukul 17:00 WIB',
                content: 'Mohon seluruh kasir cabang memastikan setoran kas tunai tercatat sebelum jam tutup toko.',
                is_active: true,
                created_by: 1,
                updated_at: d1
            },
            {
                id: 2,
                title: 'Pengiriman Kontainer Karpet Turki Batch Desember',
                content: 'Stok baru Al-Abeer & Afghan Beljik ukuran masjid telah tersedia di Gudang Utama.',
                is_active: true,
                created_by: 1,
                updated_at: d2
            },
            {
                id: 3,
                title: 'Arsip: Jadwal Stock Opname Bulan Lalu',
                content: 'Kegiatan stock opname bulan lalu sudah selesai dengan selisih nol.',
                is_active: false,
                created_by: 1,
                updated_at: lm
            }
        ];

        var invoices = [
            {
                id: 1,
                invoice_number: 'DEMO-INV-TODAY-CASH',
                store_id: 2,
                user_id: 2,
                customer_name: 'Masjid Raya Al-Huda',
                customer_phone: '081288881111',
                customer_address: 'Jl. Bangka IX No.10, Jakarta Selatan',
                notes: 'Pengambilan langsung di Cabang Kemang',
                transaction_date: today,
                is_cancelled: false,
                items: [
                    { product_id: 1, variant_id: 1, size_id: 1, product_name: 'Al-Abeer', variant_name: 'Al-Abeer 1', size: '120cm x 600cm', unit: 'Roll', qty: 2, price: 1500000, catalog_price: 1500000, cost_price: 850000 }
                ],
                payments: [
                    { id: 101, date: today, created_at: nowDateTimeIso(), method: 'Cash', is_cash: true, amount: 3000000, is_stored: false, reference_number: '', notes: 'Pembayaran tunai lunas', user_id: 2 }
                ],
                revisions: []
            },
            {
                id: 2,
                invoice_number: 'DEMO-INV-TODAY-TRF',
                store_id: 1,
                user_id: 1,
                customer_name: 'Ibu Hj. Fatimah',
                customer_phone: '081199992222',
                customer_address: 'Pondok Indah, Jakarta Selatan',
                notes: 'Lunas via Transfer BCA',
                transaction_date: today,
                is_cancelled: false,
                items: [
                    { product_id: 1, variant_id: 1, size_id: 2, product_name: 'Al-Abeer', variant_name: 'Al-Abeer 1', size: '120cm x 1200cm', unit: 'Roll', qty: 1, price: 2500000, catalog_price: 2500000, cost_price: 1200000 },
                    { product_id: 2, variant_id: 3, size_id: 9, product_name: 'Afghan Beljik', variant_name: 'Afghan Beljik 1', size: '200cm x 300cm', unit: 'Pcs', qty: 1, price: 2000000, catalog_price: 2000000, cost_price: 1050000 }
                ],
                payments: [
                    { id: 102, date: today, created_at: nowDateTimeIso(), method: 'Transfer', is_cash: false, amount: 4500000, is_stored: true, reference_number: 'BCA-998123', notes: 'Transfer masuk rekening pusat', user_id: 1 }
                ],
                revisions: []
            },
            {
                id: 3,
                invoice_number: 'DEMO-INV-DISKON',
                store_id: 2,
                user_id: 2,
                customer_name: 'Bpk. Hendra Kusuma',
                customer_phone: '081377773333',
                customer_address: 'Cilandak, Jakarta Selatan',
                notes: 'Negosiasi harga pelanggan lama',
                transaction_date: d1,
                is_cancelled: false,
                items: [
                    { product_id: 1, variant_id: 1, size_id: 2, product_name: 'Al-Abeer', variant_name: 'Al-Abeer 1', size: '120cm x 1200cm', unit: 'Roll', qty: 1, price: 2000000, catalog_price: 2500000, cost_price: 1200000 }
                ],
                payments: [
                    { id: 103, date: d1, created_at: subDaysDateTimeIso(1, '14:20'), method: 'QRIS', is_cash: false, amount: 2000000, is_stored: true, reference_number: 'QR-7721', notes: 'Lunas via QRIS showroom', user_id: 2 }
                ],
                revisions: [
                    { date: subDaysDateTimeIso(1, '14:25'), user_name: 'Siti Aminah (Admin Kemang)', old_total: 2500000, new_total: 2000000, reason: 'Potongan pelanggan lama atas persetujuan telepon.' }
                ]
            },
            {
                id: 4,
                invoice_number: 'DEMO-INV-DP-PARTIAL',
                store_id: 2,
                user_id: 2,
                customer_name: 'Yayasan Nurul Iman',
                customer_phone: '081566664444',
                customer_address: 'Pasar Minggu, Jakarta Selatan',
                notes: 'DP bertahap, pelunasan setelah pemasangan',
                transaction_date: d4,
                is_cancelled: false,
                items: [
                    { product_id: 2, variant_id: 3, size_id: 8, product_name: 'Afghan Beljik', variant_name: 'Afghan Beljik 1', size: '120cm x 1200cm', unit: 'Roll', qty: 3, price: 2500000, catalog_price: 2500000, cost_price: 1200000 }
                ],
                payments: [
                    { id: 104, date: d4, created_at: subDaysDateTimeIso(4, '11:10'), method: 'Cash', is_cash: true, amount: 2500000, is_stored: false, reference_number: '', notes: 'DP tahap 1 tunai', user_id: 2 },
                    { id: 105, date: d2, created_at: subDaysDateTimeIso(2, '09:45'), method: 'Transfer', is_cash: false, amount: 1500000, is_stored: true, reference_number: 'BCA-DP-02', notes: 'Cicilan tahap 2 via BCA', user_id: 2 }
                ],
                revisions: []
            },
            {
                id: 5,
                invoice_number: 'DEMO-INV-UNPAID',
                store_id: 3,
                user_id: 1,
                customer_name: 'Hotel Santika Gading',
                customer_phone: '081755556666',
                customer_address: 'Kelapa Gading, Jakarta Utara',
                notes: 'Invoice tempo 14 hari',
                transaction_date: d3,
                is_cancelled: false,
                items: [
                    { product_id: 3, variant_id: 5, size_id: 15, product_name: 'Al Mubarak', variant_name: 'Al Mubarak 1', size: '200cm x 300cm', unit: 'Pcs', qty: 2, price: 2000000, catalog_price: 2000000, cost_price: 1050000 }
                ],
                payments: [],
                revisions: []
            },
            {
                id: 6,
                invoice_number: 'DEMO-INV-CANCELLED',
                store_id: 2,
                user_id: 2,
                customer_name: 'Bpk. Darmawan (Batal)',
                customer_phone: '081844447777',
                customer_address: 'Tebet, Jakarta Selatan',
                notes: 'Pelanggan membatalkan pesanan ukuran',
                transaction_date: d5,
                is_cancelled: true,
                cancelled_by: 'Siti Aminah (Admin Kemang)',
                items: [
                    { product_id: 1, variant_id: 1, size_id: 1, product_name: 'Al-Abeer', variant_name: 'Al-Abeer 1', size: '120cm x 600cm', unit: 'Roll', qty: 2, price: 1500000, catalog_price: 1500000, cost_price: 850000 }
                ],
                payments: [
                    { id: 106, date: d5, created_at: subDaysDateTimeIso(5, '15:00'), method: 'Cash', is_cash: true, amount: 1000000, is_stored: false, reference_number: '', notes: 'DP awal sebelum dibatalkan', user_id: 2 }
                ],
                revisions: []
            },
            {
                id: 7,
                invoice_number: 'DEMO-INV-RECENT-2',
                store_id: 1,
                user_id: 1,
                customer_name: 'Musholla Al-Falah',
                customer_phone: '081233339999',
                customer_address: 'Cipete Utara, Jakarta Selatan',
                notes: 'Pemasangan selesai rapi',
                transaction_date: d2,
                is_cancelled: false,
                items: [
                    { product_id: 5, variant_id: 9, size_id: 25, product_name: 'Irani', variant_name: 'Irani 1', size: '120cm x 600cm', unit: 'Roll', qty: 2, price: 1800000, catalog_price: 1500000, cost_price: 850000 }
                ],
                payments: [
                    { id: 107, date: d2, created_at: subDaysDateTimeIso(2, '13:15'), method: 'Transfer', is_cash: false, amount: 3600000, is_stored: true, reference_number: 'MANDIRI-442', notes: 'Lunas', user_id: 1 }
                ],
                revisions: []
            },
            {
                id: 8,
                invoice_number: 'DEMO-INV-RECENT-3',
                store_id: 3,
                user_id: 1,
                customer_name: 'PT Graha Mandiri',
                customer_phone: '081611112222',
                customer_address: 'Sunter, Jakarta Utara',
                notes: 'Karpet ruang direksi',
                transaction_date: d3,
                is_cancelled: false,
                items: [
                    { product_id: 6, variant_id: 11, size_id: 33, product_name: 'Vintage Minimalist', variant_name: 'Vintage Minimalist 1', size: '200cm x 300cm', unit: 'Pcs', qty: 2, price: 2200000, catalog_price: 2000000, cost_price: 1050000 }
                ],
                payments: [
                    { id: 108, date: d3, created_at: subDaysDateTimeIso(3, '16:05'), method: 'Cash', is_cash: true, amount: 4400000, is_stored: true, reference_number: '', notes: 'Sudah disetor ke bank', user_id: 4 }
                ],
                revisions: []
            },
            {
                id: 9,
                invoice_number: 'DEMO-INV-BULAN-LALU',
                store_id: 1,
                user_id: 1,
                customer_name: 'Masjid Agung Kebayoran',
                customer_phone: '081299990000',
                customer_address: 'Kebayoran Baru, Jakarta Selatan',
                notes: 'Transaksi bulan lalu lunas (Cash & Transfer)',
                transaction_date: lm,
                is_cancelled: false,
                items: [
                    { product_id: 1, variant_id: 1, size_id: 2, product_name: 'Al-Abeer', variant_name: 'Al-Abeer 1', size: '120cm x 1200cm', unit: 'Roll', qty: 4, price: 2500000, catalog_price: 2500000, cost_price: 1200000 }
                ],
                payments: [
                    { id: 109, date: lm, created_at: lm + ' 10:00', method: 'Cash', is_cash: true, amount: 5000000, is_stored: true, reference_number: '', notes: 'Pembayaran tunai bulan lalu', user_id: 1 },
                    { id: 110, date: lm2, created_at: lm2 + ' 14:30', method: 'Transfer', is_cash: false, amount: 5000000, is_stored: true, reference_number: 'BCA-PREV-01', notes: 'Pelunasan transfer bulan lalu', user_id: 1 }
                ],
                revisions: []
            }
        ];

        var expenses = [
            { id: 1, store_id: 2, user_id: 2, date: today, category: 'Listrik', expense_type: 'store', is_personal: false, total: 750000, notes: 'Token listrik showroom Kemang' },
            { id: 2, store_id: 1, user_id: 4, date: today, category: 'Transportasi', expense_type: 'store', is_personal: false, total: 450000, notes: 'Ongkos kirim karpet ke masjid' },
            { id: 3, store_id: 2, user_id: 2, date: today, category: 'Cashbon Karyawan', expense_type: 'cashbon', is_personal: false, total: 500000, notes: 'Cashbon karyawan gudang (Rizal)' },
            { id: 4, store_id: 2, user_id: 2, date: today, category: 'Pengambilan Cash Pribadi Kepala Toko', expense_type: 'owner_cash', is_personal: false, total: 1000000, notes: 'Pengambilan cash pribadi kepala toko Kemang' },
            { id: 5, store_id: 2, user_id: 2, date: today, category: 'Pembelian Karpet dari Supplier', expense_type: 'supplier_purchase', is_personal: false, total: 2500000, notes: 'Pembelian karpet meteran dari Supplier Nusantara' },
            { id: 6, store_id: 2, user_id: 2, date: today, category: 'Perawatan Toko', expense_type: 'personal', is_personal: true, total: 350000, notes: 'Pengeluaran pribadi non-kas (tidak memotong buku kas)' },
            { id: 7, store_id: 1, user_id: 4, date: lm, category: 'Sewa', expense_type: 'store', is_personal: false, total: 3000000, notes: 'Biaya sewa gudang bulan lalu' }
        ];

        var manualPiutang = [
            { id: 1, store_id: 1, date: d3, description: 'Piutang Konsinyasi', notes: 'Konsinyasi pameran mall bulan ini', amount: 6500000, paid_amount: 0, payments: [] },
            { id: 2, store_id: 3, date: d1, description: 'Customer A', notes: 'Selisih pelunasan proyek kantor', amount: 2250000, paid_amount: 750000, payments: [{ date: today, method: 'Transfer', is_cash: false, amount: 750000, notes: 'Cicilan 1 via BCA' }] },
            { id: 3, store_id: 2, date: today, description: 'Customer A', notes: 'Piutang manual lunas Cash (masuk Saldo Kas)', amount: 1500000, paid_amount: 1500000, payments: [{ date: today, method: 'Cash', is_cash: true, amount: 1500000, notes: 'Pelunasan tunai di toko' }] },
            { id: 4, store_id: 2, date: today, description: 'Piutang Konsinyasi', notes: 'Piutang manual lunas Transfer (tidak masuk Kas)', amount: 2000000, paid_amount: 2000000, payments: [{ date: today, method: 'Transfer', is_cash: false, amount: 2000000, notes: 'Pelunasan transfer BCA' }] }
        ];

        var utang = [
            { id: 1, store_id: 1, date: d2, description: 'Supplier A', notes: 'Termin 2 pembelian karpet Turki', amount: 15000000, paid_amount: 0 },
            { id: 2, store_id: 2, date: d1, description: 'Biaya Kirim', notes: 'Tagihan ekspedisi antar pulau', amount: 1850000, paid_amount: 0 }
        ];

        var cashTransfers = [
            { id: 1, number: 'KAS-' + today.replace(/-/g, '') + '0001KMG', date: today, from_store_id: 2, to_store_id: 1, amount: 2500000, status: 'pending', notes: 'Setoran tunai mingguan Cabang Kemang', sender: 'Siti Aminah (Admin Kemang)' },
            { id: 2, number: 'KAS-' + d2.replace(/-/g, '') + '0001KLG', date: d2, from_store_id: 3, to_store_id: 1, amount: 4000000, status: 'confirmed', notes: 'Setoran penjualan akhir pekan Kelapa Gading', sender: 'Rudi Hartono' }
        ];

        var productTransfers = [
            {
                id: 1,
                transnumber: 'DEMO-TRF-IN-0001PST',
                type: 'in',
                status: 'confirmed',
                date: d3,
                from_store_id: null,
                to_store_id: 1,
                supplier_name: 'PT Karpet Istanbul Jaya',
                customer_name: '',
                customer_phone: '',
                customer_address: '',
                notes: 'Pengiriman kontainer batch 1',
                items: [{ product_name: 'Al-Abeer', variant_name: 'Al-Abeer 1', ketebalan: '14mm', size: '120cm x 600cm', unit: 'Roll', qty: 10, size_id: 1 }]
            },
            {
                id: 2,
                transnumber: 'DEMO-TRF-OUT-0001PST',
                type: 'out',
                destination_type: 'store',
                status: 'pending',
                date: d1,
                from_store_id: 1,
                to_store_id: 2,
                supplier_name: '',
                customer_name: '',
                customer_phone: '',
                customer_address: '',
                notes: 'Restock pajangan Cabang Kemang',
                items: [{ product_name: 'Al-Abeer', variant_name: 'Al-Abeer 1', ketebalan: '14mm', size: '120cm x 1200cm', unit: 'Roll', qty: 4, size_id: 2 }]
            },
            {
                id: 3,
                transnumber: 'DEMO-TRF-OUT-0002KMG',
                type: 'out',
                destination_type: 'customer',
                status: 'confirmed',
                date: today,
                from_store_id: 2,
                to_store_id: null,
                supplier_name: '',
                customer_name: 'Masjid Al-Ikhlas Cipete',
                customer_phone: '081244445555',
                customer_address: 'Jl. Cipete Raya No.88, Jakarta Selatan',
                notes: 'Kirim via mobil pick-up toko',
                items: [{ product_name: 'Afghan Beljik', variant_name: 'Afghan Beljik 1', ketebalan: '14mm', size: '200cm x 300cm', unit: 'Pcs', qty: 2, size_id: 9 }]
            }
        ];

        var supplierPurchases = [
            { id: 1, number: 'PO-' + d1.replace(/-/g, '') + '01', date: d1, store_id: 1, supplier_name: 'PT Karpet Istanbul Jaya', product_name: 'Al-Abeer 1 (120cm x 1200cm)', qty: 5, unit: 'Roll', unit_cost: 1200000, method: 'Transfer', status: 'paid', notes: 'Restock gudang pusat' },
            { id: 2, number: 'PO-' + today.replace(/-/g, '') + '02', date: today, store_id: 2, supplier_name: 'Supplier Nusantara', product_name: 'Afghan Beljik 1 (120cm x 600cm)', qty: 4, unit: 'Roll', unit_cost: 850000, method: 'Belum Bayar', status: 'unpaid', notes: 'Masuk daftar Utang tempo 7 hari' }
        ];

        var activityLogs = [
            {
                id: 1,
                created_at: nowDateTimeIso(),
                causer_name: 'Siti Aminah (Admin Kemang)',
                event: 'created',
                module: 'Invoice Penjualan',
                subject_id: 1,
                description: 'Membuat invoice DEMO-INV-TODAY-CASH untuk Masjid Raya Al-Huda',
                old: {},
                attributes: { invoice_number: 'DEMO-INV-TODAY-CASH', total_amount: 'Rp 3.000.000', payment_status: 'Lunas (Cash Belum Disetor)' }
            },
            {
                id: 2,
                created_at: subDaysDateTimeIso(1, '14:25'),
                causer_name: 'Siti Aminah (Admin Kemang)',
                event: 'updated',
                module: 'Invoice Penjualan',
                subject_id: 3,
                description: 'Revisi harga DEMO-INV-DISKON di bawah harga katalog',
                revision_reason: 'Potongan pelanggan lama atas persetujuan telepon.',
                old_total: 2500000,
                new_total: 2000000,
                old: { price: 'Rp 2.500.000', total_amount: 'Rp 2.500.000' },
                attributes: { price: 'Rp 2.000.000', total_amount: 'Rp 2.000.000' }
            },
            {
                id: 3,
                created_at: subDaysDateTimeIso(5, '16:10'),
                causer_name: 'Siti Aminah (Admin Kemang)',
                event: 'deleted',
                module: 'Invoice Penjualan',
                subject_id: 6,
                description: 'Membatalkan invoice DEMO-INV-CANCELLED (stok dikembalikan)',
                old: { is_cancelled: 'Tidak', status: 'Aktif' },
                attributes: { is_cancelled: 'Ya', status: 'Dibatalkan' }
            },
            {
                id: 4,
                created_at: subDaysDateTimeIso(1, '11:00'),
                causer_name: 'Dewi Lestari (Admin Keuangan)',
                event: 'updated',
                module: 'Pembayaran Invoice',
                subject_id: 103,
                description: 'Memverifikasi setoran bank untuk DEMO-INV-DISKON',
                old: { is_stored: 'Belum Disetor' },
                attributes: { is_stored: 'Sudah Disetor' }
            },
            {
                id: 5,
                created_at: subDaysDateTimeIso(2, '09:30'),
                causer_name: 'Budi Santoso (Admin Gudang)',
                event: 'created',
                module: 'Transfer Stok',
                subject_id: 2,
                description: 'Mengirim 4 Roll Al-Abeer 1 dari Pusat ke Cabang Kemang',
                old: {},
                attributes: { transnumber: 'DEMO-TRF-OUT-0001PST', status: 'Menunggu Konfirmasi', qty: '4 Roll' }
            }
        ];

        var notifications = [
            {
                id: 1,
                type: 'warn',
                title: 'Harga Di Bawah Katalog',
                message: 'DEMO-INV-DISKON oleh Siti Aminah menjual Al-Abeer 1 seharga Rp 2.000.000 (Katalog: Rp 2.500.000).',
                time: subDaysDateTimeIso(1, '14:25'),
                read: false,
                route: 'invoices/3'
            },
            {
                id: 2,
                type: 'danger',
                title: 'Invoice Dibatalkan',
                message: 'DEMO-INV-CANCELLED (Bpk. Darmawan) senilai Rp 3.000.000 dibatalkan oleh Siti Aminah.',
                time: subDaysDateTimeIso(5, '16:10'),
                read: false,
                route: 'invoices/6'
            },
            {
                id: 3,
                type: 'info',
                title: 'Kirim Cash Menunggu Konfirmasi',
                message: 'Cabang Kemang mengirim cash Rp 2.500.000 ke Pusat (KAS-' + today.replace(/-/g, '') + '0001KMG).',
                time: nowDateTimeIso(),
                read: false,
                route: 'cash-transfers'
            }
        ];

        return {
            currentUserId: 1,
            stores: stores,
            users: users,
            products: products,
            announcements: announcements,
            invoices: invoices,
            expenses: expenses,
            manualPiutang: manualPiutang,
            utang: utang,
            cashTransfers: cashTransfers,
            productTransfers: productTransfers,
            supplierPurchases: supplierPurchases,
            activityLogs: activityLogs,
            notifications: notifications,
            nextIds: { invoice: 10, payment: 120, expense: 10, piutang: 10, utang: 10, cashTransfer: 10, productTransfer: 10, purchase: 10, announcement: 10, user: 10, log: 10, notif: 10, product: 10, variant: 30, size: 60 }
        };
    }

    function invoiceTotal(inv) {
        return (inv.items || []).reduce(function (sum, item) {
            return sum + (Number(item.qty) || 0) * (Number(item.price) || 0);
        }, 0);
    }

    function invoicePaid(inv) {
        return (inv.payments || []).reduce(function (sum, pay) {
            return sum + (Number(pay.amount) || 0);
        }, 0);
    }

    function invoiceStatus(inv) {
        if (inv.is_cancelled) {
            return 'cancelled';
        }
        var total = invoiceTotal(inv);
        var paid = invoicePaid(inv);
        if (paid >= total && total > 0) {
            return 'paid';
        }
        if (paid > 0) {
            return 'partial';
        }
        return 'unpaid';
    }

    function isBelowCatalog(inv) {
        return (inv.items || []).some(function (it) {
            return it.catalog_price > 0 && Number(it.price) < Number(it.catalog_price);
        });
    }

    function getStoreName(state, storeId) {
        var found = state.stores.find(function (s) { return s.id === Number(storeId); });
        return found ? found.name : '-';
    }

    function getUserName(state, userId) {
        var found = state.users.find(function (u) { return u.id === Number(userId); });
        return found ? found.name : 'Sistem';
    }

    window.AlbarkatData = {
        ROLE_LABELS: ROLE_LABELS,
        EXPENSE_TYPES: {
            store: 'Pengeluaran Toko',
            cashbon: 'Cashbon Karyawan',
            owner_cash: 'Pengambilan Cash Pribadi Kepala Toko',
            supplier_purchase: 'Pembelian Karpet dari Supplier',
            personal: 'Pengeluaran Pribadi (Non-Kas)'
        },
        todayIso: todayIso,
        subDaysIso: subDaysIso,
        lastMonthIso: lastMonthIso,
        nowDateTimeIso: nowDateTimeIso,
        formatDateId: formatDateId,
        formatRupiah: formatRupiah,
        parseRupiah: parseRupiah,
        escapeHtml: escapeHtml,
        downloadCsv: downloadCsv,
        canAccess: canAccess,
        canViewAllStores: canViewAllStores,
        canViewCostPrice: canViewCostPrice,
        defaultRouteForRole: defaultRouteForRole,
        createInitialState: createInitialState,
        invoiceTotal: invoiceTotal,
        invoicePaid: invoicePaid,
        invoiceStatus: invoiceStatus,
        isBelowCatalog: isBelowCatalog,
        getStoreName: getStoreName,
        getUserName: getUserName
    };
})(window);
