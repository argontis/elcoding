<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
    <title>Demo HP: {{ $activeDemo['name'] }} — Elcoding SaaS UMKM</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
    <style>
        :root {
            --theme: {{ $activeDemo['theme_color'] }};
            --theme-light: {{ $activeDemo['theme_light'] }};
            --wa: #16A34A;
            --wa-dark: #15803D;
            --bg-page: #F1F5F9;
            --bg-app: #F8FAFC;
            --surface: #FFFFFF;
            --text-main: #0F172A;
            --text-muted: #64748B;
            --border: #E2E8F0;
        }

        * {
            box-sizing: border-box;
            -webkit-tap-highlight-color: transparent;
        }

        body {
            margin: 0;
            font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
            background: var(--bg-page);
            color: var(--text-main);
            min-height: 100vh;
        }

        /* Desktop Two-Column Showcase Wrapper */
        .showcase-wrapper {
            max-width: 1140px;
            margin: 0 auto;
            padding: 28px 24px;
            display: grid;
            grid-template-columns: 400px 1fr;
            gap: 44px;
            align-items: start;
            min-height: 100vh;
        }

        /* Phone Frame on Desktop */
        .phone-column {
            position: sticky;
            top: 24px;
            display: flex;
            justify-content: center;
        }

        .phone-shell {
            width: 390px;
            height: 780px;
            background: var(--bg-app);
            border-radius: 40px;
            border: 10px solid #0F172A;
            box-shadow: 0 28px 65px rgba(15, 23, 42, 0.22), 0 0 0 1px rgba(255,255,255,0.2);
            position: relative;
            overflow: hidden;
            display: flex;
            flex-direction: column;
        }

        .phone-notch {
            position: absolute;
            top: 8px;
            left: 50%;
            transform: translateX(-50%);
            width: 110px;
            height: 20px;
            background: #0F172A;
            border-radius: 14px;
            z-index: 40;
            pointer-events: none;
        }

        /* App Header inside Phone */
        .app-header {
            background: var(--surface);
            border-bottom: 1px solid var(--border);
            padding: 32px 16px 12px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 10px;
            z-index: 20;
            flex-shrink: 0;
        }

        .app-brand {
            display: flex;
            align-items: center;
            gap: 10px;
            min-width: 0;
        }

        .app-brand-icon {
            width: 40px;
            height: 40px;
            border-radius: 12px;
            background: var(--theme-light);
            color: var(--theme);
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 18px;
            flex-shrink: 0;
        }

        .app-brand-text {
            min-width: 0;
        }

        .app-brand-text h1 {
            margin: 0;
            font-size: 15px;
            font-weight: 800;
            color: var(--text-main);
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
        }

        .app-brand-text span {
            display: block;
            font-size: 11.5px;
            font-weight: 600;
            color: var(--text-muted);
        }

        .mobile-switch-select {
            display: none;
            font-family: inherit;
            font-size: 12px;
            font-weight: 700;
            color: var(--theme);
            background: var(--theme-light);
            border: 1px solid transparent;
            border-radius: 10px;
            padding: 8px 10px;
            min-height: 38px;
            cursor: pointer;
        }

        .demo-pill-tag {
            font-size: 11px;
            font-weight: 800;
            color: var(--theme);
            background: var(--theme-light);
            padding: 5px 10px;
            border-radius: 20px;
            white-space: nowrap;
        }

        /* Scrollable App Content */
        .app-scroll {
            flex: 1;
            overflow-y: auto;
            padding: 14px 14px 96px;
            -webkit-overflow-scrolling: touch;
        }

        .tab-panel {
            display: none;
        }

        .tab-panel.active {
            display: block;
        }

        /* Hero Metric Card */
        .hero-card {
            background: linear-gradient(135deg, var(--theme) 0%, #0F172A 160%);
            color: #FFFFFF;
            border-radius: 20px;
            padding: 18px;
            box-shadow: 0 10px 24px rgba(15, 23, 42, 0.14);
            margin-bottom: 14px;
        }

        .hero-label {
            font-size: 12px;
            font-weight: 700;
            opacity: 0.9;
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-bottom: 6px;
        }

        .hero-amount {
            font-size: 28px;
            font-weight: 800;
            letter-spacing: -0.5px;
            margin: 0 0 14px;
        }

        .hero-split {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 10px;
        }

        .hero-split-box {
            background: rgba(255, 255, 255, 0.15);
            border-radius: 12px;
            padding: 9px 11px;
        }

        .hero-split-box small {
            display: block;
            font-size: 11px;
            opacity: 0.9;
            margin-bottom: 2px;
        }

        .hero-split-box strong {
            font-size: 14px;
            font-weight: 800;
        }

        /* Primary Big CTA */
        .btn-primary-big {
            width: 100%;
            min-height: 52px;
            border: none;
            border-radius: 16px;
            background: var(--theme);
            color: #FFFFFF;
            font-family: inherit;
            font-size: 15.5px;
            font-weight: 800;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
            cursor: pointer;
            box-shadow: 0 8px 18px rgba(15, 23, 42, 0.12);
            margin-bottom: 14px;
            transition: transform 0.15s ease;
        }

        .btn-primary-big:active {
            transform: scale(0.98);
        }

        /* Quick Counters */
        .counter-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 8px;
            margin-bottom: 14px;
        }

        .counter-card {
            background: var(--surface);
            border: 1px solid var(--border);
            border-radius: 14px;
            padding: 12px 8px;
            text-align: center;
            cursor: pointer;
            transition: border-color 0.2s ease;
        }

        .counter-card:hover {
            border-color: var(--theme);
        }

        .counter-num {
            font-size: 20px;
            font-weight: 800;
            color: var(--text-main);
            line-height: 1.1;
        }

        .counter-label {
            font-size: 11.5px;
            font-weight: 600;
            color: var(--text-muted);
            margin-top: 4px;
        }

        /* WA Auto Report Card */
        .wa-preview-card {
            background: #ECFDF5;
            border: 1px solid #A7F3D0;
            border-radius: 18px;
            padding: 15px;
            margin-bottom: 14px;
        }

        .wa-preview-head {
            display: flex;
            align-items: center;
            gap: 10px;
            margin-bottom: 8px;
        }

        .wa-icon-circle {
            width: 36px;
            height: 36px;
            border-radius: 10px;
            background: var(--wa);
            color: #FFFFFF;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 18px;
            flex-shrink: 0;
        }

        .wa-preview-head h3 {
            margin: 0;
            font-size: 14px;
            font-weight: 800;
            color: #064E3B;
        }

        .wa-preview-head span {
            font-size: 11.5px;
            font-weight: 600;
            color: #047857;
        }

        .wa-preview-snippet {
            background: #FFFFFF;
            border-radius: 12px;
            padding: 10px 12px;
            font-size: 12.5px;
            line-height: 1.5;
            color: #1E293B;
            border: 1px solid #D1FAE5;
            margin-bottom: 10px;
        }

        .btn-wa-block {
            width: 100%;
            min-height: 44px;
            border: none;
            border-radius: 12px;
            background: var(--wa);
            color: #FFFFFF;
            font-family: inherit;
            font-size: 13.5px;
            font-weight: 800;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
            cursor: pointer;
            text-decoration: none;
        }

        .btn-wa-block:hover {
            background: var(--wa-dark);
        }

        /* Section Title inside App */
        .app-section-title {
            font-size: 14px;
            font-weight: 800;
            color: var(--text-main);
            margin: 6px 0 10px;
            display: flex;
            align-items: center;
            justify-content: space-between;
        }

        /* Filter Chips */
        .filter-row {
            display: flex;
            gap: 8px;
            overflow-x: auto;
            padding-bottom: 6px;
            margin-bottom: 10px;
            scrollbar-width: none;
        }

        .filter-row::-webkit-scrollbar {
            display: none;
        }

        .filter-chip {
            border: 1px solid var(--border);
            background: var(--surface);
            color: var(--text-muted);
            font-family: inherit;
            font-size: 12.5px;
            font-weight: 700;
            padding: 8px 14px;
            border-radius: 20px;
            white-space: nowrap;
            cursor: pointer;
            min-height: 38px;
        }

        .filter-chip.active {
            background: var(--theme);
            color: #FFFFFF;
            border-color: var(--theme);
        }

        /* Record Cards */
        .record-card {
            background: var(--surface);
            border: 1px solid var(--border);
            border-radius: 16px;
            padding: 14px;
            margin-bottom: 10px;
            box-shadow: 0 2px 8px rgba(15, 23, 42, 0.03);
        }

        .record-top {
            display: flex;
            align-items: flex-start;
            justify-content: space-between;
            gap: 8px;
            margin-bottom: 6px;
        }

        .record-name {
            font-size: 15px;
            font-weight: 800;
            color: var(--text-main);
            margin: 0;
        }

        .record-sub {
            font-size: 12.5px;
            color: var(--text-muted);
            font-weight: 600;
            margin-top: 2px;
        }

        .status-badge {
            font-size: 11px;
            font-weight: 800;
            padding: 4px 10px;
            border-radius: 20px;
            white-space: nowrap;
        }

        .badge-amber { background: #FEF3C7; color: #B45309; }
        .badge-sky { background: #E0F2FE; color: #0369A1; }
        .badge-emerald { background: #D1FAE5; color: #047857; }
        .badge-red { background: #FEE2E2; color: #B91C1C; }
        .badge-slate { background: #F1F5F9; color: #475569; }
        .badge-violet { background: #EDE9FE; color: #6D28D9; }

        .record-meta {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 8px 0;
            border-top: 1px dashed var(--border);
            border-bottom: 1px dashed var(--border);
            margin: 8px 0 10px;
            font-size: 13px;
        }

        .record-price {
            font-size: 15.5px;
            font-weight: 800;
            color: var(--text-main);
        }

        .record-actions {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 8px;
        }

        .btn-card-action {
            min-height: 42px;
            border-radius: 12px;
            border: 1px solid var(--border);
            background: #F8FAFC;
            color: var(--text-main);
            font-family: inherit;
            font-size: 12.5px;
            font-weight: 800;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 6px;
            cursor: pointer;
            padding: 6px 8px;
        }

        .btn-card-action.primary {
            background: var(--theme-light);
            color: var(--theme);
            border-color: transparent;
        }

        .btn-card-action.wa {
            background: #DCFCE7;
            color: #15803D;
            border-color: transparent;
        }

        /* Rekap Tab Cards */
        .rekap-box {
            background: var(--surface);
            border: 1px solid var(--border);
            border-radius: 16px;
            padding: 15px;
            margin-bottom: 12px;
        }

        .rekap-row {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 9px 0;
            border-bottom: 1px solid #F1F5F9;
            font-size: 13.5px;
        }

        .rekap-row:last-child {
            border-bottom: none;
            padding-bottom: 0;
        }

        .rekap-row strong {
            font-weight: 800;
            color: var(--text-main);
        }

        /* Langganan Tab Cards */
        .trial-banner {
            background: linear-gradient(135deg, #059669 0%, #047857 100%);
            color: #FFFFFF;
            border-radius: 16px;
            padding: 14px 16px;
            margin-bottom: 12px;
        }

        .trial-banner h3 {
            margin: 0 0 4px;
            font-size: 15px;
            font-weight: 800;
        }

        .trial-banner p {
            margin: 0;
            font-size: 12.5px;
            opacity: 0.92;
        }

        .tier-card {
            background: var(--surface);
            border: 1.5px solid var(--border);
            border-radius: 16px;
            padding: 15px;
            margin-bottom: 12px;
        }

        .tier-card.featured {
            border-color: var(--theme);
            box-shadow: 0 8px 20px rgba(15, 23, 42, 0.06);
        }

        .tier-head {
            display: flex;
            align-items: baseline;
            justify-content: space-between;
            margin-bottom: 8px;
        }

        .tier-head h4 {
            margin: 0;
            font-size: 15px;
            font-weight: 800;
        }

        .tier-price {
            font-size: 16px;
            font-weight: 800;
            color: var(--theme);
        }

        .tier-list {
            margin: 0;
            padding-left: 18px;
            font-size: 12.5px;
            color: #334155;
            line-height: 1.65;
        }

        .btn-reset-subtle {
            width: 100%;
            min-height: 44px;
            background: #FFFFFF;
            border: 1px solid var(--border);
            color: var(--text-muted);
            border-radius: 12px;
            font-family: inherit;
            font-size: 13px;
            font-weight: 700;
            cursor: pointer;
            margin-top: 8px;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 6px;
        }

        /* Bottom Navigation (4 Tabs) */
        .bottom-nav {
            position: absolute;
            bottom: 0;
            left: 0;
            right: 0;
            height: 74px;
            background: #FFFFFF;
            border-top: 1px solid var(--border);
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            padding: 6px 6px 10px;
            z-index: 30;
        }

        .nav-tab {
            border: none;
            background: transparent;
            color: var(--text-muted);
            font-family: inherit;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 4px;
            cursor: pointer;
            border-radius: 12px;
            min-height: 48px;
            font-size: 11px;
            font-weight: 700;
        }

        .nav-tab i {
            font-size: 18px;
        }

        .nav-tab.active {
            color: var(--theme);
            background: var(--theme-light);
        }

        /* Modals inside Phone Shell on Desktop, Fixed on Mobile */
        .app-modal {
            position: absolute;
            inset: 0;
            background: rgba(15, 23, 42, 0.55);
            z-index: 50;
            display: none;
            align-items: flex-end;
            justify-content: center;
        }

        .app-modal.open {
            display: flex;
        }

        .modal-sheet {
            background: #FFFFFF;
            width: 100%;
            max-height: 88%;
            overflow-y: auto;
            border-radius: 24px 24px 0 0;
            padding: 18px 16px 24px;
            box-shadow: 0 -10px 30px rgba(0, 0, 0, 0.15);
        }

        .modal-head {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-bottom: 14px;
        }

        .modal-head h3 {
            margin: 0;
            font-size: 16px;
            font-weight: 800;
        }

        .modal-close {
            width: 36px;
            height: 36px;
            border-radius: 10px;
            border: none;
            background: #F1F5F9;
            color: #475569;
            font-size: 16px;
            cursor: pointer;
        }

        .form-group {
            margin-bottom: 12px;
        }

        .form-label {
            display: block;
            font-size: 12.5px;
            font-weight: 700;
            color: #334155;
            margin-bottom: 6px;
        }

        .form-input {
            width: 100%;
            min-height: 44px;
            border: 1.5px solid var(--border);
            border-radius: 12px;
            padding: 10px 12px;
            font-family: inherit;
            font-size: 14px;
            color: var(--text-main);
            background: #FFFFFF;
        }

        .form-input:focus {
            outline: none;
            border-color: var(--theme);
        }

        .preset-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 8px;
        }

        .preset-btn {
            border: 1.5px solid var(--border);
            background: #FFFFFF;
            border-radius: 12px;
            padding: 10px;
            text-align: left;
            cursor: pointer;
            font-family: inherit;
        }

        .preset-btn.active {
            border-color: var(--theme);
            background: var(--theme-light);
        }

        .preset-btn strong {
            display: block;
            font-size: 12.5px;
            color: var(--text-main);
        }

        .preset-btn span {
            font-size: 11.5px;
            font-weight: 700;
            color: var(--theme);
        }

        .stepper-wrap {
            display: flex;
            align-items: center;
            gap: 10px;
        }

        .stepper-btn {
            width: 44px;
            height: 44px;
            border-radius: 12px;
            border: 1px solid var(--border);
            background: #F8FAFC;
            font-size: 18px;
            font-weight: 800;
            cursor: pointer;
        }

        .stepper-val {
            font-size: 16px;
            font-weight: 800;
            min-width: 72px;
            text-align: center;
        }

        .toggle-pair {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 8px;
        }

        .toggle-btn {
            min-height: 44px;
            border: 1.5px solid var(--border);
            border-radius: 12px;
            background: #FFFFFF;
            font-family: inherit;
            font-size: 13.5px;
            font-weight: 700;
            cursor: pointer;
        }

        .toggle-btn.active {
            border-color: var(--theme);
            background: var(--theme-light);
            color: var(--theme);
        }

        /* WhatsApp Chat Bubble Preview */
        .wa-chat-bg {
            background: #ECE5DD;
            border-radius: 14px;
            padding: 12px;
            margin-bottom: 12px;
        }

        .wa-bubble {
            background: #E7FFDB;
            border-radius: 12px;
            padding: 10px 12px;
            font-size: 13px;
            line-height: 1.55;
            color: #111827;
            white-space: pre-wrap;
            box-shadow: 0 1px 2px rgba(0,0,0,0.08);
        }

        /* Toast */
        .app-toast {
            position: absolute;
            top: 86px;
            left: 16px;
            right: 16px;
            background: #0F172A;
            color: #FFFFFF;
            padding: 10px 14px;
            border-radius: 12px;
            font-size: 12.5px;
            font-weight: 700;
            z-index: 60;
            display: none;
            align-items: center;
            gap: 8px;
            box-shadow: 0 8px 20px rgba(0,0,0,0.2);
        }

        .app-toast.show {
            display: flex;
        }

        /* Right Desktop Info Column */
        .info-column {
            padding-top: 12px;
        }

        .back-link {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            font-size: 13.5px;
            font-weight: 700;
            color: var(--text-muted);
            text-decoration: none;
            margin-bottom: 18px;
        }

        .back-link:hover {
            color: var(--theme);
        }

        .switcher-label {
            font-size: 12px;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.7px;
            color: var(--text-muted);
            margin-bottom: 10px;
        }

        .vertical-pills {
            display: flex;
            flex-wrap: wrap;
            gap: 10px;
            margin-bottom: 24px;
        }

        .vertical-pill {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            padding: 10px 16px;
            border-radius: 14px;
            background: #FFFFFF;
            border: 1.5px solid var(--border);
            color: var(--text-main);
            font-size: 13.5px;
            font-weight: 700;
            text-decoration: none;
            transition: all 0.2s ease;
        }

        .vertical-pill:hover {
            border-color: var(--theme);
        }

        .vertical-pill.active {
            background: var(--theme);
            border-color: var(--theme);
            color: #FFFFFF;
            box-shadow: 0 8px 18px rgba(15, 23, 42, 0.12);
        }

        .info-title {
            font-size: 30px;
            font-weight: 800;
            color: var(--text-main);
            margin: 0 0 10px;
            line-height: 1.25;
        }

        .info-subtitle {
            font-size: 15.5px;
            color: #475569;
            line-height: 1.6;
            margin: 0 0 22px;
        }

        .benefit-box {
            background: #FFFFFF;
            border: 1px solid var(--border);
            border-radius: 20px;
            padding: 20px 22px;
            margin-bottom: 20px;
        }

        .benefit-item {
            display: flex;
            align-items: flex-start;
            gap: 12px;
            margin-bottom: 14px;
        }

        .benefit-item:last-child {
            margin-bottom: 0;
        }

        .benefit-check {
            width: 28px;
            height: 28px;
            border-radius: 8px;
            background: var(--theme-light);
            color: var(--theme);
            display: flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
            font-size: 13px;
        }

        .benefit-item strong {
            display: block;
            font-size: 14.5px;
            color: var(--text-main);
            margin-bottom: 2px;
        }

        .benefit-item span {
            font-size: 13px;
            color: var(--text-muted);
        }

        .desktop-cta-row {
            display: flex;
            flex-wrap: wrap;
            gap: 12px;
            align-items: center;
        }

        .btn-desktop-wa {
            display: inline-flex;
            align-items: center;
            gap: 10px;
            padding: 15px 24px;
            border-radius: 16px;
            background: var(--wa);
            color: #FFFFFF;
            font-size: 15px;
            font-weight: 800;
            text-decoration: none;
            box-shadow: 0 8px 20px rgba(22, 163, 74, 0.25);
        }

        .btn-desktop-wa:hover {
            background: var(--wa-dark);
        }

        .btn-desktop-reset {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            padding: 14px 18px;
            border-radius: 16px;
            background: #FFFFFF;
            border: 1.5px solid var(--border);
            color: #475569;
            font-family: inherit;
            font-size: 14px;
            font-weight: 700;
            cursor: pointer;
        }

        .tip-note {
            margin-top: 16px;
            font-size: 13px;
            color: var(--text-muted);
            display: flex;
            align-items: center;
            gap: 8px;
        }

        /* Mobile Fullscreen Native Experience (<= 640px) */
        @media (max-width: 960px) {
            .showcase-wrapper {
                grid-template-columns: 1fr;
                gap: 24px;
            }
            .phone-column {
                position: static;
            }
        }

        @media (max-width: 640px) {
            body {
                background: var(--bg-app);
            }
            .showcase-wrapper {
                display: block;
                padding: 0;
            }
            .info-column {
                display: none;
            }
            .phone-shell {
                width: 100vw;
                height: 100vh;
                height: 100dvh;
                border: none;
                border-radius: 0;
                box-shadow: none;
            }
            .phone-notch {
                display: none;
            }
            .app-header {
                padding: 12px 14px;
            }
            .demo-pill-tag {
                display: none;
            }
            .mobile-switch-select {
                display: block;
            }
            .bottom-nav {
                position: fixed;
            }
            .app-modal {
                position: fixed;
            }
            .app-toast {
                position: fixed;
                top: 72px;
            }
        }
    </style>
</head>
<body>
    <div class="showcase-wrapper">
        <!-- LEFT / FULLSCREEN MOBILE: INTERACTIVE UMKM HP APP -->
        <div class="phone-column">
            <div class="phone-shell">
                <div class="phone-notch"></div>

                <!-- Sticky Header -->
                <header class="app-header">
                    <div class="app-brand">
                        <div class="app-brand-icon">
                            <i class="{{ $activeDemo['icon'] }}"></i>
                        </div>
                        <div class="app-brand-text">
                            <h1>{{ $activeDemo['shop_name'] }}</h1>
                            <span>{{ $activeDemo['shop_location'] }} • Demo HP</span>
                        </div>
                    </div>

                    <span class="demo-pill-tag">Mode Demo</span>

                    <!-- Mobile Switcher -->
                    <select class="mobile-switch-select" aria-label="Ganti Jenis Usaha" onchange="if(this.value) window.location.href=this.value;">
                        @foreach($allDemos as $slug => $item)
                            <option value="{{ route('produk.umkm.demo', $slug) }}" {{ $slug === $vertical ? 'selected' : '' }}>
                                {{ $item['name'] }}
                            </option>
                        @endforeach
                    </select>
                </header>

                <!-- Toast Notification -->
                <div id="appToast" class="app-toast">
                    <i class="fa-solid fa-circle-check" style="color:#4ADE80;"></i>
                    <span id="appToastText">Berhasil disimpan!</span>
                </div>

                <!-- Scrollable Main Area -->
                <main class="app-scroll">
                    <!-- TAB 1: BERANDA -->
                    <section id="tab-beranda" class="tab-panel active">
                        <div class="hero-card">
                            <div class="hero-label">
                                <span id="heroLabelTitle">
                                    {{ $vertical === 'kost' ? 'Uang Sewa Bulan Ini Terkumpul' : 'Omzet Hari Ini' }}
                                </span>
                                <span id="heroCountBadge" style="background:rgba(255,255,255,0.2); padding:2px 9px; border-radius:12px;">0 Transaksi</span>
                            </div>
                            <div id="heroAmount" class="hero-amount">Rp 0</div>
                            <div class="hero-split">
                                <div class="hero-split-box">
                                    <small id="splitLeftLabel">{{ $vertical === 'kost' ? 'Sudah Lunas' : 'Uang Tunai' }}</small>
                                    <strong id="splitLeftVal">Rp 0</strong>
                                </div>
                                <div class="hero-split-box">
                                    <small id="splitRightLabel">{{ $vertical === 'kost' ? 'Belum Bayar' : 'QRIS / Transfer' }}</small>
                                    <strong id="splitRightVal">Rp 0</strong>
                                </div>
                            </div>
                        </div>

                        <button type="button" class="btn-primary-big" onclick="openInputModal()">
                            <i class="fa-solid fa-circle-plus"></i>
                            <span>{{ $activeDemo['cta_label'] }}</span>
                        </button>

                        <div id="quickCounters" class="counter-grid"></div>

                        <!-- Laporan Tutup Toko WA Preview -->
                        <div class="wa-preview-card">
                            <div class="wa-preview-head">
                                <div class="wa-icon-circle"><i class="fa-brands fa-whatsapp"></i></div>
                                <div>
                                    <h3>Laporan Tutup Toko WA</h3>
                                    <span>Kirim otomatis jam 21:00 ke HP Owner</span>
                                </div>
                            </div>
                            <div id="dailyWaSnippet" class="wa-preview-snippet"></div>
                            <button type="button" class="btn-wa-block" onclick="openDailyReportWa()">
                                <i class="fa-brands fa-whatsapp"></i>
                                <span>Kirim Contoh ke WhatsApp</span>
                            </button>
                        </div>
                    </section>

                    <!-- TAB 2: TRANSAKSI / KAMAR / SERVIS -->
                    <section id="tab-daftar" class="tab-panel">
                        <div class="app-section-title">
                            <span>Daftar {{ $activeDemo['list_tab_label'] }}</span>
                            <button type="button" onclick="openInputModal()" style="border:none; background:var(--theme-light); color:var(--theme); font-weight:800; font-size:12px; padding:6px 12px; border-radius:10px; cursor:pointer;">
                                + Tambah
                            </button>
                        </div>
                        <div id="filterChips" class="filter-row"></div>
                        <div id="recordsList"></div>
                    </section>

                    <!-- TAB 3: REKAP -->
                    <section id="tab-rekap" class="tab-panel">
                        <div class="app-section-title">
                            <span>Rekap Usaha Hari Ini</span>
                        </div>
                        <div id="rekapSummaryBox" class="rekap-box"></div>
                        <div id="rekapVerticalBox" class="rekap-box"></div>
                        <button type="button" class="btn-wa-block" onclick="openDailyReportWa()">
                            <i class="fa-brands fa-whatsapp"></i>
                            <span>Kirim Laporan Harian ke WA Owner</span>
                        </button>
                    </section>

                    <!-- TAB 4: LANGGANAN -->
                    <section id="tab-langganan" class="tab-panel">
                        <div class="trial-banner">
                            <h3><i class="fa-solid fa-gift"></i> Gratis Coba 14 Hari — Tanpa Kartu Kredit</h3>
                            <p>Langsung dibantu setup menu & harga usaha Anda lewat WhatsApp sampai siap pakai.</p>
                        </div>

                        <div class="tier-card">
                            <div class="tier-head">
                                <h4>Paket Hemat</h4>
                                <span class="tier-price">Rp 49.000/bln</span>
                            </div>
                            <ul class="tier-list">
                                <li>Cukup pakai 1 HP Android (tanpa laptop)</li>
                                <li>Catat transaksi & pelanggan tanpa batas</li>
                                <li>Kirim nota / tagihan ke WA 1 klik</li>
                                <li>Gratis dibantu setup awal via WhatsApp</li>
                            </ul>
                        </div>

                        <div class="tier-card featured">
                            <div class="tier-head">
                                <h4>Paket Bos Tenang <span style="font-size:11px; background:var(--theme-light); color:var(--theme); padding:2px 8px; border-radius:10px; margin-left:4px;">Rekomendasi</span></h4>
                                <span class="tier-price">Rp 99.000/bln</span>
                            </div>
                            <ul class="tier-list">
                                <li>Semua fitur Paket Hemat</li>
                                <li>Laporan tutup toko otomatis ke WA Owner tiap malam</li>
                                <li>Hitung komisi kapster / mekanik otomatis</li>
                                <li>Bisa dipakai hingga 3 HP karyawan</li>
                            </ul>
                        </div>

                        <a href="https://wa.me/{{ $waNumber }}?text={{ urlencode('Halo Elcoding, saya sudah coba demo HP ' . $activeDemo['name'] . ' dan mau daftar Gratis Coba 14 Hari.') }}"
                           target="_blank"
                           class="btn-wa-block"
                           style="min-height:50px; font-size:14.5px; margin-top:4px;">
                            <i class="fa-brands fa-whatsapp"></i>
                            <span>Daftar via WhatsApp Sekarang</span>
                        </a>

                        <button type="button" class="btn-reset-subtle" onclick="resetDemoData()">
                            <i class="fa-solid fa-rotate-left"></i>
                            <span>Reset Data Demo ke Awal</span>
                        </button>

                        <a href="{{ route('produk.saas.index') }}" class="btn-reset-subtle" style="text-decoration:none;">
                            <i class="fa-solid fa-arrow-left"></i>
                            <span>Kembali ke Katalog Aplikasi</span>
                        </a>
                    </section>
                </main>

                <!-- Fixed Bottom Navigation (4 Tabs) -->
                <nav class="bottom-nav" aria-label="Navigasi Aplikasi">
                    <button type="button" class="nav-tab active" data-tab="beranda" onclick="switchTab('beranda')">
                        <i class="fa-solid fa-house"></i>
                        <span>Beranda</span>
                    </button>
                    <button type="button" class="nav-tab" data-tab="daftar" onclick="switchTab('daftar')">
                        <i class="{{ $activeDemo['icon'] }}"></i>
                        <span>{{ $activeDemo['list_tab_label'] }}</span>
                    </button>
                    <button type="button" class="nav-tab" data-tab="rekap" onclick="switchTab('rekap')">
                        <i class="fa-solid fa-chart-pie"></i>
                        <span>Rekap</span>
                    </button>
                    <button type="button" class="nav-tab" data-tab="langganan" onclick="switchTab('langganan')">
                        <i class="fa-solid fa-tags"></i>
                        <span>Langganan</span>
                    </button>
                </nav>

                <!-- MODAL 1: QUICK INPUT -->
                <div id="inputModal" class="app-modal" onclick="if(event.target === this) closeInputModal()">
                    <div class="modal-sheet">
                        <div class="modal-head">
                            <h3>{{ $activeDemo['cta_label'] }}</h3>
                            <button type="button" class="modal-close" onclick="closeInputModal()"><i class="fa-solid fa-xmark"></i></button>
                        </div>

                        <form id="quickForm" onsubmit="submitQuickForm(event)">
                            <div class="form-group">
                                <label class="form-label">1. Pilih Layanan / Kamar (1 Ketuk)</label>
                                <div id="presetGrid" class="preset-grid"></div>
                            </div>

                            <div class="form-group" id="qtyGroup">
                                <label class="form-label" id="qtyLabel">2. Jumlah / Berat</label>
                                <div class="stepper-wrap">
                                    <button type="button" class="stepper-btn" onclick="changeQty(-1)">-</button>
                                    <div id="qtyDisplay" class="stepper-val">1</div>
                                    <button type="button" class="stepper-btn" onclick="changeQty(1)">+</button>
                                    <div style="margin-left:auto; text-align:right;">
                                        <small style="display:block; font-size:11px; color:#64748B;">Total Harga</small>
                                        <strong id="modalTotalPreview" style="font-size:16px; color:var(--theme);">Rp 0</strong>
                                    </div>
                                </div>
                            </div>

                            <div class="form-group" id="extraFieldGroup" style="display:none;">
                                <label class="form-label" id="extraFieldLabel">Detail Tambahan</label>
                                <input type="text" id="inputExtra" class="form-input" placeholder="">
                            </div>

                            <div class="form-group" id="staffGroup" style="display:none;">
                                <label class="form-label">Pilih Karyawan / Teknisi</label>
                                <div id="staffToggle" class="toggle-pair"></div>
                            </div>

                            <div class="form-group">
                                <label class="form-label" id="customerNameLabel">Nama Pelanggan</label>
                                <input type="text" id="inputCustomer" class="form-input" placeholder="Contoh: Mas Andi" required>
                            </div>

                            <div class="form-group">
                                <label class="form-label">Nomor WhatsApp (Opsional untuk Kirim Nota)</label>
                                <input type="tel" id="inputPhone" class="form-input" placeholder="Contoh: 081234567890">
                            </div>

                            <div class="form-group">
                                <label class="form-label">Pembayaran</label>
                                <div class="toggle-pair">
                                    <button type="button" class="toggle-btn active" data-pay="Tunai" onclick="selectPayment('Tunai')">Tunai</button>
                                    <button type="button" class="toggle-btn" data-pay="QRIS" onclick="selectPayment('QRIS')">QRIS</button>
                                </div>
                            </div>

                            <button type="submit" class="btn-primary-big" style="margin-top:8px; margin-bottom:4px;">
                                <i class="fa-solid fa-check"></i>
                                <span>Simpan Sekarang</span>
                            </button>
                        </form>
                    </div>
                </div>

                <!-- MODAL 2: WHATSAPP PREVIEW -->
                <div id="waModal" class="app-modal" onclick="if(event.target === this) closeWaModal()">
                    <div class="modal-sheet">
                        <div class="modal-head">
                            <h3><i class="fa-brands fa-whatsapp" style="color:var(--wa);"></i> Kirim Pesan WhatsApp</h3>
                            <button type="button" class="modal-close" onclick="closeWaModal()"><i class="fa-solid fa-xmark"></i></button>
                        </div>

                        <div class="form-group">
                            <label class="form-label">Nomor WA Tujuan</label>
                            <input type="tel" id="waTargetPhone" class="form-input" placeholder="0812..." oninput="updateWaLink()">
                        </div>

                        <div class="wa-chat-bg">
                            <div id="waBubbleText" class="wa-bubble"></div>
                        </div>

                        <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
                            <button type="button" class="btn-card-action" onclick="copyWaMessage()">
                                <i class="fa-regular fa-copy"></i>
                                <span>Salin Pesan</span>
                            </button>
                            <a id="waOpenLink" href="#" target="_blank" class="btn-wa-block">
                                <i class="fa-brands fa-whatsapp"></i>
                                <span>Buka WhatsApp</span>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- RIGHT COLUMN ON DESKTOP: SALES & VERTICAL SWITCHER -->
        <div class="info-column">
            <a href="{{ route('produk.saas.index') }}" class="back-link">
                <i class="fa-solid fa-arrow-left"></i> Kembali ke Katalog Aplikasi UMKM
            </a>

            <div class="switcher-label">Pilih Jenis Usaha (Ganti Demo HP)</div>
            <div class="vertical-pills">
                @foreach($allDemos as $slug => $item)
                    <a href="{{ route('produk.umkm.demo', $slug) }}"
                       class="vertical-pill {{ $slug === $vertical ? 'active' : '' }}">
                        <i class="{{ $item['icon'] }}"></i>
                        <span>{{ $item['name'] }}</span>
                    </a>
                @endforeach
            </div>

            <h2 class="info-title">{{ $activeDemo['name'] }} — {{ $activeDemo['category'] }}</h2>
            <p class="info-subtitle">
                {{ $activeDemo['tagline'] }} Dirancang khusus untuk pemilik usaha di Jabodetabek yang ingin usahanya rapi <strong>cukup lewat HP & WhatsApp</strong>.
            </p>

            <div class="benefit-box">
                <div class="benefit-item">
                    <div class="benefit-check"><i class="fa-solid fa-mobile-screen-button"></i></div>
                    <div>
                        <strong>100% Jalan di HP Android</strong>
                        <span>Tidak perlu beli laptop, komputer kasir, atau alat mahal. Tombol besar dan tulisan jelas.</span>
                    </div>
                </div>
                <div class="benefit-item">
                    <div class="benefit-check"><i class="fa-brands fa-whatsapp"></i></div>
                    <div>
                        <strong>Nota & Laporan Otomatis ke WhatsApp</strong>
                        <span>Kirim nota pelanggan 1 ketukan dan terima rekap omzet tutup toko tiap malam di WA Owner.</span>
                    </div>
                </div>
                <div class="benefit-item">
                    <div class="benefit-check"><i class="fa-solid fa-tags"></i></div>
                    <div>
                        <strong>Mulai {{ $activeDemo['price_label'] }} • Gratis Coba 14 Hari</strong>
                        <span>Bisa berhenti kapan saja. Tim Elcoding bantu masukkan daftar harga usaha Anda sampai beres.</span>
                    </div>
                </div>
            </div>

            <div class="desktop-cta-row">
                <a href="https://wa.me/{{ $waNumber }}?text={{ urlencode('Halo Elcoding, saya mau coba Gratis 14 Hari aplikasi ' . $activeDemo['name'] . ' untuk usaha saya.') }}"
                   target="_blank"
                   class="btn-desktop-wa">
                    <i class="fa-brands fa-whatsapp"></i>
                    <span>Daftar Coba Gratis via WhatsApp</span>
                </a>
                <button type="button" class="btn-desktop-reset" onclick="resetDemoData()">
                    <i class="fa-solid fa-rotate-left"></i>
                    <span>Reset Data Demo</span>
                </button>
            </div>

            <p class="tip-note">
                <i class="fa-solid fa-hand-pointer" style="color:var(--theme);"></i>
                <span>Tip: Klik langsung tombol di layar HP sebelah kiri untuk coba input transaksi, ubah status, & kirim nota WA.</span>
            </p>
        </div>
    </div>

    <script>
        const VERTICAL = @json($vertical);
        const ACTIVE_DEMO = @json($activeDemo);
        const INITIAL_DATA = @json($initialData);
        const ADMIN_WA = @json($waNumber);
        const STORAGE_KEY = 'elcoding_umkm_demo_v1_' + VERTICAL;

        let appState = loadState();
        let activeFilter = 'Semua';
        let selectedPresetIdx = 0;
        let selectedQty = 1;
        let selectedPayment = 'Tunai';
        let selectedStaff = (INITIAL_DATA.staff && INITIAL_DATA.staff.length) ? INITIAL_DATA.staff[0].name : '';
        let currentWaMessage = '';

        function loadState() {
            try {
                const raw = localStorage.getItem(STORAGE_KEY);
                if (raw) {
                    const parsed = JSON.parse(raw);
                    if (parsed && Array.isArray(parsed.records)) {
                        return parsed;
                    }
                }
            } catch (e) {}
            return JSON.parse(JSON.stringify(INITIAL_DATA));
        }

        function saveState() {
            try {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
            } catch (e) {}
        }

        function resetDemoData() {
            appState = JSON.parse(JSON.stringify(INITIAL_DATA));
            saveState();
            activeFilter = 'Semua';
            renderAll();
            showToast('Data demo berhasil direset ke contoh awal!');
        }

        function formatRp(num) {
            return 'Rp ' + Number(num || 0).toLocaleString('id-ID');
        }

        function escapeHtml(str) {
            return String(str || '')
                .replace(/&/g, '&amp;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;')
                .replace(/"/g, '&quot;')
                .replace(/'/g, '&#39;');
        }

        function normalizeWaPhone(raw) {
            let digits = String(raw || '').replace(/[^0-9]/g, '');
            if (!digits) return ADMIN_WA;
            if (digits.startsWith('0')) digits = '62' + digits.slice(1);
            if (!digits.startsWith('62')) digits = '62' + digits;
            return digits;
        }

        function showToast(msg) {
            const toast = document.getElementById('appToast');
            document.getElementById('appToastText').textContent = msg;
            toast.classList.add('show');
            clearTimeout(window.__toastTimer);
            window.__toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
        }

        function switchTab(tabName) {
            document.querySelectorAll('.tab-panel').forEach(el => el.classList.remove('active'));
            document.querySelectorAll('.nav-tab').forEach(el => el.classList.remove('active'));
            document.getElementById('tab-' + tabName).classList.add('active');
            document.querySelector('.nav-tab[data-tab="' + tabName + '"]').classList.add('active');
        }

        function jumpToFilteredList(statusFilter) {
            activeFilter = statusFilter;
            switchTab('daftar');
            renderRecords();
        }

        function getStatusFlow() {
            if (VERTICAL === 'laundry') return ['Baru Masuk', 'Dicuci', 'Siap Diambil', 'Diambil'];
            if (VERTICAL === 'kost') return ['Belum Bayar', 'Lunas', 'Kosong'];
            if (VERTICAL === 'bengkel') return ['Menunggu Part', 'Dikerjakan', 'Siap Diambil', 'Selesai'];
            return ['Selesai'];
        }

        function getStatusBadgeClass(status) {
            if (['Baru Masuk', 'Menunggu Part', 'Belum Bayar'].includes(status)) return 'badge-red';
            if (['Dicuci', 'Dikerjakan'].includes(status)) return 'badge-amber';
            if (['Siap Diambil'].includes(status)) return 'badge-sky';
            if (['Lunas', 'Selesai', 'Diambil'].includes(status)) return 'badge-emerald';
            return 'badge-slate';
        }

        function getNextStatusAction(status) {
            if (VERTICAL === 'laundry') {
                if (status === 'Baru Masuk') return { next: 'Dicuci', label: 'Mulai Cuci' };
                if (status === 'Dicuci') return { next: 'Siap Diambil', label: 'Siap Diambil' };
                if (status === 'Siap Diambil') return { next: 'Diambil', label: 'Sudah Diambil' };
                return null;
            }
            if (VERTICAL === 'kost') {
                if (status === 'Belum Bayar') return { next: 'Lunas', label: 'Tandai Lunas' };
                if (status === 'Lunas') return { next: 'Belum Bayar', label: 'Tagih Bulan Baru' };
                return null;
            }
            if (VERTICAL === 'bengkel') {
                if (status === 'Menunggu Part') return { next: 'Dikerjakan', label: 'Mulai Kerjakan' };
                if (status === 'Dikerjakan') return { next: 'Siap Diambil', label: 'Siap Diambil' };
                if (status === 'Siap Diambil') return { next: 'Selesai', label: 'Sudah Diambil' };
                return null;
            }
            return null;
        }

        function calculateSummary() {
            const records = appState.records || [];
            if (VERTICAL === 'kost') {
                const lunas = records.filter(r => r.status === 'Lunas');
                const nunggak = records.filter(r => r.status === 'Belum Bayar');
                const kosong = records.filter(r => r.status === 'Kosong');
                const collected = lunas.reduce((s, r) => s + Number(r.amount || 0), 0);
                const unpaid = nunggak.reduce((s, r) => s + Number(r.amount || 0), 0);
                return { total: collected, left: collected, right: unpaid, count: lunas.length, lunasCount: lunas.length, nunggakCount: nunggak.length, kosongCount: kosong.length };
            }

            const total = records.reduce((s, r) => s + Number(r.amount || 0), 0);
            const tunai = records.filter(r => r.payment === 'Tunai').reduce((s, r) => s + Number(r.amount || 0), 0);
            const qris = records.filter(r => r.payment !== 'Tunai').reduce((s, r) => s + Number(r.amount || 0), 0);
            return { total, left: tunai, right: qris, count: records.length };
        }

        function buildDailyReportText() {
            const sum = calculateSummary();
            const records = appState.records || [];
            if (VERTICAL === 'kost') {
                return `*LAPORAN KOST HARIAN*\n${ACTIVE_DEMO.shop_name} (${ACTIVE_DEMO.shop_location})\n\n` +
                    `• Sewa Terkumpul: *${formatRp(sum.total)}*\n` +
                    `• Kamar Lunas: ${sum.lunasCount} kamar\n` +
                    `• Belum Bayar: *${sum.nunggakCount} kamar* (${formatRp(sum.right)})\n` +
                    `• Kamar Kosong: ${sum.kosongCount} kamar\n\n` +
                    `_Dikirim otomatis oleh Juragan Kost HP - Elcoding_`;
            }

            let text = `*LAPORAN TUTUP TOKO*\n${ACTIVE_DEMO.shop_name} (${ACTIVE_DEMO.shop_location})\n\n` +
                `• Total Omzet: *${formatRp(sum.total)}* (${sum.count} transaksi)\n` +
                `• Tunai: ${formatRp(sum.left)}\n` +
                `• QRIS / Transfer: ${formatRp(sum.right)}\n`;

            if ((VERTICAL === 'barbershop' || VERTICAL === 'bengkel') && appState.staff && appState.staff.length) {
                text += `\n*Rekap Komisi Karyawan:*\n`;
                appState.staff.forEach(st => {
                    const stOmzet = records.filter(r => r.staff === st.name).reduce((s, r) => s + Number(r.amount || 0), 0);
                    const comm = Math.round(stOmzet * (st.commission_rate || 0.3));
                    text += `• ${st.name}: ${formatRp(comm)} (${Math.round((st.commission_rate || 0.3) * 100)}%)\n`;
                });
            }

            text += `\n_Dikirim otomatis jam 21:00 oleh ${ACTIVE_DEMO.name} - Elcoding_`;
            return text;
        }

        function renderBeranda() {
            const sum = calculateSummary();
            const records = appState.records || [];

            document.getElementById('heroAmount').textContent = formatRp(sum.total);
            document.getElementById('splitLeftVal').textContent = formatRp(sum.left);
            document.getElementById('splitRightVal').textContent = formatRp(sum.right);
            document.getElementById('heroCountBadge').textContent = VERTICAL === 'kost'
                ? `${sum.lunasCount} Lunas`
                : `${sum.count} Transaksi`;

            // Quick counters
            const counterGrid = document.getElementById('quickCounters');
            let counters = [];
            if (VERTICAL === 'laundry') {
                counters = [
                    { label: 'Baru / Cuci', filter: 'Baru Masuk', count: records.filter(r => r.status === 'Baru Masuk' || r.status === 'Dicuci').length },
                    { label: 'Siap Diambil', filter: 'Siap Diambil', count: records.filter(r => r.status === 'Siap Diambil').length },
                    { label: 'Sudah Diambil', filter: 'Diambil', count: records.filter(r => r.status === 'Diambil').length },
                ];
            } else if (VERTICAL === 'kost') {
                counters = [
                    { label: 'Lunas', filter: 'Lunas', count: sum.lunasCount },
                    { label: 'Belum Bayar', filter: 'Belum Bayar', count: sum.nunggakCount },
                    { label: 'Kosong', filter: 'Kosong', count: sum.kosongCount },
                ];
            } else if (VERTICAL === 'bengkel') {
                counters = [
                    { label: 'Dikerjakan', filter: 'Dikerjakan', count: records.filter(r => r.status === 'Dikerjakan' || r.status === 'Menunggu Part').length },
                    { label: 'Siap Diambil', filter: 'Siap Diambil', count: records.filter(r => r.status === 'Siap Diambil').length },
                    { label: 'Selesai', filter: 'Selesai', count: records.filter(r => r.status === 'Selesai').length },
                ];
            } else {
                const tunaiCount = records.filter(r => r.payment === 'Tunai').length;
                const qrisCount = records.filter(r => r.payment !== 'Tunai').length;
                counters = [
                    { label: 'Total Cukur', filter: 'Semua', count: records.length },
                    { label: 'Bayar Tunai', filter: 'Semua', count: tunaiCount },
                    { label: 'Bayar QRIS', filter: 'Semua', count: qrisCount },
                ];
            }

            counterGrid.innerHTML = counters.map(c => `
                <div class="counter-card" onclick="jumpToFilteredList('${c.filter}')">
                    <div class="counter-num">${c.count}</div>
                    <div class="counter-label">${c.label}</div>
                </div>
            `).join('');

            // Daily WA preview snippet
            const previewText = buildDailyReportText()
                .replace(/\*/g, '')
                .replace(/_/g, '');
            document.getElementById('dailyWaSnippet').innerHTML = escapeHtml(previewText).replace(/\n/g, '<br>');
        }

        function renderRecords() {
            const records = appState.records || [];
            const filters = ['Semua', ...getStatusFlow()];

            document.getElementById('filterChips').innerHTML = filters.map(f => `
                <button type="button" class="filter-chip ${activeFilter === f ? 'active' : ''}" onclick="setFilter('${f}')">
                    ${f}
                </button>
            `).join('');

            const filtered = activeFilter === 'Semua'
                ? records
                : records.filter(r => r.status === activeFilter);

            const listEl = document.getElementById('recordsList');
            if (!filtered.length) {
                listEl.innerHTML = `<div class="rekap-box" style="text-align:center; color:#64748B;">Belum ada data pada status "${escapeHtml(activeFilter)}".</div>`;
                return;
            }

            listEl.innerHTML = filtered.map(r => {
                const nextAct = getNextStatusAction(r.status);
                const title = VERTICAL === 'kost' ? `${escapeHtml(r.room)} • ${escapeHtml(r.customer)}` : escapeHtml(r.customer);
                const subParts = [
                    r.device ? escapeHtml(r.device) : null,
                    `${escapeHtml(r.item)} (${r.qty} ${escapeHtml(r.unit)})`,
                    r.staff ? `Oleh: ${escapeHtml(r.staff)}` : null,
                    r.due_date ? escapeHtml(r.due_date) : (r.time ? `Jam ${escapeHtml(r.time)}` : null),
                ].filter(Boolean);

                const waBtnLabel = (VERTICAL === 'kost' && r.status === 'Belum Bayar') ? 'Tagih via WA' : 'Kirim Nota WA';

                return `
                    <div class="record-card">
                        <div class="record-top">
                            <div>
                                <h4 class="record-name">${title}</h4>
                                <div class="record-sub">${subParts.join(' • ')}</div>
                            </div>
                            <span class="status-badge ${getStatusBadgeClass(r.status)}">${escapeHtml(r.status)}</span>
                        </div>
                        <div class="record-meta">
                            <span style="font-size:12px; color:#64748B; font-weight:700;">
                                ${escapeHtml(r.id)} • ${escapeHtml(r.payment)}
                            </span>
                            <span class="record-price">${formatRp(r.amount)}</span>
                        </div>
                        <div class="record-actions">
                            ${nextAct ? `
                                <button type="button" class="btn-card-action primary" onclick="advanceRecordStatus('${escapeHtml(r.id)}')">
                                    <i class="fa-solid fa-forward-step"></i>
                                    <span>${nextAct.label}</span>
                                </button>
                            ` : `
                                <button type="button" class="btn-card-action" disabled style="opacity:0.65; cursor:default;">
                                    <i class="fa-solid fa-check-double"></i>
                                    <span>${r.status === 'Kosong' ? 'Kamar Kosong' : 'Sudah Selesai'}</span>
                                </button>
                            `}
                            <button type="button" class="btn-card-action wa" onclick="openRecordWa('${escapeHtml(r.id)}')">
                                <i class="fa-brands fa-whatsapp"></i>
                                <span>${waBtnLabel}</span>
                            </button>
                        </div>
                    </div>
                `;
            }).join('');
        }

        function renderRekap() {
            const sum = calculateSummary();
            const records = appState.records || [];
            const expense = Number(appState.daily_expense || 0);
            const net = Math.max(0, sum.total - expense);

            document.getElementById('rekapSummaryBox').innerHTML = `
                <div style="font-size:13px; font-weight:800; color:var(--theme); margin-bottom:6px;">Ringkasan Uang Masuk</div>
                <div class="rekap-row"><span>${VERTICAL === 'kost' ? 'Total Sewa Terkumpul' : 'Total Omzet Hari Ini'}</span><strong>${formatRp(sum.total)}</strong></div>
                <div class="rekap-row"><span>${VERTICAL === 'kost' ? 'Tagihan Belum Bayar' : 'Pembayaran Tunai'}</span><strong>${formatRp(VERTICAL === 'kost' ? sum.right : sum.left)}</strong></div>
                ${VERTICAL !== 'kost' ? `<div class="rekap-row"><span>Pembayaran QRIS / Transfer</span><strong>${formatRp(sum.right)}</strong></div>` : ''}
                <div class="rekap-row"><span>Pengeluaran (${escapeHtml(appState.expense_label || 'Operasional')})</span><strong style="color:#DC2626;">- ${formatRp(expense)}</strong></div>
                <div class="rekap-row"><span>Perkiraan Kas Bersih</span><strong style="color:#059669;">${formatRp(net)}</strong></div>
            `;

            const vBox = document.getElementById('rekapVerticalBox');
            if ((VERTICAL === 'barbershop' || VERTICAL === 'bengkel') && appState.staff && appState.staff.length) {
                const rows = appState.staff.map(st => {
                    const stRecords = records.filter(r => r.staff === st.name);
                    const stTotal = stRecords.reduce((s, r) => s + Number(r.amount || 0), 0);
                    const comm = Math.round(stTotal * (st.commission_rate || 0.3));
                    return `
                        <div class="rekap-row">
                            <div>
                                <strong>${escapeHtml(st.name)}</strong>
                                <div style="font-size:11.5px; color:#64748B;">${stRecords.length} transaksi • Omzet ${formatRp(stTotal)}</div>
                            </div>
                            <strong style="color:var(--theme);">${formatRp(comm)}</strong>
                        </div>
                    `;
                }).join('');
                vBox.innerHTML = `<div style="font-size:13px; font-weight:800; color:var(--theme); margin-bottom:6px;">Hitung Komisi Karyawan Otomatis</div>${rows}`;
            } else if (VERTICAL === 'kost') {
                vBox.innerHTML = `
                    <div style="font-size:13px; font-weight:800; color:var(--theme); margin-bottom:6px;">Status Kamar Kost</div>
                    <div class="rekap-row"><span>Total Kamar Terdaftar</span><strong>${records.length} Kamar</strong></div>
                    <div class="rekap-row"><span>Kamar Lunas Bulan Ini</span><strong style="color:#059669;">${sum.lunasCount} Kamar</strong></div>
                    <div class="rekap-row"><span>Kamar Belum Bayar</span><strong style="color:#DC2626;">${sum.nunggakCount} Kamar</strong></div>
                    <div class="rekap-row"><span>Kamar Kosong (Siap Huni)</span><strong>${sum.kosongCount} Kamar</strong></div>
                `;
            } else {
                const s1 = records.filter(r => r.status === 'Baru Masuk').length;
                const s2 = records.filter(r => r.status === 'Dicuci').length;
                const s3 = records.filter(r => r.status === 'Siap Diambil').length;
                const s4 = records.filter(r => r.status === 'Diambil').length;
                vBox.innerHTML = `
                    <div style="font-size:13px; font-weight:800; color:var(--theme); margin-bottom:6px;">Posisi Cucian Saat Ini</div>
                    <div class="rekap-row"><span>Baru Masuk</span><strong>${s1} Nota</strong></div>
                    <div class="rekap-row"><span>Sedang Dicuci / Setrika</span><strong>${s2} Nota</strong></div>
                    <div class="rekap-row"><span>Siap Diambil Pelanggan</span><strong style="color:var(--theme);">${s3} Nota</strong></div>
                    <div class="rekap-row"><span>Sudah Diambil</span><strong style="color:#059669;">${s4} Nota</strong></div>
                `;
            }
        }

        function renderAll() {
            renderBeranda();
            renderRecords();
            renderRekap();
        }

        function setFilter(f) {
            activeFilter = f;
            renderRecords();
        }

        function advanceRecordStatus(id) {
            const rec = appState.records.find(r => r.id === id);
            if (!rec) return;
            const nextAct = getNextStatusAction(rec.status);
            if (!nextAct) return;
            rec.status = nextAct.next;
            saveState();
            renderAll();
            showToast(`${rec.customer}: status diubah ke "${rec.status}"`);
        }

        /* Quick Input Modal Logic */
        function openInputModal() {
            selectedPresetIdx = 0;
            selectedQty = VERTICAL === 'laundry' ? 3 : 1;
            selectedPayment = 'Tunai';

            document.getElementById('quickForm').reset();
            renderModalPresets();
            updateModalTotals();

            const extraGroup = document.getElementById('extraFieldGroup');
            const extraInput = document.getElementById('inputExtra');
            const extraLabel = document.getElementById('extraFieldLabel');
            const customerLabel = document.getElementById('customerNameLabel');
            const qtyGroup = document.getElementById('qtyGroup');

            if (VERTICAL === 'kost') {
                extraGroup.style.display = 'block';
                extraLabel.textContent = 'Nomor Kamar';
                extraInput.placeholder = 'Contoh: Kamar 07';
                customerLabel.textContent = 'Nama Penyewa';
                qtyGroup.style.display = 'none';
            } else if (VERTICAL === 'bengkel') {
                extraGroup.style.display = 'block';
                extraLabel.textContent = 'Motor / HP Pelanggan';
                extraInput.placeholder = 'Contoh: Honda Vario / Samsung A54';
                customerLabel.textContent = 'Nama Pelanggan';
                qtyGroup.style.display = 'block';
            } else {
                extraGroup.style.display = 'none';
                customerLabel.textContent = 'Nama Pelanggan';
                qtyGroup.style.display = 'block';
            }

            const staffGroup = document.getElementById('staffGroup');
            if (appState.staff && appState.staff.length) {
                staffGroup.style.display = 'block';
                selectedStaff = appState.staff[0].name;
                renderStaffButtons();
            } else {
                staffGroup.style.display = 'none';
            }

            selectPayment('Tunai');
            document.getElementById('inputModal').classList.add('open');
        }

        function closeInputModal() {
            document.getElementById('inputModal').classList.remove('open');
        }

        function renderModalPresets() {
            const presets = appState.presets || [];
            document.getElementById('presetGrid').innerHTML = presets.map((p, idx) => `
                <button type="button" class="preset-btn ${idx === selectedPresetIdx ? 'active' : ''}" onclick="selectPreset(${idx})">
                    <strong>${escapeHtml(p.label)}</strong>
                    <span>${formatRp(p.price)} / ${escapeHtml(p.unit)}</span>
                </button>
            `).join('');
        }

        function selectPreset(idx) {
            selectedPresetIdx = idx;
            renderModalPresets();
            updateModalTotals();
        }

        function changeQty(delta) {
            selectedQty = Math.max(1, selectedQty + delta);
            updateModalTotals();
        }

        function updateModalTotals() {
            const preset = (appState.presets || [])[selectedPresetIdx] || { price: 0, unit: 'pcs' };
            document.getElementById('qtyDisplay').textContent = `${selectedQty} ${preset.unit}`;
            document.getElementById('modalTotalPreview').textContent = formatRp(preset.price * selectedQty);
        }

        function renderStaffButtons() {
            document.getElementById('staffToggle').innerHTML = appState.staff.map(st => `
                <button type="button" class="toggle-btn ${selectedStaff === st.name ? 'active' : ''}" onclick="selectStaff('${escapeHtml(st.name)}')">
                    ${escapeHtml(st.name)}
                </button>
            `).join('');
        }

        function selectStaff(name) {
            selectedStaff = name;
            renderStaffButtons();
        }

        function selectPayment(method) {
            selectedPayment = method;
            document.querySelectorAll('#quickForm .toggle-btn[data-pay]').forEach(btn => {
                btn.classList.toggle('active', btn.dataset.pay === method);
            });
        }

        function submitQuickForm(e) {
            e.preventDefault();
            const preset = (appState.presets || [])[selectedPresetIdx];
            const customer = document.getElementById('inputCustomer').value.trim();
            const phone = document.getElementById('inputPhone').value.trim();
            const extra = document.getElementById('inputExtra').value.trim();
            if (!preset || !customer) return;

            const qty = VERTICAL === 'kost' ? 1 : selectedQty;
            const amount = preset.price * qty;
            const now = new Date();
            const timeStr = String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
            const newId = VERTICAL.slice(0, 3).toUpperCase() + '-' + (Math.floor(Math.random() * 800) + 110);

            const newRecord = {
                id: newId,
                room: VERTICAL === 'kost' ? (extra || 'Kamar Baru') : undefined,
                device: VERTICAL === 'bengkel' ? (extra || 'Kendaraan / HP') : undefined,
                customer: customer,
                phone: phone || '081234567890',
                item: preset.label,
                qty: qty,
                unit: preset.unit,
                unit_price: preset.price,
                amount: amount,
                staff: (appState.staff && appState.staff.length) ? selectedStaff : undefined,
                payment: selectedPayment,
                status: VERTICAL === 'laundry' ? 'Baru Masuk' : (VERTICAL === 'kost' ? 'Lunas' : (VERTICAL === 'bengkel' ? 'Dikerjakan' : 'Selesai')),
                time: timeStr,
                due_date: VERTICAL === 'kost' ? 'Lunas Hari Ini' : undefined,
            };

            appState.records.unshift(newRecord);
            saveState();
            closeInputModal();
            renderAll();
            showToast('Tersimpan! Siap kirim nota ke WhatsApp.');

            // Immediately offer 1-tap WhatsApp receipt preview
            openRecordWa(newId);
        }

        /* WhatsApp Modal Logic */
        function openRecordWa(id) {
            const rec = appState.records.find(r => r.id === id);
            if (!rec) return;

            let msg = '';
            if (VERTICAL === 'kost') {
                if (rec.status === 'Belum Bayar') {
                    msg = `Halo Kak *${rec.customer}*,\n\n` +
                        `Sekadar mengingatkan pembayaran sewa *${rec.room}* di *${ACTIVE_DEMO.shop_name}*:\n` +
                        `• Tipe: ${rec.item}\n` +
                        `• Tagihan: *${formatRp(rec.amount)}*\n` +
                        `• Status: *${rec.due_date || 'Jatuh Tempo'}*\n\n` +
                        `Bisa ditransfer via QRIS atau titip ke penjaga ya Kak. Terima kasih 🙏`;
                } else {
                    msg = `Halo Kak *${rec.customer}*,\n\n` +
                        `Terima kasih, pembayaran sewa *${rec.room}* di *${ACTIVE_DEMO.shop_name}* sebesar *${formatRp(rec.amount)}* (${rec.payment}) sudah *LUNAS* ✅.\n\nSimpan pesan ini sebagai bukti bayar resmi ya Kak.`;
                }
            } else if (VERTICAL === 'laundry') {
                msg = `Halo Kak *${rec.customer}*,\n\n` +
                    `*Nota ${ACTIVE_DEMO.shop_name}*\n` +
                    `• No Nota: ${rec.id}\n` +
                    `• Layanan: ${rec.item} (${rec.qty} ${rec.unit})\n` +
                    `• Total: *${formatRp(rec.amount)}* (${rec.payment})\n` +
                    `• Status: *${rec.status}*\n\n` +
                    (rec.status === 'Siap Diambil'
                        ? `✨ Cucian sudah selesai, rapi & wangi! Silakan diambil kapan saja.`
                        : `Terima kasih sudah mempercayakan cucian kepada kami 🙏`);
            } else if (VERTICAL === 'bengkel') {
                msg = `Halo Kak *${rec.customer}*,\n\n` +
                    `*Tanda Terima ${ACTIVE_DEMO.shop_name}*\n` +
                    `• No Tiket: ${rec.id}\n` +
                    `• Unit: ${rec.device || '-'}\n` +
                    `• Servis: ${rec.item}\n` +
                    `• Teknisi: ${rec.staff || '-'}\n` +
                    `• Total: *${formatRp(rec.amount)}* (${rec.payment})\n` +
                    `• Status: *${rec.status}*\n\n` +
                    (rec.status === 'Siap Diambil'
                        ? `✅ Pengerjaan sudah selesai & siap diambil!`
                        : `Kami kabari lagi begitu pengerjaan selesai ya Kak 🙏`);
            } else {
                msg = `Halo Kak *${rec.customer}*,\n\n` +
                    `Terima kasih sudah mampir di *${ACTIVE_DEMO.shop_name}* ✂️\n` +
                    `• Layanan: ${rec.item}\n` +
                    `• Kapster: ${rec.staff || '-'}\n` +
                    `• Total: *${formatRp(rec.amount)}* (${rec.payment})\n\n` +
                    `Sampai jumpa di potong rambut berikutnya!`;
            }

            openWaModal(msg, rec.phone || ADMIN_WA);
        }

        function openDailyReportWa() {
            openWaModal(buildDailyReportText(), ADMIN_WA);
        }

        function openWaModal(message, defaultPhone) {
            currentWaMessage = message;
            document.getElementById('waTargetPhone').value = defaultPhone || ADMIN_WA;
            document.getElementById('waBubbleText').textContent = message;
            updateWaLink();
            document.getElementById('waModal').classList.add('open');
        }

        function closeWaModal() {
            document.getElementById('waModal').classList.remove('open');
        }

        function updateWaLink() {
            const phone = normalizeWaPhone(document.getElementById('waTargetPhone').value);
            document.getElementById('waOpenLink').href = `https://wa.me/${phone}?text=${encodeURIComponent(currentWaMessage)}`;
        }

        function copyWaMessage() {
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(currentWaMessage).then(() => {
                    showToast('Teks pesan WA berhasil disalin!');
                });
            } else {
                showToast('Silakan klik Buka WhatsApp langsung.');
            }
        }

        // Initial render
        renderAll();
    </script>
</body>
</html>
