<!doctype html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="robots" content="noindex, nofollow">
    <title>Live Demo: {{ $demo['title'] }} — Elcoding</title>
    <link rel="icon" href="{{ asset('favicon.ico') }}" sizes="any">
    <link rel="icon" href="{{ asset('gambar/aset/icon.png') }}" type="image/png">
    <link rel="stylesheet" href="{{ asset('assets/fontawesome/css/all.min.css') }}">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap" rel="stylesheet">
    <style>
        * { box-sizing: border-box; }
        html, body {
            margin: 0;
            padding: 0;
            height: 100%;
            overflow: hidden;
            font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
            background: #0F172A;
            color: #F8FAFC;
        }

        .studio-bar {
            height: 50px;
            background: #0F172A;
            border-bottom: 1px solid rgba(148, 163, 184, 0.2);
            padding: 0 14px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 10px;
            position: relative;
            z-index: 30;
            transition: transform 0.22s ease, opacity 0.22s ease;
        }

        body.bar-collapsed .studio-bar {
            display: none;
        }

        .studio-left,
        .studio-center,
        .studio-right {
            display: flex;
            align-items: center;
            gap: 8px;
            min-width: 0;
        }

        .studio-btn,
        .studio-link {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 6px;
            height: 32px;
            padding: 0 11px;
            border-radius: 8px;
            font-family: inherit;
            font-size: 12px;
            font-weight: 700;
            color: #E2E8F0;
            background: rgba(255, 255, 255, 0.08);
            border: 1px solid rgba(148, 163, 184, 0.22);
            text-decoration: none;
            cursor: pointer;
            white-space: nowrap;
            transition: background 0.15s ease, color 0.15s ease, border-color 0.15s ease;
        }

        .studio-btn:hover,
        .studio-link:hover {
            background: rgba(255, 255, 255, 0.16);
            color: #FFFFFF;
        }

        .studio-btn.is-active {
            background: #4B6BF5;
            border-color: #4B6BF5;
            color: #FFFFFF;
        }

        .studio-link.is-primary {
            background: #4B6BF5;
            border-color: #4B6BF5;
            color: #FFFFFF;
        }

        .studio-link.is-primary:hover {
            background: #3554E0;
        }

        .studio-select {
            height: 32px;
            max-width: 210px;
            padding: 0 10px;
            border-radius: 8px;
            font-family: inherit;
            font-size: 12px;
            font-weight: 700;
            color: #FFFFFF;
            background: #1E293B;
            border: 1px solid rgba(148, 163, 184, 0.3);
            cursor: pointer;
            outline: none;
        }

        .studio-select:focus {
            border-color: #60A5FA;
        }

        .studio-seg {
            display: inline-flex;
            align-items: center;
            background: rgba(255, 255, 255, 0.06);
            border: 1px solid rgba(148, 163, 184, 0.2);
            border-radius: 9px;
            padding: 2px;
            gap: 2px;
        }

        .studio-seg .studio-btn {
            height: 26px;
            padding: 0 9px;
            border: none;
            background: transparent;
            border-radius: 6px;
            font-size: 11.5px;
        }

        .studio-seg .studio-btn.is-active {
            background: #4B6BF5;
            color: #FFFFFF;
        }

        .studio-expand-pill {
            display: none;
            position: fixed;
            top: 8px;
            left: 50%;
            transform: translateX(-50%);
            z-index: 40;
            align-items: center;
            gap: 7px;
            height: 32px;
            padding: 0 14px;
            border-radius: 999px;
            background: rgba(15, 23, 42, 0.9);
            backdrop-filter: blur(10px);
            -webkit-backdrop-filter: blur(10px);
            border: 1px solid rgba(148, 163, 184, 0.3);
            color: #F8FAFC;
            font-family: inherit;
            font-size: 11.5px;
            font-weight: 700;
            cursor: pointer;
            box-shadow: 0 8px 20px rgba(0, 0, 0, 0.35);
        }

        body.bar-collapsed .studio-expand-pill {
            display: inline-flex;
        }

        /* Stage */
        .studio-stage {
            position: relative;
            width: 100%;
            height: calc(100dvh - 50px);
            background: #1E293B;
            display: flex;
            align-items: stretch;
            justify-content: center;
            overflow: hidden;
        }

        body.bar-collapsed .studio-stage {
            height: 100dvh;
        }

        .studio-stage.is-framed {
            padding: 18px;
            background: radial-gradient(circle at top, #1E293B 0%, #0B1120 100%);
        }

        .demo-frame {
            width: 100%;
            height: 100%;
            border: 0;
            background: #FFFFFF;
            display: block;
            transition: width 0.25s ease, border-radius 0.25s ease, box-shadow 0.25s ease;
        }

        .studio-stage.is-tablet .demo-frame {
            width: 768px;
            max-width: 100%;
            border-radius: 16px;
            box-shadow: 0 24px 64px rgba(0, 0, 0, 0.55);
            border: 1px solid rgba(148, 163, 184, 0.3);
        }

        .studio-stage.is-mobile .demo-frame {
            width: 390px;
            max-width: 100%;
            border-radius: 24px;
            box-shadow: 0 24px 64px rgba(0, 0, 0, 0.6);
            border: 6px solid #0F172A;
        }

        /* Loading indicator */
        .studio-loading {
            position: absolute;
            inset: 0;
            z-index: 15;
            background: rgba(15, 23, 42, 0.88);
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 12px;
            color: #E2E8F0;
            font-size: 13px;
            font-weight: 600;
            transition: opacity 0.25s ease, visibility 0.25s ease;
        }

        .studio-loading.is-hidden {
            opacity: 0;
            visibility: hidden;
            pointer-events: none;
        }

        .studio-spinner {
            width: 34px;
            height: 34px;
            border-radius: 50%;
            border: 3px solid rgba(148, 163, 184, 0.3);
            border-top-color: #60A5FA;
            animation: studioSpin 0.8s linear infinite;
        }

        @keyframes studioSpin {
            to { transform: rotate(360deg); }
        }

        @media (max-width: 960px) {
            .viewport-controls {
                display: none !important;
            }
            .studio-label-hide-md {
                display: none;
            }
        }

        @media (max-width: 640px) {
            .studio-bar {
                padding: 0 8px;
                gap: 6px;
            }
            .studio-select {
                max-width: 132px;
                font-size: 11px;
                padding: 0 6px;
            }
            .studio-btn,
            .studio-link {
                padding: 0 9px;
                font-size: 11px;
            }
            .studio-label-hide-sm {
                display: none;
            }
        }
    </style>
</head>
<body>
    <header class="studio-bar" id="studioBar">
        <div class="studio-left">
            <a href="{{ route('produk.demo.show', $demo['slug']) }}" class="studio-link" title="Kembali ke halaman detail proyek">
                <i class="fa-solid fa-arrow-left"></i>
                <span class="studio-label-hide-sm">Detail</span>
            </a>

            <select id="projectSwitcher" class="studio-select" aria-label="Pilih demo proyek">
                @foreach($allDemos as $item)
                    <option value="{{ route('produk.demo.live', $item['slug']) }}" {{ $item['slug'] === $demo['slug'] ? 'selected' : '' }}>
                        {{ $item['title'] }}
                    </option>
                @endforeach
            </select>
        </div>

        <div class="studio-center">
            @if(!empty($demo['sub_apps']))
                <div class="studio-seg" aria-label="Pilih sub-aplikasi">
                    @foreach($demo['sub_apps'] as $subApp)
                        <button type="button"
                                class="studio-btn subapp-btn {{ $activeSubApp === $subApp['key'] ? 'is-active' : '' }}"
                                data-entry="{{ asset($subApp['entry']) }}"
                                data-key="{{ $subApp['key'] }}">
                            {{ $subApp['label'] }}
                        </button>
                    @endforeach
                </div>
            @endif

            <div class="studio-seg viewport-controls" aria-label="Ukuran layar">
                <button type="button" class="studio-btn vp-btn is-active" data-vp="desktop" title="Tampilan Desktop">
                    <i class="fa-solid fa-desktop"></i>
                </button>
                <button type="button" class="studio-btn vp-btn" data-vp="tablet" title="Tampilan Tablet (768px)">
                    <i class="fa-solid fa-tablet-screen-button"></i>
                </button>
                <button type="button" class="studio-btn vp-btn" data-vp="mobile" title="Tampilan Mobile (390px)">
                    <i class="fa-solid fa-mobile-screen-button"></i>
                </button>
            </div>
        </div>

        <div class="studio-right">
            <button type="button" class="studio-btn" id="resetDemoBtn" title="Reset data simulasi demo">
                <i class="fa-solid fa-rotate-left"></i>
                <span class="studio-label-hide-md">Reset</span>
            </button>

            @if(!empty($demo['live_url']))
                <a href="{{ $demo['live_url'] }}" target="_blank" rel="noopener noreferrer" class="studio-link is-primary" title="Kunjungi website resmi">
                    <i class="fa-solid fa-arrow-up-right-from-square"></i>
                    <span class="studio-label-hide-sm">Website</span>
                </a>
            @endif

            <a href="{{ asset($activeEntry) }}" id="openRawBtn" target="_blank" rel="noopener noreferrer" class="studio-link" title="Buka demo di tab baru">
                <i class="fa-solid fa-up-right-from-square"></i>
                <span class="studio-label-hide-md">Tab Baru</span>
            </a>

            <button type="button" class="studio-btn" id="collapseBarBtn" title="Sembunyikan bar studio">
                <i class="fa-solid fa-chevron-up"></i>
            </button>
        </div>
    </header>

    <button type="button" class="studio-expand-pill" id="expandBarBtn" title="Tampilkan bar studio">
        <i class="fa-solid fa-chevron-down"></i>
        <span>Tampilkan Bar</span>
    </button>

    <main class="studio-stage" id="studioStage">
        <div class="studio-loading" id="studioLoading">
            <div class="studio-spinner"></div>
            <span>Memuat demo {{ $demo['title'] }}...</span>
        </div>
        <iframe id="demoFrame"
                class="demo-frame"
                src="{{ asset($activeEntry) }}"
                title="Interactive Demo {{ $demo['title'] }}"
                allow="clipboard-write; fullscreen"></iframe>
    </main>

    <script>
        (function () {
            const frame = document.getElementById('demoFrame');
            const stage = document.getElementById('studioStage');
            const loading = document.getElementById('studioLoading');
            const switcher = document.getElementById('projectSwitcher');
            const openRawBtn = document.getElementById('openRawBtn');
            const resetBtn = document.getElementById('resetDemoBtn');
            const collapseBtn = document.getElementById('collapseBarBtn');
            const expandBtn = document.getElementById('expandBarBtn');
            const storageKeys = @json($demo['storage_keys'] ?? []);

            function showLoading() {
                loading.classList.remove('is-hidden');
            }

            function hideLoading() {
                loading.classList.add('is-hidden');
            }

            frame.addEventListener('load', hideLoading);
            setTimeout(hideLoading, 6000);

            if (switcher) {
                switcher.addEventListener('change', function () {
                    if (switcher.value) {
                        window.location.href = switcher.value;
                    }
                });
            }

            document.querySelectorAll('.subapp-btn').forEach(function (btn) {
                btn.addEventListener('click', function () {
                    const entry = btn.getAttribute('data-entry');
                    if (!entry) return;
                    document.querySelectorAll('.subapp-btn').forEach(function (b) { b.classList.remove('is-active'); });
                    btn.classList.add('is-active');
                    showLoading();
                    frame.src = entry;
                    if (openRawBtn) openRawBtn.href = entry;

                    const url = new URL(window.location.href);
                    url.searchParams.set('app', btn.getAttribute('data-key') || '');
                    window.history.replaceState({}, '', url.toString());
                });
            });

            document.querySelectorAll('.vp-btn').forEach(function (btn) {
                btn.addEventListener('click', function () {
                    const vp = btn.getAttribute('data-vp');
                    document.querySelectorAll('.vp-btn').forEach(function (b) { b.classList.remove('is-active'); });
                    btn.classList.add('is-active');
                    stage.classList.toggle('is-framed', vp !== 'desktop');
                    stage.classList.toggle('is-tablet', vp === 'tablet');
                    stage.classList.toggle('is-mobile', vp === 'mobile');
                });
            });

            if (resetBtn) {
                resetBtn.addEventListener('click', function () {
                    if (!confirm('Reset data simulasi demo ini kembali ke kondisi awal?')) return;
                    try {
                        storageKeys.forEach(function (key) {
                            window.localStorage.removeItem(key);
                        });
                    } catch (e) { /* ignore */ }
                    showLoading();
                    const currentSrc = frame.src;
                    frame.src = currentSrc;
                });
            }

            if (collapseBtn) {
                collapseBtn.addEventListener('click', function () {
                    document.body.classList.add('bar-collapsed');
                });
            }

            if (expandBtn) {
                expandBtn.addEventListener('click', function () {
                    document.body.classList.remove('bar-collapsed');
                });
            }
        })();
    </script>
</body>
</html>
