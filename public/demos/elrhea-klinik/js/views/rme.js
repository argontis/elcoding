(function () {
  var NS = (window.SIMKlinik = window.SIMKlinik || {});
  NS.views = NS.views || {};

  // Local draft editor state per pendaftaran
  var editor = {
    idPendaftaran: null,
    step: 1,
    rmeId: null,
    usePaket: false,
    soap: { subjektif: '', objektif: '', assesment: '', plan: '', kondisi_masuk: '', kondisi_keluar: '', instruksi_tindak_lanjut: '' },
    diagUtama: null,
    diagSekunder: null
  };

  NS.views.rmeList = function (container) {
    var list = NS.store.getData().rme;
    var rows = list.map(function (r) {
      return (
        '<tr>' +
          '<td class="font-mono text-sm">#' + r.id + '</td>' +
          '<td class="font-medium">' + NS.escapeHtml(r.nama_pasien) + '</td>' +
          '<td>' + NS.escapeHtml(r.nama_dokter) + '</td>' +
          '<td>' + (r.kode_diagnosa_utama ? '<span class="font-mono text-xs badge badge-info">' + NS.escapeHtml(r.kode_diagnosa_utama) + '</span> ' + NS.escapeHtml(r.nama_diagnosa_utama) : '-') + '</td>' +
          '<td>' + NS.ui.statusBadge(r.status) + '</td>' +
          '<td class="text-sm text-muted">' + NS.escapeHtml(NS.formatTanggalWaktu(r.updated_at)) + '</td>' +
          '<td class="text-right"><button type="button" class="btn btn-sm btn-ghost" data-view-rme="' + r.id + '">' + NS.icon('eye', 14) + ' Detail</button></td>' +
        '</tr>'
      );
    }).join('');

    container.innerHTML =
      '<div class="page-container">' +
        '<div class="page-header">' +
          '<div><h1 class="page-title">Rekam Medis Elektronik</h1><p class="page-subtitle">Daftar seluruh RME pasien (draft &amp; final)</p></div>' +
        '</div>' +
        '<div class="card">' +
          '<div class="card-header"><h2 class="card-title">Total: ' + list.length + ' rekam medis</h2></div>' +
          '<div class="table-wrap">' +
            '<table class="data-table">' +
              '<thead><tr><th>ID</th><th>Pasien</th><th>Dokter</th><th>Diagnosa Utama</th><th>Status</th><th>Diperbarui</th><th class="text-right">Aksi</th></tr></thead>' +
              '<tbody>' + (rows || '<tr><td colspan="7" class="text-center text-muted" style="padding:32px">Belum ada data RME</td></tr>') + '</tbody>' +
            '</table>' +
          '</div>' +
        '</div>' +
      '</div>';

    container.querySelectorAll('[data-view-rme]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        NS.navigate('/admin/rme/view?id=' + btn.getAttribute('data-view-rme'));
      });
    });
  };

  NS.views.rmeDetail = function (container, ctx) {
    var id = Number(ctx.query.id);
    var rme = NS.store.getData().rme.find(function (r) { return r.id === id; });

    if (!rme) {
      container.innerHTML = '<div class="page-container"><button type="button" class="btn btn-ghost btn-sm" id="rme-back-btn">' + NS.icon('arrow-left', 14) + ' Kembali</button><div class="alert alert-danger">RME tidak ditemukan.</div></div>';
      container.querySelector('#rme-back-btn').addEventListener('click', function () { history.back(); });
      return;
    }

    var tindRows = (rme.tindakan || []).map(function (t) {
      return '<tr><td class="font-medium">' + NS.escapeHtml(t.nama_layanan) + '</td><td class="text-right">' + NS.formatRupiah(t.harga_saat_itu) + '</td><td>' + NS.escapeHtml(t.keterangan || '-') + '</td></tr>';
    }).join('');

    var resepItems = (rme.resep && rme.resep.items) ? rme.resep.items : [];
    var resepRows = resepItems.map(function (ri) {
      return '<tr><td class="font-medium">' + NS.escapeHtml(ri.nama_produk) + '</td><td class="text-center">' + ri.jumlah + '</td><td>' + NS.escapeHtml(ri.dosis || '-') + '</td><td>' + NS.escapeHtml(ri.aturan_pakai || '-') + '</td><td class="text-right">' + NS.formatRupiah(ri.harga_jual) + '</td></tr>';
    }).join('');

    container.innerHTML =
      '<div class="page-container">' +
        '<div class="page-header">' +
          '<div class="flex items-center gap-3">' +
            '<button type="button" class="btn btn-ghost btn-icon" id="rme-back-btn">' + NS.icon('arrow-left', 18) + '</button>' +
            '<div>' +
              '<h1 class="page-title">RME — ' + NS.escapeHtml(rme.nama_pasien) + '</h1>' +
              '<p class="page-subtitle">Dokter: ' + NS.escapeHtml(rme.nama_dokter) + ' · ' + NS.escapeHtml(NS.formatTanggalWaktu(rme.updated_at)) + '</p>' +
            '</div>' +
          '</div>' +
          NS.ui.statusBadge(rme.status) +
        '</div>' +

        '<div class="card">' +
          '<div class="card-header"><h2 class="card-title">Catatan SOAP</h2></div>' +
          '<div class="card-body grid-2">' +
            '<div><div class="text-xs font-semibold text-muted mb-2">S — Subjektif</div><div style="background:#f9fafb;padding:10px 12px;border-radius:8px" class="text-sm">' + NS.escapeHtml(rme.subjektif || '-') + '</div></div>' +
            '<div><div class="text-xs font-semibold text-muted mb-2">O — Objektif</div><div style="background:#f9fafb;padding:10px 12px;border-radius:8px" class="text-sm">' + NS.escapeHtml(rme.objektif || '-') + '</div></div>' +
            '<div><div class="text-xs font-semibold text-muted mb-2">A — Assesment</div><div style="background:#f9fafb;padding:10px 12px;border-radius:8px" class="text-sm">' + NS.escapeHtml(rme.assesment || '-') + '</div></div>' +
            '<div><div class="text-xs font-semibold text-muted mb-2">P — Plan</div><div style="background:#f9fafb;padding:10px 12px;border-radius:8px" class="text-sm">' + NS.escapeHtml(rme.plan || '-') + '</div></div>' +
          '</div>' +
        '</div>' +

        '<div class="grid-2">' +
          '<div class="card">' +
            '<div class="card-header"><h2 class="card-title">Diagnosa (ICD-10)</h2></div>' +
            '<div class="card-body">' +
              '<div class="info-row"><span class="info-label">Diagnosa Utama</span><span class="info-value">' + (rme.kode_diagnosa_utama ? NS.escapeHtml(rme.kode_diagnosa_utama + ' — ' + rme.nama_diagnosa_utama) : '-') + '</span></div>' +
              '<div class="info-row"><span class="info-label">Diagnosa Sekunder</span><span class="info-value">' + (rme.kode_diagnosa_sekunder ? NS.escapeHtml(rme.kode_diagnosa_sekunder + ' — ' + rme.nama_diagnosa_sekunder) : '-') + '</span></div>' +
            '</div>' +
          '</div>' +
          '<div class="card">' +
            '<div class="card-header"><h2 class="card-title">Kondisi &amp; Tindak Lanjut</h2></div>' +
            '<div class="card-body">' +
              '<div class="info-row"><span class="info-label">Kondisi Masuk</span><span class="info-value">' + NS.escapeHtml(rme.kondisi_masuk || '-') + '</span></div>' +
              '<div class="info-row"><span class="info-label">Kondisi Keluar</span><span class="info-value">' + NS.escapeHtml(rme.kondisi_keluar || '-') + '</span></div>' +
              '<div class="info-row"><span class="info-label">Instruksi</span><span class="info-value">' + NS.escapeHtml(rme.instruksi_tindak_lanjut || '-') + '</span></div>' +
            '</div>' +
          '</div>' +
        '</div>' +

        '<div class="card">' +
          '<div class="card-header"><h2 class="card-title">' + NS.icon('stethoscope', 16) + ' Tindakan</h2></div>' +
          '<div class="table-wrap"><table class="data-table"><thead><tr><th>Nama Layanan</th><th class="text-right">Harga</th><th>Keterangan</th></tr></thead><tbody>' + (tindRows || '<tr><td colspan="3" class="text-center text-muted" style="padding:20px">Belum ada tindakan</td></tr>') + '</tbody></table></div>' +
        '</div>' +

        '<div class="card">' +
          '<div class="card-header"><h2 class="card-title">' + NS.icon('package', 16) + ' Resep Obat</h2></div>' +
          '<div class="table-wrap"><table class="data-table"><thead><tr><th>Produk</th><th class="text-center">Jumlah</th><th>Dosis</th><th>Aturan Pakai</th><th class="text-right">Harga</th></tr></thead><tbody>' + (resepRows || '<tr><td colspan="5" class="text-center text-muted" style="padding:20px">Belum ada resep</td></tr>') + '</tbody></table></div>' +
        '</div>' +
      '</div>';

    container.querySelector('#rme-back-btn').addEventListener('click', function () {
      var role = ctx.role || NS.store.getSession().role;
      NS.navigate(role === 'dokter' ? '/dokter/antrian' : '/admin/rme');
    });
  };

  NS.views.rmeBuat = function (container, ctx) {
    var data = NS.store.getData();
    var idPend = Number(ctx.query.id_pendaftaran || 5);
    var ant = data.antrian.find(function (a) { return a.id === idPend; }) || data.antrian[0];

    if (editor.idPendaftaran !== idPend) {
      var existing = NS.store.getOrFindRMEByPendaftaran(idPend);
      editor = {
        idPendaftaran: idPend,
        step: 1,
        rmeId: existing ? existing.id : null,
        usePaket: false,
        soap: existing
          ? {
              subjektif: existing.subjektif || '', objektif: existing.objektif || '',
              assesment: existing.assesment || '', plan: existing.plan || '',
              kondisi_masuk: existing.kondisi_masuk || '', kondisi_keluar: existing.kondisi_keluar || '',
              instruksi_tindak_lanjut: existing.instruksi_tindak_lanjut || ''
            }
          : {
              subjektif: ant ? (ant.keluhan_utama || '') : '',
              objektif: 'Tampak makula hiperpigmentasi ringan simetris pada regio malar.',
              assesment: '', plan: '',
              kondisi_masuk: 'Baik, sadar penuh', kondisi_keluar: 'Baik',
              instruksi_tindak_lanjut: ''
            },
        diagUtama: existing && existing.kode_diagnosa_utama ? { kode_icd10: existing.kode_diagnosa_utama, nama_diagnosa: existing.nama_diagnosa_utama } : null,
        diagSekunder: existing && existing.kode_diagnosa_sekunder ? { kode_icd10: existing.kode_diagnosa_sekunder, nama_diagnosa: existing.nama_diagnosa_sekunder } : null
      };
    }

    var currentRme = editor.rmeId ? data.rme.find(function (r) { return r.id === editor.rmeId; }) : null;
    var layanans = data.layanan.filter(function (l) { return l.is_aktif === 1; });
    var pakets = data.paket_layanan.filter(function (p) { return p.is_aktif === 1; });
    var produks = data.produk.filter(function (p) { return p.is_aktif === 1; });

    var body = '';
    if (editor.step === 1) {
      body =
        '<div class="card">' +
          '<div class="card-header"><h2 class="card-title">SOAP Notes</h2></div>' +
          '<div class="card-body flex flex-col gap-3">' +
            '<div class="form-group"><label class="form-label">S — Subjektif</label><textarea class="textarea" data-soap="subjektif" placeholder="Keluhan utama dan riwayat penyakit pasien...">' + NS.escapeHtml(editor.soap.subjektif) + '</textarea></div>' +
            '<div class="form-group"><label class="form-label">O — Objektif</label><textarea class="textarea" data-soap="objektif" placeholder="Temuan objektif pemeriksaan fisik...">' + NS.escapeHtml(editor.soap.objektif) + '</textarea></div>' +
            '<div class="form-group"><label class="form-label">A — Assesment</label><textarea class="textarea" data-soap="assesment" placeholder="Diagnosis / assesment klinis...">' + NS.escapeHtml(editor.soap.assesment) + '</textarea></div>' +
            '<div class="form-group"><label class="form-label">P — Plan</label><textarea class="textarea" data-soap="plan" placeholder="Rencana tindakan dan pengobatan...">' + NS.escapeHtml(editor.soap.plan) + '</textarea></div>' +
          '</div>' +
        '</div>' +
        '<div class="card">' +
          '<div class="card-header"><h2 class="card-title">Diagnosa (ICD-10)</h2></div>' +
          '<div class="card-body grid-2">' +
            '<div class="form-group">' +
              '<label class="form-label">Diagnosa Utama</label>' +
              '<select id="sel-diag-utama" class="select"><option value="">Pilih kode ICD-10...</option>' +
              data.diagnosa.map(function (d) {
                var sel = editor.diagUtama && editor.diagUtama.kode_icd10 === d.kode_icd10 ? ' selected' : '';
                return '<option value="' + d.id + '"' + sel + '>' + NS.escapeHtml(d.kode_icd10 + ' — ' + d.nama_diagnosa) + '</option>';
              }).join('') +
              '</select>' +
            '</div>' +
            '<div class="form-group">' +
              '<label class="form-label">Diagnosa Sekunder (Opsional)</label>' +
              '<select id="sel-diag-sek" class="select"><option value="">Tidak ada</option>' +
              data.diagnosa.map(function (d) {
                var sel = editor.diagSekunder && editor.diagSekunder.kode_icd10 === d.kode_icd10 ? ' selected' : '';
                return '<option value="' + d.id + '"' + sel + '>' + NS.escapeHtml(d.kode_icd10 + ' — ' + d.nama_diagnosa) + '</option>';
              }).join('') +
              '</select>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="card">' +
          '<div class="card-header"><h2 class="card-title">Kondisi &amp; Tindak Lanjut</h2></div>' +
          '<div class="card-body flex flex-col gap-3">' +
            '<div class="grid-2">' +
              '<div class="form-group"><label class="form-label">Kondisi Masuk</label><input class="input" data-soap="kondisi_masuk" value="' + NS.escapeHtml(editor.soap.kondisi_masuk) + '"></div>' +
              '<div class="form-group"><label class="form-label">Kondisi Keluar</label><input class="input" data-soap="kondisi_keluar" value="' + NS.escapeHtml(editor.soap.kondisi_keluar) + '"></div>' +
            '</div>' +
            '<div class="form-group"><label class="form-label">Instruksi Tindak Lanjut</label><textarea class="textarea" rows="2" data-soap="instruksi_tindak_lanjut" placeholder="Instruksi tindak lanjut untuk pasien...">' + NS.escapeHtml(editor.soap.instruksi_tindak_lanjut) + '</textarea></div>' +
          '</div>' +
        '</div>';
    } else if (editor.step === 2) {
      var tItems = (currentRme && currentRme.tindakan) ? currentRme.tindakan : [];
      var tRows = tItems.map(function (t) {
        return '<tr><td class="font-medium">' + NS.escapeHtml(t.nama_layanan) + '</td><td class="text-right">' + NS.formatRupiah(t.harga_saat_itu) + '</td><td>' + NS.escapeHtml(t.keterangan || '-') + '</td><td class="text-right"><button type="button" class="btn btn-icon btn-ghost-danger" data-del-tind="' + t.id + '">' + NS.icon('trash', 14) + '</button></td></tr>';
      }).join('');

      body =
        '<div class="card">' +
          '<div class="card-header"><h2 class="card-title">' + NS.icon('stethoscope', 16) + ' Tindakan</h2></div>' +
          '<div class="card-body flex flex-col gap-4">' +
            '<div class="table-wrap"><table class="data-table"><thead><tr><th>Nama Layanan</th><th class="text-right">Harga</th><th>Keterangan</th><th style="width:52px"></th></tr></thead><tbody>' +
              (tRows || '<tr><td colspan="4" class="text-center text-muted" style="padding:20px">Belum ada tindakan</td></tr>') +
            '</tbody></table></div>' +
            '<label class="switch-label"><input type="checkbox" class="switch-input" id="toggle-paket-tindakan"' + (editor.usePaket ? ' checked' : '') + '><span>Gunakan Paket Layanan</span></label>' +
            '<form id="add-tindakan-form" class="grid-3" style="align-items:end">' +
              '<div class="form-group"><label class="form-label text-xs">' + (editor.usePaket ? 'Paket Layanan' : 'Layanan') + '</label>' +
                '<select name="ref_id" class="select" required><option value="">Pilih ' + (editor.usePaket ? 'paket...' : 'layanan...') + '</option>' +
                (editor.usePaket
                  ? pakets.map(function (p) { return '<option value="' + p.id + '">' + NS.escapeHtml(p.nama_paket) + ' — ' + NS.formatRupiah(p.harga_total) + ' (' + p.total_kunjungan + 'x)</option>'; }).join('')
                  : layanans.map(function (l) { return '<option value="' + l.id + '">' + NS.escapeHtml(l.nama_layanan) + ' — ' + NS.formatRupiah(l.harga) + '</option>'; }).join('')) +
                '</select>' +
              '</div>' +
              '<div class="form-group"><label class="form-label text-xs">Keterangan</label><input name="keterangan" class="input" placeholder="Opsional"></div>' +
              '<button type="submit" class="btn btn-primary">' + NS.icon('plus', 15) + ' Tambah</button>' +
            '</form>' +
          '</div>' +
        '</div>';
    } else {
      var rItems = (currentRme && currentRme.resep && currentRme.resep.items) ? currentRme.resep.items : [];
      var rRows = rItems.map(function (ri) {
        return '<tr><td class="font-medium">' + NS.escapeHtml(ri.nama_produk) + '</td><td class="text-center">' + ri.jumlah + '</td><td>' + NS.escapeHtml(ri.dosis || '-') + '</td><td>' + NS.escapeHtml(ri.aturan_pakai || '-') + '</td><td class="text-right">' + NS.formatRupiah(ri.harga_jual) + '</td><td class="text-center"><span class="' + (ri.stok < 5 ? 'text-amber font-semibold' : '') + '">' + ri.stok + '</span></td><td class="text-right"><button type="button" class="btn btn-icon btn-ghost-danger" data-del-resep="' + ri.id + '">' + NS.icon('trash', 14) + '</button></td></tr>';
      }).join('');

      body =
        '<div class="card">' +
          '<div class="card-header"><h2 class="card-title">' + NS.icon('package', 16) + ' Resep Obat</h2></div>' +
          '<div class="card-body flex flex-col gap-4">' +
            '<div class="table-wrap"><table class="data-table"><thead><tr><th>Produk</th><th class="text-center">Jumlah</th><th>Dosis</th><th>Aturan Pakai</th><th class="text-right">Harga</th><th class="text-center">Stok</th><th style="width:52px"></th></tr></thead><tbody>' +
              (rRows || '<tr><td colspan="7" class="text-center text-muted" style="padding:20px">Belum ada resep</td></tr>') +
            '</tbody></table></div>' +
            '<div id="stok-warning-box" class="alert alert-warning" style="display:none"></div>' +
            '<form id="add-resep-form" class="grid-3" style="align-items:end">' +
              '<div class="form-group"><label class="form-label text-xs">Produk</label>' +
                '<select name="id_produk" id="resep-produk-sel" class="select" required><option value="">Pilih produk...</option>' +
                produks.map(function (p) { return '<option value="' + p.id + '" data-stok="' + p.stok + '">' + NS.escapeHtml(p.nama_produk) + ' (Stok: ' + p.stok + ')</option>'; }).join('') +
                '</select>' +
              '</div>' +
              '<div class="form-group"><label class="form-label text-xs">Jumlah</label><input name="jumlah" id="resep-qty-input" type="number" min="1" value="1" class="input"></div>' +
              '<div class="form-group"><label class="form-label text-xs">Dosis</label><input name="dosis" class="input" placeholder="cth: 2x oles tipis"></div>' +
              '<div class="form-group"><label class="form-label text-xs">Aturan Pakai</label><input name="aturan_pakai" class="input" placeholder="cth: Pagi & malam"></div>' +
              '<div class="form-group"><label class="form-label text-xs">Keterangan</label><input name="keterangan" class="input" placeholder="Opsional"></div>' +
              '<button type="submit" class="btn btn-primary">' + NS.icon('plus', 15) + ' Tambah Item</button>' +
            '</form>' +
          '</div>' +
        '</div>';
    }

    container.innerHTML =
      '<div class="page-container">' +
        '<div class="page-header">' +
          '<div class="flex items-start gap-3">' +
            '<button type="button" class="btn btn-ghost btn-icon" id="rme-buat-back">' + NS.icon('arrow-left', 18) + '</button>' +
            '<div>' +
              '<h1 class="page-title">Buat Rekam Medis</h1>' +
              '<p class="page-subtitle">' + (ant ? 'Pasien: ' + NS.escapeHtml(ant.nama_pasien) + ' · ' + NS.escapeHtml(ant.nama_layanan) : 'Pendaftaran #' + idPend) + '</p>' +
              '<div class="stepper mt-2">' +
                '<button type="button" class="step-pill ' + (editor.step === 1 ? 'active' : 'done') + '" data-jump-step="1">1. SOAP &amp; Diagnosa</button>' +
                NS.icon('chevron-right', 13, 'text-muted') +
                '<button type="button" class="step-pill ' + (editor.step === 2 ? 'active' : (editor.step > 2 ? 'done' : '')) + '" data-jump-step="2">2. Tindakan</button>' +
                NS.icon('chevron-right', 13, 'text-muted') +
                '<button type="button" class="step-pill ' + (editor.step === 3 ? 'active' : '') + '" data-jump-step="3">3. Resep Obat</button>' +
              '</div>' +
            '</div>' +
          '</div>' +
          (editor.rmeId ? NS.ui.statusBadge('draft') : '') +
        '</div>' +
        body +
        '<div class="sticky-action-bar">' +
          '<div class="flex gap-2">' +
            (editor.step > 1 ? '<button type="button" class="btn btn-outline" id="rme-prev-step">' + NS.icon('arrow-left', 15) + ' Kembali</button>' : '') +
          '</div>' +
          '<div class="flex flex-wrap gap-2">' +
            '<button type="button" class="btn btn-outline" id="btn-save-draft-rme">' + NS.icon('save', 15) + ' Simpan Draft</button>' +
            (editor.step < 3
              ? '<button type="button" class="btn btn-primary" id="btn-next-rme">Simpan &amp; Lanjut ' + NS.icon('arrow-right', 15) + '</button>'
              : '<button type="button" class="btn btn-primary" id="btn-finalize-rme">' + NS.icon('file-check', 15) + ' Finalisasi RME</button>') +
          '</div>' +
        '</div>' +
      '</div>';

    function saveDraft(silent) {
      var saved = NS.store.saveRMEDraft({
        id: editor.rmeId,
        id_pendaftaran: editor.idPendaftaran,
        subjektif: editor.soap.subjektif,
        objektif: editor.soap.objektif,
        assesment: editor.soap.assesment,
        plan: editor.soap.plan,
        kondisi_masuk: editor.soap.kondisi_masuk,
        kondisi_keluar: editor.soap.kondisi_keluar,
        instruksi_tindak_lanjut: editor.soap.instruksi_tindak_lanjut,
        diagnosa_utama: editor.diagUtama,
        diagnosa_sekunder: editor.diagSekunder
      });
      editor.rmeId = saved.id;
      if (!silent) NS.ui.toast('RME berhasil disimpan sebagai draft', 'success');
      return saved;
    }

    container.querySelector('#rme-buat-back').addEventListener('click', function () {
      var role = NS.store.getSession().role;
      NS.navigate(role === 'karyawan' ? '/karyawan/antrian' : '/dokter/antrian');
    });

    container.querySelectorAll('[data-soap]').forEach(function (el) {
      el.addEventListener('input', function () {
        editor.soap[el.getAttribute('data-soap')] = el.value;
      });
    });

    var du = container.querySelector('#sel-diag-utama');
    if (du) du.addEventListener('change', function () {
      editor.diagUtama = data.diagnosa.find(function (d) { return d.id === Number(du.value); }) || null;
    });
    var ds = container.querySelector('#sel-diag-sek');
    if (ds) ds.addEventListener('change', function () {
      editor.diagSekunder = data.diagnosa.find(function (d) { return d.id === Number(ds.value); }) || null;
    });

    container.querySelectorAll('[data-jump-step]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        saveDraft(true);
        editor.step = Number(btn.getAttribute('data-jump-step'));
        NS.render();
      });
    });

    var prevBtn = container.querySelector('#rme-prev-step');
    if (prevBtn) prevBtn.addEventListener('click', function () { editor.step -= 1; NS.render(); });

    container.querySelector('#btn-save-draft-rme').addEventListener('click', function () {
      saveDraft(false);
      NS.render();
    });

    var nextBtn = container.querySelector('#btn-next-rme');
    if (nextBtn) nextBtn.addEventListener('click', function () {
      saveDraft(false);
      editor.step += 1;
      NS.render();
    });

    var togglePkt = container.querySelector('#toggle-paket-tindakan');
    if (togglePkt) togglePkt.addEventListener('change', function () {
      editor.usePaket = togglePkt.checked;
      NS.render();
    });

    var addTindForm = container.querySelector('#add-tindakan-form');
    if (addTindForm) {
      addTindForm.addEventListener('submit', function (e) {
        e.preventDefault();
        saveDraft(true);
        var fd = new FormData(addTindForm);
        NS.store.addTindakan(editor.rmeId, {
          isPaket: editor.usePaket,
          id_paket_layanan: editor.usePaket ? fd.get('ref_id') : null,
          id_layanan: !editor.usePaket ? fd.get('ref_id') : null,
          keterangan: fd.get('keterangan')
        });
        NS.ui.toast('Tindakan berhasil ditambahkan', 'success');
        NS.render();
      });
    }

    container.querySelectorAll('[data-del-tind]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        NS.store.deleteTindakan(editor.rmeId, btn.getAttribute('data-del-tind'));
        NS.ui.toast('Tindakan dihapus', 'info');
        NS.render();
      });
    });

    var pSel = container.querySelector('#resep-produk-sel');
    var qInp = container.querySelector('#resep-qty-input');
    var warnBox = container.querySelector('#stok-warning-box');
    function checkStok() {
      if (!pSel || !qInp || !warnBox) return;
      var opt = pSel.options[pSel.selectedIndex];
      var stok = opt ? Number(opt.getAttribute('data-stok')) : NaN;
      var qty = Number(qInp.value) || 0;
      if (!isNaN(stok) && pSel.value && qty > stok) {
        warnBox.style.display = 'flex';
        warnBox.innerHTML = NS.icon('alert-triangle', 16) + '<span>Stok tersisa <strong>' + stok + '</strong>, permintaan <strong>' + qty + '</strong>. Harap periksa ketersediaan sebelum menyerahkan obat.</span>';
      } else {
        warnBox.style.display = 'none';
      }
    }
    if (pSel) pSel.addEventListener('change', checkStok);
    if (qInp) qInp.addEventListener('input', checkStok);

    var addResepForm = container.querySelector('#add-resep-form');
    if (addResepForm) {
      addResepForm.addEventListener('submit', function (e) {
        e.preventDefault();
        saveDraft(true);
        var fd = new FormData(addResepForm);
        var res = NS.store.addResepItem(editor.rmeId, {
          id_produk: fd.get('id_produk'),
          jumlah: fd.get('jumlah'),
          dosis: fd.get('dosis'),
          aturan_pakai: fd.get('aturan_pakai'),
          keterangan: fd.get('keterangan')
        });
        if (res && res.stokWarning) {
          NS.ui.toast('Resep ditambahkan dengan peringatan stok menipis!', 'warning');
        } else {
          NS.ui.toast('Resep berhasil ditambahkan', 'success');
        }
        NS.render();
      });
    }

    container.querySelectorAll('[data-del-resep]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        NS.store.deleteResepItem(editor.rmeId, btn.getAttribute('data-del-resep'));
        NS.ui.toast('Item resep dihapus', 'info');
        NS.render();
      });
    });

    var finBtn = container.querySelector('#btn-finalize-rme');
    if (finBtn) {
      finBtn.addEventListener('click', function () {
        saveDraft(true);
        NS.ui.openModal({
          title: 'Konfirmasi Finalisasi RME',
          description: 'Apakah Anda yakin ingin memfinalisasi RME ini? Setelah difinalisasi, status antrian berubah menjadi Selesai dan stok resep dikurangi otomatis.',
          size: 'sm',
          bodyHtml: '<div class="alert alert-warning">' + NS.icon('alert-triangle', 18) + '<span>Pastikan semua data SOAP, diagnosa, tindakan, dan resep sudah lengkap sebelum finalisasi.</span></div>',
          footerHtml:
            '<button type="button" class="btn btn-outline" data-modal-close>Batal</button>' +
            '<button type="button" class="btn btn-primary" id="confirm-final-rme">' + NS.icon('file-check', 15) + ' Ya, Finalisasi</button>',
          onMount: function (dlg) {
            dlg.querySelector('#confirm-final-rme').addEventListener('click', function () {
              NS.store.finalisasiRME(editor.rmeId);
              NS.ui.closeModal();
              editor.idPendaftaran = null;
              NS.ui.toast('RME berhasil difinalisasi & stok diperbarui!', 'success');
              var role = NS.store.getSession().role;
              NS.navigate(role === 'karyawan' ? '/karyawan/antrian' : '/dokter/antrian');
            });
          }
        });
      });
    }
  };
})();
