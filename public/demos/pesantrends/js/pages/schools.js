/* Pesantrends Demo — Direktori Pesantren (Search, Filters, Sort, GPS, Map View & School Detail) */
(function () {
    'use strict';

    window.PesantrendsDemo = window.PesantrendsDemo || {};
    var PD = window.PesantrendsDemo;
    PD.pages = PD.pages || {};

    var viewMode = 'grid'; // 'grid' | 'map'
    var userCoords = null; // { lat, lng }

    PD.renderSchoolCard = function (school, distKm) {
        var primaryLevel = (school.jenjang && school.jenjang.length) ? school.jenjang[0] : school.type;
        var inCompare = PD.store.get().compareIds.indexOf(Number(school.id)) !== -1;

        return '' +
            '<article class="group card-shadow flex flex-col overflow-hidden rounded-2xl border border-forest-100 bg-white transition hover:border-forest-200">' +
            '  <a href="#/sekolah/' + PD.escapeHtml(school.slug) + '" class="relative block aspect-[2/1] overflow-hidden bg-forest-800">' +
            '    <img src="' + PD.escapeHtml(school.image) + '" alt="Foto ' + PD.escapeHtml(school.name) + '" class="h-full w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy">' +
            '    <span class="absolute left-4 top-4 rounded-full bg-forest-800 px-3 py-1.5 text-xs font-bold text-white">' + PD.escapeHtml(primaryLevel) + '</span>' +
            (distKm !== undefined && distKm !== null ? '<span class="absolute right-4 top-4 rounded-full bg-white/95 px-2.5 py-1 text-xs font-bold text-forest-900">' + distKm.toFixed(1) + ' km</span>' : '') +
            '  </a>' +
            '  <div class="flex flex-1 flex-col p-5">' +
            '    <a href="#/sekolah/' + PD.escapeHtml(school.slug) + '"><h3 class="line-clamp-2 text-lg font-extrabold leading-snug text-ink transition group-hover:text-forest-700">' + PD.escapeHtml(school.name) + '</h3></a>' +
            '    <p class="mt-1 flex items-center gap-1.5 text-sm text-ink-soft">' + PD.icon('map-pin', 'h-4 w-4 shrink-0 text-forest-600') + '<span class="truncate">' + PD.escapeHtml(school.city + ', ' + school.province) + '</span></p>' +
            '    <div class="mt-4 flex items-center justify-between gap-2 border-t border-forest-100 pt-3 text-sm">' +
            '      <span class="inline-flex items-center gap-1 font-bold text-ink">' + PD.icon('star', 'h-4 w-4 text-gold-500', { fill: '#c9a227', stroke: 0 }) + Number(school.rating).toFixed(1) + '<span class="font-normal text-ink-soft">(' + school.reviews_count + ')</span></span>' +
            '      <strong class="font-bold text-gold-700">' + PD.formatRupiah(school.spp_monthly) + '/bln</strong>' +
            '    </div>' +
            ((school.tags && school.tags.length) ? '<div class="mt-3 flex flex-wrap gap-1.5">' + school.tags.slice(0, 3).map(function (t) { return '<span class="rounded-full bg-forest-50 px-2.5 py-1 text-xs font-medium text-forest-800">' + PD.escapeHtml(t) + '</span>'; }).join('') + '</div>' : '') +
            '    <div class="mt-auto flex items-center gap-2 pt-4">' +
            '      <button type="button" data-add-compare="' + school.id + '" class="inline-flex min-h-10 items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition ' + (inCompare ? 'bg-forest-900 text-white' : 'bg-forest-50 text-forest-800 hover:bg-forest-100') + '">' + PD.icon('scale', 'h-4 w-4') + '<span>' + (inCompare ? 'Dibandingkan' : 'Bandingkan') + '</span></button>' +
            '      <a href="#/sekolah/' + PD.escapeHtml(school.slug) + '" class="ml-auto text-xs font-bold text-forest-900 hover:underline">Detail &rarr;</a>' +
            '    </div>' +
            '  </div>' +
            '</article>';
    };

    function renderFallbackMap(container, schools, singleMode) {
        if (!container || !schools.length) return;
        // Project Java/Indonesia lat/lng nicely into percentage coords
        var lats = schools.map(function (s) { return s.latitude; });
        var lngs = schools.map(function (s) { return s.longitude; });
        var minLat = Math.min.apply(null, lats) - 0.35;
        var maxLat = Math.max.apply(null, lats) + 0.35;
        var minLng = Math.min.apply(null, lngs) - 0.45;
        var maxLng = Math.max.apply(null, lngs) + 0.45;
        if (singleMode) {
            minLat = schools[0].latitude - 0.1; maxLat = schools[0].latitude + 0.1;
            minLng = schools[0].longitude - 0.15; maxLng = schools[0].longitude + 0.15;
        }
        var activeSchool = schools[0];

        var draw = function () {
            var pins = schools.map(function (s) {
                var x = maxLng === minLng ? 50 : 12 + ((s.longitude - minLng) / (maxLng - minLng)) * 76;
                var y = maxLat === minLat ? 50 : 18 + ((maxLat - s.latitude) / (maxLat - minLat)) * 60;
                var isAct = activeSchool && activeSchool.id === s.id;
                return '<button type="button" data-pin-id="' + s.id + '" class="fallback-map-pin ' + (isAct ? 'is-active' : '') + '" style="left:' + x.toFixed(1) + '%;top:' + y.toFixed(1) + '%;">' +
                    '<span class="fallback-map-pin-badge">' + PD.icon('map-pin', 'h-3 w-3') + PD.escapeHtml(s.city) + '</span>' +
                    '<span class="fallback-map-pin-tip"></span></button>';
            }).join('');

            container.innerHTML = '' +
                '<div class="fallback-map">' +
                '  <div class="fallback-map-grid"></div>' +
                '  <span class="fallback-map-tag">' + (singleMode ? 'Pratinjau Lokasi Interaktif' : 'Peta Interaktif Offline (' + schools.length + ' titik)') + '</span>' +
                pins +
                (activeSchool ? '<div class="fallback-map-popup">' +
                    '<img src="' + PD.escapeHtml(activeSchool.image) + '" alt="" class="size-14 rounded-xl object-cover shrink-0">' +
                    '<div class="min-w-0 flex-1">' +
                    '  <p class="truncate text-sm font-extrabold text-ink">' + PD.escapeHtml(activeSchool.name) + '</p>' +
                    '  <p class="truncate text-xs text-ink-soft">' + PD.escapeHtml(activeSchool.city + ', ' + activeSchool.province) + ' · ' + PD.formatRupiah(activeSchool.spp_monthly) + '/bln</p>' +
                    (singleMode ? '' : '<a href="#/sekolah/' + PD.escapeHtml(activeSchool.slug) + '" class="mt-1 inline-block text-xs font-bold text-forest-800 hover:underline">Lihat Detail &rarr;</a>') +
                    '</div></div>' : '') +
                '</div>';

            container.querySelectorAll('[data-pin-id]').forEach(function (btn) {
                btn.addEventListener('click', function () {
                    var id = Number(btn.dataset.pinId);
                    activeSchool = schools.find(function (s) { return s.id === id; }) || activeSchool;
                    draw();
                });
            });
        };
        draw();
    }

    function initMap(containerId, schools, singleMode) {
        var el = document.getElementById(containerId);
        if (!el || !schools.length) return;
        if (typeof window.L !== 'undefined' && navigator.onLine !== false) {
            try {
                var center = [schools[0].latitude, schools[0].longitude];
                var map = window.L.map(containerId).setView(center, singleMode ? 14 : 7);
                window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 18, attribution: '&copy; OpenStreetMap' }).addTo(map);
                var bounds = [];
                schools.forEach(function (s) {
                    var marker = window.L.marker([s.latitude, s.longitude]).addTo(map);
                    marker.bindPopup('<strong>' + PD.escapeHtml(s.name) + '</strong><br>' + PD.escapeHtml(s.city) + ' · ' + PD.formatRupiah(s.spp_monthly) + '/bln<br><a href="#/sekolah/' + PD.escapeHtml(s.slug) + '">Lihat Detail</a>');
                    if (singleMode) marker.openPopup();
                    bounds.push([s.latitude, s.longitude]);
                });
                if (!singleMode && bounds.length > 1) map.fitBounds(bounds, { padding: [32, 32] });
                return;
            } catch (err) {
                // fallback below
            }
        }
        renderFallbackMap(el, schools, singleMode);
    }

    PD.pages.schoolsIndex = function (params, query) {
        var state = PD.store.get();
        var q = String(query.q || '').trim().toLowerCase();
        var kota = query.kota || '';
        var jenjang = query.jenjang || '';
        var biaya = query.biaya || '';
        var tipe = query.tipe || '';
        var urut = query.urut || '';

        var cities = [];
        state.schools.forEach(function (s) { if (cities.indexOf(s.city) === -1) cities.push(s.city); });
        cities.sort();
        var types = [];
        state.schools.forEach(function (s) { if (types.indexOf(s.type) === -1) types.push(s.type); });

        var filtered = state.schools.filter(function (s) {
            if (q) {
                var hay = [s.name, s.city, s.province, s.type].concat(s.tags || [], s.programs || []).join(' ').toLowerCase();
                if (hay.indexOf(q) === -1) return false;
            }
            if (kota && s.city !== kota) return false;
            if (jenjang && (!s.jenjang || s.jenjang.indexOf(jenjang) === -1)) return false;
            if (tipe && s.type !== tipe) return false;
            if (biaya === 'low' && s.spp_monthly > 1200000) return false;
            if (biaya === 'mid' && (s.spp_monthly < 1200000 || s.spp_monthly > 1600000)) return false;
            if (biaya === 'high' && s.spp_monthly < 1600000) return false;
            return true;
        });

        var origin = userCoords || { lat: -6.2088, lng: 106.8456 }; // default Jakarta when GPS demo clicked
        var withDist = filtered.map(function (s) {
            return { school: s, dist: userCoords || urut === 'terdekat' ? PD.haversineKm(origin.lat, origin.lng, s.latitude, s.longitude) : null };
        });

        if (urut === 'rating') withDist.sort(function (a, b) { return b.school.rating - a.school.rating; });
        else if (urut === 'murah') withDist.sort(function (a, b) { return a.school.spp_monthly - b.school.spp_monthly; });
        else if (urut === 'populer') withDist.sort(function (a, b) { return b.school.reviews_count - a.school.reviews_count; });
        else if (urut === 'terdekat') withDist.sort(function (a, b) { return a.dist - b.dist; });

        var recent = state.recentSchoolIds.map(function (id) { return PD.store.getSchoolById(id); }).filter(Boolean);

        var html = '' +
            '<section class="bg-linear-to-br from-forest-800 to-forest-950 pb-8 pt-6 text-white sm:pb-10 sm:pt-8">' +
            '  <div class="container-app">' +
            '    <div class="flex flex-wrap items-center gap-3">' +
            '      <a href="#/" class="inline-flex items-center gap-1.5 text-sm font-semibold text-white/80 hover:text-white">' + PD.icon('home', 'h-4 w-4') + '<span>Beranda</span></a>' +
            '      <span class="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-gold-300">' + PD.icon('graduation-cap', 'h-3.5 w-3.5') + 'Direktori Pesantren</span>' +
            '    </div>' +
            '    <h1 class="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">Cari Pesantren</h1>' +
            '    <p class="mt-2 text-sm text-white/80">Temukan pesantren berdasarkan lokasi, program, jenjang, dan biaya.</p>' +
            '  </div>' +
            '</section>' +
            PD.layout.renderPesantrenSubnav('schools') +
            '<section class="bg-cream-50 py-7 sm:py-10">' +
            '  <div class="container-app">' +
            '    <form id="school-filter-form" class="card-shadow grid gap-2 rounded-2xl border border-forest-100 bg-white p-3 sm:grid-cols-2 lg:grid-cols-[minmax(0,2fr)_1fr_1fr_1fr_auto]">' +
            '      <label class="relative flex items-center sm:col-span-2 lg:col-span-1">' +
            '        ' + PD.icon('search', 'pointer-events-none absolute left-4 h-5 w-5 text-ink-soft/70') +
            '        <input type="text" name="q" value="' + PD.escapeHtml(query.q || '') + '" placeholder="Nama pesantren, kota, atau program..." class="min-h-12 w-full rounded-xl border-0 bg-forest-50/60 py-3 pl-12 pr-4 text-sm font-medium text-ink focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest-500/25">' +
            '      </label>' +
            '      <div class="hidden lg:contents">' +
            '        <select name="kota" aria-label="Filter kota" class="min-h-12 w-full rounded-xl border-0 bg-forest-50/60 px-3 text-sm font-medium text-ink">' +
            '          <option value="">Semua Kota</option>' + cities.map(function (c) { return '<option value="' + PD.escapeHtml(c) + '" ' + (kota === c ? 'selected' : '') + '>' + PD.escapeHtml(c) + '</option>'; }).join('') +
            '        </select>' +
            '        <select name="jenjang" aria-label="Filter jenjang" class="min-h-12 w-full rounded-xl border-0 bg-forest-50/60 px-3 text-sm font-medium text-ink">' +
            '          <option value="">Semua Jenjang</option>' + ['SD', 'SMP', 'SMA', 'Pesantren'].map(function (j) { return '<option value="' + j + '" ' + (jenjang === j ? 'selected' : '') + '>' + j + '</option>'; }).join('') +
            '        </select>' +
            '        <select name="biaya" aria-label="Filter biaya" class="min-h-12 w-full rounded-xl border-0 bg-forest-50/60 px-3 text-sm font-medium text-ink">' +
            '          <option value="">Semua Biaya</option>' +
            '          <option value="low" ' + (biaya === 'low' ? 'selected' : '') + '>&le; Rp1,2 jt/bln</option>' +
            '          <option value="mid" ' + (biaya === 'mid' ? 'selected' : '') + '>Rp1,2 - 1,6 jt/bln</option>' +
            '          <option value="high" ' + (biaya === 'high' ? 'selected' : '') + '>&ge; Rp1,6 jt/bln</option>' +
            '        </select>' +
            '      </div>' +
            '      <button type="submit" class="btn-primary min-h-12 sm:col-span-2 lg:col-span-1">' + PD.icon('search', 'h-4 w-4', { stroke: 2.5 }) + '<span>Cari</span></button>' +
            '    </form>' +
            '    <div class="mt-5 flex flex-wrap items-center justify-between gap-3">' +
            '      <div class="flex flex-wrap items-center gap-2">' +
            '        <p class="text-sm font-semibold text-ink-soft">' + withDist.length + ' ditemukan</p>' +
            '        <button type="button" id="btn-gps-locate" class="chip hover:bg-forest-100 cursor-pointer">' + PD.icon('map-pin', 'h-3.5 w-3.5') + '<span>' + (userCoords ? 'Lokasi Aktif (Jakarta)' : 'Gunakan Lokasi Saya') + '</span></button>' +
            '      </div>' +
            '      <div class="flex flex-wrap items-center gap-2">' +
            '        <button type="button" data-view-toggle="grid" class="btn-outline !min-h-10 !px-3 !py-1.5 text-xs ' + (viewMode === 'grid' ? '!bg-forest-900 !text-white !border-forest-900' : '!bg-white') + '">' + PD.icon('layout-grid', 'h-4 w-4') + '<span>Grid</span></button>' +
            '        <button type="button" data-view-toggle="map" class="btn-outline !min-h-10 !px-3 !py-1.5 text-xs ' + (viewMode === 'map' ? '!bg-forest-900 !text-white !border-forest-900' : '!bg-white') + '">' + PD.icon('map', 'h-4 w-4') + '<span>Peta</span></button>' +
            '        <select id="school-sort-select" aria-label="Urutkan" class="min-h-10 rounded-xl border border-forest-100 bg-white px-3 text-xs font-bold text-forest-900">' +
            '          <option value="">Relevan</option>' +
            '          <option value="rating" ' + (urut === 'rating' ? 'selected' : '') + '>Rating Tertinggi</option>' +
            '          <option value="murah" ' + (urut === 'murah' ? 'selected' : '') + '>Biaya Termurah</option>' +
            '          <option value="populer" ' + (urut === 'populer' ? 'selected' : '') + '>Terpopuler</option>' +
            '          <option value="terdekat" ' + (urut === 'terdekat' ? 'selected' : '') + '>Terdekat</option>' +
            '        </select>' +
            '        <button type="button" data-dialog-open="schools-filter-sheet" class="btn-outline !min-h-10 !px-3 !py-1.5 text-xs lg:hidden">' + PD.icon('filter', 'h-4 w-4') + '<span>Filter</span></button>' +
            '      </div>' +
            '    </div>' +
            (viewMode === 'map'
                ? '<div class="mt-5 card-shadow overflow-hidden rounded-2xl bg-white p-2"><div id="schools-map-canvas" class="h-[440px] w-full rounded-xl"></div></div>'
                : (withDist.length
                    ? '<div class="mt-5 auto-grid-cards">' + withDist.map(function (item) { return PD.renderSchoolCard(item.school, item.dist); }).join('') + '</div>'
                    : '<div class="mt-6 rounded-2xl border border-dashed border-forest-200 bg-white p-10 text-center"><p class="text-sm font-bold text-ink">Pesantren tidak ditemukan</p><p class="mt-1 text-xs text-ink-soft">Coba kata kunci lain atau hapus beberapa filter.</p><a href="#/sekolah" class="btn-primary mt-4">Reset Filter</a></div>')) +
            (recent.length ? '<div class="mt-12"><h2 class="flex items-center gap-2 text-base font-extrabold text-ink">' + PD.icon('clock', 'h-5 w-5 text-forest-700') + 'Terakhir Dilihat</h2><div class="mt-4 auto-grid-cards">' +
                recent.map(function (r) {
                    return '<a href="#/sekolah/' + PD.escapeHtml(r.slug) + '" class="card-shadow group flex items-center gap-3 rounded-2xl border border-forest-100 bg-white p-3 transition hover:border-forest-200"><img src="' + PD.escapeHtml(r.image) + '" alt="" class="h-14 w-14 rounded-xl object-cover"><div class="min-w-0"><p class="truncate text-sm font-extrabold text-ink group-hover:text-forest-700">' + PD.escapeHtml(r.name) + '</p><p class="text-xs text-ink-soft">' + PD.escapeHtml(r.city + ', ' + r.province) + '</p></div></a>';
                }).join('') + '</div></div>' : '') +
            '  </div>' +
            '</section>' +
            '<dialog id="schools-filter-sheet" data-light-dismiss class="mobile-sheet">' +
            '  <div class="p-6">' +
            '    <div class="mb-4 flex items-center justify-between"><h2 class="text-lg font-extrabold text-forest-950">Saring Pesantren</h2><button type="button" data-dialog-close class="flex size-10 items-center justify-center rounded-xl hover:bg-forest-50">' + PD.icon('x', 'h-5 w-5') + '</button></div>' +
            '    <form id="mobile-filter-form" class="space-y-4">' +
            '      <div><label class="text-sm font-bold text-ink">Kota</label><select name="kota" class="input-field mt-1"><option value="">Semua Kota</option>' + cities.map(function (c) { return '<option value="' + PD.escapeHtml(c) + '" ' + (kota === c ? 'selected' : '') + '>' + PD.escapeHtml(c) + '</option>'; }).join('') + '</select></div>' +
            '      <div><label class="text-sm font-bold text-ink">Jenjang</label><select name="jenjang" class="input-field mt-1"><option value="">Semua Jenjang</option>' + ['SD', 'SMP', 'SMA', 'Pesantren'].map(function (j) { return '<option value="' + j + '" ' + (jenjang === j ? 'selected' : '') + '>' + j + '</option>'; }).join('') + '</select></div>' +
            '      <div><label class="text-sm font-bold text-ink">Tipe Sekolah</label><select name="tipe" class="input-field mt-1"><option value="">Semua Tipe</option>' + types.map(function (t) { return '<option value="' + PD.escapeHtml(t) + '" ' + (tipe === t ? 'selected' : '') + '>' + PD.escapeHtml(t) + '</option>'; }).join('') + '</select></div>' +
            '      <button type="submit" class="btn-primary w-full">Terapkan Filter</button>' +
            '    </form>' +
            '  </div>' +
            '</dialog>';

        return {
            title: 'Cari Pesantren — Pesantrends',
            html: html,
            bind: function () {
                var goFilter = function (patch) {
                    var next = Object.assign({}, query, patch);
                    var sp = new URLSearchParams();
                    Object.keys(next).forEach(function (k) { if (next[k]) sp.set(k, next[k]); });
                    var qs = sp.toString();
                    window.location.hash = '#/sekolah' + (qs ? '?' + qs : '');
                };

                var form = document.getElementById('school-filter-form');
                if (form) {
                    form.addEventListener('submit', function (e) {
                        e.preventDefault();
                        var fd = new FormData(form);
                        goFilter({ q: fd.get('q') || '', kota: fd.get('kota') || '', jenjang: fd.get('jenjang') || '', biaya: fd.get('biaya') || '' });
                    });
                }

                var mForm = document.getElementById('mobile-filter-form');
                if (mForm) {
                    mForm.addEventListener('submit', function (e) {
                        e.preventDefault();
                        var fd = new FormData(mForm);
                        document.getElementById('schools-filter-sheet').close();
                        goFilter({ kota: fd.get('kota') || '', jenjang: fd.get('jenjang') || '', tipe: fd.get('tipe') || '' });
                    });
                }

                var sortSel = document.getElementById('school-sort-select');
                if (sortSel) {
                    sortSel.addEventListener('change', function () {
                        goFilter({ urut: sortSel.value });
                    });
                }

                document.querySelectorAll('[data-view-toggle]').forEach(function (btn) {
                    btn.addEventListener('click', function () {
                        viewMode = btn.dataset.viewToggle;
                        PD.router.render();
                    });
                });

                var gpsBtn = document.getElementById('btn-gps-locate');
                if (gpsBtn) {
                    gpsBtn.addEventListener('click', function () {
                        userCoords = { lat: -6.2088, lng: 106.8456 };
                        PD.notify('Lokasi demo diatur ke Jakarta Pusat. Diurutkan dari yang terdekat.', 'success');
                        goFilter({ urut: 'terdekat' });
                    });
                }

                document.querySelectorAll('[data-add-compare]').forEach(function (btn) {
                    btn.addEventListener('click', function () {
                        var id = Number(btn.dataset.addCompare);
                        if (PD.store.get().compareIds.indexOf(id) !== -1) {
                            window.location.hash = '#/bandingkan';
                        } else {
                            PD.store.addCompare(id);
                            PD.router.render();
                        }
                    });
                });

                if (viewMode === 'map') {
                    initMap('schools-map-canvas', withDist.map(function (x) { return x.school; }), false);
                }
            }
        };
    };

    PD.pages.schoolShow = function (params) {
        var school = PD.store.getSchoolBySlug(params.slug);
        if (!school) return { title: 'Tidak Ditemukan', html: '<div class="container-app py-16 text-center"><h1 class="text-xl font-extrabold">Pesantren tidak ditemukan</h1><a href="#/sekolah" class="btn-primary mt-4">Kembali</a></div>' };
        PD.store.trackRecentSchool(school.id);
        var state = PD.store.get();
        var isSaved = state.savedSchoolIds.indexOf(school.id) !== -1;
        var primaryLevel = (school.jenjang && school.jenjang.length) ? school.jenjang[0] : school.type;
        var monthlyTotal = (Number(school.spp_monthly) || 0) + (Number(school.asrama_monthly) || 0);
        var related = state.schools.filter(function (s) { return s.id !== school.id; }).slice(0, 3);
        var waNum = String(school.whatsapp_e164 || '').replace(/[^0-9]/g, '');

        var html = '' +
            '<section class="bg-linear-to-br from-forest-800 to-forest-950 pb-8 pt-6 text-white sm:pb-10 sm:pt-8">' +
            '  <div class="container-app">' +
            '    <div class="flex flex-wrap items-center gap-3">' +
            '      <a href="#/" class="inline-flex items-center gap-1.5 text-sm font-semibold text-white/80 hover:text-white">' + PD.icon('home', 'h-4 w-4') + '<span>Beranda</span></a>' +
            '      <span class="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-gold-300">' + PD.icon('graduation-cap', 'h-3.5 w-3.5') + PD.escapeHtml(primaryLevel) + '</span>' +
            '    </div>' +
            '    <h1 class="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">' + PD.escapeHtml(school.name) + '</h1>' +
            '    <p class="mt-2 text-sm text-white/80">' + PD.escapeHtml(school.city + ', ' + school.province) + '</p>' +
            '  </div>' +
            '</section>' +
            PD.layout.renderPesantrenSubnav('schools') +
            '<section class="bg-cream-50 py-8 sm:py-12">' +
            '  <div class="container-app">' +
            '    <div class="grid items-start gap-6 lg:grid-cols-[1.35fr_1fr]">' +
            '      <div class="space-y-6">' +
            '        <div class="card-shadow overflow-hidden rounded-3xl border border-forest-100 bg-white">' +
            '          <div class="relative aspect-video overflow-hidden bg-forest-800"><img src="' + PD.escapeHtml(school.image) + '" alt="' + PD.escapeHtml(school.name) + '" class="h-full w-full object-cover"></div>' +
            '          <div class="p-5 sm:p-7">' +
            '            <div class="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">' +
            '              <span class="inline-flex items-center gap-1 font-bold text-gold-700">' + PD.icon('star', 'h-4 w-4 text-gold-500', { fill: '#c9a227', stroke: 0 }) + Number(school.rating).toFixed(1) + ' (' + school.reviews_count + ' ulasan)</span>' +
            '              <span class="inline-flex items-center gap-1.5 text-ink-soft">' + PD.icon('users', 'h-4 w-4') + PD.formatNumber(school.students_count) + ' siswa</span>' +
            '              <span class="inline-flex items-center gap-1.5 text-ink-soft">' + PD.icon('badge-check', 'h-4 w-4 text-forest-700') + 'Akreditasi ' + PD.escapeHtml(school.accreditation) + '</span>' +
            '            </div>' +
            '            <h2 class="mt-5 text-base font-extrabold text-forest-950">Program Pesantren</h2>' +
            '            <div class="mt-3 flex flex-wrap gap-2">' + (school.programs || []).map(function (p) { return '<span class="rounded-full bg-forest-50 px-3 py-1.5 text-xs font-semibold text-forest-800">' + PD.escapeHtml(p) + '</span>'; }).join('') + '</div>' +
            '            <div class="mt-6 flex flex-wrap gap-2.5">' +
            '              <button type="button" id="detail-compare-btn" class="btn-outline">' + PD.icon('scale', 'h-4 w-4') + '<span>Bandingkan</span></button>' +
            '              <button type="button" id="detail-save-btn" class="btn-outline">' + PD.icon('heart', 'h-4 w-4', isSaved ? { fill: '#12462a' } : {}) + '<span>' + (isSaved ? 'Tersimpan' : 'Simpan') + '</span></button>' +
            (waNum ? '<a href="https://wa.me/' + waNum + '" target="_blank" rel="noopener" class="btn-whatsapp !rounded-xl">' + PD.icon('brand-whatsapp', 'h-4 w-4', { fill: 'currentColor', stroke: 0 }) + '<span>WhatsApp</span></a>' : '') +
            '              <a href="#/orang-tua/daftar?school=' + school.id + '" class="btn-gold">' + PD.icon('send', 'h-4 w-4') + '<span>Daftar Sekarang</span></a>' +
            '            </div>' +
            '            <div class="mt-6 border-t border-forest-100 pt-6"><h2 class="text-base font-extrabold text-forest-950">Tentang Pesantren</h2><div class="article-body mt-3">' + String(school.description).split('\n\n').map(function (p) { return '<p>' + PD.escapeHtml(p) + '</p>'; }).join('') + '</div></div>' +
            '          </div>' +
            '        </div>' +
            '        <div class="card-shadow rounded-3xl border border-forest-100 bg-white p-5 sm:p-7"><h2 class="text-lg font-extrabold text-forest-950">Fasilitas</h2><div class="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">' +
            (school.facilities || []).map(function (f) { return '<div class="flex items-center gap-2 rounded-xl bg-forest-50 px-3.5 py-2.5">' + PD.icon('check-circle', 'h-4 w-4 shrink-0 text-forest-700') + '<span class="text-sm font-semibold text-forest-900">' + PD.escapeHtml(f) + '</span></div>'; }).join('') +
            '        </div></div>' +
            ((school.achievements && school.achievements.length) ? '<div class="card-shadow rounded-3xl border border-forest-100 bg-white p-5 sm:p-7"><h2 class="text-lg font-extrabold text-forest-950">Prestasi &amp; Penghargaan</h2><ul class="mt-4 space-y-3">' +
                school.achievements.map(function (a) { return '<li class="flex items-center gap-3 rounded-2xl border border-gold-200 bg-gold-50 px-4 py-3.5">' + PD.icon('trophy', 'h-5 w-5 shrink-0 text-gold-700') + '<p class="flex-1 text-sm font-bold text-ink">' + PD.escapeHtml(a.title) + '</p><span class="rounded-full bg-white px-2.5 py-1 text-xs font-bold text-gold-700">' + a.year + '</span></li>'; }).join('') +
                '</ul></div>' : '') +
            '      </div>' +
            '      <aside class="space-y-6 lg:sticky lg:top-24">' +
            '        <div class="card-shadow rounded-3xl border border-forest-100 bg-white p-6">' +
            '          <h2 class="text-lg font-extrabold text-forest-950">Rincian Biaya Pendidikan</h2>' +
            '          <dl class="mt-4 divide-y divide-forest-100 text-sm">' +
            [
                ['Uang Pangkal', PD.formatRupiah(school.uang_pangkal)],
                ['SPP Bulanan', PD.formatRupiah(school.spp_monthly)],
                ['Biaya Asrama', school.asrama_monthly ? PD.formatRupiah(school.asrama_monthly) : '—'],
                ['Seragam & Perlengkapan', PD.formatRupiah(school.seragam_fee)],
                ['Ekstrakurikuler', PD.formatRupiah(school.ekskul_fee)],
                ['Wisata Edukasi Tahunan', PD.formatRupiah(school.study_tour_fee)]
            ].map(function (r) { return '<div class="flex items-center justify-between py-3"><dt class="text-ink-soft">' + r[0] + '</dt><dd class="font-bold text-ink">' + r[1] + '</dd></div>'; }).join('') +
            '          </dl>' +
            '          <div class="mt-4 flex items-center justify-between rounded-2xl bg-forest-50 px-4 py-3.5"><span class="text-xs font-bold text-forest-900">Estimasi total/bulan</span><span class="text-lg font-extrabold text-forest-950">' + PD.formatRupiah(monthlyTotal) + '</span></div>' +
            '          <a href="#/kalkulator?school=' + PD.escapeHtml(school.slug) + '" class="btn-primary mt-4 w-full">' + PD.icon('calculator', 'h-4 w-4') + '<span>Hitung Total Biaya</span></a>' +
            '        </div>' +
            (school.alumni_stats ? '<div class="card-shadow rounded-3xl bg-linear-to-br from-forest-800 to-forest-950 p-6 text-white"><h2 class="text-base font-extrabold">Statistik Alumni</h2><div class="mt-4 space-y-3">' +
                Object.keys(school.alumni_stats).map(function (k) { return '<div class="rounded-2xl bg-white/10 px-4 py-3"><p class="text-lg font-extrabold text-gold-300">' + PD.escapeHtml(school.alumni_stats[k]) + '</p><p class="text-xs text-white/80">' + PD.escapeHtml(k) + '</p></div>'; }).join('') +
                '</div></div>' : '') +
            '      </aside>' +
            '    </div>' +
            '  </div>' +
            '</section>' +
            '<section class="bg-forest-50 py-10"><div class="container-app"><h2 class="mb-4 flex items-center gap-2 text-lg font-extrabold text-forest-950">' + PD.icon('map-pin', 'h-5 w-5 text-forest-700') + 'Lokasi Pesantren</h2><div id="school-detail-map" class="card-shadow h-80 w-full overflow-hidden rounded-2xl"></div><p class="mt-3 text-sm text-ink-soft">' + PD.escapeHtml(school.address) + '</p></div></section>' +
            '<section class="bg-white py-12"><div class="container-app"><div class="flex items-end justify-between gap-4"><h2 class="text-xl font-extrabold text-forest-950">Pesantren Serupa</h2><a href="#/sekolah" class="inline-flex items-center gap-1.5 text-sm font-bold text-forest-900 hover:underline"><span>Lihat Semua</span>' + PD.icon('arrow-right', 'h-4 w-4') + '</a></div><div class="mt-6 auto-grid-cards">' + related.map(function (r) { return PD.renderSchoolCard(r, null); }).join('') + '</div></div></section>';

        return {
            title: school.name + ' — Pesantrends',
            html: html,
            bind: function () {
                initMap('school-detail-map', [school], true);
                document.getElementById('detail-compare-btn').addEventListener('click', function () {
                    PD.store.addCompare(school.id);
                    window.location.hash = '#/bandingkan';
                });
                document.getElementById('detail-save-btn').addEventListener('click', function () {
                    PD.store.toggleSavedSchool(school.id);
                    PD.router.render();
                });
                document.querySelectorAll('[data-add-compare]').forEach(function (btn) {
                    btn.addEventListener('click', function () {
                        PD.store.addCompare(Number(btn.dataset.addCompare));
                        PD.router.render();
                    });
                });
            }
        };
    };
})();
