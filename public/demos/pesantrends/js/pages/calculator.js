/* Pesantrends Demo — Kalkulator Biaya Pendidikan (real-time live calculation + school presets) */
(function () {
    'use strict';

    window.PesantrendsDemo = window.PesantrendsDemo || {};
    var PD = window.PesantrendsDemo;
    PD.pages = PD.pages || {};

    function parseDigits(val) {
        return parseInt(String(val || '').replace(/[^0-9]/g, ''), 10) || 0;
    }

    PD.pages.calculator = function (params, query) {
        var state = PD.store.get();
        var presetSchool = query.school ? PD.store.getSchoolBySlug(query.school) : state.schools[0];

        var values = {
            pangkal: query.pangkal ? Number(query.pangkal) : (presetSchool ? presetSchool.uang_pangkal : 7500000),
            spp: query.spp ? Number(query.spp) : (presetSchool ? presetSchool.spp_monthly : 1500000),
            asrama: query.asrama ? Number(query.asrama) : (presetSchool ? presetSchool.asrama_monthly : 500000),
            seragam: query.seragam ? Number(query.seragam) : (presetSchool ? presetSchool.seragam_fee : 1250000),
            ekskul: query.ekskul ? Number(query.ekskul) : (presetSchool ? presetSchool.ekskul_fee : 900000),
            tour: query.tour ? Number(query.tour) : (presetSchool ? presetSchool.study_tour_fee : 1100000),
            durasi: Number(query.durasi) || 12
        };

        var fields = [
            { name: 'pangkal', label: 'Uang Pangkal', note: 'Satu kali' },
            { name: 'spp', label: 'SPP Bulanan', note: 'Per bulan' },
            { name: 'asrama', label: 'Biaya Asrama', note: 'Per bulan' },
            { name: 'seragam', label: 'Seragam & Perlengkapan', note: 'Sekali' },
            { name: 'ekskul', label: 'Ekstrakurikuler', note: 'Per tahun' },
            { name: 'tour', label: 'Wisata Edukasi Tahunan', note: 'Per tahun' }
        ];

        return {
            title: 'Kalkulator Biaya — Pesantrends',
            html: '' +
                '<section class="bg-forest-950 py-12">' +
                '  <div class="container-app">' +
                '    <nav class="text-xs font-semibold text-white/60"><a href="#/" class="hover:text-white">Beranda</a><span class="mx-2">/</span><span class="text-gold-400">Kalkulator Biaya</span></nav>' +
                '    <h1 class="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">Kalkulator Biaya Pendidikan</h1>' +
                '    <p class="mt-2 text-sm text-white/70">Hitung total biaya lengkap secara instan — transparan, tanpa biaya tersembunyi.</p>' +
                '  </div>' +
                '</section>' +
                PD.layout.renderPesantrenSubnav('calculator') +
                '<section class="bg-cream-50 py-10 sm:py-14">' +
                '  <div class="container-app">' +
                '    <div class="grid gap-8 lg:grid-cols-[1fr_380px]">' +
                '      <div class="card-shadow-lg space-y-6 rounded-3xl bg-white p-6 sm:p-8">' +
                '        <div>' +
                '          <h2 class="flex items-center gap-2.5 text-lg font-extrabold text-ink">' + PD.icon('wallet', 'h-5 w-5 text-gold-600') + 'Masukkan Rincian Biaya</h2>' +
                '          <p class="mt-1.5 text-sm text-ink-soft">Ubah angka di bawah ini — hasil perhitungan otomatis diperbarui real-time.</p>' +
                '        </div>' +
                '        <div class="rounded-2xl border border-forest-100 bg-forest-50/50 p-4">' +
                '          <label for="calc-school-preset" class="text-xs font-extrabold uppercase tracking-wide text-forest-900">Isi otomatis dari data sekolah</label>' +
                '          <select id="calc-school-preset" class="input-field mt-2">' +
                '            <option value="">— Pilih sekolah —</option>' +
                state.schools.map(function (s) {
                    return '<option value="' + s.id + '" ' + (presetSchool && presetSchool.id === s.id ? 'selected' : '') + '>' + PD.escapeHtml(s.name + ' (' + s.city + ')') + '</option>';
                }).join('') +
                '          </select>' +
                '        </div>' +
                '        <div class="grid gap-5 sm:grid-cols-2">' +
                fields.map(function (f) {
                    return '<div>' +
                        '<label for="calc-' + f.name + '" class="flex items-center justify-between text-sm font-extrabold text-ink">' + f.label + '<span class="text-[11px] font-semibold text-ink-soft">' + f.note + '</span></label>' +
                        '<div class="relative mt-2"><span class="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm font-bold text-ink-soft">Rp</span>' +
                        '<input id="calc-' + f.name + '" data-calc-field="' + f.name + '" type="text" inputmode="numeric" value="' + PD.formatNumber(values[f.name]) + '" class="input-field !py-3.5 pl-10 font-bold"></div>' +
                        '</div>';
                }).join('') +
                '          <div>' +
                '            <label for="calc-durasi" class="flex items-center justify-between text-sm font-extrabold text-ink">Durasi Perhitungan<span class="text-[11px] font-semibold text-ink-soft">bulan</span></label>' +
                '            <select id="calc-durasi" class="input-field !py-3.5 mt-2 font-bold">' +
                [3, 6, 12].map(function (m) { return '<option value="' + m + '" ' + (values.durasi === m ? 'selected' : '') + '>' + m + ' bulan</option>'; }).join('') +
                '            </select>' +
                '          </div>' +
                '        </div>' +
                '      </div>' +
                '      <aside class="space-y-6">' +
                '        <div class="card-shadow-lg rounded-3xl bg-forest-950 p-7 lg:sticky lg:top-24">' +
                '          <h2 class="flex items-center gap-2.5 text-base font-extrabold text-white">' + PD.icon('trending-up', 'h-5 w-5 text-gold-400') + 'Hasil Perhitungan</h2>' +
                '          <div class="mt-5 rounded-2xl bg-gold-500/15 p-5 text-center">' +
                '            <p class="text-xs font-bold uppercase tracking-wider text-gold-300">Total/bulan rata-rata</p>' +
                '            <p id="calc-out-avg" class="mt-1.5 text-3xl font-extrabold text-gold-400">Rp0</p>' +
                '            <p class="mt-1 text-[11px] text-white/60">termasuk biaya tahunan &amp; sekali bayar</p>' +
                '          </div>' +
                '          <dl class="mt-5 space-y-3.5 text-sm">' +
                '            <div class="flex items-center justify-between border-b border-white/10 pb-3.5"><dt class="font-semibold text-white/70">Biaya bulanan berulang</dt><dd id="calc-out-monthly" class="font-extrabold text-white">Rp0/bln</dd></div>' +
                '            <div class="flex items-center justify-between border-b border-white/10 pb-3.5"><dt id="calc-out-rec-label" class="font-semibold text-white/70">Total berulang (12 bln)</dt><dd id="calc-out-recurring" class="font-extrabold text-white">Rp0</dd></div>' +
                '            <div class="flex items-center justify-between border-b border-white/10 pb-3.5"><dt class="font-semibold text-white/70">Biaya sekali bayar &amp; tahunan</dt><dd id="calc-out-onetime" class="font-extrabold text-white">Rp0</dd></div>' +
                '          </dl>' +
                '          <div class="mt-5 flex items-center justify-between rounded-2xl bg-white/10 px-5 py-4">' +
                '            <span id="calc-out-total-label" class="text-xs font-bold text-white/80">Total 12 bulan</span>' +
                '            <span id="calc-out-total" class="text-xl font-extrabold text-gold-400">Rp0</span>' +
                '          </div>' +
                '          <a href="#/sekolah" class="btn-gold mt-5 w-full">' + PD.icon('search', 'h-4 w-4', { stroke: 2.5 }) + '<span>Cari Sekolah Lainnya</span></a>' +
                '        </div>' +
                '        <div class="card-shadow rounded-2xl border border-gold-200 bg-gold-50 p-6">' +
                '          <h3 class="flex items-center gap-2 text-sm font-extrabold text-gold-800">' + PD.icon('info', 'h-4 w-4') + 'Tips Menghemat</h3>' +
                '          <ul class="mt-3 space-y-2 text-xs leading-relaxed text-gold-800/80">' +
                '            <li>&bull; Pembayaran tahunan biasanya mendapat diskon 5–10%</li>' +
                '            <li>&bull; Cari program beasiswa hafiz dan prestasi di halaman detail sekolah</li>' +
                '            <li>&bull; Biaya seragam di tahun berikutnya umumnya lebih kecil</li>' +
                '          </ul>' +
                '        </div>' +
                '      </aside>' +
                '    </div>' +
                '  </div>' +
                '</section>',
            bind: function () {
                var fieldEls = {};
                fields.forEach(function (f) { fieldEls[f.name] = document.getElementById('calc-' + f.name); });
                var durasiEl = document.getElementById('calc-durasi');
                var presetEl = document.getElementById('calc-school-preset');

                var recalc = function () {
                    var pangkal = parseDigits(fieldEls.pangkal.value);
                    var spp = parseDigits(fieldEls.spp.value);
                    var asrama = parseDigits(fieldEls.asrama.value);
                    var seragam = parseDigits(fieldEls.seragam.value);
                    var ekskul = parseDigits(fieldEls.ekskul.value);
                    var tour = parseDigits(fieldEls.tour.value);
                    var durasi = Number(durasiEl.value) || 12;

                    var monthly = spp + asrama;
                    var recurring = monthly * durasi;
                    var oneTime = pangkal + seragam + ekskul + tour;
                    var total = recurring + oneTime;
                    var avg = durasi > 0 ? total / durasi : 0;

                    document.getElementById('calc-out-avg').textContent = PD.formatRupiah(avg);
                    document.getElementById('calc-out-monthly').textContent = PD.formatRupiah(monthly) + '/bln';
                    document.getElementById('calc-out-rec-label').textContent = 'Total berulang (' + durasi + ' bln)';
                    document.getElementById('calc-out-recurring').textContent = PD.formatRupiah(recurring);
                    document.getElementById('calc-out-onetime').textContent = PD.formatRupiah(oneTime);
                    document.getElementById('calc-out-total-label').textContent = 'Total ' + durasi + ' bulan';
                    document.getElementById('calc-out-total').textContent = PD.formatRupiah(total);
                };

                Object.keys(fieldEls).forEach(function (k) {
                    fieldEls[k].addEventListener('input', function () {
                        var digits = parseDigits(fieldEls[k].value);
                        fieldEls[k].value = digits ? PD.formatNumber(digits) : '0';
                        recalc();
                    });
                });
                durasiEl.addEventListener('change', recalc);

                presetEl.addEventListener('change', function () {
                    var s = PD.store.getSchoolById(presetEl.value);
                    if (!s) return;
                    fieldEls.pangkal.value = PD.formatNumber(s.uang_pangkal);
                    fieldEls.spp.value = PD.formatNumber(s.spp_monthly);
                    fieldEls.asrama.value = PD.formatNumber(s.asrama_monthly);
                    fieldEls.seragam.value = PD.formatNumber(s.seragam_fee);
                    fieldEls.ekskul.value = PD.formatNumber(s.ekskul_fee);
                    fieldEls.tour.value = PD.formatNumber(s.study_tour_fee);
                    recalc();
                    PD.notify('Angka diisi dari ' + s.name + '.', 'info');
                });

                recalc();
            }
        };
    };
})();
