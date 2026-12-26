(function () {
  window.PreviewApp = window.PreviewApp || {};
  window.PreviewApp.SIAP = window.PreviewApp.SIAP || {};

  var pusatTab = 'overview';

  function wrapPusat(title, bodyHtml) {
    var icon = window.PreviewApp.icon;
    var items = [
      { key: 'overview', icon: 'grid', label: 'Ringkasan Pusat' },
      { key: 'network', icon: 'users', label: 'Pohon Jaringan' },
      { key: 'bulk', icon: 'download', label: 'Batch Sekolah (CSV)' },
      { key: 'vouchers', icon: 'tag', label: 'Kode Voucher' },
      { key: 'packages', icon: 'wallet', label: 'Paket & Token' }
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
            '<div style="padding:10px 12px;margin-bottom:8px;border-radius:12px;background:rgba(255,255,255,0.05);font-size:11.5px;color:#d4d4d8;"><b>1Langkah Indonesia</b><div style="font-size:10px;color:#ff9494;margin-top:2px;">Pusat · Super Admin</div></div>' +
            items.map(function (it) {
              return '<button type="button" class="v2-nav-item' + (pusatTab === it.key ? ' active' : '') + '" data-pusat-tab="' + it.key + '">' + icon(it.icon, '', 16) + '<span>' + it.label + '</span></button>';
            }).join('') +
            '<div style="height:1px;background:rgba(255,255,255,0.08);margin:10px 0;"></div>' +
            '<a href="#/v2/partner" class="v2-nav-item">' + icon('building', '', 16) + '<span>Lihat Mitra / Dist</span></a>' +
            '<a href="#/" class="v2-nav-item">' + icon('arrowLeft', '', 16) + '<span>Kembali ke SIAP Hub</span></a>' +
            '<a href="../1langkah/index.html" class="v2-nav-item" style="color:#ff9494;">' + icon('globe', '', 16) + '<span>1Langkah LMS →</span></a>' +
          '</nav>' +
        '</aside>' +
        '<div class="v2-main">' +
          '<header class="v2-topbar">' +
            '<div class="flex items-center gap-3"><button type="button" class="icon-btn v2-mobile-btn" id="v2-open-drawer">' + icon('menu', '', 20) + '</button><h1 style="font-size:17px;font-weight:800;">' + title + '</h1></div>' +
            '<a href="#/v2/login" class="btn-secondary btn-sm">Ganti Akses</a>' +
          '</header>' +
          '<main class="v2-content">' + bodyHtml + '<div class="dock-spacer"></div></main>' +
        '</div>' +
      '</div>'
    );
  }

  function renderTreeRows(partners, parentId, depth) {
    var esc = window.PreviewApp.store.escapeHtml;
    var store = window.PreviewApp.store;
    var children = partners.filter(function (p) { return (p.parentId || null) === parentId; });
    return children.map(function (p) {
      var indent = depth === 1 ? ' tree-indent-1' : depth >= 2 ? ' tree-indent-2' : '';
      return (
        '<div class="tree-node' + indent + '">' +
          '<div>' +
            '<div class="flex flex-wrap items-center gap-2">' +
              '<b style="font-size:14px;">' + esc(p.orgName) + '</b>' +
              '<span class="badge ' + (p.type === 'distributor' ? 'badge-amber' : 'badge-green') + '">' + (p.type === 'distributor' ? 'Distributor' : 'Teacher / Sekolah') + '</span>' +
              '<span class="badge ' + (p.status === 'active' ? 'badge-blue' : 'badge-red') + '">' + esc(p.status) + '</span>' +
              (p.subscription ? '<span class="badge badge-purple">Unlimited 1Y</span>' : '') +
            '</div>' +
            '<p class="muted" style="font-size:12px;margin-top:3px;">' + esc(p.code) + ' · ' + esc(p.picName) + ' · ' + esc(p.city) + ' · Saldo: <b>' + store.formatNumber(p.tokens) + ' token</b></p>' +
          '</div>' +
          '<div class="flex flex-wrap gap-2">' +
            (!p.subscription ? '<button type="button" class="btn-success-soft" data-mou="' + esc(p.id) + '">Hibah MOU 1Y</button>' : '') +
            '<button type="button" class="btn-secondary btn-sm" data-toggle-partner="' + esc(p.id) + '">' + (p.status === 'active' ? 'Nonaktifkan' : 'Aktifkan') + '</button>' +
          '</div>' +
        '</div>' +
        renderTreeRows(partners, p.id, depth + 1)
      );
    }).join('');
  }

  window.PreviewApp.SIAP.renderV2Pusat = function (root) {
    var store = window.PreviewApp.store;
    var esc = store.escapeHtml;
    var icon = window.PreviewApp.icon;
    var s = store.getState();

    var distCount = s.siapPartners.filter(function (p) { return p.type === 'distributor'; }).length;
    var teachCount = s.siapPartners.filter(function (p) { return p.type === 'teacher'; }).length;
    var totalTokens = s.siapPartners.reduce(function (a, b) { return a + b.tokens; }, 0);
    var revTotal = s.siapTransactions.reduce(function (a, b) { return a + b.amount; }, 0);

    var body = store.callout('SIAP v2.1 Pusat Console', 'Kelola pohon hierarki B2B2C, buat Batch Sekolah baru lalu download CSV kode BLK-XXXX yang bisa langsung ditukar di SIAP Hub!');

    if (pusatTab === 'overview') {
      body +=
        '<div class="grid-4 mb-4">' +
          '<div class="card card-pad"><p class="muted" style="font-size:12px;">Total Distributor</p><b style="font-size:28px;">' + distCount + '</b></div>' +
          '<div class="card card-pad"><p class="muted" style="font-size:12px;">Total Teacher / Sekolah</p><b style="font-size:28px;color:#d10000;">' + teachCount + '</b></div>' +
          '<div class="card card-pad"><p class="muted" style="font-size:12px;">Total Peserta</p><b style="font-size:28px;">' + s.siapParticipants.length + '</b></div>' +
          '<div class="card card-pad"><p class="muted" style="font-size:12px;">Pendapatan Tercatat</p><b style="font-size:21px;color:#15803d;">' + store.formatRupiah(revTotal) + '</b><div class="muted" style="font-size:11px;">' + store.formatNumber(totalTokens) + ' token beredar</div></div>' +
        '</div>' +
        '<section class="card">' +
          '<div class="card-pad flex justify-between items-center"><h3 class="section-title" style="font-size:16px;">Transaksi Terbaru</h3><button type="button" class="btn-secondary btn-sm" data-pusat-tab="bulk">Kelola Batch Sekolah →</button></div>' +
          '<div class="table-wrap"><table class="data-table"><thead><tr><th>ID</th><th>Mitra</th><th>Item</th><th>Nominal</th><th>Status</th><th>Tanggal</th></tr></thead><tbody>' +
          s.siapTransactions.map(function (t) {
            return '<tr><td class="mono">' + esc(t.id) + '</td><td><b>' + esc(t.partner) + '</b></td><td>' + esc(t.item) + '</td><td>' + (t.amount ? store.formatRupiah(t.amount) : 'Internal') + '</td><td><span class="badge ' + (t.status === 'paid' ? 'badge-green' : 'badge-slate') + '">' + esc(t.status) + '</span></td><td>' + esc(t.date) + '</td></tr>';
          }).join('') +
          '</tbody></table></div>' +
        '</section>';
    } else if (pusatTab === 'network') {
      body +=
        '<div class="flex justify-between items-center mb-3"><h2 class="section-title">Pohon Hierarki Jaringan B2B2C</h2><button type="button" class="btn-primary btn-sm" id="add-partner-btn">' + icon('plus', '', 14) + ' Tambah Mitra</button></div>' +
        renderTreeRows(s.siapPartners, null, 0);
    } else if (pusatTab === 'bulk') {
      body +=
        '<div class="card card-pad mb-4">' +
          '<h3 class="section-title mb-3" style="font-size:16px;">Buat Batch Bulk Sekolah Baru</h3>' +
          '<form id="new-bulk-form" class="flex flex-wrap gap-3 items-end">' +
            '<div style="flex:1;min-width:200px;"><label class="label">Nama Sekolah</label><input name="school" class="input" required placeholder="SMA Negeri 3 Jakarta"></div>' +
            '<div style="width:120px;"><label class="label">Jumlah Kode</label><input name="qty" type="number" min="1" max="50" class="input" required value="5"></div>' +
            '<button type="submit" class="btn-primary">Generate Kode Batch</button>' +
          '</form>' +
        '</div>' +
        '<div class="flex-col gap-3">' +
          s.siapBulkBatches.map(function (b) {
            return (
              '<div class="card card-pad">' +
                '<div class="flex flex-wrap justify-between items-center gap-3 mb-3">' +
                  '<div><b style="font-size:15px;">' + esc(b.schoolName) + '</b> <span class="badge ' + (b.status === 'paid' ? 'badge-green' : 'badge-amber') + '">' + (b.status === 'paid' ? 'Lunas' : 'Pending') + '</span><p class="muted" style="font-size:12px;">' + b.quantity + ' kode · ' + store.formatRupiah(b.quantity * b.unitPrice) + ' · ' + esc(b.createdAt) + '</p></div>' +
                  '<div class="flex gap-2">' +
                    (b.status !== 'paid' ? '<button type="button" class="btn-success-soft" data-confirm-batch="' + esc(b.id) + '">Konfirmasi Lunas</button>' : '') +
                    '<button type="button" class="btn-secondary btn-sm" data-csv-batch="' + esc(b.id) + '">' + icon('download', '', 14) + ' Download CSV</button>' +
                  '</div>' +
                '</div>' +
                '<div class="flex flex-wrap gap-2">' +
                  b.codes.map(function (c) {
                    return '<span class="mono badge ' + (c.used ? 'badge-slate' : 'badge-blue') + '">' + esc(c.code) + (c.used ? ' (Terpakai)' : '') + '</span>';
                  }).join('') +
                '</div>' +
              '</div>'
            );
          }).join('') +
        '</div>';
    } else if (pusatTab === 'vouchers') {
      body +=
        '<div class="card card-pad mb-4">' +
          '<h3 class="section-title mb-3" style="font-size:16px;">Tambah Kode Voucher (Harga Final)</h3>' +
          '<form id="new-voucher-form" class="flex flex-wrap gap-3 items-end">' +
            '<div><label class="label">Kode</label><input name="code" class="input mono" required placeholder="SPESIAL25K" style="text-transform:uppercase;"></div>' +
            '<div style="flex:1;min-width:180px;"><label class="label">Produk</label><select name="product" class="select"><option>Psycho Geometric Full</option><option>Multiple Intelligence Full</option><option>Super Finger Promo</option></select></div>' +
            '<div style="width:140px;"><label class="label">Harga Final (Rp)</label><input name="price" type="number" class="input" required value="25000"></div>' +
            '<button type="submit" class="btn-primary">Simpan</button>' +
          '</form>' +
        '</div>' +
        '<section class="card"><div class="table-wrap"><table class="data-table"><thead><tr><th>Kode</th><th>Produk</th><th>Harga Final</th><th>Dipakai</th><th>Status</th></tr></thead><tbody>' +
        s.siapVouchers.map(function (v) {
          return '<tr><td class="mono"><b>' + esc(v.code) + '</b></td><td>' + esc(v.product) + '</td><td><b>' + store.formatRupiah(v.finalPrice) + '</b></td><td>' + v.used + '</td><td><button type="button" data-toggle-vch="' + esc(v.id) + '" class="badge ' + (v.active ? 'badge-green' : 'badge-slate') + '">' + (v.active ? 'Aktif' : 'Nonaktif') + '</button></td></tr>';
        }).join('') +
        '</tbody></table></div></section>';
    } else {
      body +=
        '<div class="grid-2">' +
          s.siapPackages.map(function (pk) {
            return '<div class="card card-pad"><div class="flex justify-between items-center"><span class="badge ' + (pk.type === 'subscription' ? 'badge-purple' : 'badge-blue') + '">' + (pk.type === 'subscription' ? 'Langganan 1 Tahun' : 'Token Bundle') + '</span><span class="badge badge-green">Aktif</span></div><h3 style="font-size:16px;font-weight:800;margin-top:10px;">' + esc(pk.name) + '</h3><b style="font-size:20px;color:#d10000;display:block;margin-top:8px;">' + store.formatRupiah(pk.price) + '</b></div>';
          }).join('') +
        '</div>';
    }

    root.innerHTML = wrapPusat('Pusat Administrator — SIAP v2.1', body);

    var shell = document.getElementById('v2-shell');
    var openBtn = document.getElementById('v2-open-drawer');
    if (openBtn) openBtn.addEventListener('click', function () { shell.classList.add('sidebar-open'); });
    root.querySelectorAll('[data-close-v2]').forEach(function (el) { el.addEventListener('click', function () { shell.classList.remove('sidebar-open'); }); });

    root.querySelectorAll('[data-pusat-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        pusatTab = btn.getAttribute('data-pusat-tab');
        window.PreviewApp.SIAP.renderV2Pusat(root);
      });
    });

    root.querySelectorAll('[data-mou]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var pid = btn.getAttribute('data-mou');
        store.updateState(function (st) {
          var p = st.siapPartners.find(function (x) { return x.id === pid; });
          if (p) p.subscription = { packageName: 'Hibah MOU Unlimited 1 Tahun', expiresAt: '26 Des 2027' };
        });
        store.addAudit('Pusat Admin', 'Hibah MOU Unlimited 1Y', pid);
        store.toast('Paket MOU Unlimited 1 Tahun diberikan!', 'success');
        window.PreviewApp.SIAP.renderV2Pusat(root);
      });
    });

    root.querySelectorAll('[data-toggle-partner]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var pid = btn.getAttribute('data-toggle-partner');
        store.updateState(function (st) {
          var p = st.siapPartners.find(function (x) { return x.id === pid; });
          if (p) p.status = p.status === 'active' ? 'suspended' : 'active';
        });
        window.PreviewApp.SIAP.renderV2Pusat(root);
      });
    });

    var addPartnerBtn = document.getElementById('add-partner-btn');
    if (addPartnerBtn) addPartnerBtn.addEventListener('click', function () {
      var dlg = store.openModal(
        'Tambah Mitra Baru ke Jaringan',
        '<form id="new-partner-form" class="flex-col gap-3">' +
          '<div><label class="label">Nama Organisasi</label><input name="org" class="input" required placeholder="SMA Negeri 1 Surabaya"></div>' +
          '<div class="grid-2"><div><label class="label">Tipe</label><select name="type" class="select"><option value="teacher">Teacher / Sekolah</option><option value="distributor">Distributor</option></select></div><div><label class="label">Kota</label><input name="city" class="input" required value="Surabaya"></div></div>' +
          '<div><label class="label">Nama PIC</label><input name="pic" class="input" required placeholder="Ibu Kartini"></div>' +
          '<button type="submit" class="btn-primary mt-2">Tambahkan Mitra</button>' +
        '</form>'
      );
      dlg.querySelector('#new-partner-form').addEventListener('submit', function (e) {
        e.preventDefault();
        var code = (e.target.type.value === 'distributor' ? 'DIST-' : 'TCH-') + Math.floor(100 + Math.random() * 899);
        store.updateState(function (st) {
          st.siapPartners.push({
            id: code, code: code, type: e.target.type.value, orgName: e.target.org.value.trim(),
            orgType: e.target.type.value === 'distributor' ? 'distributor' : 'school',
            picName: e.target.pic.value.trim(), email: code.toLowerCase() + '@mitra.id',
            city: e.target.city.value.trim(), parentId: 'DIST-JB01', tokens: 50, consumedTokens: 0, status: 'active', subscription: null
          });
        });
        store.addAudit('Pusat Admin', 'Tambah mitra baru', code);
        dlg.close();
        store.toast('Mitra ' + code + ' ditambahkan ke pohon jaringan!', 'success');
        window.PreviewApp.SIAP.renderV2Pusat(root);
      });
    });

    var bulkForm = document.getElementById('new-bulk-form');
    if (bulkForm) bulkForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var school = e.target.school.value.trim();
      var qty = Math.min(50, Math.max(1, Number(e.target.qty.value) || 5));
      var prefix = school.replace(/[^A-Za-z0-9]/g, '').toUpperCase().slice(0, 4) || 'SCHL';
      var codes = [];
      for (var i = 0; i < qty; i++) {
        codes.push({ code: 'BLK-' + prefix + '-' + Math.floor(1000 + Math.random() * 8999), used: false, usedBy: null });
      }
      store.updateState(function (st) {
        st.siapBulkBatches.unshift({ id: 'BATCH-' + Date.now(), schoolName: school, quantity: qty, unitPrice: 20000, status: 'pending', createdAt: 'Hari ini', codes: codes });
      });
      store.addAudit('Pusat Admin', 'Membuat batch sekolah', school + ' (' + qty + ' kode)');
      store.toast('Batch ' + school + ' dibuat! Klik Konfirmasi Lunas agar kode aktif.', 'success');
      window.PreviewApp.SIAP.renderV2Pusat(root);
    });

    root.querySelectorAll('[data-confirm-batch]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var bid = btn.getAttribute('data-confirm-batch');
        store.updateState(function (st) {
          var b = st.siapBulkBatches.find(function (x) { return x.id === bid; });
          if (b) b.status = 'paid';
        });
        store.toast('Batch lunas! Semua kode siap ditukar di SIAP Hub.', 'success');
        window.PreviewApp.SIAP.renderV2Pusat(root);
      });
    });

    root.querySelectorAll('[data-csv-batch]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var bid = btn.getAttribute('data-csv-batch');
        var b = store.getState().siapBulkBatches.find(function (x) { return x.id === bid; });
        var rows = [['Sekolah', 'Kode Bulk', 'Status', 'Digunakan Oleh']];
        b.codes.forEach(function (c) { rows.push([b.schoolName, c.code, c.used ? 'used' : 'available', c.usedBy || '']); });
        store.downloadCsv('siap-bulk-' + bid + '.csv', rows);
        store.toast('File CSV kode bulk berhasil diunduh!', 'success');
      });
    });

    var vchForm = document.getElementById('new-voucher-form');
    if (vchForm) vchForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var code = e.target.code.value.trim().toUpperCase();
      store.updateState(function (st) {
        st.siapVouchers.unshift({ id: 'VCH-' + Date.now(), code: code, product: e.target.product.value, finalPrice: Number(e.target.price.value) || 25000, used: 0, active: true });
      });
      store.toast('Voucher ' + code + ' ditambahkan.', 'success');
      window.PreviewApp.SIAP.renderV2Pusat(root);
    });

    root.querySelectorAll('[data-toggle-vch]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var vid = btn.getAttribute('data-toggle-vch');
        store.updateState(function (st) {
          var v = st.siapVouchers.find(function (x) { return x.id === vid; });
          if (v) v.active = !v.active;
        });
        window.PreviewApp.SIAP.renderV2Pusat(root);
      });
    });
  };
})();
