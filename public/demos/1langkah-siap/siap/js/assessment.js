(function () {
  window.PreviewApp = window.PreviewApp || {};
  window.PreviewApp.SIAP = window.PreviewApp.SIAP || {};

  var currentRun = null;

  window.PreviewApp.SIAP.renderTest = function (root, slug) {
    var store = window.PreviewApp.store;
    var esc = store.escapeHtml;
    var icon = window.PreviewApp.icon;
    var s = store.getState();
    var assessment = s.siapAssessments.find(function (a) { return a.slug === slug; }) || s.siapAssessments[0];

    if (!currentRun || currentRun.slug !== assessment.slug) {
      currentRun = { slug: assessment.slug, index: 0, answers: {} };
    }

    var q = assessment.questions[currentRun.index];
    var total = assessment.questions.length;
    var pct = Math.round(((currentRun.index + 1) / total) * 100);
    var isGeo = assessment.slug === 'psycho-geometric';
    var chosen = currentRun.answers[currentRun.index];

    var optionsHtml = '';
    if (isGeo) {
      optionsHtml = '<div class="flex-col gap-2">' + q.options.map(function (opt) {
        var sel = chosen === opt.cat ? ' selected' : '';
        var catMeta = assessment.categories[opt.cat];
        return (
          '<button type="button" class="quiz-option' + sel + '" data-pick="' + esc(opt.cat) + '">' +
            '<span class="geo-chip" style="width:36px;height:36px;font-size:16px;color:' + catMeta.color + ';flex-shrink:0;">' + catMeta.symbol + '</span>' +
            '<span>' + esc(opt.label) + '</span>' +
          '</button>'
        );
      }).join('') + '</div>';
    } else {
      var labels = ['1 · Sangat Tidak', '2 · Kurang', '3 · Netral', '4 · Sesuai', '5 · Sangat Sesuai'];
      optionsHtml =
        '<p class="muted mb-3" style="font-size:12.5px;">Pilih seberapa sesuai pernyataan ini dengan dirimu:</p>' +
        '<div class="likert-row">' + [1, 2, 3, 4, 5].map(function (val, idx) {
          return '<button type="button" class="likert-btn' + (chosen === val ? ' selected' : '') + '" data-pick="' + val + '">' + labels[idx] + '</button>';
        }).join('') + '</div>';
    }

    root.innerHTML =
      window.PreviewApp.SIAP.b2cHeader('hub') +
      '<main class="siap-container" style="max-width:780px;">' +
        '<div class="mb-4"><a href="#/" class="btn-secondary btn-sm">' + icon('arrowLeft', '', 14) + ' Kembali ke Hub</a></div>' +
        store.callout('Interactive Assessment Engine', 'Skoring dihitung real-time di client-side. Selesai mengerjakan akan membuka Laporan Preview yang bisa di-unlock pakai kode sekolah BLK-SMA8-2026.') +
        '<div class="card card-pad">' +
          '<div class="flex flex-wrap items-center justify-between gap-2 mb-3">' +
            '<span class="badge badge-red">' + esc(assessment.title) + '</span>' +
            '<span class="muted" style="font-size:12.5px;">Pertanyaan ' + (currentRun.index + 1) + ' dari ' + total + '</span>' +
          '</div>' +
          '<div class="progress-track mb-4"><div class="progress-fill" style="width:' + pct + '%"></div></div>' +
          '<h2 style="font-size:20px;font-weight:800;line-height:1.4;margin-bottom:18px;">' + esc(q.text) + '</h2>' +
          optionsHtml +
          '<div class="flex justify-between items-center mt-6 pt-3" style="border-top:1px solid #f1f1f3;">' +
            '<button type="button" class="btn-secondary btn-sm" id="q-prev"' + (currentRun.index === 0 ? ' disabled style="opacity:0.5;"' : '') + '>Sebelumnya</button>' +
            (currentRun.index < total - 1
              ? '<button type="button" class="btn-primary btn-sm" id="q-next">Berikutnya ' + icon('arrowRight', '', 14) + '</button>'
              : '<button type="button" class="btn-primary" id="q-submit">Lihat Hasil Asesmen ' + icon('check', '', 15) + '</button>') +
          '</div>' +
        '</div>' +
        '<div class="dock-spacer"></div>' +
      '</main>';

    root.querySelectorAll('[data-pick]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var val = btn.getAttribute('data-pick');
        currentRun.answers[currentRun.index] = isGeo ? val : Number(val);
        window.PreviewApp.SIAP.renderTest(root, slug);
      });
    });

    var prevBtn = document.getElementById('q-prev');
    if (prevBtn) prevBtn.addEventListener('click', function () {
      if (currentRun.index > 0) { currentRun.index -= 1; window.PreviewApp.SIAP.renderTest(root, slug); }
    });

    var nextBtn = document.getElementById('q-next');
    if (nextBtn) nextBtn.addEventListener('click', function () {
      if (currentRun.answers[currentRun.index] === undefined) {
        store.toast('Pilih salah satu jawaban dulu ya.', 'error');
        return;
      }
      currentRun.index += 1;
      window.PreviewApp.SIAP.renderTest(root, slug);
    });

    var submitBtn = document.getElementById('q-submit');
    if (submitBtn) submitBtn.addEventListener('click', function () {
      if (currentRun.answers[currentRun.index] === undefined) {
        store.toast('Pilih jawaban terakhir sebelum mengirim.', 'error');
        return;
      }
      var scores = {};
      var keys = Object.keys(assessment.categories);
      keys.forEach(function (k) { scores[k] = 0; });

      if (isGeo) {
        Object.keys(currentRun.answers).forEach(function (idx) {
          var cat = currentRun.answers[idx];
          scores[cat] = (scores[cat] || 0) + 1;
        });
        keys.forEach(function (k) { scores[k] = Math.round((scores[k] / total) * 100); });
      } else {
        assessment.questions.forEach(function (question, idx) {
          scores[question.cat] = Math.round(((currentRun.answers[idx] || 3) / 5) * 100);
        });
      }

      var dominantKey = keys.reduce(function (best, k) {
        return (scores[k] || 0) >= (scores[best] || 0) ? k : best;
      }, keys[0]);

      var attemptId = 'ATT-' + Math.floor(2000 + Math.random() * 7999);
      store.updateState(function (st) {
        st.siapAttempts.unshift({
          id: attemptId,
          participantName: st.currentStudent.name,
          activationCode: st.activeParticipantCode,
          assessmentSlug: assessment.slug,
          assessmentTitle: assessment.title,
          completedAt: store.getNowLabel(),
          dominantKey: dominantKey,
          scores: scores,
          isUnlocked: false,
          sharedWithParticipant: true,
          partnerId: 'TCH-TMBU',
          source: 'b2c'
        });
      });
      store.addAudit('SIAP B2C', 'Menyelesaikan asesmen', assessment.title + ' → ' + dominantKey);
      currentRun = null;
      store.toast('Asesmen selesai! Menampilkan laporan Preview.', 'success');
      window.location.hash = '#/hasil/' + attemptId;
    });
  };

  function openCertificateModal(attempt, catMeta) {
    var store = window.PreviewApp.store;
    var esc = store.escapeHtml;
    var icon = window.PreviewApp.icon;
    var html =
      '<div class="cert-frame">' +
        '<p style="font-size:11px;font-weight:800;letter-spacing:0.2em;color:#d10000;text-transform:uppercase;">Sertifikat Digital Resmi — SIAP 1Langkah</p>' +
        '<h2 style="font-size:28px;font-weight:900;margin:14px 0 6px;">' + esc(attempt.participantName) + '</h2>' +
        '<p class="muted" style="font-size:13.5px;">telah menyelesaikan asesmen</p>' +
        '<h3 style="font-size:20px;font-weight:800;color:#18181b;margin:10px 0;">' + esc(attempt.assessmentTitle) + '</h3>' +
        '<div style="display:inline-flex;align-items:center;gap:8px;padding:8px 16px;border-radius:999px;background:' + catMeta.color + '18;color:' + catMeta.color + ';font-weight:800;font-size:14px;margin:10px 0;">' +
          esc(catMeta.symbol) + ' Profil Dominan: ' + esc(catMeta.name) +
        '</div>' +
        '<p class="muted mt-4" style="font-size:12px;">Tanggal: ' + esc(attempt.completedAt) + ' · ID: ' + esc(attempt.id) + '</p>' +
      '</div>';
    var foot = '<button type="button" class="btn-secondary" data-close-modal>Tutup</button><button type="button" class="btn-primary" id="print-cert-btn">' + icon('printer', '', 15) + ' Cetak / PDF</button>';
    var dlg = store.openModal('Sertifikat Digital', html, foot, true);
    dlg.querySelector('#print-cert-btn').addEventListener('click', function () { window.print(); });
  }

  window.PreviewApp.SIAP.renderResults = function (root, attemptId) {
    var store = window.PreviewApp.store;
    var esc = store.escapeHtml;
    var icon = window.PreviewApp.icon;
    var s = store.getState();
    var attempt = (attemptId ? s.siapAttempts.find(function (a) { return a.id === attemptId; }) : null) || s.siapAttempts[0];
    if (!attempt) {
      root.innerHTML = window.PreviewApp.SIAP.b2cHeader('hasil') + '<main class="siap-container"><div class="card card-pad">Belum ada hasil asesmen.</div></main>';
      return;
    }

    var assessment = s.siapAssessments.find(function (a) { return a.slug === attempt.assessmentSlug; }) || s.siapAssessments[0];
    var domMeta = assessment.categories[attempt.dominantKey] || Object.values(assessment.categories)[0];
    var scoreEntries = Object.keys(attempt.scores).map(function (k) {
      return { key: k, score: attempt.scores[k], meta: assessment.categories[k] };
    }).filter(function (x) { return x.meta; }).sort(function (a, b) { return b.score - a.score; });

    var deepContent =
      '<div class="grid-2">' +
        '<div style="padding:16px;border-radius:14px;background:#fafafa;border:1px solid #f1f1f3;"><h4 style="font-size:13.5px;font-weight:800;margin-bottom:6px;">Kekuatan Utama</h4><p class="muted" style="font-size:13px;line-height:1.6;">' + esc(domMeta.strengths || domMeta.description) + '</p></div>' +
        '<div style="padding:16px;border-radius:14px;background:#fafafa;border:1px solid #f1f1f3;"><h4 style="font-size:13.5px;font-weight:800;margin-bottom:6px;">Gaya Belajar &amp; Eksplorasi</h4><p class="muted" style="font-size:13px;line-height:1.6;">' + esc(domMeta.learningStyle || domMeta.description) + '</p></div>' +
        '<div style="padding:16px;border-radius:14px;background:#fafafa;border:1px solid #f1f1f3;"><h4 style="font-size:13.5px;font-weight:800;margin-bottom:6px;">Komunikasi</h4><p class="muted" style="font-size:13px;line-height:1.6;">' + esc(domMeta.communication || 'Seimbangkan pendekatan analitis, empati, dan praktik langsung.') + '</p></div>' +
        '<div style="padding:16px;border-radius:14px;background:#fafafa;border:1px solid #f1f1f3;"><h4 style="font-size:13.5px;font-weight:800;margin-bottom:6px;">Eksplorasi Karier</h4><p class="muted" style="font-size:13px;line-height:1.6;">' + esc(domMeta.career) + '</p></div>' +
      '</div>';

    root.innerHTML =
      window.PreviewApp.SIAP.b2cHeader('hasil') +
      '<main class="siap-container">' +
        store.callout('Preview vs. Full Report', 'Buka kunci laporan lengkap memakai kode sekolah BLK-SMA8-2026 atau promo SIAPEDUCREATIVEFEST2026 (simulasi checkout 50% off).') +
        '<div class="flex flex-wrap gap-2 mb-4">' +
          s.siapAttempts.map(function (a) {
            return '<a href="#/hasil/' + esc(a.id) + '" class="' + (a.id === attempt.id ? 'btn-primary btn-sm' : 'btn-secondary btn-sm') + '">' + esc(a.assessmentTitle) + ' (' + esc(a.participantName) + ')</a>';
          }).join('') +
        '</div>' +

        '<div class="card card-pad mb-4">' +
          '<div class="flex flex-wrap items-center justify-between gap-4">' +
            '<div class="flex items-center gap-4">' +
              '<div style="width:68px;height:68px;border-radius:20px;background:' + domMeta.color + '1a;color:' + domMeta.color + ';display:grid;place-items:center;font-size:30px;font-weight:900;">' + esc(domMeta.symbol) + '</div>' +
              '<div>' +
                '<span class="badge ' + (attempt.isUnlocked ? 'badge-green' : 'badge-amber') + '">' + (attempt.isUnlocked ? '✓ Hasil Lengkap Terbuka' : '🔒 Mode Preview') + '</span>' +
                '<h1 style="font-size:24px;font-weight:900;margin-top:6px;">' + esc(domMeta.name) + '</h1>' +
                '<p class="muted" style="font-size:13px;">' + esc(attempt.participantName) + ' · ' + esc(attempt.assessmentTitle) + ' · ' + esc(attempt.completedAt) + '</p>' +
              '</div>' +
            '</div>' +
            (attempt.isUnlocked
              ? '<button type="button" class="btn-dark" id="open-cert-btn">' + icon('award', '', 16) + ' Lihat Sertifikat</button>'
              : '<button type="button" class="btn-primary" id="unlock-demo-btn">' + icon('unlock', '', 16) + ' Buka Hasil Lengkap</button>') +
          '</div>' +
          '<p style="font-size:14px;line-height:1.7;color:#3f3f46;margin-top:16px;">' + esc(domMeta.description) + '</p>' +
        '</div>' +

        '<section class="card card-pad mb-4">' +
          '<h3 class="section-title mb-4" style="font-size:16px;">Distribusi Skor</h3>' +
          '<div class="flex-col gap-3">' +
            scoreEntries.map(function (entry) {
              return (
                '<div>' +
                  '<div class="flex justify-between" style="font-size:13px;margin-bottom:5px;">' +
                    '<span style="font-weight:700;"><span style="color:' + entry.meta.color + ';margin-right:6px;">' + esc(entry.meta.symbol) + '</span>' + esc(entry.meta.name) + '</span>' +
                    '<b>' + entry.score + '%</b>' +
                  '</div>' +
                  '<div class="progress-track" style="height:10px;"><div class="progress-fill" style="width:' + Math.max(4, entry.score) + '%;background:' + entry.meta.color + ';"></div></div>' +
                '</div>'
              );
            }).join('') +
          '</div>' +
        '</section>' +

        '<section class="card card-pad">' +
          '<h3 class="section-title mb-3" style="font-size:16px;">Analisis Mendalam &amp; Rekomendasi Karier</h3>' +
          (attempt.isUnlocked
            ? deepContent
            : '<div class="report-locked"><div class="report-locked-blur">' + deepContent + '</div>' +
              '<div class="report-locked-overlay">' +
                '<span class="stat-icon amber">' + icon('lock', '', 20) + '</span>' +
                '<b style="font-size:15px;">Laporan Lengkap Terkunci</b>' +
                '<p class="muted" style="font-size:12.5px;max-width:360px;">Tukar kode sekolah <b class="mono">BLK-SMA8-2026</b> atau lakukan simulasi unlock untuk membuka semua rekomendasi &amp; sertifikat.</p>' +
                '<form id="report-redeem-form" class="flex gap-2" style="width:min(360px,100%);">' +
                  '<input name="code" class="input mono" placeholder="BLK-SMA8-2026">' +
                  '<button type="submit" class="btn-primary btn-sm">Buka</button>' +
                '</form>' +
              '</div></div>') +
        '</section>' +
        '<div class="dock-spacer"></div>' +
      '</main>';

    var certBtn = document.getElementById('open-cert-btn');
    if (certBtn) certBtn.addEventListener('click', function () { openCertificateModal(attempt, domMeta); });

    var unlockBtn = document.getElementById('unlock-demo-btn');
    if (unlockBtn) unlockBtn.addEventListener('click', function () {
      var dlg = store.openModal(
        'Buka Hasil Lengkap — ' + attempt.assessmentTitle,
        '<div class="flex-col gap-3">' +
          '<div style="padding:14px;border-radius:14px;background:#fff8f8;border:1px solid #f1bcbc;">' +
            '<b style="font-size:14px;">Opsi 1: Checkout Instan (Promo SIAPEDUCREATIVEFEST2026)</b>' +
            '<p class="muted mt-2" style="font-size:12.5px;">Harga normal Rp150.000 → Harga spesial <b>Rp35.000</b> (50% off jadi Rp17.500).</p>' +
            '<button type="button" class="btn-primary btn-sm mt-3" id="sim-unlock-pay">Simulasi Bayar &amp; Buka</button>' +
          '</div>' +
          '<form id="modal-redeem-form" class="flex-col gap-2" style="padding:14px;border-radius:14px;background:#fafafa;border:1px solid #e4e4e7;">' +
            '<b style="font-size:14px;">Opsi 2: Kode Bulk Sekolah</b>' +
            '<div class="flex gap-2"><input name="code" class="input mono" placeholder="BLK-SMA8-2026"><button type="submit" class="btn-dark btn-sm">Redeem</button></div>' +
          '</form>' +
        '</div>'
      );
      dlg.querySelector('#sim-unlock-pay').addEventListener('click', function () {
        store.updateState(function (st) {
          var a = st.siapAttempts.find(function (x) { return x.id === attempt.id; });
          if (a) a.isUnlocked = true;
        });
        store.addAudit('SIAP B2C', 'Simulasi unlock report', attempt.id);
        dlg.close();
        store.toast('Laporan lengkap & sertifikat terbuka!', 'success');
        window.PreviewApp.SIAP.renderResults(root, attempt.id);
      });
      dlg.querySelector('#modal-redeem-form').addEventListener('submit', function (e) {
        e.preventDefault();
        var res = window.PreviewApp.SIAP.redeemBulkCode(e.target.code.value, attempt.id);
        store.toast(res.message, res.ok ? 'success' : 'error');
        if (res.ok) { dlg.close(); window.PreviewApp.SIAP.renderResults(root, attempt.id); }
      });
    });

    var redeemForm = document.getElementById('report-redeem-form');
    if (redeemForm) redeemForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var res = window.PreviewApp.SIAP.redeemBulkCode(e.target.code.value, attempt.id);
      store.toast(res.message, res.ok ? 'success' : 'error');
      if (res.ok) window.PreviewApp.SIAP.renderResults(root, attempt.id);
    });
  };
})();
