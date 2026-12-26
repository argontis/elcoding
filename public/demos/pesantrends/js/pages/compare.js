/* Pesantrends Demo — Bandingkan Pesantren (up to 3 schools side-by-side) */
(function () {
    'use strict';

    window.PesantrendsDemo = window.PesantrendsDemo || {};
    var PD = window.PesantrendsDemo;
    PD.pages = PD.pages || {};

    PD.pages.compare = function () {
        var state = PD.store.get();
        var selected = state.compareIds.map(function (id) { return PD.store.getSchoolById(id); }).filter(Boolean);
        var others = state.schools.filter(function (s) { return state.compareIds.indexOf(s.id) === -1; });
        var full = selected.length >= 3;

        var rows = [
            { label: 'Rating', render: function (s) { return Number(s.rating).toFixed(1) + ' (' + s.reviews_count + ' ulasan)'; } },
            { label: 'Jenjang', render: function (s) { return (s.jenjang || []).join(', '); } },
            { label: 'Tipe', render: function (s) { return s.type; } },
            { label: 'Akreditasi', render: function (s) { return s.accreditation; } },
            { label: 'Jumlah Siswa', render: function (s) { return PD.formatNumber(s.students_count) + ' siswa'; } },
            { label: 'Uang Pangkal', render: function (s) { return PD.formatRupiah(s.uang_pangkal); } },
            { label: 'SPP / Bulan', render: function (s) { return PD.formatRupiah(s.spp_monthly); } },
            { label: 'Asrama / Bulan', render: function (s) { return s.asrama_monthly ? PD.formatRupiah(s.asrama_monthly) : '—'; } },
            { label: 'Total / Bulan', render: function (s) { return PD.formatRupiah((s.spp_monthly || 0) + (s.asrama_monthly || 0)); }, highlight: true },
            { label: 'Program Unggulan', render: function (s) { return (s.programs || []).join(', ') || '—'; } }
        ];

        var bodyHtml = !selected.length ? (
            '<div class="card-shadow mt-6 rounded-2xl border border-forest-100 bg-white p-8 text-center">' +
            '  <span class="mx-auto flex size-14 items-center justify-center rounded-2xl bg-forest-50 text-forest-600">' + PD.icon('scale', 'h-8 w-8') + '</span>' +
            '  <h2 class="mt-4 text-lg font-extrabold text-forest-950">Pilih Pesantren Pertama</h2>' +
            '  <p class="mx-auto mt-1.5 max-w-md text-sm text-ink-soft">Tambahkan hingga 3 pesantren untuk melihat perbandingan detail.</p>' +
            '  <div class="mt-6 flex flex-wrap justify-center gap-2.5">' +
            others.slice(0, 3).map(function (s) {
                return '<button type="button" data-quick-add="' + s.id + '" class="inline-flex min-h-11 items-center rounded-xl border border-forest-200 bg-forest-50 px-4 text-sm font-bold text-forest-900 hover:bg-forest-100">' + PD.escapeHtml(s.name) + '</button>';
            }).join('') +
            '  </div>' +
            '</div>'
        ) : (
            '<div class="card-shadow mt-6 overflow-x-auto rounded-2xl border border-forest-100 bg-white">' +
            '  <table class="w-full min-w-[480px] text-left text-sm">' +
            '    <thead><tr class="border-b border-forest-100 bg-white">' +
            '      <th class="compare-sticky-header whitespace-nowrap p-5 text-sm font-extrabold text-forest-950">Pesantren <span class="font-normal text-ink-soft">(' + selected.length + '/3)</span></th>' +
            selected.map(function (s) {
                return '<th class="min-w-[200px] p-5 align-top">' +
                    '<div class="mb-2 flex items-start justify-between gap-2">' +
                    '  <a href="#/sekolah/' + PD.escapeHtml(s.slug) + '" class="text-sm font-extrabold text-forest-950 hover:underline">' + PD.escapeHtml(s.name) + '</a>' +
                    '  <button type="button" data-remove-compare="' + s.id + '" class="rounded-lg bg-forest-50 px-2 py-1 text-xs font-bold text-ink-soft hover:bg-red-50 hover:text-red-600">Hapus</button>' +
                    '</div>' +
                    '<img src="' + PD.escapeHtml(s.image) + '" alt="' + PD.escapeHtml(s.name) + '" class="aspect-[2/1] w-full rounded-xl object-cover">' +
                    '<p class="mt-2 text-xs font-medium text-ink-soft">' + PD.escapeHtml(s.city + ', ' + s.province) + '</p>' +
                    '</th>';
            }).join('') +
            '    </tr></thead>' +
            '    <tbody>' +
            rows.map(function (row) {
                return '<tr class="border-b border-forest-100 even:bg-forest-50/70">' +
                    '<th scope="row" class="compare-sticky-label whitespace-nowrap p-4 text-xs font-extrabold uppercase tracking-wide text-forest-900 sm:text-sm sm:normal-case">' + row.label + '</th>' +
                    selected.map(function (s) {
                        var v = PD.escapeHtml(row.render(s));
                        return '<td class="p-4 font-medium text-ink-soft">' + (row.highlight ? '<strong class="font-extrabold text-forest-950">' + v + '</strong>' : v) + '</td>';
                    }).join('') +
                    '</tr>';
            }).join('') +
            '    <tr class="border-t border-forest-100 bg-white"><th class="compare-sticky-label p-4"></th>' +
            selected.map(function (s) {
                return '<td class="p-4"><div class="flex flex-col gap-2">' +
                    '<a href="#/sekolah/' + PD.escapeHtml(s.slug) + '" class="btn-primary !py-2.5 text-xs">Lihat Detail</a>' +
                    '<a href="#/kalkulator?school=' + PD.escapeHtml(s.slug) + '" class="btn-outline !py-2.5 text-xs">Hitung Biaya</a>' +
                    '</div></td>';
            }).join('') +
            '    </tr></tbody>' +
            '  </table>' +
            '</div>'
        );

        return {
            title: 'Bandingkan Pesantren — Pesantrends',
            html: '' +
                '<section class="bg-linear-to-br from-forest-800 to-forest-950 pb-8 pt-6 text-white sm:pb-10 sm:pt-8">' +
                '  <div class="container-app">' +
                '    <div class="flex flex-wrap items-center gap-3">' +
                '      <a href="#/" class="inline-flex items-center gap-1.5 text-sm font-semibold text-white/80 hover:text-white">' + PD.icon('home', 'h-4 w-4') + '<span>Beranda</span></a>' +
                '      <span class="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-gold-300">' + PD.icon('scale', 'h-3.5 w-3.5') + 'Direktori Pesantren</span>' +
                '    </div>' +
                '    <h1 class="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">Bandingkan Pesantren</h1>' +
                '    <p class="mt-2 text-sm text-white/80">Lihat perbedaan biaya, program, dan informasi pesantren secara berdampingan.</p>' +
                '  </div>' +
                '</section>' +
                PD.layout.renderPesantrenSubnav('compare') +
                '<section class="bg-cream-50 py-8 sm:py-12">' +
                '  <div class="container-app">' +
                '    <div class="card-shadow rounded-2xl border border-forest-100 bg-white p-5 sm:p-6">' +
                '      <h2 class="text-base font-extrabold text-forest-950">Pilih Pesantren</h2>' +
                '      <p class="mt-1 text-sm text-ink-soft">' + selected.length + ' dari 3 pesantren dipilih.</p>' +
                '      <form id="compare-add-form" class="mt-4 flex flex-col gap-3 sm:flex-row">' +
                '        <select name="school_id" required ' + (full ? 'disabled' : '') + ' class="min-h-12 flex-1 rounded-xl border border-forest-100 bg-forest-50/60 px-4 text-sm font-medium text-ink disabled:opacity-60">' +
                '          <option value="">— Pilih pesantren —</option>' +
                others.map(function (o) { return '<option value="' + o.id + '">' + PD.escapeHtml(o.name + ' (' + o.city + ')') + '</option>'; }).join('') +
                '        </select>' +
                '        <button type="submit" ' + (full ? 'disabled' : '') + ' class="min-h-12 rounded-xl px-5 text-sm font-bold transition ' + (full ? 'cursor-not-allowed bg-forest-50 text-ink-soft' : 'bg-forest-800 text-white hover:bg-forest-900') + '">Tambah Pesantren</button>' +
                '      </form>' +
                '    </div>' +
                bodyHtml +
                '  </div>' +
                '</section>',
            bind: function () {
                var form = document.getElementById('compare-add-form');
                if (form) {
                    form.addEventListener('submit', function (e) {
                        e.preventDefault();
                        var id = form.querySelector('select[name="school_id"]').value;
                        if (id) { PD.store.addCompare(id); PD.router.render(); }
                    });
                }
                document.querySelectorAll('[data-quick-add]').forEach(function (btn) {
                    btn.addEventListener('click', function () {
                        PD.store.addCompare(btn.dataset.quickAdd);
                        PD.router.render();
                    });
                });
                document.querySelectorAll('[data-remove-compare]').forEach(function (btn) {
                    btn.addEventListener('click', function () {
                        PD.store.removeCompare(btn.dataset.removeCompare);
                        PD.router.render();
                    });
                });
            }
        };
    };
})();
