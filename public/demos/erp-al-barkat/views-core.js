(function (window) {
    'use strict';

    var I = window.AlbarkatIcons;
    var D = window.AlbarkatData;

    function renderLogin(ctx) {
        var esc = D.escapeHtml;
        var errorHtml = ctx.ui.loginError
            ? '<div class="login-error mb-3">' + I.svg('warn', 'icon') + '<span>' + esc(ctx.ui.loginError) + '</span></div>'
            : '';

        return (
            '<div class="login-shell">' +
            '  <div class="login-left">' +
            '    <div class="login-inner">' +
            '      <div style="text-align:center;margin-bottom:1.75rem;">' +
            '        <div class="login-logos">' +
            '          <img src="assets/images/logo.PNG" alt="Logo Al-Barkat" class="logo-mark" />' +
            '          <img src="assets/images/logo_text.PNG" alt="Al-Barkat Carpets" class="logo-text" />' +
            '        </div>' +
            '        <span class="demo-chip">ERP (Enterprise Resource Planning)</span>' +
            '        <div class="login-divider"></div>' +
            '      </div>' +
            '      <div style="margin-bottom:1.35rem;">' +
            '        <h1 class="font-display" style="margin:0;font-size:1.65rem;color:var(--ink);">Masuk ke Al-Barkat ERP</h1>' +
            '        <p style="margin:0.3rem 0 0;font-size:0.88rem;color:var(--ink-muted);">Masukkan detail akun Anda untuk mengakses sistem. (Demo password: <strong>1234</strong>)</p>' +
            '      </div>' +
            errorHtml +
            '      <form class="form-stack" data-form="login">' +
            '        <div class="field">' +
            '          <label for="login-username">Username</label>' +
            '          <input id="login-username" name="username" class="input" placeholder="superadmin" value="' + esc(ctx.ui.loginUsername || 'superadmin') + '" required autocomplete="username" />' +
            '        </div>' +
            '        <div class="field">' +
            '          <label for="login-password">Kata Sandi</label>' +
            '          <input id="login-password" name="password" type="password" class="input" placeholder="1234" value="1234" required autocomplete="current-password" />' +
            '        </div>' +
            '        <label style="display:inline-flex;align-items:center;gap:0.5rem;font-size:0.85rem;font-weight:500;cursor:pointer;">' +
            '          <input type="checkbox" name="remember" checked /> Ingat saya di perangkat ini' +
            '        </label>' +
            '        <button type="submit" class="btn btn-primary" style="min-height:2.85rem;font-size:0.98rem;">' +
            I.svg('logout', 'icon') + '<span>Masuk ke Sistem</span>' +
            '        </button>' +
            '      </form>' +
            '      <div class="quick-roles">' +
            '        <div style="font-size:0.75rem;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:var(--ink-muted);">Masuk Cepat Demo (1 Klik)</div>' +
            '        <div class="quick-roles-grid">' +
            '          <button type="button" class="quick-role-btn" data-action="quick-login" data-username="superadmin"><strong>superadmin</strong>Super Admin · Pusat</button>' +
            '          <button type="button" class="quick-role-btn" data-action="quick-login" data-username="admintoko"><strong>admintoko</strong>Admin Toko · Kemang</button>' +
            '          <button type="button" class="quick-role-btn" data-action="quick-login" data-username="admingudang"><strong>admingudang</strong>Admin Gudang · Pusat</button>' +
            '          <button type="button" class="quick-role-btn" data-action="quick-login" data-username="adminacc"><strong>adminacc</strong>Admin Keuangan · Pusat</button>' +
            '          <button type="button" class="quick-role-btn inactive-demo" style="grid-column:span 2;" data-action="quick-login" data-username="staffnonaktif"><strong>staffnonaktif (Uji Akun Nonaktif)</strong>Klik untuk melihat pemblokiran login akun nonaktif</button>' +
            '        </div>' +
            '      </div>' +
            '      <p style="margin:1.75rem 0 0;text-align:center;font-size:0.76rem;color:var(--ink-subtle);">&copy; ' + new Date().getFullYear() + ' Al-Barkat Oriental Carpets · Demo Preview /baru</p>' +
            '    </div>' +
            '  </div>' +
            '  <div class="login-right">' +
            '    <div style="display:flex;justify-content:flex-end;">' +
            '      <span style="padding:0.4rem 0.9rem;border-radius:999px;background:rgba(9,50,36,0.75);border:1px solid rgba(232,197,116,0.45);color:#f4d58d;font-size:0.72rem;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;backdrop-filter:blur(8px);">Sistem Manajemen Terpadu</span>' +
            '    </div>' +
            '    <div style="display:flex;justify-content:flex-end;">' +
            '      <div class="login-clock-card">' +
            '        <div>' +
            '          <div id="login-clock-time" class="login-clock-time">--:--</div>' +
            '          <div id="login-clock-date" class="login-clock-date">Memuat tanggal...</div>' +
            '        </div>' +
            '        <div class="login-clock-bar"></div>' +
            '      </div>' +
            '    </div>' +
            '  </div>' +
            '</div>'
        );
    }

    function dashboardCtaForRole(role) {
        if (role === 'admin_gudang') {
            return { label: 'Buka Master Karpet', route: 'products' };
        }
        if (role === 'admin_acc') {
            return { label: 'Verifikasi Uang Masuk', route: 'invoice-payments' };
        }
        return { label: 'Buat Invoice Baru', route: 'invoices/create' };
    }

    function renderDashboard(ctx) {
        var state = ctx.state;
        var user = ctx.user;
        var esc = D.escapeHtml;
        var today = D.todayIso();
        var canAll = D.canViewAllStores(user.role);
        var storeFilter = canAll ? null : user.store_id;
        var cta = dashboardCtaForRole(user.role);

        var activeAnnouncements = state.announcements.filter(function (a) { return a.is_active; });
        var announcementsHtml = '';
        if (activeAnnouncements.length > 0) {
            announcementsHtml =
                '<div class="announcement-banner">' +
                '  <div class="announcement-icon">' + I.svg('megaphone', 'icon') + '</div>' +
                '  <div style="flex:1;min-width:0;">' +
                '    <div class="announcement-label">Pengumuman Aktif</div>' +
                activeAnnouncements.map(function (a) {
                    return (
                        '<div class="announcement-item">' +
                        '  <strong>' + esc(a.title) + '</strong>' +
                        '  <p>' + esc(a.content) + '</p>' +
                        '</div>'
                    );
                }).join('') +
                '  </div>' +
                '</div>';
        }

        // Compute KPIs
        var todayInvoices = state.invoices.filter(function (inv) {
            return !inv.is_cancelled && inv.transaction_date === today && (!storeFilter || inv.store_id === storeFilter);
        });
        var salesToday = todayInvoices.reduce(function (sum, inv) { return sum + D.invoiceTotal(inv); }, 0);

        var todayExpenses = state.expenses.filter(function (ex) {
            return ex.date === today && !ex.is_personal && (!storeFilter || ex.store_id === storeFilter);
        });
        var expensesToday = todayExpenses.reduce(function (sum, ex) { return sum + Number(ex.total); }, 0);

        var unbankedPayments = [];
        state.invoices.forEach(function (inv) {
            if (inv.is_cancelled || (storeFilter && inv.store_id !== storeFilter)) {
                return;
            }
            (inv.payments || []).forEach(function (pay) {
                if (pay.is_cash && !pay.is_stored) {
                    unbankedPayments.push({ inv: inv, pay: pay });
                }
            });
        });
        var unbankedCash = unbankedPayments.reduce(function (sum, x) { return sum + Number(x.pay.amount); }, 0);

        var piutangInvoices = state.invoices.filter(function (inv) {
            if (inv.is_cancelled || (storeFilter && inv.store_id !== storeFilter)) {
                return false;
            }
            return D.invoicePaid(inv) < D.invoiceTotal(inv);
        });
        var piutangManual = state.manualPiutang.filter(function (p) {
            return (!storeFilter || p.store_id === storeFilter) && Number(p.paid_amount) < Number(p.amount);
        });
        var totalPiutang =
            piutangInvoices.reduce(function (sum, inv) { return sum + (D.invoiceTotal(inv) - D.invoicePaid(inv)); }, 0) +
            piutangManual.reduce(function (sum, p) { return sum + (Number(p.amount) - Number(p.paid_amount)); }, 0);

        var selected = ctx.ui.dashboardMetric || '';
        var detailHtml = '';
        if (selected === 'sales_today') {
            detailHtml = buildDrilldownPanel(
                'Detail Penjualan Hari Ini',
                todayInvoices.length + ' invoice aktif pada ' + D.formatDateId(today),
                'invoices',
                'Lihat Semua Invoice',
                todayInvoices.map(function (inv) {
                    return {
                        title: inv.invoice_number,
                        badge: D.getStoreName(state, inv.store_id),
                        meta: inv.customer_name + ' · ' + D.formatDateId(inv.transaction_date),
                        amount: D.invoiceTotal(inv),
                        route: 'invoices/' + inv.id
                    };
                })
            );
        } else if (selected === 'expenses_today') {
            detailHtml = buildDrilldownPanel(
                'Detail Pengeluaran Hari Ini',
                todayExpenses.length + ' transaksi biaya kas hari ini',
                'expenses',
                'Buka Uang Keluar',
                todayExpenses.map(function (ex) {
                    return {
                        title: ex.category,
                        badge: D.EXPENSE_TYPES[ex.expense_type] || ex.expense_type,
                        meta: ex.notes + ' · ' + D.getStoreName(state, ex.store_id),
                        amount: ex.total,
                        route: 'expenses'
                    };
                })
            );
        } else if (selected === 'unbanked_cash') {
            detailHtml = buildDrilldownPanel(
                'Detail Kas Tunai Belum Disetor',
                unbankedPayments.length + ' pembayaran tunai menunggu verifikasi setor bank',
                'invoice-payments',
                'Verifikasi Uang Masuk',
                unbankedPayments.map(function (item) {
                    return {
                        title: item.inv.invoice_number,
                        badge: 'Belum Disetor',
                        meta: item.inv.customer_name + ' · ' + D.formatDateId(item.pay.date) + ' · ' + D.getStoreName(state, item.inv.store_id),
                        amount: item.pay.amount,
                        route: 'invoice-payments'
                    };
                })
            );
        } else if (selected === 'total_piutang') {
            var pRows = piutangInvoices.map(function (inv) {
                return {
                    title: inv.invoice_number,
                    badge: 'Invoice Pelanggan',
                    meta: inv.customer_name + ' · ' + D.getStoreName(state, inv.store_id),
                    amount: D.invoiceTotal(inv) - D.invoicePaid(inv),
                    route: 'invoices/' + inv.id
                };
            }).concat(piutangManual.map(function (p) {
                return {
                    title: p.description,
                    badge: 'Piutang Manual',
                    meta: p.notes + ' · ' + D.getStoreName(state, p.store_id),
                    amount: Number(p.amount) - Number(p.paid_amount),
                    route: 'piutang-page'
                };
            }));
            detailHtml = buildDrilldownPanel(
                'Detail Piutang Belum Lunas',
                pRows.length + ' tagihan pelanggan & piutang manual aktif',
                'piutang-page',
                'Buka Halaman Piutang',
                pRows
            );
        }

        // Super Admin Oversight Table
        var oversightHtml = '';
        if (user.role === 'super_admin') {
            var belowCatalogCount = state.invoices.filter(function (inv) { return !inv.is_cancelled && D.isBelowCatalog(inv); }).length;
            var cancelledCount = state.invoices.filter(function (inv) { return inv.is_cancelled; }).length;
            var auditSearch = (ctx.ui.auditSearch || '').toLowerCase();
            var auditEvent = ctx.ui.auditEvent || '';
            var logs = state.activityLogs.filter(function (log) {
                if (auditEvent && log.event !== auditEvent) {
                    return false;
                }
                if (auditSearch) {
                    var hay = (log.causer_name + ' ' + log.module + ' ' + log.description).toLowerCase();
                    if (hay.indexOf(auditSearch) === -1) {
                        return false;
                    }
                }
                return true;
            });

            oversightHtml =
                '<div class="card">' +
                '  <div class="card-header">' +
                '    <div>' +
                '      <h3>' + I.svg('shield', 'icon') + '<span>Pengawasan Super Admin — Aktivitas Terbaru</span></h3>' +
                '      <p>Total pengawasan: <strong>' + belowCatalogCount + '</strong> invoice di bawah harga katalog, <strong>' + cancelledCount + '</strong> invoice dibatalkan. Klik baris untuk melihat perubahan.</p>' +
                '    </div>' +
                '    <a href="#/activity-logs" class="btn btn-secondary btn-sm">' + I.svg('arrowRight', 'icon icon-sm') + '<span>Semua Log</span></a>' +
                '  </div>' +
                '  <div class="toolbar">' +
                '    <div class="search-wrap">' + I.svg('search', 'icon') +
                '      <input type="text" class="search-input" data-ui-input="auditSearch" placeholder="Cari pengguna, modul, atau keterangan..." value="' + esc(ctx.ui.auditSearch || '') + '" />' +
                '    </div>' +
                '    <select class="select" style="width:auto;min-width:170px;" data-ui-change="auditEvent">' +
                '      <option value="">Semua Aksi</option>' +
                '      <option value="created"' + (auditEvent === 'created' ? ' selected' : '') + '>Dibuat</option>' +
                '      <option value="updated"' + (auditEvent === 'updated' ? ' selected' : '') + '>Diubah</option>' +
                '      <option value="deleted"' + (auditEvent === 'deleted' ? ' selected' : '') + '>Dihapus</option>' +
                '    </select>' +
                '  </div>' +
                '  <div class="table-wrap">' +
                '    <table class="data-table">' +
                '      <thead><tr><th>Waktu &amp; Pengguna</th><th>Aksi</th><th>Modul</th><th>Keterangan</th></tr></thead>' +
                '      <tbody>' +
                (logs.length
                    ? logs.map(function (log) {
                        var badgeCls = log.event === 'created' ? 'badge-emerald' : (log.event === 'updated' ? 'badge-amber' : 'badge-rose');
                        var badgeLbl = log.event === 'created' ? 'Dibuat' : (log.event === 'updated' ? 'Diubah' : 'Dihapus');
                        return (
                            '<tr class="clickable" data-action="open-log" data-log-id="' + log.id + '">' +
                            '  <td><span class="cell-main">' + esc(log.causer_name) + '</span><span class="cell-sub tabular">' + esc(log.created_at) + '</span></td>' +
                            '  <td><span class="badge ' + badgeCls + '">' + badgeLbl + '</span></td>' +
                            '  <td><span class="cell-main">' + esc(log.module) + '</span><span class="cell-sub">ID #' + log.subject_id + '</span></td>' +
                            '  <td>' + esc(log.description) + '</td>' +
                            '</tr>'
                        );
                    }).join('')
                    : '<tr><td colspan="4" class="empty-state">Tidak ada aktivitas sesuai filter.</td></tr>') +
                '      </tbody>' +
                '    </table>' +
                '  </div>' +
                '</div>';
        }

        return (
            '<div class="stack-lg">' +
            '  <div class="welcome-banner">' +
            '    <svg class="welcome-banner-motif" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">' +
            '      <defs><pattern id="albarkat-motif" width="36" height="36" patternUnits="userSpaceOnUse"><path d="M18 0 L36 18 L18 36 L0 18 Z" fill="none" stroke="#E8C574" stroke-width="1"/><circle cx="18" cy="18" r="2" fill="#E8C574"/></pattern></defs>' +
            '      <rect width="100%" height="100%" fill="url(#albarkat-motif)"/>' +
            '    </svg>' +
            '    <div class="welcome-banner-inner">' +
            '      <div>' +
            '        <div class="welcome-pill">' + I.svg('sparkle', 'icon icon-sm') + '<span>Al-Barkat Oriental Carpets</span></div>' +
            '        <h2>Selamat Datang, ' + esc(user.name) + '</h2>' +
            '        <div class="welcome-meta">' +
            '          <span class="welcome-meta-badge">' + I.svg('store', 'icon icon-sm') + esc(D.getStoreName(state, user.store_id)) + '</span>' +
            '          <span class="welcome-meta-badge">' + I.svg('shield', 'icon icon-sm') + esc(D.ROLE_LABELS[user.role] || user.role) + '</span>' +
            '          <span class="welcome-date">' + esc(D.formatDateId(today, 'weekday')) + '</span>' +
            '        </div>' +
            '      </div>' +
            '      <a href="#/' + cta.route + '" class="btn btn-gold"><span>' + esc(cta.label) + '</span>' + I.svg('arrowRight', 'icon') + '</a>' +
            '    </div>' +
            '  </div>' +
            announcementsHtml +
            '  <div class="stack">' +
            '    <div class="kpi-grid-2">' +
            kpiButton('sales_today', selected, 'kpi-hero', 'cash', 'Penjualan Hari Ini', D.formatRupiah(salesToday), 'Invoice aktif hari ini') +
            kpiButton('expenses_today', selected, '', 'arrowUp', 'Pengeluaran Hari Ini', D.formatRupiah(expensesToday), 'Total biaya keluar hari ini', 'amber') +
            kpiButton('unbanked_cash', selected, '', 'clock', 'Kas Tunai Belum Disetor', D.formatRupiah(unbankedCash), 'Menunggu setor bank', '') +
            kpiButton('total_piutang', selected, '', 'warn', 'Total Piutang Belum Lunas', D.formatRupiah(totalPiutang), 'Tagihan pelanggan & piutang manual', 'rose', totalPiutang > 0 ? 'text-rose' : 'text-emerald') +
            '    </div>' +
            detailHtml +
            '  </div>' +
            oversightHtml +
            '</div>'
        );
    }

    function kpiButton(key, activeKey, cardCls, iconName, label, value, sub, iconTone, valueTone) {
        var isActive = key === activeKey;
        var cls = 'kpi-card ' + (cardCls || '') + (isActive ? ' active' : '');
        var iconCls = 'kpi-icon-box ' + (iconTone || '');
        return (
            '<button type="button" class="' + cls + '" data-action="dash-metric" data-metric="' + key + '">' +
            '  <div class="kpi-top">' +
            '    <span class="kpi-label">' + D.escapeHtml(label) + '</span>' +
            '    <span class="' + iconCls + '">' + I.svg(iconName, 'icon') + '</span>' +
            '  </div>' +
            '  <div class="kpi-value ' + (valueTone || '') + '">' + D.escapeHtml(value) + '</div>' +
            '  <div class="kpi-hint">' + D.escapeHtml(sub) + ' · ' + (isActive ? 'Detail terbuka' : 'Klik untuk detail') + '</div>' +
            '</button>'
        );
    }

    function buildDrilldownPanel(title, subtitle, allRoute, allLabel, rows) {
        var esc = D.escapeHtml;
        var body = rows.length
            ? rows.map(function (r) {
                return (
                    '<a href="#/' + r.route + '" class="drilldown-row">' +
                    '  <div>' +
                    '    <div class="flex-row">' +
                    '      <strong class="text-emerald">' + esc(r.title) + '</strong>' +
                    '      <span class="badge badge-gold">' + esc(r.badge) + '</span>' +
                    '    </div>' +
                    '    <div class="cell-sub">' + esc(r.meta) + '</div>' +
                    '  </div>' +
                    '  <strong class="tabular">' + D.formatRupiah(r.amount) + '</strong>' +
                    '</a>'
                );
            }).join('')
            : '<div class="empty-state">Belum ada data pada kategori ini.</div>';

        return (
            '<div class="drilldown-panel">' +
            '  <div class="drilldown-head">' +
            '    <div>' +
            '      <h3>' + I.svg('search', 'icon') + '<span>' + esc(title) + '</span></h3>' +
            '      <p>' + esc(subtitle) + '</p>' +
            '    </div>' +
            '    <div class="flex-row">' +
            '      <a href="#/' + allRoute + '" class="btn btn-ghost-light btn-sm"><span>' + esc(allLabel) + '</span>' + I.svg('arrowRight', 'icon icon-sm') + '</a>' +
            '      <button type="button" class="btn btn-ghost-light btn-sm" data-action="dash-metric" data-metric="">' + I.svg('close', 'icon icon-sm') + '<span>Tutup Detail</span></button>' +
            '    </div>' +
            '  </div>' +
            '  <div class="drilldown-list">' + body + '</div>' +
            '</div>'
        );
    }

    var IMPORT_MODULES = {
        products: {
            label: 'Master Karpet',
            icon: 'cube',
            desc: 'Tambah/perbarui merk, varian, ketebalan, ukuran, dan stok per cabang.',
            headers: ['merk*', 'varian*', 'ketebalan', 'ukuran*', 'satuan*', 'harga_original', 'harga_modal', 'cabang*', 'stok*'],
            sample: [
                ['Al-Abeer', 'Al-Abeer 1', '14mm', '120cm x 600cm', 'Roll', '1500000', '850000', 'PST', '12'],
                ['Afghan Beljik', 'Afghan Beljik 1', '14mm', '200cm x 300cm', 'Pcs', '2000000', '1050000', 'KMG', '6']
            ],
            tips: [
                'Header merk dan varian terdeteksi otomatis dalam 10 baris pertama.',
                'Gunakan kode cabang: PST (Pusat), KMG (Kemang), atau KLG (Kelapa Gading).'
            ]
        },
        invoices: {
            label: 'Penjualan (Invoice)',
            icon: 'doc',
            desc: 'Impor transaksi penjualan massal lengkap dengan item & pembayaran.',
            headers: ['tanggal*', 'cabang*', 'pelanggan*', 'no_hp', 'karpet*', 'qty*', 'harga_jual*', 'metode_bayar'],
            sample: [
                [D.todayIso(), 'KMG', 'Masjid Al-Fath', '081211112222', 'Al-Abeer 1 (120cm x 600cm)', '2', '1500000', 'Cash'],
                [D.todayIso(), 'PST', 'Bpk. Fauzi', '081344445555', 'Vintage Minimalist 1 (200cm x 300cm)', '1', '2000000', 'Transfer']
            ],
            tips: [
                'Format tanggal wajib YYYY-MM-DD.',
                'Penjualan di bawah harga katalog otomatis memicu notifikasi lonceng Super Admin.'
            ]
        },
        expenses: {
            label: 'Uang Keluar (Pengeluaran)',
            icon: 'arrowUp',
            desc: 'Catat biaya operasional, cashbon, atau pembelian supplier sekaligus.',
            headers: ['tanggal*', 'cabang*', 'kategori*', 'jenis*', 'nominal*', 'catatan'],
            sample: [
                [D.todayIso(), 'KMG', 'Listrik', 'Pengeluaran Toko', '500000', 'Token bulanan'],
                [D.todayIso(), 'PST', 'Transportasi', 'Pengeluaran Toko', '250000', 'Bensin pengiriman']
            ],
            tips: [
                'Pengeluaran bertipe Pribadi (Non-Kas) tidak memotong saldo Buku Kas Bulanan.',
                'Angka nominal cukup ditulis tanpa titik/koma (contoh: 500000).'
            ]
        },
        transfers: {
            label: 'Transfer & Stok',
            icon: 'transfer',
            desc: 'Pencatatan barang masuk supplier atau distribusi antar cabang.',
            headers: ['tanggal*', 'jenis*', 'dari_cabang', 'ke_cabang', 'karpet*', 'qty*', 'catatan'],
            sample: [
                [D.todayIso(), 'IN', '', 'PST', 'Al-Abeer 1 (120cm x 600cm)', '10', 'Kiriman kontainer'],
                [D.todayIso(), 'OUT', 'PST', 'KMG', 'Al-Abeer 1 (120cm x 1200cm)', '3', 'Restock showroom']
            ],
            tips: [
                'Gunakan IN untuk barang masuk supplier dan OUT untuk kirim antar cabang.',
                'Transfer antar cabang otomatis berstatus Menunggu Konfirmasi.'
            ]
        }
    };

    function renderTemplateImport(ctx) {
        var esc = D.escapeHtml;
        var activeKey = ctx.ui.importModule || 'products';
        var mod = IMPORT_MODULES[activeKey] || IMPORT_MODULES.products;
        var dryRun = ctx.ui.importDryRun !== false;
        var result = ctx.ui.importResult;

        var cardsHtml = Object.keys(IMPORT_MODULES).map(function (k) {
            var m = IMPORT_MODULES[k];
            var isAct = k === activeKey;
            return (
                '<button type="button" class="module-card' + (isAct ? ' active' : '') + '" data-action="import-module" data-module="' + k + '">' +
                '  <span class="kpi-icon-box" style="' + (isAct ? 'background:rgba(255,255,255,0.12);color:#f4d58d;border-color:rgba(232,197,116,0.4);' : '') + '">' + I.svg(m.icon, 'icon') + '</span>' +
                '  <div style="min-width:0;">' +
                '    <div style="font-weight:700;font-size:0.94rem;">' + esc(m.label) + '</div>' +
                '    <div class="cell-sub">' + esc(m.desc) + '</div>' +
                '  </div>' +
                '</button>'
            );
        }).join('');

        var headersHtml = mod.headers.map(function (h) {
            var req = h.slice(-1) === '*';
            var clean = req ? h.slice(0, -1) : h;
            return '<span class="badge ' + (req ? 'badge-gold' : 'badge-stone') + '">' + esc(clean) + (req ? ' <span class="text-rose">*</span>' : '') + '</span>';
        }).join(' ');

        var resultHtml = '';
        if (result) {
            resultHtml =
                '<div class="card">' +
                '  <div class="card-header">' +
                '    <div>' +
                '      <h3>' + I.svg('check', 'icon') + '<span>' + (result.dryRun ? 'Hasil Cek Validasi (Simulasi)' : 'Import Berhasil &amp; Laporan Final Siap') + '</span></h3>' +
                '      <p>' + esc(result.headline) + '</p>' +
                '    </div>' +
                '    <button type="button" class="btn btn-primary btn-sm" data-action="import-download-sample">' + I.svg('download', 'icon icon-sm') + '<span>Unduh Contoh CSV</span></button>' +
                '  </div>' +
                '  <div class="card-pad">' +
                '    <div class="kpi-grid-3 mb-3">' +
                '      <div class="info-row"><div class="info-label">Total Baris Valid</div><div class="info-val tabular">' + result.rows.length + ' baris</div></div>' +
                '      <div class="info-row"><div class="info-label">Status Penyimpanan</div><div class="info-val text-emerald">' + (result.dryRun ? 'Simulasi (0 disimpan)' : result.rows.length + ' tersimpan (Demo)') + '</div></div>' +
                '      <div class="info-row"><div class="info-label">Modul</div><div class="info-val">' + esc(result.moduleLabel) + '</div></div>' +
                '    </div>' +
                '    <div class="table-wrap">' +
                '      <table class="data-table">' +
                '        <thead><tr><th>Kolom 1</th><th>Kolom 2</th><th>Kolom 3</th><th class="right">Nilai / Qty</th></tr></thead>' +
                '        <tbody>' +
                result.rows.map(function (r) {
                    return '<tr><td>' + esc(r[0]) + '</td><td>' + esc(r[1]) + '</td><td>' + esc(r[2]) + '</td><td class="right fw-bold tabular">' + esc(r[3]) + '</td></tr>';
                }).join('') +
                '        </tbody>' +
                '      </table>' +
                '    </div>' +
                '  </div>' +
                '</div>';
        }

        return (
            '<div class="stack-lg">' +
            '  <div class="welcome-banner">' +
            '    <div class="welcome-banner-inner">' +
            '      <div>' +
            '        <div class="welcome-pill">' + I.svg('sparkle', 'icon icon-sm') + '<span>Alur Praktis Admin Toko</span></div>' +
            '        <h2>Template CSV / Excel &amp; Ekspor Laporan Final</h2>' +
            '        <p style="margin:0.45rem 0 0;color:#dff2e8;max-width:660px;font-size:0.9rem;">Unduh template siap isi, lengkapi data di Excel atau Spreadsheet, lalu jalankan simulasi unggah di halaman ini.</p>' +
            '      </div>' +
            '      <span class="welcome-meta-badge">' + I.svg('store', 'icon icon-sm') + esc(D.canViewAllStores(ctx.user.role) ? 'Semua Cabang' : D.getStoreName(ctx.state, ctx.user.store_id)) + '</span>' +
            '    </div>' +
            '  </div>' +
            '  <div class="card card-pad stack">' +
            '    <div class="flex-row"><span class="step-num">1</span><h3 class="card-title">Pilih Jenis Data yang Ingin Diisi</h3></div>' +
            '    <div class="kpi-grid-2">' + cardsHtml + '</div>' +
            '  </div>' +
            '  <div class="card card-pad stack">' +
            '    <div class="flex-between">' +
            '      <div class="flex-row"><span class="step-num">2</span><h3 class="card-title">Unduh Template: ' + esc(mod.label) + '</h3></div>' +
            '      <button type="button" class="btn btn-primary btn-sm" data-action="import-download-sample">' + I.svg('download', 'icon icon-sm') + '<span>Unduh Template CSV (.csv)</span></button>' +
            '    </div>' +
            '    <div class="badge-wrap">' + headersHtml + '</div>' +
            '    <div class="revision-box">' +
            '      <strong class="text-amber">Panduan Singkat:</strong>' +
            '      <ul style="margin:0.35rem 0 0;padding-left:1.25rem;">' + mod.tips.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' +
            '    </div>' +
            '  </div>' +
            '  <div class="card card-pad stack">' +
            '    <div class="flex-row"><span class="step-num">3</span><h3 class="card-title">Simulasi Upload &amp; Validasi File</h3></div>' +
            '    <form class="form-stack" data-form="template-import">' +
            '      <div class="field">' +
            '        <label>File CSV / Excel (Opsional di Mode Demo)</label>' +
            '        <input type="file" accept=".csv,.xlsx,.xls" class="input" />' +
            '        <span class="hint">Tanpa memilih file pun Anda dapat menekan tombol di bawah untuk melihat simulasi validasi.</span>' +
            '      </div>' +
            '      <label style="display:inline-flex;align-items:center;gap:0.5rem;font-weight:600;cursor:pointer;">' +
            '        <input type="checkbox" name="dry_run"' + (dryRun ? ' checked' : '') + ' data-ui-toggle="importDryRun" /> Mode Cek Validasi Saja (Dry Run — tanpa menyimpan)' +
            '      </label>' +
            '      <div><button type="submit" class="btn btn-primary">' + I.svg('upload', 'icon') + '<span>' + (dryRun ? 'Cek Validasi File (Simulasi)' : 'Proses Import &amp; Preview Hasil') + '</span></button></div>' +
            '    </form>' +
            '  </div>' +
            resultHtml +
            '</div>'
        );
    }

    window.AlbarkatViewsCore = {
        renderLogin: renderLogin,
        renderDashboard: renderDashboard,
        renderTemplateImport: renderTemplateImport,
        IMPORT_MODULES: IMPORT_MODULES
    };
})(window);
