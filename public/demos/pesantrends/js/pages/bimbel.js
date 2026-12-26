/* Pesantrends Demo — Bimbel Online (Mentor Catalog, Detail, Gallery Lightbox, Booking & Simulated Payment) */
(function () {
    'use strict';

    window.PesantrendsDemo = window.PesantrendsDemo || {};
    var PD = window.PesantrendsDemo;
    PD.pages = PD.pages || {};

    PD.pages.bimbelIndex = function () {
        var state = PD.store.get();
        var paidBookings = state.mentorBookings.filter(function (b) { return b.status === 'paid'; });
        var totalRev = paidBookings.reduce(function (sum, b) { return sum + Number(b.amount || 0); }, 0);

        var cards = state.mentors.map(function (m) {
            return '' +
                '<article class="card-shadow group rounded-2xl bg-white transition hover:-translate-y-1">' +
                '  <a href="#/bimbel/' + PD.escapeHtml(m.slug) + '" class="block">' +
                '    <div class="relative aspect-[16/9] overflow-hidden rounded-t-2xl bg-forest-900">' +
                '      <img src="' + PD.escapeHtml(m.image) + '" alt="' + PD.escapeHtml(m.name) + '" class="h-full w-full object-cover object-top transition duration-300 group-hover:scale-105" loading="lazy">' +
                '      <span class="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold text-ink">' + PD.icon('wallet', 'h-3 w-3 text-forest-700') + PD.formatRupiah(m.price) + '</span>' +
                '    </div>' +
                '  </a>' +
                '  <div class="p-5">' +
                '    <a href="#/bimbel/' + PD.escapeHtml(m.slug) + '"><h3 class="line-clamp-1 text-base font-extrabold text-ink transition group-hover:text-forest-700">' + PD.escapeHtml(m.name) + '</h3></a>' +
                '    <p class="mt-1 line-clamp-2 text-sm text-ink-soft">' + PD.escapeHtml(m.tagline) + '</p>' +
                '    <div class="mt-3 flex flex-wrap gap-1.5">' + (m.expertise || []).slice(0, 4).map(function (e) { return '<span class="rounded-full bg-forest-50 px-2.5 py-1 text-[10px] font-bold text-forest-800">' + PD.escapeHtml(e) + '</span>'; }).join('') + '</div>' +
                '    <a href="#/bimbel/' + PD.escapeHtml(m.slug) + '" class="btn-primary mt-4 w-full justify-center">Lihat Detail</a>' +
                '  </div>' +
                '</article>';
        }).join('');

        return {
            title: 'Bimbel Online — Les Privat Bersama Mentor Terbaik',
            html: '' +
                '<section class="relative overflow-hidden bg-forest-950 py-16 sm:py-24">' +
                '  <img src="assets/images/hero/architecture.jpg" alt="" class="absolute inset-0 h-full w-full object-cover opacity-20">' +
                '  <div class="absolute inset-0 bg-gradient-to-b from-forest-950/80 via-forest-950/90 to-forest-950"></div>' +
                '  <div class="container-app relative text-center">' +
                '    <div class="mx-auto max-w-2xl">' +
                '      <span class="inline-flex items-center gap-2 rounded-full bg-gold-500/15 px-4 py-1.5 text-xs font-bold text-gold-400">' + PD.icon('graduation-cap', 'h-4 w-4') + 'Bimbel Online</span>' +
                '      <h1 class="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">Les Privat Bersama <span class="text-gold-400">Mentor</span> Terbaik</h1>' +
                '      <p class="mt-4 text-sm leading-relaxed text-white/75 sm:text-base">Belajar intensif bersama mentor berpengalaman. Pilih mentor, bayar aman via Xendit, lalu mulai belajar via WhatsApp.</p>' +
                '    </div>' +
                '    <dl class="mx-auto mt-10 grid max-w-2xl grid-cols-3 gap-4 rounded-2xl border border-white/10 bg-white/5 px-6 py-5 backdrop-blur">' +
                '      <div class="text-center"><dd class="text-xl font-extrabold text-gold-400 sm:text-2xl">' + state.mentors.length + '</dd><dt class="mt-1 text-xs text-white/60">Mentor Aktif</dt></div>' +
                '      <div class="border-x border-white/10 text-center"><dd class="text-xl font-extrabold text-gold-400 sm:text-2xl">' + state.mentorBookings.length + '</dd><dt class="mt-1 text-xs text-white/60">Total Booking</dt></div>' +
                '      <div class="text-center"><dd class="text-lg font-extrabold text-gold-400 sm:text-2xl">' + PD.formatRupiah(totalRev) + '</dd><dt class="mt-1 text-xs text-white/60">Total Pembayaran</dt></div>' +
                '    </dl>' +
                '  </div>' +
                '</section>' +
                '<section class="bg-cream-50 py-14 sm:py-18"><div class="container-app"><div class="mx-auto max-w-2xl text-center"><p class="section-label">Katalog Mentor</p><h2 class="mt-2 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">Pilih Mentor Anda</h2></div><div class="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">' + cards + '</div></div></section>' +
                '<section class="bg-white py-14 sm:py-18"><div class="container-app"><div class="mx-auto max-w-2xl text-center"><p class="section-label">Cara Kerja</p><h2 class="mt-2 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">Bagaimana Cara Memesan?</h2></div>' +
                '  <div class="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">' +
                [
                    ['search', '1. Pilih Mentor', 'Telusuri katalog dan pilih mentor sesuai kebutuhan belajar Anda.'],
                    ['credit-card', '2. Bayar via Xendit', 'Isi data diri Anda, lalu bayar dengan metode pembayaran favorit.'],
                    ['check-circle', '3. Dapatkan Bukti', 'Unduh bukti pembayaran PDF setelah transaksi berhasil.'],
                    ['brand-whatsapp', '4. Mulai Belajar', 'Hubungi mentor via WhatsApp dan mulai sesi belajar Anda.']
                ].map(function (st) {
                    return '<div class="text-center"><span class="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-forest-900 text-gold-400">' + PD.icon(st[0], 'h-7 w-7') + '</span><h3 class="mt-4 font-extrabold text-ink">' + st[1] + '</h3><p class="mt-2 text-sm text-ink-soft">' + st[2] + '</p></div>';
                }).join('') +
                '  </div></div></section>'
        };
    };

    PD.pages.bimbelShow = function (params) {
        var mentor = PD.store.getMentorBySlug(params.slug);
        if (!mentor) return { title: 'Tidak Ditemukan', html: '<div class="container-app py-16 text-center"><p>Mentor tidak ditemukan.</p><a href="#/bimbel" class="btn-primary mt-4">Kembali</a></div>' };
        var user = PD.store.get().currentUser;
        var waLink = 'https://wa.me/' + mentor.whatsapp_number + '?text=' + encodeURIComponent('Assalamualaikum ' + mentor.name + ', saya ingin bertanya terkait sesi Bimbel Online di Pesantrends.');

        return {
            title: mentor.name + ' — Bimbel Online',
            html: '' +
                '<div class="border-b border-forest-100 bg-white py-3"><div class="container-app text-xs font-semibold text-ink-soft"><a href="#/bimbel" class="hover:text-forest-900">Bimbel Online</a> <span class="mx-1.5">/</span> <span class="text-ink">' + PD.escapeHtml(mentor.name) + '</span></div></div>' +
                '<section class="bg-forest-950 py-14 sm:py-18">' +
                '  <div class="container-app grid gap-10 lg:grid-cols-2">' +
                '    <div>' +
                '      <div class="flex items-center gap-4">' +
                '        <img src="' + PD.escapeHtml(mentor.image) + '" alt="' + PD.escapeHtml(mentor.name) + '" class="h-20 w-20 rounded-2xl object-cover object-top ring-2 ring-gold-500/40">' +
                '        <div><span class="inline-flex items-center gap-1.5 rounded-full bg-gold-500/20 px-3 py-1 text-xs font-bold text-gold-400">' + PD.icon('graduation-cap', 'h-3.5 w-3.5') + 'Mentor Bimbel</span><h1 class="mt-2 text-2xl font-extrabold text-white sm:text-3xl">' + PD.escapeHtml(mentor.name) + '</h1></div>' +
                '      </div>' +
                '      <p class="mt-4 text-sm text-white/75 sm:text-base">' + PD.escapeHtml(mentor.tagline) + '</p>' +
                '      <div class="mt-5 flex flex-wrap gap-2">' + (mentor.expertise || []).map(function (e) { return '<span class="rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-gold-400">' + PD.escapeHtml(e) + '</span>'; }).join('') + '</div>' +
                '      <div class="mt-8 rounded-2xl border border-white/10 bg-white/5 p-5"><p class="text-xs text-white/60">Harga Layanan Bimbel</p><p class="mt-1 text-2xl font-extrabold text-gold-400 sm:text-3xl">' + PD.formatRupiah(mentor.price) + '</p><p class="mt-1 text-xs text-white/60">Harga tetap, sudah termasuk koordinasi jadwal via WhatsApp.</p></div>' +
                '      <a href="' + waLink + '" target="_blank" rel="noopener" class="btn-gold mt-6 inline-flex items-center gap-2">' + PD.icon('brand-whatsapp', 'h-5 w-5', { fill: 'currentColor', stroke: 0 }) + '<span>Tanya via WhatsApp</span></a>' +
                '    </div>' +
                '    <div class="card-shadow-lg rounded-2xl bg-white p-6 sm:p-8">' +
                '      <h2 class="text-lg font-extrabold text-ink">Pesan Bimbel Sekarang</h2>' +
                '      <p class="mt-1 text-sm text-ink-soft">Isi data diri Anda untuk memesan sesi bimbel.</p>' +
                '      <form id="bimbel-book-form" class="mt-6 space-y-4">' +
                '        <div class="flex items-center justify-between rounded-xl bg-forest-50 p-4 text-sm"><span class="font-semibold text-ink-soft">Harga Layanan</span><span class="text-lg font-extrabold text-forest-900">' + PD.formatRupiah(mentor.price) + '</span></div>' +
                '        <div><label class="text-sm font-bold text-ink">Nama Lengkap</label><input name="client_name" required value="' + PD.escapeHtml(user ? user.name : '') + '" placeholder="Nama Anda" class="input-field mt-1"></div>' +
                '        <div><label class="text-sm font-bold text-ink">Email</label><input name="client_email" type="email" required value="' + PD.escapeHtml(user ? user.email : '') + '" placeholder="email@contoh.com" class="input-field mt-1"></div>' +
                '        <div><label class="text-sm font-bold text-ink">No. WhatsApp</label><input name="client_whatsapp" required value="' + PD.escapeHtml(user ? user.whatsapp : '') + '" placeholder="081234567890" class="input-field mt-1"></div>' +
                '        <button type="submit" class="btn-primary w-full !py-4">' + PD.icon('credit-card', 'h-5 w-5') + '<span>Pesan &amp; Bayar (Simulasi)</span></button>' +
                '      </form>' +
                '    </div>' +
                '  </div>' +
                '</section>' +
                '<section class="bg-white py-14"><div class="container-app grid gap-10 lg:grid-cols-3">' +
                '  <div class="lg:col-span-2"><h2 class="text-xl font-extrabold text-ink">Tentang Mentor</h2><div class="article-body mt-4">' + String(mentor.description).split('\n\n').map(function (p) { return '<p>' + PD.escapeHtml(p) + '</p>'; }).join('') + '</div>' +
                ((mentor.gallery && mentor.gallery.length) ? '<h3 class="mt-8 text-lg font-extrabold text-ink">Galeri</h3><div class="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3">' + mentor.gallery.map(function (g) {
                    return '<button type="button" data-lightbox-src="' + PD.escapeHtml(g.url) + '" data-lightbox-cap="' + PD.escapeHtml(g.caption) + '" class="group relative aspect-square overflow-hidden rounded-xl border border-forest-100"><img src="' + PD.escapeHtml(g.url) + '" alt="' + PD.escapeHtml(g.caption) + '" class="h-full w-full object-cover transition group-hover:scale-105"><span class="absolute left-2 top-2 rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-bold text-ink">' + PD.escapeHtml(g.type) + '</span></button>';
                }).join('') + '</div>' : '') +
                '  </div>' +
                '  <div class="card-shadow h-fit rounded-2xl bg-cream-50 p-6"><h3 class="font-extrabold text-ink">Info Mentor</h3><dl class="mt-4 space-y-3 text-sm"><div class="flex justify-between gap-2"><dt class="text-ink-soft">Tarif</dt><dd class="font-extrabold text-forest-800">' + PD.formatRupiah(mentor.price) + '</dd></div><div class="flex justify-between gap-2"><dt class="text-ink-soft">Status</dt><dd class="font-semibold text-green-700">Tersedia</dd></div></dl><a href="' + waLink + '" target="_blank" rel="noopener" class="btn-primary mt-5 w-full">' + PD.icon('brand-whatsapp', 'h-4 w-4', { fill: 'currentColor', stroke: 0 }) + '<span>Chat WhatsApp</span></a></div>' +
                '</div></section>' +
                '<dialog id="mentor-lightbox" data-light-dismiss class="demo-dialog max-w-2xl rounded-2xl bg-forest-950 p-4"><div class="flex justify-end mb-2"><button type="button" data-dialog-close class="rounded-lg bg-white/15 p-2 text-white">' + PD.icon('x', 'h-4 w-4') + '</button></div><img id="lb-img" src="" alt="" class="max-h-[70vh] w-auto mx-auto rounded-xl"><p id="lb-cap" class="mt-2 text-center text-sm text-white/80"></p></dialog>',
            bind: function () {
                document.getElementById('bimbel-book-form').addEventListener('submit', function (e) {
                    e.preventDefault();
                    var fd = new FormData(e.target);
                    var booking = PD.store.createBimbelBooking(mentor.id, {
                        client_name: fd.get('client_name'),
                        client_email: fd.get('client_email'),
                        client_whatsapp: fd.get('client_whatsapp')
                    });
                    window.location.hash = '#/bimbel/bayar/' + booking.id;
                });
                var dlg = document.getElementById('mentor-lightbox');
                document.querySelectorAll('[data-lightbox-src]').forEach(function (btn) {
                    btn.addEventListener('click', function () {
                        document.getElementById('lb-img').src = btn.dataset.lightboxSrc;
                        document.getElementById('lb-cap').textContent = btn.dataset.lightboxCap;
                        dlg.showModal();
                    });
                });
            }
        };
    };

    PD.pages.bimbelPayment = function (params) {
        var booking = PD.store.getBookingById(params.id);
        if (!booking) return { title: 'Tidak Ditemukan', html: '<div class="container-app py-16 text-center"><p>Pesanan tidak ditemukan.</p><a href="#/bimbel" class="btn-primary mt-4">Kembali</a></div>' };
        var mentor = PD.store.getMentorById(booking.mentor_id);
        return {
            title: 'Pembayaran Bimbel — Pesantrends',
            html: '' +
                '<div class="container-app mx-auto max-w-lg py-12">' +
                '  <h1 class="text-2xl font-extrabold text-ink">Pembayaran Bimbel Online</h1>' +
                '  <p class="mt-1 mb-6 text-ink-soft">' + PD.escapeHtml(mentor ? mentor.name : 'Mentor') + '</p>' +
                '  <div class="card-shadow rounded-2xl border border-forest-100 bg-white p-6">' +
                '    <dl class="space-y-3 border-b border-forest-100 pb-5 text-sm">' +
                '      <div class="flex justify-between"><dt class="text-ink-soft">Kode Booking</dt><dd class="font-mono font-bold">' + PD.escapeHtml(booking.id) + '</dd></div>' +
                '      <div class="flex justify-between"><dt class="text-ink-soft">Nama Pemesan</dt><dd class="font-semibold">' + PD.escapeHtml(booking.client_name) + '</dd></div>' +
                '      <div class="flex justify-between border-t border-forest-100 pt-3"><dt class="font-bold">Total</dt><dd class="text-2xl font-extrabold text-forest-900">' + PD.formatRupiah(booking.amount) + '</dd></div>' +
                '    </dl>' +
                '    <button type="button" id="sim-bimbel-paid" class="btn-gold mt-5 w-full">⚡ Simulasi Pembayaran Berhasil</button>' +
                '  </div>' +
                '</div>',
            bind: function () {
                document.getElementById('sim-bimbel-paid').addEventListener('click', function () {
                    PD.store.completeBimbelBooking(booking.id, 'paid');
                    PD.notify('Booking bimbel berhasil dibayar!', 'success');
                    window.location.hash = '#/bimbel/sukses/' + booking.id;
                });
            }
        };
    };

    PD.pages.bimbelSuccess = function (params) {
        var booking = PD.store.getBookingById(params.id);
        var mentor = booking ? PD.store.getMentorById(booking.mentor_id) : null;
        return {
            title: 'Booking Berhasil — Bimbel Online',
            html: '' +
                '<div class="container-app mx-auto max-w-lg py-14 text-center">' +
                '  <div class="card-shadow rounded-3xl border border-forest-100 bg-white p-8">' +
                '    <span class="mx-auto flex size-16 items-center justify-center rounded-full bg-forest-100 text-forest-800">' + PD.icon('check-circle', 'h-8 w-8') + '</span>' +
                '    <h1 class="mt-4 text-2xl font-extrabold text-ink">Booking Bimbel Berhasil!</h1>' +
                '    <p class="mt-2 text-sm text-ink-soft">Pesanan <strong>' + PD.escapeHtml(booking ? booking.id : '-') + '</strong> bersama ' + PD.escapeHtml(mentor ? mentor.name : 'Mentor') + ' telah lunas.</p>' +
                '    <div class="mt-6 flex flex-wrap justify-center gap-3">' +
                '      <a href="#/bimbel/bukti/' + PD.escapeHtml(booking ? booking.id : '') + '" class="btn-gold">' + PD.icon('printer', 'h-4 w-4') + '<span>Cetak Bukti</span></a>' +
                '      <a href="#/bimbel" class="btn-outline">Kembali ke Bimbel</a>' +
                '    </div>' +
                '  </div>' +
                '</div>'
        };
    };

    PD.pages.bimbelProof = function (params) {
        var booking = PD.store.getBookingById(params.id);
        if (!booking) return { title: 'Tidak Ditemukan', html: '<div class="container-app py-16 text-center"><p>Bukti tidak ditemukan.</p></div>' };
        var mentor = PD.store.getMentorById(booking.mentor_id);
        return {
            title: 'Bukti Pembayaran Bimbel — ' + booking.id,
            html: '' +
                '<div class="bg-cream-50 py-8 sm:py-12 px-4">' +
                '  <div class="no-print mx-auto mb-4 flex max-w-[780px] items-center justify-between gap-3">' +
                '    <a href="#/bimbel" class="btn-outline !bg-white">&larr; Kembali</a>' +
                '    <button type="button" onclick="window.print()" class="btn-primary">' + PD.icon('printer', 'h-4 w-4') + '<span>Cetak / Simpan PDF</span></button>' +
                '  </div>' +
                '  <div class="proof-sheet">' +
                '    <div class="proof-header"><h1>Pesantrends — Bimbel Online</h1><p>Bukti Pembayaran Resmi Sesi Les Privat</p></div>' +
                '    <div class="proof-section-title">Informasi Pemesanan</div>' +
                '    <div class="proof-info-grid">' +
                '      <span style="color:#666;">Kode Booking</span><strong>' + PD.escapeHtml(booking.id) + '</strong>' +
                '      <span style="color:#666;">Nama Pemesan</span><strong>' + PD.escapeHtml(booking.client_name) + '</strong>' +
                '      <span style="color:#666;">Email</span><strong>' + PD.escapeHtml(booking.client_email) + '</strong>' +
                '      <span style="color:#666;">Mentor</span><strong>' + PD.escapeHtml(mentor ? mentor.name : '-') + '</strong>' +
                '      <span style="color:#666;">Tanggal</span><strong>' + PD.formatDateId(booking.paid_at || booking.created_at) + '</strong>' +
                '    </div>' +
                '    <div class="proof-section-title" style="margin-top:1.5rem;">Rincian Pembayaran</div>' +
                '    <table class="proof-table"><thead><tr><th>Layanan</th><th style="text-align:right;">Jumlah (IDR)</th></tr></thead><tbody><tr><td>Sesi Bimbel Online — ' + PD.escapeHtml(mentor ? mentor.name : '') + '</td><td style="text-align:right;">' + PD.formatRupiah(booking.amount, true) + '</td></tr><tr class="total"><td>Total</td><td style="text-align:right;">' + PD.formatRupiah(booking.amount, true) + '</td></tr></tbody></table>' +
                '    <div class="proof-stamp"><div class="status">TERBAYAR</div><div style="font-size:0.75rem;margin-top:4px;">Metode: Xendit (Simulasi Demo)</div></div>' +
                '  </div>' +
                '</div>'
        };
    };
})();
