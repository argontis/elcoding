(function () {
  window.PreviewApp = window.PreviewApp || {};
  window.PreviewApp.LMS = window.PreviewApp.LMS || {};

  function shell(key, title, html) {
    return window.PreviewApp.LMS.wrapShell(key, title, html);
  }

  window.PreviewApp.LMS.renderMentor = function (root) {
    var store = window.PreviewApp.store;
    var esc = store.escapeHtml;
    var s = store.getState();
    var myPending = s.courses.filter(function (c) { return c.status === 'pending'; });
    var myApproved = s.courses.filter(function (c) { return c.status === 'approved'; });

    var html =
      store.callout('Mentor Dashboard & Moderation Pipeline', 'Ajukan kursus baru di bawah — statusnya akan menjadi pending dan langsung muncul di antrean moderasi Admin!') +
      '<div class="grid-3 mb-4">' +
        '<div class="card card-pad"><p class="muted" style="font-size:12px;">Kursus Tayang</p><b style="font-size:28px;">' + myApproved.length + '</b></div>' +
        '<div class="card card-pad"><p class="muted" style="font-size:12px;">Menunggu Review Admin</p><b style="font-size:28px;color:#d97706;">' + myPending.length + '</b></div>' +
        '<div class="card card-pad"><p class="muted" style="font-size:12px;">Booking 1-on-1</p><b style="font-size:28px;color:#d10000;">' + s.mentorBookings.length + '</b></div>' +
      '</div>' +

      '<div class="grid-2">' +
        '<section class="card card-pad">' +
          '<h3 class="section-title mb-3" style="font-size:16px;">Ajukan Kursus Baru</h3>' +
          '<form id="mentor-course-form" class="flex-col gap-3">' +
            '<div><label class="label">Judul Kursus</label><input name="title" class="input" required placeholder="Contoh: Product Management untuk Pemula"></div>' +
            '<div class="grid-2">' +
              '<div><label class="label">Kategori</label><select name="category" class="select"><option>Programming</option><option>Data Science</option><option>Design</option><option>Business</option></select></div>' +
              '<div><label class="label">Harga (Rp)</label><input name="price" type="number" class="input" required value="499000"></div>' +
            '</div>' +
            '<div><label class="label">Deskripsi Singkat</label><textarea name="desc" class="textarea" required placeholder="Ringkasan materi yang akan dipelajari siswa…"></textarea></div>' +
            '<button type="submit" class="btn-primary">Kirim ke Antrean Admin</button>' +
          '</form>' +
        '</section>' +

        '<section class="card card-pad">' +
          '<h3 class="section-title mb-3" style="font-size:16px;">Permintaan Sesi 1-on-1</h3>' +
          '<div class="flex-col gap-3">' +
            s.mentorBookings.map(function (b) {
              var badgeCls = b.status === 'accepted' ? 'badge-green' : b.status === 'rejected' ? 'badge-red' : 'badge-amber';
              return (
                '<div style="padding:13px;border:1px solid #f1f1f3;border-radius:14px;">' +
                  '<div class="flex justify-between items-center gap-2 mb-2"><b style="font-size:13.5px;">' + esc(b.student) + '</b><span class="badge ' + badgeCls + '">' + esc(b.status) + '</span></div>' +
                  '<p class="muted" style="font-size:12.5px;">' + esc(b.topic) + ' · ' + esc(b.date) + '</p>' +
                  (b.status === 'pending' ? '<div class="flex gap-2 mt-2"><button type="button" class="btn-success-soft" data-bk-act="accepted" data-bk-id="' + esc(b.id) + '">Terima</button><button type="button" class="btn-danger-soft" data-bk-act="rejected" data-bk-id="' + esc(b.id) + '">Tolak</button></div>' : '') +
                '</div>'
              );
            }).join('') +
          '</div>' +
        '</section>' +
      '</div>';

    root.innerHTML = shell('mentor', 'Dashboard Mentor', html);
    window.PreviewApp.LMS.bindShell();

    document.getElementById('mentor-course-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var title = e.target.title.value.trim();
      var cat = e.target.category.value;
      var price = Number(e.target.price.value) || 499000;
      var desc = e.target.desc.value.trim();
      store.updateState(function (st) {
        st.courses.push({
          id: Date.now(),
          title: title,
          shortDescription: desc,
          description: desc,
          mentorName: 'Rudi Yesaya',
          mentorCompany: 'Google',
          category: cat,
          level: 'Beginner',
          badge: 'Pending Review',
          rating: 5.0,
          studentsCount: 0,
          price: price,
          color: '#dc2626',
          status: 'pending',
          enrolled: false,
          chapters: [{ id: 'ch-' + Date.now(), title: 'Modul Pengantar', duration: '15:00', done: false }]
        });
      });
      store.addAudit('Mentor', 'Mengajukan kursus', title);
      store.toast('Kursus dikirim! Buka peran Admin untuk menyetujuinya.', 'success');
      window.PreviewApp.LMS.renderMentor(root);
    });

    root.querySelectorAll('[data-bk-act]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-bk-id');
        var act = btn.getAttribute('data-bk-act');
        store.updateState(function (st) {
          var bk = st.mentorBookings.find(function (x) { return x.id === id; });
          if (bk) bk.status = act;
        });
        store.addAudit('Mentor', 'Booking ' + act, id);
        store.toast('Status booking diperbarui menjadi ' + act + '.', 'info');
        window.PreviewApp.LMS.renderMentor(root);
      });
    });
  };

  window.PreviewApp.LMS.renderAdmin = function (root) {
    var store = window.PreviewApp.store;
    var esc = store.escapeHtml;
    var icon = window.PreviewApp.icon;
    var s = store.getState();
    var pending = s.courses.filter(function (c) { return c.status === 'pending'; });

    var html =
      store.callout('Admin Content Moderation', 'Menyetujui kursus di sini langsung memublikasikannya ke Katalog Kursus siswa (#/kursus).') +
      '<section class="card mb-4">' +
        '<div class="card-pad flex justify-between items-center"><h3 class="section-title" style="font-size:16px;">Antrean Moderasi Kursus</h3><span class="badge badge-amber">' + pending.length + ' pending</span></div>' +
        '<div class="table-wrap"><table class="data-table"><thead><tr><th>Kursus</th><th>Mentor</th><th>Kategori</th><th>Harga</th><th>Aksi</th></tr></thead><tbody>' +
        (pending.length ? pending.map(function (c) {
          return '<tr><td><b>' + esc(c.title) + '</b></td><td>' + esc(c.mentorName) + '</td><td>' + esc(c.category) + '</td><td>' + store.formatRupiah(c.price) + '</td><td><div class="flex gap-2"><button type="button" class="btn-success-soft" data-mod="approved" data-cid="' + c.id + '">Approve</button><button type="button" class="btn-danger-soft" data-mod="rejected" data-cid="' + c.id + '">Reject</button></div></td></tr>';
        }).join('') : '<tr><td colspan="5" style="text-align:center;color:#71717a;padding:24px;">Semua kursus sudah ditinjau!</td></tr>') +
        '</tbody></table></div>' +
      '</section>' +

      '<div class="grid-2">' +
        '<section class="card">' +
          '<div class="card-pad flex justify-between items-center"><h3 class="section-title" style="font-size:16px;">Akun Simulasi QR</h3><button type="button" class="btn-primary btn-sm" id="add-sim-acc">' + icon('plus', '', 14) + ' Buat QR Demo</button></div>' +
          '<div class="table-wrap"><table class="data-table"><thead><tr><th>Label</th><th>Kode</th><th>Status</th></tr></thead><tbody>' +
          s.simAccounts.map(function (a) {
            return '<tr><td><b>' + esc(a.label) + '</b><div class="muted" style="font-size:11px;">' + esc(a.role) + '</div></td><td class="mono">' + esc(a.code) + '</td><td><span class="badge badge-green">Aktif</span></td></tr>';
          }).join('') +
          '</tbody></table></div>' +
        '</section>' +

        '<section class="card card-pad">' +
          '<h3 class="section-title mb-3" style="font-size:16px;">Akses Cepat SIAP Admin</h3>' +
          '<p class="muted mb-4" style="font-size:13px;line-height:1.6;">Kelola Pohon Jaringan B2B2C, Batch Bulk Sekolah, Kode Voucher, dan Paket Token di folder Platform SIAP.</p>' +
          '<a href="../siap/index.html#/v2/pusat" class="btn-primary">Buka Panel Pusat SIAP →</a>' +
        '</section>' +
      '</div>';

    root.innerHTML = shell('admin', 'Admin Operasional', html);
    window.PreviewApp.LMS.bindShell();

    root.querySelectorAll('[data-mod]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var cid = Number(btn.getAttribute('data-cid'));
        var status = btn.getAttribute('data-mod');
        var title = '';
        store.updateState(function (st) {
          var c = st.courses.find(function (x) { return x.id === cid; });
          if (c) { c.status = status; title = c.title; }
        });
        store.addAudit('Admin', status === 'approved' ? 'Menyetujui kursus' : 'Menolak kursus', title);
        store.toast('Kursus "' + title + '" diubah ke ' + status + '!', status === 'approved' ? 'success' : 'info');
        window.PreviewApp.LMS.renderAdmin(root);
      });
    });

    document.getElementById('add-sim-acc').addEventListener('click', function () {
      var code = 'QR-SIM-' + Math.floor(1000 + Math.random() * 8999);
      store.updateState(function (st) {
        st.simAccounts.unshift({ id: 'SIM-' + Date.now(), label: 'Demo Booth ' + st.simAccounts.length, code: code, role: 'Bypass Pembayaran', active: true });
      });
      store.addAudit('Admin', 'Membuat akun QR simulasi', code);
      store.toast('Akun QR simulasi dibuat: ' + code, 'success');
      window.PreviewApp.LMS.renderAdmin(root);
    });
  };

  window.PreviewApp.LMS.renderKeuangan = function (root) {
    var store = window.PreviewApp.store;
    var esc = store.escapeHtml;
    var icon = window.PreviewApp.icon;
    var s = store.getState();

    var verifiedTotal = s.payments.filter(function (p) { return p.status === 'verified'; }).reduce(function (a, b) { return a + b.amount; }, 0);
    var pendingCount = s.payments.filter(function (p) { return p.status === 'pending'; }).length;

    var html =
      store.callout('Dashboard Keuangan', 'Approve pembayaran pending untuk langsung memperbarui total pendapatan terverifikasi dan mengekspor laporan CSV.') +
      '<div class="grid-3 mb-4">' +
        '<div class="card card-pad"><p class="muted" style="font-size:12px;">Pendapatan Terverifikasi</p><b style="font-size:24px;color:#15803d;">' + store.formatRupiah(verifiedTotal) + '</b></div>' +
        '<div class="card card-pad"><p class="muted" style="font-size:12px;">Menunggu Verifikasi</p><b style="font-size:28px;color:#d97706;">' + pendingCount + '</b></div>' +
        '<div class="card card-pad flex items-center justify-between"><div><p class="muted" style="font-size:12px;">Export Laporan</p><b style="font-size:15px;">Format CSV</b></div><button type="button" class="btn-secondary btn-sm" id="export-fin-csv">' + icon('download', '', 14) + ' Download</button></div>' +
      '</div>' +
      '<section class="card">' +
        '<div class="card-pad"><h3 class="section-title" style="font-size:16px;">Antrean Verifikasi Pembayaran</h3></div>' +
        '<div class="table-wrap"><table class="data-table"><thead><tr><th>Invoice</th><th>Pengguna</th><th>Item</th><th>Nominal</th><th>Metode</th><th>Status</th><th>Aksi</th></tr></thead><tbody>' +
        s.payments.map(function (p) {
          var badge = p.status === 'verified' ? 'badge-green' : p.status === 'rejected' ? 'badge-red' : 'badge-amber';
          return '<tr><td class="mono">' + esc(p.id) + '</td><td><b>' + esc(p.user) + '</b></td><td>' + esc(p.item) + '</td><td><b>' + store.formatRupiah(p.amount) + '</b></td><td>' + esc(p.method) + '</td><td><span class="badge ' + badge + '">' + esc(p.status) + '</span></td><td>' +
            (p.status === 'pending' ? '<div class="flex gap-2"><button type="button" class="btn-success-soft" data-pay-act="verified" data-pid="' + esc(p.id) + '">Approve</button><button type="button" class="btn-danger-soft" data-pay-act="rejected" data-pid="' + esc(p.id) + '">Reject</button></div>' : '<span class="muted">Selesai</span>') +
          '</td></tr>';
        }).join('') +
        '</tbody></table></div>' +
      '</section>';

    root.innerHTML = shell('keuangan', 'Dashboard Keuangan', html);
    window.PreviewApp.LMS.bindShell();

    root.querySelectorAll('[data-pay-act]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var pid = btn.getAttribute('data-pid');
        var act = btn.getAttribute('data-pay-act');
        store.updateState(function (st) {
          var pay = st.payments.find(function (x) { return x.id === pid; });
          if (pay) pay.status = act;
        });
        store.addAudit('Keuangan', 'Verifikasi ' + act, pid);
        store.toast('Pembayaran ' + pid + ' diubah menjadi ' + act + '.', 'success');
        window.PreviewApp.LMS.renderKeuangan(root);
      });
    });

    document.getElementById('export-fin-csv').addEventListener('click', function () {
      var rows = [['Invoice', 'Pengguna', 'Item', 'Nominal', 'Metode', 'Status', 'Tanggal']];
      store.getState().payments.forEach(function (p) { rows.push([p.id, p.user, p.item, p.amount, p.method, p.status, p.date]); });
      store.downloadCsv('laporan-keuangan-1langkah.csv', rows);
      store.toast('Laporan CSV berhasil diunduh.', 'success');
    });
  };

  window.PreviewApp.LMS.renderMarketing = function (root) {
    var store = window.PreviewApp.store;
    var esc = store.escapeHtml;
    var s = store.getState();

    var html =
      store.callout('Marketing & Promo Engine', 'Kode promo yang Anda buat di sini langsung aktif dan bisa dipakai siswa di halaman Checkout Kursus!') +
      '<div class="grid-2">' +
        '<section class="card card-pad">' +
          '<h3 class="section-title mb-3" style="font-size:16px;">Buat Kode Promo Baru</h3>' +
          '<form id="mkt-promo-form" class="flex-col gap-3">' +
            '<div class="grid-2">' +
              '<div><label class="label">Kode Promo</label><input name="code" class="input mono" required placeholder="PROMO30" style="text-transform:uppercase;"></div>' +
              '<div><label class="label">Tipe</label><select name="type" class="select"><option value="percentage">Persentase (%)</option><option value="fixed">Nominal (Rp)</option></select></div>' +
            '</div>' +
            '<div class="grid-2">' +
              '<div><label class="label">Nilai Diskon</label><input name="value" type="number" class="input" required value="30"></div>' +
              '<div><label class="label">Channel</label><select name="channel" class="select"><option value="lms">1Langkah LMS</option><option value="siap">Platform SIAP</option></select></div>' +
            '</div>' +
            '<div><label class="label">Nama Kampanye</label><input name="name" class="input" required placeholder="Flash Sale Akhir Tahun"></div>' +
            '<button type="submit" class="btn-primary">Terbitkan Kode Promo</button>' +
          '</form>' +
        '</section>' +

        '<section class="card">' +
          '<div class="card-pad"><h3 class="section-title" style="font-size:16px;">Daftar Kode Promo Aktif</h3></div>' +
          '<div class="table-wrap"><table class="data-table"><thead><tr><th>Kode</th><th>Diskon</th><th>Channel</th><th>Pakai</th><th>Status</th></tr></thead><tbody>' +
          s.promos.map(function (p) {
            return '<tr><td class="mono"><b>' + esc(p.code) + '</b><div class="muted" style="font-size:10.5px;">' + esc(p.name) + '</div></td><td>' + (p.type === 'percentage' ? p.value + '%' : store.formatRupiah(p.value)) + '</td><td><span class="badge ' + (p.channel === 'siap' ? 'badge-red' : 'badge-blue') + '">' + esc(p.channel.toUpperCase()) + '</span></td><td>' + p.uses + '</td><td><button type="button" data-toggle-promo="' + esc(p.id) + '" class="badge ' + (p.active ? 'badge-green' : 'badge-slate') + '">' + (p.active ? 'Aktif' : 'Nonaktif') + '</button></td></tr>';
          }).join('') +
          '</tbody></table></div>' +
        '</section>' +
      '</div>';

    root.innerHTML = shell('marketing', 'Dashboard Marketing', html);
    window.PreviewApp.LMS.bindShell();

    document.getElementById('mkt-promo-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var code = e.target.code.value.trim().toUpperCase();
      var type = e.target.type.value;
      var value = Number(e.target.value.value) || 10;
      var channel = e.target.channel.value;
      var name = e.target.name.value.trim();
      store.updateState(function (st) {
        st.promos.unshift({ id: 'PR-' + Date.now(), code: code, name: name, channel: channel, type: type, value: value, active: true, uses: 0 });
      });
      store.addAudit('Marketing', 'Membuat promo', code);
      store.toast('Kode promo ' + code + ' aktif!', 'success');
      window.PreviewApp.LMS.renderMarketing(root);
    });

    root.querySelectorAll('[data-toggle-promo]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var pid = btn.getAttribute('data-toggle-promo');
        store.updateState(function (st) {
          var p = st.promos.find(function (x) { return x.id === pid; });
          if (p) p.active = !p.active;
        });
        window.PreviewApp.LMS.renderMarketing(root);
      });
    });
  };

  window.PreviewApp.LMS.renderSuperadmin = function (root) {
    var store = window.PreviewApp.store;
    var esc = store.escapeHtml;
    var s = store.getState();

    var html =
      store.callout('Superadmin & Live Audit Log', 'Setiap aksi yang Anda lakukan di LMS maupun Platform SIAP tercatat otomatis di panel Audit Log di bawah.') +
      '<div class="grid-4 mb-4">' +
        '<div class="card card-pad"><p class="muted" style="font-size:12px;">Total Pengguna</p><b style="font-size:26px;">' + s.users.length + '</b></div>' +
        '<div class="card card-pad"><p class="muted" style="font-size:12px;">Total Kursus</p><b style="font-size:26px;">' + s.courses.length + '</b></div>' +
        '<div class="card card-pad"><p class="muted" style="font-size:12px;">Mitra SIAP B2B2C</p><b style="font-size:26px;color:#d10000;">' + s.siapPartners.length + '</b></div>' +
        '<div class="card card-pad"><p class="muted" style="font-size:12px;">Entri Audit Log</p><b style="font-size:26px;">' + s.auditLogs.length + '</b></div>' +
      '</div>' +
      '<div class="grid-2">' +
        '<section class="card">' +
          '<div class="card-pad"><h3 class="section-title" style="font-size:16px;">Manajemen Peran Pengguna</h3></div>' +
          '<div class="table-wrap"><table class="data-table"><thead><tr><th>Nama</th><th>Email</th><th>Peran</th></tr></thead><tbody>' +
          s.users.map(function (u) {
            var opts = ['student', 'mentor', 'admin', 'keuangan', 'marketing', 'superadmin'].map(function (r) {
              return '<option value="' + r + '"' + (u.role === r ? ' selected' : '') + '>' + r + '</option>';
            }).join('');
            return '<tr><td><b>' + esc(u.name) + '</b></td><td class="muted">' + esc(u.email) + '</td><td><select class="select" style="height:34px;min-width:120px;" data-role-user="' + u.id + '">' + opts + '</select></td></tr>';
          }).join('') +
          '</tbody></table></div>' +
        '</section>' +

        '<section class="card card-pad">' +
          '<h3 class="section-title mb-3" style="font-size:16px;">Live Audit Log</h3>' +
          '<div class="flex-col gap-2" style="max-height:360px;overflow-y:auto;">' +
            s.auditLogs.map(function (log) {
              return '<div style="padding:10px 12px;border:1px solid #f1f1f3;border-radius:12px;font-size:12.5px;"><div class="flex justify-between gap-2"><b>' + esc(log.actor) + '</b><span class="muted" style="font-size:11px;">' + esc(log.time) + '</span></div><p class="muted" style="margin-top:2px;">' + esc(log.action) + ' — <span style="color:#18181b;font-weight:600;">' + esc(log.target) + '</span></p></div>';
            }).join('') +
          '</div>' +
        '</section>' +
      '</div>';

    root.innerHTML = shell('superadmin', 'Superadmin & Audit Log', html);
    window.PreviewApp.LMS.bindShell();

    root.querySelectorAll('[data-role-user]').forEach(function (sel) {
      sel.addEventListener('change', function () {
        var uid = Number(sel.getAttribute('data-role-user'));
        var newRole = sel.value;
        var uname = '';
        store.updateState(function (st) {
          var u = st.users.find(function (x) { return x.id === uid; });
          if (u) { u.role = newRole; uname = u.name; }
        });
        store.addAudit('Superadmin', 'Ubah peran pengguna', uname + ' → ' + newRole);
        store.toast('Peran ' + uname + ' diubah ke ' + newRole, 'success');
      });
    });
  };
})();
