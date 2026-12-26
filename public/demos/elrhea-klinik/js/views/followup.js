(function () {
  var NS = (window.SIMKlinik = window.SIMKlinik || {});
  NS.views = NS.views || {};

  var TEMPLATES = {
    konfirmasi: 'Halo {nama}, ini dari Elrhea Clinic. Kami ingin mengkonfirmasi jadwal kunjungan Anda. Mohon konfirmasi ketersediaan Anda. Terima kasih.',
    pengingat: 'Halo {nama}, ini pengingat dari Elrhea Clinic. Kunjungan Anda dijadwalkan besok. Mohon hadir tepat waktu. Terima kasih.',
    pascakunjungan: 'Halo {nama}, terima kasih telah mengunjungi Elrhea Clinic. Semoga lekas sembuh! Jika ada keluhan, jangan ragu untuk menghubungi kami.',
    kontrol: 'Halo {nama}, ini pengingat dari Elrhea Clinic. Sudah waktunya untuk kontrol ulang. Silakan buat janji kunjungan kembali. Terima kasih.'
  };

  var JENIS_LABEL = {
    konfirmasi: 'Konfirmasi Jadwal',
    pengingat: 'Pengingat Kunjungan',
    pascakunjungan: 'Pascakunjungan',
    kontrol: 'Kontrol/Ulangi'
  };

  function openCreateFollowUpModal() {
    var pasienList = NS.store.getData().pasien;
    var opts = pasienList.map(function (p) {
      return '<option value="' + p.id + '" data-nama="' + NS.escapeHtml(p.nama_lengkap) + '" data-wa="' + NS.escapeHtml(p.no_whatsapp) + '">' + NS.escapeHtml(p.nama_lengkap) + ' (' + NS.escapeHtml(p.no_whatsapp) + ')</option>';
    }).join('');

    NS.ui.openModal({
      title: 'Buat Follow-up Baru',
      description: 'Pilih pasien dan jenis pesan — template sapaan Elrhea Clinic akan terisi otomatis.',
      size: 'md',
      bodyHtml:
        '<form id="fu-form" class="flex flex-col gap-3">' +
          '<div class="form-group"><label class="form-label">Pasien</label><select id="fu-pasien" name="id_pasien" class="select" required><option value="">Pilih pasien...</option>' + opts + '</select></div>' +
          '<div class="form-group"><label class="form-label">Jenis Follow-up</label><select id="fu-jenis" name="jenis" class="select">' +
            '<option value="konfirmasi">Konfirmasi Jadwal</option>' +
            '<option value="pengingat">Pengingat Kunjungan</option>' +
            '<option value="pascakunjungan">Pascakunjungan</option>' +
            '<option value="kontrol">Kontrol/Ulangi</option>' +
          '</select></div>' +
          '<div class="form-group"><label class="form-label">Pesan</label><textarea id="fu-pesan" name="pesan" class="textarea" rows="4" required></textarea></div>' +
          '<div><div class="text-xs font-semibold text-muted mb-2">Pratinjau Gelembung Chat WhatsApp</div><div class="wa-preview"><div class="wa-bubble" id="fu-preview-bubble">Pilih pasien untuk melihat pratinjau pesan...</div></div></div>' +
        '</form>',
      footerHtml:
        '<button type="button" class="btn btn-outline" data-modal-close>Batal</button>' +
        '<button type="submit" form="fu-form" class="btn btn-primary">' + NS.icon('message-square', 14) + ' Simpan Follow-up</button>',
      onMount: function (dlg) {
        var pSel = dlg.querySelector('#fu-pasien');
        var jSel = dlg.querySelector('#fu-jenis');
        var msg = dlg.querySelector('#fu-pesan');
        var bub = dlg.querySelector('#fu-preview-bubble');

        function applyTemplate() {
          var opt = pSel.options[pSel.selectedIndex];
          var nama = opt && opt.value ? opt.getAttribute('data-nama') : '{nama}';
          var txt = (TEMPLATES[jSel.value] || '').replace('{nama}', nama);
          msg.value = txt;
          bub.textContent = txt;
        }
        pSel.addEventListener('change', applyTemplate);
        jSel.addEventListener('change', applyTemplate);
        msg.addEventListener('input', function () { bub.textContent = msg.value || '...'; });
        applyTemplate();

        dlg.querySelector('#fu-form').addEventListener('submit', function (e) {
          e.preventDefault();
          var opt = pSel.options[pSel.selectedIndex];
          NS.store.createFollowUp({
            id_pasien: pSel.value,
            no_whatsapp: opt ? opt.getAttribute('data-wa') : '',
            jenis: jSel.value,
            pesan: msg.value
          });
          NS.ui.closeModal();
          NS.ui.toast('Follow-up WhatsApp berhasil dibuat!', 'success');
          NS.render();
        });
      }
    });
  }

  NS.views.followup = function (container) {
    var list = NS.store.getData().followup;

    var rows = list.map(function (it) {
      return (
        '<tr>' +
          '<td class="font-medium">' + NS.escapeHtml(it.nama_pasien) + '<div class="text-xs font-mono text-muted">' + NS.escapeHtml(it.no_whatsapp) + '</div></td>' +
          '<td><span class="badge badge-info">' + NS.escapeHtml(JENIS_LABEL[it.jenis] || it.jenis) + '</span></td>' +
          '<td class="text-sm text-muted" style="max-width:300px">' + NS.escapeHtml(it.pesan) + '</td>' +
          '<td>' + NS.ui.statusBadge(it.status) + '</td>' +
          '<td class="text-right">' +
            '<div class="flex justify-end gap-1 flex-wrap">' +
              '<button type="button" class="btn btn-sm btn-outline-emerald" data-wa-preview="' + it.id + '">' + NS.icon('external-link', 13) + ' Kirim WA</button>' +
              (it.status !== 'terkirim'
                ? '<button type="button" class="btn btn-sm btn-primary" data-wa-sent="' + it.id + '">' + NS.icon('check', 13) + ' Tandai Terkirim</button>'
                : '') +
            '</div>' +
          '</td>' +
        '</tr>'
      );
    }).join('');

    container.innerHTML =
      '<div class="page-container">' +
        '<div class="page-header">' +
          '<div><h1 class="page-title">Follow-up WhatsApp</h1><p class="page-subtitle">Otomatisasi pesan pasien dengan tautan <code>wa.me</code> langsung</p></div>' +
          '<button type="button" class="btn btn-primary" id="btn-new-followup">' + NS.icon('plus', 15) + ' Buat Follow-up</button>' +
        '</div>' +
        '<div class="card">' +
          '<div class="card-header"><h2 class="card-title">Daftar Pesan Follow-up (' + list.length + ')</h2></div>' +
          '<div class="table-wrap">' +
            '<table class="data-table">' +
              '<thead><tr><th>Pasien</th><th>Jenis</th><th>Pesan</th><th>Status</th><th class="text-right">Aksi</th></tr></thead>' +
              '<tbody>' + rows + '</tbody>' +
            '</table>' +
          '</div>' +
        '</div>' +
      '</div>';

    container.querySelector('#btn-new-followup').addEventListener('click', openCreateFollowUpModal);

    container.querySelectorAll('[data-wa-sent]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        NS.store.markFollowUpTerkirim(btn.getAttribute('data-wa-sent'));
        NS.ui.toast('Follow-up ditandai terkirim!', 'success');
        NS.render();
      });
    });

    container.querySelectorAll('[data-wa-preview]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var it = list.find(function (x) { return x.id === Number(btn.getAttribute('data-wa-preview')); });
        if (!it) return;
        var link = NS.generateWALink(it.no_whatsapp, it.pesan);
        NS.ui.openModal({
          titleHtml: NS.icon('message-square', 18) + ' Pratinjau Pengiriman WhatsApp',
          description: 'Tujuan: ' + it.nama_pasien + ' (' + it.no_whatsapp + ')',
          size: 'sm',
          bodyHtml:
            '<div class="wa-preview"><div class="wa-bubble">' + NS.escapeHtml(it.pesan) + '</div></div>' +
            '<div class="text-xs text-muted mt-3" style="word-break:break-all">Tautan WA asli: <code>' + NS.escapeHtml(link) + '</code></div>',
          footerHtml:
            '<button type="button" class="btn btn-outline" data-modal-close>Tutup</button>' +
            '<button type="button" class="btn btn-primary" id="wa-sim-send">' + NS.icon('check', 14) + ' Simulasikan Terkirim</button>',
          onMount: function (dlg) {
            dlg.querySelector('#wa-sim-send').addEventListener('click', function () {
              NS.store.markFollowUpTerkirim(it.id);
              NS.ui.closeModal();
              NS.ui.toast('Pesan disimulasikan terkirim ke ' + it.nama_pasien, 'success');
              NS.render();
            });
          }
        });
      });
    });
  };
})();
