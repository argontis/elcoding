/* Pesantrends Demo — 5-Step Onboarding Wizard, Application Detail & Printable A4 Receipt */
(function () {
    'use strict';

    window.PesantrendsDemo = window.PesantrendsDemo || {};
    var PD = window.PesantrendsDemo;
    PD.pages = PD.pages || {};

    var wizardState = null;

    function defaultWizardData(schoolId) {
        var user = PD.store.get().currentUser || PD.PERSONAS.parent;
        var draft = PD.store.get().applicationDraft;
        if (draft && !schoolId) return Object.assign({}, draft);
        return {
            step: 1,
            school_id: schoolId ? Number(schoolId) : 1,
            student_name: 'Ahmad Fathoni',
            student_nik: '3273012804100005',
            student_gender: 'Laki-laki',
            student_birth_place: 'Bandung',
            student_birth_date: '2012-05-15',
            student_address: 'Jl. Soekarno Hatta No. 45, RT 03/RW 08, Kel. Batununggal, Kec. Bandung Kidul, Kota Bandung, Jawa Barat 40266',
            previous_school: 'SDIT Al-Azhar Bandung',
            target_jenjang: 'SMP',
            parent_name: user.name,
            parent_email: user.email,
            parent_phone: user.phone || '081234567890',
            parent_whatsapp: user.whatsapp || user.phone || '081234567890',
            notes: 'Mohon informasi terkait program akselerasi Tahfidz Al-Quran 30 Juz dan jadwal tes masuk.',
            documents: ['Kartu_Keluarga_Fathoni.pdf', 'Akta_Kelahiran_Fathoni.pdf', 'Rapor_Semester_6.pdf', 'Pas_Foto_3x4.jpg']
        };
    }

    PD.pages.applyWizard = function (params, query) {
        var state = PD.store.get();
        if (!wizardState || (query.school && Number(wizardState.school_id) !== Number(query.school))) {
            wizardState = defaultWizardData(query.school);
        }
        var d = wizardState;
        var step = d.step || 1;
        var school = PD.store.getSchoolById(d.school_id) || state.schools[0];
        var steps = ['Sekolah', 'Siswa', 'Orang Tua', 'Dokumen', 'Review'];

        var regFee = Number(school.registration_fee || 250000);
        var spp = Number(school.spp_monthly || 1500000);
        var asrama = Number(school.asrama_monthly || 0);
        var total = regFee + spp + asrama;

        var stepBody = '';
        if (step === 1) {
            stepBody = '' +
                '<h2 class="mb-4 text-lg font-extrabold text-ink">Pilih Sekolah</h2>' +
                '<select id="wiz-school" class="input-field">' +
                state.schools.map(function (s) {
                    return '<option value="' + s.id + '" ' + (Number(d.school_id) === Number(s.id) ? 'selected' : '') + '>' + PD.escapeHtml(s.name + ' (' + s.city + ')') + '</option>';
                }).join('') +
                '</select>' +
                '<div class="mt-4 rounded-xl bg-forest-50 p-4 text-sm">' +
                '  <strong class="text-forest-900">' + PD.escapeHtml(school.name) + '</strong>' +
                '  <p class="mt-1 flex items-center gap-1 text-ink-soft">' + PD.icon('map-pin', 'h-4 w-4') + PD.escapeHtml(school.city + ', ' + school.province) + '</p>' +
                '  <p class="mt-1 flex items-center gap-1 text-ink-soft">' + PD.icon('credit-card', 'h-4 w-4') + 'SPP: ' + PD.formatRupiah(school.spp_monthly, true) + '/bulan</p>' +
                '</div>';
        } else if (step === 2) {
            stepBody = '' +
                '<h2 class="mb-4 text-lg font-extrabold text-ink">Biodata Siswa</h2>' +
                '<div class="space-y-4">' +
                '  <div><label class="text-sm font-semibold text-ink">Nama Lengkap *</label><input id="wiz-student-name" value="' + PD.escapeHtml(d.student_name) + '" class="input-field mt-1"></div>' +
                '  <div><label class="text-sm font-semibold text-ink">NIK (16 digit)</label><input id="wiz-student-nik" maxlength="16" value="' + PD.escapeHtml(d.student_nik) + '" class="input-field mt-1"></div>' +
                '  <div class="grid grid-cols-2 gap-4">' +
                '    <div><label class="text-sm font-semibold text-ink">Jenis Kelamin</label><select id="wiz-student-gender" class="input-field mt-1"><option value="Laki-laki" ' + (d.student_gender === 'Laki-laki' ? 'selected' : '') + '>Laki-laki</option><option value="Perempuan" ' + (d.student_gender === 'Perempuan' ? 'selected' : '') + '>Perempuan</option></select></div>' +
                '    <div><label class="text-sm font-semibold text-ink">Tanggal Lahir</label><input id="wiz-student-bdate" type="date" value="' + PD.escapeHtml(d.student_birth_date) + '" class="input-field mt-1"></div>' +
                '  </div>' +
                '  <div class="grid grid-cols-2 gap-4">' +
                '    <div><label class="text-sm font-semibold text-ink">Tempat Lahir</label><input id="wiz-student-bplace" value="' + PD.escapeHtml(d.student_birth_place) + '" class="input-field mt-1"></div>' +
                '    <div><label class="text-sm font-semibold text-ink">Jenjang Target *</label><select id="wiz-jenjang" class="input-field mt-1">' + ['SD', 'SMP', 'SMA', 'Pesantren'].map(function (j) { return '<option value="' + j + '" ' + (d.target_jenjang === j ? 'selected' : '') + '>' + j + '</option>'; }).join('') + '</select></div>' +
                '  </div>' +
                '  <div><label class="text-sm font-semibold text-ink">Asal Sekolah</label><input id="wiz-prev-school" value="' + PD.escapeHtml(d.previous_school) + '" class="input-field mt-1"></div>' +
                '  <div><label class="text-sm font-semibold text-ink">Alamat Lengkap</label><textarea id="wiz-student-addr" rows="2" class="input-field mt-1">' + PD.escapeHtml(d.student_address) + '</textarea></div>' +
                '</div>';
        } else if (step === 3) {
            stepBody = '' +
                '<h2 class="mb-4 text-lg font-extrabold text-ink">Biodata Orang Tua / Wali</h2>' +
                '<div class="space-y-4">' +
                '  <div><label class="text-sm font-semibold text-ink">Nama Lengkap Wali *</label><input id="wiz-parent-name" value="' + PD.escapeHtml(d.parent_name) + '" class="input-field mt-1"></div>' +
                '  <div><label class="text-sm font-semibold text-ink">Email Wali *</label><input id="wiz-parent-email" type="email" value="' + PD.escapeHtml(d.parent_email) + '" class="input-field mt-1"></div>' +
                '  <div class="grid grid-cols-2 gap-4">' +
                '    <div><label class="text-sm font-semibold text-ink">No. Telepon *</label><input id="wiz-parent-phone" value="' + PD.escapeHtml(d.parent_phone) + '" class="input-field mt-1"></div>' +
                '    <div><label class="text-sm font-semibold text-ink">No. WhatsApp</label><input id="wiz-parent-wa" value="' + PD.escapeHtml(d.parent_whatsapp) + '" class="input-field mt-1"></div>' +
                '  </div>' +
                '</div>';
        } else if (step === 4) {
            stepBody = '' +
                '<h2 class="mb-2 text-lg font-extrabold text-ink">Unggah Berkas &amp; Catatan</h2>' +
                '<p class="mb-4 text-xs text-ink-soft">Mode Demo: Anda dapat memilih file lokal untuk melihat pratinjau nama berkas (tidak diunggah ke server).</p>' +
                '<div class="space-y-4">' +
                '  <label class="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-forest-200 bg-forest-50/40 p-6 text-center transition hover:bg-forest-50">' +
                '    ' + PD.icon('upload', 'h-7 w-7 text-forest-700') +
                '    <span class="mt-2 text-sm font-bold text-forest-900">Pilih berkas (KK / Akta / Rapor / Foto)</span>' +
                '    <span class="mt-1 text-xs text-ink-soft">PDF, JPG, PNG (maks. 5MB)</span>' +
                '    <input id="wiz-file-input" type="file" multiple class="hidden">' +
                '  </label>' +
                '  <ul class="space-y-2">' + d.documents.map(function (doc, i) {
                    return '<li class="flex items-center justify-between rounded-xl border border-forest-100 bg-white px-3.5 py-2.5 text-sm"><span class="flex items-center gap-2 truncate font-semibold text-ink">' + PD.icon('file-text', 'h-4 w-4 text-forest-700 shrink-0') + PD.escapeHtml(doc) + '</span><button type="button" data-rm-doc="' + i + '" class="text-xs font-bold text-red-600 hover:underline">Hapus</button></li>';
                }).join('') + '</ul>' +
                '  <div><label class="text-sm font-semibold text-ink">Catatan Tambahan</label><textarea id="wiz-notes" rows="3" class="input-field mt-1">' + PD.escapeHtml(d.notes) + '</textarea></div>' +
                '</div>';
        } else {
            stepBody = '' +
                '<h2 class="mb-4 text-lg font-extrabold text-ink">Review &amp; Rincian Biaya</h2>' +
                '<div class="space-y-4 text-sm">' +
                '  <div class="rounded-xl bg-forest-50 p-4"><p class="text-xs font-bold uppercase text-forest-700">Sekolah Tujuan</p><p class="mt-1 font-extrabold text-ink">' + PD.escapeHtml(school.name) + ' (' + PD.escapeHtml(d.target_jenjang) + ')</p></div>' +
                '  <div class="grid gap-3 sm:grid-cols-2">' +
                '    <div class="rounded-xl border border-forest-100 p-4"><p class="text-xs font-bold text-ink-soft">Calon Santri</p><p class="mt-1 font-extrabold text-ink">' + PD.escapeHtml(d.student_name) + '</p><p class="text-xs text-ink-soft">NIK: ' + PD.escapeHtml(d.student_nik || '-') + '</p></div>' +
                '    <div class="rounded-xl border border-forest-100 p-4"><p class="text-xs font-bold text-ink-soft">Orang Tua / Wali</p><p class="mt-1 font-extrabold text-ink">' + PD.escapeHtml(d.parent_name) + '</p><p class="text-xs text-ink-soft">' + PD.escapeHtml(d.parent_phone) + '</p></div>' +
                '  </div>' +
                '  <div class="rounded-xl border border-forest-200 bg-white p-4">' +
                '    <p class="font-extrabold text-forest-950">Rincian Pembayaran Awal</p>' +
                '    <dl class="mt-3 space-y-2">' +
                '      <div class="flex justify-between"><dt class="text-ink-soft">Biaya Pendaftaran</dt><dd class="font-bold">' + PD.formatRupiah(regFee, true) + '</dd></div>' +
                '      <div class="flex justify-between"><dt class="text-ink-soft">SPP Bulan Pertama</dt><dd class="font-bold">' + PD.formatRupiah(spp, true) + '</dd></div>' +
                (asrama > 0 ? '<div class="flex justify-between"><dt class="text-ink-soft">Asrama Bulan Pertama</dt><dd class="font-bold">' + PD.formatRupiah(asrama, true) + '</dd></div>' : '') +
                '      <div class="flex justify-between border-t border-forest-100 pt-2 text-base"><dt class="font-extrabold text-forest-950">Total Tagihan</dt><dd class="font-extrabold text-forest-950">' + PD.formatRupiah(total, true) + '</dd></div>' +
                '    </dl>' +
                '  </div>' +
                '</div>';
        }

        return {
            title: 'Pendaftaran Santri Baru — Pesantrends',
            html: '' +
                '<div class="container-app mx-auto max-w-2xl py-8">' +
                '  <div class="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-gold-200 bg-gold-50 p-3">' +
                '    <span class="text-xs font-semibold text-gold-800">⚡ Mode Pengujian: Form dapat diisi otomatis dengan data contoh.</span>' +
                '    <button type="button" id="wiz-quickfill" class="rounded-lg border border-forest-200 bg-white px-3 py-1.5 text-xs font-bold text-forest-900 hover:bg-forest-50">Isi Ulang Data Contoh</button>' +
                '  </div>' +
                '  <div class="mb-4 h-1.5 w-full overflow-hidden rounded-full bg-forest-100"><div class="h-full rounded-full bg-forest-700 transition-all" style="width:' + (step * 20) + '%"></div></div>' +
                '  <div class="mb-8 flex items-center justify-between">' +
                steps.map(function (lbl, i) {
                    var n = i + 1;
                    var cls = step > n ? 'bg-forest-500 text-white' : (step === n ? 'bg-forest-900 text-white' : 'bg-forest-100 text-ink-soft');
                    return (i > 0 ? '<div class="h-0.5 flex-1 ' + (step > i ? 'bg-forest-500' : 'bg-forest-100') + '"></div>' : '') +
                        '<div class="flex flex-col items-center gap-1"><div class="flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold ' + cls + '">' + n + '</div><span class="hidden text-xs font-bold text-ink-soft sm:block">' + lbl + '</span></div>';
                }).join('') +
                '  </div>' +
                '  <div class="card-shadow rounded-2xl border border-forest-100 bg-white p-6">' +
                stepBody +
                '    <div class="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-forest-100 pt-5">' +
                '      <div class="flex gap-2">' +
                (step > 1 ? '<button type="button" id="wiz-prev" class="btn-outline">&larr; Sebelumnya</button>' : '') +
                '        <button type="button" id="wiz-draft" class="btn-outline !text-xs">Simpan Draft</button>' +
                '      </div>' +
                (step < 5 ? '<button type="button" id="wiz-next" class="btn-primary">Lanjutkan &rarr;</button>' : '<button type="button" id="wiz-submit" class="btn-gold">Ajukan &amp; Lanjut Bayar &rarr;</button>') +
                '    </div>' +
                '  </div>' +
                '</div>',
            bind: function () {
                var capture = function () {
                    var getVal = function (id) { var el = document.getElementById(id); return el ? el.value : undefined; };
                    if (getVal('wiz-school') !== undefined) d.school_id = Number(getVal('wiz-school'));
                    if (getVal('wiz-student-name') !== undefined) d.student_name = getVal('wiz-student-name');
                    if (getVal('wiz-student-nik') !== undefined) d.student_nik = getVal('wiz-student-nik');
                    if (getVal('wiz-student-gender') !== undefined) d.student_gender = getVal('wiz-student-gender');
                    if (getVal('wiz-student-bdate') !== undefined) d.student_birth_date = getVal('wiz-student-bdate');
                    if (getVal('wiz-student-bplace') !== undefined) d.student_birth_place = getVal('wiz-student-bplace');
                    if (getVal('wiz-jenjang') !== undefined) d.target_jenjang = getVal('wiz-jenjang');
                    if (getVal('wiz-prev-school') !== undefined) d.previous_school = getVal('wiz-prev-school');
                    if (getVal('wiz-student-addr') !== undefined) d.student_address = getVal('wiz-student-addr');
                    if (getVal('wiz-parent-name') !== undefined) d.parent_name = getVal('wiz-parent-name');
                    if (getVal('wiz-parent-email') !== undefined) d.parent_email = getVal('wiz-parent-email');
                    if (getVal('wiz-parent-phone') !== undefined) d.parent_phone = getVal('wiz-parent-phone');
                    if (getVal('wiz-parent-wa') !== undefined) d.parent_whatsapp = getVal('wiz-parent-wa');
                    if (getVal('wiz-notes') !== undefined) d.notes = getVal('wiz-notes');
                };

                var schoolSel = document.getElementById('wiz-school');
                if (schoolSel) schoolSel.addEventListener('change', function () { d.school_id = Number(schoolSel.value); PD.router.render(); });

                document.getElementById('wiz-quickfill').addEventListener('click', function () {
                    var curStep = d.step;
                    wizardState = defaultWizardData(null);
                    wizardState.step = curStep;
                    PD.notify('Data contoh Ahmad Fathoni berhasil diisi.', 'success');
                    PD.router.render();
                });

                var fileInput = document.getElementById('wiz-file-input');
                if (fileInput) {
                    fileInput.addEventListener('change', function () {
                        Array.from(fileInput.files || []).forEach(function (f) { d.documents.push(f.name); });
                        PD.router.render();
                    });
                }
                document.querySelectorAll('[data-rm-doc]').forEach(function (btn) {
                    btn.addEventListener('click', function () {
                        capture();
                        d.documents.splice(Number(btn.dataset.rmDoc), 1);
                        PD.router.render();
                    });
                });

                var prev = document.getElementById('wiz-prev');
                if (prev) prev.addEventListener('click', function () { capture(); d.step = Math.max(1, d.step - 1); PD.router.render(); });

                var next = document.getElementById('wiz-next');
                if (next) next.addEventListener('click', function () { capture(); d.step = Math.min(5, d.step + 1); PD.router.render(); });

                document.getElementById('wiz-draft').addEventListener('click', function () {
                    capture();
                    PD.store.saveApplicationDraft(d);
                });

                var submit = document.getElementById('wiz-submit');
                if (submit) submit.addEventListener('click', function () {
                    capture();
                    var app = PD.store.submitApplication(d);
                    wizardState = null;
                    PD.notify('Pendaftaran ' + app.id + ' berhasil diajukan!', 'success');
                    window.location.hash = '#/orang-tua/pendaftaran/' + app.id;
                });
            }
        };
    };

    PD.pages.applicationShow = function (params) {
        var app = PD.store.getApplicationById(params.id);
        if (!app) return { title: 'Tidak Ditemukan', html: '<div class="container-app py-16 text-center"><p>Data pendaftaran tidak ditemukan.</p><a href="#/dashboard" class="btn-primary mt-4">Ke Dashboard</a></div>' };
        var school = PD.store.getSchoolById(app.school_id);
        var meta = PD.STATUS_META[app.status] || PD.STATUS_META.submitted;
        var isPaid = app.payment && app.payment.status === 'paid';

        return {
            title: 'Detail Pendaftaran ' + app.id,
            html: '' +
                '<section class="bg-cream-50 py-8 sm:py-12"><div class="container-app mx-auto max-w-3xl space-y-6">' +
                '  <a href="#/dashboard" class="inline-flex items-center gap-1.5 text-sm font-bold text-forest-900 hover:underline">&larr; Kembali ke Dashboard</a>' +
                '  <div class="card-shadow rounded-3xl border border-forest-100 bg-white p-6 sm:p-8">' +
                '    <div class="flex flex-wrap items-start justify-between gap-3">' +
                '      <div><p class="font-mono text-xs text-ink-soft">' + PD.escapeHtml(app.id) + '</p><h1 class="mt-1 text-2xl font-extrabold text-forest-950">' + PD.escapeHtml(app.student_name) + '</h1><p class="text-sm text-ink-soft">' + PD.escapeHtml(school ? school.name : '-') + ' &middot; Jenjang ' + PD.escapeHtml(app.target_jenjang) + '</p></div>' +
                '      <span class="chip-status-' + meta.color + '">' + meta.label + '</span>' +
                '    </div>' +
                '    <dl class="mt-6 grid gap-3 border-t border-forest-100 pt-5 text-sm sm:grid-cols-2">' +
                '      <div><dt class="text-xs text-ink-soft">NIK</dt><dd class="font-bold">' + PD.escapeHtml(app.student_nik || '-') + '</dd></div>' +
                '      <div><dt class="text-xs text-ink-soft">Wali Santri</dt><dd class="font-bold">' + PD.escapeHtml(app.parent_name) + ' (' + PD.escapeHtml(app.parent_phone) + ')</dd></div>' +
                '      <div><dt class="text-xs text-ink-soft">Asal Sekolah</dt><dd class="font-bold">' + PD.escapeHtml(app.previous_school || '-') + '</dd></div>' +
                '      <div><dt class="text-xs text-ink-soft">Berkas Terlampir</dt><dd class="font-bold">' + (app.documents || []).length + ' dokumen</dd></div>' +
                '    </dl>' +
                (app.admin_note ? '<div class="mt-5 rounded-xl bg-forest-50 p-4 text-sm"><strong>Catatan Admin:</strong> ' + PD.escapeHtml(app.admin_note) + '</div>' : '') +
                '    <div class="mt-6 rounded-2xl border border-forest-200 bg-forest-50/50 p-5">' +
                '      <h2 class="text-base font-extrabold text-forest-950">Tagihan &amp; Pembayaran</h2>' +
                '      <dl class="mt-3 space-y-2 text-sm">' +
                Object.keys(app.payment.breakdown).map(function (k) {
                    return '<div class="flex justify-between"><dt class="text-ink-soft">' + PD.escapeHtml(k.replace(/_/g, ' ')) + '</dt><dd class="font-bold">' + PD.formatRupiah(app.payment.breakdown[k], true) + '</dd></div>';
                }).join('') +
                '        <div class="flex justify-between border-t border-forest-200 pt-2 text-base"><dt class="font-extrabold text-forest-950">Total</dt><dd class="font-extrabold text-forest-950">' + PD.formatRupiah(app.payment.amount, true) + '</dd></div>' +
                '      </dl>' +
                '      <div class="mt-5 flex flex-wrap gap-3">' +
                (isPaid
                    ? '<a href="#/bukti/' + PD.escapeHtml(app.id) + '" class="btn-primary">' + PD.icon('printer', 'h-4 w-4') + '<span>Cetak Bukti Pembayaran (A4)</span></a>'
                    : '<button type="button" id="sim-app-pay" class="btn-gold">⚡ Simulasi Pembayaran Lunas (Instan)</button>') +
                '        <a href="#/admin/applications" class="btn-outline !bg-white">Verifikasi di Panel Admin &rarr;</a>' +
                '      </div>' +
                '    </div>' +
                '  </div>' +
                '</div></section>',
            bind: function () {
                var payBtn = document.getElementById('sim-app-pay');
                if (payBtn) {
                    payBtn.addEventListener('click', function () {
                        PD.store.payApplication(app.id, 'xendit');
                        PD.router.render();
                    });
                }
            }
        };
    };

    PD.pages.paymentProof = function (params) {
        var app = PD.store.getApplicationById(params.id);
        if (!app) return { title: 'Bukti Tidak Ditemukan', html: '<div class="container-app py-16 text-center"><p>Data bukti pembayaran tidak ditemukan.</p></div>' };
        var school = PD.store.getSchoolById(app.school_id) || { name: 'Pesantrends', address: 'Indonesia' };
        var pay = app.payment;
        var isPaid = pay && pay.status === 'paid';

        return {
            title: 'Bukti Pembayaran — ' + school.name,
            html: '' +
                '<div class="bg-cream-50 px-4 py-8 sm:py-12">' +
                '  <div class="no-print mx-auto mb-4 flex max-w-[780px] items-center justify-between gap-3">' +
                '    <a href="#/orang-tua/pendaftaran/' + PD.escapeHtml(app.id) + '" class="btn-outline !bg-white">&larr; Kembali</a>' +
                '    <button type="button" onclick="window.print()" class="btn-primary">' + PD.icon('printer', 'h-4 w-4') + '<span>Cetak / Simpan PDF</span></button>' +
                '  </div>' +
                '  <div class="proof-sheet">' +
                '    <div class="proof-header"><h1>' + PD.escapeHtml(school.name) + '</h1><p>' + PD.escapeHtml(school.address) + '</p></div>' +
                '    <div class="proof-section-title">Bukti Pembayaran Pendaftaran</div>' +
                '    <div class="proof-info-grid">' +
                '      <span style="color:#666;">Kode Pendaftaran</span><strong>' + PD.escapeHtml(app.id) + '</strong>' +
                '      <span style="color:#666;">Nama Siswa</span><strong>' + PD.escapeHtml(app.student_name) + '</strong>' +
                '      <span style="color:#666;">Nama Orang Tua</span><strong>' + PD.escapeHtml(app.parent_name) + '</strong>' +
                '      <span style="color:#666;">Jenjang</span><strong>' + PD.escapeHtml(app.target_jenjang || '-') + '</strong>' +
                '      <span style="color:#666;">Tanggal Daftar</span><strong>' + PD.formatDateId(app.created_at) + '</strong>' +
                '      <span style="color:#666;">Invoice ID</span><strong>' + PD.escapeHtml(pay.external_id || '-') + '</strong>' +
                '      <span style="color:#666;">Metode Pembayaran</span><strong>' + PD.escapeHtml(pay.payment_method || 'Xendit') + '</strong>' +
                '    </div>' +
                '    <div class="proof-section-title" style="margin-top:1.5rem;">Rincian Biaya</div>' +
                '    <table class="proof-table"><thead><tr><th>Komponen</th><th style="text-align:right;">Jumlah (IDR)</th></tr></thead><tbody>' +
                Object.keys(pay.breakdown || {}).map(function (k) {
                    var label = k.replace(/_/g, ' ').replace(/\b\w/g, function (c) { return c.toUpperCase(); });
                    return '<tr><td>' + PD.escapeHtml(label) + '</td><td style="text-align:right;font-family:monospace;">' + PD.formatRupiah(pay.breakdown[k], true) + '</td></tr>';
                }).join('') +
                '      <tr class="total"><td>Total</td><td style="text-align:right;font-family:monospace;">' + PD.formatRupiah(pay.amount, true) + '</td></tr>' +
                '    </tbody></table>' +
                (isPaid ? '<div class="proof-stamp"><div class="status">TERBAYAR</div><div style="font-size:0.78rem;margin-top:4px;">pada ' + PD.formatDateId(pay.paid_at || new Date().toISOString()) + ' WIB</div></div>' : '') +
                '    <p style="text-align:center;margin-top:2rem;font-size:0.72rem;color:#777;">Dokumen ini dibuat secara otomatis oleh sistem Pesantrends (Mode Demo Interaktif). Harap disimpan sebagai bukti pembayaran.</p>' +
                '  </div>' +
                '</div>'
        };
    };
})();
