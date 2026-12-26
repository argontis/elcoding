/* ==========================================================
   Slawi Run Demo — Admin Panel Screens
   ========================================================== */
(function () {
  window.SlawiRunDemo = window.SlawiRunDemo || {};
  const U = window.SlawiRunDemo.Utils;
  const S = window.SlawiRunDemo.Store;
  const Pub = window.SlawiRunDemo.PublicViews;

  function renderAdminShell(title, contentHtml, activeKey) {
    const pendingVerify = S.getPendingVerificationCount();
    const admin = S.getState().admin;
    const todayStr = U.formatDateID(new Date().toISOString());

    return `
      <div class="admin-shell">
        <div id="adminSidebarOverlay" class="admin-sidebar-overlay hidden"></div>
        <aside id="adminSidebar" class="admin-sidebar">
          <div class="admin-sidebar-head">
            <div class="admin-sidebar-brand">
              <img src="assets/logo.jpeg" alt="Slawi Run">
              <div>
                <p class="font-display font-bold" style="color:var(--primary-400);line-height:1.1">Slawi Run</p>
                <p class="text-xs" style="color:var(--slate-400)">Panel Admin</p>
              </div>
            </div>
            <button type="button" id="adminSidebarClose" class="btn btn-ghost btn-sm admin-sidebar-close" style="color:var(--slate-300)">✕</button>
          </div>

          <nav class="admin-sidebar-nav">
            <a href="#/admin/dashboard" class="admin-nav-link ${activeKey === 'dashboard' ? 'active' : ''}">
              <svg class="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 5a1 1 0 011-1h4a1 1 0 011 1v5a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM14 5a1 1 0 011-1h4a1 1 0 011 1v2a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 15a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1v-4zM14 13a1 1 0 011-1h4a1 1 0 011 1v6a1 1 0 01-1 1h-4a1 1 0 01-1-1v-6z"/></svg>
              <span>Dashboard</span>
            </a>
            <a href="#/admin/events" class="admin-nav-link ${activeKey === 'events' ? 'active' : ''}">
              <svg class="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
              <span>Event</span>
            </a>
            <a href="#/admin/registrations" class="admin-nav-link ${activeKey === 'registrations' ? 'active' : ''}">
              <svg class="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
              <span>Pendaftar</span>
            </a>
            <a href="#/admin/verification" class="admin-nav-link ${activeKey === 'verification' ? 'active' : ''}" data-hotspot>
              <svg class="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
              <span>Verifikasi Pembayaran</span>
              <span class="admin-nav-badge" id="sidebarVerifyBadge">${pendingVerify}</span>
            </a>
            <a href="#/admin/payment-methods" class="admin-nav-link ${activeKey === 'payment-methods' ? 'active' : ''}">
              <svg class="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
              <span>Metode Pembayaran</span>
            </a>
            <a href="#/admin/apology-emails" class="admin-nav-link ${activeKey === 'apology' ? 'active' : ''}">
              <svg class="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
              <span>Email Permohonan Maaf</span>
            </a>
            <a href="#/admin/racepack" class="admin-nav-link ${activeKey === 'racepack' ? 'active' : ''}" data-hotspot>
              <svg class="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z"/></svg>
              <span>Monitor Racepack</span>
            </a>
          </nav>

          <div class="admin-sidebar-foot">
            <div class="flex items-center gap-3 mb-3">
              <div class="admin-avatar">${U.escapeHtml((admin.name || 'A')[0])}</div>
              <div class="min-w-0">
                <p class="text-sm font-semibold truncate">${U.escapeHtml(admin.name)}</p>
                <p class="text-xs truncate" style="color:var(--slate-400)">${U.escapeHtml(admin.email)}</p>
              </div>
            </div>
            <button type="button" id="adminLogoutBtn" class="admin-nav-link w-full" style="border:none;background:transparent;text-align:left;padding:.45rem .5rem">
              Keluar
            </button>
            <a href="#/" class="text-xs" style="color:var(--slate-400);display:block;padding:.35rem .5rem">Lihat Situs &rarr;</a>
          </div>
        </aside>

        <div class="admin-content-col">
          <header class="admin-topbar">
            <div class="flex items-center gap-3 min-w-0">
              <button type="button" id="adminMobileBtn" class="btn btn-ghost btn-sm admin-mobile-btn" aria-label="Buka menu admin">
                <svg class="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/></svg>
              </button>
              <h1 class="font-display font-bold text-xl truncate" style="color:var(--slate-800)">${U.escapeHtml(title)}</h1>
            </div>
            <div class="text-sm text-subtle flex-shrink-0">${todayStr}</div>
          </header>

          <main class="admin-main">${contentHtml}</main>
        </div>
      </div>
    `;
  }

  function bindAdminShellEvents() {
    const sidebar = document.getElementById('adminSidebar');
    const overlay = document.getElementById('adminSidebarOverlay');
    const openBtn = document.getElementById('adminMobileBtn');
    const closeBtn = document.getElementById('adminSidebarClose');

    function close() {
      sidebar?.classList.remove('open');
      overlay?.classList.add('hidden');
    }
    openBtn?.addEventListener('click', () => {
      sidebar?.classList.add('open');
      overlay?.classList.remove('hidden');
    });
    closeBtn?.addEventListener('click', close);
    overlay?.addEventListener('click', close);
    sidebar?.querySelectorAll('a').forEach((a) => a.addEventListener('click', close));

    document.getElementById('adminLogoutBtn')?.addEventListener('click', () => {
      S.setAdminLoggedIn(false);
      U.showToast('Berhasil keluar dari panel admin (demo).', 'info');
      window.location.hash = '#/admin/login';
    });
  }

  // Export CSV / TXT helpers
  function exportRegistrationsCsv(rows, filename) {
    const header = ['Invoice', 'Nama Peserta', 'Nickname BIB', 'No KTP', 'Email', 'No HP', 'Event', 'Kategori', 'Ukuran Kaos', 'Gol Darah', 'Total', 'Status', 'Racepack'];
    const lines = [header.map(U.csvCell).join(',')];
    rows.forEach((r) => {
      const ev = S.getEventById(r.event_id);
      const cat = S.getCategory(ev, r.event_category_id);
      lines.push([
        r.invoice_number, r.nama_peserta, r.nickname, r.no_ktp, r.email, r.phone,
        ev ? ev.title : '-', cat ? cat.name : '-', r.ukuran_kaos, r.golongan_darah,
        r.total, r.payment_status, r.is_taken ? 'Sudah Diambil' : 'Belum Diambil',
      ].map(U.csvCell).join(','));
    });
    U.downloadFile(filename, '\uFEFF' + lines.join('\r\n'), 'text/csv;charset=utf-8;');
    U.showToast(`File ${filename} berhasil diunduh (${rows.length} baris).`, 'success');
  }

  function exportPaidCustomersTxt() {
    const paid = S.getState().registrations.filter((r) => r.payment_status === 'paid');
    const lines = paid.map((r, i) => {
      const ev = S.getEventById(r.event_id);
      const cat = S.getCategory(ev, r.event_category_id);
      return `${i + 1}. ${r.nama_peserta} | BIB: ${r.nickname} | ${ev ? ev.title : '-'} (${cat ? cat.name : '-'}) | Kaos: ${r.ukuran_kaos} | WA: ${r.phone}`;
    });
    U.downloadFile('pelanggan-lunas-slawi-run.txt', lines.join('\r\n'), 'text/plain;charset=utf-8;');
    U.showToast(`Daftar pelanggan lunas (TXT) diunduh (${paid.length} peserta).`, 'success');
  }

  // ========================================================
  // 1. ADMIN LOGIN (#/admin/login)
  // ========================================================
  function renderLogin(root) {
    root.innerHTML = `
      <div class="admin-login-page">
        <div class="admin-login-box">
          <div class="text-center mb-6">
            <div class="admin-login-logo">
              <img src="assets/logo.jpeg" alt="Slawi Run">
            </div>
            <h1 class="font-display text-2xl font-bold" style="color:#fff">Slawi Run Admin</h1>
            <p class="text-sm mt-1" style="color:var(--slate-400)">Masuk ke panel administrasi</p>
          </div>
          <div class="admin-login-card">
            <div class="alert alert-info mb-4" style="font-size:.78rem">
              <span>ℹ</span>
              <span>Mode Demo: kredensial sudah terisi otomatis, langsung klik tombol masuk.</span>
            </div>
            <form id="adminLoginForm" class="flex flex-col gap-4">
              <div class="form-group">
                <label class="form-label">Email Admin</label>
                <input type="email" name="email" class="form-input" value="admin@slawirun.id" required>
              </div>
              <div class="form-group">
                <label class="form-label">Kata Sandi</label>
                <input type="password" name="password" class="form-input" value="slawirun2026" required>
              </div>
              <label class="flex items-center gap-2 text-sm text-muted" style="cursor:pointer">
                <input type="checkbox" class="form-checkbox" checked>
                <span>Ingat saya</span>
              </label>
              <button type="submit" class="btn btn-primary btn-lg btn-block" data-hotspot>
                Masuk ke Dashboard
              </button>
            </form>
            <p class="text-center text-xs text-subtle mt-6">Slawi Run &bull; Demo Statis Interaktif</p>
          </div>
          <p class="text-center mt-4"><a href="#/" class="text-sm" style="color:var(--slate-400)">&larr; Kembali ke situs</a></p>
        </div>
      </div>
    `;
    document.title = 'Login Admin – Slawi Run';

    document.getElementById('adminLoginForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = e.currentTarget.email.value;
      S.setAdminLoggedIn(true, email);
      U.showToast('Selamat datang di Dashboard Admin Slawi Run!', 'success');
      window.location.hash = '#/admin/dashboard';
    });
  }

  // ========================================================
  // 2. DASHBOARD (#/admin/dashboard)
  // ========================================================
  function renderDashboard(root) {
    const stats = S.getDashboardStats();
    const recent = S.getState().registrations.slice(0, 8);

    const content = `
      <div class="kpi-grid-5">
        <div class="kpi-card"><p class="kpi-label">Total Event</p><p class="kpi-value">${stats.total_events}</p></div>
        <div class="kpi-card"><p class="kpi-label">Event Aktif</p><p class="kpi-value text-primary">${stats.active_events}</p></div>
        <div class="kpi-card"><p class="kpi-label">Total Pendaftar</p><p class="kpi-value">${U.formatNumber(stats.total_registrations)}</p></div>
        <div class="kpi-card"><p class="kpi-label">Pembayaran Lunas</p><p class="kpi-value text-green">${U.formatNumber(stats.paid_registrations)}</p></div>
        <div class="kpi-card"><p class="kpi-label">Total Pendapatan</p><p class="kpi-value text-accent" style="font-size:1.25rem">${U.formatRupiah(stats.total_revenue)}</p></div>
      </div>

      <div class="flex flex-wrap gap-3 mb-6">
        <a href="#/admin/events/create" class="btn btn-primary" data-hotspot>+ Tambah Event</a>
        <button type="button" id="btnExportAllCsv" class="btn btn-outline">Export CSV</button>
        <button type="button" id="btnExportPaidCsv" class="btn btn-outline">Export Pelanggan Lunas</button>
        <button type="button" id="btnExportPaidTxt" class="btn btn-outline">Export Pelanggan Lunas (TXT)</button>
      </div>

      <div class="card" style="overflow:hidden">
        <div class="flex items-center justify-between" style="padding:1rem 1.35rem;border-bottom:1px solid var(--gray-100)">
          <h2 class="font-display font-bold" style="color:var(--slate-800)">Pendaftar Terbaru</h2>
          <a href="#/admin/registrations" class="text-sm font-semibold text-primary">Lihat Semua &rarr;</a>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>BIB</th>
                <th>Nama</th>
                <th>Event</th>
                <th>Kategori</th>
                <th>Total</th>
                <th>Status</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              ${recent.map((r) => {
                const ev = S.getEventById(r.event_id);
                const cat = S.getCategory(ev, r.event_category_id);
                return `
                  <tr>
                    <td class="font-mono font-bold text-primary">${U.escapeHtml(r.nickname)}</td>
                    <td class="font-semibold">${U.escapeHtml(r.nama_peserta)}</td>
                    <td class="text-muted">${U.escapeHtml(ev ? ev.title : '-')}</td>
                    <td class="text-muted">${U.escapeHtml(cat ? cat.name : '-')}</td>
                    <td class="font-semibold">${U.formatRupiah(r.total)}</td>
                    <td>${U.statusBadge(r.payment_status)}</td>
                    <td><a href="#/admin/registrations/${r.id}" class="btn btn-blue-soft btn-sm">Detail</a></td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;

    root.innerHTML = renderAdminShell('Dashboard', content, 'dashboard');
    bindAdminShellEvents();
    document.title = 'Dashboard – Slawi Run Admin';

    document.getElementById('btnExportAllCsv')?.addEventListener('click', () => {
      exportRegistrationsCsv(S.getState().registrations, 'semua-pendaftar-slawi-run.csv');
    });
    document.getElementById('btnExportPaidCsv')?.addEventListener('click', () => {
      const paid = S.getState().registrations.filter((r) => r.payment_status === 'paid');
      exportRegistrationsCsv(paid, 'pelanggan-lunas-slawi-run.csv');
    });
    document.getElementById('btnExportPaidTxt')?.addEventListener('click', exportPaidCustomersTxt);
  }

  // ========================================================
  // 3. EVENTS LIST (#/admin/events)
  // ========================================================
  function renderEvents(root) {
    const events = S.getEvents();
    const content = `
      <div class="flex justify-between items-center mb-6">
        <p class="text-sm text-muted">Kelola seluruh event lari, kuota kategori, dan jadwal Early Bird.</p>
        <a href="#/admin/events/create" class="btn btn-primary" data-hotspot>+ Tambah Event</a>
      </div>

      <div class="card" style="overflow:hidden">
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Event</th>
                <th>Tanggal</th>
                <th>Lokasi</th>
                <th>Peserta</th>
                <th>Early Bird</th>
                <th>Status</th>
                <th>Edit</th>
                <th>Rekapan</th>
              </tr>
            </thead>
            <tbody>
              ${events.map((ev) => {
                const pct = U.getSlotPercent(ev);
                const eb = U.isEarlyBirdActive(ev);
                const regCount = S.getState().registrations.filter((r) => Number(r.event_id) === Number(ev.id)).length;
                return `
                  <tr>
                    <td>
                      <div class="flex items-center gap-3">
                        <img src="${U.escapeHtml(ev.image)}" alt="${U.escapeHtml(ev.title)}" style="width:48px;height:48px;border-radius:var(--radius-md);object-fit:cover;flex-shrink:0">
                        <div>
                          <p class="font-semibold">${U.escapeHtml(ev.title)}</p>
                          <p class="text-xs text-subtle">${ev.categories.length} kategori &bull; ${regCount} data baru</p>
                        </div>
                      </div>
                    </td>
                    <td class="text-muted">${U.formatDateID(ev.date)}</td>
                    <td class="text-muted">${U.escapeHtml(ev.location)}</td>
                    <td>
                      <p class="font-semibold text-xs mb-1">${U.formatNumber(ev.registered)}/${U.formatNumber(ev.slots)}</p>
                      <div class="progress-track" style="width:88px"><div class="progress-fill ${pct >= 90 ? 'warn' : ''}" style="width:${Math.min(pct, 100)}%"></div></div>
                    </td>
                    <td>
                      ${ev.early_bird_until
                        ? `<span class="badge ${eb ? 'badge-yellow' : 'badge-gray'}">${eb ? 'Aktif' : 'Berakhir'}</span><p class="text-xs text-subtle mt-1">${U.formatDateID(ev.early_bird_until)}</p>`
                        : '<span class="text-subtle">–</span>'}
                    </td>
                    <td><span class="badge ${ev.is_active ? 'badge-green' : 'badge-red'}">${ev.is_active ? 'Aktif' : 'Nonaktif'}</span></td>
                    <td>
                      <div class="flex gap-2">
                        <a href="#/admin/events/${ev.id}/edit" class="btn btn-blue-soft btn-sm">Edit</a>
                        <button type="button" class="btn btn-danger-soft btn-sm" data-del-event="${ev.id}">Hapus</button>
                      </div>
                    </td>
                    <td>
                      <button type="button" class="btn btn-outline btn-sm" data-recap-event="${ev.id}">Unduh CSV</button>
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;

    root.innerHTML = renderAdminShell('Kelola Event', content, 'events');
    bindAdminShellEvents();
    document.title = 'Kelola Event – Slawi Run Admin';

    root.querySelectorAll('[data-del-event]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (confirm('Hapus event ini dari demo?')) {
          S.deleteEvent(btn.dataset.delEvent);
          U.showToast('Event dihapus.', 'info');
          renderEvents(root);
        }
      });
    });

    root.querySelectorAll('[data-recap-event]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const ev = S.getEventById(btn.dataset.recapEvent);
        const rows = S.getState().registrations.filter((r) => Number(r.event_id) === Number(btn.dataset.recapEvent));
        exportRegistrationsCsv(rows, `rekapan-${ev ? ev.slug : 'event'}.csv`);
      });
    });
  }

  // ========================================================
  // 4. EVENT CREATE / EDIT FORM (#/admin/events/create | :id/edit)
  // ========================================================
  function renderEventForm(root, eventId) {
    const existing = eventId ? S.getEventById(eventId) : null;
    const cats = existing ? existing.categories : [{ id: '', name: '5K Fun Run', normal_price: 150000, limit: 200 }];
    const hls = existing && existing.highlights.length ? existing.highlights : ['Medali finisher eksklusif', 'Jersey official event'];

    const ebValue = existing && existing.early_bird_until
      ? new Date(existing.early_bird_until).toISOString().slice(0, 16)
      : '';

    const content = `
      <div style="max-width:54rem">
        <a href="#/admin/events" class="back-link">&larr; Kembali ke Kelola Event</a>
        <form id="eventForm" class="flex flex-col gap-6">
          <div class="card card-pad">
            <h2 class="font-display font-bold text-lg mb-4">Informasi Dasar</h2>
            <div class="form-grid-2">
              <div class="form-group col-span-2">
                <label class="form-label">Judul Event *</label>
                <input type="text" name="title" class="form-input" value="${U.escapeHtml(existing ? existing.title : '')}" placeholder="Contoh: Tegal Coastal Run 2026" required>
              </div>
              <div class="form-group">
                <label class="form-label">Kota / Lokasi *</label>
                <input type="text" name="location" class="form-input" value="${U.escapeHtml(existing ? existing.location : '')}" placeholder="Slawi, Kab. Tegal" required>
              </div>
              <div class="form-group">
                <label class="form-label">Venue *</label>
                <input type="text" name="venue" class="form-input" value="${U.escapeHtml(existing ? existing.venue : '')}" placeholder="Alun-Alun Hanggawana" required>
              </div>
              <div class="form-group">
                <label class="form-label">Tanggal *</label>
                <input type="date" name="date" class="form-input" value="${U.escapeHtml(existing ? existing.date : '2026-10-25')}" required>
              </div>
              <div class="form-group">
                <label class="form-label">Waktu *</label>
                <input type="text" name="time" class="form-input" value="${U.escapeHtml(existing ? existing.time : '05:30 WIB')}" required>
              </div>
              <div class="form-group">
                <label class="form-label">Total Slot Peserta *</label>
                <input type="number" name="slots" class="form-input" min="1" value="${existing ? existing.slots : 1000}" required>
              </div>
              <div class="form-group">
                <label class="form-label">Early Bird Berakhir</label>
                <input type="datetime-local" name="early_bird_until" class="form-input" value="${U.escapeHtml(ebValue)}">
                <span class="form-help">Harga early bird dihitung otomatis = harga normal − 10%.</span>
              </div>
              <div class="form-group col-span-2">
                <label class="form-label">Deskripsi *</label>
                <textarea name="description" class="form-textarea" required placeholder="Ceritakan pengalaman seru event ini...">${U.escapeHtml(existing ? existing.description : '')}</textarea>
              </div>
            </div>
          </div>

          <div class="card card-pad">
            <div class="flex items-center justify-between mb-3">
              <h2 class="font-display font-bold text-lg">Kategori &amp; Harga</h2>
              <button type="button" id="btnAddCatRow" class="btn btn-primary-soft btn-sm">+ Tambah</button>
            </div>
            <div id="catRows" class="flex flex-col gap-3">
              ${cats.map((c) => categoryRowHtml(c)).join('')}
            </div>
          </div>

          <div class="card card-pad">
            <div class="flex items-center justify-between mb-3">
              <h2 class="font-display font-bold text-lg">Keuntungan Peserta</h2>
              <button type="button" id="btnAddHlRow" class="btn btn-primary-soft btn-sm">+ Tambah</button>
            </div>
            <div id="hlRows" class="flex flex-col gap-2">
              ${hls.map((h) => highlightRowHtml(h)).join('')}
            </div>
          </div>

          <div class="card card-pad">
            <h2 class="font-display font-bold text-lg mb-4">Pengaturan Tambahan</h2>
            <div class="flex flex-wrap gap-6">
              <label class="flex items-center gap-2 text-sm"><input type="checkbox" name="is_active" class="form-checkbox" ${!existing || existing.is_active ? 'checked' : ''}> Event Aktif</label>
              <label class="flex items-center gap-2 text-sm"><input type="checkbox" name="is_virtual" class="form-checkbox" ${existing && existing.is_virtual ? 'checked' : ''}> Virtual Run</label>
              <label class="flex items-center gap-2 text-sm"><input type="checkbox" name="is_beginner" class="form-checkbox" ${existing && existing.is_beginner ? 'checked' : ''}> Ramah Pemula</label>
              <label class="flex items-center gap-2 text-sm"><input type="checkbox" name="has_medal" class="form-checkbox" ${!existing || existing.has_medal ? 'checked' : ''}> Ada Medali</label>
              <label class="flex items-center gap-2 text-sm"><input type="checkbox" name="is_weekend" class="form-checkbox" ${existing && existing.is_weekend ? 'checked' : ''}> Akhir Pekan</label>
            </div>
          </div>

          <div class="flex gap-3">
            <button type="submit" class="btn btn-primary btn-lg">${existing ? 'Simpan Perubahan' : 'Buat Event'}</button>
            <a href="#/admin/events" class="btn btn-outline btn-lg">Batal</a>
          </div>
        </form>
      </div>
    `;

    root.innerHTML = renderAdminShell(existing ? 'Edit Event' : 'Tambah Event', content, 'events');
    bindAdminShellEvents();
    document.title = `${existing ? 'Edit' : 'Tambah'} Event – Slawi Run Admin`;

    function categoryRowHtml(c) {
      return `
        <div class="dynamic-row" data-cat-row>
          <input type="hidden" data-f="id" value="${U.escapeHtml(c.id || '')}">
          <input type="hidden" data-f="base_count" value="${U.escapeHtml(c.base_count || 0)}">
          <input type="text" data-f="name" class="form-input form-input-sm grow" value="${U.escapeHtml(c.name || '')}" placeholder="Nama kategori (cth: 10K)" required>
          <input type="number" data-f="normal_price" class="form-input form-input-sm" style="width:140px" value="${U.escapeHtml(c.normal_price || '')}" placeholder="Harga (Rp)" min="0" required>
          <input type="number" data-f="limit" class="form-input form-input-sm" style="width:110px" value="${U.escapeHtml(c.limit || 200)}" placeholder="Kuota" min="1" required>
          <button type="button" class="btn btn-danger-soft btn-sm" data-rm-row>✕</button>
        </div>
      `;
    }

    function highlightRowHtml(val) {
      return `
        <div class="dynamic-row" data-hl-row>
          <input type="text" data-f="highlight" class="form-input form-input-sm grow" value="${U.escapeHtml(val || '')}" placeholder="cth: E-sertifikat digital">
          <button type="button" class="btn btn-danger-soft btn-sm" data-rm-row>✕</button>
        </div>
      `;
    }

    const catBox = document.getElementById('catRows');
    const hlBox = document.getElementById('hlRows');

    function bindRemove(container) {
      container.querySelectorAll('[data-rm-row]').forEach((b) => {
        b.onclick = () => b.closest('.dynamic-row')?.remove();
      });
    }
    bindRemove(catBox);
    bindRemove(hlBox);

    document.getElementById('btnAddCatRow')?.addEventListener('click', () => {
      catBox.insertAdjacentHTML('beforeend', categoryRowHtml({ name: '', normal_price: 200000, limit: 200 }));
      bindRemove(catBox);
    });
    document.getElementById('btnAddHlRow')?.addEventListener('click', () => {
      hlBox.insertAdjacentHTML('beforeend', highlightRowHtml(''));
      bindRemove(hlBox);
    });

    document.getElementById('eventForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const f = e.currentTarget;
      const categories = [...catBox.querySelectorAll('[data-cat-row]')].map((row) => ({
        id: row.querySelector('[data-f="id"]').value,
        base_count: row.querySelector('[data-f="base_count"]').value,
        name: row.querySelector('[data-f="name"]').value,
        normal_price: row.querySelector('[data-f="normal_price"]').value,
        limit: row.querySelector('[data-f="limit"]').value,
      }));
      const highlights = [...hlBox.querySelectorAll('[data-hl-row]')].map((row) =>
        row.querySelector('[data-f="highlight"]').value
      );
      if (categories.length === 0) {
        U.showToast('Minimal tambahkan 1 kategori event.', 'warning');
        return;
      }
      S.saveEvent({
        id: existing ? existing.id : null,
        title: f.title.value,
        location: f.location.value,
        venue: f.venue.value,
        date: f.date.value,
        time: f.time.value,
        slots: f.slots.value,
        early_bird_until: f.early_bird_until.value,
        description: f.description.value,
        is_active: f.is_active.checked,
        is_virtual: f.is_virtual.checked,
        is_beginner: f.is_beginner.checked,
        has_medal: f.has_medal.checked,
        is_weekend: f.is_weekend.checked,
        categories,
        highlights,
      });
      U.showToast(existing ? 'Perubahan event disimpan!' : 'Event baru berhasil dibuat!', 'success');
      window.location.hash = '#/admin/events';
    });
  }

  // ========================================================
  // 5. REGISTRATIONS INDEX (#/admin/registrations)
  // ========================================================
  function renderRegistrationsIndex(root) {
    const events = S.getEvents();
    const allRegs = S.getState().registrations;

    const content = `
      <div class="flex flex-wrap items-center justify-between gap-3 mb-6">
        <p class="text-sm text-muted">Ringkasan pendaftar yang dikelompokkan berdasarkan event dan kategori.</p>
        <a href="#/admin/registrations/create" class="btn btn-primary">+ Tambah Pendaftar</a>
      </div>

      <div class="flex flex-col gap-6">
        ${events.map((ev) => {
          const evRegs = allRegs.filter((r) => Number(r.event_id) === Number(ev.id));
          return `
            <div class="card" style="overflow:hidden">
              <div class="reg-event-head">
                <div>
                  <h2 class="font-display font-bold text-lg">${U.escapeHtml(ev.title)}</h2>
                  <p class="text-xs text-muted mt-1">${U.formatDateID(ev.date)} &bull; ${U.escapeHtml(ev.location)}</p>
                </div>
                <span class="badge badge-blue" style="font-size:.8rem;padding:.35rem .8rem">${evRegs.length} Pendaftar</span>
              </div>
              <div>
                ${ev.categories.map((cat) => {
                  const catRegs = evRegs.filter((r) => Number(r.event_category_id) === Number(cat.id));
                  const latest = catRegs.slice(0, 3);
                  return `
                    <div class="reg-cat-row">
                      <div class="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <h3 class="font-semibold">${U.escapeHtml(cat.name)}</h3>
                          <p class="text-xs text-muted mt-1">${catRegs.length} Pendaftar &bull; ${U.formatRupiah(cat.normal_price)}</p>
                        </div>
                        <div class="flex gap-2">
                          ${catRegs.length > 0 ? `
                            <a href="#/admin/registrations/category/${ev.id}/${cat.id}" class="btn btn-blue-soft btn-sm">Lihat Semua</a>
                            <button type="button" class="btn btn-emerald-soft btn-sm" data-exp-cat="${ev.id}:${cat.id}">Export</button>
                          ` : '<span class="text-xs text-subtle">Tidak ada pendaftar</span>'}
                        </div>
                      </div>
                      ${latest.length > 0 ? `
                        <div class="reg-mini-list">
                          <p class="text-xs font-semibold text-muted">Pendaftar Terbaru:</p>
                          ${latest.map((r) => `
                            <div class="flex items-center justify-between text-sm">
                              <div>
                                <span class="font-mono font-bold text-primary">${U.escapeHtml(r.nickname)}</span>
                                <span class="text-xs text-muted" style="margin-left:6px">${U.escapeHtml(r.nama_peserta)}</span>
                              </div>
                              ${U.statusBadge(r.payment_status)}
                            </div>
                          `).join('')}
                        </div>
                      ` : ''}
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;

    root.innerHTML = renderAdminShell('Data Pendaftar', content, 'registrations');
    bindAdminShellEvents();
    document.title = 'Data Pendaftar – Slawi Run Admin';

    root.querySelectorAll('[data-exp-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [evId, catId] = btn.dataset.expCat.split(':');
        const rows = allRegs.filter((r) => Number(r.event_id) === Number(evId) && Number(r.event_category_id) === Number(catId));
        exportRegistrationsCsv(rows, `pendaftar-ev${evId}-cat${catId}.csv`);
      });
    });
  }

  // ========================================================
  // 6. REGISTRATIONS BY CATEGORY (#/admin/registrations/category/:evId/:catId)
  // ========================================================
  function renderRegistrationsByCategory(root, eventId, categoryId) {
    const event = S.getEventById(eventId);
    const category = S.getCategory(event, categoryId);
    if (!event || !category) {
      window.location.hash = '#/admin/registrations';
      return;
    }

    const content = `
      <a href="#/admin/registrations" class="back-link">&larr; Kembali ke Daftar Event</a>
      <div class="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h2 class="section-title">${U.escapeHtml(category.name)}</h2>
          <p class="text-sm text-muted">${U.escapeHtml(event.title)}</p>
        </div>
        <button type="button" id="btnExportThisCat" class="btn btn-emerald-soft">Export CSV</button>
      </div>

      <div class="card card-pad-sm mb-4">
        <div class="flex flex-wrap gap-3">
          <input type="text" id="catSearch" class="form-input form-input-sm flex-1" style="min-width:200px" placeholder="Cari nama, BIB, email, KTP...">
          <select id="catStatus" class="form-select form-select-sm" style="width:170px">
            <option value="">Semua Status</option>
            <option value="paid">Lunas</option>
            <option value="pending">Menunggu</option>
            <option value="expired">Kadaluarsa</option>
          </select>
        </div>
      </div>

      <div class="card" style="overflow:hidden">
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Nickname (BIB)</th>
                <th>Nama &amp; KTP</th>
                <th>Kontak</th>
                <th>Gol. Darah</th>
                <th>Kaos</th>
                <th>Total</th>
                <th>Status</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody id="catRegTbody"></tbody>
          </table>
        </div>
      </div>
    `;

    root.innerHTML = renderAdminShell(`${category.name} – ${event.title}`, content, 'registrations');
    bindAdminShellEvents();
    document.title = `${category.name} – Slawi Run Admin`;

    const searchEl = document.getElementById('catSearch');
    const statusEl = document.getElementById('catStatus');
    const tbody = document.getElementById('catRegTbody');

    function draw() {
      const q = searchEl.value.trim().toLowerCase();
      const st = statusEl.value;
      const rows = S.getState().registrations.filter((r) => {
        if (Number(r.event_id) !== Number(event.id) || Number(r.event_category_id) !== Number(category.id)) return false;
        if (st && r.payment_status !== st) return false;
        if (q && !(`${r.nama_peserta} ${r.nickname} ${r.email} ${r.no_ktp}`.toLowerCase().includes(q))) return false;
        return true;
      });

      if (rows.length === 0) {
        tbody.innerHTML = `<tr><td colspan="8" class="text-center text-muted" style="padding:2.5rem">Tidak ada data pendaftar.</td></tr>`;
        return;
      }

      tbody.innerHTML = rows.map((r) => `
        <tr>
          <td class="font-mono font-bold text-primary">${U.escapeHtml(r.nickname)}</td>
          <td>
            <p class="font-semibold">${U.escapeHtml(r.nama_peserta)}</p>
            <p class="text-xs text-subtle font-mono">KTP: ${U.escapeHtml(r.no_ktp)}</p>
          </td>
          <td>
            <p class="text-xs">${U.escapeHtml(r.email)}</p>
            <p class="text-xs text-subtle">${U.escapeHtml(r.phone)}</p>
          </td>
          <td><span class="badge badge-red">${U.escapeHtml(r.golongan_darah)}</span></td>
          <td class="font-bold">${U.escapeHtml(r.ukuran_kaos)}</td>
          <td class="font-semibold">${U.formatRupiah(r.total)}</td>
          <td>${U.statusBadge(r.payment_status)}</td>
          <td>
            <div class="flex gap-2">
              <a href="#/admin/registrations/${r.id}" class="btn btn-blue-soft btn-sm">Detail</a>
              <button type="button" class="btn btn-danger-soft btn-sm" data-del-reg="${r.id}">Hapus</button>
            </div>
          </td>
        </tr>
      `).join('');

      tbody.querySelectorAll('[data-del-reg]').forEach((b) => {
        b.addEventListener('click', () => {
          if (confirm('Hapus data pendaftar ini?')) {
            S.deleteRegistration(b.dataset.delReg);
            U.showToast('Pendaftar dihapus.', 'info');
            draw();
          }
        });
      });
    }

    searchEl.addEventListener('input', draw);
    statusEl.addEventListener('change', draw);
    document.getElementById('btnExportThisCat')?.addEventListener('click', () => {
      const rows = S.getState().registrations.filter((r) => Number(r.event_id) === Number(event.id) && Number(r.event_category_id) === Number(category.id));
      exportRegistrationsCsv(rows, `${event.slug}-${U.slugify(category.name)}.csv`);
    });
    draw();
  }

  // ========================================================
  // 7. REGISTRATION DETAIL (#/admin/registrations/:id)
  // ========================================================
  function renderRegistrationDetail(root, regId) {
    const reg = S.getRegistrationById(regId);
    if (!reg) {
      window.location.hash = '#/admin/registrations';
      return;
    }
    const event = S.getEventById(reg.event_id);
    const category = S.getCategory(event, reg.event_category_id);

    const content = `
      <div style="max-width:48rem" class="flex flex-col gap-6">
        <a href="#/admin/registrations" class="back-link" style="margin-bottom:0">&larr; Kembali ke Data Pendaftar</a>

        <div class="admin-bib-card">
          <div>
            <p class="text-xs" style="color:var(--primary-100)">Nickname / BIB</p>
            <p class="font-display font-black" style="font-size:2.6rem;line-height:1.05">${U.escapeHtml(reg.nickname)}</p>
            <p class="font-semibold text-lg mt-1">${U.escapeHtml(reg.nama_peserta)}</p>
          </div>
          <div class="text-right">
            <p class="text-xs" style="color:var(--primary-100)">Kategori</p>
            <p class="font-bold text-xl">${U.escapeHtml(category ? category.name : '-')}</p>
            <p class="text-xs mt-2" style="color:var(--primary-100)">Invoice</p>
            <p class="font-mono text-sm">${U.escapeHtml(reg.invoice_number)}</p>
          </div>
        </div>

        <div class="form-grid-2">
          <div class="card card-pad">
            <h3 class="font-display font-bold mb-3">Data Identitas</h3>
            <dl class="flex flex-col gap-2 text-sm">
              <div class="flex justify-between"><dt class="text-muted">No. KTP</dt><dd class="font-mono font-semibold">${U.escapeHtml(reg.no_ktp)}</dd></div>
              <div class="flex justify-between"><dt class="text-muted">Tanggal Lahir</dt><dd>${U.formatDateID(reg.tanggal_lahir)}</dd></div>
              <div class="flex justify-between"><dt class="text-muted">Jenis Kelamin</dt><dd>${reg.jenis_kelamin === 'L' ? 'Laki-laki' : 'Perempuan'}</dd></div>
              <div class="flex justify-between"><dt class="text-muted">Gol. Darah</dt><dd><span class="badge badge-red">${U.escapeHtml(reg.golongan_darah)}</span></dd></div>
              <div class="flex justify-between"><dt class="text-muted">Ukuran Kaos</dt><dd class="font-bold">${U.escapeHtml(reg.ukuran_kaos)}</dd></div>
            </dl>
          </div>
          <div class="card card-pad">
            <h3 class="font-display font-bold mb-3">Kontak &amp; Pembayaran</h3>
            <dl class="flex flex-col gap-2 text-sm">
              <div class="flex justify-between"><dt class="text-muted">Email</dt><dd>${U.escapeHtml(reg.email)}</dd></div>
              <div class="flex justify-between"><dt class="text-muted">No. HP</dt><dd>${U.escapeHtml(reg.phone)}</dd></div>
              <div class="flex justify-between"><dt class="text-muted">Kontak Darurat</dt><dd>${U.escapeHtml(reg.kontak_darurat_nama)}</dd></div>
              <div class="flex justify-between"><dt class="text-muted">Total</dt><dd class="font-bold text-green">${U.formatRupiah(reg.total)}</dd></div>
              <div class="flex justify-between"><dt class="text-muted">Status</dt><dd>${U.statusBadge(reg.payment_status)}</dd></div>
            </dl>
          </div>
        </div>

        <div class="flex flex-wrap gap-3">
          ${reg.payment_status !== 'paid' ? `<button type="button" id="btnVerifyThis" class="btn btn-primary">✓ Verifikasi Pembayaran</button>` : ''}
          <a href="#/checkout/success/${U.escapeHtml(reg.invoice_number)}" class="btn btn-outline">Buka Halaman E-Ticket</a>
          <a href="#/admin/racepack/${U.escapeHtml(reg.invoice_number)}" class="btn btn-blue-soft">Kelola Racepack</a>
        </div>

        ${Pub.renderVisualTicketHtml(reg, event, category)}
      </div>
    `;

    root.innerHTML = renderAdminShell('Detail Pendaftar', content, 'registrations');
    bindAdminShellEvents();
    document.title = `Detail ${reg.nama_peserta} – Slawi Run Admin`;

    document.getElementById('btnVerifyThis')?.addEventListener('click', () => {
      S.verifyPayment(reg.id);
      U.showToast('Pembayaran berhasil diverifikasi!', 'success');
      renderRegistrationDetail(root, reg.id);
    });
  }

  // ========================================================
  // 8. ADMIN CREATE REGISTRATION (#/admin/registrations/create)
  // ========================================================
  function renderRegistrationCreate(root) {
    const events = S.getEvents();
    const content = `
      <div style="max-width:48rem">
        <a href="#/admin/registrations" class="back-link">&larr; Kembali ke daftar pendaftar</a>
        <div class="card card-pad">
          <p class="text-sm text-muted mb-4">Input data peserta langsung ke daftar dengan status <strong>Lunas</strong> tanpa mengirim email.</p>
          <form id="adminRegForm" class="flex flex-col gap-4">
            <div class="form-grid-2">
              <div class="form-group">
                <label class="form-label">Event</label>
                <select name="event_id" id="admEvSel" class="form-select" required>
                  <option value="">Pilih event</option>
                  ${events.map((e) => `<option value="${e.id}">${U.escapeHtml(e.title)}</option>`).join('')}
                </select>
              </div>
              <div class="form-group">
                <label class="form-label">Kategori</label>
                <select name="event_category_id" id="admCatSel" class="form-select" required>
                  <option value="">Pilih kategori</option>
                </select>
              </div>
              <div class="form-group">
                <label class="form-label">No. KTP (16 digit)</label>
                <input type="text" name="no_ktp" class="form-input font-mono" maxlength="16" pattern="\\d{16}" required>
              </div>
              <div class="form-group">
                <label class="form-label">Nama Peserta</label>
                <input type="text" name="nama_peserta" class="form-input" required>
              </div>
              <div class="form-group col-span-2">
                <label class="form-label">Nickname (BIB)</label>
                <input type="text" name="nickname" class="form-input" maxlength="30" required>
              </div>
              <div class="form-group">
                <label class="form-label">Email</label>
                <input type="email" name="email" class="form-input" required>
              </div>
              <div class="form-group">
                <label class="form-label">No. HP</label>
                <input type="tel" name="phone" class="form-input" required>
              </div>
              <div class="form-group">
                <label class="form-label">Tanggal Lahir</label>
                <input type="date" name="tanggal_lahir" class="form-input" required>
              </div>
              <div class="form-group">
                <label class="form-label">Jenis Kelamin</label>
                <select name="jenis_kelamin" class="form-select" required>
                  <option value="">Pilih</option><option value="L">Laki-laki</option><option value="P">Perempuan</option>
                </select>
              </div>
              <div class="form-group">
                <label class="form-label">Ukuran Kaos</label>
                <select name="ukuran_kaos" class="form-select" required>
                  <option value="">Pilih</option>
                  ${U.SHIRT_SIZES.map((s) => `<option value="${U.escapeHtml(s.value)}">${U.escapeHtml(s.size)} ${s.isSport ? 'Sport' : ''}</option>`).join('')}
                </select>
              </div>
              <div class="form-group">
                <label class="form-label">Golongan Darah</label>
                <select name="golongan_darah" class="form-select" required>
                  <option value="">Pilih</option>
                  ${['A','B','AB','O','A+','A-','B+','B-','AB+','AB-','O+','O-'].map((g) => `<option value="${g}">${g}</option>`).join('')}
                </select>
              </div>
              <div class="form-group">
                <label class="form-label">Kontak Darurat (Nama)</label>
                <input type="text" name="kontak_darurat_nama" class="form-input" required>
              </div>
              <div class="form-group">
                <label class="form-label">Kontak Darurat (No. HP)</label>
                <input type="tel" name="kontak_darurat_hp" class="form-input" required>
              </div>
            </div>
            <div class="flex flex-wrap gap-3 mt-2">
              <button type="submit" class="btn btn-primary btn-lg">Simpan Data</button>
              <button type="button" id="btnFillAdmReg" class="btn btn-blue-soft">✨ Isi Contoh</button>
              <a href="#/admin/registrations" class="btn btn-outline">Batal</a>
            </div>
          </form>
        </div>
      </div>
    `;

    root.innerHTML = renderAdminShell('Tambah Pendaftar', content, 'registrations');
    bindAdminShellEvents();
    document.title = 'Tambah Pendaftar – Slawi Run Admin';

    const evSel = document.getElementById('admEvSel');
    const catSel = document.getElementById('admCatSel');
    function fillCats(evId) {
      const ev = S.getEventById(evId);
      catSel.innerHTML = '<option value="">Pilih kategori</option>';
      if (!ev) return;
      ev.categories.forEach((c) => {
        const o = document.createElement('option');
        o.value = c.id;
        o.textContent = c.name;
        catSel.appendChild(o);
      });
    }
    evSel.addEventListener('change', () => fillCats(evSel.value));

    const form = document.getElementById('adminRegForm');
    document.getElementById('btnFillAdmReg')?.addEventListener('click', () => {
      if (events[0]) {
        evSel.value = String(events[0].id);
        fillCats(events[0].id);
        if (events[0].categories[0]) catSel.value = String(events[0].categories[0].id);
      }
      form.no_ktp.value = '3328100101930055';
      form.nama_peserta.value = 'Hendra Kurniawan';
      form.nickname.value = 'HENDRA-VIP';
      form.email.value = 'hendra.vip@email.id';
      form.phone.value = '081277008899';
      form.tanggal_lahir.value = '1993-01-01';
      form.jenis_kelamin.value = 'L';
      form.ukuran_kaos.value = 'XL-sport';
      form.golongan_darah.value = 'B';
      form.kontak_darurat_nama.value = 'Rina';
      form.kontak_darurat_hp.value = '081277008800';
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      try {
        const fd = Object.fromEntries(new FormData(form).entries());
        const reg = S.adminCreateRegistration(fd);
        U.showToast(`Pendaftar ${reg.nama_peserta} ditambahkan (Lunas)!`, 'success');
        window.location.hash = `#/admin/registrations/${reg.id}`;
      } catch (err) {
        U.showToast(err.message, 'error');
      }
    });
  }

  // ========================================================
  // 9. PAYMENT VERIFICATION (#/admin/verification)
  // ========================================================
  function renderVerification(root) {
    const events = S.getEvents();
    let filterEventId = '';

    function draw() {
      const allPending = S.getState().registrations.filter((r) => {
        if (r.payment_status !== 'pending') return false;
        if (filterEventId && Number(r.event_id) !== Number(filterEventId)) return false;
        return true;
      });
      const waConfirmed = allPending.filter((r) => r.whatsapp_confirmed_at);
      const awaitingWa = allPending.filter((r) => !r.whatsapp_confirmed_at);

      const content = `
        <div class="card card-pad-sm mb-6">
          <div class="flex flex-wrap gap-3 items-end">
            <div class="form-group" style="min-width:220px">
              <label class="form-label text-xs">Filter Event</label>
              <select id="verifyEventFilter" class="form-select form-select-sm">
                <option value="">Semua Event</option>
                ${events.map((e) => `<option value="${e.id}" ${String(filterEventId) === String(e.id) ? 'selected' : ''}>${U.escapeHtml(e.title)}</option>`).join('')}
              </select>
            </div>
            <button type="button" id="verifyResetBtn" class="btn btn-outline btn-sm">Reset</button>
          </div>
        </div>

        <div class="card mb-6" style="overflow:hidden">
          <div style="padding:.85rem 1.25rem;border-bottom:1px solid var(--gray-100);font-size:.875rem;color:var(--slate-600)">
            <strong>${waConfirmed.length}</strong> pendaftar menunggu verifikasi pembayaran (WA dikonfirmasi)
          </div>
          ${waConfirmed.length === 0 ? `<div class="text-center text-muted text-sm" style="padding:2.5rem">Tidak ada pendaftar yang menunggu verifikasi.</div>` : `
            <div class="table-wrap">
              <table class="data-table">
                <thead>
                  <tr><th>Nickname (BIB)</th><th>Nama Peserta</th><th>Email</th><th>Event / Kategori</th><th>Total</th><th>Konfirmasi WA</th><th>Aksi</th></tr>
                </thead>
                <tbody>
                  ${waConfirmed.map((r) => {
                    const ev = S.getEventById(r.event_id);
                    const cat = S.getCategory(ev, r.event_category_id);
                    return `
                      <tr>
                        <td class="font-mono font-bold text-primary">${U.escapeHtml(r.nickname)}</td>
                        <td><p class="font-semibold">${U.escapeHtml(r.nama_peserta)}</p><p class="text-xs text-subtle font-mono">${U.escapeHtml(r.no_ktp)}</p></td>
                        <td class="text-xs">${U.escapeHtml(r.email)}</td>
                        <td><p class="text-xs">${U.escapeHtml(ev ? ev.title : '-')}</p><span class="badge badge-blue mt-1">${U.escapeHtml(cat ? cat.name : '-')}</span></td>
                        <td class="font-semibold">${U.formatRupiah(r.total)}</td>
                        <td><span class="badge badge-green">${U.formatShortTimeID(r.whatsapp_confirmed_at)}</span></td>
                        <td>
                          <div class="flex gap-2">
                            <button type="button" class="btn btn-emerald-soft btn-sm" data-verify-id="${r.id}" data-hotspot>✓ Verifikasi</button>
                            <a href="#/admin/registrations/${r.id}" class="btn btn-blue-soft btn-sm">Detail</a>
                          </div>
                        </td>
                      </tr>
                    `;
                  }).join('')}
                </tbody>
              </table>
            </div>
          `}
        </div>

        <div class="card" style="overflow:hidden">
          <div style="padding:.85rem 1.25rem;border-bottom:1px solid var(--gray-100);font-size:.875rem;color:var(--slate-600)">
            <strong>${awaitingWa.length}</strong> pendaftar menunggu konfirmasi WhatsApp
          </div>
          ${awaitingWa.length === 0 ? `<div class="text-center text-muted text-sm" style="padding:2rem">Semua pendaftar sudah dikonfirmasi.</div>` : `
            <div class="table-wrap">
              <table class="data-table">
                <thead>
                  <tr><th>Nickname (BIB)</th><th>Nama Peserta</th><th>Email</th><th>Event / Kategori</th><th>Total</th><th>Dibuat</th><th>Aksi</th></tr>
                </thead>
                <tbody>
                  ${awaitingWa.map((r) => {
                    const ev = S.getEventById(r.event_id);
                    const cat = S.getCategory(ev, r.event_category_id);
                    return `
                      <tr>
                        <td class="font-mono font-bold text-orange">${U.escapeHtml(r.nickname)}</td>
                        <td><p class="font-semibold">${U.escapeHtml(r.nama_peserta)}</p><p class="text-xs text-subtle font-mono">${U.escapeHtml(r.no_ktp)}</p></td>
                        <td class="text-xs">${U.escapeHtml(r.email)}</td>
                        <td><p class="text-xs">${U.escapeHtml(ev ? ev.title : '-')}</p><span class="badge badge-blue mt-1">${U.escapeHtml(cat ? cat.name : '-')}</span></td>
                        <td class="font-semibold">${U.formatRupiah(r.total)}</td>
                        <td class="text-xs text-muted">${U.formatShortTimeID(r.created_at)}</td>
                        <td>
                          <div class="flex gap-2">
                            <button type="button" class="btn btn-orange-soft btn-sm" data-skip-id="${r.id}">✓ Verifikasi Langsung</button>
                            <a href="#/admin/registrations/${r.id}" class="btn btn-blue-soft btn-sm">Detail</a>
                          </div>
                        </td>
                      </tr>
                    `;
                  }).join('')}
                </tbody>
              </table>
            </div>
          `}
        </div>
      `;

      root.innerHTML = renderAdminShell('Verifikasi Pembayaran', content, 'verification');
      bindAdminShellEvents();
      document.title = 'Verifikasi Pembayaran – Slawi Run Admin';

      document.getElementById('verifyEventFilter')?.addEventListener('change', (e) => {
        filterEventId = e.target.value;
        draw();
      });
      document.getElementById('verifyResetBtn')?.addEventListener('click', () => {
        filterEventId = '';
        draw();
      });
      root.querySelectorAll('[data-verify-id]').forEach((b) => {
        b.addEventListener('click', () => {
          const reg = S.verifyPayment(b.dataset.verifyId);
          U.showToast(`Pembayaran ${reg.invoice_number} diverifikasi! E-Ticket siap.`, 'success');
          draw();
        });
      });
      root.querySelectorAll('[data-skip-id]').forEach((b) => {
        b.addEventListener('click', () => {
          const reg = S.skipAndVerifyPayment(b.dataset.skipId);
          U.showToast(`Pembayaran ${reg.invoice_number} diverifikasi langsung.`, 'success');
          draw();
        });
      });
    }

    draw();
  }

  // ========================================================
  // 10. PAYMENT METHODS (#/admin/payment-methods)
  // ========================================================
  function renderPaymentMethods(root) {
    const methods = S.getState().paymentMethods.slice().sort((a, b) => (a.display_order || 0) - (b.display_order || 0));
    const waNum = S.getState().settings.whatsappNumber;

    const content = `
      <div style="max-width:60rem">
        <div class="flex flex-wrap justify-between items-center gap-3 mb-6">
          <p class="text-sm text-muted">Atur nomor WhatsApp dukungan dan daftar metode pembayaran manual peserta.</p>
          <button type="button" id="btnAddPm" class="btn btn-primary">+ Tambah Metode Pembayaran</button>
        </div>

        <div class="card card-pad mb-6">
          <h2 class="font-display font-bold text-lg mb-3">Nomor WhatsApp</h2>
          <form id="waForm" class="flex flex-wrap gap-3 items-end">
            <div class="form-group flex-1" style="min-width:220px">
              <label class="form-label text-xs">Nomor WhatsApp Panitia</label>
              <input type="text" name="whatsapp_number" class="form-input form-input-sm font-mono" value="${U.escapeHtml(waNum)}" placeholder="6281234567890" required>
              <span class="form-help">Nomor ini digunakan untuk kontak bantuan, konfirmasi pembayaran, dan email tiket.</span>
            </div>
            <button type="submit" class="btn btn-blue">Simpan Nomor WhatsApp</button>
          </form>
        </div>

        <div class="card" style="overflow:hidden">
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr><th>Nama</th><th>Nomor Tampilan</th><th>Urutan</th><th>Status</th><th>Aksi</th></tr>
              </thead>
              <tbody>
                ${methods.map((m) => `
                  <tr>
                    <td>
                      <p class="font-semibold">${U.escapeHtml(m.name)}</p>
                      <p class="text-xs text-muted">${U.escapeHtml(m.description)}</p>
                    </td>
                    <td class="font-mono text-sm">${U.escapeHtml(m.display_number || '—')}</td>
                    <td>${m.display_order}</td>
                    <td><span class="badge ${m.is_active ? 'badge-green' : 'badge-red'}">${m.is_active ? 'Aktif' : 'Nonaktif'}</span></td>
                    <td>
                      <div class="flex gap-2">
                        <button type="button" class="btn btn-blue-soft btn-sm" data-edit-pm="${m.id}">Edit</button>
                        ${m.name.toUpperCase() !== 'QRIS' ? `<button type="button" class="btn btn-danger-soft btn-sm" data-del-pm="${m.id}">Hapus</button>` : ''}
                      </div>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;

    root.innerHTML = renderAdminShell('Metode Pembayaran', content, 'payment-methods');
    bindAdminShellEvents();
    document.title = 'Metode Pembayaran – Slawi Run Admin';

    document.getElementById('waForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      S.updateWhatsappNumber(e.currentTarget.whatsapp_number.value);
      U.showToast('Nomor WhatsApp panitia berhasil disimpan!', 'success');
    });

    function openPmDialog(pm) {
      const html = `
        <form id="pmModalForm" class="flex flex-col gap-3">
          <div class="form-group">
            <label class="form-label">Nama Metode</label>
            <input type="text" name="name" class="form-input form-input-sm" value="${U.escapeHtml(pm ? pm.name : '')}" required placeholder="Contoh: SeaBank">
          </div>
          <div class="form-group">
            <label class="form-label">Deskripsi</label>
            <input type="text" name="description" class="form-input form-input-sm" value="${U.escapeHtml(pm ? pm.description : '')}" required>
          </div>
          <div class="form-group">
            <label class="form-label">Nomor Rekening / E-Wallet</label>
            <input type="text" name="display_number" class="form-input form-input-sm font-mono" value="${U.escapeHtml(pm && pm.display_number ? pm.display_number : '')}">
          </div>
          <div class="form-group">
            <label class="form-label">Instruksi Pembayaran</label>
            <textarea name="placeholder" class="form-textarea" style="min-height:80px">${U.escapeHtml(pm ? pm.placeholder : '')}</textarea>
          </div>
          <div class="form-grid-2">
            <div class="form-group">
              <label class="form-label">Urutan Tampil</label>
              <input type="number" name="display_order" class="form-input form-input-sm" min="1" value="${pm ? pm.display_order : methods.length + 1}">
            </div>
            <label class="flex items-center gap-2 text-sm" style="align-self:end;padding-bottom:.4rem">
              <input type="checkbox" name="is_active" class="form-checkbox" ${!pm || pm.is_active ? 'checked' : ''}>
              <span>Aktif</span>
            </label>
          </div>
        </form>
      `;
      window.SlawiRunDemo.App.openGenericModal(pm ? 'Edit Metode Pembayaran' : 'Tambah Metode Pembayaran', html, `
        <button type="button" class="btn btn-outline" data-close-modal>Batal</button>
        <button type="button" class="btn btn-primary" id="btnSavePm">Simpan</button>
      `);
      document.getElementById('btnSavePm')?.addEventListener('click', () => {
        const f = document.getElementById('pmModalForm');
        if (!f.reportValidity()) return;
        S.savePaymentMethod({
          id: pm ? pm.id : null,
          name: f.name.value,
          description: f.description.value,
          display_number: f.display_number.value,
          placeholder: f.placeholder.value,
          display_order: f.display_order.value,
          is_active: f.is_active.checked,
        });
        window.SlawiRunDemo.App.closeGenericModal();
        U.showToast('Metode pembayaran disimpan!', 'success');
        renderPaymentMethods(root);
      });
    }

    document.getElementById('btnAddPm')?.addEventListener('click', () => openPmDialog(null));
    root.querySelectorAll('[data-edit-pm]').forEach((b) => {
      b.addEventListener('click', () => {
        const pm = methods.find((m) => Number(m.id) === Number(b.dataset.editPm));
        openPmDialog(pm);
      });
    });
    root.querySelectorAll('[data-del-pm]').forEach((b) => {
      b.addEventListener('click', () => {
        if (confirm('Hapus metode pembayaran ini?')) {
          S.deletePaymentMethod(b.dataset.delPm);
          U.showToast('Metode pembayaran dihapus.', 'info');
          renderPaymentMethods(root);
        }
      });
    });
  }

  // ========================================================
  // 11. APOLOGY EMAILS (#/admin/apology-emails)
  // ========================================================
  function renderApologyEmails(root) {
    const stats = S.getApologyStats();
    const tokens = S.getState().apologyTokens;
    const now = Date.now();

    const content = `
      <p class="text-sm text-muted mb-6">Kelola token pemulihan dan kirim email permohonan maaf ke peserta yang terdampak gangguan sistem.</p>

      <div class="kpi-grid-4">
        <div class="kpi-card"><p class="kpi-label">Total Token</p><p class="kpi-value">${stats.total}</p></div>
        <div class="kpi-card"><p class="kpi-label">Belum Dikirim</p><p class="kpi-value text-orange">${stats.pending}</p></div>
        <div class="kpi-card"><p class="kpi-label">Sudah Dikirim</p><p class="kpi-value text-green">${stats.sent}</p></div>
        <div class="kpi-card"><p class="kpi-label">Kadaluarsa</p><p class="kpi-value text-red">${stats.expired}</p></div>
      </div>

      ${stats.pending > 0 ? `
        <div class="alert alert-info mb-4 justify-between items-center flex-wrap">
          <div>
            <p class="font-bold">Siap Mengirim Email</p>
            <p class="text-xs">Terdapat ${stats.pending} email permohonan maaf yang siap dikirim ke peserta.</p>
          </div>
          <button type="button" id="btnSendAllApology" class="btn btn-blue" data-hotspot>Kirim ${stats.pending} Email</button>
        </div>
      ` : ''}

      ${stats.expired > 0 ? `
        <div class="alert alert-error mb-6 justify-between items-center flex-wrap">
          <div>
            <p class="font-bold">Ada Token Kadaluarsa</p>
            <p class="text-xs">${stats.expired} token sudah melewati masa berlaku dan perlu dibuat ulang.</p>
          </div>
          <button type="button" id="btnRegenExpired" class="btn btn-danger-soft" style="background:var(--red-600);color:#fff" data-hotspot>Regenerasi Token Kadaluarsa</button>
        </div>
      ` : ''}

      <div class="card" style="overflow:hidden">
        <div style="padding:1rem 1.35rem;border-bottom:1px solid var(--gray-100)">
          <h2 class="font-display font-bold">Daftar Token Pemulihan</h2>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr><th>Email</th><th>Token</th><th>Status Email</th><th>Kadaluarsa</th><th>Aksi</th></tr>
            </thead>
            <tbody>
              ${tokens.map((t) => {
                const exp = new Date(t.expires_at).getTime() <= now;
                return `
                  <tr>
                    <td><span class="chip font-mono">${U.escapeHtml(t.email)}</span></td>
                    <td class="font-mono text-xs text-muted">${U.escapeHtml(t.token)}</td>
                    <td>
                      ${t.used_at
                        ? '<span class="badge badge-blue">Sudah Registrasi Ulang</span>'
                        : t.email_sent
                          ? '<span class="badge badge-green">Terkirim</span>'
                          : '<span class="badge badge-yellow">Belum Dikirim</span>'}
                    </td>
                    <td><span class="badge ${exp && !t.used_at ? 'badge-red' : 'badge-green'}">${U.formatDateID(t.expires_at)}</span></td>
                    <td>
                      <div class="flex gap-2">
                        ${!t.email_sent && !exp && !t.used_at ? `<button type="button" class="btn btn-blue-soft btn-sm" data-send-tok="${t.id}">Kirim</button>` : ''}
                        <a href="#/reregister/${U.escapeHtml(t.token)}" class="btn btn-primary-soft btn-sm" data-hotspot>Buka Form Peserta &rarr;</a>
                      </div>
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;

    root.innerHTML = renderAdminShell('Email Permohonan Maaf', content, 'apology');
    bindAdminShellEvents();
    document.title = 'Email Permohonan Maaf – Slawi Run Admin';

    document.getElementById('btnSendAllApology')?.addEventListener('click', () => {
      const sent = S.sendAllApologyEmails();
      U.showToast(`Simulasi: ${sent} email permohonan maaf berhasil dikirim!`, 'success');
      renderApologyEmails(root);
    });
    document.getElementById('btnRegenExpired')?.addEventListener('click', () => {
      const count = S.regenerateExpiredTokens();
      U.showToast(`${count} token kadaluarsa berhasil diregenerasi (berlaku 7 hari).`, 'success');
      renderApologyEmails(root);
    });
    root.querySelectorAll('[data-send-tok]').forEach((b) => {
      b.addEventListener('click', () => {
        S.sendApologyEmail(b.dataset.sendTok);
        U.showToast('Email permohonan maaf dikirim (simulasi).', 'success');
        renderApologyEmails(root);
      });
    });
  }

  // ========================================================
  // 12. RACEPACK MONITOR (#/admin/racepack)
  // ========================================================
  function renderRacepackMonitor(root) {
    const taken = S.getState().registrations.filter((r) => r.is_taken);
    const readyToPick = S.getState().registrations.filter((r) => r.payment_status === 'paid' && !r.is_taken);

    const content = `
      <p class="text-sm text-muted mb-6">Scan kode QR (simulasi) atau masukkan nomor invoice untuk mengonfirmasi pengambilan racepack.</p>

      <div class="racepack-grid">
        <div class="card card-pad">
          <div class="qr-scanner-box mb-4">
            <div class="qr-frame">
              <div class="qr-scan-line"></div>
              <svg style="width:76px;height:76px;color:rgba(255,255,255,0.35)" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.4" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z"/>
              </svg>
            </div>
            <p class="text-sm font-semibold">Simulasi Scanner Kamera QR</p>
            <p class="text-xs mt-1" style="color:var(--slate-400)">Klik salah satu invoice lunas berikut untuk simulasi hasil scan QR:</p>
            <div class="scan-chip-list">
              ${readyToPick.slice(0, 5).map((r) => `
                <button type="button" class="scan-chip" data-scan-inv="${U.escapeHtml(r.invoice_number)}" data-hotspot>
                  ${U.escapeHtml(r.invoice_number)} (${U.escapeHtml(r.nickname)})
                </button>
              `).join('') || '<span class="text-xs" style="color:var(--slate-400)">Semua racepack lunas sudah diambil!</span>'}
            </div>
          </div>

          <div>
            <label class="form-label text-xs">Masukkan No. Invoice Secara Manual</label>
            <div class="flex gap-2 mt-1">
              <input type="text" id="rpManualInput" class="form-input form-input-sm font-mono flex-1" placeholder="Contoh: INV-20260411-SLW003">
              <button type="button" id="rpManualBtn" class="btn btn-blue">Cari</button>
            </div>
          </div>
        </div>

        <div class="card card-pad flex flex-col justify-between">
          <div>
            <h2 class="font-display font-bold text-lg mb-4">Statistik Racepack</h2>
            <p class="text-xs text-muted">Total Sudah Diambil</p>
            <p class="font-display font-black text-3xl text-primary mt-1">${taken.length}</p>
            <hr class="divider">
            <p class="text-xs text-muted">Belum Diambil (Sudah Lunas)</p>
            <p class="font-display font-bold text-2xl mt-1">${readyToPick.length}</p>
          </div>
          <div class="alert alert-info mt-4" style="font-size:.76rem">
            <span>Tip: klik chip hijau di scanner untuk langsung membuka detail pengambilan racepack.</span>
          </div>
        </div>
      </div>

      <div class="card" style="overflow:hidden">
        <div style="padding:1rem 1.35rem;border-bottom:1px solid var(--gray-100)">
          <h2 class="font-display font-bold">Daftar Racepack yang Diambil</h2>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr><th>No.</th><th>Invoice</th><th>Nama Peserta</th><th>Event</th><th>Kategori</th><th>Waktu Diambil</th></tr>
            </thead>
            <tbody>
              ${taken.length === 0 ? `<tr><td colspan="6" class="text-center text-muted" style="padding:2rem">Belum ada racepack yang diambil.</td></tr>` :
                taken.map((r, i) => {
                  const ev = S.getEventById(r.event_id);
                  const cat = S.getCategory(ev, r.event_category_id);
                  return `
                    <tr>
                      <td>${i + 1}</td>
                      <td><a href="#/admin/racepack/${U.escapeHtml(r.invoice_number)}" class="font-mono font-bold text-primary">${U.escapeHtml(r.invoice_number)}</a></td>
                      <td class="font-semibold">${U.escapeHtml(r.nama_peserta)}</td>
                      <td class="text-muted">${U.escapeHtml(ev ? ev.title : '-')}</td>
                      <td class="text-muted">${U.escapeHtml(cat ? cat.name : '-')}</td>
                      <td class="text-xs text-muted">${U.formatDateTimeID(r.racepack_taken_at || r.created_at)}</td>
                    </tr>
                  `;
                }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;

    root.innerHTML = renderAdminShell('Monitoring Pengambilan Racepack', content, 'racepack');
    bindAdminShellEvents();
    document.title = 'Monitor Racepack – Slawi Run Admin';

    root.querySelectorAll('[data-scan-inv]').forEach((b) => {
      b.addEventListener('click', () => {
        window.location.hash = `#/admin/racepack/${b.dataset.scanInv}`;
      });
    });

    function lookup() {
      const inv = document.getElementById('rpManualInput').value.trim();
      if (!inv) return U.showToast('Masukkan nomor invoice terlebih dahulu.', 'warning');
      if (!S.getRegistrationByInvoice(inv)) return U.showToast(`Invoice "${inv}" tidak ditemukan.`, 'error');
      window.location.hash = `#/admin/racepack/${inv}`;
    }

    document.getElementById('rpManualBtn')?.addEventListener('click', lookup);
    document.getElementById('rpManualInput')?.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') lookup();
    });
  }

  // ========================================================
  // 13. RACEPACK DETAIL (#/admin/racepack/:invoice)
  // ========================================================
  function renderRacepackDetail(root, invoice) {
    const reg = S.getRegistrationByInvoice(invoice);
    if (!reg) {
      root.innerHTML = renderAdminShell('Detail Racepack', `
        <div class="card card-pad text-center">
          <p class="font-semibold mb-3">Invoice ${U.escapeHtml(invoice)} tidak ditemukan.</p>
          <a href="#/admin/racepack" class="btn btn-primary">Kembali ke Monitor Racepack</a>
        </div>
      `, 'racepack');
      bindAdminShellEvents();
      return;
    }

    const event = S.getEventById(reg.event_id);
    const category = S.getCategory(event, reg.event_category_id);

    const content = `
      <div style="max-width:48rem">
        <a href="#/admin/racepack" class="back-link">&larr; Kembali ke monitoring</a>
        <div class="card card-pad">
          <div class="form-grid-2 mb-6">
            <div><p class="text-xs text-muted" style="text-transform:uppercase">Nama Peserta</p><p class="font-bold text-lg mt-1">${U.escapeHtml(reg.nama_peserta)}</p></div>
            <div><p class="text-xs text-muted" style="text-transform:uppercase">Ukuran Kaos</p><p class="font-bold text-lg mt-1 text-primary">${U.escapeHtml(reg.ukuran_kaos)}</p></div>
            <div><p class="text-xs text-muted" style="text-transform:uppercase">Nickname / BIB</p><p class="font-mono font-bold mt-1">${U.escapeHtml(reg.nickname)}</p></div>
            <div><p class="text-xs text-muted" style="text-transform:uppercase">Invoice</p><p class="font-mono font-semibold mt-1">${U.escapeHtml(reg.invoice_number)}</p></div>
            <div><p class="text-xs text-muted" style="text-transform:uppercase">Event</p><p class="font-semibold mt-1">${U.escapeHtml(event ? event.title : '-')}</p></div>
            <div><p class="text-xs text-muted" style="text-transform:uppercase">Kategori</p><p class="font-semibold mt-1">${U.escapeHtml(category ? category.name : '-')}</p></div>
            <div><p class="text-xs text-muted" style="text-transform:uppercase">Email</p><p class="mt-1 text-sm">${U.escapeHtml(reg.email)}</p></div>
            <div><p class="text-xs text-muted" style="text-transform:uppercase">No. HP</p><p class="mt-1 text-sm">${U.escapeHtml(reg.phone)}</p></div>
            <div class="col-span-2"><p class="text-xs text-muted" style="text-transform:uppercase">Kontak Darurat</p><p class="mt-1 font-semibold">${U.escapeHtml(reg.kontak_darurat_nama)} — ${U.escapeHtml(reg.kontak_darurat_hp)}</p></div>
          </div>

          <div class="card card-pad-sm mb-6" style="background:var(--slate-50)">
            <p class="text-xs text-muted" style="text-transform:uppercase">Status Pengambilan</p>
            <p class="font-display font-bold text-xl mt-1 ${reg.is_taken ? 'text-green' : ''}">
              ${reg.is_taken ? '✓ Sudah diambil' : 'Belum diambil'}
            </p>
            ${reg.racepack_taken_at ? `<p class="text-xs text-muted mt-1">Waktu: ${U.formatDateTimeID(reg.racepack_taken_at)}</p>` : ''}
          </div>

          ${!reg.is_taken ? `
            <button type="button" id="btnConfirmRacepack" class="btn btn-primary btn-lg" data-hotspot>
              Konfirmasi Racepack Diambil
            </button>
          ` : `
            <a href="#/admin/racepack" class="btn btn-outline btn-lg">Kembali ke Monitor Racepack</a>
          `}
        </div>
      </div>
    `;

    root.innerHTML = renderAdminShell('Detail Racepack', content, 'racepack');
    bindAdminShellEvents();
    document.title = `Racepack ${reg.invoice_number} – Slawi Run Admin`;

    document.getElementById('btnConfirmRacepack')?.addEventListener('click', () => {
      S.confirmRacepack(reg.invoice_number);
      U.showToast(`Racepack ${reg.nama_peserta} dikonfirmasi sudah diambil!`, 'success');
      renderRacepackDetail(root, reg.invoice_number);
    });
  }

  window.SlawiRunDemo.AdminViews = {
    renderLogin,
    renderDashboard,
    renderEvents,
    renderEventForm,
    renderRegistrationsIndex,
    renderRegistrationsByCategory,
    renderRegistrationDetail,
    renderRegistrationCreate,
    renderVerification,
    renderPaymentMethods,
    renderApologyEmails,
    renderRacepackMonitor,
    renderRacepackDetail,
  };
})();
