<x-layout title="Elcoding Academy - Belajar Skill Digital untuk Masa Depan">
@push('preload')
<link rel="preload" as="image" href="{{ asset('assets/wp-content/uploads/2023/01/ikon-1.svg') }}">
@endpush

@push('styles')
<link href="https://unpkg.com/aos@2.3.1/dist/aos.css" rel="stylesheet">
<style>
    :root {
        --elc-primary: #4B6BF5;
        --elc-primary-dark: #3554E0;
        --elc-primary-soft: #EEF2FF;
        --elc-accent: #7C3AED;
        --elc-dark: #0B1120;
        --elc-dark-card: #131C31;
        --elc-surface: #F8FAFC;
        --elc-border: #E2E8F0;
        --elc-ink: #0F172A;
        --elc-muted: #475569;
        --elc-subtle: #64748B;
        --elc-radius-card: 20px;
        --elc-radius-ctrl: 12px;
        --elc-radius-pill: 999px;
        --elc-ease: cubic-bezier(0.22, 1, 0.36, 1);
    }

    /* Header compatibility overrides for transparent hero state */
    header.custom-header.transparent-header:not(.scrolled) .header-logo a {
        background: rgba(255, 255, 255, 0.94);
        padding: 6px 14px;
        border-radius: 10px;
        box-shadow: 0 4px 16px rgba(0, 0, 0, 0.16);
        transition: all 0.3s var(--elc-ease);
    }

    header.custom-header.transparent-header.scrolled {
        background: rgba(255, 255, 255, 0.92);
        backdrop-filter: blur(12px);
        -webkit-backdrop-filter: blur(12px);
        border-bottom: 1px solid rgba(226, 232, 240, 0.8);
        box-shadow: 0 4px 20px rgba(15, 23, 42, 0.06);
    }

    header.custom-header.transparent-header.scrolled .header-logo a {
        background: transparent;
        padding: 0;
        box-shadow: none;
    }

    /* Scoped Base */
    .elc-landing {
        font-family: 'Plus Jakarta Sans', sans-serif;
        color: var(--elc-ink);
        background-color: #ffffff;
        line-height: 1.6;
        overflow-x: clip;
    }

    .elc-landing *,
    .elc-landing *::before,
    .elc-landing *::after {
        box-sizing: border-box;
    }

    .elc-container {
        width: 100%;
        max-width: 1240px;
        margin: 0 auto;
        padding: 0 24px;
    }

    /* Shared Typography & Controls */
    .elc-badge {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        padding: 6px 16px;
        border-radius: var(--elc-radius-pill);
        background-color: var(--elc-primary-soft);
        color: var(--elc-primary);
        font-size: 12px;
        font-weight: 700;
        letter-spacing: 0.6px;
        text-transform: uppercase;
        margin-bottom: 16px;
        border: 1px solid rgba(75, 107, 245, 0.16);
    }

    .elc-section-head {
        margin-bottom: 48px;
    }

    .elc-section-head.is-center {
        text-align: center;
        max-width: 680px;
        margin-left: auto;
        margin-right: auto;
    }

    .elc-section-title {
        font-size: clamp(28px, 3.2vw, 40px);
        font-weight: 800;
        color: var(--elc-ink);
        line-height: 1.2;
        letter-spacing: -0.02em;
        margin: 0 0 14px 0;
    }

    .elc-section-subtitle {
        font-size: 16px;
        color: var(--elc-muted);
        line-height: 1.7;
        margin: 0;
    }

    .elc-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 10px;
        padding: 14px 26px;
        border-radius: var(--elc-radius-ctrl);
        font-size: 15px;
        font-weight: 700;
        text-decoration: none;
        cursor: pointer;
        border: 1px solid transparent;
        transition: transform 0.25s var(--elc-ease), box-shadow 0.25s var(--elc-ease), background-color 0.25s var(--elc-ease), border-color 0.25s var(--elc-ease), color 0.25s var(--elc-ease);
        line-height: 1.2;
    }

    .elc-btn:hover {
        transform: translateY(-2px);
    }

    .elc-btn-primary {
        background: linear-gradient(135deg, var(--elc-primary) 0%, var(--elc-primary-dark) 100%);
        color: #ffffff !important;
        box-shadow: 0 10px 24px -6px rgba(75, 107, 245, 0.45);
    }

    .elc-btn-primary:hover {
        box-shadow: 0 14px 28px -6px rgba(75, 107, 245, 0.55);
        color: #ffffff !important;
    }

    .elc-btn-glass {
        background: rgba(255, 255, 255, 0.12);
        color: #ffffff !important;
        border-color: rgba(255, 255, 255, 0.28);
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
    }

    .elc-btn-glass:hover {
        background: rgba(255, 255, 255, 0.2);
        border-color: rgba(255, 255, 255, 0.5);
        color: #ffffff !important;
    }

    .elc-btn-outline {
        background: #ffffff;
        color: var(--elc-ink) !important;
        border-color: var(--elc-border);
    }

    .elc-btn-outline:hover {
        border-color: var(--elc-primary);
        color: var(--elc-primary) !important;
        background: var(--elc-primary-soft);
    }

    .elc-btn-white {
        background: #ffffff;
        color: var(--elc-primary-dark) !important;
        box-shadow: 0 12px 26px -8px rgba(11, 17, 32, 0.35);
    }

    .elc-btn-white:hover {
        background: #F8FAFC;
        color: var(--elc-primary) !important;
    }

    /* ============================================================
       1. HERO SECTION
       ============================================================ */
    .elc-hero {
        position: relative;
        margin-top: -80px;
        min-height: 100vh;
        min-height: 680px;
        padding: 132px 0 48px;
        background-color: var(--elc-dark);
        color: #ffffff;
        display: flex;
        flex-direction: column;
        justify-content: flex-end;
        overflow: hidden;
    }

    .elc-hero-slides {
        position: absolute;
        inset: 0;
        z-index: 0;
    }

    .elc-hero-slide {
        position: absolute;
        inset: 0;
        background-size: cover;
        background-position: center;
        opacity: 0;
        transform: scale(1.06);
        transition: opacity 1.1s var(--elc-ease), transform 6.5s ease-out;
        will-change: opacity, transform;
    }

    .elc-hero-slide.is-active {
        opacity: 1;
        transform: scale(1);
        z-index: 1;
    }

    .elc-hero-overlay {
        position: absolute;
        inset: 0;
        z-index: 2;
        background:
            linear-gradient(180deg, rgba(11, 17, 32, 0.72) 0%, rgba(11, 17, 32, 0.25) 34%, rgba(11, 17, 32, 0.88) 100%),
            linear-gradient(90deg, rgba(11, 17, 32, 0.92) 0%, rgba(11, 17, 32, 0.74) 48%, rgba(11, 17, 32, 0.35) 100%),
            radial-gradient(circle at 18% 28%, rgba(75, 107, 245, 0.28), transparent 55%);
    }

    .elc-hero-inner {
        position: relative;
        z-index: 3;
        width: 100%;
    }

    .elc-hero-main {
        max-width: 720px;
    }

    .elc-hero-eyebrow {
        display: inline-flex;
        align-items: center;
        gap: 10px;
        padding: 8px 16px;
        border-radius: var(--elc-radius-pill);
        background: rgba(255, 255, 255, 0.1);
        border: 1px solid rgba(255, 255, 255, 0.2);
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
        font-size: 13px;
        font-weight: 600;
        color: #E2E8F0;
        margin-bottom: 24px;
    }

    .elc-pulse-dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: #34D399;
        box-shadow: 0 0 0 0 rgba(52, 211, 153, 0.7);
        animation: elcPulse 2.2s infinite;
    }

    @keyframes elcPulse {
        0% { box-shadow: 0 0 0 0 rgba(52, 211, 153, 0.7); }
        70% { box-shadow: 0 0 0 10px rgba(52, 211, 153, 0); }
        100% { box-shadow: 0 0 0 0 rgba(52, 211, 153, 0); }
    }

    .elc-hero-title {
        font-size: clamp(36px, 5vw, 60px);
        font-weight: 800;
        line-height: 1.12;
        letter-spacing: -0.03em;
        color: #ffffff !important;
        margin: 0 0 22px 0;
    }

    .elc-hero-title .elc-gradient-text {
        background: linear-gradient(120deg, #93C5FD 0%, #818CF8 48%, #C4B5FD 100%);
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
    }

    .elc-hero-subtitle {
        font-size: clamp(16px, 1.5vw, 18px);
        line-height: 1.7;
        color: rgba(241, 245, 249, 0.88) !important;
        margin: 0 0 34px 0;
        max-width: 600px;
    }

    .elc-hero-actions {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 14px;
        margin-bottom: 52px;
    }

    .elc-hero-bottom {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 24px;
        padding-top: 28px;
        border-top: 1px solid rgba(255, 255, 255, 0.14);
    }

    .elc-hero-pillars {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 16px;
        flex: 1;
        background: rgba(15, 23, 42, 0.55);
        border: 1px solid rgba(255, 255, 255, 0.14);
        border-radius: 16px;
        padding: 16px 22px;
        backdrop-filter: blur(12px);
        -webkit-backdrop-filter: blur(12px);
    }

    .elc-pillar {
        display: flex;
        align-items: center;
        gap: 12px;
    }

    .elc-pillar-icon {
        width: 38px;
        height: 38px;
        border-radius: 10px;
        background: rgba(75, 107, 245, 0.24);
        border: 1px solid rgba(147, 197, 253, 0.25);
        color: #93C5FD;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 15px;
        flex-shrink: 0;
    }

    .elc-pillar-title {
        display: block;
        font-size: 14px;
        font-weight: 700;
        color: #ffffff;
        line-height: 1.25;
    }

    .elc-pillar-sub {
        display: block;
        font-size: 12px;
        color: rgba(226, 232, 240, 0.72);
        margin-top: 2px;
    }

    .elc-hero-slider-ui {
        display: flex;
        align-items: center;
        gap: 14px;
        flex-shrink: 0;
    }

    .elc-hero-counter {
        font-size: 13px;
        font-weight: 700;
        letter-spacing: 0.08em;
        color: rgba(255, 255, 255, 0.85);
        font-variant-numeric: tabular-nums;
    }

    .elc-hero-dots {
        display: flex;
        align-items: center;
        gap: 8px;
    }

    .elc-hero-dot {
        width: 32px;
        height: 4px;
        border: none;
        padding: 0;
        border-radius: var(--elc-radius-pill);
        background: rgba(255, 255, 255, 0.28);
        cursor: pointer;
        transition: all 0.3s var(--elc-ease);
    }

    .elc-hero-dot.is-active {
        width: 48px;
        background: #ffffff;
    }

    /* ============================================================
       2. MITRA / PARTNERS SECTION
       ============================================================ */
    .elc-mitra {
        padding: 52px 0;
        background: #ffffff;
        border-bottom: 1px solid #F1F5F9;
    }

    .elc-mitra-label {
        text-align: center;
        font-size: 12px;
        font-weight: 700;
        letter-spacing: 1.4px;
        text-transform: uppercase;
        color: var(--elc-subtle);
        margin: 0 0 28px 0;
    }

    .elc-mitra-marquee {
        position: relative;
        overflow: hidden;
        padding: 8px 0;
        mask-image: linear-gradient(to right, transparent, #000 4%, #000 96%, transparent);
        -webkit-mask-image: linear-gradient(to right, transparent, #000 4%, #000 96%, transparent);
    }

    .elc-mitra-track {
        display: flex;
        align-items: center;
        gap: 28px;
        width: max-content;
        animation: elcMarquee 34s linear infinite;
    }

    .elc-mitra-marquee:hover .elc-mitra-track {
        animation-play-state: paused;
    }

    @keyframes elcMarquee {
        from { transform: translateX(0); }
        to { transform: translateX(-50%); }
    }

    .elc-mitra-static {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        align-items: center;
        gap: 28px;
    }

    .elc-mitra-item {
        flex: 0 0 auto;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: flex-start;
        gap: 10px;
        width: 168px;
        padding: 12px 14px;
        border-radius: 14px;
        background: transparent;
        border: none;
        box-shadow: none;
        transition: transform 0.25s var(--elc-ease), background-color 0.25s var(--elc-ease);
    }

    .elc-mitra-item:hover {
        background: var(--elc-surface);
        transform: translateY(-2px);
    }

    .elc-mitra-logo-wrap {
        height: 68px;
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .elc-mitra-item img {
        max-width: 152px;
        max-height: 64px;
        width: auto;
        height: auto;
        object-fit: contain;
        opacity: 1;
        filter: none;
        transition: transform 0.25s var(--elc-ease);
    }

    .elc-mitra-item:hover img {
        transform: scale(1.04);
    }

    .elc-mitra-name {
        font-size: 13px;
        font-weight: 600;
        color: var(--elc-ink);
        text-align: center;
        line-height: 1.35;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
    }

    /* ============================================================
       3. MENGAPA MEMILIH KAMI (BENTO GRID)
       ============================================================ */
    .elc-why {
        padding: 96px 0;
        background: var(--elc-surface);
    }

    .elc-why-grid {
        display: grid;
        grid-template-columns: 5fr 7fr;
        gap: 56px;
        align-items: center;
    }

    .elc-why-copy .elc-section-subtitle {
        margin-bottom: 30px;
    }

    .elc-why-bento {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 20px;
    }

    .elc-bento-card {
        background: #ffffff;
        border: 1px solid var(--elc-border);
        border-radius: var(--elc-radius-card);
        padding: 28px;
        transition: transform 0.3s var(--elc-ease), box-shadow 0.3s var(--elc-ease), border-color 0.3s var(--elc-ease);
    }

    .elc-bento-card:hover {
        transform: translateY(-5px);
        border-color: rgba(75, 107, 245, 0.4);
        box-shadow: 0 20px 40px -15px rgba(15, 23, 42, 0.08);
    }

    .elc-bento-icon {
        width: 52px;
        height: 52px;
        border-radius: 14px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 21px;
        margin-bottom: 20px;
    }

    .elc-bento-icon.is-blue { background: #EEF2FF; color: #4B6BF5; }
    .elc-bento-icon.is-violet { background: #F3E8FF; color: #7C3AED; }
    .elc-bento-icon.is-emerald { background: #ECFDF5; color: #059669; }
    .elc-bento-icon.is-amber { background: #FFF7ED; color: #EA580C; }

    .elc-bento-card h3 {
        font-size: 19px;
        font-weight: 700;
        color: var(--elc-ink);
        margin: 0 0 10px 0;
    }

    .elc-bento-card p {
        font-size: 14.5px;
        color: var(--elc-muted);
        line-height: 1.65;
        margin: 0;
    }

    /* ============================================================
       4. LAYANAN & EKOSISTEM DIGITAL (4-TAB SHOWCASE)
       ============================================================ */
    .elc-services {
        padding: 96px 0;
        background: #ffffff;
    }

    .elc-services-shell {
        display: grid;
        grid-template-columns: 320px 1fr;
        gap: 32px;
        align-items: stretch;
    }

    .elc-services-tabs {
        display: flex;
        flex-direction: column;
        gap: 12px;
    }

    .elc-service-tab {
        display: flex;
        align-items: center;
        gap: 16px;
        width: 100%;
        text-align: left;
        padding: 18px 20px;
        border-radius: 16px;
        background: var(--elc-surface);
        border: 1px solid var(--elc-border);
        color: var(--elc-ink);
        cursor: pointer;
        transition: all 0.28s var(--elc-ease);
        font-family: inherit;
    }

    .elc-service-tab:hover {
        border-color: rgba(75, 107, 245, 0.45);
        background: #ffffff;
    }

    .elc-service-tab.is-active {
        background: linear-gradient(135deg, var(--elc-primary) 0%, var(--elc-primary-dark) 100%);
        border-color: transparent;
        color: #ffffff;
        box-shadow: 0 14px 28px -10px rgba(75, 107, 245, 0.55);
    }

    .elc-tab-icon {
        width: 44px;
        height: 44px;
        border-radius: 12px;
        background: #ffffff;
        color: var(--elc-primary);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 18px;
        flex-shrink: 0;
        box-shadow: 0 2px 8px rgba(15, 23, 42, 0.05);
        transition: all 0.28s var(--elc-ease);
    }

    .elc-service-tab.is-active .elc-tab-icon {
        background: rgba(255, 255, 255, 0.18);
        color: #ffffff;
        box-shadow: none;
    }

    .elc-tab-title {
        display: block;
        font-size: 16px;
        font-weight: 700;
        line-height: 1.3;
    }

    .elc-tab-sub {
        display: block;
        font-size: 12.5px;
        color: var(--elc-subtle);
        margin-top: 3px;
    }

    .elc-service-tab.is-active .elc-tab-sub {
        color: rgba(255, 255, 255, 0.82);
    }

    .elc-services-panels {
        background: var(--elc-surface);
        border: 1px solid var(--elc-border);
        border-radius: 24px;
        padding: 28px;
        display: flex;
    }

    .elc-service-panel {
        display: none;
        width: 100%;
        grid-template-columns: 1fr 1.08fr;
        gap: 32px;
        align-items: center;
        animation: elcFadeUp 0.42s var(--elc-ease) forwards;
    }

    .elc-service-panel.is-active {
        display: grid;
    }

    @keyframes elcFadeUp {
        from { opacity: 0; transform: translateY(12px); }
        to { opacity: 1; transform: translateY(0); }
    }

    .elc-panel-media {
        height: 100%;
        min-height: 330px;
        border-radius: 16px;
        overflow: hidden;
        position: relative;
        box-shadow: 0 18px 36px -14px rgba(15, 23, 42, 0.18);
    }

    .elc-panel-media img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
    }

    .elc-panel-chip {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        font-size: 12px;
        font-weight: 700;
        color: var(--elc-primary);
        background: var(--elc-primary-soft);
        padding: 5px 12px;
        border-radius: var(--elc-radius-pill);
        margin-bottom: 14px;
    }

    .elc-panel-body h3 {
        font-size: 26px;
        font-weight: 800;
        color: var(--elc-ink);
        line-height: 1.25;
        margin: 0 0 14px 0;
    }

    .elc-panel-body p {
        font-size: 15px;
        color: var(--elc-muted);
        line-height: 1.7;
        margin: 0 0 22px 0;
    }

    .elc-panel-checks {
        list-style: none;
        padding: 0;
        margin: 0 0 28px 0;
        display: flex;
        flex-direction: column;
        gap: 11px;
    }

    .elc-panel-checks li {
        display: flex;
        align-items: center;
        gap: 10px;
        font-size: 14.5px;
        font-weight: 600;
        color: var(--elc-ink);
    }

    .elc-panel-checks li i {
        width: 22px;
        height: 22px;
        border-radius: 50%;
        background: #DCFCE7;
        color: #15803D;
        font-size: 11px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
    }

    /* ============================================================
       5. PROGRAM KURSUS PILIHAN
       ============================================================ */
    .elc-programs {
        padding: 96px 0;
        background: var(--elc-surface);
    }

    .elc-programs-grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 28px;
    }

    .elc-program-card {
        background: #ffffff;
        border: 1px solid var(--elc-border);
        border-radius: var(--elc-radius-card);
        overflow: hidden;
        display: flex;
        flex-direction: column;
        transition: transform 0.3s var(--elc-ease), box-shadow 0.3s var(--elc-ease), border-color 0.3s var(--elc-ease);
        box-shadow: 0 4px 20px -6px rgba(15, 23, 42, 0.05);
    }

    .elc-program-card:hover {
        transform: translateY(-6px);
        box-shadow: 0 24px 44px -16px rgba(15, 23, 42, 0.14);
        border-color: rgba(75, 107, 245, 0.35);
    }

    .elc-program-media {
        position: relative;
        height: 200px;
        overflow: hidden;
        background-color: #E2E8F0;
    }

    .elc-program-media img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
        transition: transform 0.55s var(--elc-ease);
    }

    .elc-program-card:hover .elc-program-media img {
        transform: scale(1.06);
    }

    .elc-program-badge {
        position: absolute;
        top: 14px;
        left: 14px;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 6px 13px;
        border-radius: var(--elc-radius-pill);
        background: linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%);
        color: #ffffff;
        font-size: 11.5px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.5px;
        box-shadow: 0 8px 18px rgba(99, 102, 241, 0.38);
        z-index: 2;
    }

    .elc-program-badge.is-terlaris {
        background: linear-gradient(135deg, #EF4444 0%, #F97316 100%);
        box-shadow: 0 8px 18px rgba(239, 68, 68, 0.38);
    }

    .elc-program-accent {
        height: 4px;
        width: 100%;
    }

    .elc-program-accent.theme-1 { background: linear-gradient(90deg, #D2A882, #B8865B); }
    .elc-program-accent.theme-2 { background: linear-gradient(90deg, #4B6BF5, #1E3A8A); }
    .elc-program-accent.theme-3 { background: linear-gradient(90deg, #0EA5E9, #1D667F); }

    .elc-program-body {
        padding: 24px 24px 0;
        flex-grow: 1;
        display: flex;
        flex-direction: column;
    }

    .elc-program-title {
        font-size: 19px;
        font-weight: 800;
        color: var(--elc-ink);
        line-height: 1.35;
        margin: 0 0 14px 0;
    }

    .elc-program-price-box {
        padding: 14px 16px;
        border-radius: 14px;
        margin-bottom: 18px;
        border: 1px solid transparent;
    }

    .elc-program-price-box.theme-1 { background: #FAF6F0; border-color: #EFE4D6; }
    .elc-program-price-box.theme-2 { background: #F4F7FE; border-color: #E0E7FF; }
    .elc-program-price-box.theme-3 { background: #F0FAFA; border-color: #CCFBF1; }

    .elc-price-label {
        display: block;
        font-size: 12px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.6px;
        margin-bottom: 4px;
    }

    .elc-price-label.theme-1 { color: #9A6B42; }
    .elc-price-label.theme-2 { color: #3554E0; }
    .elc-price-label.theme-3 { color: #0F766E; }

    .elc-price-value {
        font-size: 26px;
        font-weight: 800;
        color: var(--elc-ink);
        line-height: 1.15;
    }

    .elc-program-features {
        word-wrap: break-word;
        overflow-wrap: break-word;
    }

    .elc-program-features ul,
    .elc-program-features ol {
        list-style: none;
        padding: 0;
        margin: 0;
    }

    .elc-program-features p,
    .elc-program-features ul li,
    .elc-program-features ol li {
        font-size: 14px;
        color: var(--elc-muted);
        padding: 10px 0;
        margin: 0;
        display: flex;
        align-items: center;
        gap: 10px;
        line-height: 1.45;
        border-bottom: 1px solid #F1F5F9;
    }

    .elc-program-features ul li:last-child,
    .elc-program-features ol li:last-child,
    .elc-program-features p:last-child {
        border-bottom: none;
    }

    .elc-program-features p::before,
    .elc-program-features ul li::before,
    .elc-program-features ol li::before {
        content: "\f058";
        font-family: "Font Awesome 6 Free";
        font-weight: 400;
        color: var(--elc-primary);
        font-size: 16px;
        min-width: 16px;
    }

    .elc-program-features p br {
        display: none;
    }

    .elc-program-features strong {
        color: var(--elc-ink);
        font-weight: 600;
    }

    /* Limit rendered feature items to maximum 4 */
    .elc-program-features > *:nth-child(n+5),
    .elc-program-features > *:nth-of-type(n+5),
    .elc-program-features p:nth-child(n+5),
    .elc-program-features p:nth-of-type(n+5),
    .elc-program-features ul li:nth-child(n+5),
    .elc-program-features ol li:nth-child(n+5),
    .elc-program-features div:nth-child(n+5) {
        display: none !important;
        visibility: hidden !important;
        height: 0 !important;
        margin: 0 !important;
        padding: 0 !important;
        border: none !important;
    }

    .elc-program-footer {
        padding: 20px 24px 24px;
        margin-top: auto;
    }

    .elc-program-btn {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        width: 100%;
        padding: 13px 20px;
        border-radius: var(--elc-radius-ctrl);
        font-size: 14.5px;
        font-weight: 700;
        color: #ffffff !important;
        text-decoration: none;
        transition: transform 0.25s var(--elc-ease), filter 0.25s var(--elc-ease);
    }

    .elc-program-btn:hover {
        transform: translateY(-2px);
        filter: brightness(0.94);
        color: #ffffff !important;
    }

    .elc-program-btn.btn-theme-1 { background: #B8865B; }
    .elc-program-btn.btn-theme-2 { background: #132252; }
    .elc-program-btn.btn-theme-3 { background: #1D667F; }

    .elc-section-cta {
        text-align: center;
        margin-top: 40px;
    }

    /* ============================================================
       6. PORTOFOLIO PROYEK
       ============================================================ */
    .elc-portfolio {
        padding: 96px 0;
        background: #ffffff;
    }

    .elc-portfolio-filters {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 10px;
        margin: 0 0 40px 0;
        padding: 0;
        list-style: none;
    }

    .elc-filter-btn {
        padding: 10px 20px;
        border-radius: var(--elc-radius-pill);
        border: 1px solid var(--elc-border);
        background: #ffffff;
        color: var(--elc-muted);
        font-family: inherit;
        font-size: 14px;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.25s var(--elc-ease);
    }

    .elc-filter-btn:hover {
        border-color: var(--elc-primary);
        color: var(--elc-primary);
    }

    .elc-filter-btn.is-active {
        background: var(--elc-primary);
        border-color: var(--elc-primary);
        color: #ffffff;
        box-shadow: 0 8px 18px -6px rgba(75, 107, 245, 0.5);
    }

    .elc-portfolio-grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 28px;
    }

    .elc-portfolio-card {
        background: #ffffff;
        border: 1px solid var(--elc-border);
        border-radius: var(--elc-radius-card);
        overflow: hidden;
        display: flex;
        flex-direction: column;
        transition: transform 0.3s var(--elc-ease), box-shadow 0.3s var(--elc-ease), opacity 0.25s ease;
    }

    .elc-portfolio-card:hover {
        transform: translateY(-5px);
        box-shadow: 0 22px 40px -16px rgba(15, 23, 42, 0.12);
    }

    .elc-portfolio-thumb {
        position: relative;
        aspect-ratio: 16 / 10;
        overflow: hidden;
        background: #E2E8F0;
    }

    .elc-portfolio-thumb img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
        transition: transform 0.55s var(--elc-ease);
    }

    .elc-portfolio-card:hover .elc-portfolio-thumb img {
        transform: scale(1.07);
    }

    .elc-portfolio-overlay {
        position: absolute;
        inset: 0;
        background: rgba(11, 17, 32, 0.52);
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 12px;
        opacity: 0;
        transition: opacity 0.3s var(--elc-ease);
    }

    .elc-portfolio-card:hover .elc-portfolio-overlay {
        opacity: 1;
    }

    .elc-portfolio-action {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 10px 16px;
        border-radius: var(--elc-radius-pill);
        background: #ffffff;
        color: var(--elc-ink) !important;
        font-size: 13px;
        font-weight: 700;
        text-decoration: none;
        transition: background-color 0.2s, color 0.2s;
    }

    .elc-portfolio-action:hover {
        background: var(--elc-primary);
        color: #ffffff !important;
    }

    .elc-portfolio-body {
        padding: 20px 22px 22px;
        display: flex;
        flex-direction: column;
        gap: 10px;
        flex-grow: 1;
    }

    .elc-portfolio-cat {
        align-self: flex-start;
        font-size: 11.5px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.6px;
        color: var(--elc-primary);
        background: var(--elc-primary-soft);
        padding: 4px 10px;
        border-radius: 6px;
    }

    .elc-portfolio-body h3 {
        font-size: 18px;
        font-weight: 700;
        color: var(--elc-ink);
        margin: 0;
        line-height: 1.35;
    }

    .elc-portfolio-body h3 a {
        color: inherit;
        text-decoration: none;
        transition: color 0.2s;
    }

    .elc-portfolio-body h3 a:hover {
        color: var(--elc-primary);
    }

    .elc-portfolio-mobile-links {
        display: none;
        gap: 14px;
        margin-top: auto;
        padding-top: 8px;
    }

    .elc-portfolio-mobile-links a {
        font-size: 13.5px;
        font-weight: 700;
        color: var(--elc-primary);
        text-decoration: none;
        display: inline-flex;
        align-items: center;
        gap: 6px;
    }

    /* ============================================================
       7. BLOG & INSIGHT TERBARU
       ============================================================ */
    .elc-blog {
        padding: 96px 0;
        background: var(--elc-surface);
    }

    .elc-blog-head {
        display: flex;
        align-items: flex-end;
        justify-content: space-between;
        gap: 24px;
        margin-bottom: 44px;
    }

    .elc-blog-grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 28px;
    }

    .elc-blog-card {
        background: #ffffff;
        border: 1px solid var(--elc-border);
        border-radius: var(--elc-radius-card);
        overflow: hidden;
        display: flex;
        flex-direction: column;
        transition: transform 0.3s var(--elc-ease), box-shadow 0.3s var(--elc-ease);
    }

    .elc-blog-card:hover {
        transform: translateY(-5px);
        box-shadow: 0 20px 38px -15px rgba(15, 23, 42, 0.1);
    }

    .elc-blog-img {
        aspect-ratio: 16 / 10;
        width: 100%;
        background-size: cover;
        background-position: center;
        background-color: #E2E8F0;
    }

    .elc-blog-body {
        padding: 24px;
        display: flex;
        flex-direction: column;
        flex-grow: 1;
    }

    .elc-blog-cat {
        align-self: flex-start;
        padding: 5px 12px;
        border-radius: 6px;
        background: var(--elc-primary-soft);
        color: var(--elc-primary);
        font-size: 11px;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.7px;
        margin-bottom: 14px;
    }

    .elc-blog-body h3 {
        font-size: 19px;
        font-weight: 700;
        line-height: 1.4;
        margin: 0 0 12px 0;
    }

    .elc-blog-body h3 a {
        color: var(--elc-ink);
        text-decoration: none;
        transition: color 0.2s;
    }

    .elc-blog-body h3 a:hover {
        color: var(--elc-primary);
    }

    .elc-blog-excerpt {
        font-size: 14.5px;
        color: var(--elc-muted);
        line-height: 1.65;
        margin: 0 0 22px 0;
        flex-grow: 1;
    }

    .elc-blog-meta {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding-top: 16px;
        border-top: 1px solid #F1F5F9;
        font-size: 13px;
        color: var(--elc-subtle);
    }

    .elc-blog-read {
        color: var(--elc-primary);
        font-weight: 700;
        text-decoration: none;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        transition: gap 0.2s;
    }

    .elc-blog-read:hover {
        gap: 10px;
    }

    /* ============================================================
       8. TESTIMONI SECTION
       ============================================================ */
    .elc-testimonials {
        padding: 96px 0 64px;
        background: #ffffff;
    }

    .elc-ts-card {
        position: relative;
        background: radial-gradient(circle at top right, rgba(75, 107, 245, 0.24), transparent 52%), #0F172A;
        border-radius: 28px;
        overflow: hidden;
        box-shadow: 0 28px 56px -20px rgba(15, 23, 42, 0.35);
    }

    .elc-ts-watermark {
        position: absolute;
        top: 28px;
        right: 42px;
        font-size: 84px;
        color: rgba(255, 255, 255, 0.05);
        pointer-events: none;
        z-index: 1;
    }

    .elc-ts-track {
        display: flex;
        width: 100%;
        transition: transform 0.55s var(--elc-ease);
        position: relative;
        z-index: 2;
    }

    .elc-ts-slide {
        flex: 0 0 100%;
        display: grid;
        grid-template-columns: 280px 1fr;
        gap: 48px;
        padding: 48px;
        align-items: center;
    }

    .elc-ts-photo {
        aspect-ratio: 3 / 4;
        border-radius: 18px;
        overflow: hidden;
        border: 1px solid rgba(255, 255, 255, 0.14);
        box-shadow: 0 18px 36px -12px rgba(0, 0, 0, 0.45);
    }

    .elc-ts-photo img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
    }

    .elc-ts-stars {
        display: inline-flex;
        gap: 5px;
        color: #FBBF24;
        font-size: 14px;
        margin-bottom: 18px;
    }

    .elc-ts-quote {
        font-size: clamp(22px, 2.4vw, 30px);
        font-weight: 700;
        color: #ffffff;
        line-height: 1.35;
        margin: 0 0 18px 0;
    }

    .elc-ts-desc {
        font-size: 16px;
        line-height: 1.75;
        color: rgba(226, 232, 240, 0.8);
        margin: 0 0 32px 0;
        max-width: 92%;
    }

    .elc-ts-footer {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 20px;
        padding-top: 22px;
        border-top: 1px solid rgba(255, 255, 255, 0.12);
    }

    .elc-ts-name {
        display: block;
        font-size: 16px;
        font-weight: 700;
        color: #ffffff;
    }

    .elc-ts-role {
        display: block;
        font-size: 13px;
        color: #93C5FD;
        margin-top: 4px;
        font-weight: 600;
    }

    .elc-ts-controls {
        position: absolute;
        bottom: 40px;
        right: 48px;
        z-index: 4;
        display: flex;
        align-items: center;
        gap: 16px;
    }

    .elc-ts-counter {
        font-size: 13px;
        font-weight: 700;
        color: rgba(226, 232, 240, 0.72);
        font-variant-numeric: tabular-nums;
    }

    .elc-ts-dots {
        display: flex;
        gap: 6px;
    }

    .elc-ts-dot {
        width: 8px;
        height: 8px;
        padding: 0;
        border: none;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.28);
        cursor: pointer;
        transition: all 0.25s var(--elc-ease);
    }

    .elc-ts-dot.is-active {
        width: 22px;
        border-radius: var(--elc-radius-pill);
        background: #ffffff;
    }

    .elc-ts-nav {
        display: flex;
        gap: 10px;
    }

    .elc-ts-btn {
        width: 44px;
        height: 44px;
        border-radius: 50%;
        border: 1px solid rgba(255, 255, 255, 0.26);
        background: rgba(255, 255, 255, 0.08);
        color: #ffffff;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: all 0.25s var(--elc-ease);
    }

    .elc-ts-btn:hover {
        background: var(--elc-primary);
        border-color: var(--elc-primary);
    }

    /* ============================================================
       9. FINAL CTA BANNER
       ============================================================ */
    .elc-cta-section {
        padding: 32px 0 96px;
        background: #ffffff;
    }

    .elc-cta-banner {
        position: relative;
        border-radius: 28px;
        padding: 64px 48px;
        background: linear-gradient(135deg, #0F172A 0%, #312E81 52%, #4B6BF5 100%);
        color: #ffffff;
        text-align: center;
        overflow: hidden;
        box-shadow: 0 28px 54px -20px rgba(75, 107, 245, 0.45);
    }

    .elc-cta-banner::before {
        content: "";
        position: absolute;
        inset: 0;
        background-image:
            radial-gradient(circle at 18% 20%, rgba(255, 255, 255, 0.14), transparent 42%),
            radial-gradient(circle at 85% 80%, rgba(124, 58, 237, 0.35), transparent 48%);
        pointer-events: none;
    }

    .elc-cta-inner {
        position: relative;
        z-index: 2;
        max-width: 720px;
        margin: 0 auto;
    }

    .elc-cta-banner .elc-badge {
        background: rgba(255, 255, 255, 0.14);
        border-color: rgba(255, 255, 255, 0.22);
        color: #E0E7FF;
    }

    .elc-cta-banner h2 {
        font-size: clamp(28px, 3.4vw, 40px);
        font-weight: 800;
        color: #ffffff !important;
        line-height: 1.22;
        margin: 0 0 16px 0;
    }

    .elc-cta-banner p {
        font-size: 16.5px;
        line-height: 1.7;
        color: rgba(241, 245, 249, 0.88) !important;
        margin: 0 0 32px 0;
    }

    .elc-cta-actions {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 14px;
    }

    /* ============================================================
       RESPONSIVE BREAKPOINTS
       ============================================================ */
    @media (max-width: 1024px) {
        .elc-hero-pillars {
            grid-template-columns: repeat(2, minmax(0, 1fr));
        }

        .elc-why-grid {
            grid-template-columns: 1fr;
            gap: 40px;
        }

        .elc-services-shell {
            grid-template-columns: 1fr;
        }

        .elc-services-tabs {
            flex-direction: row;
            overflow-x: auto;
            padding-bottom: 6px;
            scrollbar-width: none;
        }

        .elc-services-tabs::-webkit-scrollbar {
            display: none;
        }

        .elc-service-tab {
            flex: 0 0 240px;
        }

        .elc-programs-grid,
        .elc-portfolio-grid,
        .elc-blog-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
        }

        .elc-ts-slide {
            grid-template-columns: 230px 1fr;
            gap: 32px;
            padding: 36px;
        }

        .elc-ts-controls {
            bottom: 32px;
            right: 36px;
        }
    }

    @media (max-width: 768px) {
        .elc-hero {
            padding: 120px 0 36px;
            min-height: 620px;
        }

        .elc-hero-actions {
            margin-bottom: 36px;
        }

        .elc-hero-bottom {
            flex-direction: column;
            align-items: stretch;
        }

        .elc-hero-pillars {
            grid-template-columns: 1fr 1fr;
            padding: 14px;
            gap: 12px;
        }

        .elc-hero-slider-ui {
            justify-content: space-between;
        }

        .elc-why,
        .elc-services,
        .elc-programs,
        .elc-portfolio,
        .elc-blog {
            padding: 68px 0;
        }

        .elc-testimonials {
            padding: 68px 0 40px;
        }

        .elc-why-bento {
            grid-template-columns: 1fr;
        }

        .elc-services-panels {
            padding: 18px;
        }

        .elc-service-panel {
            grid-template-columns: 1fr;
            gap: 22px;
        }

        .elc-panel-media {
            min-height: 220px;
            aspect-ratio: 16 / 10;
        }

        .elc-programs-grid,
        .elc-portfolio-grid,
        .elc-blog-grid {
            grid-template-columns: 1fr;
        }

        .elc-portfolio-overlay {
            display: none;
        }

        .elc-portfolio-mobile-links {
            display: flex;
        }

        .elc-blog-head {
            flex-direction: column;
            align-items: flex-start;
        }

        .elc-ts-slide {
            grid-template-columns: 1fr;
            gap: 24px;
            padding: 26px 22px 86px;
        }

        .elc-ts-photo {
            max-width: 220px;
            margin: 0 auto;
        }

        .elc-ts-desc {
            max-width: 100%;
            margin-bottom: 20px;
        }

        .elc-ts-controls {
            left: 22px;
            right: 22px;
            bottom: 22px;
            justify-content: space-between;
        }

        .elc-cta-section {
            padding: 20px 0 68px;
        }

        .elc-cta-banner {
            padding: 44px 24px;
            border-radius: 22px;
        }
    }

    @media (max-width: 480px) {
        .elc-hero-pillars {
            grid-template-columns: 1fr;
        }

        .elc-btn {
            width: 100%;
        }
    }

    @media (prefers-reduced-motion: reduce) {
        .elc-hero-slide,
        .elc-pulse-dot,
        .elc-mitra-track,
        .elc-service-panel,
        .elc-ts-track {
            animation: none !important;
            transition: none !important;
        }
    }
</style>
@endpush

@php
    $whatsappNumber = \App\Models\Setting::getValue('contact_whatsapp_chat', '6281476652656');
    $whatsappUrl = 'https://wa.me/' . $whatsappNumber . '?text=Halo%20Admin%20Elcoding,%20saya%20tertarik%20dengan%20layanan%20dan%20program%20Elcoding%20serta%20ingin%20berkonsultasi%20lebih%20lanjut.';
@endphp

<div class="elc-landing">

    <!-- 1. Hero Section -->
    <section class="elc-hero" id="elcHero">
        <div class="elc-hero-slides" aria-hidden="true">
            <div class="elc-hero-slide is-active" style="background-image: url('https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=2072&auto=format&fit=crop');"></div>
            <div class="elc-hero-slide" style="background-image: url('https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=2070&auto=format&fit=crop');"></div>
            <div class="elc-hero-slide" style="background-image: url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop');"></div>
            <div class="elc-hero-slide" style="background-image: url('https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=2070&auto=format&fit=crop');"></div>
        </div>
        <div class="elc-hero-overlay" aria-hidden="true"></div>

        <div class="elc-container elc-hero-inner">
            <div class="elc-hero-main">
                <div class="elc-hero-eyebrow">
                    <span class="elc-pulse-dot" aria-hidden="true"></span>
                    <span>Software House &amp; IT Bootcamp Academy</span>
                </div>

                <h1 class="elc-hero-title">
                    Bangun Produk Digital,<br>
                    <span class="elc-gradient-text">Tingkatkan Skill IT</span>
                </h1>

                <p class="elc-hero-subtitle">
                    Temukan layanan pengembangan aplikasi skala industri dan program pelatihan coding berbasis praktik nyata yang menjadi bagian dari perjalanan sukses bisnis maupun karir digital Anda bersama Elcoding.
                </p>

                <div class="elc-hero-actions">
                    <a href="{{ url('/program-kursus') }}" class="elc-btn elc-btn-primary">
                        <span>Jelajahi Program</span>
                        <i class="fas fa-arrow-right"></i>
                    </a>
                    <a href="{{ url('/layanan') }}" class="elc-btn elc-btn-glass">
                        <i class="fas fa-laptop-code"></i>
                        <span>Konsultasi Project</span>
                    </a>
                </div>
            </div>

            <div class="elc-hero-bottom">
                <div class="elc-hero-pillars">
                    <div class="elc-pillar">
                        <div class="elc-pillar-icon"><i class="fas fa-code"></i></div>
                        <div>
                            <span class="elc-pillar-title">80% Praktik</span>
                            <span class="elc-pillar-sub">Studi Kasus Riil</span>
                        </div>
                    </div>
                    <div class="elc-pillar">
                        <div class="elc-pillar-icon"><i class="fas fa-user-tie"></i></div>
                        <div>
                            <span class="elc-pillar-title">Mentor Praktisi</span>
                            <span class="elc-pillar-sub">Aktif di Industri</span>
                        </div>
                    </div>
                    <div class="elc-pillar">
                        <div class="elc-pillar-icon"><i class="fas fa-building"></i></div>
                        <div>
                            <span class="elc-pillar-title">Standar Enterprise</span>
                            <span class="elc-pillar-sub">Software House</span>
                        </div>
                    </div>
                    <div class="elc-pillar">
                        <div class="elc-pillar-icon"><i class="fas fa-award"></i></div>
                        <div>
                            <span class="elc-pillar-title">Sertifikasi</span>
                            <span class="elc-pillar-sub">&amp; Penyaluran Kerja</span>
                        </div>
                    </div>
                </div>

                <div class="elc-hero-slider-ui" aria-label="Navigasi slide hero">
                    <span class="elc-hero-counter" id="elcHeroCounter">01 / 04</span>
                    <div class="elc-hero-dots" id="elcHeroDots">
                        <button type="button" class="elc-hero-dot is-active" data-slide="0" aria-label="Slide 1"></button>
                        <button type="button" class="elc-hero-dot" data-slide="1" aria-label="Slide 2"></button>
                        <button type="button" class="elc-hero-dot" data-slide="2" aria-label="Slide 3"></button>
                        <button type="button" class="elc-hero-dot" data-slide="3" aria-label="Slide 4"></button>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- 2. Mitra / Partners Section -->
    @if(isset($mitras) && $mitras->count() > 0)
    <section class="elc-mitra">
        <div class="elc-container">
            <p class="elc-mitra-label">Dipercaya oleh Instansi, Perusahaan &amp; Mitra Pendidikan</p>
            @if($mitras->count() >= 5)
            <div class="elc-mitra-marquee">
                <div class="elc-mitra-track">
                    @foreach($mitras as $mitra)
                    <div class="elc-mitra-item">
                        <div class="elc-mitra-logo-wrap">
                            <img src="{{ asset($mitra->logo_path ?? 'assets/wp-content/uploads/2026/02/Icon-Nutrition.webp') }}" alt="{{ $mitra->name }}" loading="lazy">
                        </div>
                        <span class="elc-mitra-name">{{ $mitra->name }}</span>
                    </div>
                    @endforeach
                    @foreach($mitras as $mitra)
                    <div class="elc-mitra-item" aria-hidden="true">
                        <div class="elc-mitra-logo-wrap">
                            <img src="{{ asset($mitra->logo_path ?? 'assets/wp-content/uploads/2026/02/Icon-Nutrition.webp') }}" alt="{{ $mitra->name }}" loading="lazy">
                        </div>
                        <span class="elc-mitra-name">{{ $mitra->name }}</span>
                    </div>
                    @endforeach
                </div>
            </div>
            @else
            <div class="elc-mitra-static">
                @foreach($mitras as $mitra)
                <div class="elc-mitra-item">
                    <div class="elc-mitra-logo-wrap">
                        <img src="{{ asset($mitra->logo_path ?? 'assets/wp-content/uploads/2026/02/Icon-Nutrition.webp') }}" alt="{{ $mitra->name }}" loading="lazy">
                    </div>
                    <span class="elc-mitra-name">{{ $mitra->name }}</span>
                </div>
                @endforeach
            </div>
            @endif
        </div>
    </section>
    @endif

    <!-- 3. Mengapa Memilih Kami (Bento Grid) -->
    <section class="elc-why">
        <div class="elc-container">
            <div class="elc-why-grid">
                <div class="elc-why-copy" data-aos="fade-up">
                    <span class="elc-badge">Mengapa Memilih Kami</span>
                    <h2 class="elc-section-title">Menjembatani Dunia Pendidikan &amp; Standar Industri</h2>
                    <p class="elc-section-subtitle">
                        Lebih dari sekadar tempat kursus, Elcoding adalah Software House profesional yang membangun produk digital sekaligus membimbing talenta IT agar siap menghadapi kebutuhan industri nyata.
                    </p>
                    <a href="{{ url('/tentang-kami') }}" class="elc-btn elc-btn-primary">
                        <span>Kenali Elcoding Lebih Dekat</span>
                        <i class="fas fa-arrow-right"></i>
                    </a>
                </div>

                <div class="elc-why-bento" data-aos="fade-up" data-aos-delay="120">
                    <div class="elc-bento-card">
                        <div class="elc-bento-icon is-blue"><i class="fas fa-user-tie"></i></div>
                        <h3>Mentor Praktisi</h3>
                        <p>Belajar langsung dari engineer dan desainer yang aktif menangani proyek skala enterprise.</p>
                    </div>
                    <div class="elc-bento-card">
                        <div class="elc-bento-icon is-violet"><i class="fas fa-laptop-code"></i></div>
                        <h3>80% Fokus Praktik</h3>
                        <p>Kurikulum berbasis proyek nyata sehingga setiap materi langsung menghasilkan karya portofolio.</p>
                    </div>
                    <div class="elc-bento-card">
                        <div class="elc-bento-icon is-emerald"><i class="fas fa-building"></i></div>
                        <h3>Standar Enterprise</h3>
                        <p>Menggunakan alur kerja Git, arsitektur modern, dan toolset yang dipakai tim software house profesional.</p>
                    </div>
                    <div class="elc-bento-card">
                        <div class="elc-bento-icon is-amber"><i class="fas fa-briefcase"></i></div>
                        <h3>Sertifikasi &amp; Karir</h3>
                        <p>Dukungan sertifikat kompetensi, ulasan portofolio, serta rekomendasi penyaluran kerja ke mitra industri.</p>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- 4. Layanan & Ekosistem Digital (4-Tab Showcase) -->
    <section class="elc-services">
        <div class="elc-container">
            <div class="elc-section-head is-center" data-aos="fade-up">
                <span class="elc-badge">Layanan &amp; Ekosistem</span>
                <h2 class="elc-section-title">Solusi Digital Terpadu Untuk Bisnis &amp; Karir</h2>
                <p class="elc-section-subtitle">Dari pengembangan perangkat lunak custom, pelatihan talenta digital, produk SaaS siap pakai, hingga program magang terstruktur.</p>
            </div>

            <div class="elc-services-shell" data-aos="fade-up" data-aos-delay="100">
                <div class="elc-services-tabs" role="tablist" aria-label="Layanan dan Ekosistem Elcoding">
                    <button type="button" class="elc-service-tab is-active" data-service-target="service-panel-1" role="tab" aria-selected="true">
                        <span class="elc-tab-icon"><i class="fas fa-laptop-code"></i></span>
                        <span>
                            <span class="elc-tab-title">Software House</span>
                            <span class="elc-tab-sub">Web, Mobile &amp; Sistem Custom</span>
                        </span>
                    </button>
                    <button type="button" class="elc-service-tab" data-service-target="service-panel-2" role="tab" aria-selected="false">
                        <span class="elc-tab-icon"><i class="fas fa-chalkboard-teacher"></i></span>
                        <span>
                            <span class="elc-tab-title">Pelatihan &amp; Bootcamp IT</span>
                            <span class="elc-tab-sub">Kelas Intensif &amp; Sertifikasi</span>
                        </span>
                    </button>
                    <button type="button" class="elc-service-tab" data-service-target="service-panel-3" role="tab" aria-selected="false">
                        <span class="elc-tab-icon"><i class="fas fa-cloud"></i></span>
                        <span>
                            <span class="elc-tab-title">Produk SaaS</span>
                            <span class="elc-tab-sub">Aplikasi Bisnis Siap Pakai</span>
                        </span>
                    </button>
                    <button type="button" class="elc-service-tab" data-service-target="service-panel-4" role="tab" aria-selected="false">
                        <span class="elc-tab-icon"><i class="fas fa-user-graduate"></i></span>
                        <span>
                            <span class="elc-tab-title">PKL &amp; Magang</span>
                            <span class="elc-tab-sub">Portal Internship Terbimbing</span>
                        </span>
                    </button>
                </div>

                <div class="elc-services-panels">
                    <div class="elc-service-panel is-active" id="service-panel-1" role="tabpanel">
                        <div class="elc-panel-media">
                            <img src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80" alt="Layanan Software House Elcoding" loading="lazy">
                        </div>
                        <div class="elc-panel-body">
                            <span class="elc-panel-chip"><i class="fas fa-code"></i> Software Development</span>
                            <h3>Infrastruktur Digital Modern Untuk Pertumbuhan Bisnis</h3>
                            <p>Jasa pembuatan aplikasi website, sistem informasi operasional, dan mobile apps secara custom sesuai proses bisnis Anda dengan keamanan serta performa terukur.</p>
                            <ul class="elc-panel-checks">
                                <li><i class="fas fa-check"></i> Custom Web &amp; Mobile Apps</li>
                                <li><i class="fas fa-check"></i> Sistem Informasi Skala Enterprise</li>
                                <li><i class="fas fa-check"></i> UI/UX Design Modern &amp; Responsif</li>
                            </ul>
                            <a href="{{ url('/layanan') }}" class="elc-btn elc-btn-primary">
                                <span>Konsultasi Project</span>
                                <i class="fas fa-arrow-right"></i>
                            </a>
                        </div>
                    </div>

                    <div class="elc-service-panel" id="service-panel-2" role="tabpanel">
                        <div class="elc-panel-media">
                            <img src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=900&q=80" alt="Pelatihan & Bootcamp IT Elcoding" loading="lazy">
                        </div>
                        <div class="elc-panel-body">
                            <span class="elc-panel-chip"><i class="fas fa-graduation-cap"></i> Academy &amp; Bootcamp</span>
                            <h3>Mencetak Talenta Digital Siap Terjun ke Industri</h3>
                            <p>Program pelatihan dan bootcamp intensif bersertifikat yang dirancang dari level dasar hingga mahir melalui studi kasus industri dan bimbingan mentor praktisi.</p>
                            <ul class="elc-panel-checks">
                                <li><i class="fas fa-check"></i> Kurikulum Berbasis Praktik Industri</li>
                                <li><i class="fas fa-check"></i> Pendampingan Mentor Praktisi</li>
                                <li><i class="fas fa-check"></i> Sertifikasi &amp; Penyaluran Kerja</li>
                            </ul>
                            <a href="{{ url('/program-kursus') }}" class="elc-btn elc-btn-primary">
                                <span>Lihat Program Kursus</span>
                                <i class="fas fa-arrow-right"></i>
                            </a>
                        </div>
                    </div>

                    <div class="elc-service-panel" id="service-panel-3" role="tabpanel">
                        <div class="elc-panel-media">
                            <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80" alt="Katalog Produk SaaS Elcoding" loading="lazy">
                        </div>
                        <div class="elc-panel-body">
                            <span class="elc-panel-chip"><i class="fas fa-cloud"></i> Cloud SaaS Suite</span>
                            <h3>Aplikasi Bisnis Siap Pakai Untuk Efisiensi Operasional</h3>
                            <p>Gunakan solusi SaaS terintegrasi untuk berbagai sektor usaha—mulai dari manajemen klinik, restoran, bengkel, laundry, hingga layanan travel dalam satu ekosistem.</p>
                            <ul class="elc-panel-checks">
                                <li><i class="fas fa-check"></i> Implementasi Cepat Tanpa Mulai Dari Nol</li>
                                <li><i class="fas fa-check"></i> Dashboard Monitoring Real-Time</li>
                                <li><i class="fas fa-check"></i> Dukungan Teknis &amp; Pembaruan Berkala</li>
                            </ul>
                            <a href="{{ route('produk.saas.index') }}" class="elc-btn elc-btn-primary">
                                <span>Jelajahi Katalog SaaS</span>
                                <i class="fas fa-arrow-right"></i>
                            </a>
                        </div>
                    </div>

                    <div class="elc-service-panel" id="service-panel-4" role="tabpanel">
                        <div class="elc-panel-media">
                            <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80" alt="Program PKL dan Magang Elcoding" loading="lazy">
                        </div>
                        <div class="elc-panel-body">
                            <span class="elc-panel-chip"><i class="fas fa-briefcase"></i> Internship Program</span>
                            <h3>Pengalaman Kerja Nyata Untuk Siswa SMK &amp; Mahasiswa</h3>
                            <p>Program PKL dan magang terstruktur dengan portal monitoring tugas, modul pembelajaran, evaluasi progres, serta portofolio proyek dan sertifikat resmi.</p>
                            <ul class="elc-panel-checks">
                                <li><i class="fas fa-check"></i> Tugas &amp; Modul Terukur di Portal PKL</li>
                                <li><i class="fas fa-check"></i> Review Kode Langsung oleh Tim</li>
                                <li><i class="fas fa-check"></i> Portofolio Karya &amp; Sertifikat Resmi</li>
                            </ul>
                            <a href="{{ url('/register-pkl') }}" class="elc-btn elc-btn-primary">
                                <span>Daftar PKL &amp; Magang</span>
                                <i class="fas fa-arrow-right"></i>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- 5. Program Kursus Pilihan -->
    @if(isset($programs) && $programs->count() > 0)
    <section class="elc-programs" id="Program">
        <div class="elc-container">
            <div class="elc-section-head is-center" data-aos="fade-up">
                <span class="elc-badge">Program Unggulan</span>
                <h2 class="elc-section-title">Program Kursus Pilihan</h2>
                <p class="elc-section-subtitle">Pelajari skill digital yang paling dibutuhkan di industri IT langsung bersama mentor berpengalaman.</p>
            </div>

            <div class="elc-programs-grid">
                @foreach($programs as $program)
                @php
                    $theme = in_array($program->theme_color, ['theme-1', 'theme-2', 'theme-3']) ? $program->theme_color : 'theme-2';
                    $btnClass = 'btn-' . $theme;
                    $isTerlaris = $program->badge && strtolower($program->badge) === 'terlaris';
                @endphp
                <article class="elc-program-card" data-aos="fade-up" data-aos-delay="{{ $loop->iteration * 90 }}">
                    <div class="elc-program-media">
                        <img src="{{ $program->image_path ? asset(str_replace(' ', '%20', $program->image_path)) : asset('gambar/aset/ilustrasi-belajar.jpg') }}" alt="{{ $program->title }}" loading="lazy">
                        @if($program->badge && $program->badge != 'Reguler')
                        <div class="elc-program-badge {{ $isTerlaris ? 'is-terlaris' : '' }}">
                            <i class="fas {{ $isTerlaris ? 'fa-fire' : 'fa-star' }}"></i>
                            <span>{{ $program->badge }}</span>
                        </div>
                        @endif
                    </div>
                    <div class="elc-program-accent {{ $theme }}"></div>

                    <div class="elc-program-body">
                        <h3 class="elc-program-title">{!! nl2br(e($program->title)) !!}</h3>
                        <div class="elc-program-price-box {{ $theme }}">
                            <span class="elc-price-label {{ $theme }}">Mulai Dari</span>
                            <div class="elc-price-value">{{ $program->price }}</div>
                        </div>
                        <div class="elc-program-features">
                            @if($program->features)
                                {!! $program->features !!}
                            @else
                                <ul>
                                    <li>Materi <strong>Sesuai Kurikulum Industri</strong></li>
                                    <li>Pembelajaran <strong>Project Based</strong></li>
                                    <li>Didampingi <strong>Mentor Expert</strong></li>
                                    <li>Mendapat <strong>Sertifikat Kompetensi</strong></li>
                                </ul>
                            @endif
                        </div>
                    </div>

                    <div class="elc-program-footer">
                        <a href="{{ url('/program-kursus/' . $program->id) }}" class="elc-program-btn {{ $btnClass }}">
                            <span>Lihat Detail Program</span>
                            <i class="fas fa-arrow-right"></i>
                        </a>
                    </div>
                </article>
                @endforeach
            </div>

            <div class="elc-section-cta">
                <a href="{{ url('/program-kursus') }}" class="elc-btn elc-btn-outline">
                    <span>Lihat Semua Program</span>
                    <i class="fas fa-arrow-right"></i>
                </a>
            </div>
        </div>
    </section>
    @endif

    <!-- 6. Portofolio Proyek -->
    @if(isset($portofolios) && $portofolios->count() > 0)
    <section class="elc-portfolio" id="Portofolio">
        <div class="elc-container">
            <div class="elc-section-head is-center" data-aos="fade-up">
                <span class="elc-badge">Portofolio</span>
                <h2 class="elc-section-title">Karya &amp; Proyek Digital Kami</h2>
                <p class="elc-section-subtitle">Beberapa solusi website, sistem informasi, dan produk digital yang telah kami bangun untuk klien dan mitra.</p>
            </div>

            @php
                $portfolioCategories = $portofolios->pluck('category')->filter()->unique();
            @endphp

            @if($portfolioCategories->count() > 0)
            <ul class="elc-portfolio-filters" aria-label="Filter kategori portofolio">
                <li><button type="button" class="elc-filter-btn is-active" data-filter="all">Semua</button></li>
                @foreach($portfolioCategories as $cat)
                <li><button type="button" class="elc-filter-btn" data-filter="{{ \Illuminate\Support\Str::slug($cat) }}">{{ $cat }}</button></li>
                @endforeach
            </ul>
            @endif

            <div class="elc-portfolio-grid">
                @foreach($portofolios as $portofolio)
                <article class="elc-portfolio-card" data-category="{{ \Illuminate\Support\Str::slug($portofolio->category) }}" data-aos="fade-up" data-aos-delay="{{ ($loop->index % 3) * 90 }}">
                    <div class="elc-portfolio-thumb">
                        <img src="{{ asset($portofolio->image_path ?? 'assets/wp-content/uploads/2026/02/Garap-Edu.webp') }}" alt="{{ $portofolio->title }}" loading="lazy">
                        <div class="elc-portfolio-overlay">
                            <a href="{{ url('/portofolio/' . $portofolio->id) }}" class="elc-portfolio-action">
                                <i class="fas fa-link"></i>
                                <span>Detail</span>
                            </a>
                            @if($portofolio->url)
                            <a href="{{ $portofolio->url }}" target="_blank" rel="noopener noreferrer" class="elc-portfolio-action">
                                <i class="fas fa-external-link-alt"></i>
                                <span>Kunjungi</span>
                            </a>
                            @endif
                        </div>
                    </div>
                    <div class="elc-portfolio-body">
                        @if($portofolio->category)
                        <span class="elc-portfolio-cat">{{ $portofolio->category }}</span>
                        @endif
                        <h3><a href="{{ url('/portofolio/' . $portofolio->id) }}">{{ $portofolio->title }}</a></h3>
                        <div class="elc-portfolio-mobile-links">
                            <a href="{{ url('/portofolio/' . $portofolio->id) }}">Lihat Detail <i class="fas fa-arrow-right"></i></a>
                            @if($portofolio->url)
                            <a href="{{ $portofolio->url }}" target="_blank" rel="noopener noreferrer">Kunjungi Web <i class="fas fa-external-link-alt"></i></a>
                            @endif
                        </div>
                    </div>
                </article>
                @endforeach
            </div>

            <div class="elc-section-cta">
                <a href="{{ url('/portofolio') }}" class="elc-btn elc-btn-outline">
                    <span>Lihat Semua Portofolio</span>
                    <i class="fas fa-arrow-right"></i>
                </a>
            </div>
        </div>
    </section>
    @endif

    <!-- 7. Blog & Insight Terbaru -->
    @if(isset($artikels) && $artikels->count() > 0)
    <section class="elc-blog">
        <div class="elc-container">
            <div class="elc-blog-head" data-aos="fade-up">
                <div>
                    <span class="elc-badge">Blog &amp; Insight</span>
                    <h2 class="elc-section-title" style="margin-bottom: 8px;">Artikel &amp; Wawasan Teknologi</h2>
                    <p class="elc-section-subtitle">Tips pemrograman, tren industri digital, dan kabar terbaru dari ekosistem Elcoding.</p>
                </div>
                <a href="{{ url('/blog') }}" class="elc-btn elc-btn-outline">
                    <span>Lihat Semua Artikel</span>
                    <i class="fas fa-arrow-right"></i>
                </a>
            </div>

            <div class="elc-blog-grid">
                @foreach($artikels as $artikel)
                @php
                    $images = ['Magang-Online.webp', 'Skill-Lab.webp', 'Magang-Mahasiswa.webp'];
                    $randomImg = $images[$artikel->id % 3];
                    $bgImage = $artikel->image_path ? asset($artikel->image_path) : asset('assets/wp-content/uploads/2026/02/' . $randomImg);
                    $catName = $artikel->category ?: 'Update';
                @endphp
                <article class="elc-blog-card" data-aos="fade-up" data-aos-delay="{{ $loop->iteration * 90 }}">
                    <a href="{{ url('/blog/' . $artikel->id) }}" class="elc-blog-img" style="background-image: url('{{ $bgImage }}');" aria-label="{{ $artikel->title }}"></a>
                    <div class="elc-blog-body">
                        <span class="elc-blog-cat">{{ $catName }}</span>
                        <h3><a href="{{ url('/blog/' . $artikel->id) }}">{{ \Illuminate\Support\Str::limit($artikel->title, 55) }}</a></h3>
                        <p class="elc-blog-excerpt">{{ \Illuminate\Support\Str::limit(strip_tags($artikel->content ?? 'Blog informatif dari Elcoding membahas berbagai topik seputar teknologi, pemrograman, dan dunia digital...'), 95) }}</p>
                        <div class="elc-blog-meta">
                            <span><i class="far fa-calendar-alt"></i> {{ $artikel->published_at ? \Carbon\Carbon::parse($artikel->published_at)->format('d M Y') : $artikel->created_at->format('d M Y') }}</span>
                            <a href="{{ url('/blog/' . $artikel->id) }}" class="elc-blog-read">Baca <i class="fas fa-arrow-right"></i></a>
                        </div>
                    </div>
                </article>
                @endforeach
            </div>
        </div>
    </section>
    @endif

    <!-- 8. Testimoni Section -->
    <section class="elc-testimonials">
        <div class="elc-container">
            <div class="elc-section-head is-center" data-aos="fade-up">
                <span class="elc-badge">Testimoni</span>
                <h2 class="elc-section-title">Cerita Sukses Bersama Elcoding</h2>
                <p class="elc-section-subtitle">Pengalaman nyata dari siswa, orang tua, dan peserta program pelatihan yang bertumbuh bersama kami.</p>
            </div>

            <div class="elc-ts-card" id="elcTsCard" data-aos="fade-up" data-aos-delay="100">
                <i class="fas fa-quote-right elc-ts-watermark" aria-hidden="true"></i>

                <div class="elc-ts-track" id="elcTsTrack">
                    <div class="elc-ts-slide">
                        <div class="elc-ts-photo">
                            <img src="{{ asset('assets/wp-content/uploads/2026/02/testimoni-1.jpg') }}" alt="Testimoni Afif Putra" loading="lazy">
                        </div>
                        <div class="elc-ts-content">
                            <div class="elc-ts-stars" aria-label="Rating 5 dari 5">
                                <i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i>
                            </div>
                            <h3 class="elc-ts-quote">"Pengajar, waktu, dan fasilitas beda dari tempat kursus lain. Tempatnya sangat recommended."</h3>
                            <p class="elc-ts-desc">Karena pengajar, waktu, dan fasilitas beda dari tempat kursus lain. Perkembangan anak sangat positif saat kegiatan liburan putra sangat related dengan menambah ilmu design khususnya di Canva. Tempatnya sangat recommended.</p>
                            <div class="elc-ts-footer">
                                <div>
                                    <span class="elc-ts-name">AFIF PUTRA</span>
                                    <span class="elc-ts-role">(SMA IT-MAGELANG) DESAIN &amp; AI</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="elc-ts-slide">
                        <div class="elc-ts-photo">
                            <img src="{{ asset('assets/wp-content/uploads/2026/02/testimoni-2.jpg') }}" alt="Testimoni Risqi Akbar" loading="lazy">
                        </div>
                        <div class="elc-ts-content">
                            <div class="elc-ts-stars" aria-label="Rating 5 dari 5">
                                <i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i>
                            </div>
                            <h3 class="elc-ts-quote">"Peningkatan nilai anak di sekolah menjadi naik serta anak bisa mengikuti pelajaran."</h3>
                            <p class="elc-ts-desc">Kami mempercayakan ELC ini sebagai kursus komputer supaya anak tidak tertinggal komputer, dan peningkatan nilai anak di sekolah menjadi naik serta anak bisa mengikuti pelajaran khususnya di skill Artificial Intelligence (AI) &amp; Coding.</p>
                            <div class="elc-ts-footer">
                                <div>
                                    <span class="elc-ts-name">Risqi Akbar</span>
                                    <span class="elc-ts-role">(SMK SLAWI) CODING FOR KIDS</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="elc-ts-slide">
                        <div class="elc-ts-photo">
                            <img src="{{ asset('assets/wp-content/uploads/2026/02/testimoni-3.jpg') }}" alt="Testimoni Josias" loading="lazy">
                        </div>
                        <div class="elc-ts-content">
                            <div class="elc-ts-stars" aria-label="Rating 5 dari 5">
                                <i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i>
                            </div>
                            <h3 class="elc-ts-quote">"Pengajarnya baik dan pembelajarannya asyik, bisa belajar buat website dengan cepat dan seru."</h3>
                            <p class="elc-ts-desc">Pengajarnya baik dan pembelajarannya asyik, sehingga Josias bisa belajar Coding for Kids "Fun With Code &amp; Web" dan mampu membuat website dengan cepat dan seru apalagi untuk pemula.</p>
                            <div class="elc-ts-footer">
                                <div>
                                    <span class="elc-ts-name">JOSIAS</span>
                                    <span class="elc-ts-role">(SMP PIUS TEGAL) CODING FOR KIDS</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="elc-ts-controls">
                    <span class="elc-ts-counter" id="elcTsCounter">01 / 03</span>
                    <div class="elc-ts-dots" id="elcTsDots">
                        <button type="button" class="elc-ts-dot is-active" data-ts-slide="0" aria-label="Testimoni 1"></button>
                        <button type="button" class="elc-ts-dot" data-ts-slide="1" aria-label="Testimoni 2"></button>
                        <button type="button" class="elc-ts-dot" data-ts-slide="2" aria-label="Testimoni 3"></button>
                    </div>
                    <div class="elc-ts-nav">
                        <button type="button" class="elc-ts-btn" id="elcTsPrev" aria-label="Testimoni sebelumnya"><i class="fas fa-arrow-left"></i></button>
                        <button type="button" class="elc-ts-btn" id="elcTsNext" aria-label="Testimoni berikutnya"><i class="fas fa-arrow-right"></i></button>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- 9. Consolidated Final CTA Banner -->
    <section class="elc-cta-section">
        <div class="elc-container">
            <div class="elc-cta-banner" data-aos="fade-up">
                <div class="elc-cta-inner">
                    <span class="elc-badge">Mulai Langkah Anda</span>
                    <h2>Siap Membangun Produk Digital atau Karir IT Anda?</h2>
                    <p>Konsultasikan kebutuhan pembuatan aplikasi bisnis Anda atau pilih program kursus terbaik sesuai minat dan tujuan karir Anda bersama tim Elcoding hari ini.</p>
                    <div class="elc-cta-actions">
                        <a href="{{ $whatsappUrl }}" target="_blank" rel="noopener noreferrer" class="elc-btn elc-btn-white">
                            <i class="fab fa-whatsapp"></i>
                            <span>Konsultasi Gratis via WhatsApp</span>
                        </a>
                        <a href="{{ url('/program-kursus') }}" class="elc-btn elc-btn-glass">
                            <span>Daftar Program Kursus</span>
                            <i class="fas fa-arrow-right"></i>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    </section>

</div>

@push('scripts')
<script src="https://unpkg.com/aos@2.3.1/dist/aos.js"></script>
<script>
document.addEventListener('DOMContentLoaded', function() {
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 750,
            once: true,
            offset: 80,
        });
    }

    // 1. Hero Crossfade Slider
    const heroSection = document.getElementById('elcHero');
    const heroSlides = document.querySelectorAll('.elc-hero-slide');
    const heroDots = document.querySelectorAll('#elcHeroDots .elc-hero-dot');
    const heroCounter = document.getElementById('elcHeroCounter');

    if (heroSlides.length > 0) {
        let heroIndex = 0;
        let heroTimer = null;

        const showHeroSlide = (idx) => {
            heroIndex = (idx + heroSlides.length) % heroSlides.length;
            heroSlides.forEach((slide, i) => slide.classList.toggle('is-active', i === heroIndex));
            heroDots.forEach((dot, i) => dot.classList.toggle('is-active', i === heroIndex));
            if (heroCounter) {
                heroCounter.textContent = String(heroIndex + 1).padStart(2, '0') + ' / ' + String(heroSlides.length).padStart(2, '0');
            }
        };

        const startHeroTimer = () => {
            if (heroTimer) clearInterval(heroTimer);
            heroTimer = setInterval(() => showHeroSlide(heroIndex + 1), 5500);
        };

        heroDots.forEach((dot) => {
            dot.addEventListener('click', () => {
                const target = parseInt(dot.getAttribute('data-slide'), 10);
                if (!Number.isNaN(target)) {
                    showHeroSlide(target);
                    startHeroTimer();
                }
            });
        });

        if (heroSection) {
            heroSection.addEventListener('mouseenter', () => {
                if (heroTimer) clearInterval(heroTimer);
            });
            heroSection.addEventListener('mouseleave', startHeroTimer);
        }

        startHeroTimer();
    }

    // 2. Layanan & Ekosistem Tabs
    const serviceTabs = document.querySelectorAll('.elc-service-tab');
    const servicePanels = document.querySelectorAll('.elc-service-panel');

    if (serviceTabs.length > 0 && servicePanels.length > 0) {
        serviceTabs.forEach((tab) => {
            tab.addEventListener('click', () => {
                const targetId = tab.getAttribute('data-service-target');
                const targetPanel = targetId ? document.getElementById(targetId) : null;
                if (!targetPanel) return;

                serviceTabs.forEach((t) => {
                    t.classList.remove('is-active');
                    t.setAttribute('aria-selected', 'false');
                });
                servicePanels.forEach((p) => p.classList.remove('is-active'));

                tab.classList.add('is-active');
                tab.setAttribute('aria-selected', 'true');
                targetPanel.classList.add('is-active');
            });
        });
    }

    // 3. Portfolio Category Filter
    const filterButtons = document.querySelectorAll('.elc-filter-btn');
    const portfolioCards = document.querySelectorAll('.elc-portfolio-card');

    if (filterButtons.length > 0 && portfolioCards.length > 0) {
        filterButtons.forEach((btn) => {
            btn.addEventListener('click', () => {
                const filterVal = btn.getAttribute('data-filter');
                filterButtons.forEach((b) => b.classList.remove('is-active'));
                btn.classList.add('is-active');

                portfolioCards.forEach((card) => {
                    const match = filterVal === 'all' || card.getAttribute('data-category') === filterVal;
                    if (match) {
                        card.style.display = 'flex';
                        requestAnimationFrame(() => { card.style.opacity = '1'; });
                    } else {
                        card.style.opacity = '0';
                        setTimeout(() => {
                            if (card.style.opacity === '0') card.style.display = 'none';
                        }, 240);
                    }
                });
            });
        });
    }

    // 4. Testimonial Slider with Auto-Play, Dots & Touch Swipe
    const tsCard = document.getElementById('elcTsCard');
    const tsTrack = document.getElementById('elcTsTrack');
    const tsSlides = document.querySelectorAll('#elcTsTrack .elc-ts-slide');
    const tsDots = document.querySelectorAll('#elcTsDots .elc-ts-dot');
    const tsCounter = document.getElementById('elcTsCounter');
    const tsPrev = document.getElementById('elcTsPrev');
    const tsNext = document.getElementById('elcTsNext');

    if (tsTrack && tsSlides.length > 0) {
        let tsIndex = 0;
        let tsTimer = null;
        let touchStartX = 0;

        const updateTs = (idx) => {
            tsIndex = (idx + tsSlides.length) % tsSlides.length;
            tsTrack.style.transform = `translateX(-${tsIndex * 100}%)`;
            tsDots.forEach((dot, i) => dot.classList.toggle('is-active', i === tsIndex));
            if (tsCounter) {
                tsCounter.textContent = String(tsIndex + 1).padStart(2, '0') + ' / ' + String(tsSlides.length).padStart(2, '0');
            }
        };

        const startTsTimer = () => {
            if (tsTimer) clearInterval(tsTimer);
            tsTimer = setInterval(() => updateTs(tsIndex + 1), 6500);
        };

        if (tsPrev) {
            tsPrev.addEventListener('click', () => {
                updateTs(tsIndex - 1);
                startTsTimer();
            });
        }

        if (tsNext) {
            tsNext.addEventListener('click', () => {
                updateTs(tsIndex + 1);
                startTsTimer();
            });
        }

        tsDots.forEach((dot) => {
            dot.addEventListener('click', () => {
                const target = parseInt(dot.getAttribute('data-ts-slide'), 10);
                if (!Number.isNaN(target)) {
                    updateTs(target);
                    startTsTimer();
                }
            });
        });

        if (tsCard) {
            tsCard.addEventListener('mouseenter', () => {
                if (tsTimer) clearInterval(tsTimer);
            });
            tsCard.addEventListener('mouseleave', startTsTimer);
            tsCard.addEventListener('touchstart', (e) => {
                touchStartX = e.changedTouches[0].clientX;
                if (tsTimer) clearInterval(tsTimer);
            }, { passive: true });
            tsCard.addEventListener('touchend', (e) => {
                const diff = touchStartX - e.changedTouches[0].clientX;
                if (Math.abs(diff) > 45) {
                    updateTs(diff > 0 ? tsIndex + 1 : tsIndex - 1);
                }
                startTsTimer();
            }, { passive: true });
        }

        startTsTimer();
    }
});
</script>
@endpush

@push('schema')
<script type="application/ld+json">
{
  "@@context": "https://schema.org",
  "@@type": "LocalBusiness",
  "name": "Elcoding Academy",
  "image": "{{ asset('gambar/aset/logo.png?v=2') }}",
  "@@id": "{{ url('/') }}",
  "url": "{{ url('/') }}",
  "telephone": "+6281476652656, +6287762334232",
  "address": {
    "@@type": "PostalAddress",
    "streetAddress": "CitraLand Tegal blok Belleza Plaza Lt.2",
    "addressLocality": "Tegal",
    "addressRegion": "Jawa Tengah",
    "addressCountry": "ID"
  }
}
</script>
@endpush
</x-layout>
