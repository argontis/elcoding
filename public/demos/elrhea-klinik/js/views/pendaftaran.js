(function () {
  var NS = (window.SIMKlinik = window.SIMKlinik || {});
  NS.views = NS.views || {};

  var wizardState = { step: 1, selectedPasien: null, showNewForm: false };

  NS.views.pendaftaran = function (container, ctx) {
    var role = ctx.role || NS.store.getSession().role;
    var prefix = role === 'admin' ? '/admin' : '/karyawan';
    var data = NS.store.getData();

    if (ctx.subRoute === 'pasienbaru') {
      wizardState.showNewForm = true;
    }

    var dokters = data.dokter.filter(function (d) { return d.is_aktif === 1; });
    var layanans = data.layanan.filter(function (l) { return l.is_aktif === 1; });

    var html =
      '<div class="page-container">' +
        '<div class="page-header">' +
          '<h1 class="page-title">Pendaftaran Baru</h1>' +
          '<div class="stepper">' +
            '<span class="step-pill ' + (wizardState.step === 1 ? 'active' : 'done') + '">1. Pasien</span>' +
            NS.icon('chevron-right', 14, 'text-muted') +
            '<span class="step-pill ' + (wizardState.step === 2 ? 'active' : '') + '">2. Layanan</span>' +
          '</div>' +
        '</div>';

    if (wizardState.step === 1 && !wizardState.showNewForm) {
      html +=
        '<div class="card">' +
          '<div class="card-header"><h2 class="card-title">Pilih Pasien</h2></div>' +
          '<div class="card-body flex flex-col gap-4">' +
            '<div class="form-group">' +
              '<label class="form-label" for="pasien-search-input">Cari Pasien yang Sudah Terdaftar</label>' +
              '<div class="autocomplete-wrap">' +
                '<div class="input-with-icon">' +
                  '<span class="input-icon-prefix">' + NS.icon('search', 15) + '</span>' +
                  '<input id="pasien-search-input" class="input input-icon-left" type="text" placeholder="Ketik nama, NIK, atau No. RM pasien..." autocomplete="off">' +
                '</div>' +
                '<div id="pasien-search-results" class="autocomplete-list" style="display:none"></div>' +
              '</div>' +
            '</div>' +
            (wizardState.selectedPasien
              ? '<div class="alert alert-emerald">' + NS.icon('check-circle', 18) +
                  '<div class="flex-1"><strong>Pasien Dipilih:</strong> ' + NS.escapeHtml(wizardState.selectedPasien.nama_lengkap) +
                  ' <span class="text-xs">(' + NS.escapeHtml(wizardState.selectedPasien.no_rekam_medis) + ' · NIK ' + NS.escapeHtml(wizardState.selectedPasien.nik) + ')</span></div>' +
                  '<button type="button" class="btn btn-ghost btn-sm" id="clear-pasien-btn">Ganti</button>' +
                '</div>'
              : '') +
            '<div class="divider-label"><span>atau</span></div>' +
            '<button type="button" class="btn btn-outline w-full" id="open-new-pasien-btn">' + NS.icon('user-plus', 16) + ' Daftarkan Pasien Baru</button>' +
            '<div class="flex justify-end">' +
              '<button type="button" class="btn btn-primary" id="step1-next-btn"' + (!wizardState.selectedPasien ? ' disabled' : '') + '>Lanjutkan ' + NS.icon('arrow-right', 15) + '</button>' +
            '</div>' +
          '</div>' +
        '</div>';
    } else if (wizardState.step === 1 && wizardState.showNewForm) {
      html +=
        '<div class="card">' +
          '<div class="card-header">' +
            '<h2 class="card-title">Daftarkan Pasien Baru</h2>' +
            '<button type="button" class="btn btn-ghost btn-sm" id="back-to-search-btn">' + NS.icon('arrow-left', 14) + ' Kembali Cari</button>' +
          '</div>' +
          '<div class="card-body">' +
            '<form id="new-pasien-form" class="flex flex-col gap-4">' +
              '<div class="grid-2">' +
                '<div class="form-group"><label class="form-label">NIK</label><input name="nik" class="input font-mono" placeholder="16 digit NIK" required></div>' +
                '<div class="form-group"><label class="form-label">Nama Lengkap</label><input name="nama_lengkap" class="input" placeholder="Nama lengkap pasien" required></div>' +
                '<div class="form-group"><label class="form-label">Tempat Lahir</label><input name="tempat_lahir" class="input" placeholder="Kota lahir"></div>' +
                '<div class="form-group"><label class="form-label">Tanggal Lahir</label><input name="tanggal_lahir" type="date" class="input"></div>' +
                '<div class="form-group"><label class="form-label">Jenis Kelamin</label><select name="jenis_kelamin" class="select"><option value="P">Perempuan</option><option value="L">Laki-laki</option></select></div>' +
                '<div class="form-group"><label class="form-label">Golongan Darah</label><select name="golongan_darah" class="select"><option value="tidak_diketahui">Tidak Diketahui</option><option value="A">A</option><option value="B">B</option><option value="AB">AB</option><option value="O">O</option></select></div>' +
                '<div class="form-group"><label class="form-label">No. Telepon / WhatsApp</label><input name="no_whatsapp" class="input" placeholder="08xxxxxxxxxx" required></div>' +
                '<div class="form-group"><label class="form-label">Alergi</label><input name="alergi" class="input" placeholder="Tidak ada / sebutkan"></div>' +
              '</div>' +
              '<div class="form-group"><label class="form-label">Alamat</label><textarea name="alamat" class="textarea" rows="2" placeholder="Alamat lengkap pasien"></textarea></div>' +
              '<div class="form-group"><label class="form-label">Catatan Kulit (Opsional)</label><input name="catatan_kulit" class="input" placeholder="cth: Kulit sensitif, berminyak di T-zone"></div>' +
              '<div class="flex justify-end gap-2">' +
                '<button type="button" class="btn btn-outline" id="cancel-new-pasien-btn">Batal</button>' +
                '<button type="submit" class="btn btn-primary">' + NS.icon('user-plus', 15) + ' Simpan &amp; Lanjutkan</button>' +
              '</div>' +
            '</form>' +
          '</div>' +
        '</div>';
    } else {
      var p = wizardState.selectedPasien;
      html +=
        '<div class="card">' +
          '<div class="card-header"><h2 class="card-title">Pilih Layanan &amp; Dokter</h2></div>' +
          '<div class="card-body">' +
            '<form id="step2-form" class="flex flex-col gap-4">' +
              '<div class="alert alert-emerald">' + NS.icon('user-check', 18) + '<span>Pasien: <strong>' + NS.escapeHtml(p.nama_lengkap) + '</strong> (' + NS.escapeHtml(p.no_rekam_medis) + ')</span></div>' +
              '<div class="grid-2">' +
                '<div class="form-group">' +
                  '<label class="form-label" for="sel-dokter">Dokter</label>' +
                  '<select id="sel-dokter" name="id_dokter" class="select" required>' +
                    '<option value="">Pilih dokter...</option>' +
                    dokters.map(function (d) { return '<option value="' + d.id + '">' + NS.escapeHtml(d.nama_lengkap) + '</option>'; }).join('') +
                  '</select>' +
                '</div>' +
                '<div class="form-group">' +
                  '<label class="form-label" for="sel-layanan">Layanan</label>' +
                  '<select id="sel-layanan" name="id_layanan" class="select" required>' +
                    '<option value="">Pilih layanan...</option>' +
                    layanans.map(function (l) { return '<option value="' + l.id + '" data-harga="' + l.harga + '">' + NS.escapeHtml(l.nama_layanan) + '</option>'; }).join('') +
                  '</select>' +
                '</div>' +
              '</div>' +
              '<div id="layanan-price-box" style="display:none;background:#f9fafb;border:1px solid #e5e7eb;border-radius:8px;padding:12px" class="text-sm"></div>' +
              '<div class="form-group">' +
                '<label class="form-label">Jenis Kunjungan</label>' +
                '<select name="jenis_kunjungan" class="select">' +
                  '<option value="baru">Kunjungan Baru</option>' +
                  '<option value="lama">Pasien Lama</option>' +
                  '<option value="kontrol">Kontrol</option>' +
                '</select>' +
              '</div>' +
              '<div class="form-group">' +
                '<label class="form-label">Keluhan Utama</label>' +
                '<textarea name="keluhan_utama" class="textarea" rows="3" placeholder="Deskripsikan keluhan pasien..." required></textarea>' +
              '</div>' +
              '<div class="form-group">' +
                '<label class="form-label">Catatan (Opsional)</label>' +
                '<input name="catatan" class="input" placeholder="Catatan tambahan untuk dokter">' +
              '</div>' +
              '<div class="flex justify-between gap-2">' +
                '<button type="button" class="btn btn-outline" id="step2-back-btn">' + NS.icon('arrow-left', 15) + ' Kembali</button>' +
                '<button type="submit" class="btn btn-primary">' + NS.icon('check-circle', 15) + ' Simpan Pendaftaran</button>' +
              '</div>' +
            '</form>' +
          '</div>' +
        '</div>';
    }

    html += '</div>';
    container.innerHTML = html;

    // Bind Step 1 search
    var sInput = container.querySelector('#pasien-search-input');
    var sBox = container.querySelector('#pasien-search-results');
    if (sInput && sBox) {
      function renderResults(q) {
        var term = String(q || '').trim().toLowerCase();
        var list = data.pasien.filter(function (p) {
          if (!term) return true;
          return (
            p.nama_lengkap.toLowerCase().indexOf(term) >= 0 ||
            String(p.nik).toLowerCase().indexOf(term) >= 0 ||
            String(p.no_rekam_medis).toLowerCase().indexOf(term) >= 0
          );
        }).slice(0, 6);

        if (list.length === 0) {
          sBox.innerHTML = '<div class="autocomplete-item text-muted text-sm">Pasien tidak ditemukan</div>';
        } else {
          sBox.innerHTML = list.map(function (p) {
            return (
              '<button type="button" class="autocomplete-item" data-pick-pasien="' + p.id + '">' +
                '<span class="font-semibold text-sm">' + NS.escapeHtml(p.nama_lengkap) + '</span>' +
                '<span class="text-xs text-muted font-mono">' + NS.escapeHtml(p.no_rekam_medis) + ' · NIK ' + NS.escapeHtml(p.nik) + '</span>' +
              '</button>'
            );
          }).join('');
        }
        sBox.style.display = 'block';
        sBox.querySelectorAll('[data-pick-pasien]').forEach(function (b) {
          b.addEventListener('click', function () {
            var id = Number(b.getAttribute('data-pick-pasien'));
            wizardState.selectedPasien = data.pasien.find(function (p) { return p.id === id; });
            sBox.style.display = 'none';
            NS.render();
          });
        });
      }
      sInput.addEventListener('input', function () { renderResults(sInput.value); });
      sInput.addEventListener('focus', function () { renderResults(sInput.value); });
    }

    var clearBtn = container.querySelector('#clear-pasien-btn');
    if (clearBtn) clearBtn.addEventListener('click', function () { wizardState.selectedPasien = null; NS.render(); });

    var newBtn = container.querySelector('#open-new-pasien-btn');
    if (newBtn) newBtn.addEventListener('click', function () { wizardState.showNewForm = true; NS.render(); });

    var next1 = container.querySelector('#step1-next-btn');
    if (next1) next1.addEventListener('click', function () {
      if (!wizardState.selectedPasien) return;
      wizardState.step = 2;
      NS.render();
    });

    var backSearch = container.querySelector('#back-to-search-btn');
    if (backSearch) backSearch.addEventListener('click', function () { wizardState.showNewForm = false; NS.render(); });
    var cancelNew = container.querySelector('#cancel-new-pasien-btn');
    if (cancelNew) cancelNew.addEventListener('click', function () { wizardState.showNewForm = false; NS.render(); });

    var newForm = container.querySelector('#new-pasien-form');
    if (newForm) {
      newForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var fd = new FormData(newForm);
        var created = NS.store.createPasien({
          nik: fd.get('nik'),
          nama_lengkap: fd.get('nama_lengkap'),
          tempat_lahir: fd.get('tempat_lahir'),
          tanggal_lahir: fd.get('tanggal_lahir'),
          jenis_kelamin: fd.get('jenis_kelamin'),
          golongan_darah: fd.get('golongan_darah'),
          no_whatsapp: fd.get('no_whatsapp'),
          no_telepon: fd.get('no_whatsapp'),
          alergi: fd.get('alergi'),
          alamat: fd.get('alamat'),
          catatan_kulit: fd.get('catatan_kulit')
        });
        wizardState.selectedPasien = created;
        wizardState.showNewForm = false;
        wizardState.step = 2;
        NS.ui.toast('Pasien baru ' + created.nama_lengkap + ' (' + created.no_rekam_medis + ') berhasil disimpan!', 'success');
        NS.render();
      });
    }

    // Bind Step 2
    var back2 = container.querySelector('#step2-back-btn');
    if (back2) back2.addEventListener('click', function () { wizardState.step = 1; NS.render(); });

    var selLay = container.querySelector('#sel-layanan');
    var priceBox = container.querySelector('#layanan-price-box');
    if (selLay && priceBox) {
      selLay.addEventListener('change', function () {
        var opt = selLay.options[selLay.selectedIndex];
        var harga = opt ? opt.getAttribute('data-harga') : null;
        if (harga) {
          priceBox.style.display = 'block';
          priceBox.innerHTML = '<span class="text-muted">Harga layanan:</span> <strong>' + NS.formatRupiah(harga) + '</strong>';
        } else {
          priceBox.style.display = 'none';
        }
      });
    }

    var step2Form = container.querySelector('#step2-form');
    if (step2Form) {
      step2Form.addEventListener('submit', function (e) {
        e.preventDefault();
        var fd = new FormData(step2Form);
        var ant = NS.store.createPendaftaran({
          id_pasien: wizardState.selectedPasien.id,
          id_dokter: fd.get('id_dokter'),
          id_layanan: fd.get('id_layanan'),
          jenis_kunjungan: fd.get('jenis_kunjungan'),
          keluhan_utama: fd.get('keluhan_utama'),
          catatan: fd.get('catatan')
        });
        wizardState = { step: 1, selectedPasien: null, showNewForm: false };
        NS.ui.toast('Pendaftaran berhasil! No. Antrian: ' + ant.no_antrian, 'success');
        NS.navigate(prefix + '/antrian');
      });
    }
  };
})();
