/* ==========================================================
   Slawi Run Demo — Public & Participant Screens
   ========================================================== */
(function () {
  window.SlawiRunDemo = window.SlawiRunDemo || {};
  const U = window.SlawiRunDemo.Utils;
  const S = window.SlawiRunDemo.Store;

  let activeTimerId = null;

  function cleanup() {
    if (activeTimerId) {
      clearInterval(activeTimerId);
      activeTimerId = null;
    }
  }

  function renderPublicShell(contentHtml, activeKey) {
    const saved = S.getSavedNotificationItems();
    const bellCount = saved.length;
    return `
      <nav class="pub-nav no-print">
        <div class="container">
          <div class="pub-nav-inner">
            <a href="#/" class="pub-brand">
              <img src="assets/logo.jpeg" alt="Slawi Run">
              <span class="pub-brand-text">Slawi Run</span>
            </a>
            <div class="pub-links">
              <a href="#/" class="pub-link ${activeKey === 'home' ? 'active' : ''}">Beranda</a>
              <a href="#/events" class="pub-link ${activeKey === 'events' ? 'active' : ''}">Event</a>
            </div>
            <div class="pub-actions">
              <button type="button" class="bell-btn" id="btnOpenNotifications" aria-label="Pendaftaran tersimpan" data-hotspot>
                <svg class="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/>
                </svg>
                ${bellCount > 0 ? `<span class="bell-badge" id="navBellBadge">${bellCount}</span>` : ''}
              </button>
              <a href="#/admin/dashboard" class="btn btn-primary-soft btn-sm pub-admin-btn" data-hotspot>Admin</a>
              <button type="button" class="mobile-menu-btn" id="btnMobileMenu" aria-label="Buka menu">
                <svg class="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
        <div id="pubMobileDropdown" class="mobile-dropdown hidden">
          <a href="#/">Beranda</a>
          <a href="#/events">Semua Event</a>
          <a href="#/admin/dashboard" class="admin-link">Panel Admin</a>
        </div>
      </nav>

      <main class="pub-main">${contentHtml}</main>

      <footer class="pub-footer no-print">
        <div class="container">
          <div class="footer-grid">
            <div>
              <span class="footer-brand">Slawi Run</span>
              <p class="text-sm mt-2" style="color:#94a3b8;max-width:22rem">Platform terpercaya pendaftaran event lari di Indonesia. Mode demo statis interaktif — semua data disimpan lokal di browser Anda.</p>
            </div>
            <div>
              <h3 class="footer-title">Event</h3>
              <ul class="footer-links">
                <li><a href="#/events">Semua Event</a></li>
                <li><a href="#/events/slawi-run-2026">Slawi Run 2026</a></li>
                <li><a href="#/events/slawi-run-2026/paid-list">Daftar Peserta Terbayar</a></li>
              </ul>
            </div>
            <div>
              <h3 class="footer-title">Bantuan &amp; Demo</h3>
              <ul class="footer-links">
                <li><a href="#/admin/login">Masuk Panel Admin</a></li>
                <li><a href="#/reregister/slw-recovery-9a8b7c6d">Contoh Form Registrasi Ulang</a></li>
              </ul>
            </div>
          </div>
          <div class="footer-bottom">&copy; 2026 Slawi Run. Hak cipta dilindungi.</div>
        </div>
      </footer>
    `;
  }

  function bindPublicShellEvents() {
    const mobileBtn = document.getElementById('btnMobileMenu');
    const dropdown = document.getElementById('pubMobileDropdown');
    if (mobileBtn && dropdown) {
      mobileBtn.addEventListener('click', () => dropdown.classList.toggle('hidden'));
      dropdown.querySelectorAll('a').forEach((a) => {
        a.addEventListener('click', () => dropdown.classList.add('hidden'));
      });
    }
    const bellBtn = document.getElementById('btnOpenNotifications');
    if (bellBtn) {
      bellBtn.addEventListener('click', () => {
        window.SlawiRunDemo.App.openNotificationModal();
      });
    }
  }

  function renderEventCard(event, showCounts) {
    const eb = U.isEarlyBirdActive(event);
    const pct = U.getSlotPercent(event);
    const almostFull = pct >= 90 && event.is_active;
    const minPrice = U.getMinPrice(event);
    const cats = event.categories.slice(0, 3);
    const extra = event.categories.length - cats.length;

    return `
      <article class="event-card card-hover ${event.is_active ? '' : 'closed'}">
        <div class="event-card-media">
          <img src="${U.escapeHtml(event.image)}" alt="${U.escapeHtml(event.title)}">
          <div class="event-badges-left">
            <span class="badge badge-glass">${U.escapeHtml(event.location)}</span>
          </div>
          <div class="event-badges-right">
            ${event.is_virtual ? '<span class="badge badge-blue-solid">Virtual</span>' : ''}
            ${eb ? '<span class="badge badge-yellow-solid">Early Bird</span>' : ''}
            ${almostFull && !eb ? '<span class="badge badge-orange-solid">Hampir Penuh</span>' : ''}
          </div>
          ${!event.is_active ? `<div class="event-closed-overlay"><span>Pendaftaran Ditutup</span></div>` : ''}
        </div>
        <div class="event-card-body">
          <h3 class="event-card-title truncate">${U.escapeHtml(event.title)}</h3>
          <p class="event-card-meta">${U.formatDateID(event.date)} &bull; ${U.escapeHtml(event.time)}</p>
          ${showCounts ? `
            <p class="event-card-venue">
              <svg class="icon-sm" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
              ${U.escapeHtml(event.venue)}
            </p>
          ` : ''}
          <div class="event-chips">
            ${cats.map((c) => {
              const cnt = S.getCategoryRegistrationCount(c.id);
              return `<span class="chip">${U.escapeHtml(c.name)}${showCounts ? ` (${cnt}/${c.limit})` : ''}</span>`;
            }).join('')}
            ${extra > 0 ? `<span class="chip">+${extra}</span>` : ''}
          </div>
          <div class="mb-4">
            <div class="event-progress-meta">
              <span>${U.formatNumber(event.registered)} / ${U.formatNumber(event.slots)} peserta</span>
              <span>${pct}%${showCounts ? ' terisi' : ''}</span>
            </div>
            <div class="progress-track">
              <div class="progress-fill ${pct >= 90 ? 'warn' : ''}" style="width:${Math.min(pct, 100)}%"></div>
            </div>
          </div>
          <div class="event-card-foot">
            <div>
              <p class="event-price-lbl ${eb ? 'eb' : ''}">${eb ? 'Early Bird' : 'Mulai dari'}</p>
              <p class="event-price-val">${U.formatRupiah(minPrice)}</p>
            </div>
            <a href="#/events/${U.escapeHtml(event.slug)}" class="btn btn-primary btn-sm" data-hotspot>
              ${event.is_active ? 'Daftar' : 'Detail'}
            </a>
          </div>
        </div>
      </article>
    `;
  }

  function renderShirtSizeTable() {
    return `
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Ukuran</th>
              <th>Varian</th>
              <th>Lebar (cm)</th>
              <th>Panjang (cm)</th>
            </tr>
          </thead>
          <tbody>
            ${U.SHIRT_SIZES.map((s) => `
              <tr>
                <td class="font-bold text-primary">${U.escapeHtml(s.size)}</td>
                <td>${U.escapeHtml(s.variant)}</td>
                <td>${U.escapeHtml(s.width)}</td>
                <td>${U.escapeHtml(s.length)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  function renderVisualTicketHtml(reg, event, category) {
    const qrPayload = `slawirun/admin/racepack/${reg.invoice_number}`;
    return `
      <div id="ticket" class="ticket-card">
        <div class="ticket-header">
          <div>
            <div class="ticket-brand">Slawi<span>Run</span></div>
            <div class="text-xs" style="color:#b3ffe0;margin-top:2px">Platform Tiket Event Lari Indonesia</div>
          </div>
          <svg class="icon-lg" style="color:rgba(255,255,255,0.75)" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" d="M13 10V3L4 14h7v7l9-11h-7z"/>
          </svg>
        </div>

        <div class="ticket-bib-strip">
          <div>
            <p class="text-xs font-semibold" style="color:#64748b;text-transform:uppercase;letter-spacing:.12em;margin-bottom:6px">Nickname / BIB</p>
            <p class="ticket-bib-nickname">${U.escapeHtml(reg.nickname)}</p>
            <p style="color:#ffffff;font-weight:600;margin-top:8px">${U.escapeHtml(reg.nama_peserta)}</p>
          </div>
          <div class="text-right">
            <p class="font-display font-black text-2xl" style="color:#00d47b">${U.escapeHtml(category ? category.name : '-')}</p>
            <p class="text-xs" style="color:#cbd5e1;margin-top:4px;max-width:12rem">${U.escapeHtml(event ? event.title : '-')}</p>
            <p class="text-xs" style="color:#94a3b8;margin-top:8px">${event ? U.formatDateID(event.date) : '-'}</p>
            <p class="text-xs" style="color:#64748b">${event ? U.escapeHtml(event.time) : ''}</p>
          </div>
        </div>

        <div class="ticket-perforation">
          <div class="ticket-perforation-line"></div>
        </div>

        <div class="ticket-details">
          <p class="text-xs font-bold text-subtle" style="text-transform:uppercase;letter-spacing:.12em;margin-bottom:1rem">Detail Peserta</p>
          <div class="ticket-details-grid">
            <div>
              <p class="text-xs text-subtle">Nama Lengkap</p>
              <p class="font-semibold">${U.escapeHtml(reg.nama_peserta)}</p>
            </div>
            <div>
              <p class="text-xs text-subtle">Golongan Darah</p>
              <span class="badge badge-red" style="margin-top:2px;font-weight:700">${U.escapeHtml(reg.golongan_darah)}</span>
            </div>
            <div>
              <p class="text-xs text-subtle">Jenis Kelamin</p>
              <p class="font-semibold">${reg.jenis_kelamin === 'L' ? 'Laki-laki' : 'Perempuan'}</p>
            </div>
            <div>
              <p class="text-xs text-subtle">Ukuran Kaos</p>
              <p class="font-bold text-base">${U.escapeHtml(reg.ukuran_kaos)}</p>
            </div>
            <div>
              <p class="text-xs text-subtle">Lokasi</p>
              <p class="font-semibold">${U.escapeHtml(event ? event.venue : '-')}</p>
            </div>
            <div>
              <p class="text-xs text-subtle">Metode Bayar</p>
              <p class="font-semibold">
                ${U.escapeHtml(reg.payment_method || '-')}
                ${reg.is_early_bird ? '<span class="badge badge-yellow" style="margin-left:4px">Early Bird</span>' : ''}
              </p>
            </div>
            <div class="col-span-2" style="padding-top:.75rem;border-top:1px solid var(--gray-100)">
              <p class="text-xs text-subtle">Kontak Darurat</p>
              <p class="font-semibold">${U.escapeHtml(reg.kontak_darurat_nama)} — ${U.escapeHtml(reg.kontak_darurat_hp)}</p>
            </div>
          </div>
        </div>

        <div class="ticket-total-bar">
          <span class="text-sm text-muted font-medium">Total Dibayarkan</span>
          <span class="font-display font-black text-2xl text-green">${U.formatRupiah(reg.total)}</span>
        </div>

        <div class="ticket-qr-bar">
          <div class="ticket-qr-box">${U.generateQrSvg(qrPayload, 120)}</div>
          <div class="flex-1 min-w-0">
            <p class="text-xs text-subtle mb-1">Tunjukkan kode QR ini saat pengambilan racepack</p>
            <p class="font-mono font-bold text-sm">${U.escapeHtml(reg.invoice_number)}</p>
            <div class="mt-2">
              ${reg.payment_status === 'paid'
                ? `<span class="badge badge-green">✓ Pembayaran Lunas</span>`
                : U.statusBadge(reg.payment_status)}
              ${reg.is_taken ? `<span class="badge badge-blue" style="margin-left:4px">Racepack Sudah Diambil</span>` : ''}
            </div>
            <p class="text-xs text-green mt-2">
              ${reg.ticket_email_sent ? '✓ Tiket terkirim ke ' + U.escapeHtml(reg.email) : 'Menunggu pengiriman ke ' + U.escapeHtml(reg.email)}
            </p>
          </div>
        </div>
      </div>
    `;
  }

  // ========================================================
  // 1. HOME (#/)
  // ========================================================
  function renderHome(root) {
    cleanup();
    const events = S.getEvents();
    const html = `
      <section class="hero-section">
        <div class="container">
          <div class="hero-pill">
            <span class="pulse-dot"></span>
            Event Terbaru Tersedia
          </div>
          <h1 class="hero-title">Temukan Event Lari <span>Favoritmu</span></h1>
          <p class="hero-subtitle">Platform terpercaya untuk pendaftaran event lari di Indonesia. Bergabunglah dengan ribuan pelari dan raih prestasi terbaikmu bersama Slawi Run.</p>
          <div class="flex flex-wrap gap-3">
            <a href="#/events" class="btn btn-accent btn-lg" data-hotspot>
              Jelajahi Event
              <svg class="icon-sm" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
            </a>
            <a href="#/admin/dashboard" class="btn btn-outline btn-lg" data-hotspot>
              Lihat Panel Admin
            </a>
          </div>
        </div>
      </section>

      <section class="stats-strip">
        <div class="container">
          <div class="stats-grid-4">
            <div><p class="stat-num">150+</p><p class="stat-lbl">Event Terselenggara</p></div>
            <div><p class="stat-num">50K+</p><p class="stat-lbl">Pelari Terdaftar</p></div>
            <div><p class="stat-num">34</p><p class="stat-lbl">Provinsi</p></div>
            <div><p class="stat-num">4.9</p><p class="stat-lbl">Rating Pengguna</p></div>
          </div>
        </div>
      </section>

      <section class="section-pad">
        <div class="container">
          <div class="section-head">
            <div>
              <h2 class="section-title">Event Lari Mendatang</h2>
              <p class="text-muted text-sm mt-1">Temukan dan daftarkan dirimu di event lari terbaik</p>
            </div>
            <a href="#/events" class="text-sm font-semibold text-primary">Lihat Semua &rarr;</a>
          </div>
          <div class="events-grid">
            ${events.map((ev) => renderEventCard(ev, false)).join('')}
          </div>
        </div>
      </section>
    `;
    root.innerHTML = renderPublicShell(html, 'home');
    bindPublicShellEvents();
    document.title = 'Beranda – Slawi Run';
  }

  // ========================================================
  // 2. EVENTS CATALOG (#/events)
  // ========================================================
  function renderEventsCatalog(root) {
    cleanup();
    const events = S.getEvents();
    const locations = [...new Set(events.map((e) => e.location))];

    const html = `
      <div class="container section-pad">
        <h1 class="section-title" style="font-size:1.95rem">Event Lari Mendatang</h1>
        <p class="text-muted text-sm mt-1 mb-6">Temukan dan daftarkan dirimu di event lari terbaik</p>

        <div class="card card-pad-sm mb-8">
          <div class="filters-grid">
            <div class="input-icon-wrap">
              <svg class="icon-sm input-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
              <input type="text" id="filterQuery" class="form-input form-input-sm" placeholder="Cari event...">
            </div>
            <select id="filterLocation" class="form-select form-select-sm">
              <option value="">Semua Lokasi</option>
              ${locations.map((loc) => `<option value="${U.escapeHtml(loc)}">${U.escapeHtml(loc)}</option>`).join('')}
            </select>
            <select id="filterCategory" class="form-select form-select-sm">
              <option value="">Semua Kategori</option>
              <option value="5K">5K</option>
              <option value="10K">10K</option>
              <option value="Half Marathon">Half Marathon</option>
              <option value="Full Marathon">Full Marathon</option>
            </select>
            <div class="flex gap-2">
              <select id="filterSort" class="form-select form-select-sm flex-1">
                <option value="date_asc">Tanggal Terdekat</option>
                <option value="date_desc">Tanggal Terjauh</option>
              </select>
              <button type="button" id="filterResetBtn" class="btn btn-outline btn-sm">Reset</button>
            </div>
          </div>
        </div>

        <div id="catalogResults"></div>
      </div>
    `;
    root.innerHTML = renderPublicShell(html, 'events');
    bindPublicShellEvents();
    document.title = 'Semua Event – Slawi Run';

    const qEl = document.getElementById('filterQuery');
    const locEl = document.getElementById('filterLocation');
    const catEl = document.getElementById('filterCategory');
    const sortEl = document.getElementById('filterSort');
    const resultsEl = document.getElementById('catalogResults');

    function updateGrid() {
      const q = qEl.value.trim().toLowerCase();
      const loc = locEl.value;
      const cat = catEl.value;
      const sort = sortEl.value;

      let list = S.getEvents().filter((e) => {
        if (q && !(`${e.title} ${e.location} ${e.venue}`.toLowerCase().includes(q))) return false;
        if (loc && e.location !== loc) return false;
        if (cat && !e.categories.some((c) => c.name.toLowerCase().includes(cat.toLowerCase()))) return false;
        return true;
      });

      list = list.slice().sort((a, b) => {
        const da = new Date(a.date).getTime();
        const db = new Date(b.date).getTime();
        return sort === 'date_desc' ? db - da : da - db;
      });

      if (list.length === 0) {
        resultsEl.innerHTML = `
          <div class="card card-pad text-center" style="padding:3.5rem 1.5rem">
            <p class="font-semibold text-muted mb-2">Tidak ada event ditemukan</p>
            <button type="button" class="btn btn-primary-soft btn-sm" id="emptyResetBtn">Reset Filter</button>
          </div>
        `;
        document.getElementById('emptyResetBtn')?.addEventListener('click', () => {
          qEl.value = '';
          locEl.value = '';
          catEl.value = '';
          sortEl.value = 'date_asc';
          updateGrid();
        });
        return;
      }

      resultsEl.innerHTML = `<div class="events-grid">${list.map((ev) => renderEventCard(ev, true)).join('')}</div>`;
    }

    qEl.addEventListener('input', updateGrid);
    locEl.addEventListener('change', updateGrid);
    catEl.addEventListener('change', updateGrid);
    sortEl.addEventListener('change', updateGrid);
    document.getElementById('filterResetBtn').addEventListener('click', () => {
      qEl.value = '';
      locEl.value = '';
      catEl.value = '';
      sortEl.value = 'date_asc';
      updateGrid();
    });
    updateGrid();
  }

  // ========================================================
  // 3. EVENT DETAIL (#/events/:slug)
  // ========================================================
  function renderEventDetail(root, slug) {
    cleanup();
    const event = S.getEventBySlug(slug);
    if (!event) {
      root.innerHTML = renderPublicShell(`
        <div class="container-sm section-pad text-center">
          <div class="card card-pad">
            <h1 class="section-title mb-2">Event tidak ditemukan</h1>
            <a href="#/events" class="btn btn-primary mt-4">Kembali ke Semua Event</a>
          </div>
        </div>
      `, 'events');
      bindPublicShellEvents();
      return;
    }

    const eb = U.isEarlyBirdActive(event);
    const pct = U.getSlotPercent(event);
    const paidCount = S.getState().registrations.filter(
      (r) => Number(r.event_id) === Number(event.id) && r.payment_status === 'paid'
    ).length;

    const html = `
      <div class="container-md section-pad">
        <a href="#/events" class="back-link">
          <svg class="icon-sm" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg>
          Kembali ke Event
        </a>

        <div class="detail-hero">
          <img src="${U.escapeHtml(event.image)}" alt="${U.escapeHtml(event.title)}">
          <div class="detail-hero-scrim"></div>
          <div class="detail-hero-content">
            <div class="flex flex-wrap gap-2">
              <span class="badge badge-glass-dark">${U.escapeHtml(event.location)}</span>
              ${event.is_virtual ? '<span class="badge badge-blue-solid">Virtual Run</span>' : ''}
              ${eb ? '<span class="badge badge-yellow-solid">Early Bird Aktif</span>' : ''}
              ${!event.is_active ? '<span class="badge badge-red">Pendaftaran Ditutup</span>' : ''}
            </div>
            <h1 class="detail-hero-title">${U.escapeHtml(event.title)}</h1>
          </div>
        </div>

        <div class="paid-list-banner">
          <div>
            <p class="font-bold">Temukan nama Anda di daftar peserta terbayar (${paidCount} terverifikasi)</p>
            <p class="text-sm" style="color:var(--primary-100)">Klik tombol berikut untuk membuka kartu pendaftaran &amp; kode QR BIB Anda.</p>
          </div>
          <a href="#/events/${U.escapeHtml(event.slug)}/paid-list" class="btn btn-outline" style="color:var(--primary-700)" data-hotspot>
            Lihat Daftar Peserta Sudah Bayar
          </a>
        </div>

        <div class="detail-layout">
          <div class="flex flex-col gap-6">
            <div class="quick-info-grid">
              <div class="quick-info-card">
                <p class="text-xs text-muted mb-1">Tanggal</p>
                <p class="font-semibold text-sm">${U.formatDateID(event.date)}</p>
              </div>
              <div class="quick-info-card">
                <p class="text-xs text-muted mb-1">Waktu</p>
                <p class="font-semibold text-sm">${U.escapeHtml(event.time)}</p>
              </div>
              <div class="quick-info-card">
                <p class="text-xs text-muted mb-1">Peserta</p>
                <p class="font-semibold text-sm">${U.formatNumber(event.registered)}/${U.formatNumber(event.slots)}</p>
              </div>
            </div>

            <div class="card card-pad">
              <h2 class="font-display font-bold text-lg mb-3">Tentang Event</h2>
              <p class="text-sm" style="color:var(--slate-600);line-height:1.7">${U.escapeHtml(event.description)}</p>
            </div>

            <div class="card card-pad">
              <h2 class="font-display font-bold text-lg mb-4">Yang Kamu Dapatkan</h2>
              <div class="highlights-grid">
                ${event.highlights.map((h) => `
                  <div class="flex items-center gap-2 text-sm" style="color:var(--slate-700)">
                    <svg class="icon text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
                    <span>${U.escapeHtml(h)}</span>
                  </div>
                `).join('')}
              </div>
            </div>

            ${!event.is_virtual ? `
              <div class="card card-pad">
                <h2 class="font-display font-bold text-lg mb-3">Lokasi</h2>
                <div class="flex items-start gap-3">
                  <svg class="icon text-primary" style="margin-top:2px" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                  <div>
                    <p class="font-semibold">${U.escapeHtml(event.venue)}</p>
                    <p class="text-sm text-muted">${U.escapeHtml(event.location)}</p>
                  </div>
                </div>
              </div>
            ` : ''}

            <div class="card card-pad">
              <h2 class="font-display font-bold text-lg mb-2">Panduan Ukuran Kaos</h2>
              <p class="text-sm text-muted mb-4">Semua ukuran dalam sentimeter (cm). <span class="text-blue font-semibold">Sport</span> lebih kecil selisih 1 ukuran.</p>
              ${renderShirtSizeTable()}
              <p class="text-xs text-subtle mt-3">* Ukuran bisa berbeda ±2 cm. Disarankan memilih 1 ukuran lebih besar.</p>
            </div>
          </div>

          <div class="detail-sticky">
            <div class="card card-pad">
              <h3 class="font-display font-bold text-lg mb-3">Pilih Kategori</h3>
              ${eb ? `
                <div class="alert alert-warning mb-4" style="padding:.65rem .85rem;font-size:.78rem">
                  <span>⏱</span>
                  <span>Early Bird hemat 10%! Berakhir <strong>${U.formatDateID(event.early_bird_until)}</strong></span>
                </div>
              ` : ''}

              ${!event.is_active ? `
                <div class="alert alert-error mb-4">
                  <span>Pendaftaran untuk event ini telah ditutup.</span>
                </div>
              ` : ''}

              <div class="flex flex-col gap-3 mb-4">
                ${event.categories.map((cat) => {
                  const cnt = S.getCategoryRegistrationCount(cat.id);
                  const isFull = !event.is_active || cnt >= cat.limit;
                  const href = isFull ? 'javascript:void(0)' : `#/checkout/${event.slug}/${cat.id}`;
                  return `
                    <a href="${href}" class="category-option ${isFull ? 'is-full' : ''}" ${isFull ? 'aria-disabled="true"' : 'data-hotspot'}>
                      <div>
                        <p class="font-semibold text-sm">${U.escapeHtml(cat.name)}</p>
                        <p class="text-xs text-muted mt-1">Kuota: ${cnt}/${cat.limit}${cnt >= cat.limit ? ' (Penuh)' : ''}</p>
                      </div>
                      <div class="text-right">
                        ${eb && cat.early_bird_price ? `
                          <p class="text-xs text-subtle" style="text-decoration:line-through">${U.formatRupiah(cat.normal_price)}</p>
                          <p class="font-bold text-yellow">${U.formatRupiah(cat.early_bird_price)}</p>
                        ` : `
                          <p class="font-bold text-primary">${U.formatRupiah(cat.normal_price)}</p>
                        `}
                      </div>
                    </a>
                  `;
                }).join('')}
              </div>

              <div class="mb-3">
                <div class="event-progress-meta">
                  <span>${U.formatNumber(event.registered)} / ${U.formatNumber(event.slots)} slot terisi</span>
                  <span>${pct}%</span>
                </div>
                <div class="progress-track lg">
                  <div class="progress-fill ${pct >= 90 ? 'warn' : ''}" style="width:${Math.min(pct, 100)}%"></div>
                </div>
              </div>
              <p class="text-xs text-muted text-center">Dengan melanjutkan, kamu menyetujui Syarat &amp; Ketentuan</p>
            </div>
          </div>
        </div>
      </div>
    `;

    root.innerHTML = renderPublicShell(html, 'events');
    bindPublicShellEvents();
    document.title = `${event.title} – Slawi Run`;
  }

  // ========================================================
  // 4. PAID PARTICIPANTS LIST (#/events/:slug/paid-list)
  // ========================================================
  function renderPaidList(root, slug) {
    cleanup();
    const event = S.getEventBySlug(slug);
    if (!event) {
      window.location.hash = '#/events';
      return;
    }

    const paidRegs = S.getState().registrations.filter(
      (r) => Number(r.event_id) === Number(event.id) && r.payment_status === 'paid'
    );

    const html = `
      <div class="container-md section-pad">
        <a href="#/events/${U.escapeHtml(event.slug)}" class="back-link">
          <svg class="icon-sm" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg>
          Kembali ke event
        </a>

        <div class="card card-pad">
          <div class="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <p class="text-sm font-semibold text-primary">Event</p>
              <h1 class="section-title">${U.escapeHtml(event.title)}</h1>
              <p class="text-sm text-muted mt-1">Temukan nama Anda di daftar peserta yang sudah terbayar, lalu klik tombol "Lihat Kartu".</p>
            </div>
            <span class="badge badge-green" style="padding:.5rem 1rem;font-size:.85rem">
              ${U.formatNumber(paidRegs.length)} peserta terbayar
            </span>
          </div>

          ${paidRegs.length === 0 ? `
            <div class="alert alert-info text-center justify-center" style="padding:2.5rem 1rem">
              <div>
                <p class="font-semibold mb-1">Belum ada peserta yang sudah terbayar.</p>
                <p class="text-xs">Silakan kembali lagi setelah pembayaran diverifikasi oleh admin.</p>
              </div>
            </div>
          ` : `
            <div class="mb-4">
              <div class="input-icon-wrap" style="max-width:24rem">
                <svg class="icon-sm input-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
                <input type="text" id="paidSearchInput" class="form-input form-input-sm" placeholder="Cari nama peserta atau BIB...">
              </div>
            </div>
            <div class="table-wrap">
              <table class="data-table">
                <thead>
                  <tr>
                    <th>Lihat Kartu</th>
                    <th>Nama BIB</th>
                    <th>Nama Peserta</th>
                    <th>Kategori</th>
                    <th>Status Racepack</th>
                  </tr>
                </thead>
                <tbody id="paidListBody"></tbody>
              </table>
            </div>
          `}
        </div>
      </div>
    `;

    root.innerHTML = renderPublicShell(html, 'events');
    bindPublicShellEvents();
    document.title = `Peserta Terbayar – ${event.title}`;

    const tbody = document.getElementById('paidListBody');
    const searchEl = document.getElementById('paidSearchInput');
    if (tbody) {
      function drawRows(term) {
        const q = (term || '').trim().toLowerCase();
        const filtered = paidRegs.filter((r) =>
          !q || r.nama_peserta.toLowerCase().includes(q) || r.nickname.toLowerCase().includes(q)
        );
        if (filtered.length === 0) {
          tbody.innerHTML = `<tr><td colspan="5" class="text-center text-muted" style="padding:2rem">Tidak ada nama yang cocok.</td></tr>`;
          return;
        }
        tbody.innerHTML = filtered.map((r) => {
          const cat = S.getCategory(event, r.event_category_id);
          return `
            <tr>
              <td>
                <a href="#/checkout/success/${U.escapeHtml(r.invoice_number)}" class="btn btn-primary btn-sm btn-pill" data-hotspot>Lihat Kartu</a>
              </td>
              <td class="font-mono font-bold text-primary">${U.escapeHtml(r.nickname)}</td>
              <td class="font-semibold">${U.escapeHtml(r.nama_peserta)}</td>
              <td>${U.escapeHtml(cat ? cat.name : '-')}</td>
              <td>${r.is_taken ? '<span class="badge badge-blue">Sudah Diambil</span>' : '<span class="badge badge-gray">Belum Diambil</span>'}</td>
            </tr>
          `;
        }).join('');
      }
      drawRows('');
      searchEl?.addEventListener('input', () => drawRows(searchEl.value));
    }
  }

  // ========================================================
  // 5. CHECKOUT FORM (#/checkout/:slug/:categoryId)
  // ========================================================
  function renderCheckout(root, slug, categoryId) {
    cleanup();
    const event = S.getEventBySlug(slug);
    const category = S.getCategory(event, categoryId);
    if (!event || !category) {
      window.location.hash = '#/events';
      return;
    }

    const eb = U.isEarlyBirdActive(event) && Boolean(category.early_bird_price);
    const subtotal = eb ? category.early_bird_price : category.normal_price;
    const total = subtotal + S.ADMIN_FEE;
    const count = S.getCategoryRegistrationCount(category.id);
    const isFull = !event.is_active || count >= category.limit;

    const html = `
      <div class="container-md section-pad">
        <div class="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div class="flex items-center gap-3">
            <a href="#/events/${U.escapeHtml(event.slug)}" class="btn btn-ghost btn-sm" aria-label="Kembali">
              <svg class="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg>
            </a>
            <div>
              <h1 class="section-title">Checkout</h1>
              <p class="text-sm text-muted">${U.escapeHtml(event.title)} – ${U.escapeHtml(category.name)}</p>
            </div>
          </div>
          <button type="button" id="btnAutoFillDemo" class="btn btn-blue-soft btn-sm" data-hotspot>
            ✨ Isi Data Contoh
          </button>
        </div>

        ${isFull ? `
          <div class="alert alert-orange mb-6">
            <span>⚠</span>
            <div>
              <p class="font-bold">Kuota Kategori Penuh</p>
              <p class="text-sm">Maaf, kuota untuk kategori "${U.escapeHtml(category.name)}" telah penuh. <a href="#/events/${U.escapeHtml(event.slug)}" style="text-decoration:underline;font-weight:600">Pilih kategori lain</a>.</p>
            </div>
          </div>
        ` : ''}

        <div id="checkoutError" class="alert alert-error mb-6 hidden"></div>

        <form id="checkoutForm">
          <div class="detail-layout">
            <div class="flex flex-col gap-6">
              <div class="card card-pad">
                <h2 class="font-display font-bold text-lg mb-4">Data Peserta</h2>
                <div class="form-grid-2">
                  <div class="form-group col-span-2">
                    <label class="form-label">Nama Lengkap <span class="hint">(sesuai KTP – untuk keperluan data)</span></label>
                    <input type="text" name="nama_peserta" class="form-input" placeholder="Nama sesuai KTP / Paspor" required>
                  </div>
                  <div class="form-group">
                    <label class="form-label">No. KTP / Identitas <span class="hint">(16 digit)</span></label>
                    <input type="text" name="no_ktp" class="form-input font-mono" placeholder="16 digit KTP" maxlength="16" pattern="\\d{16}" required>
                  </div>
                  <div class="form-group">
                    <label class="form-label">Nickname <span class="hint">(dicetak di BIB dada)</span></label>
                    <input type="text" name="nickname" class="form-input" placeholder="Cth: PelariTegal, Pak Budi" maxlength="30" required>
                    <span class="form-help">Bebas diisi apa saja, maks. 30 karakter.</span>
                  </div>
                  <div class="form-group">
                    <label class="form-label">Email</label>
                    <input type="email" name="email" class="form-input" placeholder="nama@email.com" required>
                  </div>
                  <div class="form-group">
                    <label class="form-label">No. HP (WhatsApp)</label>
                    <input type="tel" name="phone" class="form-input" placeholder="08xxxxxxxxxx" required>
                  </div>
                  <div class="form-group">
                    <label class="form-label">Tanggal Lahir</label>
                    <input type="date" name="tanggal_lahir" class="form-input" required>
                  </div>
                  <div class="form-group">
                    <label class="form-label">Jenis Kelamin</label>
                    <select name="jenis_kelamin" class="form-select" required>
                      <option value="">Pilih</option>
                      <option value="L">Laki-laki</option>
                      <option value="P">Perempuan</option>
                    </select>
                  </div>
                  <div class="form-group">
                    <label class="form-label">Golongan Darah</label>
                    <select name="golongan_darah" class="form-select" required>
                      <option value="">Pilih</option>
                      ${['A','B','AB','O','A+','A-','B+','B-','AB+','AB-','O+','O-'].map((g) => `<option value="${g}">${g}</option>`).join('')}
                    </select>
                  </div>
                  <div class="form-group col-span-2">
                    <label class="form-label">Ukuran Kaos</label>
                    <div class="size-pills">
                      ${U.SHIRT_SIZES.map((s) => `
                        <label class="size-pill ${s.isSport ? 'sport' : ''}">
                          <input type="radio" name="ukuran_kaos" value="${U.escapeHtml(s.value)}" required>
                          <span>${U.escapeHtml(s.size)}${s.isSport ? ' Sport' : ''}</span>
                        </label>
                      `).join('')}
                    </div>
                    <p class="form-help mt-1"><span class="text-blue font-semibold">Sport</span> lebih kecil selisih 1 ukuran.</p>
                    <details class="size-details mt-2">
                      <summary>Lihat panduan ukuran kaos</summary>
                      <div class="card mt-2" style="overflow:hidden">${renderShirtSizeTable()}</div>
                    </details>
                  </div>
                </div>
              </div>

              <div class="card card-pad">
                <h2 class="font-display font-bold text-lg mb-4">Kontak Darurat</h2>
                <div class="form-grid-2">
                  <div class="form-group">
                    <label class="form-label">Nama</label>
                    <input type="text" name="kontak_darurat_nama" class="form-input" placeholder="Nama keluarga / teman dekat" required>
                  </div>
                  <div class="form-group">
                    <label class="form-label">No. HP</label>
                    <input type="tel" name="kontak_darurat_hp" class="form-input" placeholder="08xxxxxxxxxx" required>
                  </div>
                </div>
              </div>
            </div>

            <div class="detail-sticky">
              <div class="card card-pad">
                <h2 class="font-display font-bold text-lg mb-4">Ringkasan Pesanan</h2>
                <div class="flex gap-3 mb-4" style="padding-bottom:1rem;border-bottom:1px solid var(--gray-100)">
                  <img src="${U.escapeHtml(event.image)}" alt="${U.escapeHtml(event.title)}" class="order-thumb">
                  <div class="min-w-0">
                    <h3 class="font-semibold text-sm">${U.escapeHtml(event.title)}</h3>
                    <p class="text-xs text-muted mt-1">${U.formatDateID(event.date)}</p>
                    <p class="text-xs text-primary font-semibold mt-1">${U.escapeHtml(category.name)}</p>
                  </div>
                </div>

                <div class="flex flex-col gap-2 text-sm mb-4" style="padding-bottom:1rem;border-bottom:1px solid var(--gray-100)">
                  <div class="flex justify-between">
                    <span class="text-muted">Harga tiket</span>
                    ${eb ? `
                      <div class="text-right">
                        <span class="text-xs text-subtle" style="text-decoration:line-through">${U.formatRupiah(category.normal_price)}</span><br>
                        <span class="font-semibold text-yellow">${U.formatRupiah(category.early_bird_price)}</span>
                      </div>
                    ` : `<span class="font-semibold">${U.formatRupiah(category.normal_price)}</span>`}
                  </div>
                  ${eb ? `
                    <div class="flex justify-between text-xs text-green font-semibold">
                      <span>Diskon Early Bird (10%)</span>
                      <span>−${U.formatRupiah(category.normal_price - category.early_bird_price)}</span>
                    </div>
                  ` : ''}
                  <div class="flex justify-between text-muted">
                    <span>Biaya Admin</span>
                    <span>${U.formatRupiah(S.ADMIN_FEE)}</span>
                  </div>
                </div>

                <div class="flex justify-between items-center mb-4">
                  <span class="font-semibold">Total Bayar</span>
                  <span class="font-display font-bold text-xl text-green">${U.formatRupiah(total)}</span>
                </div>

                <div class="alert alert-info mb-4" style="padding:.7rem .85rem;font-size:.78rem">
                  <span>✉</span>
                  <span>Tiket akan dikirimkan ke email kamu setelah pembayaran berhasil.</span>
                </div>

                <button type="submit" class="btn btn-accent btn-lg btn-block" ${isFull ? 'disabled' : ''} data-hotspot>
                  Bayar &amp; Dapatkan Tiket
                </button>
                <p class="text-xs text-subtle text-center mt-3">Dengan klik ini, kamu menyetujui Syarat &amp; Ketentuan</p>
              </div>
            </div>
          </div>
        </form>
      </div>
    `;

    root.innerHTML = renderPublicShell(html, 'events');
    bindPublicShellEvents();
    document.title = `Checkout – ${event.title}`;

    const form = document.getElementById('checkoutForm');
    document.getElementById('btnAutoFillDemo')?.addEventListener('click', () => {
      form.nama_peserta.value = 'Putra Adriansyah';
      form.no_ktp.value = '3328101205950088';
      form.nickname.value = 'PUTRA-RUN';
      form.email.value = 'putra.adriansyah@email.id';
      form.phone.value = '081298765432';
      form.tanggal_lahir.value = '1995-05-12';
      form.jenis_kelamin.value = 'L';
      form.golongan_darah.value = 'O';
      const lRadio = form.querySelector('input[name="ukuran_kaos"][value="L-sport"]');
      if (lRadio) lRadio.checked = true;
      form.kontak_darurat_nama.value = 'Dina Kartika';
      form.kontak_darurat_hp.value = '081345678901';
      U.showToast('Data contoh berhasil diisi!', 'info');
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const errBox = document.getElementById('checkoutError');
      errBox.classList.add('hidden');
      const fd = new FormData(form);
      const data = Object.fromEntries(fd.entries());

      if (!/^\d{16}$/.test(data.no_ktp)) {
        errBox.textContent = 'No. KTP harus terdiri dari 16 digit angka.';
        errBox.classList.remove('hidden');
        return;
      }

      try {
        const reg = S.createRegistration({
          ...data,
          event_id: event.id,
          event_category_id: category.id,
        });
        U.showToast(`Pendaftaran berhasil! Invoice ${reg.invoice_number}`, 'success');
        window.location.hash = `#/checkout/pending/${reg.invoice_number}`;
      } catch (err) {
        errBox.textContent = err.message || 'Gagal memproses pendaftaran.';
        errBox.classList.remove('hidden');
      }
    });
  }

  // ========================================================
  // 6. PENDING PAYMENT (#/checkout/pending/:invoice)
  //    Showcases all 3 payment flows via interactive tabs
  // ========================================================
  function renderPendingPayment(root, invoice) {
    cleanup();
    const reg = S.getRegistrationByInvoice(invoice);
    if (!reg) {
      root.innerHTML = renderPublicShell(`
        <div class="container-sm section-pad text-center">
          <div class="card card-pad">
            <h1 class="section-title mb-2">Invoice tidak ditemukan</h1>
            <a href="#/events" class="btn btn-primary mt-4">Jelajahi Event</a>
          </div>
        </div>
      `, 'events');
      bindPublicShellEvents();
      return;
    }

    if (reg.payment_status === 'paid') {
      window.location.hash = `#/checkout/success/${reg.invoice_number}`;
      return;
    }

    const event = S.getEventById(reg.event_id);
    const category = S.getCategory(event, reg.event_category_id);
    const methods = S.getActivePaymentMethods();
    let activeTab = 'manual';
    let countdownSec = 30 * 60;

    function draw() {
      const html = `
        <div class="container-md section-pad">
          <div class="text-center mb-8">
            <div class="status-icon-circle yellow">
              <svg class="icon-lg" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
            </div>
            <h1 class="section-title" style="font-size:1.85rem">Selesaikan Pembayaran</h1>
            <p class="text-sm text-muted mt-1">Invoice: <span class="font-mono font-bold" style="color:var(--slate-800)">${U.escapeHtml(reg.invoice_number)}</span></p>
            ${reg.whatsapp_confirmed_at ? `
              <div class="mt-3"><span class="badge badge-green">✓ Konfirmasi WhatsApp tercatat — menunggu verifikasi Admin</span></div>
            ` : ''}
          </div>

          <div class="gateway-tabs" role="tablist">
            <button type="button" class="gateway-tab ${activeTab === 'manual' ? 'active' : ''}" data-tab="manual" data-hotspot>
              Manual + WhatsApp
            </button>
            <button type="button" class="gateway-tab ${activeTab === 'midtrans' ? 'active' : ''}" data-tab="midtrans" data-hotspot>
              Midtrans Snap (Simulasi)
            </button>
            <button type="button" class="gateway-tab ${activeTab === 'ipaymu' ? 'active' : ''}" data-tab="ipaymu" data-hotspot>
              iPaymu (Simulasi)
            </button>
          </div>

          <div class="detail-layout">
            <div>
              ${activeTab === 'manual' ? renderManualTab() : activeTab === 'midtrans' ? renderMidtransTab() : renderIpaymuTab()}
            </div>

            <div>
              <div class="card card-pad">
                <h3 class="font-display font-bold text-lg mb-4">Ringkasan Pendaftaran</h3>
                <div class="flex flex-col gap-3 mb-4" style="padding-bottom:1rem;border-bottom:1px solid var(--gray-100)">
                  <div>
                    <p class="text-xs text-subtle">Nama Peserta</p>
                    <p class="font-semibold">${U.escapeHtml(reg.nama_peserta)}</p>
                  </div>
                  <div>
                    <p class="text-xs text-subtle">Event</p>
                    <p class="text-sm">${U.escapeHtml(event ? event.title : '-')}</p>
                  </div>
                  <div>
                    <p class="text-xs text-subtle">Kategori</p>
                    <p class="font-semibold">${U.escapeHtml(category ? category.name : '-')}</p>
                  </div>
                </div>
                <div class="flex flex-col gap-2 text-sm">
                  <div class="flex justify-between"><span class="text-muted">Harga Tiket</span><span class="font-semibold">${U.formatRupiah(reg.subtotal)}</span></div>
                  <div class="flex justify-between"><span class="text-muted">Biaya Admin</span><span class="font-semibold">${U.formatRupiah(reg.admin_fee)}</span></div>
                  <div class="flex justify-between text-base font-bold" style="padding-top:.65rem;border-top:1px solid var(--gray-100)">
                    <span>Total</span>
                    <span class="text-green">${U.formatRupiah(reg.total)}</span>
                  </div>
                </div>
                <div class="mt-6" style="padding-top:1rem;border-top:1px solid var(--gray-100)">
                  <p class="text-xs font-semibold text-subtle mb-2">QR Code Invoice</p>
                  <div style="width:128px;height:128px;margin:0 auto;padding:6px;background:var(--slate-50);border-radius:var(--radius-lg)">
                    ${U.generateQrSvg(reg.invoice_number, 116)}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;

      root.innerHTML = renderPublicShell(html, 'events');
      bindPublicShellEvents();
      document.title = `Pembayaran ${reg.invoice_number} – Slawi Run`;

      root.querySelectorAll('.gateway-tab').forEach((btn) => {
        btn.addEventListener('click', () => {
          cleanup();
          activeTab = btn.dataset.tab;
          draw();
        });
      });

      // Manual tab handlers
      root.querySelectorAll('[data-open-pm]').forEach((card) => {
        card.addEventListener('click', () => openPaymentMethodModal(Number(card.dataset.openPm), reg));
      });
      document.getElementById('btnConfirmWA')?.addEventListener('click', () => {
        S.confirmWhatsApp(reg.invoice_number, 'QRIS / Transfer');
        U.showToast('Konfirmasi WhatsApp dikirim! Silakan verifikasi di Panel Admin.', 'success');
        draw();
      });
      document.getElementById('btnCancelReg')?.addEventListener('click', () => {
        if (confirm('Apakah Anda yakin ingin membatalkan pendaftaran ini?')) {
          S.cancelRegistration(reg.invoice_number);
          U.showToast('Pendaftaran dibatalkan.', 'info');
          window.location.hash = '#/events';
        }
      });

      // Midtrans simulator handler
      document.getElementById('btnOpenSnapModal')?.addEventListener('click', () => {
        openMidtransSnapModal(reg);
      });

      // iPaymu simulator handlers
      document.getElementById('btnIpaymuCheck')?.addEventListener('click', () => {
        U.showToast('Status: Masih menunggu pembayaran (simulasi).', 'info');
      });
      document.getElementById('btnIpaymuPay')?.addEventListener('click', () => {
        cleanup();
        S.completePayment(reg.invoice_number, 'iPaymu (VA / QRIS)');
        U.showToast('Pembayaran iPaymu berhasil diverifikasi!', 'success');
        window.location.hash = `#/checkout/success/${reg.invoice_number}`;
      });

      if (activeTab === 'ipaymu') {
        const timerEl = document.getElementById('ipaymuTimer');
        const tick = () => {
          if (!timerEl) return;
          const m = String(Math.floor(countdownSec / 60)).padStart(2, '0');
          const s = String(countdownSec % 60).padStart(2, '0');
          timerEl.textContent = `${m}:${s}`;
          if (countdownSec > 0) countdownSec--;
        };
        tick();
        activeTimerId = setInterval(tick, 1000);
      }
    }

    function renderManualTab() {
      return `
        <div class="card card-pad">
          <h3 class="font-display font-bold text-lg mb-2">Pilih Metode Pembayaran</h3>
          <p class="text-sm text-muted mb-4">Klik salah satu metode untuk melihat instruksi pembayaran dan kode QRIS.</p>
          <div class="payment-methods-grid mb-6">
            ${methods.map((m) => `
              <button type="button" class="payment-method-card" data-open-pm="${m.id}" data-hotspot>
                <div class="pm-icon-box">
                  ${m.icon
                    ? `<img src="${U.escapeHtml(m.icon)}" alt="${U.escapeHtml(m.name)}" style="width:100%;height:100%;object-fit:contain;padding:4px">`
                    : U.escapeHtml(m.name.slice(0, 2).toUpperCase())}
                </div>
                <span class="text-sm font-semibold">${U.escapeHtml(m.name)}</span>
              </button>
            `).join('')}
          </div>

          <div class="flex flex-col gap-3" style="padding-top:1rem;border-top:1px solid var(--gray-100)">
            <button type="button" id="btnConfirmWA" class="btn btn-whatsapp btn-lg btn-block" data-hotspot>
              <svg class="icon-sm" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347"/></svg>
              Sudah Bayar? Konfirmasi via WhatsApp
            </button>
            ${reg.whatsapp_confirmed_at ? `
              <a href="#/admin/verification" class="btn btn-blue-soft btn-block">
                Lanjutkan Demo: Verifikasi di Panel Admin &rarr;
              </a>
            ` : ''}
            <button type="button" id="btnCancelReg" class="btn btn-danger-soft btn-block">
              Batalkan Pendaftaran
            </button>
          </div>
        </div>
      `;
    }

    function renderMidtransTab() {
      return `
        <div class="gateway-panel-midtrans text-center">
          <div class="status-icon-circle cyan">
            <svg class="icon-lg" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"/></svg>
          </div>
          <h3 class="font-display font-bold text-xl mb-1">Midtrans Snap Pembayaran</h3>
          <p class="text-sm text-muted mb-6">Simulasi popup pembayaran otomatis Midtrans (QRIS, Virtual Account, GoPay, Kartu).</p>
          <div class="card card-pad mb-6 text-left">
            <div class="flex justify-between text-sm mb-2"><span class="text-muted">Nama</span><span class="font-semibold">${U.escapeHtml(reg.nama_peserta)}</span></div>
            <div class="flex justify-between text-sm mb-2"><span class="text-muted">Email</span><span class="font-semibold">${U.escapeHtml(reg.email)}</span></div>
            <div class="flex justify-between font-bold text-base" style="padding-top:.65rem;border-top:1px solid var(--gray-100)">
              <span>Total Bayar</span><span style="color:var(--cyan-700)">${U.formatRupiah(reg.total)}</span>
            </div>
          </div>
          <button type="button" id="btnOpenSnapModal" class="btn btn-dark btn-lg btn-block" style="background:var(--cyan-600)" data-hotspot>
            Buka Popup Midtrans Snap (Simulasi)
          </button>
        </div>
      `;
    }

    function renderIpaymuTab() {
      return `
        <div class="gateway-panel-ipaymu">
          <div class="text-center mb-6">
            <div class="status-icon-circle indigo">
              <svg class="icon-lg" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
            </div>
            <h3 class="font-display font-bold text-xl mb-1">Menunggu Pembayaran iPaymu</h3>
            <p class="text-sm text-muted">Integrasi Virtual Account &amp; QRIS otomatis iPaymu dengan pengecekan status berkala.</p>
          </div>
          <div class="countdown-box mb-6">
            <p class="text-xs text-muted mb-1">Waktu tersisa untuk menyelesaikan pembayaran:</p>
            <div id="ipaymuTimer" class="countdown-timer">30:00</div>
          </div>
          <div class="card card-pad-sm mb-6">
            <div class="flex items-center justify-between text-sm">
              <span class="text-muted">Nomor Virtual Account (Simulasi)</span>
              <span class="font-mono font-bold">8800 1234 5678 9012</span>
            </div>
          </div>
          <div class="flex flex-wrap gap-3">
            <button type="button" id="btnIpaymuCheck" class="btn btn-outline flex-1">Cek Status</button>
            <button type="button" id="btnIpaymuPay" class="btn btn-primary flex-1" data-hotspot>Simulasikan Lunas &rarr;</button>
          </div>
        </div>
      `;
    }

    draw();
  }

  function openPaymentMethodModal(methodId, reg) {
    const pm = S.getState().paymentMethods.find((m) => Number(m.id) === Number(methodId));
    if (!pm) return;
    const isQris = pm.name.toUpperCase() === 'QRIS';

    const bodyHtml = `
      <p class="text-sm text-muted mb-4 text-center">${U.escapeHtml(pm.description)}</p>
      ${isQris && pm.qris_image ? `
        <div class="card card-pad-sm mb-4 flex justify-center" style="background:var(--slate-50)">
          <img src="${U.escapeHtml(pm.qris_image)}" alt="QRIS Slawi Run" style="max-height:260px;border-radius:var(--radius-lg)">
        </div>
      ` : ''}
      ${pm.display_number ? `
        <div class="alert alert-info mb-4 justify-between items-center">
          <div>
            <p class="text-xs font-bold">NOMOR REKENING / E-WALLET</p>
            <p class="font-mono font-bold text-lg text-blue">${U.escapeHtml(pm.display_number)}</p>
          </div>
          <button type="button" class="btn btn-blue btn-sm" id="btnCopyPmNum">Salin</button>
        </div>
      ` : ''}
      <div class="card card-pad-sm mb-4" style="background:var(--slate-50)">
        <p class="text-xs font-bold text-muted mb-1">INSTRUKSI PEMBAYARAN</p>
        <p class="text-sm">${U.escapeHtml(pm.placeholder)}</p>
      </div>
      <div class="alert alert-warning justify-between items-center">
        <span class="text-xs"><strong>Invoice:</strong> <span class="font-mono">${U.escapeHtml(reg.invoice_number)}</span></span>
        <span class="font-bold text-sm">${U.formatRupiah(reg.total)}</span>
      </div>
    `;

    window.SlawiRunDemo.App.openGenericModal(pm.name, bodyHtml, `
      <button type="button" class="btn btn-outline" data-close-modal>Tutup</button>
    `);

    document.getElementById('btnCopyPmNum')?.addEventListener('click', () => {
      U.copyToClipboard(pm.display_number, 'Nomor pembayaran');
    });
  }

  function openMidtransSnapModal(reg) {
    const bodyHtml = `
      <div class="flex justify-between items-center mb-4" style="padding-bottom:.75rem;border-bottom:1px solid var(--gray-100)">
        <div>
          <p class="text-xs text-muted">Total Pembayaran</p>
          <p class="font-display font-bold text-xl" style="color:var(--cyan-700)">${U.formatRupiah(reg.total)}</p>
        </div>
        <span class="badge badge-blue">Simulasi Snap</span>
      </div>
      <p class="text-xs font-bold text-muted mb-2">PILIH KANAL PEMBAYARAN</p>
      <div class="flex flex-col gap-2 mb-4" id="snapChannels">
        <label class="category-option" style="cursor:pointer">
          <span class="flex items-center gap-2"><input type="radio" name="snapCh" value="QRIS (Midtrans)" checked class="form-checkbox"><span class="text-sm font-semibold">QRIS / GoPay</span></span>
          <span class="badge badge-green">Instan</span>
        </label>
        <label class="category-option" style="cursor:pointer">
          <span class="flex items-center gap-2"><input type="radio" name="snapCh" value="Virtual Account BCA" class="form-checkbox"><span class="text-sm font-semibold">BCA Virtual Account</span></span>
          <span class="badge badge-gray">Otomatis</span>
        </label>
        <label class="category-option" style="cursor:pointer">
          <span class="flex items-center gap-2"><input type="radio" name="snapCh" value="Virtual Account Mandiri" class="form-checkbox"><span class="text-sm font-semibold">Mandiri Bill Payment</span></span>
          <span class="badge badge-gray">Otomatis</span>
        </label>
      </div>
      <p class="text-xs text-muted">Ini adalah simulasi sandbox Midtrans. Tidak ada dana sungguhan yang ditarik.</p>
    `;
    window.SlawiRunDemo.App.openGenericModal('Midtrans Snap', bodyHtml, `
      <button type="button" class="btn btn-outline" data-close-modal>Batal</button>
      <button type="button" class="btn btn-primary" id="btnSnapSuccess">Simulasikan Bayar Sukses</button>
    `);
    document.getElementById('btnSnapSuccess')?.addEventListener('click', () => {
      const chosen = document.querySelector('input[name="snapCh"]:checked')?.value || 'Midtrans Snap';
      S.completePayment(reg.invoice_number, chosen);
      window.SlawiRunDemo.App.closeGenericModal();
      U.showToast('Pembayaran Midtrans berhasil! E-Ticket siap.', 'success');
      window.location.hash = `#/checkout/success/${reg.invoice_number}`;
    });
  }

  // ========================================================
  // 7. E-TICKET / SUCCESS (#/checkout/success/:invoice)
  // ========================================================
  function renderTicketSuccess(root, invoice) {
    cleanup();
    const reg = S.getRegistrationByInvoice(invoice);
    if (!reg) {
      root.innerHTML = renderPublicShell(`
        <div class="container-sm section-pad text-center">
          <div class="card card-pad">
            <h1 class="section-title mb-2">Tiket tidak ditemukan</h1>
            <a href="#/events" class="btn btn-primary mt-4">Lihat Event</a>
          </div>
        </div>
      `, 'events');
      bindPublicShellEvents();
      return;
    }

    const event = S.getEventById(reg.event_id);
    const category = S.getCategory(event, reg.event_category_id);

    const html = `
      <div class="container-xs section-pad print-only-wrap">
        <div class="text-center mb-6 no-print">
          <div class="status-icon-circle green">
            <svg class="icon-lg" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg>
          </div>
          <h1 class="section-title" style="font-size:1.9rem">Pendaftaran Berhasil!</h1>
          <p class="text-sm text-muted mt-1">Tiket dikirim ke <strong style="color:var(--slate-800)">${U.escapeHtml(reg.email)}</strong></p>
        </div>

        ${renderVisualTicketHtml(reg, event, category)}

        <div class="ticket-actions no-print">
          <button type="button" id="btnPrintTicket" class="btn btn-dark btn-lg" data-hotspot>
            <svg class="icon-sm" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"/></svg>
            Cetak / Simpan PDF
          </button>
          <button type="button" id="btnResendEmail" class="btn btn-blue btn-lg">
            <svg class="icon-sm" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
            Kirim Ulang ke Email
          </button>
          <a href="#/admin/racepack/${U.escapeHtml(reg.invoice_number)}" class="btn btn-primary-soft btn-lg">
            Uji Scan Racepack (Admin)
          </a>
          <a href="#/events" class="btn btn-outline btn-lg">
            Lihat Event Lain
          </a>
        </div>
      </div>
    `;

    root.innerHTML = renderPublicShell(html, 'events');
    bindPublicShellEvents();
    document.title = `E-Ticket ${reg.invoice_number} – Slawi Run`;

    document.getElementById('btnPrintTicket')?.addEventListener('click', () => window.print());
    document.getElementById('btnResendEmail')?.addEventListener('click', (e) => {
      const btn = e.currentTarget;
      const prev = btn.innerHTML;
      btn.disabled = true;
      btn.innerHTML = `<span class="spinner"></span> Mengirim...`;
      setTimeout(() => {
        btn.disabled = false;
        btn.innerHTML = prev;
        U.showToast(`Simulasi: Tiket dikirim ulang ke ${reg.email}`, 'success');
      }, 650);
    });
  }

  // ========================================================
  // 8. RE-REGISTRATION RECOVERY (#/reregister/:token)
  // ========================================================
  function renderReregister(root, tokenStr) {
    cleanup();
    const tok = S.getTokenByValue(tokenStr);
    const events = S.getEvents().filter((e) => e.is_active);
    const isExpired = tok ? new Date(tok.expires_at).getTime() <= Date.now() : true;

    if (!tok) {
      root.innerHTML = renderPublicShell(`
        <div class="container-sm section-pad text-center">
          <div class="card card-pad">
            <h1 class="section-title mb-2">Token pemulihan tidak ditemukan</h1>
            <a href="#/admin/apology-emails" class="btn btn-primary mt-4">Kelola Token di Admin</a>
          </div>
        </div>
      `, 'events');
      bindPublicShellEvents();
      return;
    }

    const html = `
      <div class="container-md section-pad">
        <div class="flex items-center gap-3 mb-6">
          <a href="#/events" class="btn btn-ghost btn-sm">
            <svg class="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg>
          </a>
          <div>
            <h1 class="section-title">Registrasi Ulang</h1>
            <p class="text-sm text-muted">Pemulihan Data Karena Gangguan Sistem</p>
          </div>
        </div>

        <div class="alert alert-warning mb-6" style="border-width:2px">
          <span style="font-size:1.3rem">🙏</span>
          <div>
            <h3 class="font-bold text-base mb-1">Permohonan Maaf</h3>
            <p class="text-sm mb-1">Terjadi <strong>kesalahan sistem</strong> yang menyebabkan data registrasi Anda terhapus tanpa sengaja. Kami sangat memohon maaf atas ketidaknyamanan ini.</p>
            <p class="text-sm"><strong>Kabar baik:</strong> Pembayaran Anda telah terverifikasi dan masih berlaku. Silakan lengkapi formulir di bawah untuk menerbitkan ulang E-Ticket Anda.</p>
          </div>
        </div>

        ${isExpired ? `
          <div class="alert alert-error mb-6">
            <span>Token ini sudah kadaluarsa. Silakan klik <strong>Regen Token Kadaluarsa</strong> di halaman Admin &rarr; Email Permohonan Maaf.</span>
          </div>
        ` : ''}

        <form id="reregisterForm" class="card card-pad">
          <h2 class="font-display font-bold text-lg mb-4">Lengkapi Data Peserta</h2>
          <div class="form-grid-2">
            <div class="form-group col-span-2">
              <label class="form-label">Email Terdaftar <span class="hint">(dikunci sesuai token pemulihan)</span></label>
              <input type="email" name="email" class="form-input" value="${U.escapeHtml(tok.email)}" readonly style="background:var(--slate-100)">
            </div>
            <div class="form-group">
              <label class="form-label">Event</label>
              <select name="event_id" id="reregEventSelect" class="form-select" required>
                <option value="">Pilih event</option>
                ${events.map((e) => `<option value="${e.id}">${U.escapeHtml(e.title)} — ${U.formatDateID(e.date)}</option>`).join('')}
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Kategori Event</label>
              <select name="event_category_id" id="reregCatSelect" class="form-select" required>
                <option value="">Pilih kategori</option>
              </select>
            </div>
            <div class="form-group col-span-2">
              <label class="form-label">Nama Lengkap (sesuai KTP)</label>
              <input type="text" name="nama_peserta" class="form-input" placeholder="Nama lengkap Anda" required>
            </div>
            <div class="form-group">
              <label class="form-label">No. KTP (16 digit)</label>
              <input type="text" name="no_ktp" class="form-input font-mono" maxlength="16" pattern="\\d{16}" placeholder="332810xxxxxxxxxx" required>
            </div>
            <div class="form-group">
              <label class="form-label">Nickname / BIB</label>
              <input type="text" name="nickname" class="form-input" maxlength="30" placeholder="Cth: BAGUS-RUN" required>
            </div>
            <div class="form-group">
              <label class="form-label">No. HP (WhatsApp)</label>
              <input type="tel" name="phone" class="form-input" placeholder="08xxxxxxxxxx" required>
            </div>
            <div class="form-group">
              <label class="form-label">Tanggal Lahir</label>
              <input type="date" name="tanggal_lahir" class="form-input" required>
            </div>
            <div class="form-group">
              <label class="form-label">Jenis Kelamin</label>
              <select name="jenis_kelamin" class="form-select" required>
                <option value="">Pilih</option>
                <option value="L">Laki-laki</option>
                <option value="P">Perempuan</option>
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
              <label class="form-label">Ukuran Kaos</label>
              <select name="ukuran_kaos" class="form-select" required>
                <option value="">Pilih</option>
                ${U.SHIRT_SIZES.map((s) => `<option value="${U.escapeHtml(s.value)}">${U.escapeHtml(s.size)} ${s.isSport ? 'Sport' : ''}</option>`).join('')}
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Kontak Darurat (Nama)</label>
              <input type="text" name="kontak_darurat_nama" class="form-input" placeholder="Nama keluarga" required>
            </div>
            <div class="form-group">
              <label class="form-label">Kontak Darurat (No. HP)</label>
              <input type="tel" name="kontak_darurat_hp" class="form-input" placeholder="08xxxxxxxxxx" required>
            </div>
          </div>

          <div class="flex flex-wrap gap-3 mt-6">
            <button type="button" id="btnFillRereg" class="btn btn-blue-soft">✨ Isi Data Contoh</button>
            <button type="submit" class="btn btn-primary btn-lg flex-1" ${isExpired ? 'disabled' : ''}>
              Selesaikan Registrasi Ulang
            </button>
          </div>
        </form>
      </div>
    `;

    root.innerHTML = renderPublicShell(html, 'events');
    bindPublicShellEvents();
    document.title = 'Registrasi Ulang – Slawi Run';

    const evSel = document.getElementById('reregEventSelect');
    const catSel = document.getElementById('reregCatSelect');

    function populateCats(evId) {
      const ev = S.getEventById(evId);
      catSel.innerHTML = '<option value="">Pilih kategori</option>';
      if (!ev) return;
      ev.categories.forEach((c) => {
        const opt = document.createElement('option');
        opt.value = c.id;
        opt.textContent = `${c.name} — ${U.formatRupiah(c.normal_price)}`;
        catSel.appendChild(opt);
      });
    }

    evSel?.addEventListener('change', () => populateCats(evSel.value));

    const form = document.getElementById('reregisterForm');
    document.getElementById('btnFillRereg')?.addEventListener('click', () => {
      if (events[0]) {
        evSel.value = String(events[0].id);
        populateCats(events[0].id);
        if (events[0].categories[0]) catSel.value = String(events[0].categories[0].id);
      }
      form.nama_peserta.value = 'Bagus Setiawan';
      form.no_ktp.value = '3328102109910077';
      form.nickname.value = 'BAGUS-RECOVERY';
      form.phone.value = '081212349988';
      form.tanggal_lahir.value = '1991-09-21';
      form.jenis_kelamin.value = 'L';
      form.golongan_darah.value = 'A';
      form.ukuran_kaos.value = 'L-sport';
      form.kontak_darurat_nama.value = 'Rina Lestari';
      form.kontak_darurat_hp.value = '081212349900';
      U.showToast('Contoh data registrasi ulang diisi!', 'info');
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      try {
        const fd = Object.fromEntries(new FormData(form).entries());
        const reg = S.submitReregistration(tok.token, fd);
        U.showToast('Registrasi ulang berhasil! E-Ticket telah diterbitkan.', 'success');
        window.location.hash = `#/checkout/success/${reg.invoice_number}`;
      } catch (err) {
        U.showToast(err.message, 'error');
      }
    });
  }

  window.SlawiRunDemo.PublicViews = {
    cleanup,
    renderVisualTicketHtml,
    renderShirtSizeTable,
    renderHome,
    renderEventsCatalog,
    renderEventDetail,
    renderPaidList,
    renderCheckout,
    renderPendingPayment,
    renderTicketSuccess,
    renderReregister,
  };
})();
