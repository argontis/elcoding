(function () {
  var NS = (window.SIMKlinik = window.SIMKlinik || {});
  NS.views = NS.views || {};

  NS.views.login = function (container) {
    var cfg = NS.store.getData().pengaturan;

    container.innerHTML =
      '<div class="login-shell">' +
        '<div class="login-card">' +
          '<div class="text-center flex flex-col items-center gap-2 mb-4">' +
            '<img src="assets/logo-elrhea.png" alt="Elrhea Clinic" style="width:76px;height:76px;object-fit:contain">' +
            '<h1 style="font-size:24px;font-weight:700;color:#047857">' + NS.escapeHtml(cfg.nama_klinik) + '</h1>' +
            '<p class="text-xs text-muted">' + NS.escapeHtml(cfg.alamat_klinik) + '</p>' +
          '</div>' +

          '<form id="login-form" class="flex flex-col gap-3">' +
            '<div class="form-group">' +
              '<label class="form-label" for="login-username">Username</label>' +
              '<input id="login-username" class="input" type="text" placeholder="Masukkan username" autocomplete="username" required>' +
            '</div>' +
            '<div class="form-group">' +
              '<label class="form-label" for="login-password">Password</label>' +
              '<div class="input-with-icon">' +
                '<input id="login-password" class="input" type="password" placeholder="Masukkan password" autocomplete="current-password" required>' +
                '<button type="button" class="input-icon-btn" id="toggle-pw-btn" aria-label="Tampilkan password">' + NS.icon('eye', 16) + '</button>' +
              '</div>' +
            '</div>' +
            '<div id="login-error" class="alert alert-danger" style="display:none"></div>' +
            '<button type="submit" class="btn btn-primary w-full mt-1">Masuk</button>' +
          '</form>' +

          '<div class="divider-label mt-4"><span>Akun Demo Cepat (1 Klik)</span></div>' +
          '<div class="demo-cred-grid">' +
            '<button type="button" class="demo-cred-btn" data-quick-login="admin"><strong>Admin</strong><span>admin / password</span></button>' +
            '<button type="button" class="demo-cred-btn" data-quick-login="dr.nadia"><strong>Dokter</strong><span>dr.nadia / password</span></button>' +
            '<button type="button" class="demo-cred-btn" data-quick-login="karyawan"><strong>Karyawan</strong><span>karyawan / password</span></button>' +
            '<button type="button" class="demo-cred-btn" data-quick-login="kasir"><strong>Kasir</strong><span>kasir / password</span></button>' +
          '</div>' +

          '<div class="text-center mt-4">' +
            '<button type="button" class="btn btn-ghost btn-sm text-emerald" id="api-setup-btn">' +
              NS.icon('settings', 14) + ' Pengaturan Server API' +
            '</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    var pwInput = container.querySelector('#login-password');
    var toggleBtn = container.querySelector('#toggle-pw-btn');
    var errBox = container.querySelector('#login-error');

    toggleBtn.addEventListener('click', function () {
      var show = pwInput.type === 'password';
      pwInput.type = show ? 'text' : 'password';
      toggleBtn.innerHTML = NS.icon(show ? 'eye-off' : 'eye', 16);
    });

    function doLogin(u, p) {
      var sess = NS.store.login(u, p);
      if (!sess) {
        errBox.style.display = 'flex';
        errBox.innerHTML = NS.icon('x-circle', 16) + '<span>Username atau password salah / akun nonaktif.</span>';
        return;
      }
      NS.ui.toast('Selamat datang, ' + sess.name + '!', 'success');
      NS.navigate(NS.getDashboardRoute(sess.role));
    }

    container.querySelector('#login-form').addEventListener('submit', function (e) {
      e.preventDefault();
      errBox.style.display = 'none';
      doLogin(container.querySelector('#login-username').value, pwInput.value);
    });

    container.querySelectorAll('[data-quick-login]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var u = btn.getAttribute('data-quick-login');
        doLogin(u, 'password');
      });
    });

    container.querySelector('#api-setup-btn').addEventListener('click', function () {
      var savedUrl = 'http://192.168.1.10/simklinik/index.php';
      try { savedUrl = localStorage.getItem('demo_api_url') || savedUrl; } catch (e) {}

      NS.ui.openModal({
        titleHtml: NS.icon('settings', 18) + ' Pengaturan Server API (Mode Desktop)',
        description: 'Di aplikasi desktop Tauri (SIMKlinik.exe), dialog ini digunakan untuk menghubungkan PC klinik ke server lokal PHP/SQLite.',
        size: 'sm',
        bodyHtml:
          '<div class="flex flex-col gap-3">' +
            '<div class="alert alert-info">' + NS.icon('info', 16) + '<span>Ini simulasi tampilan konfigurasi. Demo tetap berjalan offline tanpa koneksi server.</span></div>' +
            '<div class="form-group">' +
              '<label class="form-label" for="api-url-input">URL Endpoint Server Bridge</label>' +
              '<input id="api-url-input" class="input font-mono" type="text" value="' + NS.escapeHtml(savedUrl) + '">' +
            '</div>' +
          '</div>',
        footerHtml:
          '<button type="button" class="btn btn-outline" data-modal-close>Tutup</button>' +
          '<button type="button" class="btn btn-primary" id="save-api-demo-btn">Simpan Konfigurasi</button>',
        onMount: function (dlg) {
          dlg.querySelector('#save-api-demo-btn').addEventListener('click', function () {
            try { localStorage.setItem('demo_api_url', dlg.querySelector('#api-url-input').value); } catch (e) {}
            NS.ui.closeModal();
            NS.ui.toast('Konfigurasi server demo disimpan (simulasi)', 'success');
          });
        }
      });
    });
  };
})();
