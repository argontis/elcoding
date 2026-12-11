<x-layout :title="$event->name . ' - Elcoding Academy'">
    @push('styles')
    <style>
        .ed-hero {
            position: relative;
            background: linear-gradient(135deg, #0f172a 0%, #132252 60%, #1d4ed8 100%);
            color: #ffffff;
            padding: 56px 20px 88px;
            overflow: hidden;
        }
        .ed-hero-backdrop {
            position: absolute;
            inset: 0;
            background-size: cover;
            background-position: center;
            opacity: 0.16;
            filter: blur(16px);
            transform: scale(1.08);
            pointer-events: none;
        }
        .ed-hero-inner {
            position: relative;
            z-index: 2;
            max-width: 1200px;
            margin: 0 auto;
        }
        .ed-breadcrumb {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            gap: 8px;
            font-size: 13.5px;
            color: rgba(255, 255, 255, 0.72);
            margin-bottom: 22px;
        }
        .ed-breadcrumb a {
            color: rgba(255, 255, 255, 0.9);
            text-decoration: none;
            font-weight: 600;
        }
        .ed-breadcrumb a:hover {
            text-decoration: underline;
            color: #ffffff;
        }
        .ed-breadcrumb span.sep {
            color: rgba(255, 255, 255, 0.35);
        }
        .ed-hero-badges {
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
            margin-bottom: 16px;
        }
        .ed-pill {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            padding: 6px 14px;
            border-radius: 999px;
            font-size: 12px;
            font-weight: 700;
            letter-spacing: 0.04em;
            text-transform: uppercase;
        }
        .ed-pill-type {
            background: rgba(59, 130, 246, 0.25);
            border: 1px solid rgba(147, 197, 253, 0.4);
            color: #dbeafe;
        }
        .ed-pill-format {
            background: rgba(255, 255, 255, 0.14);
            border: 1px solid rgba(255, 255, 255, 0.25);
            color: #ffffff;
        }
        .ed-pill-open {
            background: rgba(16, 185, 129, 0.22);
            border: 1px solid rgba(110, 231, 183, 0.4);
            color: #a7f3d0;
        }
        .ed-title {
            font-size: 40px;
            font-weight: 800;
            line-height: 1.2;
            color: #ffffff;
            margin: 0 0 14px;
            max-width: 860px;
        }
        .ed-subtitle {
            font-size: 16.5px;
            line-height: 1.65;
            color: rgba(226, 232, 240, 0.92);
            margin: 0 0 26px;
            max-width: 780px;
        }
        .ed-hero-meta {
            display: flex;
            flex-wrap: wrap;
            gap: 12px;
        }
        .ed-hero-meta-item {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            padding: 9px 15px;
            border-radius: 12px;
            background: rgba(15, 23, 42, 0.48);
            border: 1px solid rgba(255, 255, 255, 0.16);
            font-size: 13.5px;
            color: #f8fafc;
            backdrop-filter: blur(8px);
        }
        .ed-hero-meta-item i {
            color: #60a5fa;
        }

        /* Main Container & Grid */
        .ed-main {
            background: #f8fafc;
            padding: 0 20px 80px;
        }
        .ed-container {
            max-width: 1200px;
            margin: -42px auto 0;
            position: relative;
            z-index: 5;
        }
        .ed-grid {
            display: grid;
            grid-template-columns: 1fr 380px;
            gap: 32px;
            align-items: start;
        }
        .ed-left {
            display: flex;
            flex-direction: column;
            gap: 24px;
            min-width: 0;
        }
        .ed-card {
            background: #ffffff;
            border: 1px solid #e2e8f0;
            border-radius: 20px;
            padding: 28px 30px;
            box-shadow: 0 10px 30px rgba(15, 23, 42, 0.05);
        }
        .ed-card-title {
            font-size: 20px;
            font-weight: 800;
            color: #0f172a;
            margin: 0 0 18px;
            padding-bottom: 12px;
            border-bottom: 2px solid #f1f5f9;
            display: flex;
            align-items: center;
            gap: 10px;
        }
        .ed-card-title i {
            color: #1d4ed8;
        }

        /* Poster / Banner */
        .ed-poster-card {
            background: #ffffff;
            border: 1px solid #e2e8f0;
            border-radius: 20px;
            padding: 16px;
            box-shadow: 0 10px 30px rgba(15, 23, 42, 0.06);
        }
        .ed-poster-frame {
            position: relative;
            background: #0f172a;
            border-radius: 14px;
            overflow: hidden;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        .ed-poster-frame img {
            width: 100%;
            max-height: 520px;
            object-fit: contain;
            display: block;
            cursor: zoom-in;
        }
        .ed-poster-zoom-btn {
            position: absolute;
            right: 14px;
            bottom: 14px;
            border: none;
            background: rgba(15, 23, 42, 0.8);
            color: #ffffff;
            font-size: 12px;
            font-weight: 700;
            padding: 8px 14px;
            border-radius: 999px;
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            gap: 6px;
            backdrop-filter: blur(6px);
            font-family: inherit;
        }
        .ed-poster-zoom-btn:hover {
            background: #132252;
        }

        /* Rich Description Prose */
        .ed-prose {
            color: #334155;
            font-size: 15.5px;
            line-height: 1.75;
            word-break: break-word;
        }
        .ed-prose h1, .ed-prose h2, .ed-prose h3 {
            color: #0f172a;
            font-weight: 800;
            margin: 18px 0 10px;
            line-height: 1.3;
        }
        .ed-prose h2 { font-size: 20px; }
        .ed-prose h3 { font-size: 17px; }
        .ed-prose p { margin: 0 0 14px; }
        .ed-prose ul, .ed-prose ol {
            margin: 0 0 16px;
            padding-left: 22px;
        }
        .ed-prose li { margin-bottom: 6px; }
        .ed-prose a {
            color: #1d4ed8;
            font-weight: 600;
            text-decoration: underline;
        }
        .ed-prose img {
            max-width: 100%;
            height: auto;
            border-radius: 12px;
            margin: 12px 0;
        }

        /* Highlights Checklist */
        .ed-highlights-grid {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 14px;
        }
        .ed-highlight-item {
            display: flex;
            align-items: flex-start;
            gap: 11px;
            padding: 13px 15px;
            border-radius: 14px;
            background: #f8fafc;
            border: 1px solid #e2e8f0;
            font-size: 14px;
            font-weight: 600;
            color: #1e293b;
            line-height: 1.45;
        }
        .ed-highlight-item i {
            color: #10b981;
            font-size: 16px;
            margin-top: 2px;
            flex-shrink: 0;
        }

        /* Speaker Card */
        .ed-speaker-box {
            display: flex;
            align-items: center;
            gap: 18px;
        }
        .ed-speaker-avatar {
            width: 76px;
            height: 76px;
            border-radius: 50%;
            object-fit: cover;
            border: 3px solid #dbeafe;
            flex-shrink: 0;
        }
        .ed-speaker-initials {
            width: 76px;
            height: 76px;
            border-radius: 50%;
            background: linear-gradient(135deg, #132252 0%, #2563eb 100%);
            color: #ffffff;
            font-size: 26px;
            font-weight: 800;
            display: flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
        }
        .ed-speaker-info h3 {
            font-size: 18px;
            font-weight: 800;
            color: #0f172a;
            margin: 0 0 4px;
        }
        .ed-speaker-info p {
            font-size: 14px;
            color: #64748b;
            margin: 0;
            line-height: 1.5;
        }

        /* Registration Steps & Payment Guide */
        .ed-steps-list {
            display: flex;
            flex-direction: column;
            gap: 16px;
        }
        .ed-step-row {
            display: flex;
            align-items: flex-start;
            gap: 14px;
        }
        .ed-step-badge {
            width: 32px;
            height: 32px;
            border-radius: 50%;
            background: #132252;
            color: #ffffff;
            font-size: 13px;
            font-weight: 800;
            display: flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
            margin-top: 2px;
        }
        .ed-step-content strong {
            display: block;
            font-size: 15px;
            font-weight: 700;
            color: #0f172a;
            margin-bottom: 4px;
        }
        .ed-step-content p {
            font-size: 13.5px;
            color: #475569;
            margin: 0;
            line-height: 1.55;
        }
        .ed-payment-callout {
            margin-top: 16px;
            padding: 16px 18px;
            border-radius: 14px;
            background: #eff6ff;
            border: 1px solid #bfdbfe;
            color: #1e3a8a;
            font-size: 14px;
            line-height: 1.6;
        }
        .ed-payment-callout-label {
            display: block;
            font-size: 12px;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            color: #1d4ed8;
            margin-bottom: 6px;
        }

        /* Instagram Promo Strip */
        .ed-ig-strip {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 18px;
            padding: 22px 26px;
            border-radius: 20px;
            background: linear-gradient(135deg, #fff1f2 0%, #fdf2f8 55%, #fefce8 100%);
            border: 1px solid #fbcfe8;
        }
        .ed-ig-left {
            display: flex;
            align-items: center;
            gap: 16px;
        }
        .ed-ig-icon {
            width: 52px;
            height: 52px;
            border-radius: 14px;
            background: linear-gradient(135deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%);
            color: #ffffff;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 24px;
            flex-shrink: 0;
        }
        .ed-ig-left strong {
            display: block;
            font-size: 16px;
            font-weight: 800;
            color: #0f172a;
        }
        .ed-ig-left span {
            display: block;
            font-size: 13px;
            color: #64748b;
            margin-top: 2px;
        }
        .ed-ig-link-btn {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            padding: 11px 20px;
            border-radius: 12px;
            background: linear-gradient(135deg, #e1306c 0%, #c13584 100%);
            color: #ffffff !important;
            font-size: 13.5px;
            font-weight: 700;
            text-decoration: none;
            white-space: nowrap;
            transition: opacity 0.2s ease, transform 0.2s ease;
        }
        .ed-ig-link-btn:hover {
            opacity: 0.92;
            transform: translateY(-1px);
        }

        /* Right Sticky Sidebar */
        .ed-sidebar {
            position: sticky;
            top: 96px;
        }
        .ed-sidebar-card {
            background: #ffffff;
            border: 1px solid #e2e8f0;
            border-radius: 22px;
            padding: 26px;
            box-shadow: 0 14px 36px rgba(15, 23, 42, 0.08);
        }
        .ed-price-box {
            padding-bottom: 18px;
            border-bottom: 1px solid #f1f5f9;
            margin-bottom: 18px;
        }
        .ed-price-label {
            display: block;
            font-size: 12px;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.06em;
            color: #64748b;
            margin-bottom: 6px;
        }
        .ed-price-values {
            display: flex;
            align-items: baseline;
            flex-wrap: wrap;
            gap: 10px;
        }
        .ed-price-amount {
            font-size: 32px;
            font-weight: 800;
            color: #0f172a;
            line-height: 1.1;
        }
        .ed-price-amount.is-free {
            color: #059669;
        }
        .ed-price-strike {
            font-size: 15px;
            color: #94a3b8;
            text-decoration: line-through;
        }
        .ed-meta-table {
            display: flex;
            flex-direction: column;
            gap: 11px;
            margin-bottom: 22px;
        }
        .ed-meta-row {
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            gap: 12px;
            font-size: 13.5px;
        }
        .ed-meta-row span {
            color: #64748b;
            display: inline-flex;
            align-items: center;
            gap: 7px;
            flex-shrink: 0;
        }
        .ed-meta-row span i {
            color: #3b82f6;
            width: 15px;
            text-align: center;
        }
        .ed-meta-row strong {
            color: #0f172a;
            font-weight: 700;
            text-align: right;
        }
        .ed-action-stack {
            display: flex;
            flex-direction: column;
            gap: 12px;
        }
        .ed-action-step-label {
            display: block;
            font-size: 11px;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.06em;
            color: #64748b;
            margin-bottom: 5px;
        }
        .ed-btn-wa {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 9px;
            width: 100%;
            padding: 13px 16px;
            border-radius: 13px;
            background: #059669;
            color: #ffffff !important;
            font-size: 14px;
            font-weight: 700;
            text-decoration: none;
            box-shadow: 0 6px 18px rgba(5, 150, 105, 0.25);
            transition: background 0.2s ease, transform 0.2s ease;
            box-sizing: border-box;
        }
        .ed-btn-wa:hover {
            background: #047857;
            transform: translateY(-1px);
        }
        .ed-btn-register {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 9px;
            width: 100%;
            padding: 14px 16px;
            border-radius: 13px;
            background: #132252;
            color: #ffffff !important;
            font-size: 14px;
            font-weight: 700;
            text-decoration: none;
            box-shadow: 0 6px 18px rgba(19, 34, 82, 0.24);
            transition: background 0.2s ease, transform 0.2s ease;
            box-sizing: border-box;
        }
        .ed-btn-register:hover {
            background: #1d4ed8;
            transform: translateY(-1px);
        }
        .ed-btn-ig {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 9px;
            width: 100%;
            padding: 12px 16px;
            border-radius: 13px;
            background: #fdf2f8;
            border: 1px solid #fbcfe8;
            color: #be185d !important;
            font-size: 13.5px;
            font-weight: 700;
            text-decoration: none;
            transition: background 0.2s ease;
            box-sizing: border-box;
        }
        .ed-btn-ig:hover {
            background: #fce7f3;
        }
        .ed-sidebar-note {
            margin: 16px 0 0;
            padding-top: 14px;
            border-top: 1px solid #f1f5f9;
            font-size: 12px;
            color: #64748b;
            line-height: 1.55;
            text-align: center;
        }

        /* Other Events Section */
        .ed-other-section {
            margin-top: 56px;
        }
        .ed-other-heading {
            font-size: 24px;
            font-weight: 800;
            color: #0f172a;
            margin: 0 0 22px;
        }
        .ed-other-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 24px;
        }
        .ed-other-card {
            background: #ffffff;
            border: 1px solid #e2e8f0;
            border-radius: 16px;
            overflow: hidden;
            display: flex;
            flex-direction: column;
            box-shadow: 0 6px 20px rgba(15, 23, 42, 0.05);
            text-decoration: none;
            transition: transform 0.2s ease;
        }
        .ed-other-card:hover {
            transform: translateY(-4px);
        }
        .ed-other-media {
            height: 160px;
            background: linear-gradient(135deg, #0f172a 0%, #1d4ed8 100%);
            display: flex;
            align-items: center;
            justify-content: center;
            color: #ffffff;
            overflow: hidden;
        }
        .ed-other-media img {
            width: 100%;
            height: 100%;
            object-fit: cover;
        }
        .ed-other-body {
            padding: 18px;
        }
        .ed-other-tag {
            display: inline-block;
            font-size: 11px;
            font-weight: 700;
            color: #1d4ed8;
            background: #eff6ff;
            padding: 4px 10px;
            border-radius: 999px;
            margin-bottom: 8px;
        }
        .ed-other-title {
            font-size: 16px;
            font-weight: 800;
            color: #0f172a;
            margin: 0 0 6px;
            line-height: 1.35;
        }
        .ed-other-meta {
            font-size: 12.5px;
            color: #64748b;
            margin: 0;
        }

        /* Poster Lightbox */
        .ed-lightbox {
            display: none;
            position: fixed;
            inset: 0;
            z-index: 99999;
            background: rgba(15, 23, 42, 0.9);
            padding: 24px;
            align-items: center;
            justify-content: center;
        }
        .ed-lightbox.is-open {
            display: flex;
        }
        .ed-lightbox img {
            max-width: 92vw;
            max-height: 90vh;
            border-radius: 12px;
            box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5);
        }
        .ed-lightbox-close {
            position: fixed;
            top: 20px;
            right: 24px;
            width: 42px;
            height: 42px;
            border-radius: 50%;
            border: none;
            background: rgba(255, 255, 255, 0.18);
            color: #ffffff;
            font-size: 20px;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
        }

        @media (max-width: 1024px) {
            .ed-grid { grid-template-columns: 1fr; }
            .ed-sidebar { position: static; }
            .ed-other-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 768px) {
            .ed-hero { padding: 40px 16px 72px; }
            .ed-title { font-size: 28px; }
            .ed-card { padding: 20px; }
            .ed-highlights-grid { grid-template-columns: 1fr; }
            .ed-ig-strip { flex-direction: column; align-items: flex-start; }
            .ed-ig-link-btn { width: 100%; justify-content: center; }
            .ed-other-grid { grid-template-columns: 1fr; }
        }
    </style>
    @endpush

    @php
        $isFree = (int) ($event->price ?? 0) <= 0;
        $eventTypeLabel = $event->event_type ?: 'Seminar';
        $formatLabel = $event->format ?: 'Online';
    @endphp

    <!-- Hero Header -->
    <section class="ed-hero">
        @if($event->banner_url)
            <div class="ed-hero-backdrop" style="background-image: url('{{ $event->banner_url }}');"></div>
        @endif
        <div class="ed-hero-inner">
            <nav class="ed-breadcrumb" aria-label="Breadcrumb">
                <a href="{{ url('/') }}">Beranda</a>
                <span class="sep">/</span>
                <a href="{{ url('/event-webinar') }}">Event &amp; Webinar</a>
                <span class="sep">/</span>
                <span>{{ $event->name }}</span>
            </nav>

            <div class="ed-hero-badges">
                <span class="ed-pill ed-pill-type"><i class="fas fa-microphone-alt"></i> {{ $eventTypeLabel }}</span>
                <span class="ed-pill ed-pill-format"><i class="fas fa-video"></i> {{ $formatLabel }}</span>
                <span class="ed-pill ed-pill-open"><i class="fas fa-check-circle"></i> Pendaftaran Dibuka</span>
            </div>

            <h1 class="ed-title">{{ $event->name }}</h1>
            @if($event->description)
                <p class="ed-subtitle">{{ $event->description }}</p>
            @endif

            <div class="ed-hero-meta">
                <div class="ed-hero-meta-item">
                    <i class="far fa-calendar-alt"></i>
                    <span>{{ $event->event_date ? $event->event_date->format('d M Y') : 'Jadwal Fleksibel' }}</span>
                </div>
                @if($event->event_time)
                    <div class="ed-hero-meta-item">
                        <i class="far fa-clock"></i>
                        <span>{{ $event->event_time }}</span>
                    </div>
                @endif
                @if($event->location)
                    <div class="ed-hero-meta-item">
                        <i class="fas fa-map-marker-alt"></i>
                        <span>{{ $event->location }}</span>
                    </div>
                @endif
                @if($event->quota)
                    <div class="ed-hero-meta-item">
                        <i class="fas fa-users"></i>
                        <span>Kuota {{ $event->profiles_count ?? 0 }} / {{ $event->quota }} Peserta</span>
                    </div>
                @endif
            </div>
        </div>
    </section>

    <!-- Main Content -->
    <main class="ed-main">
        <div class="ed-container">
            <div class="ed-grid">
                <!-- Left Column -->
                <div class="ed-left">
                    @if($event->banner_url)
                        <div class="ed-poster-card">
                            <div class="ed-poster-frame">
                                <img src="{{ $event->banner_url }}" alt="Poster {{ $event->name }}" onclick="openPosterLightbox()">
                                <button type="button" class="ed-poster-zoom-btn" onclick="openPosterLightbox()">
                                    <i class="fas fa-expand"></i> Perbesar Poster
                                </button>
                            </div>
                        </div>
                    @endif

                    <!-- Detail Deskripsi -->
                    <div class="ed-card">
                        <h2 class="ed-card-title"><i class="fas fa-align-left"></i> Tentang Event &amp; Detail Materi</h2>
                        <div class="ed-prose">
                            @if($event->full_description)
                                {!! $event->full_description !!}
                            @else
                                {!! nl2br(e($event->description ?: 'Ikuti acara ini bersama Elcoding Academy untuk mendapatkan wawasan praktis dan networking bersama komunitas teknologi.')) !!}
                            @endif
                        </div>
                    </div>

                    <!-- Fasilitas / Benefit -->
                    @if(!empty($event->highlights) && is_array($event->highlights))
                        <div class="ed-card">
                            <h2 class="ed-card-title"><i class="fas fa-gift"></i> Yang Akan Anda Dapatkan</h2>
                            <div class="ed-highlights-grid">
                                @foreach($event->highlights as $highlight)
                                    <div class="ed-highlight-item">
                                        <i class="fas fa-check-circle"></i>
                                        <span>{{ $highlight }}</span>
                                    </div>
                                @endforeach
                            </div>
                        </div>
                    @endif

                    <!-- Pembicara -->
                    @if($event->speaker_name)
                        <div class="ed-card">
                            <h2 class="ed-card-title"><i class="fas fa-user-tie"></i> Pembicara / Pemateri</h2>
                            <div class="ed-speaker-box">
                                @if($event->speaker_photo_url)
                                    <img src="{{ $event->speaker_photo_url }}" alt="{{ $event->speaker_name }}" class="ed-speaker-avatar">
                                @else
                                    <div class="ed-speaker-initials">
                                        {{ strtoupper(substr($event->speaker_name, 0, 1)) }}
                                    </div>
                                @endif
                                <div class="ed-speaker-info">
                                    <h3>{{ $event->speaker_name }}</h3>
                                    @if($event->speaker_title)
                                        <p>{{ $event->speaker_title }}</p>
                                    @endif
                                </div>
                            </div>
                        </div>
                    @endif

                    <!-- Alur Pendaftaran & Info Pembayaran -->
                    <div class="ed-card">
                        <h2 class="ed-card-title"><i class="fas fa-route"></i> {{ $isFree ? 'Alur Pendaftaran Event Gratis' : 'Alur Pendaftaran & Pembayaran' }}</h2>
                        <div class="ed-steps-list">
                            @if($isFree)
                                <div class="ed-step-row">
                                    <div class="ed-step-badge">1</div>
                                    <div class="ed-step-content">
                                        <strong>Pilih Login atau Buat Akun Otomatis</strong>
                                        <p>Jika sudah punya akun Elcoding Anda bisa login terlebih dahulu, atau langsung isi formulir pendaftaran untuk pembuatan akun otomatis.</p>
                                    </div>
                                </div>
                                <div class="ed-step-row">
                                    <div class="ed-step-badge">2</div>
                                    <div class="ed-step-content">
                                        <strong>Isi Data Peserta (Tanpa Bukti Bayar)</strong>
                                        <p>Event ini gratis sehingga tidak perlu mengunggah bukti transfer. Lengkapi data diri dan langsung masuk ke Dashboard Peserta.</p>
                                    </div>
                                </div>
                            @else
                                <div class="ed-step-row">
                                    <div class="ed-step-badge">1</div>
                                    <div class="ed-step-content">
                                        <strong>Bayar / Konsultasi via WhatsApp Admin</strong>
                                        <p>Hubungi admin melalui tombol WhatsApp untuk menanyakan detail acara, konfirmasi kuota, dan melakukan pembayaran sesuai instruksi.</p>
                                    </div>
                                </div>
                                <div class="ed-step-row">
                                    <div class="ed-step-badge">2</div>
                                    <div class="ed-step-content">
                                        <strong>Simpan Bukti Pembayaran</strong>
                                        <p>Simpan screenshot atau file PDF bukti transfer/pembayaran Anda untuk dilampirkan di formulir pendaftaran.</p>
                                    </div>
                                </div>
                                <div class="ed-step-row">
                                    <div class="ed-step-badge">3</div>
                                    <div class="ed-step-content">
                                        <strong>Isi Formulir Peserta Seminar &amp; Otomatis Login</strong>
                                        <p>Klik tombol Daftar, lengkapi data diri dan unggah bukti pembayaran. Akun peserta seminar Anda langsung dibuat dan masuk otomatis ke Dashboard.</p>
                                    </div>
                                </div>
                            @endif
                        </div>

                        @if($event->payment_info)
                            <div class="ed-payment-callout">
                                <span class="ed-payment-callout-label"><i class="fas fa-wallet"></i> Informasi Pembayaran</span>
                                {!! nl2br(e($event->payment_info)) !!}
                            </div>
                        @endif
                    </div>

                    <!-- Instagram Strip -->
                    @if($event->instagram_url)
                        <div class="ed-ig-strip">
                            <div class="ed-ig-left">
                                <div class="ed-ig-icon">
                                    <i class="fab fa-instagram"></i>
                                </div>
                                <div>
                                    <strong>Update &amp; Info Event di Instagram</strong>
                                    <span>Lihat postingan resmi, cuplikan materi, dan info terbaru acara ini di Instagram.</span>
                                </div>
                            </div>
                            <a href="{{ $event->instagram_url }}" target="_blank" rel="noopener noreferrer" class="ed-ig-link-btn">
                                <i class="fab fa-instagram"></i> Buka Instagram
                            </a>
                        </div>
                    @endif
                </div>

                <!-- Right Sticky Sidebar -->
                <aside class="ed-sidebar">
                    <div class="ed-sidebar-card">
                        <div class="ed-price-box">
                            <span class="ed-price-label">Biaya Pendaftaran</span>
                            <div class="ed-price-values">
                                <span class="ed-price-amount {{ $isFree ? 'is-free' : '' }}">{{ $event->formatted_price }}</span>
                                @if($event->formatted_original_price)
                                    <span class="ed-price-strike">{{ $event->formatted_original_price }}</span>
                                @endif
                            </div>
                        </div>

                        <div class="ed-meta-table">
                            <div class="ed-meta-row">
                                <span><i class="far fa-calendar-alt"></i> Tanggal</span>
                                <strong>{{ $event->event_date ? $event->event_date->format('d M Y') : 'Fleksibel' }}</strong>
                            </div>
                            @if($event->event_time)
                                <div class="ed-meta-row">
                                    <span><i class="far fa-clock"></i> Waktu</span>
                                    <strong>{{ $event->event_time }}</strong>
                                </div>
                            @endif
                            <div class="ed-meta-row">
                                <span><i class="fas fa-map-marker-alt"></i> Lokasi</span>
                                <strong>{{ $event->location ?: 'Online / Hybrid' }}</strong>
                            </div>
                            <div class="ed-meta-row">
                                <span><i class="fas fa-desktop"></i> Format</span>
                                <strong>{{ $formatLabel }}</strong>
                            </div>
                            @if($event->quota)
                                <div class="ed-meta-row">
                                    <span><i class="fas fa-users"></i> Kuota</span>
                                    <strong>{{ $event->profiles_count ?? 0 }} / {{ $event->quota }} Peserta</strong>
                                </div>
                            @endif
                            @if($event->registration_deadline)
                                <div class="ed-meta-row">
                                    <span><i class="fas fa-hourglass-half"></i> Batas Daftar</span>
                                    <strong>{{ $event->registration_deadline->format('d M Y') }}</strong>
                                </div>
                            @endif
                        </div>

                        <div class="ed-action-stack">
                            @if($isFree)
                                <div>
                                    <span class="ed-action-step-label">Pendaftaran Gratis &bull; Tanpa Bukti Bayar</span>
                                    <a href="{{ route('register.seminar', ['seminar_category_id' => $event->id]) }}"
                                       class="ed-btn-register">
                                        <i class="fas fa-ticket-alt"></i> Daftar Gratis Sekarang
                                    </a>
                                </div>

                                <div>
                                    <span class="ed-action-step-label">Butuh Informasi Tambahan?</span>
                                    <a href="{{ $event->whatsapp_link }}"
                                       target="_blank"
                                       rel="noopener noreferrer"
                                       class="ed-btn-wa">
                                        <i class="fab fa-whatsapp"></i> Tanya Admin via WhatsApp
                                    </a>
                                </div>
                            @else
                                <div>
                                    <span class="ed-action-step-label">Langkah 1 &bull; Pembayaran / Tanya Admin</span>
                                    <a href="{{ $event->whatsapp_link }}"
                                       target="_blank"
                                       rel="noopener noreferrer"
                                       class="ed-btn-wa">
                                        <i class="fab fa-whatsapp"></i> Bayar / Konsultasi via WhatsApp
                                    </a>
                                </div>

                                <div>
                                    <span class="ed-action-step-label">Langkah 2 &bull; Sudah Siap Bukti Bayar?</span>
                                    <a href="{{ route('register.seminar', ['seminar_category_id' => $event->id]) }}"
                                       class="ed-btn-register">
                                        <i class="fas fa-ticket-alt"></i> Daftar Sekarang &amp; Upload Bukti Bayar
                                    </a>
                                </div>
                            @endif

                            @if($event->instagram_url)
                                <a href="{{ $event->instagram_url }}"
                                   target="_blank"
                                   rel="noopener noreferrer"
                                   class="ed-btn-ig">
                                    <i class="fab fa-instagram"></i> Lihat Postingan Instagram
                                </a>
                            @endif
                        </div>

                        <p class="ed-sidebar-note">
                            @if($isFree)
                                Event ini gratis. Setelah mengisi formulir pendaftaran, akun peserta seminar Anda langsung aktif dan otomatis masuk ke Dashboard.
                            @else
                                Setelah mengisi formulir &amp; mengunggah bukti pembayaran, akun peserta seminar Anda langsung aktif dan otomatis masuk ke Dashboard.
                            @endif
                        </p>
                    </div>
                </aside>
            </div>

            @if(isset($otherEvents) && $otherEvents->isNotEmpty())
                <section class="ed-other-section">
                    <h2 class="ed-other-heading">Event &amp; Seminar Lainnya</h2>
                    <div class="ed-other-grid">
                        @foreach($otherEvents as $other)
                            <a href="{{ route('seminar.event.show', $other->slug) }}" class="ed-other-card">
                                <div class="ed-other-media">
                                    @if($other->banner_url)
                                        <img src="{{ $other->banner_url }}" alt="{{ $other->name }}" loading="lazy">
                                    @else
                                        <i class="fas fa-microphone-alt" style="font-size: 30px; opacity: 0.8;"></i>
                                    @endif
                                </div>
                                <div class="ed-other-body">
                                    <span class="ed-other-tag">{{ $other->event_type ?: 'Seminar' }} &bull; {{ $other->formatted_price }}</span>
                                    <h3 class="ed-other-title">{{ $other->name }}</h3>
                                    <p class="ed-other-meta">
                                        {{ $other->event_date ? $other->event_date->format('d M Y') : 'Fleksibel' }}
                                        @if($other->location)
                                            &bull; {{ $other->location }}
                                        @endif
                                    </p>
                                </div>
                            </a>
                        @endforeach
                    </div>
                </section>
            @endif
        </div>
    </main>

    @if($event->banner_url)
        <div id="posterLightbox" class="ed-lightbox" onclick="if (event.target === this) closePosterLightbox()">
            <button type="button" class="ed-lightbox-close" onclick="closePosterLightbox()" aria-label="Tutup">&times;</button>
            <img src="{{ $event->banner_url }}" alt="Poster {{ $event->name }}">
        </div>
    @endif

    @push('scripts')
    <script>
        function openPosterLightbox() {
            const lb = document.getElementById('posterLightbox');
            if (lb) lb.classList.add('is-open');
        }
        function closePosterLightbox() {
            const lb = document.getElementById('posterLightbox');
            if (lb) lb.classList.remove('is-open');
        }
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') closePosterLightbox();
        });
    </script>
    @endpush
</x-layout>
