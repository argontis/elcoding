<x-layout title="Event & Webinar - Elcoding Academy">
@push('preload')
<link rel="preload" as="image" href="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1920&q=80">
@endpush

@push('styles')
<link rel='stylesheet' id='elementor-post-11887-css' href='{{ asset("css/post-11887.css?v=3") }}' media='all' />
<style>

    body { font-family: 'Plus Jakarta Sans', sans-serif; background-color: #f8fafc; }
    
    /* Events Section */
    .events-section {
        padding: 60px 20px 100px 20px;
        background-color: #f8fafc;
    }
    .events-container {
        max-width: 1200px;
        margin: 0 auto;
    }

    /* Filters */
    .filter-bar {
        display: flex;
        justify-content: center;
        flex-wrap: wrap;
        gap: 10px;
        background: #ffffff;
        padding: 15px 30px;
        border-radius: 50px;
        box-shadow: 0 4px 15px rgba(0,0,0,0.03);
        margin-bottom: 50px;
        max-width: fit-content;
        margin-left: auto;
        margin-right: auto;
    }
    .filter-btn {
        background: transparent;
        border: none;
        padding: 10px 20px;
        border-radius: 30px;
        font-weight: 600;
        font-size: 14px;
        color: #4B5563;
        cursor: pointer;
        transition: all 0.3s ease;
    }
    .filter-btn:hover {
        color: #005a96;
    }
    .filter-btn.active {
        background: #005a96;
        color: #ffffff;
    }
    
    .filter-select {
        padding: 10px 15px;
        border-radius: 8px;
        border: 1px solid #e2e8f0;
        font-family: inherit;
        font-size: 14px;
        font-weight: 600;
        color: #4B5563;
        outline: none;
        cursor: pointer;
        background-color: #f8fafc;
    }
    .filter-select:focus {
        border-color: #005a96;
    }

    /* Grid */
    .events-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 30px;
    }

    /* Card */
    .program-card {
        border-radius: 12px;
        box-shadow: 0 4px 20px rgba(0,0,0,0.05);
        overflow: hidden;
        display: flex;
        flex-direction: column;
        transition: transform 0.3s ease;
        position: relative;
        background: #ffffff;
    }
    .program-card.card-theme-1 { background-color: #F4F7FE; }
    .program-card.card-theme-2 { background-color: #F4F7FE; }
    .program-card.card-theme-3 { background-color: #F4F7FE; }
    .program-card:hover { transform: translateY(-5px); }
    
    .program-card-header {
        background-size: cover;
        background-position: center;
        height: 180px;
        position: relative;
    }
    .program-badge {
            position: absolute;
            top: 15px; 
            left: 0;
            background: #8B5CF6;
            color: #fff;
            font-size: 12px;
            font-weight: 700;
            padding: 6px 14px;
            border-radius: 0 16px 16px 0;
            display: flex;
            align-items: center;
            gap: 6px;
            box-shadow: 0 4px 15px rgba(139, 92, 246, 0.4);
            z-index: 2;
            text-transform: uppercase;
        }
        .program-badge.badge-terlaris {
            background: #EF4444;
            box-shadow: 0 4px 15px rgba(239, 68, 68, 0.4);
        }
        .program-badge.badge-unggulan, .program-badge.badge-recommended {
            background: #10B981;
            box-shadow: 0 4px 15px rgba(16, 185, 129, 0.4);
        }
        .program-badge.badge-upcoming {
            background: #F59E0B;
            box-shadow: 0 4px 15px rgba(245, 158, 11, 0.4);
        }
        .program-badge.badge-special {
            background: #EC4899;
            box-shadow: 0 4px 15px rgba(236, 72, 153, 0.4);
        }
    
    .program-badge.badge-handson { background: #3B82F6; box-shadow: 0 4px 15px rgba(59, 130, 246, 0.4); }
        .program-badge.badge-design { background: #6366F1; box-shadow: 0 4px 15px rgba(99, 102, 241, 0.4); }
        .program-badge.badge-crash { background: #14B8A6; box-shadow: 0 4px 15px rgba(20, 184, 166, 0.4); }
        
        .program-header-info {
        text-align: center;
        margin-bottom: 30px;
    }
    .program-title {
        font-size: 18px !important;
        font-weight: 700;
        color: #4B5563;
        margin: 0 0 8px 0;
        line-height: 1.4;
    }
    .start-from {
        font-size: 16px;
        font-weight: 600;
        display: block;
        margin-bottom: 5px;
    }
    .start-from.text-theme-1 { color: #132252; }
    .start-from.text-theme-2 { color: #132252; }
    .start-from.text-theme-3 { color: #132252; }
    
    .price-value {
        font-size: 32px !important;
        font-weight: 800;
        color: #1F2937;
        line-height: 1;
    }

    .program-card-body {
        flex-grow: 1;
        padding: 30px 20px 0 20px;
    }
    
    .program-card-footer {
        padding: 30px 10px 0 10px;
        display: flex;
        justify-content: center;
    }
    .program-btn {
        display: inline-block;
        text-align: center;
        font-weight: 600;
        font-size: 15px;
        padding: 12px 30px;
        border-radius: 30px;
        text-decoration: none;
        transition: all 0.3s ease;
        border: none;
        margin-bottom: 30px;
    }
    .program-btn.btn-theme-1 { background: #132252; color: #ffffff !important; }
    .program-btn.btn-theme-1:hover { background: #0c1638; transform: translateY(-2px); }
    .program-btn.btn-theme-2 { background: #132252; color: #ffffff !important; }
    .program-btn.btn-theme-2:hover { background: #0c1638; transform: translateY(-2px); }
    .program-btn.btn-theme-3 { background: #132252; color: #ffffff !important; }
    .program-btn.btn-theme-3:hover { background: #0c1638; transform: translateY(-2px); }
    
    /* Responsive */
    @media (max-width: 1024px) {
        .events-grid { grid-template-columns: repeat(2, 1fr); }
    }
    @media (max-width: 768px) {
        .events-grid { grid-template-columns: 1fr; }
        .filter-bar { border-radius: 12px; padding: 10px; }
        .filter-btn { width: 100%; text-align: center; border-radius: 8px; }
    }

    /* Seminar & Event Showcase (Pure CSS, no Tailwind dependency) */
    .seminar-showcase {
        padding: 64px 20px 56px;
        background: linear-gradient(180deg, #ffffff 0%, #f8fafc 100%);
        border-bottom: 1px solid #e2e8f0;
    }
    .seminar-section-head {
        text-align: center;
        max-width: 740px;
        margin: 0 auto 32px;
    }
    .seminar-section-tag {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 6px 14px;
        border-radius: 999px;
        background: #eff6ff;
        color: #1d4ed8;
        font-size: 12px;
        font-weight: 700;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        border: 1px solid #dbeafe;
    }
    .seminar-section-title {
        font-size: 32px;
        font-weight: 800;
        color: #0f172a;
        margin: 14px 0 10px;
        line-height: 1.2;
    }
    .seminar-section-sub {
        font-size: 15px;
        color: #475569;
        line-height: 1.6;
        margin: 0;
    }

    /* 4-Step Flow Strip */
    .flow-steps-bar {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 14px;
        background: #ffffff;
        border: 1px solid #e2e8f0;
        border-radius: 18px;
        padding: 18px 22px;
        box-shadow: 0 8px 24px rgba(15, 23, 42, 0.04);
        margin-bottom: 36px;
    }
    .flow-step-item {
        display: flex;
        align-items: center;
        gap: 12px;
        position: relative;
        padding-right: 14px;
    }
    .flow-step-item:not(:last-child)::after {
        content: "\f054";
        font-family: "Font Awesome 6 Free";
        font-weight: 900;
        font-size: 11px;
        color: #94a3b8;
        position: absolute;
        right: 0;
        top: 50%;
        transform: translateY(-50%);
    }
    .flow-step-num {
        width: 34px;
        height: 34px;
        border-radius: 50%;
        background: #132252;
        color: #ffffff;
        font-size: 13px;
        font-weight: 800;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
    }
    .flow-step-text strong {
        display: block;
        font-size: 13px;
        font-weight: 700;
        color: #0f172a;
        line-height: 1.3;
    }
    .flow-step-text span {
        display: block;
        font-size: 11px;
        color: #64748b;
        margin-top: 2px;
        line-height: 1.35;
    }

    /* Seminar Filter Bar */
    .seminar-type-filters {
        display: flex;
        justify-content: center;
        flex-wrap: wrap;
        gap: 8px;
        margin-bottom: 30px;
    }
    .seminar-filter-pill {
        border: 1px solid #e2e8f0;
        background: #ffffff;
        color: #475569;
        font-size: 13px;
        font-weight: 600;
        padding: 8px 18px;
        border-radius: 999px;
        cursor: pointer;
        transition: all 0.2s ease;
        font-family: inherit;
    }
    .seminar-filter-pill:hover {
        border-color: #132252;
        color: #132252;
    }
    .seminar-filter-pill.active {
        background: #132252;
        border-color: #132252;
        color: #ffffff;
        box-shadow: 0 4px 12px rgba(19, 34, 82, 0.22);
    }

    /* Seminar Cards Grid */
    .seminar-events-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 28px;
    }
    .seminar-event-card {
        background: #ffffff;
        border: 1px solid #e2e8f0;
        border-radius: 18px;
        overflow: hidden;
        display: flex;
        flex-direction: column;
        box-shadow: 0 8px 28px rgba(15, 23, 42, 0.06);
        transition: transform 0.25s ease, box-shadow 0.25s ease;
    }
    .seminar-event-card:hover {
        transform: translateY(-5px);
        box-shadow: 0 18px 36px rgba(15, 23, 42, 0.1);
    }
    .seminar-card-media {
        position: relative;
        height: 210px;
        background: linear-gradient(135deg, #0f172a 0%, #132252 60%, #1d4ed8 100%);
        overflow: hidden;
    }
    .seminar-card-media img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
    }
    .seminar-card-fallback {
        width: 100%;
        height: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        padding: 20px;
        text-align: center;
        color: rgba(255, 255, 255, 0.9);
    }
    .seminar-card-fallback i {
        font-size: 36px;
        margin-bottom: 10px;
        color: #93c5fd;
    }
    .seminar-card-fallback span {
        font-size: 13px;
        font-weight: 700;
        letter-spacing: 0.04em;
        text-transform: uppercase;
        color: #e2e8f0;
    }
    .seminar-card-badges {
        position: absolute;
        top: 14px;
        left: 14px;
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        z-index: 2;
    }
    .seminar-type-badge {
        padding: 5px 11px;
        border-radius: 999px;
        font-size: 11px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        background: rgba(15, 23, 42, 0.85);
        color: #ffffff;
        backdrop-filter: blur(6px);
    }
    .seminar-format-badge {
        padding: 5px 10px;
        border-radius: 999px;
        font-size: 11px;
        font-weight: 700;
        background: rgba(255, 255, 255, 0.92);
        color: #132252;
    }
    .seminar-price-pill {
        position: absolute;
        top: 14px;
        right: 14px;
        padding: 6px 12px;
        border-radius: 999px;
        font-size: 12px;
        font-weight: 800;
        z-index: 2;
        box-shadow: 0 4px 12px rgba(15, 23, 42, 0.2);
    }
    .seminar-price-pill.is-free {
        background: #10b981;
        color: #ffffff;
    }
    .seminar-price-pill.is-paid {
        background: #132252;
        color: #ffffff;
    }
    .seminar-card-body {
        padding: 22px 22px 14px;
        flex: 1;
        display: flex;
        flex-direction: column;
    }
    .seminar-card-title {
        font-size: 18px;
        font-weight: 800;
        color: #0f172a;
        margin: 0 0 8px;
        line-height: 1.35;
    }
    .seminar-card-desc {
        font-size: 13.5px;
        color: #64748b;
        line-height: 1.55;
        margin: 0 0 16px;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
    }
    .seminar-meta-list {
        list-style: none;
        margin: 0;
        padding: 14px 0 0;
        border-top: 1px solid #f1f5f9;
        display: flex;
        flex-direction: column;
        gap: 8px;
        font-size: 13px;
        color: #475569;
    }
    .seminar-meta-list li {
        display: flex;
        align-items: flex-start;
        gap: 9px;
        line-height: 1.4;
    }
    .seminar-meta-list i {
        color: #2563eb;
        width: 15px;
        text-align: center;
        margin-top: 2px;
        flex-shrink: 0;
    }
    .seminar-price-row {
        margin-top: auto;
        padding-top: 14px;
        display: flex;
        align-items: baseline;
        gap: 8px;
    }
    .seminar-price-main {
        font-size: 20px;
        font-weight: 800;
        color: #0f172a;
    }
    .seminar-price-main.is-free {
        color: #059669;
    }
    .seminar-price-strike {
        font-size: 13px;
        color: #94a3b8;
        text-decoration: line-through;
    }
    .seminar-card-footer {
        padding: 0 22px 22px;
        display: flex;
        align-items: center;
        gap: 10px;
    }
    .seminar-cta-btn {
        flex: 1;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        padding: 12px 18px;
        border-radius: 12px;
        background: #132252;
        color: #ffffff !important;
        font-size: 14px;
        font-weight: 700;
        text-decoration: none;
        transition: background 0.2s ease, transform 0.2s ease;
    }
    .seminar-cta-btn:hover {
        background: #1d4ed8;
        transform: translateY(-1px);
    }
    .seminar-ig-btn {
        width: 44px;
        height: 44px;
        border-radius: 12px;
        background: linear-gradient(135deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%);
        color: #ffffff !important;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        font-size: 18px;
        text-decoration: none;
        flex-shrink: 0;
        transition: opacity 0.2s ease, transform 0.2s ease;
    }
    .seminar-ig-btn:hover {
        opacity: 0.9;
        transform: translateY(-1px);
    }
    .catalog-section-heading {
        text-align: center;
        max-width: 680px;
        margin: 0 auto 30px;
    }
    .catalog-section-heading h2 {
        font-size: 28px;
        font-weight: 800;
        color: #0f172a;
        margin: 0 0 8px;
    }
    .catalog-section-heading p {
        font-size: 14.5px;
        color: #64748b;
        margin: 0;
    }

    @media (max-width: 1024px) {
        .flow-steps-bar { grid-template-columns: repeat(2, 1fr); }
        .flow-step-item:nth-child(2)::after { display: none; }
        .seminar-events-grid { grid-template-columns: repeat(2, 1fr); }
    }
    @media (max-width: 768px) {
        .seminar-section-title { font-size: 26px; }
        .flow-steps-bar { grid-template-columns: 1fr; padding: 16px; }
        .flow-step-item { padding-right: 0; }
        .flow-step-item::after { display: none !important; }
        .seminar-events-grid { grid-template-columns: 1fr; }
    }
</style>
@endpush

<!-- Hero Section -->
<section class="ve-page-hero" style="background-image:url('https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1920&q=80');">
    <div class="ve-page-hero-overlay"></div>
    <div class="container ve-page-hero-content">
        <span class="ve-section-tag">Elcoding Academy</span>
        <h1>Event & <span>Webinar</span></h1>
        <nav aria-label="breadcrumb">
            <ol class="ve-breadcrumb">
                <li><a href="{{ url('/') }}">Home</a></li>
                <li class="active">Event & Webinar</li>
            </ol>
        </nav>
    </div>
</section>

@if($seminarEvents->isNotEmpty())
<section class="seminar-showcase">
    <div class="events-container">
        <div class="seminar-section-head">
            <span class="seminar-section-tag"><i class="fas fa-bolt"></i> Pendaftaran Terbuka</span>
            <h2 class="seminar-section-title">Seminar &amp; Event Elcoding</h2>
            <p class="seminar-section-sub">Pilih acara yang ingin Anda ikuti, pelajari detail materi dan pembicaranya, konsultasi atau lakukan pembayaran via WhatsApp, lalu daftar dengan mengunggah bukti bayar.</p>
        </div>

        <div class="flow-steps-bar">
            <div class="flow-step-item">
                <div class="flow-step-num">1</div>
                <div class="flow-step-text">
                    <strong>Lihat Detail Event</strong>
                    <span>Cek poster, jadwal, materi &amp; IG</span>
                </div>
            </div>
            <div class="flow-step-item">
                <div class="flow-step-num">2</div>
                <div class="flow-step-text">
                    <strong>Gratis / Berbayar</strong>
                    <span>Gratis: langsung daftar &bull; Berbayar: tanya admin WA</span>
                </div>
            </div>
            <div class="flow-step-item">
                <div class="flow-step-num">3</div>
                <div class="flow-step-text">
                    <strong>Isi Form ( &amp; Bukti Jika Berbayar )</strong>
                    <span>Event gratis langsung aktif tanpa upload bukti</span>
                </div>
            </div>
            <div class="flow-step-item">
                <div class="flow-step-num">4</div>
                <div class="flow-step-text">
                    <strong>Otomatis Masuk Portal</strong>
                    <span>Akun peserta aktif &amp; langsung login</span>
                </div>
            </div>
        </div>

        @php
            $seminarTypes = $seminarEvents->pluck('event_type')->filter()->unique()->values();
        @endphp
        @if($seminarTypes->count() > 1)
            <div class="seminar-type-filters" id="seminarTypeFilters">
                <button type="button" class="seminar-filter-pill active" data-seminar-type="all">Semua Event</button>
                @foreach($seminarTypes as $sType)
                    <button type="button" class="seminar-filter-pill" data-seminar-type="{{ strtolower($sType) }}">{{ $sType }}</button>
                @endforeach
            </div>
        @endif

        <div class="seminar-events-grid" id="seminarEventsGrid">
            @foreach($seminarEvents as $seminarEvent)
                @php
                    $isFree = (int) ($seminarEvent->price ?? 0) <= 0;
                    $eventTypeLabel = $seminarEvent->event_type ?: 'Seminar';
                @endphp
                <article class="seminar-event-card" data-seminar-type="{{ strtolower($eventTypeLabel) }}">
                    <div class="seminar-card-media">
                        @if($seminarEvent->banner_url)
                            <img src="{{ $seminarEvent->banner_url }}" alt="{{ $seminarEvent->name }}" loading="lazy">
                        @else
                            <div class="seminar-card-fallback">
                                <i class="fas fa-microphone-alt"></i>
                                <span>{{ $eventTypeLabel }} &bull; {{ $seminarEvent->format ?: 'Online' }}</span>
                            </div>
                        @endif

                        <div class="seminar-card-badges">
                            <span class="seminar-type-badge">{{ $eventTypeLabel }}</span>
                            @if($seminarEvent->format)
                                <span class="seminar-format-badge">{{ $seminarEvent->format }}</span>
                            @endif
                        </div>

                        <span class="seminar-price-pill {{ $isFree ? 'is-free' : 'is-paid' }}">
                            {{ $seminarEvent->formatted_price }}
                        </span>
                    </div>

                    <div class="seminar-card-body">
                        <h3 class="seminar-card-title">{{ $seminarEvent->name }}</h3>
                        <p class="seminar-card-desc">
                            {{ $seminarEvent->description ?: 'Pelajari materi terbaru langsung bersama praktisi Elcoding Academy.' }}
                        </p>

                        <ul class="seminar-meta-list">
                            <li>
                                <i class="far fa-calendar-alt"></i>
                                <span>
                                    {{ $seminarEvent->event_date ? $seminarEvent->event_date->format('d M Y') : 'Jadwal Fleksibel' }}
                                    @if($seminarEvent->event_time)
                                        &bull; {{ $seminarEvent->event_time }}
                                    @endif
                                </span>
                            </li>
                            @if($seminarEvent->location)
                                <li>
                                    <i class="fas fa-map-marker-alt"></i>
                                    <span>{{ $seminarEvent->location }}</span>
                                </li>
                            @endif
                            @if($seminarEvent->speaker_name)
                                <li>
                                    <i class="fas fa-user-tie"></i>
                                    <span>{{ $seminarEvent->speaker_name }}</span>
                                </li>
                            @endif
                            @if($seminarEvent->quota)
                                <li>
                                    <i class="fas fa-users"></i>
                                    <span>Kuota: {{ $seminarEvent->profiles_count }} / {{ $seminarEvent->quota }} peserta</span>
                                </li>
                            @endif
                        </ul>

                        <div class="seminar-price-row">
                            <span class="seminar-price-main {{ $isFree ? 'is-free' : '' }}">{{ $seminarEvent->formatted_price }}</span>
                            @if($seminarEvent->formatted_original_price)
                                <span class="seminar-price-strike">{{ $seminarEvent->formatted_original_price }}</span>
                            @endif
                        </div>
                    </div>

                    <div class="seminar-card-footer">
                        <a href="{{ route('seminar.event.show', $seminarEvent->slug) }}" class="seminar-cta-btn">
                            <span>Lihat Detail &amp; Daftar</span>
                            <i class="fas fa-arrow-right"></i>
                        </a>
                        @if($seminarEvent->instagram_url)
                            <a href="{{ $seminarEvent->instagram_url }}"
                               target="_blank"
                               rel="noopener noreferrer"
                               class="seminar-ig-btn"
                               title="Lihat di Instagram"
                               aria-label="Instagram {{ $seminarEvent->name }}">
                                <i class="fab fa-instagram"></i>
                            </a>
                        @endif
                    </div>
                </article>
            @endforeach
        </div>
    </div>
</section>
@endif

<?php
$events = [
    [
        'category' => 'bootcamp',
        'category_label' => 'Bootcamp Intensif',
        'date' => 'flexible',
        'badge_icon' => 'fas fa-star',
        'badge_text' => 'RECOMMENDED',
        'meta_text1' => '12 Minggu Pembelajaran',
        'meta_text2' => '19:30 WIB',
        'title' => 'AI & Machine Learning Essentials',
        'price_label' => 'TIKET MASUK',
        'price' => 'Gratis / Free',
        'price_strike' => '',
        'link' => url('/silabus?type=webinar&item=ai-engineer'),
        'btn_text' => 'Daftar Webinar',
        'image' => asset('gambar/webinar/webinar-ai.jpg'),
    ],
    [
        'category' => 'webinar',
        'category_label' => 'Webinar Tech',
        'date' => '2026-09',
        'badge_icon' => 'fas fa-cloud',
        'badge_text' => 'UPCOMING',
        'meta_text1' => '05 Sep 2026',
        'meta_text2' => '19:30 WIB',
        'title' => 'Modern Cloud & Microservices',
        'price_label' => 'TIKET MASUK',
        'price' => 'Gratis / Free',
        'price_strike' => '',
        'link' => url('/silabus?type=webinar&item=cloud-backend'),
        'btn_text' => 'Daftar Webinar',
        'image' => asset('gambar/webinar/webinar-cloud.jpg'),
    ],
    [
        'category' => 'webinar',
        'category_label' => 'Webinar Tech',
        'date' => '2026-09',
        'badge_icon' => 'fas fa-shield-alt',
        'badge_text' => 'SPECIAL SESSION',
        'meta_text1' => '12 Sep 2026',
        'meta_text2' => '19:30 WIB',
        'title' => 'Cybersecurity Fundamentals',
        'price_label' => 'TIKET MASUK',
        'price' => 'Gratis / Free',
        'price_strike' => '',
        'link' => url('/silabus?type=webinar&item=web-security'),
        'btn_text' => 'Daftar Webinar',
        'image' => asset('gambar/webinar/webinar-security.jpg'),
    ],
    [
        'category' => 'workshop',
        'category_label' => 'Workshop Online',
        'date' => 'flexible',
        'badge_icon' => 'fas fa-tools',
        'badge_text' => 'HANDS-ON',
        'meta_text1' => '2 Hari Intensif',
        'meta_text2' => '',
        'title' => 'Web App Production-Ready dgn Next.js 15 & Prisma',
        'price_label' => 'INVESTASI',
        'price' => 'Rp 199.000',
        'price_strike' => 'Rp 500.000',
        'link' => url('/silabus?type=workshop&item=nextjs'),
        'btn_text' => 'Daftar Workshop',
        'image' => asset('gambar/workshop/workshop-nextjs.jpg'),
    ],
    [
        'category' => 'workshop',
        'category_label' => 'Workshop Online',
        'date' => 'flexible',
        'badge_icon' => 'fas fa-paint-brush',
        'badge_text' => 'DESIGN SPRINT',
        'meta_text1' => '1 Hari Full (Sabtu)',
        'meta_text2' => '',
        'title' => 'Membuat Scalable Design System di Figma',
        'price_label' => 'INVESTASI',
        'price' => 'Rp 149.000',
        'price_strike' => 'Rp 450.000',
        'link' => url('/silabus?type=workshop&item=figma'),
        'btn_text' => 'Daftar Workshop',
        'image' => asset('gambar/workshop/workshop-figma.jpg'),
    ],
    [
        'category' => 'workshop',
        'category_label' => 'Workshop Online',
        'date' => 'flexible',
        'badge_icon' => 'fas fa-rocket',
        'badge_text' => 'CRASH COURSE',
        'meta_text1' => '2 Hari (Sabtu-Minggu)',
        'meta_text2' => '',
        'title' => 'Automasi Deployment App Menggunakan Docker',
        'price_label' => 'INVESTASI',
        'price' => 'Rp 249.000',
        'price_strike' => 'Rp 550.000',
        'link' => url('/silabus?type=workshop&item=devops'),
        'btn_text' => 'Daftar Workshop',
        'image' => asset('gambar/workshop/workshop-devops.jpg'),
    ],
    [
        'category' => 'webinar',
        'category_label' => 'Webinar Tech',
        'date' => '2026-10',
        'badge_icon' => 'fas fa-star',
        'badge_text' => 'SPECIAL',
        'meta_text1' => '10 Okt 2026',
        'meta_text2' => '09:00 - 11:00 WIB',
        'title' => 'Seminar Coding: From Zero to Coder',
        'price_label' => 'TIKET MASUK',
        'price' => 'Rp 49.000',
        'price_strike' => 'Rp 79.000',
        'link' => url('/silabus?type=webinar&item=seminar-coding'),
        'btn_text' => 'Daftar Webinar',
        'image' => asset('gambar/webinar/seminar-coding.jpg'),
    ],
];
?>
<section class="events-section">
    <div class="events-container">
        <div class="catalog-section-heading">
            <h2>Katalog Program Webinar &amp; Workshop</h2>
            <p>Jelajahi program belajar terstruktur lainnya di Elcoding Academy.</p>
        </div>
        
        <!-- Filters -->
        <div class="filter-bar" id="dynamicFilterBar">
            <button class="filter-btn active" data-filter="all">Semua Kategori</button>
            <!-- Button kategori lainnya akan dibuat secara otomatis oleh Javascript -->
            
            <div style="margin-left: 10px; padding-left: 10px; border-left: 2px solid #e2e8f0; display: flex; align-items: center;">
                <select id="dateFilter" class="filter-select">
                    <option value="all">Semua Waktu</option>
                    <option value="2026-08">Agustus 2026</option>
                    <option value="2026-09">September 2026</option>
                    <option value="2026-10">Oktober 2026</option>
                    <option value="flexible">Waktu Fleksibel</option>
                </select>
            </div>
        </div>

        <!-- Grid -->
        <div class="events-grid" id="eventsGrid">

            @foreach($events as $event)
            @php
                $themes = ['theme-1', 'theme-2', 'theme-3'];
                $theme = $themes[$loop->index % 3];
                $bgClass = 'card-' . $theme;
                $btnClass = 'btn-' . $theme;
                $textClass = 'text-' . $theme;
            @endphp
            <div class="program-card {{ $bgClass }} event-card" data-category="{{ $event['category'] }}" data-category-label="{{ $event['category_label'] }}" data-date="{{ $event['date'] }}" data-aos="fade-up" data-aos-delay="{{ ($loop->index % 3 + 1) * 100 }}">
                <div class="program-card-header" style="background-image: url('{{ $event['image'] ?? asset('gambar/aset/ilustrasi-belajar.jpg') }}');">
                    @php
                            $badgeText = strtolower(trim($event['badge_text']));
                            $badgeClass = 'badge-special'; // Default color
                            $badgeIcon = 'fa-star'; // Default icon
                            
                            // Status Badges
                            if (str_contains($badgeText, 'terlaris') || str_contains($badgeText, 'populer')) { $badgeClass = 'badge-terlaris'; $badgeIcon = 'fa-fire'; }
                            elseif (str_contains($badgeText, 'unggulan') || str_contains($badgeText, 'recommended') || str_contains($badgeText, 'rekomendasi')) { $badgeClass = 'badge-unggulan'; $badgeIcon = 'fa-thumbs-up'; }
                            elseif (str_contains($badgeText, 'upcoming') || str_contains($badgeText, 'baru')) { $badgeClass = 'badge-upcoming'; $badgeIcon = 'fa-clock'; }
                            elseif (str_contains($badgeText, 'special') || str_contains($badgeText, 'promo') || str_contains($badgeText, 'diskon')) { $badgeClass = 'badge-special'; $badgeIcon = 'fa-gem'; }
                            
                            // Category Badges (Layanan & Programs)
                            elseif (str_contains($badgeText, 'website') || str_contains($badgeText, 'web')) { $badgeClass = 'badge-handson'; $badgeIcon = 'fa-globe'; }
                            elseif (str_contains($badgeText, 'hosting') || str_contains($badgeText, 'server')) { $badgeClass = 'badge-design'; $badgeIcon = 'fa-server'; }
                            elseif (str_contains($badgeText, 'perpustakaan') || str_contains($badgeText, 'digital')) { $badgeClass = 'badge-crash'; $badgeIcon = 'fa-book-reader'; }
                            elseif (str_contains($badgeText, 'aplikasi') || str_contains($badgeText, 'app')) { $badgeClass = 'badge-upcoming'; $badgeIcon = 'fa-mobile-alt'; }
                            elseif (str_contains($badgeText, 'sistem') || str_contains($badgeText, 'informasi')) { $badgeClass = 'badge-unggulan'; $badgeIcon = 'fa-cogs'; }
                            
                            // Fallbacks for specific course types
                            elseif (str_contains($badgeText, 'hands-on') || str_contains($badgeText, 'praktek')) { $badgeClass = 'badge-handson'; $badgeIcon = 'fa-laptop-code'; }
                            elseif (str_contains($badgeText, 'design') || str_contains($badgeText, 'desain')) { $badgeClass = 'badge-design'; $badgeIcon = 'fa-paint-brush'; }
                            elseif (str_contains($badgeText, 'crash') || str_contains($badgeText, 'kilat')) { $badgeClass = 'badge-crash'; $badgeIcon = 'fa-rocket'; }
                        @endphp
                        @if($event['badge_text'])
                        <div class="program-badge {{ $badgeClass }}"><i class="fas {{ $badgeIcon }}"></i> {{ $event['badge_text'] }}</div>
                        @endif
                </div>
                <div class="program-card-body">
                    <div class="program-header-info">
                        <h2 class="program-title">{!! nl2br(e($event['title'])) !!}</h2>
                        <span class="start-from {{ $textClass }}">{{ $event['price_label'] }}</span>
                        <div class="price-value">{{ $event['price'] }} 
                            @if($event['price_strike'])
                            <span style="font-size: 14px; font-weight: normal; text-decoration: line-through; color: #9ca3af;">{{ $event['price_strike'] }}</span>
                            @endif
                        </div>
                    </div>
                    
                    <div class="program-features-content">
                        <p style="color: #4B5563; font-size: 14px; line-height: 1.6; margin-top: 15px; text-align: center;">
                            <i class="far fa-calendar-alt"></i> {{ $event['meta_text1'] }}
                            @if($event['meta_text2'])
                            <br><span style="font-size: 12px; margin-top: 5px; display: block;">{{ $event['meta_text2'] }}</span>
                            @endif
                        </p>
                    </div>
                </div>
                <div class="program-card-footer">
                    <a href="{{ $event['link'] }}" class="program-btn {{ $btnClass }}">{{ $event['btn_text'] }}</a>
                </div>
            </div>
            @endforeach
</div>
    </div>
</section>

@push('scripts')
<script>
document.addEventListener('DOMContentLoaded', function() {
    const filterBar = document.getElementById('dynamicFilterBar');
    const eventCards = document.querySelectorAll('.event-card');
    
    // 1. Ekstrak kategori unik dari class card
    const categories = new Map();
    eventCards.forEach(card => {
        const cat = card.getAttribute('data-category');
        let label = card.getAttribute('data-category-label');
        
        if (cat && !categories.has(cat)) {
            // Jika tidak ada data-category-label, buat default label yang rapi (Title Case)
            if (!label) {
                label = cat.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
            }
            categories.set(cat, label);
        }
    });

    // 2. Buat tombol filter secara dinamis
    categories.forEach((label, cat) => {
        const btn = document.createElement('button');
        btn.className = 'filter-btn';
        btn.setAttribute('data-filter', cat);
        btn.textContent = label;
        filterBar.appendChild(btn);
    });

    // 3. Setup event listener untuk tombol filter kategori
    const filterBtns = document.querySelectorAll('.filter-btn');
    const dateFilter = document.getElementById('dateFilter');
    
    function filterEvents() {
        const activeCategory = document.querySelector('.filter-btn.active').getAttribute('data-filter');
        const activeDate = dateFilter.value;

        eventCards.forEach(card => {
            const cardCat = card.getAttribute('data-category');
            const cardDate = card.getAttribute('data-date');
            
            const matchCategory = (activeCategory === 'all' || cardCat === activeCategory);
            const matchDate = (activeDate === 'all' || cardDate === activeDate);
            
            if (matchCategory && matchDate) {
                card.style.display = 'flex';
            } else {
                card.style.display = 'none';
            }
        });
    }

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            filterEvents();
        });
    });
    
    dateFilter.addEventListener('change', filterEvents);

    // 4. Filter tipe untuk Seminar & Event dinamis
    const seminarFilterBtns = document.querySelectorAll('.seminar-filter-pill');
    const seminarCards = document.querySelectorAll('.seminar-event-card');
    seminarFilterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            seminarFilterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const selectedType = btn.getAttribute('data-seminar-type');
            seminarCards.forEach(card => {
                const cardType = card.getAttribute('data-seminar-type');
                card.style.display = (selectedType === 'all' || cardType === selectedType) ? 'flex' : 'none';
            });
        });
    });
});
</script>
@endpush

</x-layout>
