/* Pesantrends Demo — Login, Register, Parent Dashboard & Profile */
(function () {
    'use strict';

    window.PesantrendsDemo = window.PesantrendsDemo || {};
    var PD = window.PesantrendsDemo;
    PD.pages = PD.pages || {};

    PD.pages.login = function () {
        return {
            title: 'Masuk — Pesantrends',
            html: '' +
                '<section class="bg-cream-50 py-14 sm:py-20"><div class="container-app"><div class="mx-auto max-w-md">' +
                '  <div class="text-center"><h1 class="text-2xl font-extrabold tracking-tight text-forest-950 sm:text-3xl">Selamat Datang Kembali</h1><p class="mt-2 text-sm text-ink-soft">Masuk untuk melihat riwayat donasi, pendaftaran, dan pesantren tersimpan.</p></div>' +
                '  <div class="card-shadow mt-8 rounded-3xl border border-forest-100 bg-white p-7 sm:p-8">' +
                '    <div class="mb-6 rounded-2xl border border-gold-200 bg-gold-50 p-4">' +
                '      <p class="text-xs font-extrabold text-gold-800">⚡ Akses Cepat Demo (1-Klik):</p>' +
                '      <div class="mt-2.5 flex gap-2">' +
                '        <button type="button" id="demo-login-parent" class="btn-primary flex-1 !min-h-10 !py-2 text-xs">Akun Orang Tua</button>' +
                '        <button type="button" id="demo-login-admin" class="btn-gold flex-1 !min-h-10 !py-2 text-xs">Akun Admin</button>' +
                '      </div>' +
                '    </div>' +
                '    <form id="login-form" class="space-y-4">' +
                '      <div><label class="text-sm font-bold text-ink">Email</label><input type="email" name="email" required value="bambang.parent@example.com" class="input-field mt-1.5"></div>' +
                '      <div><label class="text-sm font-bold text-ink">Kata Sandi</label><input type="password" name="password" required value="password" class="input-field mt-1.5"></div>' +
                '      <button type="submit" class="btn-primary min-h-12 w-full">Masuk</button>' +
                '    </form>' +
                '    <p class="mt-6 text-center text-sm text-ink-soft">Belum punya akun? <a href="#/daftar" class="font-bold text-forest-900 hover:underline">Daftar gratis</a></p>' +
                '  </div>' +
                '</div></div></section>',
            bind: function () {
                document.getElementById('demo-login-parent').addEventListener('click', function () {
                    PD.store.setPersona('parent');
                    window.location.hash = '#/dashboard';
                });
                document.getElementById('demo-login-admin').addEventListener('click', function () {
                    PD.store.setPersona('admin');
                    window.location.hash = '#/admin';
                });
                document.getElementById('login-form').addEventListener('submit', function (e) {
                    e.preventDefault();
                    var fd = new FormData(e.target);
                    var u = PD.store.login(fd.get('email'), fd.get('password'));
                    window.location.hash = u.role === 'admin' ? '#/admin' : '#/dashboard';
                });
            }
        };
    };

    PD.pages.register = function () {
        return {
            title: 'Daftar Akun — Pesantrends',
            html: '' +
                '<section class="bg-cream-50 py-14 sm:py-20"><div class="container-app"><div class="mx-auto max-w-md">' +
                '  <div class="text-center"><h1 class="text-2xl font-extrabold tracking-tight text-forest-950 sm:text-3xl">Buat Akun Pesantrends</h1><p class="mt-2 text-sm text-ink-soft">Simpan pesantren pilihan dan pantau pendaftaran santri dengan mudah.</p></div>' +
                '  <div class="card-shadow mt-8 rounded-3xl border border-forest-100 bg-white p-7 sm:p-8">' +
                '    <form id="register-form" class="space-y-4">' +
                '      <div><label class="text-sm font-bold text-ink">Nama Lengkap</label><input name="name" required placeholder="Siti Nurhaliza" class="input-field mt-1"></div>' +
                '      <div><label class="text-sm font-bold text-ink">Email</label><input type="email" name="email" required placeholder="siti.nurhaliza@example.com" class="input-field mt-1"></div>' +
                '      <div><label class="text-sm font-bold text-ink">No. HP / WhatsApp</label><input name="phone" required placeholder="085712345678" class="input-field mt-1"></div>' +
                '      <div><label class="text-sm font-bold text-ink">Kata Sandi</label><input type="password" name="password" required placeholder="Password123!" class="input-field mt-1"></div>' +
                '      <button type="submit" class="btn-primary min-h-12 w-full">Daftar Gratis</button>' +
                '    </form>' +
                '    <p class="mt-6 text-center text-sm text-ink-soft">Sudah punya akun? <a href="#/masuk" class="font-bold text-forest-900 hover:underline">Masuk</a></p>' +
                '  </div>' +
                '</div></div></section>',
            bind: function () {
                document.getElementById('register-form').addEventListener('submit', function (e) {
                    e.preventDefault();
                    var fd = new FormData(e.target);
                    PD.store.register({ name: fd.get('name'), email: fd.get('email'), phone: fd.get('phone') });
                    window.location.hash = '#/dashboard';
                });
            }
        };
    };

    PD.pages.dashboard = function () {
        var state = PD.store.get();
        if (!state.currentUser) {
            return PD.pages.login();
        }
        var user = state.currentUser;
        var myDonations = state.donations.filter(function (d) { return d.user_id === user.id || d.donor_email === user.email; });
        var paidDonations = myDonations.filter(function (d) { return d.status === 'paid'; });
        var totalDonated = paidDonations.reduce(function (s, d) { return s + Number(d.amount || 0); }, 0);
        var myApps = state.applications.filter(function (a) { return a.user_id === user.id || a.parent_email === user.email || user.role === 'admin'; });
        var savedSchools = state.savedSchoolIds.map(function (id) { return PD.store.getSchoolById(id); }).filter(Boolean);
        var statusSteps = ['draft', 'submitted', 'document_review', 'verified', 'payment_pending', 'paid', 'completed'];

        return {
            title: 'Profil & Dashboard — Pesantrends',
            html: '' +
                '<section class="bg-cream-50 py-8 sm:py-14"><div class="mx-auto w-full max-w-4xl space-y-6 px-4 sm:px-6">' +
                '  <div class="flex flex-wrap items-center justify-between gap-4">' +
                '    <h1 class="text-3xl font-extrabold tracking-tight text-forest-950 sm:text-4xl">Profil</h1>' +
                '    <div class="flex items-center gap-2.5">' +
                '      <a href="#/profil" class="btn-outline !bg-white">' + PD.icon('edit', 'h-4 w-4') + '<span>Edit Profil</span></a>' +
                '      <button type="button" id="dash-logout-btn" class="btn-outline !bg-white">' + PD.icon('log-out', 'h-4 w-4') + '<span>Keluar</span></button>' +
                '    </div>' +
                '  </div>' +
                '  <div class="card-shadow overflow-hidden rounded-3xl border border-forest-100 bg-white">' +
                '    <div class="flex items-center gap-4 bg-linear-to-br from-forest-800 to-forest-950 p-5 text-white sm:p-7">' +
                '      <span class="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-white/15 text-xl font-extrabold text-gold-300">' + PD.escapeHtml(PD.initials(user.name)) + '</span>' +
                '      <div class="min-w-0"><p class="text-xs font-bold text-gold-300">Akun Pesantrends (' + (user.role === 'admin' ? 'Admin' : 'Orang Tua / Wali') + ')</p><h2 class="truncate text-xl font-extrabold sm:text-2xl">' + PD.escapeHtml(user.name) + '</h2><p class="truncate text-sm text-white/80">' + PD.escapeHtml(user.email) + '</p></div>' +
                '    </div>' +
                '    <div class="p-5 sm:p-7"><div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">' +
                '      <div class="rounded-xl border border-forest-100 bg-forest-50/70 p-4"><p class="text-xs font-medium text-ink-soft">Total donasi berhasil</p><p class="mt-1 text-lg font-extrabold text-forest-950">' + PD.formatRupiah(totalDonated) + '</p></div>' +
                '      <div class="rounded-xl border border-forest-100 bg-forest-50/70 p-4"><p class="text-xs font-medium text-ink-soft">Donasi berhasil</p><p class="mt-1 text-lg font-extrabold text-forest-950">' + paidDonations.length + ' transaksi</p></div>' +
                '      <div class="rounded-xl border border-forest-100 bg-forest-50/70 p-4"><p class="text-xs font-medium text-ink-soft">Pendaftaran aktif</p><p class="mt-1 text-lg font-extrabold text-forest-950">' + myApps.length + '</p></div>' +
                '      <div class="rounded-xl border border-forest-100 bg-forest-50/70 p-4"><p class="text-xs font-medium text-ink-soft">Sekolah tersimpan</p><p class="mt-1 text-lg font-extrabold text-forest-950">' + savedSchools.length + '</p></div>' +
                '    </div></div>' +
                '  </div>' +
                // Riwayat Donasi
                '  <div class="card-shadow rounded-3xl border border-forest-100 bg-white p-5 sm:p-7">' +
                '    <div class="flex items-center justify-between gap-3"><h2 class="text-lg font-extrabold text-forest-950">Riwayat donasi</h2><a href="#/bantu-pesantren" class="text-xs font-bold text-forest-900 hover:underline">Lihat kampanye &rarr;</a></div>' +
                (myDonations.length ? '<div class="mt-4 divide-y divide-forest-100">' + myDonations.map(function (d) {
                    var camp = PD.store.getCampaignById(d.campaign_id);
                    var badge = d.status === 'paid' ? '<span class="shrink-0 rounded-full bg-forest-100 px-3 py-1 text-xs font-bold text-forest-900">Berhasil</span>'
                        : (d.status === 'pending' ? '<a href="#/bantu-pesantren/bayar/' + d.id + '" class="shrink-0 rounded-full bg-gold-100 px-3 py-1 text-xs font-bold text-gold-700">Bayar sekarang</a>'
                            : '<span class="shrink-0 rounded-full bg-red-50 px-3 py-1 text-xs font-bold text-red-700">Gagal</span>');
                    return '<div class="flex items-center gap-3.5 py-4"><span class="flex size-10 shrink-0 items-center justify-center rounded-xl bg-forest-50 text-forest-800">' + PD.icon('heart', 'h-5 w-5') + '</span><div class="min-w-0 flex-1"><p class="truncate text-sm font-bold text-ink">' + PD.escapeHtml(camp ? camp.title : 'Donasi Pesantrends') + '</p><p class="mt-0.5 text-xs font-medium text-ink-soft">' + PD.formatRupiah(d.amount) + ' &middot; ' + PD.formatShortDate(d.created_at) + '</p></div>' + badge + '</div>';
                }).join('') + '</div>' : '<p class="mt-4 text-sm text-ink-soft">Belum ada riwayat donasi.</p>') +
                '  </div>' +
                // Pendaftaran Saya
                '  <div class="card-shadow rounded-3xl border border-forest-100 bg-white p-5 sm:p-7">' +
                '    <div class="flex items-center justify-between gap-3"><h2 class="text-lg font-extrabold text-forest-950">Pendaftaran Saya</h2><a href="#/orang-tua/daftar" class="text-xs font-bold text-forest-900 hover:underline">+ Buat Pendaftaran</a></div>' +
                (myApps.length ? '<div class="mt-4 space-y-4">' + myApps.map(function (a) {
                    var s = PD.store.getSchoolById(a.school_id);
                    var meta = PD.STATUS_META[a.status] || PD.STATUS_META.submitted;
                    var idx = statusSteps.indexOf(a.status);
                    if (idx === -1) idx = 1;
                    var isPaid = a.payment && a.payment.status === 'paid';
                    return '<div class="rounded-2xl border border-forest-100 bg-forest-50/40 p-4 sm:p-5">' +
                        '<div class="flex flex-wrap items-start justify-between gap-3">' +
                        '  <div class="space-y-1"><div class="flex flex-wrap items-center gap-2"><span class="text-sm font-extrabold text-ink">' + PD.escapeHtml(a.student_name) + '</span><span class="chip-status-' + meta.color + '">' + meta.label + '</span></div>' +
                        '  <p class="text-xs text-ink-soft">' + PD.escapeHtml(s ? s.name : '-') + ' &middot; Kode: <span class="font-mono">' + PD.escapeHtml(a.id) + '</span> &middot; ' + PD.formatShortDate(a.created_at) + '</p></div>' +
                        '  <div class="flex flex-wrap gap-2">' +
                        (isPaid ? '<a href="#/bukti/' + PD.escapeHtml(a.id) + '" class="btn-outline !min-h-9 !py-1.5 text-xs">' + PD.icon('printer', 'h-3.5 w-3.5') + '<span>Bukti</span></a>' : '<a href="#/orang-tua/pendaftaran/' + PD.escapeHtml(a.id) + '" class="btn-gold !min-h-9 !py-1.5 text-xs">Bayar</a>') +
                        '    <a href="#/orang-tua/pendaftaran/' + PD.escapeHtml(a.id) + '" class="btn-primary !min-h-9 !py-1.5 text-xs">Detail</a>' +
                        '  </div>' +
                        '</div>' +
                        (a.status !== 'rejected' ? '<div class="mt-4 flex items-center gap-1">' + statusSteps.map(function (st, i) { return '<div class="h-1.5 flex-1 rounded-full ' + (i <= idx ? 'bg-forest-600' : 'bg-forest-100') + '"></div>'; }).join('') + '</div>' : '<p class="mt-3 text-xs font-semibold text-red-700">Catatan Admin: ' + PD.escapeHtml(a.admin_note || 'Berkas perlu perbaikan.') + '</p>') +
                        '</div>';
                }).join('') + '</div>' : '<div class="mt-4 rounded-2xl border border-dashed border-forest-200 bg-cream-50 p-6 text-center"><p class="text-sm font-semibold text-ink-soft">Belum ada riwayat pendaftaran.</p><a href="#/orang-tua/daftar" class="btn-primary mt-4 text-xs">Daftar Sekolah</a></div>') +
                '  </div>' +
                // Sekolah Tersimpan
                '  <div class="card-shadow rounded-3xl border border-forest-100 bg-white p-5 sm:p-7">' +
                '    <div class="flex items-center justify-between gap-3"><h2 class="text-lg font-extrabold text-forest-950">Pesantren Tersimpan</h2><a href="#/sekolah" class="text-xs font-bold text-forest-900 hover:underline">Cari Pesantren &rarr;</a></div>' +
                (savedSchools.length ? '<div class="mt-4 grid gap-4 sm:grid-cols-2">' + savedSchools.map(function (s) {
                    return '<div class="rounded-2xl border border-forest-100 bg-forest-50/40 p-4">' +
                        '<div class="flex items-start gap-3"><img src="' + PD.escapeHtml(s.image) + '" alt="" class="size-14 rounded-xl object-cover"><div class="min-w-0 flex-1"><a href="#/sekolah/' + PD.escapeHtml(s.slug) + '" class="block truncate text-sm font-extrabold text-ink hover:text-forest-700">' + PD.escapeHtml(s.name) + '</a><p class="text-xs text-ink-soft">' + PD.escapeHtml(s.city + ', ' + s.province) + '</p><p class="mt-1 text-xs font-bold text-gold-700">' + PD.formatRupiah(s.spp_monthly) + '/bln</p></div></div>' +
                        '<div class="mt-3 flex gap-2"><a href="#/sekolah/' + PD.escapeHtml(s.slug) + '" class="btn-primary flex-1 !min-h-10 !py-2 text-xs">Detail</a><button type="button" data-unsave-school="' + s.id + '" class="btn-outline !min-h-10 !px-3 !py-2 text-xs" aria-label="Hapus">' + PD.icon('x', 'h-4 w-4') + '</button></div></div>';
                }).join('') + '</div>' : '<p class="mt-4 text-sm text-ink-soft">Belum ada pesantren tersimpan.</p>') +
                '  </div>' +
                '  <div class="grid gap-4 sm:grid-cols-2">' +
                '    <a href="#/bantu-pesantren" class="card-shadow flex min-h-14 items-center justify-between rounded-2xl border border-forest-100 bg-white px-5 py-4 text-sm font-bold text-forest-900"><span class="flex items-center gap-3">' + PD.icon('heart', 'h-5 w-5 text-forest-700') + '<span>Bantu Pesantren</span></span>' + PD.icon('arrow-right', 'h-4 w-4') + '</a>' +
                '    <a href="#/bandingkan" class="card-shadow flex min-h-14 items-center justify-between rounded-2xl border border-forest-100 bg-white px-5 py-4 text-sm font-bold text-forest-900"><span class="flex items-center gap-3">' + PD.icon('scale', 'h-5 w-5 text-forest-700') + '<span>Bandingkan Pesantren</span></span>' + PD.icon('arrow-right', 'h-4 w-4') + '</a>' +
                '  </div>' +
                '</div></section>',
            bind: function () {
                document.getElementById('dash-logout-btn').addEventListener('click', function () {
                    PD.store.logout();
                    window.location.hash = '#/';
                });
                document.querySelectorAll('[data-unsave-school]').forEach(function (btn) {
                    btn.addEventListener('click', function () {
                        PD.store.toggleSavedSchool(btn.dataset.unsaveSchool);
                        PD.router.render();
                    });
                });
            }
        };
    };

    PD.pages.profile = function () {
        var user = PD.store.get().currentUser;
        if (!user) return PD.pages.login();
        return {
            title: 'Edit Profil — Pesantrends',
            html: '' +
                '<section class="bg-cream-50 py-10 sm:py-14"><div class="container-narrow">' +
                '  <a href="#/dashboard" class="mb-4 inline-flex items-center gap-1.5 text-sm font-bold text-forest-900 hover:underline">&larr; Kembali ke Dashboard</a>' +
                '  <div class="card-shadow rounded-3xl border border-forest-100 bg-white p-6 sm:p-8">' +
                '    <h1 class="text-xl font-extrabold text-forest-950">Edit Profil</h1>' +
                '    <form id="profile-form" class="mt-5 space-y-4">' +
                '      <div><label class="text-sm font-bold text-ink">Nama Lengkap</label><input name="name" required value="' + PD.escapeHtml(user.name) + '" class="input-field mt-1"></div>' +
                '      <div><label class="text-sm font-bold text-ink">Email</label><input type="email" name="email" required value="' + PD.escapeHtml(user.email) + '" class="input-field mt-1"></div>' +
                '      <div class="grid gap-4 sm:grid-cols-2">' +
                '        <div><label class="text-sm font-bold text-ink">No. Telepon</label><input name="phone" value="' + PD.escapeHtml(user.phone || '') + '" class="input-field mt-1"></div>' +
                '        <div><label class="text-sm font-bold text-ink">No. WhatsApp</label><input name="whatsapp" value="' + PD.escapeHtml(user.whatsapp || '') + '" class="input-field mt-1"></div>' +
                '      </div>' +
                '      <button type="submit" class="btn-primary">Simpan Perubahan</button>' +
                '    </form>' +
                '  </div>' +
                '  <div class="card-shadow mt-6 rounded-3xl border border-forest-100 bg-white p-6 sm:p-8">' +
                '    <h2 class="text-lg font-extrabold text-forest-950">Ubah Kata Sandi (Simulasi)</h2>' +
                '    <form id="password-form" class="mt-4 space-y-4">' +
                '      <div><label class="text-sm font-bold text-ink">Kata Sandi Lama</label><input type="password" class="input-field mt-1" placeholder="••••••••"></div>' +
                '      <div><label class="text-sm font-bold text-ink">Kata Sandi Baru</label><input type="password" class="input-field mt-1" placeholder="NewPassword2026!"></div>' +
                '      <button type="submit" class="btn-outline">Perbarui Kata Sandi</button>' +
                '    </form>' +
                '  </div>' +
                '</div></section>',
            bind: function () {
                document.getElementById('profile-form').addEventListener('submit', function (e) {
                    e.preventDefault();
                    var fd = new FormData(e.target);
                    PD.store.updateProfile({ name: fd.get('name'), email: fd.get('email'), phone: fd.get('phone'), whatsapp: fd.get('whatsapp') });
                    PD.router.render();
                });
                document.getElementById('password-form').addEventListener('submit', function (e) {
                    e.preventDefault();
                    PD.notify('Kata sandi berhasil diperbarui (simulasi demo).', 'success');
                    e.target.reset();
                });
            }
        };
    };
})();
