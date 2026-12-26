<x-layout>
    <x-slot name="title">Demo Proyek Interaktif — Elcoding</x-slot>

    @push('preload')
    <link rel="preload" as="image" href="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1920&q=80">
    @endpush

    @push('styles')
    <link rel='stylesheet' id='elementor-post-11887-css' href='{{ asset("css/post-11887.css?v=3") }}' media='all' />
    <style>
        .demo-container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 0 20px;
        }

        .demo-section {
            background: #F8FAFC;
            padding: 60px 0 96px;
            min-height: 70vh;
            font-family: 'Plus Jakarta Sans', sans-serif;
        }

        .demo-intro {
            text-align: center;
            max-width: 780px;
            margin: 0 auto 38px;
        }

        .demo-intro-tag {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            background: #EEF2FF;
            color: #4B6BF5;
            padding: 6px 16px;
            border-radius: 999px;
            font-size: 12px;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.7px;
            margin-bottom: 14px;
            border: 1px solid #E0E7FF;
        }

        .demo-intro h2 {
            font-size: clamp(26px, 3vw, 34px);
            font-weight: 800;
            color: #0F172A;
            line-height: 1.25;
            margin: 0 0 12px;
        }

        .demo-intro h2 span {
            color: #4B6BF5;
        }

        .demo-intro p {
            font-size: 15px;
            color: #64748B;
            line-height: 1.65;
            margin: 0;
        }

        /* Filter pills */
        .demo-filters {
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            gap: 10px;
            margin: 0 auto 42px;
            padding: 0;
            list-style: none;
        }

        .demo-filter-btn {
            appearance: none;
            border: 1px solid #E2E8F0;
            background: #FFFFFF;
            color: #475569;
            font-family: inherit;
            font-size: 13px;
            font-weight: 700;
            padding: 9px 18px;
            border-radius: 999px;
            cursor: pointer;
            transition: all 0.2s ease;
        }

        .demo-filter-btn:hover {
            border-color: #4B6BF5;
            color: #4B6BF5;
        }

        .demo-filter-btn.is-active {
            background: #4B6BF5;
            border-color: #4B6BF5;
            color: #FFFFFF;
            box-shadow: 0 8px 18px -6px rgba(75, 107, 245, 0.45);
        }

        /* Grid */
        .demo-grid {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 28px;
        }

        .demo-card {
            background: #FFFFFF;
            border: 1px solid #E2E8F0;
            border-radius: 18px;
            overflow: hidden;
            display: flex;
            flex-direction: column;
            box-shadow: 0 4px 20px rgba(15, 23, 42, 0.04);
            transition: transform 0.28s ease, box-shadow 0.28s ease, border-color 0.28s ease, opacity 0.25s ease;
            position: relative;
        }

        .demo-card:hover {
            transform: translateY(-6px);
            box-shadow: 0 18px 36px -12px rgba(75, 107, 245, 0.16);
            border-color: #C7D2FE;
        }

        .demo-card.is-hidden {
            display: none;
        }

        /* Thumbnail */
        .demo-thumb-link {
            display: block;
            position: relative;
            aspect-ratio: 16 / 10;
            background: #0F172A;
            overflow: hidden;
            text-decoration: none;
        }

        .demo-thumb-link img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            display: block;
            transition: transform 0.4s ease;
        }

        .demo-card:hover .demo-thumb-link img {
            transform: scale(1.05);
        }

        .demo-thumb-overlay {
            position: absolute;
            inset: 0;
            background: linear-gradient(180deg, rgba(15, 23, 42, 0.18) 0%, rgba(15, 23, 42, 0.72) 100%);
        }

        .demo-badge-cat {
            position: absolute;
            top: 14px;
            left: 14px;
            z-index: 2;
            background: rgba(255, 255, 255, 0.94);
            color: #0F172A;
            font-size: 11px;
            font-weight: 700;
            padding: 5px 11px;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(15, 23, 42, 0.14);
        }

        .demo-badge-live {
            position: absolute;
            top: 14px;
            right: 14px;
            z-index: 2;
            background: rgba(16, 185, 129, 0.94);
            color: #FFFFFF;
            font-size: 10.5px;
            font-weight: 800;
            letter-spacing: 0.4px;
            text-transform: uppercase;
            padding: 4px 10px;
            border-radius: 999px;
            display: inline-flex;
            align-items: center;
            gap: 6px;
        }

        .demo-live-dot {
            width: 6px;
            height: 6px;
            border-radius: 50%;
            background: #FFFFFF;
            animation: demoPulse 1.6s infinite;
        }

        @keyframes demoPulse {
            0%, 100% { opacity: 1; transform: scale(1); }
            50% { opacity: 0.55; transform: scale(1.35); }
        }

        .demo-thumb-icon {
            position: absolute;
            left: 14px;
            bottom: 14px;
            z-index: 2;
            width: 42px;
            height: 42px;
            border-radius: 12px;
            background: #FFFFFF;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 17px;
            box-shadow: 0 8px 18px rgba(15, 23, 42, 0.25);
        }

        .demo-thumb-mode {
            position: absolute;
            right: 14px;
            bottom: 14px;
            z-index: 2;
            background: rgba(15, 23, 42, 0.72);
            backdrop-filter: blur(8px);
            -webkit-backdrop-filter: blur(8px);
            color: #F8FAFC;
            border: 1px solid rgba(255, 255, 255, 0.18);
            font-size: 10.5px;
            font-weight: 700;
            padding: 4px 10px;
            border-radius: 999px;
        }

        /* Body */
        .demo-card-body {
            padding: 20px 22px 16px;
            flex: 1;
            display: flex;
            flex-direction: column;
        }

        .demo-card-title {
            margin: 0 0 4px;
            font-size: 18px;
            font-weight: 800;
            line-height: 1.3;
        }

        .demo-card-title a {
            color: #0F172A;
            text-decoration: none;
            transition: color 0.2s ease;
        }

        .demo-card-title a:hover,
        .demo-card:hover .demo-card-title a {
            color: #4B6BF5;
        }

        .demo-card-subtitle {
            font-size: 12.5px;
            font-weight: 700;
            color: #4B6BF5;
            margin: 0 0 10px;
            line-height: 1.4;
        }

        .demo-card-desc {
            font-size: 13.5px;
            color: #64748B;
            line-height: 1.6;
            margin: 0 0 14px;
            display: -webkit-box;
            -webkit-line-clamp: 3;
            -webkit-box-orient: vertical;
            overflow: hidden;
        }

        .demo-card-tags {
            display: flex;
            flex-wrap: wrap;
            gap: 6px;
            margin-top: auto;
        }

        .demo-tag {
            font-size: 11px;
            font-weight: 700;
            color: #334155;
            background: #F1F5F9;
            border: 1px solid #E2E8F0;
            padding: 3px 9px;
            border-radius: 999px;
        }

        /* Footer */
        .demo-card-footer {
            padding: 14px 22px;
            background: #FAFCFF;
            border-top: 1px solid #E2E8F0;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 10px;
        }

        .demo-btn-detail {
            display: inline-flex;
            align-items: center;
            gap: 7px;
            font-size: 13px;
            font-weight: 800;
            color: #4B6BF5 !important;
            text-decoration: none !important;
            transition: gap 0.2s ease, color 0.2s ease;
        }

        .demo-btn-detail:hover {
            color: #3554E0 !important;
            gap: 10px;
        }

        .demo-btn-try {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            font-size: 12px;
            font-weight: 800;
            padding: 7px 13px;
            border-radius: 999px;
            background: #0F172A;
            color: #FFFFFF !important;
            text-decoration: none !important;
            transition: background 0.2s ease, transform 0.2s ease;
            white-space: nowrap;
        }

        .demo-btn-try:hover {
            background: #4B6BF5;
            transform: translateY(-1px);
        }

        /* Bottom CTA */
        .demo-cta-box {
            margin-top: 56px;
            background: #FFFFFF;
            border: 1px solid #E2E8F0;
            border-radius: 20px;
            padding: 28px 32px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 24px;
            box-shadow: 0 8px 28px -12px rgba(15, 23, 42, 0.08);
        }

        .demo-cta-left {
            display: flex;
            align-items: center;
            gap: 18px;
        }

        .demo-cta-icon {
            width: 54px;
            height: 54px;
            border-radius: 14px;
            background: #EEF2FF;
            color: #4B6BF5;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 24px;
            flex-shrink: 0;
        }

        .demo-cta-text h3 {
            margin: 0 0 4px;
            font-size: 18px;
            font-weight: 800;
            color: #0F172A;
        }

        .demo-cta-text p {
            margin: 0;
            font-size: 14px;
            color: #64748B;
            line-height: 1.55;
        }

        .demo-cta-btn {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
            padding: 13px 22px;
            border-radius: 12px;
            background: #16A34A;
            color: #FFFFFF !important;
            font-size: 14px;
            font-weight: 800;
            text-decoration: none !important;
            white-space: nowrap;
            box-shadow: 0 8px 20px -6px rgba(22, 163, 74, 0.45);
            transition: transform 0.2s ease, background 0.2s ease;
        }

        .demo-cta-btn:hover {
            background: #15803D;
            transform: translateY(-2px);
        }

        @media (max-width: 1024px) {
            .demo-grid {
                grid-template-columns: repeat(2, minmax(0, 1fr));
            }
        }

        @media (max-width: 768px) {
            .demo-grid {
                grid-template-columns: 1fr;
                gap: 20px;
            }
            .demo-cta-box {
                flex-direction: column;
                align-items: flex-start;
                padding: 24px 20px;
            }
            .demo-cta-btn {
                width: 100%;
            }
        }
    </style>
    @endpush

    <!-- Hero Section -->
    <section class="ve-page-hero" style="background-image:url('https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1920&q=80');">
        <div class="ve-page-hero-overlay"></div>
        <div class="demo-container ve-page-hero-content">
            <span class="ve-section-tag">Karya &amp; Simulasi Interaktif</span>
            <h1>Demo &amp; Karya <span>Proyek</span></h1>
            <nav aria-label="breadcrumb">
                <ol class="ve-breadcrumb">
                    <li><a href="{{ url('/') }}">Home</a></li>
                    <li><a href="{{ route('produk.saas.index') }}">Produk</a></li>
                    <li class="active">Demo Proyek</li>
                </ol>
            </nav>
        </div>
    </section>

    <!-- Main Catalog Section -->
    <section class="demo-section">
        <div class="demo-container">
            <div class="demo-intro">
                <div class="demo-intro-tag">
                    <i class="fa-solid fa-wand-magic-sparkles"></i> Tanpa Login • Langsung Dicoba di Browser
                </div>
                <h2>Rasakan Langsung Sistem yang Telah <span>Kami Bangun</span></h2>
                <p>Klik salah satu proyek di bawah untuk membaca penjelasan lengkap, melihat fitur yang tersedia, dan mencoba demo interaktifnya secara langsung—beserta tautan website resmi untuk proyek publik.</p>
            </div>

            @if(!empty($categories))
            <ul class="demo-filters" role="tablist" aria-label="Filter kategori proyek">
                <li>
                    <button type="button" class="demo-filter-btn is-active" data-filter="all">Semua ({{ count($demos) }})</button>
                </li>
                @foreach($categories as $category)
                    <li>
                        <button type="button" class="demo-filter-btn" data-filter="{{ \Illuminate\Support\Str::slug($category) }}">{{ $category }}</button>
                    </li>
                @endforeach
            </ul>
            @endif

            <div class="demo-grid" id="demoGrid">
                @foreach($demos as $demo)
                    <article class="demo-card" data-category="{{ \Illuminate\Support\Str::slug($demo['category']) }}">
                        <a href="{{ route('produk.demo.show', $demo['slug']) }}" class="demo-thumb-link" aria-label="Lihat detail {{ $demo['title'] }}">
                            <img src="{{ asset($demo['thumbnail']) }}" alt="{{ $demo['title'] }}" loading="lazy">
                            <div class="demo-thumb-overlay"></div>
                            <span class="demo-badge-cat">{{ $demo['category'] }}</span>
                            <span class="demo-badge-live">
                                <span class="demo-live-dot"></span>
                                Interactive Demo
                            </span>
                            <span class="demo-thumb-icon" style="color: {{ $demo['accent_color'] }};">
                                <i class="{{ $demo['icon'] }}"></i>
                            </span>
                            <span class="demo-thumb-mode">
                                @if(!empty($demo['live_url']))
                                    <i class="fa-solid fa-globe" style="margin-right:4px;"></i> Live Web + Demo
                                @else
                                    <i class="fa-solid fa-play" style="margin-right:4px;"></i> Demo Only
                                @endif
                            </span>
                        </a>

                        <div class="demo-card-body">
                            <h3 class="demo-card-title">
                                <a href="{{ route('produk.demo.show', $demo['slug']) }}">{{ $demo['title'] }}</a>
                            </h3>
                            <p class="demo-card-subtitle">{{ $demo['subtitle'] }}</p>
                            <p class="demo-card-desc">{{ $demo['short_description'] }}</p>

                            <div class="demo-card-tags">
                                <span class="demo-tag">{{ $demo['badge'] }}</span>
                                @foreach(array_slice($demo['roles'] ?? [], 0, 2) as $role)
                                    <span class="demo-tag">{{ $role }}</span>
                                @endforeach
                            </div>
                        </div>

                        <div class="demo-card-footer">
                            <a href="{{ route('produk.demo.show', $demo['slug']) }}" class="demo-btn-detail">
                                <span>Lihat Detail</span>
                                <i class="fa-solid fa-arrow-right"></i>
                            </a>
                            <a href="{{ route('produk.demo.live', $demo['slug']) }}" class="demo-btn-try">
                                <i class="fa-solid fa-play"></i>
                                <span>Coba Demo</span>
                            </a>
                        </div>
                    </article>
                @endforeach
            </div>

            <div class="demo-cta-box">
                <div class="demo-cta-left">
                    <div class="demo-cta-icon">
                        <i class="fa-solid fa-rocket"></i>
                    </div>
                    <div class="demo-cta-text">
                        <h3>Ingin Dibangunkan Sistem Seperti Ini untuk Bisnis Anda?</h3>
                        <p>Diskusikan kebutuhan website, ERP, klinik, katalog, atau platform edukasi Anda bersama tim Elcoding—kami bantu dari konsep hingga live.</p>
                    </div>
                </div>
                <a href="https://wa.me/{{ $waNumber }}?text={{ urlencode('Halo Elcoding, saya sudah melihat halaman Demo Proyek dan tertarik berkonsultasi mengenai pembuatan sistem serupa.') }}"
                   target="_blank"
                   rel="noopener noreferrer"
                   class="demo-cta-btn">
                    <i class="fa-brands fa-whatsapp"></i>
                    <span>Konsultasi via WA</span>
                </a>
            </div>
        </div>
    </section>

    <script>
        document.addEventListener('DOMContentLoaded', function () {
            const buttons = document.querySelectorAll('.demo-filter-btn');
            const cards = document.querySelectorAll('.demo-card');

            buttons.forEach(function (btn) {
                btn.addEventListener('click', function () {
                    buttons.forEach(function (b) { b.classList.remove('is-active'); });
                    btn.classList.add('is-active');

                    const filter = btn.getAttribute('data-filter');
                    cards.forEach(function (card) {
                        const match = filter === 'all' || card.getAttribute('data-category') === filter;
                        card.classList.toggle('is-hidden', !match);
                    });
                });
            });
        });
    </script>
</x-layout>
