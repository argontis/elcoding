/* ==========================================================
   Slawi Run Demo — Figma-Style Prototype HUD & Screen Map
   ========================================================== */
(function () {
  window.SlawiRunDemo = window.SlawiRunDemo || {};
  const U = window.SlawiRunDemo.Utils;
  const S = window.SlawiRunDemo.Store;

  const SCREEN_MAP = [
    {
      group: 'Halaman Peserta & Publik (9 Layar)',
      items: [
        { name: 'Beranda', desc: 'Hero, statistik, daftar event aktif & ditutup', route: '#/' },
        { name: 'Katalog Event', desc: 'Cari, filter lokasi/kategori & urutkan tanggal', route: '#/events' },
        { name: 'Detail Event', desc: 'Info lengkap, size chart, pilih kategori & kuota', route: '#/events/slawi-run-2026' },
        { name: 'Daftar Peserta Terbayar', desc: 'Pencarian publik peserta lunas + Lihat Kartu', route: '#/events/slawi-run-2026/paid-list' },
        { name: 'Checkout Pendaftaran', desc: 'Form KTP, BIB, ukuran kaos & tombol isi contoh', route: '#/checkout/slawi-run-2026/101' },
        { name: 'Pembayaran (3 Gateway)', desc: 'Manual+WA, Midtrans Snap & iPaymu simulator', route: '#/checkout/pending/INV-20260412-SLW009' },
        { name: 'E-Ticket & Kartu BIB', desc: 'Tiket visual, QR offline, cetak PDF & kirim email', route: '#/checkout/success/INV-20260410-SLW001' },
        { name: 'Notifikasi Tersimpan', desc: 'Modal daftar invoice dari lonceng navbar', action: 'open-notifications' },
      ],
    },
    {
      group: 'Panel Admin (10 Layar)',
      items: [
        { name: 'Login Admin', desc: 'Halaman autentikasi admin Slawi Run', route: '#/admin/login' },
        { name: 'Dashboard KPI', desc: 'Ringkasan metrik, pendaftar terbaru & export CSV/TXT', route: '#/admin/dashboard' },
        { name: 'Kelola Event', desc: 'Daftar event, progress slot & unduh rekapan', route: '#/admin/events' },
        { name: 'Form Tambah Event', desc: 'Kategori dinamis, diskon early bird & toggle', route: '#/admin/events/create' },
        { name: 'Data Pendaftar', desc: 'Pengelompokan per event & kategori', route: '#/admin/registrations' },
        { name: 'Detail & BIB Pendaftar', desc: 'Kartu identitas lengkap + pratinjau tiket', route: '#/admin/registrations/1' },
        { name: 'Tambah Pendaftar Manual', desc: 'Input peserta langsung status lunas', route: '#/admin/registrations/create' },
        { name: 'Verifikasi Pembayaran', desc: 'Antrean konfirmasi WA & verifikasi 1-klik', route: '#/admin/verification' },
        { name: 'Metode Pembayaran', desc: 'Atur nomor WhatsApp & CRUD rekening/QRIS', route: '#/admin/payment-methods' },
        { name: 'Monitor Racepack', desc: 'Simulasi scan QR, riwayat & konfirmasi ambil', route: '#/admin/racepack' },
      ],
    },
    {
      group: 'Pemulihan Sistem (System Error Recovery)',
      items: [
        { name: 'Kelola Email Permohonan Maaf', desc: 'Statistik token, kirim massal & regen kadaluarsa', route: '#/admin/apology-emails' },
        { name: 'Form Registrasi Ulang Peserta', desc: 'Token khusus dengan email terkunci & banner maaf', route: '#/reregister/slw-recovery-9a8b7c6d' },
      ],
    },
  ];

  let collapsed = false;
  let hotspotsOn = false;

  function detectMode(hash) {
    if (hash.startsWith('#/reregister') || hash.startsWith('#/admin/apology-emails')) return 'recovery';
    if (hash.startsWith('#/admin')) return 'admin';
    return 'public';
  }

  function renderHud(currentHash) {
    const hud = document.getElementById('proto-hud');
    if (!hud) return;
    const mode = detectMode(currentHash || '#/');

    if (collapsed) {
      hud.classList.add('collapsed');
      hud.innerHTML = `
        <span class="hud-dot"></span>
        <span class="text-xs font-semibold">Demo Slawi Run</span>
        <button type="button" class="hud-btn hud-btn-icon" id="hudExpandBtn" title="Perluas panel demo">▲</button>
      `;
      document.getElementById('hudExpandBtn')?.addEventListener('click', () => {
        collapsed = false;
        renderHud(window.location.hash || '#/');
      });
      return;
    }

    hud.classList.remove('collapsed');
    hud.innerHTML = `
      <div class="hud-brand">
        <span class="hud-dot"></span>
        <span>Demo</span>
      </div>
      <div class="hud-sep"></div>
      <div class="hud-seg">
        <button type="button" class="${mode === 'public' ? 'active' : ''}" data-hud-nav="#/">Peserta</button>
        <button type="button" class="${mode === 'admin' ? 'active' : ''}" data-hud-nav="#/admin/dashboard">Admin</button>
        <button type="button" class="${mode === 'recovery' ? 'active' : ''}" data-hud-nav="#/admin/apology-emails">Recovery</button>
      </div>
      <div class="hud-sep"></div>
      <button type="button" class="hud-btn" id="hudScreenMapBtn">
        <span>⊞</span>
        <span>Daftar Layar</span>
      </button>
      <button type="button" class="hud-btn ${hotspotsOn ? 'active' : ''}" id="hudHotspotBtn" title="Sorot elemen interaktif">
        <span>◎</span>
        <span>Hotspot</span>
      </button>
      <button type="button" class="hud-btn hud-btn-danger" id="hudResetBtn" title="Kembalikan data contoh">
        <span>↺</span>
        <span>Reset</span>
      </button>
      <button type="button" class="hud-btn hud-btn-icon" id="hudCollapseBtn" title="Perkecil panel">▼</button>
    `;

    hud.querySelectorAll('[data-hud-nav]').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.location.hash = btn.dataset.hudNav;
      });
    });

    document.getElementById('hudScreenMapBtn')?.addEventListener('click', openScreenMap);
    document.getElementById('hudHotspotBtn')?.addEventListener('click', () => {
      hotspotsOn = !hotspotsOn;
      document.body.classList.toggle('show-hotspots', hotspotsOn);
      renderHud(window.location.hash || '#/');
      U.showToast(hotspotsOn ? 'Sorotan hotspot interaktif aktif' : 'Sorotan hotspot dimatikan', 'info');
    });
    document.getElementById('hudResetBtn')?.addEventListener('click', () => {
      if (confirm('Reset semua data demo kembali ke data awal?')) {
        S.resetDemo();
        U.showToast('Data demo berhasil direset ke kondisi awal.', 'success');
        window.SlawiRunDemo.Router.dispatch();
      }
    });
    document.getElementById('hudCollapseBtn')?.addEventListener('click', () => {
      collapsed = true;
      renderHud(window.location.hash || '#/');
    });
  }

  function openScreenMap() {
    const dialog = document.getElementById('modal-screen-map');
    const body = document.getElementById('screenMapBody');
    if (!dialog || !body) return;
    const current = window.location.hash || '#/';

    body.innerHTML = SCREEN_MAP.map((grp) => `
      <div class="screen-map-group">
        <p class="screen-map-group-title">${U.escapeHtml(grp.group)}</p>
        <div class="screen-map-grid">
          ${grp.items.map((item) => `
            <button type="button" class="screen-map-item ${item.route === current ? 'current' : ''}"
              ${item.route ? `data-map-route="${U.escapeHtml(item.route)}"` : `data-map-action="${U.escapeHtml(item.action)}"`}>
              <span class="screen-map-name">
                <span>${U.escapeHtml(item.name)}</span>
                ${item.route === current ? '<span class="badge badge-green">Aktif</span>' : '<span style="color:var(--slate-400)">→</span>'}
              </span>
              <span class="screen-map-desc">${U.escapeHtml(item.desc)}</span>
            </button>
          `).join('')}
        </div>
      </div>
    `).join('');

    body.querySelectorAll('[data-map-route]').forEach((btn) => {
      btn.addEventListener('click', () => {
        dialog.close();
        window.location.hash = btn.dataset.mapRoute;
      });
    });
    body.querySelectorAll('[data-map-action="open-notifications"]').forEach((btn) => {
      btn.addEventListener('click', () => {
        dialog.close();
        window.SlawiRunDemo.App.openNotificationModal();
      });
    });

    if (typeof dialog.showModal === 'function') dialog.showModal();
  }

  window.SlawiRunDemo.HUD = {
    renderHud,
    openScreenMap,
  };
})();
