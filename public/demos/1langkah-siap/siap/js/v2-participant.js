(function () {
  window.PreviewApp = window.PreviewApp || {};
  window.PreviewApp.SIAP = window.PreviewApp.SIAP || {};

  var pTab = 'asesmen';

  window.PreviewApp.SIAP.renderV2Participant = function (root) {
    var store = window.PreviewApp.store;
    var esc = store.escapeHtml;
    var icon = window.PreviewApp.icon;
    var s = store.getState();

    var participant = s.siapParticipants.find(function (p) { return p.activationCode === s.activeParticipantCode; }) || s.siapParticipants[0];
    var organizer = s.siapPartners.find(function (pt) { return pt.id === participant.partnerId; });
    var sharedReports = s.siapAttempts.filter(function (a) { return a.sharedWithParticipant; });

    root.innerHTML =
      '<header class="siap-topbar">' +
        '<a href="#/">' + window.PreviewApp.siapLogo(false) + '</a>' +
        '<div class="flex items-center gap-2">' +
          '<button type="button" data-ptab="asesmen" class="' + (pTab === 'asesmen' ? 'btn-primary btn-sm' : 'btn-ghost btn-sm') + '">Asesmen Saya</button>' +
          '<button type="button" data-ptab="hasil" class="' + (pTab === 'hasil' ? 'btn-primary btn-sm' : 'btn-ghost btn-sm') + '">Hasil Saya</button>' +
          '<a href="#/v2/login" class="btn-secondary btn-sm">Keluar</a>' +
        '</div>' +
      '</header>' +
      '<main class="siap-container" style="max-width:1080px;">' +
        store.callout('Portal Peserta SIAP v2.1', 'Peserta masuk memakai kode aktivasi tanpa buat password. Laporan di tab "Hasil Saya" otomatis mengikuti toggle "Bagikan ke Peserta" dari Dashboard Mitra!') +

        '<section class="dashboard-welcome" style="margin-bottom:20px;">' +
          '<div>' +
            '<p style="font-size:13px;font-weight:700;color:#ff9494;">Halo, ' + esc(participant.name) + '</p>' +
            '<h1 style="font-size:clamp(24px,3.2vw,32px);font-weight:900;margin-top:4px;">' + (pTab === 'asesmen' ? 'Asesmen Saya' : 'Hasil Asesmen Saya') + '</h1>' +
            '<p style="font-size:13px;color:#d4d4d8;margin-top:6px;">Penyelenggara: ' + esc(organizer ? organizer.orgName : '1Langkah Indonesia') + '</p>' +
          '</div>' +
          '<div style="padding:12px 16px;border-radius:14px;background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.14);">' +
            '<div style="font-size:10px;color:#a1a1aa;letter-spacing:0.1em;">KODE AKTIVASI</div>' +
            '<b class="mono" style="font-size:15px;letter-spacing:0.08em;">' + esc(participant.activationCode) + '</b>' +
          '</div>' +
        '</section>' +

        '<div class="card card-pad mb-4 flex flex-wrap items-center justify-between gap-3">' +
          '<div><h3 style="font-size:14.5px;font-weight:800;">Punya Kode dari Sekolah?</h3><p class="muted" style="font-size:12px;">Masukkan <b class="mono">BLK-SMA8-2026</b> untuk membuka hasil lengkap &amp; sertifikat.</p></div>' +
          '<form id="part-bulk-form" class="flex gap-2" style="width:min(360px,100%);"><input name="code" class="input mono" placeholder="BLK-XXXX-XXXX"><button type="submit" class="btn-primary btn-sm">Tukar</button></form>' +
        '</div>' +

        (pTab === 'asesmen'
          ? '<div class="grid-2">' + s.siapAssessments.map(function (a) {
              return '<article class="card card-pad flex-col gap-3"><div class="flex justify-between items-center"><span class="badge badge-red">' + esc(a.badge) + '</span><span class="badge badge-amber">Ditugaskan</span></div><h3 style="font-size:18px;font-weight:800;">' + esc(a.title) + '</h3><p class="muted" style="font-size:13px;line-height:1.55;">' + esc(a.subtitle) + '</p><a href="#/tes/' + esc(a.slug) + '" class="btn-primary mt-2">' + icon('play', '', 14) + ' Mulai Kerjakan Tes</a></article>';
            }).join('') + '</div>'
          : '<div class="grid-2">' + (sharedReports.length ? sharedReports.map(function (r) {
              return '<article class="card card-pad flex-col gap-2"><div class="flex justify-between items-center"><span class="badge ' + (r.isUnlocked ? 'badge-green' : 'badge-amber') + '">' + (r.isUnlocked ? 'Full Report' : 'Preview') + '</span><span class="muted" style="font-size:11.5px;">' + esc(r.completedAt) + '</span></div><h3 style="font-size:16.5px;font-weight:800;">' + esc(r.assessmentTitle) + '</h3><p class="muted" style="font-size:13px;">Profil dominan: <b>' + esc(r.dominantKey) + '</b></p><a href="#/hasil/' + esc(r.id) + '" class="btn-secondary btn-sm mt-2">Buka Laporan →</a></article>';
            }).join('') : '<div class="card card-pad muted">Belum ada laporan yang dibagikan oleh mitra.</div>') + '</div>') +
        '<div class="dock-spacer"></div>' +
      '</main>';

    root.querySelectorAll('[data-ptab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        pTab = btn.getAttribute('data-ptab');
        window.PreviewApp.SIAP.renderV2Participant(root);
      });
    });

    document.getElementById('part-bulk-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var res = window.PreviewApp.SIAP.redeemBulkCode(e.target.code.value);
      store.toast(res.message, res.ok ? 'success' : 'error');
      if (res.ok) window.location.hash = '#/hasil';
    });
  };
})();
