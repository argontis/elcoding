(function () {
  window.PreviewApp = window.PreviewApp || {};
  window.PreviewApp.SIAP = window.PreviewApp.SIAP || {};

  function b2cHeader(activeKey) {
    var icon = window.PreviewApp.icon;
    var links = [
      { key: 'hub', href: '#/', label: 'Asesmen' },
      { key: 'super-finger', href: '#/super-finger', label: 'Super Finger' },
      { key: 'hasil', href: '#/hasil', label: 'Hasil & Sertifikat' },
      { key: 'v2', href: '#/v2/login', label: 'Portal B2B2C v2.1' }
    ];
    return (
      '<header class="siap-topbar">' +
        '<a href="#/" style="display:flex;align-items:center;">' + window.PreviewApp.siapLogo(false) + '</a>' +
        '<nav class="siap-nav-links" aria-label="Menu SIAP">' +
          links.map(function (l) {
            return '<a href="' + l.href + '" class="siap-nav-link' + (activeKey === l.key ? ' active' : '') + '">' + l.label + '</a>';
          }).join('') +
        '</nav>' +
        '<div class="flex items-center gap-2">' +
          '<a href="../1langkah/index.html" class="btn-secondary btn-sm">' + icon('arrowLeft', '', 14) + ' <span>1Langkah LMS</span></a>' +
        '</div>' +
      '</header>'
    );
  }

  window.PreviewApp.SIAP.b2cHeader = b2cHeader;

  window.PreviewApp.SIAP.redeemBulkCode = function (rawCode, attemptId) {
    var store = window.PreviewApp.store;
    var code = (rawCode || '').trim().toUpperCase();
    if (!code) return { ok: false, message: 'Masukkan kode terlebih dahulu.' };

    var foundBatch = null;
    var foundCode = null;
    var state = store.getState();

    for (var i = 0; i < state.siapBulkBatches.length; i++) {
      var b = state.siapBulkBatches[i];
      if (b.status !== 'paid') continue;
      for (var j = 0; j < b.codes.length; j++) {
        if (b.codes[j].code.toUpperCase() === code) {
          foundBatch = b;
          foundCode = b.codes[j];
          break;
        }
      }
      if (foundCode) break;
    }

    if (!foundCode) {
      return { ok: false, message: 'Kode tidak valid atau batch belum lunas. Coba BLK-SMA8-2026!' };
    }
    if (foundCode.used) {
      return { ok: false, message: 'Kode ' + code + ' sudah digunakan oleh ' + (foundCode.usedBy || 'peserta lain') + '.' };
    }

    store.updateState(function (st) {
      var b = st.siapBulkBatches.find(function (x) { return x.id === foundBatch.id; });
      var c = b.codes.find(function (x) { return x.code.toUpperCase() === code; });
      c.used = true;
      c.usedBy = st.currentStudent.name;
      if (attemptId) {
        var att = st.siapAttempts.find(function (a) { return a.id === attemptId; });
        if (att) att.isUnlocked = true;
      } else {
        st.siapAttempts.forEach(function (a) { a.isUnlocked = true; });
      }
    });
    store.addAudit('SIAP B2C', 'Redeem kode bulk sekolah', code + ' (' + foundBatch.schoolName + ')');
    return { ok: true, message: 'Kode ' + code + ' valid! Hasil lengkap & sertifikat terbuka.' };
  };

  window.PreviewApp.SIAP.renderHub = function (root) {
    var store = window.PreviewApp.store;
    var icon = window.PreviewApp.icon;
    var esc = store.escapeHtml;
    var s = store.getState();

    var html =
      b2cHeader('hub') +
      '<main class="siap-container">' +
        store.callout('Platform SIAP — Folder Terpisah', 'Ini adalah aplikasi SIAP di preview/siap/ yang terhubung dua arah dengan 1Langkah LMS (preview/1langkah/). Coba kerjakan tes atau masuk ke Portal B2B2C v2.1.') +

        '<section class="siap-hero mb-6">' +
          '<div>' +
            '<span class="siap-hero-pill">' + icon('sparkles', '', 13) + ' Satu Langkah Mengenal Diri</span>' +
            '<h1>Kenali Dirimu,<br>Temukan <span style="color:#de2727;">Potensimu!</span></h1>' +
            '<p style="font-size:14px;line-height:1.7;color:#475569;max-width:480px;margin-top:12px;">Setiap orang memiliki kecerdasan dan potensi yang unik. Eksplorasi profilmu lewat asesmen online SIAP, analisis sidik jari Super Finger, maupun portal sekolah &amp; mitra B2B2C.</p>' +
            '<div class="flex flex-wrap gap-2 mt-4">' +
              '<a href="#/tes/psycho-geometric" class="btn-primary">Mulai Tes Sekarang ' + icon('arrowRight', '', 15) + '</a>' +
              '<a href="#/v2/login" class="btn-secondary">Portal B2B2C v2.1 →</a>' +
            '</div>' +
          '</div>' +
          '<div style="display:flex;justify-content:center;gap:12px;flex-wrap:wrap;">' +
            '<div class="geo-chip" style="color:#4783C8;width:62px;height:62px;font-size:26px;">■</div>' +
            '<div class="geo-chip" style="color:#DF2020;width:62px;height:62px;font-size:26px;">▲</div>' +
            '<div class="geo-chip" style="color:#D18637;width:62px;height:62px;font-size:26px;">▭</div>' +
            '<div class="geo-chip" style="color:#439D8A;width:62px;height:62px;font-size:26px;">●</div>' +
            '<div class="geo-chip" style="color:#8065CF;width:62px;height:62px;font-size:26px;">〰</div>' +
          '</div>' +
        '</section>' +

        '<section class="card card-pad mb-6" style="border-color:#e4e4e7;">' +
          '<div class="flex flex-wrap items-center justify-between gap-4">' +
            '<div>' +
              '<h2 style="font-size:15px;font-weight:800;">Punya Kode dari Sekolah? (Bulk Redeem)</h2>' +
              '<p class="muted" style="font-size:12.5px;margin-top:2px;">Coba kode demo <b class="mono" style="color:#d10000;">BLK-SMA8-2026</b> (atau buat batch baru di <a href="#/v2/pusat" style="text-decoration:underline;">Pusat Admin</a>).</p>' +
            '</div>' +
            '<form id="hub-bulk-form" class="flex gap-2" style="width:min(380px,100%);">' +
              '<input name="code" class="input mono" placeholder="BLK-XXXX-XXXX" style="text-transform:uppercase;">' +
              '<button type="submit" class="btn-primary">Tukar Kode</button>' +
            '</form>' +
          '</div>' +
        '</section>' +

        '<div class="flex flex-wrap items-end justify-between gap-2 mb-4">' +
          '<div><h2 class="section-title" style="font-size:21px;">Eksplorasi Potensimu</h2><p class="muted" style="font-size:13.5px;">Pilih instrumen yang ingin kamu coba secara interaktif.</p></div>' +
          '<span class="badge badge-slate">' + icon('sparkles', '', 13) + ' Kenali diri, bukan kompetisi</span>' +
        '</div>' +

        '<div class="grid-3 mb-6">' +
          s.siapAssessments.map(function (a) {
            var isGeo = a.slug === 'psycho-geometric';
            var latest = s.siapAttempts.find(function (at) { return at.assessmentSlug === a.slug; });
            return (
              '<article class="siap-card">' +
                '<div class="siap-card-art" style="background:' + a.bg + ';">' +
                  (isGeo
                    ? '<div class="flex gap-2">' + ['■:#4783C8', '▲:#DF2020', '▭:#D18637', '●:#439D8A', '〰:#8065CF'].map(function (pair) {
                        var p = pair.split(':');
                        return '<span class="geo-chip" style="color:' + p[1] + ';">' + p[0] + '</span>';
                      }).join('') + '</div>'
                    : '<div class="flex gap-2 flex-wrap" style="justify-content:center;padding:0 24px;">' + ['Aa', '∑', '◈', '⚡', '♪', '◎', '◉', '✿'].map(function (sym) {
                        return '<span class="geo-chip" style="width:40px;height:40px;font-size:15px;color:#7351A5;">' + sym + '</span>';
                      }).join('') + '</div>') +
                  '<span class="siap-art-tag" style="color:' + a.accent + ';">' + esc(a.badge) + '</span>' +
                '</div>' +
                '<div style="padding:20px;display:flex;flex-direction:column;flex:1;">' +
                  '<div class="flex items-start justify-between gap-2"><h3 style="font-size:18px;font-weight:800;">' + esc(a.title) + '</h3><span class="badge badge-green">Gratis</span></div>' +
                  '<p class="muted mt-2" style="font-size:13px;line-height:1.55;">' + esc(a.subtitle) + '</p>' +
                  '<p class="muted mt-3" style="font-size:12px;">' + a.questionCount + ' soal mode demo (asli: ' + a.fullQuestionCount + ') · ' + a.durationMinutes + ' menit</p>' +
                  '<div class="flex flex-col gap-2 mt-4" style="margin-top:auto;padding-top:16px;">' +
                    '<a href="#/tes/' + esc(a.slug) + '" class="btn-primary">' + icon('play', '', 14) + ' Mulai Tes Interaktif</a>' +
                    (latest ? '<a href="#/hasil/' + esc(latest.id) + '" class="btn-secondary btn-sm">Lihat Hasil Terakhir (' + (latest.isUnlocked ? 'Full' : 'Preview') + ')</a>' : '') +
                  '</div>' +
                '</div>' +
              '</article>'
            );
          }).join('') +

          '<article class="siap-card">' +
            '<div class="siap-card-art" style="background:#EAF1F8;">' +
              '<div style="width:110px;height:110px;border-radius:999px;background:rgba(255,255,255,0.85);border:1px solid #cbd5e1;display:grid;place-items:center;color:#6366f1;">' +
                icon('fingerprint', '', 62) +
              '</div>' +
              '<span class="siap-art-tag" style="color:#4b7199;">5 core kecerdasan</span>' +
            '</div>' +
            '<div style="padding:20px;display:flex;flex-direction:column;flex:1;">' +
              '<div class="flex items-start justify-between gap-2"><h3 style="font-size:18px;font-weight:800;">Super Finger</h3><span class="badge badge-amber">Promo</span></div>' +
              '<p class="muted mt-2" style="font-size:13px;line-height:1.55;">Kenali potensi dasar kecerdasan melalui simulasi teknologi pemindai sidik jari (MediaPipe + OpenCV).</p>' +
              '<p class="mt-3" style="font-size:13px;"><b style="color:#d10000;font-size:16px;">' + store.formatRupiah(s.siapPricing.superFingerPromo) + '</b> <span class="muted" style="text-decoration:line-through;font-size:12px;">' + store.formatRupiah(s.siapPricing.superFingerNormal) + '</span></p>' +
              '<div class="flex flex-col gap-2 mt-4" style="margin-top:auto;padding-top:16px;">' +
                '<a href="#/super-finger" class="btn-dark">' + icon('fingerprint', '', 15) + ' Coba Simulasi Scanner →</a>' +
              '</div>' +
            '</div>' +
          '</article>' +
        '</div>' +

        '<section class="card card-pad" style="background:linear-gradient(125deg,#101011,#261213);color:#fff;border:none;">' +
          '<div class="flex flex-wrap items-center justify-between gap-4">' +
            '<div style="max-width:600px;">' +
              '<span class="badge" style="background:rgba(209,0,0,0.3);color:#ff9494;">Arsitektur B2B2C</span>' +
              '<h2 style="font-size:22px;font-weight:900;margin-top:10px;">SIAP v2.1 Unified Portal</h2>' +
              '<p style="font-size:13.5px;color:#d4d4d8;line-height:1.6;margin-top:6px;">Coba ekosistem lengkap <b>Pusat Super Admin → Distributor → Sub-Distributor → Sekolah/Teacher → Peserta</b> dengan transfer token, paket unlimited 1 tahun, dan batch CSV.</p>' +
            '</div>' +
            '<div class="flex flex-wrap gap-2">' +
              '<a href="#/v2/login" class="btn-primary">Buka Login Terpadu</a>' +
              '<a href="#/v2/pusat" class="btn-secondary" style="background:rgba(255,255,255,0.08);color:#fff;border-color:rgba(255,255,255,0.2);">Pusat Admin</a>' +
              '<a href="#/v2/partner" class="btn-secondary" style="background:rgba(255,255,255,0.08);color:#fff;border-color:rgba(255,255,255,0.2);">Mitra / Dist</a>' +
            '</div>' +
          '</div>' +
        '</section>' +
        '<div class="dock-spacer"></div>' +
      '</main>';

    root.innerHTML = html;

    document.getElementById('hub-bulk-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var res = window.PreviewApp.SIAP.redeemBulkCode(e.target.code.value);
      store.toast(res.message, res.ok ? 'success' : 'error');
      if (res.ok) window.location.hash = '#/hasil';
    });
  };
})();
