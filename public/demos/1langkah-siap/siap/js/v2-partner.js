(function () {
  window.PreviewApp = window.PreviewApp || {};
  window.PreviewApp.SIAP = window.PreviewApp.SIAP || {};

  var partnerTab = 'dashboard';

  function wrapPartner(partner, bodyHtml) {
    var icon = window.PreviewApp.icon;
    var esc = window.PreviewApp.store.escapeHtml;
    var s = window.PreviewApp.store.getState();

    var items = [
      { key: 'dashboard', icon: 'grid', label: 'Dashboard' },
      { key: 'network', icon: 'users', label: 'Jaringan & Token' },
      { key: 'participants', icon: 'user', label: 'Peserta' },
      { key: 'sessions', icon: 'calendar', label: 'Sesi Asesmen' },
      { key: 'reports', icon: 'barChart', label: 'Laporan & Share' }
    ];

    return (
      '<div class="v2-shell" id="v2-shell">' +
        '<div class="v2-backdrop" data-close-v2></div>' +
        '<aside class="v2-sidebar">' +
          '<div class="v2-sidebar-head">' +
            '<a href="#/">' + window.PreviewApp.siapLogo(true) + '</a>' +
            '<button type="button" class="icon-btn v2-mobile-btn" data-close-v2 style="color:#a1a1aa;">' + icon('x', '', 18) + '</button>' +
          '</div>' +
          '<nav class="v2-nav">' +
            '<div style="padding:10px 12px;margin-bottom:8px;border-radius:12px;background:rgba(255,255,255,0.05);font-size:11.5px;color:#d4d4d8;"><b>' + esc(partner.orgName) + '</b><div style="font-size:10px;color:#ff9494;margin-top:2px;">' + (partner.type === 'distributor' ? 'Distributor' : 'Teacher / Mitra') + ' · ' + esc(partner.code) + '</div></div>' +
            items.map(function (it) {
              return '<button type="button" class="v2-nav-item' + (partnerTab === it.key ? ' active' : '') + '" data-ptab="' + it.key + '">' + icon(it.icon, '', 16) + '<span>' + it.label + '</span></button>';
            }).join('') +
            '<div style="height:1px;background:rgba(255,255,255,0.08);margin:10px 0;"></div>' +
            '<a href="#/v2/participant" class="v2-nav-item">' + icon('award', '', 16) + '<span>Portal Peserta</span></a>' +
            '<a href="#/v2/pusat" class="v2-nav-item">' + icon('shield', '', 16) + '<span>Pusat Admin</span></a>' +
            '<a href="../1langkah/index.html" class="v2-nav-item" style="color:#ff9494;">' + icon('globe', '', 16) + '<span>1Langkah LMS →</span></a>' +
          '</nav>' +
        '</aside>' +
        '<div class="v2-main">' +
          '<header class="v2-topbar">' +
            '<div class="flex items-center gap-3"><button type="button" class="icon-btn v2-mobile-btn" id="v2-open-drawer">' + icon('menu', '', 20) + '</button><h1 style="font-size:16.5px;font-weight:800;">Portal Mitra SIAP</h1></div>' +
            '<select id="switch-partner-sel" class="select" style="width:auto;max-width:220px;height:36px;">' +
              s.siapPartners.map(function (p) {
                return '<option value="' + esc(p.id) + '"' + (p.id === partner.id ? ' selected' : '') + '>' + esc(p.orgName) + '</option>';
              }).join('') +
            '</select>' +
          '</header>' +
          '<main class="v2-content">' + bodyHtml + '<div class="dock-spacer"></div></main>' +
        '</div>' +
      '</div>'
    );
  }

  window.PreviewApp.SIAP.renderV2Partner = function (root) {
    var store = window.PreviewApp.store;
    var esc = store.escapeHtml;
    var s = store.getState();
    var partner = s.siapPartners.find(function (p) { return p.id === s.activePartnerId; }) || s.siapPartners[0];
    var downline = s.siapPartners.filter(function (p) { return p.id !== partner.id; });
    var myParticipants = s.siapParticipants.filter(function (pt) { return partner.type === 'distributor' || pt.partnerId === partner.id; });
    var mySessions = s.siapSessions.filter(function (se) { return partner.type === 'distributor' || se.partnerId === partner.id; });

    var body = store.callout('Distributor & Teacher Console', 'Ganti akun mitra lewat dropdown kanan atas. Transfer token, tambah peserta (kode aktivasi otomatis), atau toggle "Bagikan ke Peserta" pada laporan!');

    if (partnerTab === 'dashboard') {
      body +=
        '<div class="dashboard-welcome">' +
          '<div style="max-width:520px;">' +
            '<p style="font-size:11px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:#a1a1aa;margin-bottom:8px;">● Ruang untuk tumbuh, langkah untuk maju</p>' +
            '<h2 style="font-size:clamp(24px,3.2vw,32px);font-weight:900;line-height:1.15;">Selamat datang,<br>' + esc(partner.picName) + '.</h2>' +
            '<p style="font-size:13px;color:#a1a1aa;margin-top:8px;">' + esc(partner.orgName) + ' · ' + esc(partner.city) + '</p>' +
            '<div class="flex flex-wrap gap-2 mt-4">' +
              '<button type="button" class="btn-primary btn-sm" data-ptab="sessions">+ Buat Asesmen Baru</button>' +
              '<button type="button" class="btn-secondary btn-sm" style="background:rgba(255,255,255,0.08);color:#fff;border-color:rgba(255,255,255,0.2);" data-ptab="participants">Tambah Peserta</button>' +
            '</div>' +
          '</div>' +
          '<div class="welcome-orbit-box">' +
            '<div class="welcome-orbit-ring outer"></div><div class="welcome-orbit-ring"></div>' +
            '<div style="width:84px;height:84px;border-radius:24px;border:1px solid rgba(255,255,255,0.14);background:rgba(255,255,255,0.05);display:grid;place-items:center;font-weight:900;font-size:20px;color:#ff9494;">SIAP</div>' +
          '</div>' +
        '</div>' +
        (partner.subscription ? '<div class="card card-pad mb-4" style="background:#ecfdf5;border-color:#a7f3d0;"><span class="badge badge-green">Paket Unlimited 1 Tahun Aktif</span><b style="display:block;margin-top:6px;font-size:14.5px;color:#064e3b;">' + esc(partner.subscription.packageName) + '</b><p style="font-size:12.5px;color:#047857;">Berlaku hingga ' + esc(partner.subscription.expiresAt) + ' (0 token per asesmen).</p></div>' : '') +
        '<div class="grid-5 mb-4">' +
          '<div class="card card-pad"><span class="stat-icon brand">TK</span><p class="muted mt-2" style="font-size:11.5px;">Saldo Token</p><b style="font-size:24px;">' + store.formatNumber(partner.tokens) + '</b></div>' +
          '<div class="card card-pad"><span class="stat-icon navy">PS</span><p class="muted mt-2" style="font-size:11.5px;">Peserta</p><b style="font-size:24px;">' + myParticipants.length + '</b></div>' +
          '<div class="card card-pad"><span class="stat-icon purple">SS</span><p class="muted mt-2" style="font-size:11.5px;">Sesi Aktif</p><b style="font-size:24px;">' + mySessions.length + '</b></div>' +
          '<div class="card card-pad"><span class="stat-icon blue">OK</span><p class="muted mt-2" style="font-size:11.5px;">Selesai</p><b style="font-size:24px;">' + s.siapAttempts.length + '</b></div>' +
          '<div class="card card-pad"><span class="stat-icon amber">LP</span><p class="muted mt-2" style="font-size:11.5px;">Laporan</p><b style="font-size:24px;">' + s.siapAttempts.length + '</b></div>' +
        '</div>';
    } else if (partnerTab === 'network') {
      body +=
        '<div class="card card-pad mb-4">' +
          '<h3 class="section-title mb-3" style="font-size:16px;">Transfer Token ke Mitra Downline</h3>' +
          '<form id="transfer-token-form" class="flex flex-wrap gap-3 items-end">' +
            '<div style="flex:1;min-width:200px;"><label class="label">Tujuan Mitra</label><select name="to" class="select">' + downline.map(function (d) { return '<option value="' + esc(d.id) + '">' + esc(d.orgName) + ' (' + d.tokens + ' token)</option>'; }).join('') + '</select></div>' +
            '<div style="width:140px;"><label class="label">Jumlah Token</label><input name="amount" type="number" min="1" class="input" required value="50"></div>' +
            '<button type="submit" class="btn-primary">Transfer Sekarang</button>' +
          '</form>' +
          '<p class="muted mt-2" style="font-size:12px;">Saldo tersedia Anda: <b>' + store.formatNumber(partner.tokens) + ' token</b></p>' +
        '</div>' +
        '<section class="card"><div class="table-wrap"><table class="data-table"><thead><tr><th>Organisasi</th><th>Tipe</th><th>Kota</th><th>Saldo Token</th></tr></thead><tbody>' +
        downline.map(function (d) { return '<tr><td><b>' + esc(d.orgName) + '</b><div class="muted mono" style="font-size:10.5px;">' + esc(d.code) + '</div></td><td>' + esc(d.type) + '</td><td>' + esc(d.city) + '</td><td><b>' + store.formatNumber(d.tokens) + '</b></td></tr>'; }).join('') +
        '</tbody></table></div></section>';
    } else if (partnerTab === 'participants') {
      body +=
        '<div class="card card-pad mb-4">' +
          '<h3 class="section-title mb-3" style="font-size:16px;">Tambah Peserta Baru</h3>' +
          '<form id="add-participant-form" class="flex flex-wrap gap-3 items-end">' +
            '<div style="flex:1;min-width:180px;"><label class="label">Nama Lengkap</label><input name="name" class="input" required placeholder="Dina Aulia"></div>' +
            '<div style="flex:1;min-width:180px;"><label class="label">Email</label><input name="email" type="email" class="input" required placeholder="dina@email.com"></div>' +
            '<button type="submit" class="btn-primary">Buat Kode Aktivasi</button>' +
          '</form>' +
        '</div>' +
        '<section class="card"><div class="table-wrap"><table class="data-table"><thead><tr><th>Nama</th><th>Email</th><th>Kode Aktivasi</th><th>Status</th></tr></thead><tbody>' +
        myParticipants.map(function (pt) {
          return '<tr><td><b>' + esc(pt.name) + '</b></td><td class="muted">' + esc(pt.email) + '</td><td class="mono"><b>' + esc(pt.activationCode) + '</b></td><td><span class="badge ' + (pt.status === 'completed' ? 'badge-green' : 'badge-amber') + '">' + esc(pt.status) + '</span></td></tr>';
        }).join('') +
        '</tbody></table></div></section>';
    } else if (partnerTab === 'sessions') {
      body +=
        '<div class="card card-pad mb-4">' +
          '<h3 class="section-title mb-3" style="font-size:16px;">Buat Sesi Asesmen Baru</h3>' +
          '<form id="add-session-form" class="flex flex-wrap gap-3 items-end">' +
            '<div style="flex:1;min-width:190px;"><label class="label">Judul Sesi</label><input name="title" class="input" required placeholder="Pemetaan Minat Kelas XI"></div>' +
            '<div style="min-width:190px;"><label class="label">Instrumen</label><select name="slug" class="select"><option value="psycho-geometric">Psycho Geometric Test</option><option value="multiple-intelligence">Multiple Intelligence Test</option></select></div>' +
            '<button type="submit" class="btn-primary">' + (partner.subscription ? 'Buat Sesi (0 Token)' : 'Buat Sesi (10 Token)') + '</button>' +
          '</form>' +
        '</div>' +
        '<div class="grid-2">' +
          mySessions.map(function (se) {
            return '<div class="card card-pad"><div class="flex justify-between items-center"><span class="mono badge badge-slate">' + esc(se.code) + '</span><span class="badge badge-green">' + esc(se.entitlement) + '</span></div><h4 style="font-size:15.5px;font-weight:800;margin-top:8px;">' + esc(se.title) + '</h4><p class="muted mt-2" style="font-size:12.5px;">' + esc(se.assessmentTitle) + ' · ' + se.duration + ' menit · ' + se.participantCount + ' peserta</p></div>';
          }).join('') +
        '</div>';
    } else {
      body +=
        '<section class="card"><div class="card-pad"><h3 class="section-title" style="font-size:16px;">Laporan Asesmen &amp; Kontrol Share ke Peserta</h3></div>' +
        '<div class="table-wrap"><table class="data-table"><thead><tr><th>Peserta</th><th>Asesmen</th><th>Dominan</th><th>Bagikan ke Peserta</th><th>Aksi</th></tr></thead><tbody>' +
        s.siapAttempts.map(function (a) {
          return '<tr><td><b>' + esc(a.participantName) + '</b></td><td>' + esc(a.assessmentTitle) + '</td><td><span class="badge badge-blue">' + esc(a.dominantKey) + '</span></td><td><button type="button" data-share-att="' + esc(a.id) + '" class="badge ' + (a.sharedWithParticipant ? 'badge-green' : 'badge-slate') + '">' + (a.sharedWithParticipant ? 'Dibagikan ✓' : 'Privat') + '</button></td><td><a href="#/hasil/' + esc(a.id) + '" class="btn-secondary btn-sm">Lihat</a></td></tr>';
        }).join('') +
        '</tbody></table></div></section>';
    }

    root.innerHTML = wrapPartner(partner, body);

    var shell = document.getElementById('v2-shell');
    var openBtn = document.getElementById('v2-open-drawer');
    if (openBtn) openBtn.addEventListener('click', function () { shell.classList.add('sidebar-open'); });
    root.querySelectorAll('[data-close-v2]').forEach(function (el) { el.addEventListener('click', function () { shell.classList.remove('sidebar-open'); }); });

    document.getElementById('switch-partner-sel').addEventListener('change', function (e) {
      store.updateState(function (st) { st.activePartnerId = e.target.value; });
      window.PreviewApp.SIAP.renderV2Partner(root);
    });

    root.querySelectorAll('[data-ptab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        partnerTab = btn.getAttribute('data-ptab');
        window.PreviewApp.SIAP.renderV2Partner(root);
      });
    });

    var trForm = document.getElementById('transfer-token-form');
    if (trForm) trForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var toId = e.target.to.value;
      var amt = Math.max(1, Number(e.target.amount.value) || 0);
      if (amt > partner.tokens) { store.toast('Saldo token tidak mencukupi!', 'error'); return; }
      store.updateState(function (st) {
        var from = st.siapPartners.find(function (x) { return x.id === partner.id; });
        var to = st.siapPartners.find(function (x) { return x.id === toId; });
        from.tokens -= amt;
        to.tokens += amt;
        st.siapTransactions.unshift({ id: 'TRX-' + Math.floor(910 + Math.random() * 89), partner: to.orgName, item: 'Transfer ' + amt + ' Token dari ' + from.orgName, amount: 0, status: 'internal', date: 'Hari ini' });
      });
      store.addAudit(partner.orgName, 'Transfer ' + amt + ' token', toId);
      store.toast('Berhasil transfer ' + amt + ' token!', 'success');
      window.PreviewApp.SIAP.renderV2Partner(root);
    });

    var partForm = document.getElementById('add-participant-form');
    if (partForm) partForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var code = 'SIAP-' + Math.floor(1000 + Math.random() * 8999);
      store.updateState(function (st) {
        st.siapParticipants.unshift({ id: 'P-' + Date.now(), partnerId: partner.id, name: e.target.name.value.trim(), email: e.target.email.value.trim(), activationCode: code, status: 'invited' });
      });
      store.addAudit(partner.orgName, 'Tambah peserta', code);
      store.toast('Peserta ditambahkan! Kode aktivasi: ' + code, 'success');
      window.PreviewApp.SIAP.renderV2Partner(root);
    });

    var sesForm = document.getElementById('add-session-form');
    if (sesForm) sesForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var cost = partner.subscription ? 0 : 10;
      if (cost > partner.tokens) { store.toast('Saldo token kurang untuk membuat sesi.', 'error'); return; }
      var slug = e.target.slug.value;
      var title = e.target.title.value.trim();
      var code = 'SIAP-26-' + Math.floor(100 + Math.random() * 899);
      store.updateState(function (st) {
        var me = st.siapPartners.find(function (x) { return x.id === partner.id; });
        me.tokens -= cost;
        me.consumedTokens += cost;
        st.siapSessions.unshift({ id: 'SES-' + Date.now(), code: code, partnerId: partner.id, title: title, assessmentSlug: slug, assessmentTitle: slug === 'psycho-geometric' ? 'Psycho Geometric Test' : 'Multiple Intelligence Test', duration: 15, participantCount: myParticipants.length, completedCount: 0, status: 'active', entitlement: partner.subscription ? 'unlimited' : 'token' });
      });
      store.toast('Sesi ' + code + ' dibuat! (' + cost + ' token)', 'success');
      window.PreviewApp.SIAP.renderV2Partner(root);
    });

    root.querySelectorAll('[data-share-att]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var aid = btn.getAttribute('data-share-att');
        store.updateState(function (st) {
          var a = st.siapAttempts.find(function (x) { return x.id === aid; });
          if (a) a.sharedWithParticipant = !a.sharedWithParticipant;
        });
        store.toast('Status bagikan laporan ke peserta diperbarui!', 'success');
        window.PreviewApp.SIAP.renderV2Partner(root);
      });
    });
  };
})();
