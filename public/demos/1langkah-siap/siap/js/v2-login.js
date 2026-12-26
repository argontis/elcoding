(function () {
  window.PreviewApp = window.PreviewApp || {};
  window.PreviewApp.SIAP = window.PreviewApp.SIAP || {};

  var loginTab = 'mitra';

  window.PreviewApp.SIAP.renderV2Login = function (root) {
    var store = window.PreviewApp.store;
    var esc = store.escapeHtml;
    var icon = window.PreviewApp.icon;

    var formHtml = '';
    if (loginTab === 'mitra') {
      formHtml =
        '<div class="card card-pad mt-4">' +
          '<h3 style="font-size:15px;font-weight:800;margin-bottom:4px;">Masuk Mitra / Distributor</h3>' +
          '<p class="muted mb-3" style="font-size:12px;">Pilih akun demo untuk langsung membuka konsol B2B2C:</p>' +
          '<div class="flex-col gap-2 mb-4">' +
            '<button type="button" class="btn-secondary" style="justify-content:space-between;" data-enter-partner="DIST-JB01"><span><b>Distributor Jawa Barat</b> · dist@1langkah.com</span><span class="badge badge-amber">1.000 Token</span></button>' +
            '<button type="button" class="btn-secondary" style="justify-content:space-between;" data-enter-partner="TCH-SMA8"><span><b>SMA Negeri 8 Bandung</b> · sekolah@1langkah.com</span><span class="badge badge-green">Unlimited 1Y</span></button>' +
            '<button type="button" class="btn-secondary" style="justify-content:space-between;" data-enter-partner="TCH-TMBU"><span><b>Klinik Psikologi Tumbuh</b> · mitra@tumbuh.id</span><span class="badge badge-blue">250 Token</span></button>' +
          '</div>' +
          '<a href="#/v2/partner" class="btn-primary" style="width:100%;">Masuk Dashboard Mitra →</a>' +
        '</div>';
    } else if (loginTab === 'peserta') {
      formHtml =
        '<form id="v2-part-login" class="card card-pad mt-4">' +
          '<h3 style="font-size:15px;font-weight:800;margin-bottom:4px;">Akses Asesmen Pengguna</h3>' +
          '<p class="muted mb-3" style="font-size:12px;">Masukkan kode aktivasi dari mitra/sekolah (contoh: <b class="mono">SIAP-USER-2026</b>):</p>' +
          '<label class="label">Kode Aktivasi</label>' +
          '<input name="code" class="input mono" required value="' + esc(store.getState().activeParticipantCode || 'SIAP-USER-2026') + '" style="text-transform:uppercase;letter-spacing:0.06em;font-weight:700;">' +
          '<button type="submit" class="btn-primary mt-4" style="width:100%;">Aktifkan &amp; Masuk Portal Peserta</button>' +
        '</form>';
    } else {
      formHtml =
        '<div class="card card-pad mt-4">' +
          '<h3 style="font-size:15px;font-weight:800;margin-bottom:4px;">Pusat Administrator (Super Admin)</h3>' +
          '<p class="muted mb-4" style="font-size:12.5px;line-height:1.6;">Kelola Pohon Jaringan Distributor/Teacher, Batch Bulk Sekolah + CSV, Kode Voucher harga final, serta paket token.</p>' +
          '<a href="#/v2/pusat" class="btn-primary" style="width:100%;">Buka Panel Pusat Admin →</a>' +
        '</div>';
    }

    root.innerHTML =
      '<div class="v2-login-grid">' +
        '<section class="v2-login-story">' +
          '<a href="#/">' + window.PreviewApp.siapLogo(true) + '</a>' +
          '<div style="margin:auto 0;max-width:480px;padding:36px 0;">' +
            '<span style="display:inline-flex;align-items:center;gap:8px;padding:6px 12px;border-radius:999px;border:1px solid rgba(255,255,255,0.12);background:rgba(255,255,255,0.05);font-size:11px;font-weight:600;color:#d4d4d8;">Satu platform. Beragam potensi.</span>' +
            '<h1 style="font-size:clamp(36px,4.2vw,54px);font-weight:900;line-height:1.05;letter-spacing:-0.05em;margin-top:20px;">Kenali potensi.<br>Buka <span style="color:#ff9494;">kemungkinan.</span></h1>' +
            '<p style="font-size:14px;line-height:1.7;color:#a1a1aa;margin-top:16px;">Login terpadu SIAP v2.1 menghubungkan Pusat Admin, Distributor, Teacher/Sekolah, dan Peserta dalam satu alur.</p>' +
            '<div style="margin-top:28px;padding:20px;border-radius:18px;border:1px solid rgba(255,255,255,0.1);background:rgba(255,255,255,0.04);">' +
              [['Psycho-Geometric', 86], ['Multiple Intelligence', 78], ['Super Finger', 91]].map(function (row) {
                return '<div style="display:flex;align-items:center;gap:12px;margin-bottom:10px;font-size:12px;"><span style="width:128px;color:#d4d4d8;">' + row[0] + '</span><div class="progress-track" style="background:rgba(255,255,255,0.08);height:6px;flex:1;"><div class="progress-fill" style="width:' + row[1] + '%;"></div></div><span style="width:32px;text-align:right;color:#a1a1aa;">' + row[1] + '%</span></div>';
              }).join('') +
            '</div>' +
          '</div>' +
          '<div class="flex justify-between" style="font-size:11.5px;color:#71717a;"><span>© 2026 1Langkah Indonesia</span><a href="../1langkah/index.html" style="color:#ff9494;">← Kembali ke 1Langkah LMS</a></div>' +
        '</section>' +

        '<section class="v2-login-panel">' +
          '<div style="width:100%;max-width:440px;">' +
            '<div class="flex justify-between items-center mb-4"><a href="#/" class="btn-secondary btn-sm">' + icon('arrowLeft', '', 14) + ' SIAP Hub</a><a href="../1langkah/index.html" class="btn-ghost btn-sm">1Langkah LMS</a></div>' +
            '<p style="font-size:11px;font-weight:800;letter-spacing:0.16em;text-transform:uppercase;color:#d10000;">Selamat datang kembali</p>' +
            '<h2 style="font-size:28px;font-weight:900;letter-spacing:-0.04em;margin-top:6px;">Langkah Anda<br>dimulai di sini.</h2>' +
            '<p class="muted mt-2 mb-4" style="font-size:13.5px;">Pilih jenis akses untuk masuk ke ruang kerja SIAP v2.1.</p>' +
            '<div class="v2-tab-bar">' +
              '<button type="button" class="v2-tab-btn' + (loginTab === 'mitra' ? ' active' : '') + '" data-v2-tab="mitra">Mitra / Dist</button>' +
              '<button type="button" class="v2-tab-btn' + (loginTab === 'peserta' ? ' active' : '') + '" data-v2-tab="peserta">Pengguna</button>' +
              '<button type="button" class="v2-tab-btn' + (loginTab === 'admin' ? ' active' : '') + '" data-v2-tab="admin">Pusat Admin</button>' +
            '</div>' +
            formHtml +
            '<div class="dock-spacer"></div>' +
          '</div>' +
        '</section>' +
      '</div>';

    root.querySelectorAll('[data-v2-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        loginTab = btn.getAttribute('data-v2-tab');
        window.PreviewApp.SIAP.renderV2Login(root);
      });
    });

    root.querySelectorAll('[data-enter-partner]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var pid = btn.getAttribute('data-enter-partner');
        store.updateState(function (st) { st.activePartnerId = pid; });
        window.location.hash = '#/v2/partner';
      });
    });

    var partForm = document.getElementById('v2-part-login');
    if (partForm) {
      partForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var code = e.target.code.value.trim().toUpperCase();
        var found = store.getState().siapParticipants.find(function (p) { return p.activationCode.toUpperCase() === code; });
        if (!found) {
          store.toast('Kode tidak ditemukan. Coba SIAP-USER-2026 atau tambah peserta di Dashboard Mitra.', 'error');
          return;
        }
        store.updateState(function (st) { st.activeParticipantCode = found.activationCode; });
        window.location.hash = '#/v2/participant';
      });
    }
  };
})();
