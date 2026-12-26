<x-layout>
    <x-slot name="title">{{ $demo['title'] }} — Demo Proyek Interaktif — Elcoding</x-slot>

    @push('styles')
    <link rel='stylesheet' id='elementor-post-11887-css' href='{{ asset("css/post-11887.css?v=3") }}' media='all' />
    <style>
        .dd-page {
            font-family: 'Plus Jakarta Sans', sans-serif;
            background: #F8FAFC;
            padding-bottom: 120px;
        }

        .dd-container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 0 20px;
        }

        /* Hero */
        .dd-hero {
            background: linear-gradient(135deg, #0B1120 0%, #172554 100%);
            color: #FFFFFF;
            padding: 44px 0 48px;
            position: relative;
            overflow: hidden;
        }

        .dd-hero::after {
            content: '';
            position: absolute;
            right: -120px;
            top: -120px;
            width: 420px;
            height: 420px;
            border-radius: 50%;
            background: radial-gradient(circle, rgba(75, 107, 245, 0.35), transparent 70%);
            pointer-events: none;
        }

        .dd-hero-inner {
            position: relative;
            z-index: 2;
        }

        .dd-breadcrumb {
            display: flex;
            flex-wrap: wrap;
            list-style: none;
            margin: 0 0 18px;
            padding: 0;
            gap: 8px;
            font-size: 13px;
            color: #CBD5E1;
        }

        .dd-breadcrumb a {
            color: #93C5FD;
            text-decoration: none;
        }

        .dd-breadcrumb a:hover {
            color: #FFFFFF;
        }

        .dd-breadcrumb li + li::before {
            content: '/';
            margin-right: 8px;
            color: #64748B;
        }

        .dd-hero-badges {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            gap: 10px;
            margin-bottom: 14px;
        }

        .dd-badge-cat {
            background: rgba(255, 255, 255, 0.14);
            border: 1px solid rgba(255, 255, 255, 0.24);
            color: #FFFFFF;
            font-size: 11.5px;
            font-weight: 700;
            padding: 5px 12px;
            border-radius: 999px;
            letter-spacing: 0.4px;
            text-transform: uppercase;
        }

        .dd-badge-ready {
            background: rgba(16, 185, 129, 0.2);
            border: 1px solid rgba(52, 211, 153, 0.45);
            color: #A7F3D0;
            font-size: 11.5px;
            font-weight: 700;
            padding: 5px 12px;
            border-radius: 999px;
            display: inline-flex;
            align-items: center;
            gap: 7px;
        }

        .dd-live-dot {
            width: 7px;
            height: 7px;
            border-radius: 50%;
            background: #34D399;
            animation: ddPulse 1.8s infinite;
        }

        @keyframes ddPulse {
            0%, 100% { box-shadow: 0 0 0 0 rgba(52, 211, 153, 0.7); }
            70% { box-shadow: 0 0 0 8px rgba(52, 211, 153, 0); }
        }

        .dd-hero h1 {
            margin: 0 0 10px;
            font-size: clamp(28px, 4vw, 42px);
            font-weight: 800;
            line-height: 1.15;
            color: #FFFFFF;
        }

        .dd-hero-sub {
            margin: 0 0 24px;
            font-size: clamp(15px, 1.5vw, 17px);
            color: #CBD5E1;
            max-width: 740px;
            line-height: 1.6;
        }

        .dd-hero-actions {
            display: flex;
            flex-wrap: wrap;
            gap: 12px;
            align-items: center;
        }

        .dd-btn-primary {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 9px;
            padding: 13px 22px;
            border-radius: 12px;
            background: linear-gradient(135deg, #4B6BF5 0%, #3554E0 100%);
            color: #FFFFFF !important;
            font-size: 14px;
            font-weight: 800;
            text-decoration: none !important;
            box-shadow: 0 12px 26px -8px rgba(75, 107, 245, 0.6);
            transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        .dd-btn-primary:hover {
            transform: translateY(-2px);
            box-shadow: 0 16px 30px -8px rgba(75, 107, 245, 0.7);
        }

        .dd-btn-secondary {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 9px;
            padding: 13px 20px;
            border-radius: 12px;
            background: rgba(255, 255, 255, 0.12);
            border: 1px solid rgba(255, 255, 255, 0.28);
            color: #FFFFFF !important;
            font-size: 14px;
            font-weight: 700;
            text-decoration: none !important;
            transition: background 0.2s ease, transform 0.2s ease;
        }

        .dd-btn-secondary:hover {
            background: rgba(255, 255, 255, 0.22);
            transform: translateY(-2px);
        }

        .dd-demo-only-note {
            display: inline-flex;
            align-items: center;
            gap: 7px;
            font-size: 12.5px;
            font-weight: 600;
            color: #CBD5E1;
            padding: 6px 12px;
            border-radius: 999px;
            background: rgba(255, 255, 255, 0.08);
            border: 1px solid rgba(255, 255, 255, 0.16);
        }

        /* Main 2-column grid */
        .dd-body {
            padding-top: 40px;
        }

        .dd-layout {
            display: grid;
            grid-template-columns: minmax(0, 1.85fr) minmax(0, 1fr);
            gap: 28px;
            align-items: start;
        }

        .dd-card {
            background: #FFFFFF;
            border: 1px solid #E2E8F0;
            border-radius: 18px;
            padding: 26px 28px;
            box-shadow: 0 4px 20px rgba(15, 23, 42, 0.04);
            margin-bottom: 24px;
        }

        .dd-card h2 {
            margin: 0 0 16px;
            font-size: 20px;
            font-weight: 800;
            color: #0F172A;
            display: flex;
            align-items: center;
            gap: 10px;
        }

        .dd-card h2 i {
            color: #4B6BF5;
            font-size: 17px;
        }

        .dd-card p {
            margin: 0 0 14px;
            font-size: 15px;
            line-height: 1.72;
            color: #475569;
        }

        .dd-card p:last-child {
            margin-bottom: 0;
        }

        /* Preview Banner Card */
        .dd-preview-card {
            position: relative;
            border-radius: 18px;
            overflow: hidden;
            aspect-ratio: 16 / 9;
            background: #0F172A;
            border: 1px solid #E2E8F0;
            box-shadow: 0 14px 36px -14px rgba(15, 23, 42, 0.25);
            margin-bottom: 24px;
            display: block;
            text-decoration: none;
        }

        .dd-preview-card img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            display: block;
            transition: transform 0.45s ease;
        }

        .dd-preview-card:hover img {
            transform: scale(1.03);
        }

        .dd-preview-overlay {
            position: absolute;
            inset: 0;
            background: linear-gradient(180deg, rgba(15, 23, 42, 0.2) 0%, rgba(15, 23, 42, 0.65) 100%);
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 12px;
            padding: 20px;
            text-align: center;
        }

        .dd-preview-launch {
            display: inline-flex;
            align-items: center;
            gap: 10px;
            padding: 14px 26px;
            border-radius: 999px;
            background: rgba(75, 107, 245, 0.96);
            color: #FFFFFF;
            font-size: 15px;
            font-weight: 800;
            box-shadow: 0 12px 30px rgba(75, 107, 245, 0.55);
            transition: transform 0.2s ease, background 0.2s ease;
        }

        .dd-preview-card:hover .dd-preview-launch {
            transform: scale(1.05);
            background: #3554E0;
        }

        .dd-preview-caption {
            color: #E2E8F0;
            font-size: 12.5px;
            font-weight: 600;
            background: rgba(15, 23, 42, 0.65);
            backdrop-filter: blur(8px);
            padding: 5px 12px;
            border-radius: 999px;
            border: 1px solid rgba(255, 255, 255, 0.16);
        }

        /* Features grid */
        .dd-features {
            list-style: none;
            margin: 0;
            padding: 0;
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 14px;
        }

        .dd-features li {
            display: flex;
            align-items: flex-start;
            gap: 10px;
            background: #F8FAFC;
            border: 1px solid #E2E8F0;
            border-radius: 12px;
            padding: 12px 14px;
            font-size: 13.5px;
            line-height: 1.55;
            color: #334155;
        }

        .dd-features li i {
            color: #10B981;
            margin-top: 3px;
            flex-shrink: 0;
        }

        /* Tips */
        .dd-tips {
            list-style: none;
            margin: 0;
            padding: 0;
            display: flex;
            flex-direction: column;
            gap: 12px;
        }

        .dd-tips li {
            display: flex;
            align-items: flex-start;
            gap: 12px;
            font-size: 14px;
            color: #475569;
            line-height: 1.6;
        }

        .dd-tip-num {
            width: 26px;
            height: 26px;
            border-radius: 50%;
            background: #EEF2FF;
            color: #4B6BF5;
            font-size: 12px;
            font-weight: 800;
            display: flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
            margin-top: 1px;
        }

        /* Sidebar */
        .dd-sidebar {
            position: sticky;
            top: 96px;
        }

        .dd-meta-list {
            list-style: none;
            margin: 0;
            padding: 0;
            display: flex;
            flex-direction: column;
            gap: 14px;
        }

        .dd-meta-list li {
            border-bottom: 1px solid #F1F5F9;
            padding-bottom: 12px;
        }

        .dd-meta-list li:last-child {
            border-bottom: none;
            padding-bottom: 0;
        }

        .dd-meta-label {
            display: block;
            font-size: 11px;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.6px;
            color: #94A3B8;
            margin-bottom: 4px;
        }

        .dd-meta-val {
            font-size: 14px;
            font-weight: 700;
            color: #0F172A;
            word-break: break-word;
        }

        .dd-meta-val a {
            color: #4B6BF5;
            text-decoration: none;
        }

        .dd-meta-val a:hover {
            text-decoration: underline;
        }

        .dd-chip-group {
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
        }

        .dd-chip {
            font-size: 12px;
            font-weight: 700;
            color: #334155;
            background: #F1F5F9;
            border: 1px solid #E2E8F0;
            padding: 6px 11px;
            border-radius: 999px;
        }

        .dd-chip.is-tech {
            background: #EEF2FF;
            color: #3730A3;
            border-color: #C7D2FE;
        }

        .dd-wa-btn {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
            width: 100%;
            margin-top: 18px;
            padding: 12px 16px;
            border-radius: 12px;
            background: #DCFCE7;
            color: #15803D !important;
            font-size: 13.5px;
            font-weight: 800;
            text-decoration: none !important;
            transition: background 0.2s ease;
        }

        .dd-wa-btn:hover {
            background: #BBF7D0;
        }

        /* Sub-app quick pills */
        .dd-subapps {
            display: flex;
            flex-wrap: wrap;
            gap: 10px;
            margin-top: 12px;
        }

        .dd-subapp-link {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            padding: 8px 14px;
            border-radius: 10px;
            background: #F8FAFC;
            border: 1px solid #CBD5E1;
            color: #0F172A !important;
            font-size: 12.5px;
            font-weight: 700;
            text-decoration: none !important;
            transition: all 0.2s ease;
        }

        .dd-subapp-link:hover {
            border-color: #4B6BF5;
            color: #4B6BF5 !important;
            background: #EEF2FF;
        }

        /* Other demos */
        .dd-others {
            margin-top: 44px;
        }

        .dd-others-head {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
            margin-bottom: 20px;
        }

        .dd-others-head h2 {
            margin: 0;
            font-size: 22px;
            font-weight: 800;
            color: #0F172A;
        }

        .dd-others-head a {
            font-size: 13.5px;
            font-weight: 700;
            color: #4B6BF5;
            text-decoration: none;
        }

        .dd-others-grid {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 20px;
        }

        .dd-other-card {
            background: #FFFFFF;
            border: 1px solid #E2E8F0;
            border-radius: 16px;
            overflow: hidden;
            text-decoration: none !important;
            color: inherit;
            transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
            display: flex;
            flex-direction: column;
        }

        .dd-other-card:hover {
            transform: translateY(-4px);
            border-color: #C7D2FE;
            box-shadow: 0 14px 28px -12px rgba(75, 107, 245, 0.16);
        }

        .dd-other-thumb {
            aspect-ratio: 16 / 10;
            overflow: hidden;
            background: #0F172A;
        }

        .dd-other-thumb img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            display: block;
        }

        .dd-other-body {
            padding: 14px 16px;
        }

        .dd-other-cat {
            display: inline-block;
            font-size: 10.5px;
            font-weight: 700;
            color: #4B6BF5;
            text-transform: uppercase;
            letter-spacing: 0.4px;
            margin-bottom: 4px;
        }

        .dd-other-body h3 {
            margin: 0 0 4px;
            font-size: 15.5px;
            font-weight: 800;
            color: #0F172A;
        }

        .dd-other-body p {
            margin: 0;
            font-size: 12.5px;
            color: #64748B;
            line-height: 1.45;
        }

        /* ============================================================
           FLOATING ACTION WIDGET (Positioned bottom-center to avoid
           existing bottom-right Chatbot & WhatsApp buttons)
           ============================================================ */
        .dd-float-dock {
            position: fixed;
            bottom: 24px;
            left: 50%;
            transform: translateX(-50%);
            z-index: 9990;
            max-width: calc(100vw - 240px);
            display: flex;
            align-items: center;
            gap: 10px;
            padding: 9px 12px 9px 16px;
            border-radius: 999px;
            background: rgba(15, 23, 42, 0.93);
            backdrop-filter: blur(14px);
            -webkit-backdrop-filter: blur(14px);
            border: 1px solid rgba(255, 255, 255, 0.16);
            box-shadow: 0 18px 40px -10px rgba(15, 23, 42, 0.55);
            font-family: 'Plus Jakarta Sans', sans-serif;
        }

        .dd-float-label {
            display: flex;
            align-items: center;
            gap: 8px;
            color: #E2E8F0;
            font-size: 12.5px;
            font-weight: 700;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
            max-width: 190px;
            padding-right: 4px;
        }

        .dd-float-sep {
            width: 1px;
            height: 22px;
            background: rgba(255, 255, 255, 0.18);
            flex-shrink: 0;
        }

        .dd-float-btn {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
            height: 40px;
            padding: 0 18px;
            border-radius: 999px;
            font-size: 13px;
            font-weight: 800;
            text-decoration: none !important;
            white-space: nowrap;
            transition: transform 0.18s ease, background 0.18s ease;
        }

        .dd-float-btn:hover {
            transform: translateY(-1px);
        }

        .dd-float-btn.is-demo {
            background: linear-gradient(135deg, #4B6BF5 0%, #3554E0 100%);
            color: #FFFFFF !important;
            box-shadow: 0 8px 20px -6px rgba(75, 107, 245, 0.7);
        }

        .dd-float-btn.is-web {
            background: rgba(255, 255, 255, 0.12);
            border: 1px solid rgba(255, 255, 255, 0.25);
            color: #FFFFFF !important;
        }

        .dd-float-btn.is-web:hover {
            background: rgba(255, 255, 255, 0.22);
        }

        .dd-float-chip {
            font-size: 11px;
            font-weight: 700;
            color: #94A3B8;
            padding: 0 8px 0 4px;
            white-space: nowrap;
        }

        @media (max-width: 992px) {
            .dd-layout {
                grid-template-columns: 1fr;
            }
            .dd-sidebar {
                position: static;
            }
            .dd-others-grid {
                grid-template-columns: repeat(2, minmax(0, 1fr));
            }
            .dd-float-label,
            .dd-float-sep {
                display: none;
            }
        }

        @media (max-width: 768px) {
            .dd-features {
                grid-template-columns: 1fr;
            }
            .dd-others-grid {
                grid-template-columns: 1fr;
            }
            .dd-card {
                padding: 20px;
            }
            .dd-float-dock {
                left: 16px;
                right: 102px;
                bottom: 24px;
                transform: none;
                max-width: none;
                padding: 7px;
                gap: 6px;
                justify-content: center;
            }
            .dd-float-btn {
                flex: 1;
                height: 38px;
                padding: 0 12px;
                font-size: 12px;
            }
            .dd-float-chip {
                display: none;
            }
        }

        @media (max-width: 480px) {
            .dd-float-dock {
                left: 12px;
                right: 80px;
                bottom: 20px;
            }
            .dd-float-btn .dd-hide-xs {
                display: none;
            }
        }
    </style>
    @endpush

    <div class="dd-page">
        <!-- Hero -->
        <section class="dd-hero">
            <div class="dd-container dd-hero-inner">
                <ol class="dd-breadcrumb">
                    <li><a href="{{ url('/') }}">Home</a></li>
                    <li><a href="{{ route('produk.saas.index') }}">Produk</a></li>
                    <li><a href="{{ route('produk.demo.index') }}">Demo Proyek</a></li>
                    <li>{{ $demo['title'] }}</li>
                </ol>

                <div class="dd-hero-badges">
                    <span class="dd-badge-cat">{{ $demo['category'] }}</span>
                    <span class="dd-badge-ready">
                        <span class="dd-live-dot"></span>
                        Interactive Demo Ready
                    </span>
                </div>

                <h1>{{ $demo['title'] }}</h1>
                <p class="dd-hero-sub">{{ $demo['subtitle'] }}</p>

                <div class="dd-hero-actions">
                    <a href="{{ route('produk.demo.live', $demo['slug']) }}" class="dd-btn-primary">
                        <i class="fa-solid fa-play"></i>
                        <span>Coba Interactive Demo</span>
                    </a>
                    @if(!empty($demo['live_url']))
                        <a href="{{ $demo['live_url'] }}" target="_blank" rel="noopener noreferrer" class="dd-btn-secondary">
                            <i class="fa-solid fa-arrow-up-right-from-square"></i>
                            <span>Kunjungi Website</span>
                        </a>
                    @else
                        <span class="dd-demo-only-note">
                            <i class="fa-solid fa-lock"></i>
                            Sistem Internal • Demo Interaktif
                        </span>
                    @endif
                </div>
            </div>
        </section>

        <!-- Body -->
        <section class="dd-body">
            <div class="dd-container">
                <div class="dd-layout">
                    <!-- Main column -->
                    <div>
                        <a href="{{ route('produk.demo.live', $demo['slug']) }}" class="dd-preview-card" aria-label="Mulai interactive demo {{ $demo['title'] }}">
                            <img src="{{ asset($demo['thumbnail']) }}" alt="{{ $demo['title'] }}">
                            <div class="dd-preview-overlay">
                                <span class="dd-preview-launch">
                                    <i class="fa-solid fa-play"></i>
                                    Mulai Interactive Demo
                                </span>
                                <span class="dd-preview-caption">Tanpa login • Data simulasi aman di browser Anda</span>
                            </div>
                        </a>

                        @if(!empty($demo['sub_apps']))
                        <div class="dd-card" style="padding: 18px 22px;">
                            <div style="font-size: 13px; font-weight: 800; color: #0F172A;">
                                <i class="fa-solid fa-layer-group" style="color:#4B6BF5; margin-right:6px;"></i>
                                Pilih Sub-Aplikasi yang Ingin Langsung Dicoba:
                            </div>
                            <div class="dd-subapps">
                                @foreach($demo['sub_apps'] as $subApp)
                                    <a href="{{ route('produk.demo.live', ['slug' => $demo['slug'], 'app' => $subApp['key']]) }}" class="dd-subapp-link">
                                        <i class="fa-solid fa-arrow-up-right-from-square"></i>
                                        <span>Buka {{ $subApp['label'] }}</span>
                                    </a>
                                @endforeach
                            </div>
                        </div>
                        @endif

                        <div class="dd-card">
                            <h2><i class="fa-solid fa-circle-info"></i> Tentang Proyek</h2>
                            @foreach($demo['overview'] ?? [] as $paragraph)
                                <p>{{ $paragraph }}</p>
                            @endforeach
                        </div>

                        <div class="dd-card">
                            <h2><i class="fa-solid fa-list-check"></i> Fitur Utama yang Bisa Dicoba</h2>
                            <ul class="dd-features">
                                @foreach($demo['features'] ?? [] as $feature)
                                    <li>
                                        <i class="fa-solid fa-circle-check"></i>
                                        <span>{{ $feature }}</span>
                                    </li>
                                @endforeach
                            </ul>
                        </div>

                        @if(!empty($demo['demo_tips']))
                        <div class="dd-card">
                            <h2><i class="fa-solid fa-lightbulb"></i> Panduan Singkat Coba Demo</h2>
                            <ul class="dd-tips">
                                @foreach($demo['demo_tips'] as $index => $tip)
                                    <li>
                                        <span class="dd-tip-num">{{ $index + 1 }}</span>
                                        <span>{{ $tip }}</span>
                                    </li>
                                @endforeach
                            </ul>
                        </div>
                        @endif
                    </div>

                    <!-- Sticky sidebar -->
                    <aside class="dd-sidebar">
                        <div class="dd-card">
                            <h2><i class="fa-solid fa-briefcase"></i> Informasi Proyek</h2>
                            <ul class="dd-meta-list">
                                <li>
                                    <span class="dd-meta-label">Klien</span>
                                    <span class="dd-meta-val">{{ $demo['client'] }}</span>
                                </li>
                                <li>
                                    <span class="dd-meta-label">Kategori</span>
                                    <span class="dd-meta-val">{{ $demo['category'] }}</span>
                                </li>
                                <li>
                                    <span class="dd-meta-label">Akses Demo</span>
                                    <span class="dd-meta-val">Tanpa Login • Data Simulasi Browser</span>
                                </li>
                                <li>
                                    <span class="dd-meta-label">Status Website</span>
                                    @if(!empty($demo['live_url']))
                                        <span class="dd-meta-val">
                                            <a href="{{ $demo['live_url'] }}" target="_blank" rel="noopener noreferrer">
                                                {{ preg_replace('#^https?://#', '', rtrim($demo['live_url'], '/')) }}
                                                <i class="fa-solid fa-arrow-up-right-from-square" style="font-size:11px; margin-left:4px;"></i>
                                            </a>
                                        </span>
                                    @else
                                        <span class="dd-meta-val" style="color:#64748B;">Sistem Internal / Private — Demo Interaktif</span>
                                    @endif
                                </li>
                            </ul>

                            <a href="https://wa.me/{{ $waNumber }}?text={{ urlencode('Halo Elcoding, saya tertarik membuat sistem seperti ' . $demo['title'] . '. Bisa konsultasi?') }}"
                               target="_blank"
                               rel="noopener noreferrer"
                               class="dd-wa-btn">
                                <i class="fa-brands fa-whatsapp"></i>
                                <span>Buat Proyek Seperti Ini</span>
                            </a>
                        </div>

                        @if(!empty($demo['roles']))
                        <div class="dd-card">
                            <h2><i class="fa-solid fa-users-gear"></i> Peran &amp; Modul</h2>
                            <div class="dd-chip-group">
                                @foreach($demo['roles'] as $role)
                                    <span class="dd-chip">{{ $role }}</span>
                                @endforeach
                            </div>
                        </div>
                        @endif

                        @if(!empty($demo['tech_stack']))
                        <div class="dd-card">
                            <h2><i class="fa-solid fa-layer-group"></i> Teknologi</h2>
                            <div class="dd-chip-group">
                                @foreach($demo['tech_stack'] as $tech)
                                    <span class="dd-chip is-tech">{{ $tech }}</span>
                                @endforeach
                            </div>
                        </div>
                        @endif
                    </aside>
                </div>

                @if(!empty($otherDemos))
                <div class="dd-others">
                    <div class="dd-others-head">
                        <h2>Demo Proyek Lainnya</h2>
                        <a href="{{ route('produk.demo.index') }}">Lihat Semua <i class="fa-solid fa-arrow-right"></i></a>
                    </div>
                    <div class="dd-others-grid">
                        @foreach($otherDemos as $other)
                            <a href="{{ route('produk.demo.show', $other['slug']) }}" class="dd-other-card">
                                <div class="dd-other-thumb">
                                    <img src="{{ asset($other['thumbnail']) }}" alt="{{ $other['title'] }}" loading="lazy">
                                </div>
                                <div class="dd-other-body">
                                    <span class="dd-other-cat">{{ $other['category'] }}</span>
                                    <h3>{{ $other['title'] }}</h3>
                                    <p>{{ $other['subtitle'] }}</p>
                                </div>
                            </a>
                        @endforeach
                    </div>
                </div>
                @endif
            </div>
        </section>
    </div>

    <!-- Floating Action Widget (bottom-center, clears bottom-right Chatbot & WhatsApp) -->
    <div class="dd-float-dock" role="region" aria-label="Aksi cepat proyek {{ $demo['title'] }}">
        <div class="dd-float-label">
            <span class="dd-live-dot"></span>
            <span>{{ $demo['title'] }}</span>
        </div>
        <span class="dd-float-sep" aria-hidden="true"></span>

        <a href="{{ route('produk.demo.live', $demo['slug']) }}" class="dd-float-btn is-demo">
            <i class="fa-solid fa-play"></i>
            <span><span class="dd-hide-xs">Coba </span>Interactive Demo</span>
        </a>

        @if(!empty($demo['live_url']))
            <a href="{{ $demo['live_url'] }}" target="_blank" rel="noopener noreferrer" class="dd-float-btn is-web">
                <i class="fa-solid fa-arrow-up-right-from-square"></i>
                <span><span class="dd-hide-xs">Kunjungi </span>Website</span>
            </a>
        @else
            <span class="dd-float-chip">Demo Interaktif</span>
        @endif
    </div>
</x-layout>
