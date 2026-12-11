@php
    $isDarkTheme = (bool) ($darkTheme ?? false);
    $loginRedirectUrl = route('login', ['redirect' => request()->getRequestUri()]);
    $shouldAutoOpenLoginPrompt = ! auth()->check()
        && ! $errors->any()
        && ! old('email')
        && ! old('nama')
        && ! old('name');
@endphp

<style>
    .elc-login-inline {
        border-radius: 14px;
        padding: 14px 16px;
        margin-bottom: 18px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        flex-wrap: wrap;
        font-size: 13px;
        line-height: 1.5;
    }
    .elc-login-inline.is-light {
        background: #f0f9ff;
        border: 1px solid #bae6fd;
        color: #0c4a6e;
    }
    .elc-login-inline.is-dark {
        background: rgba(15, 23, 42, 0.72);
        border: 1px solid rgba(52, 211, 153, 0.35);
        color: #e2e8f0;
    }
    .elc-login-inline-text {
        display: flex;
        align-items: center;
        gap: 10px;
        flex: 1 1 220px;
    }
    .elc-login-inline-btn {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 8px 14px;
        border-radius: 10px;
        font-size: 12.5px;
        font-weight: 700;
        text-decoration: none !important;
        background: #1c6296;
        color: #ffffff !important;
        transition: background 0.2s ease;
        white-space: nowrap;
    }
    .elc-login-inline-btn:hover {
        background: #154b73;
    }
    .elc-login-inline.is-dark .elc-login-inline-btn {
        background: #10b981;
        color: #022c22 !important;
    }
    .elc-login-inline.is-dark .elc-login-inline-btn:hover {
        background: #34d399;
    }
    .elc-auth-badge {
        border-radius: 14px;
        padding: 12px 16px;
        margin-bottom: 18px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        flex-wrap: wrap;
        font-size: 13px;
    }
    .elc-auth-badge.is-light {
        background: #ecfdf5;
        border: 1px solid #a7f3d0;
        color: #065f46;
    }
    .elc-auth-badge.is-dark {
        background: rgba(16, 185, 129, 0.12);
        border: 1px solid rgba(16, 185, 129, 0.3);
        color: #d1fae5;
    }
    .elc-login-modal-backdrop {
        position: fixed;
        inset: 0;
        z-index: 99998;
        background: rgba(15, 23, 42, 0.68);
        backdrop-filter: blur(5px);
        display: none;
        align-items: center;
        justify-content: center;
        padding: 20px;
    }
    .elc-login-modal-backdrop.is-open {
        display: flex;
    }
    .elc-login-modal-card {
        width: 100%;
        max-width: 440px;
        background: #ffffff;
        color: #0f172a;
        border-radius: 22px;
        padding: 28px;
        box-shadow: 0 25px 60px rgba(15, 23, 42, 0.35);
        border: 1px solid #e2e8f0;
        position: relative;
        text-align: left;
    }
    .elc-login-modal-close {
        position: absolute;
        top: 14px;
        right: 14px;
        width: 32px;
        height: 32px;
        border-radius: 50%;
        border: none;
        background: #f1f5f9;
        color: #475569;
        font-size: 18px;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        justify-content: center;
    }
    .elc-login-modal-close:hover {
        background: #e2e8f0;
        color: #0f172a;
    }
    .elc-login-modal-icon {
        width: 48px;
        height: 48px;
        border-radius: 14px;
        background: #e0f2fe;
        color: #0284c7;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 22px;
        margin-bottom: 14px;
    }
    .elc-login-modal-title {
        font-size: 20px;
        font-weight: 800;
        color: #0f172a;
        margin: 0 0 8px;
        line-height: 1.3;
    }
    .elc-login-modal-desc {
        font-size: 13.5px;
        color: #475569;
        line-height: 1.6;
        margin: 0 0 20px;
    }
    .elc-login-modal-actions {
        display: flex;
        flex-direction: column;
        gap: 10px;
    }
    .elc-login-modal-primary {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        width: 100%;
        padding: 13px 16px;
        border-radius: 12px;
        background: #1c6296;
        color: #ffffff !important;
        font-size: 14px;
        font-weight: 700;
        text-decoration: none !important;
        box-sizing: border-box;
    }
    .elc-login-modal-primary:hover {
        background: #154b73;
    }
    .elc-login-modal-secondary {
        width: 100%;
        padding: 12px 16px;
        border-radius: 12px;
        border: 1px solid #cbd5e1;
        background: #f8fafc;
        color: #1e293b;
        font-size: 13.5px;
        font-weight: 700;
        cursor: pointer;
        font-family: inherit;
    }
    .elc-login-modal-secondary:hover {
        background: #e2e8f0;
    }
</style>

@auth
    <div class="elc-auth-badge {{ $isDarkTheme ? 'is-dark' : 'is-light' }}">
        <div>
            <i class="fas fa-user-check"></i>
            Terautentikasi sebagai: <strong>{{ auth()->user()->name }}</strong> ({{ auth()->user()->email }})
        </div>
    </div>
@endauth

@guest
    <div class="elc-login-inline {{ $isDarkTheme ? 'is-dark' : 'is-light' }}">
        <div class="elc-login-inline-text">
            <i class="fas fa-sign-in-alt"></i>
            <span>Sudah punya akun Elcoding? Login terlebih dahulu agar pendaftaran langsung terhubung ke akun Anda.</span>
        </div>
        <a href="{{ $loginRedirectUrl }}" class="elc-login-inline-btn">
            <i class="fas fa-arrow-right-to-bracket"></i> Login Sekarang
        </a>
    </div>

    @if($shouldAutoOpenLoginPrompt)
        <div id="elcLoginFirstModal"
             class="elc-login-modal-backdrop is-open"
             role="dialog"
             aria-modal="true"
             aria-labelledby="elcLoginFirstModalTitle"
             onclick="if (event.target === this) dismissElcLoginModal()">
            <div class="elc-login-modal-card">
                <button type="button"
                        class="elc-login-modal-close"
                        onclick="dismissElcLoginModal()"
                        aria-label="Tutup dialog">&times;</button>
                <div class="elc-login-modal-icon">
                    <i class="fas fa-user-circle"></i>
                </div>
                <h3 id="elcLoginFirstModalTitle" class="elc-login-modal-title">
                    Apakah Anda ingin login terlebih dahulu?
                </h3>
                <p class="elc-login-modal-desc">
                    Jika Anda sudah memiliki akun Elcoding, silakan login terlebih dahulu agar pendaftaran event ini otomatis tercatat di akun Anda. Jika belum punya akun, lanjutkan mengisi formulir dan akun Anda akan dibuat otomatis.
                </p>
                <div class="elc-login-modal-actions">
                    <a href="{{ $loginRedirectUrl }}" class="elc-login-modal-primary">
                        <i class="fas fa-sign-in-alt"></i> Ya, Login Terlebih Dahulu
                    </a>
                    <button type="button" class="elc-login-modal-secondary" onclick="dismissElcLoginModal(true)">
                        Belum Punya Akun &mdash; Buat Akun Otomatis
                    </button>
                </div>
            </div>
        </div>

        <script>
            function dismissElcLoginModal(focusForm) {
                var modal = document.getElementById('elcLoginFirstModal');
                if (modal) {
                    modal.classList.remove('is-open');
                }
                if (focusForm) {
                    var firstInput = document.querySelector('#nama, input[name="nama"], input[name="name"]');
                    if (firstInput) {
                        firstInput.focus();
                    }
                }
            }

            document.addEventListener('keydown', function (e) {
                if (e.key === 'Escape') {
                    dismissElcLoginModal(false);
                }
            });
        </script>
    @endif
@endguest
