<x-layout>
    <x-slot name="title">Katalog Produk SaaS & Aplikasi Industri — Elcoding</x-slot>

    @push('preload')
    <link rel="preload" as="image" href="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1920&q=80">
    @endpush

    @push('styles')
    <link rel='stylesheet' id='elementor-post-11887-css' href='{{ asset("css/post-11887.css?v=3") }}' media='all' />
    <style>
        .container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 0 20px;
        }

        /* SaaS Section */
        .saas-content-section {
            background-color: #F8FAFC;
            padding: 60px 0 100px;
            min-height: 70vh;
        }

        .saas-intro {
            text-align: center;
            max-width: 780px;
            margin: 0 auto 50px;
        }

        .saas-intro-tag {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            background: #EEF2FF;
            color: #4B6BF5;
            padding: 6px 16px;
            border-radius: 30px;
            font-size: 12px;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.8px;
            margin-bottom: 16px;
            border: 1px solid #E0E7FF;
        }

        .saas-intro h2 {
            font-size: 32px;
            font-weight: 800;
            color: #0F172A;
            line-height: 1.3;
            margin: 0 0 14px;
        }

        .saas-intro h2 span {
            color: #4B6BF5;
        }

        .saas-intro p {
            font-size: 15px;
            color: #64748B;
            line-height: 1.6;
            margin: 0;
        }

        /* Grid */
        .saas-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 28px;
        }

        /* Card */
        .saas-card {
            background: #FFFFFF;
            border: 1px solid #E2E8F0;
            border-radius: 16px;
            overflow: hidden;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.04);
            transition: all 0.3s ease;
            text-decoration: none !important;
            color: inherit;
            position: relative;
        }

        .saas-card:hover {
            transform: translateY(-6px);
            box-shadow: 0 16px 36px rgba(75, 107, 245, 0.12);
            border-color: #4B6BF5;
        }

        /* Card Header / Thumbnail */
        .saas-card-header {
            position: relative;
            height: 190px;
            background-size: cover;
            background-position: center;
            background-color: #1E293B;
            overflow: hidden;
            border-bottom: 1px solid #E2E8F0;
        }

        .saas-card-overlay {
            position: absolute;
            inset: 0;
            background: linear-gradient(180deg, rgba(15, 23, 42, 0.2) 0%, rgba(15, 23, 42, 0.75) 100%);
            transition: background 0.3s ease;
        }

        .saas-card:hover .saas-card-overlay {
            background: linear-gradient(180deg, rgba(75, 107, 245, 0.2) 0%, rgba(15, 23, 42, 0.85) 100%);
        }

        .saas-badge-category {
            position: absolute;
            top: 14px;
            left: 14px;
            background: rgba(255, 255, 255, 0.95);
            color: #0F172A;
            font-size: 11px;
            font-weight: 700;
            padding: 5px 12px;
            border-radius: 8px;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
            z-index: 2;
            display: flex;
            align-items: center;
            gap: 6px;
        }

        .saas-badge-live {
            position: absolute;
            top: 14px;
            right: 14px;
            background: rgba(16, 185, 129, 0.9);
            color: #FFFFFF;
            font-size: 11px;
            font-weight: 800;
            padding: 4px 10px;
            border-radius: 20px;
            z-index: 2;
            display: flex;
            align-items: center;
            gap: 6px;
            letter-spacing: 0.5px;
            text-transform: uppercase;
        }

        .saas-live-dot {
            width: 7px;
            height: 7px;
            border-radius: 50%;
            background: #FFFFFF;
            display: inline-block;
            animation: saasPulse 1.5s infinite;
        }

        @keyframes saasPulse {
            0% { transform: scale(0.9); opacity: 0.8; }
            50% { transform: scale(1.3); opacity: 1; }
            100% { transform: scale(0.9); opacity: 0.8; }
        }

        .saas-header-icon {
            position: absolute;
            bottom: 16px;
            left: 16px;
            z-index: 2;
            width: 44px;
            height: 44px;
            border-radius: 12px;
            background: rgba(255, 255, 255, 0.95);
            color: #4B6BF5;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 18px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
            transition: transform 0.3s ease;
        }

        .saas-card:hover .saas-header-icon {
            transform: scale(1.1);
            background: #4B6BF5;
            color: #FFFFFF;
        }

        /* Card Body */
        .saas-card-body {
            padding: 22px 22px 16px;
            flex-grow: 1;
        }

        .saas-title {
            font-size: 18px !important;
            font-weight: 800 !important;
            color: #0F172A !important;
            margin: 0 0 6px 0 !important;
            line-height: 1.35 !important;
            transition: color 0.25s ease;
        }

        .saas-card:hover .saas-title {
            color: #4B6BF5 !important;
        }

        .saas-tagline {
            font-size: 12.5px;
            font-weight: 700;
            color: #4B6BF5;
            margin: 0 0 10px 0;
            display: block;
            line-height: 1.4;
        }

        .saas-desc {
            font-size: 13.5px;
            color: #64748B;
            line-height: 1.6;
            margin: 0;
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            overflow: hidden;
            text-overflow: ellipsis;
        }

        /* Card Footer */
        .saas-card-footer {
            padding: 16px 22px;
            background: #FAFCFF;
            border-top: 1px solid #E2E8F0;
            display: flex;
            align-items: center;
            justify-content: space-between;
        }

        .saas-instant-badge {
            display: flex;
            align-items: center;
            gap: 6px;
            font-size: 11.5px;
            font-weight: 700;
            color: #475569;
        }

        .saas-instant-badge i {
            color: #F59E0B;
        }

        .saas-open-btn {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            padding: 8px 18px;
            border-radius: 20px;
            background: #4B6BF5;
            color: #FFFFFF !important;
            font-size: 12.5px;
            font-weight: 700;
            transition: all 0.25s ease;
            box-shadow: 0 2px 8px rgba(75, 107, 245, 0.25);
        }

        .saas-card:hover .saas-open-btn {
            background: #3855d8;
            transform: translateX(3px);
            box-shadow: 0 4px 14px rgba(75, 107, 245, 0.4);
        }

        /* Bottom CTA Box */
        .saas-cta-box {
            margin-top: 60px;
            background: #FFFFFF;
            border: 1px solid #E2E8F0;
            border-radius: 20px;
            padding: 35px 40px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 25px;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.03);
        }

        .saas-cta-left {
            display: flex;
            align-items: center;
            gap: 20px;
        }

        .saas-cta-icon {
            width: 56px;
            height: 56px;
            border-radius: 16px;
            background: #EEF2FF;
            color: #4B6BF5;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 24px;
            flex-shrink: 0;
        }

        .saas-cta-text h3 {
            font-size: 18px;
            font-weight: 800;
            color: #0F172A;
            margin: 0 0 5px 0;
        }

        .saas-cta-text p {
            font-size: 13.5px;
            color: #64748B;
            margin: 0;
            line-height: 1.5;
        }

        .saas-cta-btn {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            padding: 13px 28px;
            background: #4B6BF5;
            color: #FFFFFF !important;
            font-weight: 700;
            font-size: 14px;
            border-radius: 30px;
            text-decoration: none !important;
            white-space: nowrap;
            transition: all 0.3s ease;
            box-shadow: 0 4px 15px rgba(75, 107, 245, 0.3);
            flex-shrink: 0;
        }

        .saas-cta-btn:hover {
            background: #3855d8;
            transform: translateY(-2px);
            box-shadow: 0 8px 20px rgba(75, 107, 245, 0.4);
        }

        /* Responsive Breakpoints */
        @media (max-width: 991px) {
            .saas-grid {
                grid-template-columns: repeat(2, 1fr) !important;
                gap: 22px;
            }

            .saas-cta-box {
                flex-direction: column;
                text-align: center;
                padding: 30px 25px;
            }

            .saas-cta-left {
                flex-direction: column;
                text-align: center;
            }
        }

        @media (max-width: 640px) {
            .saas-grid {
                grid-template-columns: 1fr !important;
                gap: 20px;
            }

            .saas-intro h2 {
                font-size: 24px;
            }

            .saas-content-section {
                padding: 40px 0 70px;
            }

            .saas-card-header {
                height: 170px;
            }
        }

        /* UMKM Tab Switcher & Mobile SaaS Cards (Scoped) */
        .umkm-tabs-wrap {
            display: flex;
            justify-content: center;
            gap: 12px;
            margin-bottom: 36px;
            flex-wrap: wrap;
        }

        .umkm-tab-btn {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            padding: 12px 24px;
            border-radius: 999px;
            border: 1.5px solid #CBD5E1;
            background: #FFFFFF;
            color: #475569;
            font-size: 14px;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.2s ease;
        }

        .umkm-tab-btn:hover {
            border-color: #4B6BF5;
            color: #4B6BF5;
        }

        .umkm-tab-btn.active {
            background: #4B6BF5;
            border-color: #4B6BF5;
            color: #FFFFFF;
            box-shadow: 0 8px 20px rgba(75, 107, 245, 0.25);
        }

        .umkm-panel {
            display: none;
        }

        .umkm-panel.active {
            display: block;
        }

        .umkm-grid {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 26px;
        }

        .umkm-card {
            background: #FFFFFF;
            border: 1px solid #E2E8F0;
            border-radius: 20px;
            padding: 0;
            overflow: hidden;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            box-shadow: 0 6px 24px rgba(15, 23, 42, 0.04);
            transition: all 0.25s ease;
        }

        .umkm-card:hover {
            transform: translateY(-4px);
            box-shadow: 0 16px 36px rgba(15, 23, 42, 0.08);
            border-color: #94A3B8;
        }

        /* Visual Phone-Mockup Thumbnail Stage */
        .umkm-preview-stage {
            height: 265px;
            position: relative;
            overflow: hidden;
            display: flex;
            align-items: flex-end;
            justify-content: center;
            border-bottom: 1px solid #E2E8F0;
            text-decoration: none !important;
            color: inherit !important;
            padding-top: 44px;
        }

        .umkm-preview-dots {
            position: absolute;
            inset: 0;
            background-image: radial-gradient(rgba(15, 23, 42, 0.08) 1px, transparent 1px);
            background-size: 16px 16px;
            pointer-events: none;
        }

        .umkm-preview-badges {
            position: absolute;
            top: 14px;
            left: 14px;
            right: 14px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 8px;
            z-index: 3;
        }

        .umkm-phone-mock {
            width: 236px;
            background: #F8FAFC;
            border: 6px solid #0F172A;
            border-bottom: 0;
            border-radius: 24px 24px 0 0;
            box-shadow: 0 14px 32px rgba(15, 23, 42, 0.18);
            padding: 10px 10px 12px;
            position: relative;
            z-index: 2;
            transition: transform 0.25s ease;
        }

        .umkm-card:hover .umkm-phone-mock {
            transform: translateY(-6px);
        }

        .umkm-phone-notch {
            width: 58px;
            height: 8px;
            background: #0F172A;
            border-radius: 999px;
            margin: 0 auto 8px;
        }

        .umkm-phone-topbar {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 6px;
            margin-bottom: 7px;
        }

        .umkm-phone-shop {
            font-size: 10.5px;
            font-weight: 800;
            color: #0F172A;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
        }

        .umkm-phone-loc {
            font-size: 9px;
            font-weight: 700;
            color: #64748B;
            white-space: nowrap;
        }

        .umkm-phone-hero {
            border-radius: 12px;
            padding: 9px 10px;
            color: #FFFFFF;
            margin-bottom: 7px;
        }

        .umkm-phone-hero small {
            display: block;
            font-size: 9px;
            font-weight: 700;
            opacity: 0.9;
        }

        .umkm-phone-hero strong {
            display: block;
            font-size: 15px;
            font-weight: 800;
            margin: 1px 0 4px;
            letter-spacing: -0.3px;
        }

        .umkm-phone-splits {
            display: flex;
            align-items: center;
            justify-content: space-between;
            font-size: 9px;
            font-weight: 700;
            opacity: 0.92;
        }

        .umkm-phone-row {
            background: #FFFFFF;
            border: 1px solid #E2E8F0;
            border-radius: 9px;
            padding: 6px 8px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 6px;
            margin-bottom: 5px;
        }

        .umkm-phone-row:last-child {
            margin-bottom: 0;
        }

        .umkm-phone-row-title {
            font-size: 9.5px;
            font-weight: 700;
            color: #0F172A;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
        }

        .umkm-phone-row-price {
            font-size: 9px;
            font-weight: 800;
            color: #475569;
        }

        .umkm-phone-row-badge {
            font-size: 8.5px;
            font-weight: 800;
            padding: 2px 6px;
            border-radius: 999px;
            white-space: nowrap;
            flex-shrink: 0;
        }

        .umkm-wa-float {
            position: absolute;
            right: 14px;
            bottom: 12px;
            z-index: 4;
            background: #FFFFFF;
            border: 1px solid #BBF7D0;
            box-shadow: 0 8px 20px rgba(22, 163, 74, 0.18);
            border-radius: 12px;
            padding: 7px 11px;
            display: inline-flex;
            align-items: center;
            gap: 7px;
            max-width: calc(100% - 28px);
        }

        .umkm-wa-float i {
            color: #16A34A;
            font-size: 15px;
            flex-shrink: 0;
        }

        .umkm-wa-float span {
            font-size: 11px;
            font-weight: 800;
            color: #14532D;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
        }

        .umkm-card-content {
            padding: 22px 24px 24px;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            flex-grow: 1;
        }

        .umkm-card-top {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 10px;
            margin-bottom: 18px;
            flex-wrap: wrap;
        }

        .umkm-cat-pill {
            font-size: 12px;
            font-weight: 700;
            color: #334155;
            background: #F1F5F9;
            padding: 6px 12px;
            border-radius: 8px;
        }

        .umkm-pop-badge {
            font-size: 11.5px;
            font-weight: 800;
            padding: 5px 12px;
            border-radius: 20px;
        }

        .umkm-head-row {
            display: flex;
            align-items: center;
            gap: 14px;
            margin-bottom: 12px;
        }

        .umkm-icon-box {
            width: 52px;
            height: 52px;
            border-radius: 14px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 22px;
            flex-shrink: 0;
        }

        .umkm-card-title {
            font-size: 21px;
            font-weight: 800;
            color: #0F172A;
            margin: 0 0 4px 0;
        }

        .umkm-card-tagline {
            font-size: 14px;
            color: #475569;
            line-height: 1.55;
            margin: 0 0 16px 0;
        }

        .umkm-bullets {
            list-style: none;
            padding: 0;
            margin: 0 0 20px 0;
            display: flex;
            flex-direction: column;
            gap: 8px;
        }

        .umkm-bullets li {
            font-size: 13.5px;
            color: #334155;
            font-weight: 600;
            display: flex;
            align-items: center;
            gap: 8px;
        }

        .umkm-bullets li i {
            color: #16A34A;
            font-size: 14px;
        }

        .umkm-price-bar {
            background: #F8FAFC;
            border: 1px solid #E2E8F0;
            border-radius: 14px;
            padding: 12px 16px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-bottom: 16px;
            flex-wrap: wrap;
            gap: 8px;
        }

        .umkm-price-val {
            font-size: 18px;
            font-weight: 800;
            color: #0F172A;
        }

        .umkm-trial-tag {
            font-size: 12px;
            font-weight: 700;
            color: #059669;
            background: #D1FAE5;
            padding: 4px 10px;
            border-radius: 20px;
        }

        .umkm-actions {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 10px;
        }

        .umkm-btn-demo {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
            padding: 12px 16px;
            border-radius: 12px;
            color: #FFFFFF !important;
            font-size: 14px;
            font-weight: 800;
            text-decoration: none !important;
            transition: opacity 0.2s ease;
        }

        .umkm-btn-demo:hover {
            opacity: 0.92;
        }

        .umkm-btn-wa {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
            padding: 12px 16px;
            border-radius: 12px;
            background: #DCFCE7;
            color: #15803D !important;
            font-size: 14px;
            font-weight: 800;
            text-decoration: none !important;
            transition: background 0.2s ease;
        }

        .umkm-btn-wa:hover {
            background: #BBF7D0;
        }

        @media (max-width: 768px) {
            .umkm-grid {
                grid-template-columns: 1fr;
            }
            .umkm-actions {
                grid-template-columns: 1fr;
            }
        }

        @media (max-width: 640px) {
            .umkm-preview-stage {
                height: 245px;
            }
            .umkm-phone-mock {
                width: 216px;
            }
            .umkm-card-content {
                padding: 18px 18px 20px;
            }
        }
    </style>
    @endpush

    <!-- Hero Section -->
    <section class="ve-page-hero" style="background-image:url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1920&q=80');">
        <div class="ve-page-hero-overlay"></div>
        <div class="container ve-page-hero-content">
            <span class="ve-section-tag">Aplikasi HP untuk UMKM Indonesia</span>
            <h1>Aplikasi Usaha <span>Siap Pakai</span></h1>
            <nav aria-label="breadcrumb">
                <ol class="ve-breadcrumb">
                    <li><a href="{{ url('/') }}">Home</a></li>
                    <li class="active">Produk SaaS</li>
                </ol>
            </nav>
        </div>
    </section>

    <!-- Main SaaS Content Section -->
    <section class="saas-content-section">
        <div class="container">
            
            <!-- Section Title & Subtitle -->
            <div class="saas-intro">
                <div class="saas-intro-tag">
                    <i class="fa-solid fa-mobile-screen-button"></i> Langganan Bulanan • Tanpa Ribet
                </div>
                <h2>Kelola Usaha Cukup dari <span>HP & WhatsApp</span></h2>
                <p>Dirancang khusus untuk pemilik UMKM Indonesia—tanpa perlu laptop dan tanpa ribet. Coba demo langsung di HP, langganan mulai Rp 49.000/bulan.</p>
            </div>

            <!-- Category Tabs -->
            <div class="umkm-tabs-wrap" role="tablist">
                <button type="button" class="umkm-tab-btn active" id="tabBtnUmkm" onclick="switchCatalogTab('umkm')">
                    <i class="fa-solid fa-mobile-screen"></i>
                    <span>UMKM &amp; Toko Kecil (Pakai HP)</span>
                </button>
                <button type="button" class="umkm-tab-btn" id="tabBtnEnterprise" onclick="switchCatalogTab('enterprise')">
                    <i class="fa-solid fa-building"></i>
                    <span>Bisnis Menengah &amp; Custom</span>
                </button>
            </div>

            <!-- TAB 1: UMKM & TOKO KECIL (MOBILE-FIRST SAAS) -->
            <div id="panelUmkm" class="umkm-panel active">
                <div class="umkm-grid">
                    @foreach($umkmDemos as $demo)
                        @php $prev = $demo['preview']; @endphp
                        <div class="umkm-card">
                            <!-- Visual Mobile App Preview Thumbnail -->
                            <a href="{{ route('produk.umkm.demo', $demo['slug']) }}"
                               class="umkm-preview-stage"
                               style="background: {{ $prev['gradient'] }};"
                               title="Klik untuk buka demo HP {{ $demo['name'] }}">
                                <div class="umkm-preview-dots"></div>

                                <div class="umkm-preview-badges">
                                    <span class="umkm-cat-pill" style="background: rgba(255,255,255,0.94);">{{ $demo['category'] }}</span>
                                    <span class="umkm-pop-badge" style="background: {{ $demo['theme_light'] }}; color: {{ $demo['theme_color'] }}; border: 1px solid rgba(255,255,255,0.8);">
                                        {{ $demo['badge'] }}
                                    </span>
                                </div>

                                <div class="umkm-phone-mock">
                                    <div class="umkm-phone-notch"></div>
                                    <div class="umkm-phone-topbar">
                                        <span class="umkm-phone-shop">{{ $demo['shop_name'] }}</span>
                                        <span class="umkm-phone-loc">{{ $demo['shop_location'] }}</span>
                                    </div>
                                    <div class="umkm-phone-hero" style="background: linear-gradient(135deg, {{ $demo['theme_color'] }} 0%, #0F172A 170%);">
                                        <small>{{ $prev['hero_label'] }}</small>
                                        <strong>{{ $prev['hero_value'] }}</strong>
                                        <div class="umkm-phone-splits">
                                            <span>{{ $prev['split_left'] }}</span>
                                            <span>{{ $prev['split_right'] }}</span>
                                        </div>
                                    </div>
                                    @foreach($prev['rows'] as $row)
                                        <div class="umkm-phone-row">
                                            <div style="min-width:0;">
                                                <div class="umkm-phone-row-title">{{ $row['title'] }}</div>
                                                <div class="umkm-phone-row-price">{{ $row['price'] }}</div>
                                            </div>
                                            <span class="umkm-phone-row-badge" style="background: {{ $row['badge_bg'] }}; color: {{ $row['badge_color'] }};">
                                                {{ $row['badge'] }}
                                            </span>
                                        </div>
                                    @endforeach
                                </div>

                                <div class="umkm-wa-float">
                                    <i class="fa-brands fa-whatsapp"></i>
                                    <span>{{ $prev['wa_bubble'] }}</span>
                                </div>
                            </a>

                            <!-- Card Details & Actions -->
                            <div class="umkm-card-content">
                                <div>
                                    <div class="umkm-head-row">
                                        <div class="umkm-icon-box" style="background: {{ $demo['theme_light'] }}; color: {{ $demo['theme_color'] }};">
                                            <i class="{{ $demo['icon'] }}"></i>
                                        </div>
                                        <div>
                                            <h3 class="umkm-card-title">{{ $demo['name'] }}</h3>
                                            <span style="font-size:12.5px; color:#64748B; font-weight:600;">Contoh usaha: {{ $demo['shop_name'] }}</span>
                                        </div>
                                    </div>

                                    <p class="umkm-card-tagline">{{ $demo['tagline'] }}</p>

                                    <ul class="umkm-bullets">
                                        @foreach($demo['bullets'] as $bullet)
                                            <li><i class="fa-solid fa-circle-check"></i> <span>{{ $bullet }}</span></li>
                                        @endforeach
                                    </ul>
                                </div>

                                <div>
                                    <div class="umkm-price-bar">
                                        <div>
                                            <small style="display:block; font-size:11px; color:#64748B; font-weight:700;">Mulai dari</small>
                                            <span class="umkm-price-val">{{ $demo['price_label'] }}</span>
                                        </div>
                                        <span class="umkm-trial-tag">Gratis Coba 14 Hari</span>
                                    </div>

                                    <div class="umkm-actions">
                                        <a href="{{ route('produk.umkm.demo', $demo['slug']) }}"
                                           class="umkm-btn-demo"
                                           style="background: {{ $demo['theme_color'] }};">
                                            <i class="fa-solid fa-mobile-screen-button"></i>
                                            <span>Coba Demo HP</span>
                                        </a>
                                        <a href="https://wa.me/{{ $waNumber }}?text={{ urlencode('Halo Elcoding, saya tertarik coba ' . $demo['name'] . ' (' . $demo['price_label'] . ').') }}"
                                           target="_blank"
                                           class="umkm-btn-wa">
                                            <i class="fa-brands fa-whatsapp"></i>
                                            <span>Daftar via WA</span>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    @endforeach
                </div>
            </div>

            <!-- TAB 2: BISNIS MENENGAH & CUSTOM (EXISTING DESKTOP/ENTERPRISE DEMOS) -->
            <div id="panelEnterprise" class="umkm-panel">
                <!-- SaaS Grid -->
                <div class="saas-grid">
                    @php
                        $productIcons = [
                            'clean' => 'fa-solid fa-shirt',
                            'bengkel' => 'fa-solid fa-wrench',
                            'barbershop' => 'fa-solid fa-scissors',
                            'resto' => 'fa-solid fa-utensils',
                            'bimbel' => 'fa-solid fa-graduation-cap',
                            'prosal' => 'fa-solid fa-building',
                            'travel' => 'fa-solid fa-plane-departure',
                            'techfix' => 'fa-solid fa-screwdriver-wrench',
                            'klinik' => 'fa-solid fa-hospital',
                            'crm' => 'fa-solid fa-users-gear',
                        ];

                        $productImages = [
                            'clean' => 'https://images.unsplash.com/photo-1517677208171-0bc6725a3e60?auto=format&fit=crop&w=800&q=80',
                            'bengkel' => 'https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&w=800&q=80',
                            'barbershop' => 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=800&q=80',
                            'resto' => 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
                            'bimbel' => 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80',
                            'prosal' => 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
                            'travel' => 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=800&q=80',
                            'techfix' => 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
                            'klinik' => 'https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=800&q=80',
                            'crm' => 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
                        ];
                    @endphp

                    @forelse($products as $product)
                        @php
                            $slug = $product->slug ?? 'default';
                            $iconClass = $productIcons[$slug] ?? 'fa-solid fa-laptop-code';
                            $bgImage = $productImages[$slug] ?? 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80';
                            if (!empty($product->thumbnail) && file_exists(public_path($product->thumbnail))) {
                                $bgImage = asset($product->thumbnail);
                            }
                        @endphp

                        <a href="{{ url($product->target_url) }}" class="saas-card" title="Buka Demo {{ $product->name }}">
                            <div>
                                <!-- Header / Thumbnail -->
                                <div class="saas-card-header" style="background-image: url('{{ $bgImage }}');">
                                    <div class="saas-card-overlay"></div>
                                    
                                    <!-- Category Badge -->
                                    <div class="saas-badge-category">
                                        <i class="fa-solid fa-tag" style="color: #4B6BF5;"></i>
                                        <span>{{ $product->category ?? 'SaaS App' }}</span>
                                    </div>

                                    <!-- Live Badge -->
                                    <div class="saas-badge-live">
                                        <span class="saas-live-dot"></span>
                                        <span>Live</span>
                                    </div>

                                    <!-- Floating Icon -->
                                    <div class="saas-header-icon">
                                        <i class="{{ $iconClass }}"></i>
                                    </div>
                                </div>

                                <!-- Body -->
                                <div class="saas-card-body">
                                    <h3 class="saas-title">{{ $product->name }}</h3>
                                    @if(!empty($product->tagline))
                                        <span class="saas-tagline">{{ $product->tagline }}</span>
                                    @endif
                                    <p class="saas-desc">{{ $product->description }}</p>
                                </div>
                            </div>

                            <!-- Footer -->
                            <div class="saas-card-footer">
                                <div class="saas-instant-badge">
                                    <i class="fa-solid fa-bolt"></i>
                                    <span>Akses Instan Tanpa Login</span>
                                </div>
                                <span class="saas-open-btn">
                                    Buka Demo <i class="fa-solid fa-arrow-right"></i>
                                </span>
                            </div>
                        </a>
                    @empty
                        <div style="grid-column: 1 / -1; text-align: center; padding: 60px 20px; background: #fff; border-radius: 16px; border: 1px solid #E2E8F0;">
                            <i class="fa-solid fa-box-open" style="font-size: 40px; color: #94A3B8; margin-bottom: 12px; display: block;"></i>
                            <h4 style="font-size: 18px; font-weight: 700; color: #0F172A;">Belum Ada Produk SaaS yang Aktif</h4>
                            <p style="font-size: 14px; color: #64748B;">Katalog sedang dalam pembaruan.</p>
                        </div>
                    @endforelse
                </div>
            </div>

            <!-- Bottom CTA -->
            <div class="saas-cta-box">
                <div class="saas-cta-left">
                    <div class="saas-cta-icon" style="background:#DCFCE7; color:#16A34A;">
                        <i class="fa-brands fa-whatsapp"></i>
                    </div>
                    <div class="saas-cta-text">
                        <h3>Bingung Pilih atau Takut Ribet? Kami Bantu Setup Sampai Bisa!</h3>
                        <p>Chat tim Elcoding via WhatsApp—kami bantu masukkan daftar harga usaha Anda ke aplikasi dan ajari pakainya langsung dari HP.</p>
                    </div>
                </div>
                <a href="https://wa.me/{{ $waNumber }}?text={{ urlencode('Halo Elcoding, saya pemilik usaha dan mau tanya/dibantu setup aplikasi HP untuk usaha saya.') }}" target="_blank" class="saas-cta-btn" style="background:#16A34A; box-shadow: 0 4px 15px rgba(22, 163, 74, 0.3);">
                    <i class="fa-brands fa-whatsapp"></i> Tanya via WhatsApp
                </a>
            </div>

        </div>
    </section>

    <script>
        function switchCatalogTab(tab) {
            document.getElementById('tabBtnUmkm').classList.toggle('active', tab === 'umkm');
            document.getElementById('tabBtnEnterprise').classList.toggle('active', tab === 'enterprise');
            document.getElementById('panelUmkm').classList.toggle('active', tab === 'umkm');
            document.getElementById('panelEnterprise').classList.toggle('active', tab === 'enterprise');
        }
    </script>
</x-layout>
