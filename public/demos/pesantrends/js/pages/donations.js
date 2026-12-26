/* Pesantrends Demo — Bantu Pesantren (Campaign Catalog, Detail, Donate Modal, Simulated Xendit) */
(function () {
    'use strict';

    window.PesantrendsDemo = window.PesantrendsDemo || {};
    var PD = window.PesantrendsDemo;
    PD.pages = PD.pages || {};

    PD.pages.donationsIndex = function (params, query) {
        var state = PD.store.get();
        var activeFilter = query.kategori || 'semua';
        var filtered = state.campaigns.filter(function (c) {
            return activeFilter === 'semua' || PD.getCategoryGroup(c.category) === activeFilter;
        });

        var pills = '<a href="#/bantu-pesantren" class="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition sm:px-5 ' + (activeFilter === 'semua' ? 'border-forest-900 bg-forest-900 text-white' : 'border-[#dbe2dd] bg-white text-ink-soft hover:bg-forest-50') + '">' + PD.icon('layout-grid', 'h-4 w-4') + '<span>Semua</span></a>' +
            Object.keys(PD.CATEGORY_GROUPS).map(function (key) {
                var g = PD.CATEGORY_GROUPS[key];
                var active = activeFilter === key;
                return '<a href="#/bantu-pesantren?kategori=' + key + '" class="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition sm:px-5 ' + (active ? 'border-forest-900 bg-forest-900 text-white' : 'border-[#dbe2dd] bg-white text-ink-soft hover:bg-forest-50') + '">' + PD.icon(g.icon, 'h-4 w-4') + '<span>' + g.label + '</span></a>';
            }).join('');

        return {
            title: 'Penggalangan Dana — Bantu Pesantren | Pesantrends',
            html: '' +
                '<section class="bg-linear-to-br from-forest-800 to-forest-950 pb-8 pt-6 text-white sm:pb-10 sm:pt-8">' +
                '  <div class="container-app">' +
                '    <div class="flex flex-wrap items-center gap-3">' +
                '      <a href="#/" class="inline-flex items-center gap-1.5 text-sm font-semibold text-white/80 hover:text-white">' + PD.icon('home', 'h-4 w-4') + '<span>Beranda</span></a>' +
                '      <span class="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-gold-300">' + PD.icon('heart', 'h-3.5 w-3.5') + 'Gerakan Bantu Pesantren</span>' +
                '    </div>' +
                '    <h1 class="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">Penggalangan Dana</h1>' +
                '    <p class="mt-2 max-w-2xl text-sm text-white/80">Salurkan infak dan sedekah terbaik Anda untuk pendidikan, kesehatan, dan fasilitas santri di seluruh Indonesia.</p>' +
                '  </div>' +
                '</section>' +
                '<section class="bg-cream-50 py-8 sm:py-12">' +
                '  <div class="container-app">' +
                '    <div class="no-scrollbar flex gap-2 overflow-x-auto py-1 sm:gap-3">' + pills + '</div>' +
                (filtered.length ? '<div class="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">' + filtered.map(PD.renderCampaignCard).join('') + '</div>'
                    : '<div class="mt-8 rounded-2xl border border-dashed border-forest-200 bg-white p-10 text-center"><p class="text-sm font-bold text-ink">Belum ada kampanye pada kategori ini.</p><a href="#/bantu-pesantren" class="btn-primary mt-4">Lihat Semua</a></div>') +
                '  </div>' +
                '</section>'
        };
    };

    PD.pages.donationShow = function (params) {
        var state = PD.store.get();
        var campaign = PD.store.getCampaignBySlug(params.slug);
        if (!campaign) {
            return { title: 'Kampanye Tidak Ditemukan', html: '<div class="container-app py-16 text-center"><h1 class="text-xl font-extrabold">Kampanye tidak ditemukan</h1><a href="#/bantu-pesantren" class="btn-primary mt-4">Kembali</a></div>' };
        }
        var school = PD.store.getSchoolById(campaign.school_id);
        var group = PD.getCategoryGroup(campaign.category);
        var groupLabel = PD.CATEGORY_GROUPS[group] ? PD.CATEGORY_GROUPS[group].label : 'Fasilitas';
        var pct = campaign.target_amount > 0 ? Math.min(100, Math.round((campaign.current_amount / campaign.target_amount) * 1000) / 10) : 0;
        var paidDonors = state.donations.filter(function (d) { return Number(d.campaign_id) === Number(campaign.id) && d.status === 'paid'; });
        var user = state.currentUser;

        var lines = String(campaign.description || '').split(/\r?\n/);
        var paragraphs = [];
        var bullets = [];
        lines.forEach(function (l) {
            var t = l.trim();
            if (!t) return;
            if (t.indexOf('- ') === 0) bullets.push(t.slice(2));
            else paragraphs.push(t);
        });

        var renderDonorItems = function (list) {
            if (!list.length) {
                return '<div class="mt-6 rounded-2xl border border-dashed border-forest-200 bg-cream-50 p-8 text-center"><p class="text-sm font-bold text-ink">Belum ada donatur</p><p class="mt-1 text-xs text-ink-soft">Jadilah yang pertama berdonasi untuk kampanye ini.</p></div>';
            }
            return list.map(function (d) {
                return '<div data-donor-item data-amount="' + d.amount + '" data-ts="' + new Date(d.paid_at || d.created_at).getTime() + '" class="flex items-start gap-3.5 py-4">' +
                    '<span class="flex size-10 shrink-0 items-center justify-center rounded-full bg-forest-100 text-sm font-extrabold text-forest-900">' + PD.escapeHtml(PD.initials(d.donor_name)) + '</span>' +
                    '<div class="min-w-0 flex-1">' +
                    '  <div class="flex flex-wrap items-baseline justify-between gap-2">' +
                    '    <p class="text-sm font-bold text-ink">' + PD.escapeHtml(d.donor_name) + '</p>' +
                    '    <span class="text-sm font-extrabold text-forest-900">' + PD.formatRupiah(d.amount) + '</span>' +
                    '  </div>' +
                    (d.donor_message ? '<p class="mt-1 text-sm text-ink-soft">"' + PD.escapeHtml(d.donor_message) + '"</p>' : '') +
                    '  <p class="mt-1 text-xs text-ink-soft/80">' + PD.relativeTime(d.paid_at || d.created_at) + '</p>' +
                    '</div>' +
                    '</div>';
            }).join('');
        };

        var presets = [25000, 50000, 100000, 250000, 500000, 1000000];
        var updatesHtml = (campaign.fundRecipients && campaign.fundRecipients.length) ? campaign.fundRecipients.map(function (r, idx) {
            return '<details class="group relative rounded-2xl border border-forest-100 bg-forest-50/40 p-4" ' + (idx === 0 ? 'open' : '') + '>' +
                '<span class="absolute -left-[29px] top-5 size-3 rounded-full border-2 border-white bg-forest-700"></span>' +
                '<summary class="cursor-pointer list-none font-bold text-ink"><div class="flex items-center justify-between gap-2"><span class="text-sm">' + PD.escapeHtml(r.name) + '</span><span class="text-xs font-semibold text-forest-700">' + PD.escapeHtml(r.status) + '</span></div></summary>' +
                '<p class="mt-2 text-sm leading-relaxed text-ink-soft">' + PD.escapeHtml(r.notes) + '</p>' +
                '</details>';
        }).join('') : '<details open class="relative rounded-2xl border border-forest-100 bg-forest-50/40 p-4"><span class="absolute -left-[29px] top-5 size-3 rounded-full border-2 border-white bg-forest-700"></span><summary class="cursor-pointer list-none text-sm font-bold text-ink">Penggalangan dana resmi dibuka</summary><p class="mt-2 text-sm leading-relaxed text-ink-soft">Kampanye dimulai ' + PD.formatDateId(campaign.start_date) + '. Setiap perkembangan penyaluran akan dilaporkan di halaman ini.</p></details>';

        var html = '' +
            '<div class="bg-cream-50 py-4 pb-24 sm:py-8 md:pb-12">' +
            '  <div class="mx-auto w-full max-w-3xl px-4 sm:px-6">' +
            '    <a href="#/bantu-pesantren" class="mb-4 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-forest-900 hover:text-forest-700">' + PD.icon('arrow-left', 'h-4 w-4') + '<span>Kembali ke penggalangan dana</span></a>' +
            '    <article class="card-shadow overflow-hidden rounded-3xl border border-forest-100 bg-white">' +
            '      <div class="relative aspect-video overflow-hidden bg-forest-50"><img src="' + PD.escapeHtml(campaign.image) + '" alt="' + PD.escapeHtml(campaign.title) + '" class="h-full w-full object-cover"></div>' +
            '      <div class="p-5 sm:p-7">' +
            '        <div class="flex flex-wrap items-center gap-2">' +
            '          <span class="inline-flex items-center rounded-full bg-forest-100 px-3 py-1 text-xs font-bold text-forest-900">' + PD.escapeHtml(groupLabel) + '</span>' +
            '          <span class="inline-flex items-center rounded-full bg-gold-100 px-3 py-1 text-xs font-bold text-forest-950">' + campaign.days_left + ' hari lagi</span>' +
            '        </div>' +
            '        <h1 class="mt-4 text-2xl font-extrabold leading-tight tracking-tight text-forest-950 sm:text-4xl">' + PD.escapeHtml(campaign.title) + '</h1>' +
            '        <div class="mt-6 rounded-2xl bg-forest-50 p-4 sm:p-5">' +
            '          <p class="text-xs font-semibold text-ink-soft">Dana terkumpul</p>' +
            '          <p class="mt-1 text-2xl font-extrabold text-forest-950 sm:text-3xl">' + PD.formatRupiah(campaign.current_amount) + '</p>' +
            '          <div class="my-3 h-2.5 w-full overflow-hidden rounded-full bg-forest-200"><div class="h-full rounded-full bg-forest-700 transition-all" style="width:' + pct + '%"></div></div>' +
            '          <div class="flex flex-wrap items-center justify-between gap-2 text-xs text-ink-soft sm:text-[13px]">' +
            '            <span>Target <strong class="font-bold text-ink">' + PD.formatRupiah(campaign.target_amount) + '</strong></span>' +
            '            <span>' + pct.toFixed(1).replace('.', ',') + '% tercapai</span>' +
            '          </div>' +
            '        </div>' +
            '        <div class="fixed inset-x-0 bottom-16 z-30 flex items-center gap-2.5 border-t border-forest-100 bg-white/95 px-4 py-3 backdrop-blur safe-bottom md:static md:mt-6 md:border-0 md:bg-transparent md:p-0 md:backdrop-blur-none">' +
            '          <button type="button" data-dialog-open="share-dialog" class="btn-outline shrink-0">' + PD.icon('share', 'h-4 w-4') + '<span>Bagikan</span></button>' +
            '          <button type="button" data-dialog-open="donate-dialog" class="btn-gold flex-1">' + PD.icon('heart', 'h-4 w-4') + '<span>Donasi Sekarang</span></button>' +
            '        </div>' +
            '      </div>' +
            '    </article>' +
            (school ? '<a href="#/sekolah/' + PD.escapeHtml(school.slug) + '" class="card-shadow my-4 flex items-center gap-3.5 rounded-2xl border border-forest-100 bg-white p-4 transition hover:border-forest-200 sm:p-5">' +
                '<span class="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-forest-100 text-forest-800">' + PD.icon('graduation-cap', 'h-6 w-6') + '</span>' +
                '<div class="min-w-0 flex-1"><p class="text-xs font-medium text-ink-soft">Penggalang dana</p><p class="truncate text-sm font-extrabold text-forest-950 sm:text-base">' + PD.escapeHtml(school.name) + '</p></div>' +
                PD.icon('chevron-right', 'h-5 w-5 shrink-0 text-ink-soft') + '</a>' : '') +
            '    <div data-tab-group class="card-shadow mt-4 overflow-hidden rounded-3xl border border-forest-100 bg-white">' +
            '      <div class="grid grid-cols-3 border-b border-forest-100" role="tablist">' +
            '        <button type="button" role="tab" aria-selected="true" data-tab-trigger="keterangan" class="min-h-14 border-b-2 border-forest-700 bg-forest-50 px-3 text-xs font-bold text-forest-950 transition sm:text-sm">Keterangan</button>' +
            '        <button type="button" role="tab" aria-selected="false" data-tab-trigger="kabar" class="min-h-14 border-b-2 border-transparent bg-white px-3 text-xs font-bold text-ink-soft transition hover:text-forest-900 sm:text-sm">Kabar Terbaru</button>' +
            '        <button type="button" role="tab" aria-selected="false" data-tab-trigger="donatur" class="min-h-14 border-b-2 border-transparent bg-white px-3 text-xs font-bold text-ink-soft transition hover:text-forest-900 sm:text-sm">Donatur (' + paidDonors.length + ')</button>' +
            '      </div>' +
            '      <div data-tab-panel="keterangan" role="tabpanel" class="p-5 sm:p-7">' +
            '        <h2 class="text-lg font-extrabold text-forest-950">Tentang penggalangan dana</h2>' +
            '        <div class="mt-3 space-y-3 text-sm leading-relaxed text-ink-soft">' + paragraphs.map(function (p) { return '<p>' + PD.escapeHtml(p) + '</p>'; }).join('') + '</div>' +
            (bullets.length ? '<h3 class="mt-6 text-sm font-extrabold text-forest-950">Rencana penggunaan dana</h3><ul class="mt-3 space-y-2.5 text-sm text-ink-soft">' + bullets.map(function (b) { return '<li class="flex items-start gap-2.5">' + PD.icon('check-circle', 'mt-0.5 h-4 w-4 shrink-0 text-forest-700') + '<span>' + PD.escapeHtml(b) + '</span></li>'; }).join('') + '</ul>' : '') +
            '      </div>' +
            '      <div data-tab-panel="kabar" role="tabpanel" class="hidden p-5 sm:p-7">' +
            '        <h2 class="text-lg font-extrabold text-forest-950">Kabar terbaru</h2>' +
            '        <div class="mt-5 space-y-4 border-l-2 border-forest-200 pl-5">' + updatesHtml + '</div>' +
            '      </div>' +
            '      <div data-tab-panel="donatur" role="tabpanel" class="hidden p-5 sm:p-7">' +
            '        <div class="flex flex-wrap items-center justify-between gap-3">' +
            '          <h2 class="text-lg font-extrabold text-forest-950">Donatur (' + paidDonors.length + ')</h2>' +
            '          <div class="flex gap-2">' +
            '            <button type="button" data-donor-sort="terbaru" class="min-h-9 rounded-full bg-forest-900 px-3.5 text-xs font-bold text-white">Terbaru</button>' +
            '            <button type="button" data-donor-sort="terbesar" class="min-h-9 rounded-full bg-forest-50 px-3.5 text-xs font-bold text-forest-900 hover:bg-forest-100">Terbesar</button>' +
            '          </div>' +
            '        </div>' +
            '        <div data-donor-list class="mt-5 divide-y divide-forest-100">' + renderDonorItems(paidDonors) + '</div>' +
            '      </div>' +
            '    </div>' +
            '  </div>' +
            '</div>' +
            // Share Dialog
            '<dialog id="share-dialog" data-light-dismiss class="demo-dialog w-[92vw] max-w-md rounded-3xl border border-forest-100 bg-white shadow-2xl">' +
            '  <div class="p-6">' +
            '    <div class="flex items-center justify-between"><h2 class="text-lg font-extrabold text-forest-950">Bagikan kampanye</h2><button type="button" data-dialog-close class="flex size-10 items-center justify-center rounded-xl text-ink-soft hover:bg-forest-50">' + PD.icon('x', 'h-5 w-5') + '</button></div>' +
            '    <p class="mt-2 text-sm text-ink-soft">Ajak keluarga dan sahabat ikut mendukung ' + PD.escapeHtml(campaign.title) + '.</p>' +
            '    <div class="mt-5 grid gap-2.5">' +
            '      <button type="button" data-copy-link="' + PD.escapeHtml(window.location.href) + '" class="btn-outline w-full justify-center">' + PD.icon('copy', 'h-4 w-4') + '<span data-copy-label>Salin tautan</span></button>' +
            '      <a href="https://wa.me/?text=' + encodeURIComponent(campaign.title + ' - ' + window.location.href) + '" target="_blank" rel="noopener" class="btn-whatsapp w-full justify-center !rounded-xl">' + PD.icon('brand-whatsapp', 'h-5 w-5', { fill: 'currentColor', stroke: 0 }) + '<span>Bagikan via WhatsApp</span></a>' +
            '    </div>' +
            '  </div>' +
            '</dialog>' +
            // Donate Dialog
            '<dialog id="donate-dialog" data-light-dismiss class="demo-dialog w-[92vw] max-w-lg rounded-3xl border border-forest-100 bg-white shadow-2xl">' +
            '  <div class="max-h-[90dvh] overflow-y-auto p-6">' +
            '    <div class="flex items-center justify-between"><h2 class="text-lg font-extrabold text-forest-950">Pilih nominal donasi</h2><button type="button" data-dialog-close class="flex size-10 items-center justify-center rounded-xl text-ink-soft hover:bg-forest-50">' + PD.icon('x', 'h-5 w-5') + '</button></div>' +
            '    <form id="donate-form" class="mt-5 space-y-4">' +
            '      <div><p class="text-sm font-semibold text-ink">Nominal cepat</p><div class="mt-2 grid grid-cols-3 gap-2">' +
            presets.map(function (amt) {
                var lbl = amt >= 1000000 ? 'Rp' + (amt / 1000000) + 'jt' : 'Rp' + (amt / 1000) + 'rb';
                var active = amt === 100000;
                return '<button type="button" data-preset-amount="' + amt + '" class="preset-amount-btn min-h-11 rounded-xl border px-2 py-2.5 text-sm font-bold transition ' + (active ? 'border-forest-900 bg-forest-900 text-white' : 'border-forest-100 bg-forest-50/50 text-ink hover:border-forest-300') + '">' + lbl + '</button>';
            }).join('') +
            '      </div></div>' +
            '      <div><label for="custom-amount" class="block text-sm font-semibold text-ink">Nominal lainnya</label><div class="relative mt-1.5"><span class="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm font-bold text-ink-soft">Rp</span><input type="number" name="amount" id="custom-amount" min="10000" max="100000000" value="100000" class="input-field !pl-12 font-bold" required></div></div>' +
            '      <div class="grid gap-4 sm:grid-cols-2">' +
            '        <div><label class="text-sm font-bold text-ink">Nama Lengkap</label><input name="donor_name" required value="' + PD.escapeHtml(user ? user.name : '') + '" placeholder="Nama Anda" class="input-field mt-1"></div>' +
            '        <div><label class="text-sm font-bold text-ink">Email</label><input name="donor_email" type="email" required value="' + PD.escapeHtml(user ? user.email : '') + '" placeholder="email@contoh.com" class="input-field mt-1"></div>' +
            '      </div>' +
            '      <div><label class="text-sm font-bold text-ink">No. WhatsApp (opsional)</label><input name="donor_phone" value="' + PD.escapeHtml(user ? user.phone : '') + '" placeholder="081234567890" class="input-field mt-1"></div>' +
            '      <div><label class="text-sm font-bold text-ink">Pesan / Doa (opsional)</label><textarea name="donor_message" rows="2" placeholder="Semoga bermanfaat untuk para santri..." class="input-field mt-1"></textarea></div>' +
            '      <button type="submit" class="btn-gold w-full">' + PD.icon('heart', 'h-4 w-4') + '<span>Lanjutkan Pembayaran</span></button>' +
            '      <p class="text-center text-xs text-ink-soft">Mode Demo: Pembayaran Xendit disimulasikan di langkah berikutnya.</p>' +
            '    </form>' +
            '  </div>' +
            '</dialog>';

        return {
            title: campaign.title + ' — Bantu Pesantren',
            html: html,
            bind: function () {
                // Tabs
                var groupEl = document.querySelector('[data-tab-group]');
                if (groupEl) {
                    var triggers = Array.from(groupEl.querySelectorAll('[data-tab-trigger]'));
                    var panels = Array.from(groupEl.querySelectorAll('[data-tab-panel]'));
                    triggers.forEach(function (t) {
                        t.addEventListener('click', function () {
                            var target = t.dataset.tabTrigger;
                            triggers.forEach(function (btn) {
                                var act = btn === t;
                                btn.setAttribute('aria-selected', act ? 'true' : 'false');
                                btn.classList.toggle('border-forest-700', act);
                                btn.classList.toggle('bg-forest-50', act);
                                btn.classList.toggle('text-forest-950', act);
                                btn.classList.toggle('border-transparent', !act);
                                btn.classList.toggle('bg-white', !act);
                                btn.classList.toggle('text-ink-soft', !act);
                            });
                            panels.forEach(function (p) {
                                p.classList.toggle('hidden', p.dataset.tabPanel !== target);
                            });
                        });
                    });
                }

                // Donor sorting
                var sortBtns = Array.from(document.querySelectorAll('[data-donor-sort]'));
                var donorList = document.querySelector('[data-donor-list]');
                sortBtns.forEach(function (btn) {
                    btn.addEventListener('click', function () {
                        var mode = btn.dataset.donorSort;
                        sortBtns.forEach(function (b) {
                            var act = b === btn;
                            b.classList.toggle('bg-forest-900', act);
                            b.classList.toggle('text-white', act);
                            b.classList.toggle('bg-forest-50', !act);
                            b.classList.toggle('text-forest-900', !act);
                        });
                        var items = Array.from(donorList.querySelectorAll('[data-donor-item]'));
                        items.sort(function (a, b) {
                            return mode === 'terbesar' ? Number(b.dataset.amount) - Number(a.dataset.amount) : Number(b.dataset.ts) - Number(a.dataset.ts);
                        });
                        items.forEach(function (el) { donorList.appendChild(el); });
                    });
                });

                // Preset amount buttons
                var amountInput = document.getElementById('custom-amount');
                var presetBtns = Array.from(document.querySelectorAll('.preset-amount-btn'));
                var syncPresets = function (val) {
                    var n = Number(val);
                    presetBtns.forEach(function (b) {
                        var match = Number(b.dataset.presetAmount) === n;
                        b.classList.toggle('border-forest-900', match);
                        b.classList.toggle('bg-forest-900', match);
                        b.classList.toggle('text-white', match);
                        b.classList.toggle('border-forest-100', !match);
                        b.classList.toggle('bg-forest-50/50', !match);
                        b.classList.toggle('text-ink', !match);
                    });
                };
                presetBtns.forEach(function (b) {
                    b.addEventListener('click', function () {
                        amountInput.value = b.dataset.presetAmount;
                        syncPresets(amountInput.value);
                    });
                });
                if (amountInput) amountInput.addEventListener('input', function () { syncPresets(amountInput.value); });

                // Donate form submit
                var form = document.getElementById('donate-form');
                if (form) {
                    form.addEventListener('submit', function (e) {
                        e.preventDefault();
                        var fd = new FormData(form);
                        var donation = PD.store.createDonation(campaign.id, {
                            amount: fd.get('amount'),
                            donor_name: fd.get('donor_name'),
                            donor_email: fd.get('donor_email'),
                            donor_phone: fd.get('donor_phone'),
                            donor_message: fd.get('donor_message')
                        });
                        var dlg = document.getElementById('donate-dialog');
                        if (dlg) dlg.close();
                        window.location.hash = '#/bantu-pesantren/bayar/' + donation.id;
                    });
                }
            }
        };
    };

    PD.pages.donationPayment = function (params) {
        var donation = PD.store.getDonationById(params.id);
        if (!donation) return { title: 'Tidak Ditemukan', html: '<div class="container-app py-16 text-center"><p>Data donasi tidak ditemukan.</p><a href="#/bantu-pesantren" class="btn-primary mt-4">Kembali</a></div>' };
        var campaign = PD.store.getCampaignById(donation.campaign_id);

        return {
            title: 'Pembayaran Donasi — Bantu Pesantren',
            html: '' +
                '<div class="container-app mx-auto max-w-lg py-12">' +
                '  <h1 class="mb-2 text-2xl font-extrabold text-ink">Pembayaran Donasi</h1>' +
                '  <p class="mb-6 text-ink-soft">' + PD.escapeHtml(campaign ? campaign.title : 'Kampanye') + '</p>' +
                '  <div class="card-shadow rounded-2xl border border-forest-100 bg-white p-6">' +
                '    <dl class="mb-6 space-y-3 border-b border-forest-100 pb-6 text-sm">' +
                '      <div class="flex justify-between"><dt class="text-ink-soft">Kode Transaksi</dt><dd class="font-mono font-bold">' + PD.escapeHtml(donation.id) + '</dd></div>' +
                '      <div class="flex justify-between"><dt class="text-ink-soft">Nama Donatur</dt><dd class="font-semibold text-ink">' + PD.escapeHtml(donation.donor_name) + '</dd></div>' +
                '      <div class="flex justify-between"><dt class="text-ink-soft">Email</dt><dd class="font-semibold text-ink">' + PD.escapeHtml(donation.donor_email) + '</dd></div>' +
                (donation.donor_message ? '<div class="flex justify-between gap-4"><dt class="text-ink-soft">Pesan</dt><dd class="text-right font-semibold italic text-ink">"' + PD.escapeHtml(donation.donor_message) + '"</dd></div>' : '') +
                '      <div class="flex justify-between border-t border-forest-100 pt-3"><dt class="font-bold text-ink-soft">Jumlah Donasi</dt><dd class="text-2xl font-extrabold text-forest-900">' + PD.formatRupiah(donation.amount) + '</dd></div>' +
                '    </dl>' +
                '    <div class="space-y-2.5">' +
                '      <p class="text-xs font-semibold text-gold-800">⚡ Simulasi Payment Gateway Xendit:</p>' +
                '      <button type="button" id="sim-donate-success" class="btn-gold w-full py-3.5">Simulasi Pembayaran Berhasil (Lunas)</button>' +
                '      <button type="button" id="sim-donate-fail" class="btn-outline w-full">Simulasi Pembayaran Gagal</button>' +
                '    </div>' +
                '  </div>' +
                '  <div class="mt-6 text-center"><a href="#/bantu-pesantren/' + PD.escapeHtml(campaign ? campaign.slug : '') + '" class="text-sm font-semibold text-ink-soft hover:text-ink">&larr; Kembali ke Kampanye</a></div>' +
                '</div>',
            bind: function () {
                document.getElementById('sim-donate-success').addEventListener('click', function () {
                    PD.store.completeDonation(donation.id, 'paid');
                    PD.notify('Alhamdulillah! Donasi ' + PD.formatRupiah(donation.amount) + ' berhasil tercatat.', 'success');
                    window.location.hash = '#/bantu-pesantren/sukses/' + donation.id;
                });
                document.getElementById('sim-donate-fail').addEventListener('click', function () {
                    PD.store.completeDonation(donation.id, 'failed');
                    PD.notify('Simulasi pembayaran gagal.', 'error');
                    window.location.hash = '#/bantu-pesantren/gagal/' + donation.id;
                });
            }
        };
    };

    PD.pages.donationResult = function (params, query, isSuccess) {
        var donation = PD.store.getDonationById(params.id);
        var campaign = donation ? PD.store.getCampaignById(donation.campaign_id) : null;
        return {
            title: (isSuccess ? 'Donasi Berhasil' : 'Pembayaran Gagal') + ' — Pesantrends',
            html: '' +
                '<div class="container-app mx-auto max-w-lg py-16 text-center">' +
                '  <div class="card-shadow rounded-3xl border border-forest-100 bg-white p-8">' +
                '    <span class="mx-auto flex size-16 items-center justify-center rounded-full ' + (isSuccess ? 'bg-forest-100 text-forest-800' : 'bg-red-50 text-red-600') + '">' + PD.icon(isSuccess ? 'check-circle' : 'alert-circle', 'h-8 w-8') + '</span>' +
                '    <h1 class="mt-4 text-2xl font-extrabold text-ink">' + (isSuccess ? 'Alhamdulillah, Donasi Berhasil!' : 'Pembayaran Belum Berhasil') + '</h1>' +
                '    <p class="mt-2 text-sm text-ink-soft">' + (isSuccess ? 'Dana sebesar <strong>' + PD.formatRupiah(donation ? donation.amount : 0) + '</strong> telah ditambahkan ke progres kampanye secara real-time di demo ini.' : 'Transaksi dibatalkan dalam mode simulasi. Anda dapat mencoba kembali kapan saja.') + '</p>' +
                '    <div class="mt-6 flex flex-wrap justify-center gap-3">' +
                (campaign ? '<a href="#/bantu-pesantren/' + PD.escapeHtml(campaign.slug) + '" class="btn-primary">Lihat Progres Kampanye</a>' : '') +
                '      <a href="#/dashboard" class="btn-outline">Ke Dashboard</a>' +
                '    </div>' +
                '  </div>' +
                '</div>'
        };
    };
})();
