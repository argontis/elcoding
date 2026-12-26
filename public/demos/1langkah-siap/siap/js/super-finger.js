(function () {
  window.PreviewApp = window.PreviewApp || {};
  window.PreviewApp.SIAP = window.PreviewApp.SIAP || {};

  var FINGERS = [
    { key: 'thumb', label: 'Jempol', core: 'Action & Eksekusi' },
    { key: 'index', label: 'Telunjuk', core: 'Logika & Perencanaan' },
    { key: 'middle', label: 'Tengah', core: 'Kinestetik & Kontrol' },
    { key: 'ring', label: 'Manis', core: 'Auditori & Estetika' },
    { key: 'pinky', label: 'Kelingking', core: 'Visual & Intuisi' }
  ];

  var selectedFinger = 'thumb';

  function computeMetrics(fingerKey) {
    var seed = { thumb: 78, index: 84, middle: 71, ring: 88, pinky: 81 }[fingerKey] || 75;
    return {
      patternName: fingerKey === 'ring' || fingerKey === 'thumb' ? 'Whorl — Analitis & Fokus Tinggi' : 'Loop — Adaptif & Kolaboratif',
      density: Math.min(95, seed + 6),
      curvature: Math.min(94, seed - 4),
      symmetry: Math.min(96, seed + 9),
      sharpness: Math.min(96, seed + 2),
      cores: [
        { label: 'Eksekusi & Kepemimpinan', pct: fingerKey === 'thumb' ? 91 : 76, color: '#d10000' },
        { label: 'Logika & Perencanaan', pct: fingerKey === 'index' ? 93 : 82, color: '#2563eb' },
        { label: 'Kinestetik & Kontrol', pct: fingerKey === 'middle' ? 89 : 70, color: '#059669' },
        { label: 'Auditori & Estetika', pct: fingerKey === 'ring' ? 92 : 74, color: '#7c3aed' },
        { label: 'Visual & Intuisi', pct: fingerKey === 'pinky' ? 90 : 79, color: '#d97706' }
      ]
    };
  }

  window.PreviewApp.SIAP.renderSuperFinger = function (root) {
    var store = window.PreviewApp.store;
    var esc = store.escapeHtml;
    var icon = window.PreviewApp.icon;
    var s = store.getState();
    var res = s.superFingerResult;

    root.innerHTML =
      window.PreviewApp.SIAP.b2cHeader('super-finger') +
      '<main class="siap-container">' +
        store.callout('Super Finger Scanner Simulator', 'Di produksi menggunakan MediaPipe Hand Landmarker + OpenCV.js pada kamera HP. Di preview ini Anda dapat menyimulasikan pemindaian langsung dari desktop/mobile!') +

        '<section class="siap-hero mb-6" style="background:#eaf1f8;">' +
          '<div>' +
            '<span class="siap-hero-pill" style="color:#4b7199;">' + icon('fingerprint', '', 13) + ' Analisis Sidik Jari SIAP</span>' +
            '<h1>Setiap Sidik Jari<br>Punya Cerita.</h1>' +
            '<p style="font-size:14px;line-height:1.7;color:#475569;margin-top:10px;max-width:480px;">Pilih jari lalu klik <b>Mulai Pindai</b> untuk melihat animasi pemindaian ridge, metrik simetri, serta 5 core kecerdasan dasar.</p>' +
          '</div>' +
          '<div class="flex flex-wrap gap-2" style="justify-content:center;">' +
            FINGERS.map(function (f) {
              return '<button type="button" data-finger="' + f.key + '" class="' + (selectedFinger === f.key ? 'btn-primary btn-sm' : 'btn-secondary btn-sm') + '">' + f.label + '</button>';
            }).join('') +
          '</div>' +
        '</section>' +

        '<div class="grid-2">' +
          '<div class="card card-pad flex-col items-center gap-4">' +
            '<div class="sf-phone">' +
              '<div class="flex justify-between items-center mb-3" style="font-size:11px;color:#a1a1aa;">' +
                '<span>SUPER FINGER HUD</span>' +
                '<span id="sf-status-pill" class="badge badge-slate">Siap</span>' +
              '</div>' +
              '<div class="sf-screen' + (res ? ' done' : '') + '" id="sf-screen">' +
                '<div class="sf-laser"></div>' +
                icon('fingerprint', '', 120) +
              '</div>' +
              '<p id="sf-hint" style="font-size:12px;color:#d4d4d8;text-align:center;margin-top:14px;">Jari terpilih: <b>' + esc(FINGERS.find(function (f) { return f.key === selectedFinger; }).label) + '</b></p>' +
              '<button type="button" class="btn-primary mt-3" style="width:100%;" id="sf-scan-btn">' + icon('fingerprint', '', 16) + ' Mulai Pindai Sidik Jari</button>' +
            '</div>' +
          '</div>' +

          '<div class="card card-pad">' +
            '<h3 class="section-title mb-3" style="font-size:17px;">Hasil Analisis 5 Core Kecerdasan</h3>' +
            (res ? (
              '<div class="mb-4" style="padding:14px;border-radius:14px;background:#f0fdf4;border:1px solid #bbf7d0;">' +
                '<span class="badge badge-green">Pemindaian Berhasil</span>' +
                '<h4 style="font-size:16px;font-weight:800;margin-top:6px;">' + esc(res.patternName) + '</h4>' +
                '<p class="muted" style="font-size:12px;margin-top:2px;">Jari: ' + esc(res.fingerLabel) + ' · ' + esc(res.scannedAt) + '</p>' +
              '</div>' +
              '<div class="grid-4 mb-4">' +
                '<div style="padding:10px;border-radius:12px;background:#fafafa;text-align:center;"><b style="font-size:18px;">' + res.density + '%</b><div class="muted" style="font-size:10.5px;">Density</div></div>' +
                '<div style="padding:10px;border-radius:12px;background:#fafafa;text-align:center;"><b style="font-size:18px;">' + res.curvature + '%</b><div class="muted" style="font-size:10.5px;">Curvature</div></div>' +
                '<div style="padding:10px;border-radius:12px;background:#fafafa;text-align:center;"><b style="font-size:18px;">' + res.symmetry + '%</b><div class="muted" style="font-size:10.5px;">Symmetry</div></div>' +
                '<div style="padding:10px;border-radius:12px;background:#fafafa;text-align:center;"><b style="font-size:18px;">' + res.sharpness + '%</b><div class="muted" style="font-size:10.5px;">Sharpness</div></div>' +
              '</div>' +
              '<div class="flex-col gap-3">' +
                res.cores.map(function (c) {
                  return '<div><div class="flex justify-between" style="font-size:12.5px;margin-bottom:4px;"><b>' + esc(c.label) + '</b><span>' + c.pct + '%</span></div><div class="progress-track"><div class="progress-fill" style="width:' + c.pct + '%;background:' + c.color + ';"></div></div></div>';
                }).join('') +
              '</div>'
            ) : (
              '<div style="padding:36px 20px;text-align:center;color:#71717a;border:1px dashed #d4d4d8;border-radius:16px;">' +
                icon('fingerprint', '', 42) +
                '<p style="font-size:13.5px;margin-top:10px;">Belum ada hasil pemindaian. Tekan tombol <b>Mulai Pindai Sidik Jari</b> pada frame HP di sebelah kiri.</p>' +
              '</div>'
            )) +
          '</div>' +
        '</div>' +
        '<div class="dock-spacer"></div>' +
      '</main>';

    root.querySelectorAll('[data-finger]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        selectedFinger = btn.getAttribute('data-finger');
        window.PreviewApp.SIAP.renderSuperFinger(root);
      });
    });

    document.getElementById('sf-scan-btn').addEventListener('click', function () {
      var screen = document.getElementById('sf-screen');
      var pill = document.getElementById('sf-status-pill');
      var hint = document.getElementById('sf-hint');
      var btn = document.getElementById('sf-scan-btn');
      btn.disabled = true;
      screen.classList.remove('done');
      screen.classList.add('scanning');
      pill.textContent = 'Memindai…';
      hint.textContent = 'Mendeteksi pola ridge & menghitung metrik…';

      window.setTimeout(function () {
        var meta = FINGERS.find(function (f) { return f.key === selectedFinger; });
        var result = computeMetrics(selectedFinger);
        result.fingerLabel = meta.label + ' (' + meta.core + ')';
        result.scannedAt = store.getNowLabel();
        store.updateState(function (st) { st.superFingerResult = result; });
        store.addAudit('SIAP Super Finger', 'Simulasi pemindaian jari', result.fingerLabel);
        store.toast('Pemindaian Super Finger selesai!', 'success');
        window.PreviewApp.SIAP.renderSuperFinger(root);
      }, 1500);
    });
  };
})();
