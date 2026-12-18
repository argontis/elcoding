# DESIGN.md — ICE.CORP Blue Futuristic Design System & Revamp Blueprint

> **Reference Audit Source:** `https://tangandiatas.com/` (inspected live at **1440×900** desktop and **390×844** mobile; `32/32` images verified loaded, `Plus Jakarta Sans` 400–800 loaded, `0` horizontal overflow at both viewports).  
> **Theme Direction:** **Blue Futuristic** — built directly on TDA's high-contrast Royal/Cobalt/Midnight Blue foundation (`#04162D`, `#0D2F8F`, `#004AAE`, `#EEF4FD`) elevated with **Electric Cyber Cyan** (`#00E5FF` / `#38BDF8`), **Neon Lime** (`#59F45A`), **transparent multi-layer blue gradients**, **frosted blue-tinted glassmorphism**, and **continuous GPU-accelerated motion**.  
> **Target Scope:** `/public/icecorp/` (`index.html`, `styles.css`, `shared.js`, `form.html`, and pillar pages `pakindo.html`, `negeri-kami.html`, `trade-indonesia.html`, `tutur-bangsa.html`, `1langkah.html`, `atta-ul-karim.html`).

---

## 1. Audit Reference Overview (`https://tangandiatas.com/`)

| Metric | Desktop (`1440×900`) | Mobile (`390×844`) |
|---|---|---|
| **Full Document Height** | `7,674px` | `13,641px` (`+78%`) |
| **Container Width** | `.th-wrap`: `1344px` (`min(1360px, 100% - 96px)`); `.container`: `1160px` | `.th-wrap`: `350px` (`100% - 40px`); `.container`: `370px` (`100% - 20px`) |
| **Horizontal Overflow** | `0px` (`scrollWidth === innerWidth`) | `0px` (`scrollWidth === innerWidth`) |
| **Topbar + Sticky Header** | `36px` topbar + `79px` frosted sticky header (`rgba(255,255,255,0.86)` + `blur(14px)`) | `34px` topbar + `65px` sticky header + `64px` fixed bottom 5-tab nav (`z-index: 70`) |
| **Web Fonts Loaded** | `Plus Jakarta Sans` (`400, 500, 600, 700, 800`) | `Plus Jakarta Sans` (`400, 500, 600, 700, 800`) |
| **Asset Integrity** | `32/32` `<img>` complete (`naturalWidth > 0`), hero bg `2576×1721` | `32/32` `<img>` complete, `0` stuck `opacity: 0` nodes |

### Captured Reference Screenshots
- **Desktop Above-the-Fold (1440×900):** `C:\Users\asus\.gemini\antigravity\brain\652defad-8ed3-4048-b30f-1da588a06b97\.system_generated\steps\32\media_0.png`
- **Desktop Full-Page (1440×7674):** `C:\Users\asus\AppData\Local\Temp\chrome-devtools-mcp-Yu4Hta\screenshot.png`
- **Mobile Above-the-Fold (390×844):** `C:\Users\asus\.gemini\antigravity\brain\652defad-8ed3-4048-b30f-1da588a06b97\.system_generated\steps\100\media_0.png`
- **Mobile Full-Page (390×13641):** `C:\Users\asus\AppData\Local\Temp\chrome-devtools-mcp-qVdygi\screenshot.png`

---

## 2. Visual Hierarchy & 11-Band Section Rhythm (TDA Reference)

`tangandiatas.com` maintains high scannability across `7,674px` by alternating **surface temperature** (`Photo + Scrim → White → Soft Ice Blue → White → Soft Ice Blue → Solid Royal Blue → White → Soft Ice Blue → Solid Royal Blue → Deep Midnight Navy`) and **grid geometry** (4-col → 3-col → asymmetric bento → 3-col portrait → 2-col split → stacked horizontal → 65/35 split → marquee → centered CTA):

| # | Band | Height (1440px) | Surface | Layout Pattern | Reusable Takeaway for ICE.CORP |
|---|---|---|---|---|---|
| **0a** | `.site-topbar` | `36px` | Dark gradient (`#0d2f8f → #1a40b1 → #1236a0`) | `space-between` promo bar + right CTA link | Keep compact utility/announcement bar with WhatsApp + language switch + direct Form Klien link. |
| **0b** | `header.site-header` | `79px` | `rgba(255,255,255,0.86)` + `backdrop-filter: blur(14px)` | Sticky (`top: 0; z-index: 60`), logo + 6 nav dropdowns + search + 2 pill CTAs | Adopt frosted translucent sticky header with hairline border & soft elevation on `.is-scrolled`. |
| **1** | `.th-hero` | `678px` (`min-h: 640px`) | Full-bleed photo + dual blue scrims | `flex-end` stack: lime pill badge, 76px H1 with green `<em>`, 20px lead, 2 pill CTAs, 4-col stats bar below `1px` rule | Use full-bleed transparent gradient scrim + floating aurora glow + 4-col KPI bar anchored inside hero bottom. |
| **2** | `#tentang` ("Mengapa TDA?") | `518px` | White (`#ffffff`) | Kicker + H2 + lead + **4-col equal solid cards** (`#004aae`, `radius: 24px`, `pad: 28px`) | Use 4-col pillar grid for ICE Digital Works / Core Capabilities (`Website`, `E-Commerce`, `Web App`, `ERP & iPOS`). |
| **3** | `#journey` ("Business Journey") | `493px` | Soft Ice (`#eef4fd`) | Kicker + H2 + **3-col white cards** (`pad: 32px`, `radius: 24px`, `44px` step numeral) | Great model for ICE.CORP 5-Day SLA / Client Onboarding Stages (`01`, `02`, `03`, `04`) with bold numeric hierarchy. |
| **4** | `#program` ("Program") | `630px` | White (`#ffffff`) | **Asymmetric Bento Grid** (`1.3fr 1fr 1fr`, `gap: 20px`): left `grid-row: span 2` solid flagship card + 4 outlined cards (`2px solid`) | Upgrade ICE Ecosystem / Agency showcase to asymmetric bento: 1 flagship span-2 card + 4 modular unit cards. |
| **5** | `#stories` ("Kisah Member") | `905px` | Soft Ice (`#eef4fd`) | Split header row (title left, outline CTA right) + **3-col portrait cards** (`4:3` image `center 20%`, category pill, quote) | Reuse for Executive Leadership (`Atta Ul Karim`, `Zaky Afrizal`) or Client Case Studies with portrait framing. |
| **6** | `#event` ("Temukan TDA") | `759px` | Solid Royal Blue (`#004aae`) | **2-col split (`1fr 1.2fr`, `gap: 48px`)**: search pill + quick filter chips left; stacked horizontal cards right (`84×105px` thumb) | Reuse for Ecosystem Interactive Finder / Regional & Industry Filter paired with stacked live unit cards. |
| **7** | `#berita` ("Berita") | `1513px` | White (`#ffffff`) | Vertical stack (`gap: 28px`) of wide split cards (`2px` solid border); #3 uses dashed border + `#f6faff` tint (`Advertorial`) | Use dashed-border + tinted surface card pattern for featured announcements / press releases / promo packages. |
| **8** | `#insight` ("Insight") | `776px` | White (`#ffffff`) | **65% / 35% 2-col grid (`gap: 32px`)**: 4 compact horizontal insight rows (`112×112px` thumb) + 2 high-contrast partner ad cards | Ideal for pairing ICE.CORP Pricing/Brief details with spotlight partner/ecosystem promos. |
| **9** | `#ecosystem` ("Ekosistem") | `490px` | Soft Ice (`#eef4fd`) | **Continuous horizontal marquee** (`180×96px` tiles, `28s linear infinite`, pause on hover) + centered CTA | Already aligned with ICE.CORP's marquee; enhance with edge fade masks (`mask-image`) and crisp glass tiles. |
| **10** | `#gabung` (Closing CTA) | `450px` | Solid Royal Blue (`#004aae`) | Centered flex stack (`gap: 20px`, `pad: 72px 0`), 48px H2 + accent `<em>` + primary pill CTA | Add a dedicated futuristic closing conversion band linking straight to `form.html` & `#onboarding`. |
| **11** | `footer.site-footer` | `358px` | Deep Midnight (`#04162d`) | **4-col grid** (`1.2fr 0.8fr 0.8fr 0.8fr`, `gap: 44px`) + `1px` hairline copyright bar | Keep ICE.CORP's 4-col footer + add Mobile Fixed 5-Tab Bottom Bar on `<= 640px`. |

---

## 3. Color Palette Breakdown & Futuristic Synthesis

### 3A. Reference Palette (`tangandiatas.com`)
| Role | Token | HEX | RGB | Usage |
|---|---|---|---|---|
| Primary Brand Blue | `--th-blue` | `#004aae` | `rgb(0, 74, 174)` | Section dark fills, `2px` card borders, main headings & copy |
| Accent Neon Green | `--th-green` | `#59f45a` | `rgb(89, 244, 90)` | Hero pill, `<em>` highlights on dark, primary hero CTA, stat numerals |
| WCAG Green on Light | `--th-green-text` | `#1f9d1a` | `rgb(31, 157, 26)` | Large step numerals (`01`, `02`, `03`) on white cards |
| Soft Ice Blue | `--th-soft` | `#eef4fd` | `rgb(238, 244, 253)` | Alternating section canvas & Insight row cards |
| Shell Navy / Blue | `--tda-navy` / `--tda-blue` | `#0d2f8f` / `#1a40b1` | `rgb(13,47,143)` / `rgb(26,64,177)` | Topbar gradient, nav active states, primary header CTA |
| Footer Midnight | — | `#04162d` | `rgb(4, 22, 45)` | Deep footer background (`#9db3ca` links, `#7e97b1` legal) |
| Hairline / Outline | `--tda-line` / outline | `#d9e2f0` / `#bed2e8` | `rgb(217,226,240)` / `rgb(190,210,232)` | Sticky scrolled header border, inputs, outline buttons |

**Reference Dual Hero Scrim:**
```css
background-image:
  linear-gradient(90deg, rgba(0, 74, 174, 0.92) 0%, rgba(0, 74, 174, 0.62) 48%, rgba(0, 74, 174, 0.18) 100%),
  linear-gradient(0deg, rgba(0, 74, 174, 0.85) 0%, rgba(0, 74, 174, 0) 40%);
```

### 3B. ICE.CORP Revamp Palette — Blue Futuristic System & Transparent Gradients
Replaces the legacy dark-gold palette across `/public/icecorp` with a **Blue Futuristic** design language inspired directly by `https://tangandiatas.com/`: deep midnight/cobalt surfaces, crisp ice-blue alternating light bands, luminous Electric Cyan + Neon Lime energy accents, and layered transparent gradient scrims.

```css
:root {
  /* Core Blue Futuristic Surfaces */
  --ice-midnight: #04162D;            /* Deep futuristic void & footer */
  --ice-space-navy: #071D49;          /* Dark futuristic band backdrop */
  --ice-navy: #0D2F8F;                /* Topbar & deep gradient anchor */
  --ice-cobalt: #1A40B1;              /* Interactive cobalt blue */
  --ice-royal-blue: #004AAE;          /* Signature primary brand blue (TDA parity) */
  --ice-canvas-light: #FFFFFF;        /* Pure clean light surface */
  --ice-canvas-soft: #EEF4FD;         /* Soft ice-blue alternating band */
  --ice-canvas-tint: #F6FAFF;         /* Dashed advertorial / highlight card tint */

  /* Futuristic Luminous Accents */
  --ice-cyber-cyan: #00E5FF;          /* Electric cyan glow & active telemetry */
  --ice-sky-glow: #38BDF8;            /* Soft sky-cyan border & orb accent */
  --ice-neon-lime: #59F45A;           /* Primary high-energy CTA & hero accent on dark */
  --ice-lime-wcag: #1F9D1A;           /* WCAG-safe green numerals/accents on white/ice */

  /* Text Tokens */
  --ice-ink-primary: #0B1F44;         /* High-contrast deep navy heading/body on light */
  --ice-ink-brand: #004AAE;           /* Brand blue headings & links on light */
  --ice-ink-body: #475569;            /* Secondary body on light */
  --ice-ink-muted: #5A6680;           /* Captions & eyebrows */
  --ice-ink-on-dark: #FFFFFF;
  --ice-ink-on-dark-muted: rgba(238, 244, 253, 0.80);

  /* Hairlines & Glass Borders */
  --ice-line-light: #D9E2F0;
  --ice-line-outline: #BED2E8;
  --ice-line-cyan: rgba(56, 189, 248, 0.36);
  --ice-line-glass-dark: rgba(255, 255, 255, 0.16);
  --ice-line-glass-light: rgba(255, 255, 255, 0.70);

  /* Transparent Multi-Layer Blue Gradient Recipes */
  --ice-grad-topbar: linear-gradient(135deg, #04162D 0%, #0D2F8F 50%, #1A40B1 100%);
  --ice-grad-hero-scrim:
    linear-gradient(90deg, rgba(4, 22, 45, 0.92) 0%, rgba(0, 74, 174, 0.66) 48%, rgba(0, 74, 174, 0.18) 100%),
    linear-gradient(0deg, rgba(4, 22, 45, 0.90) 0%, rgba(4, 22, 45, 0.0) 44%);
  --ice-grad-aurora-dark:
    radial-gradient(60% 50% at 18% 20%, rgba(0, 74, 174, 0.42) 0%, rgba(0, 74, 174, 0) 70%),
    radial-gradient(50% 45% at 84% 72%, rgba(0, 229, 255, 0.24) 0%, rgba(0, 229, 255, 0) 72%),
    radial-gradient(45% 40% at 52% 95%, rgba(89, 244, 90, 0.16) 0%, rgba(89, 244, 90, 0) 70%);
  --ice-grad-aurora-light:
    radial-gradient(55% 45% at 12% 10%, rgba(0, 74, 174, 0.10) 0%, rgba(0, 74, 174, 0) 70%),
    radial-gradient(50% 45% at 90% 85%, rgba(56, 189, 248, 0.14) 0%, rgba(56, 189, 248, 0) 70%),
    radial-gradient(40% 35% at 50% 0%, rgba(89, 244, 90, 0.08) 0%, rgba(89, 244, 90, 0) 70%);
  --ice-grad-glass-dark: linear-gradient(145deg, rgba(255, 255, 255, 0.11) 0%, rgba(56, 189, 248, 0.04) 100%);
  --ice-grad-glass-light: linear-gradient(145deg, rgba(255, 255, 255, 0.88) 0%, rgba(238, 244, 253, 0.62) 100%);
  --ice-grad-cta-primary: linear-gradient(135deg, #59F45A 0%, #00E5FF 55%, #1A40B1 100%);
  --ice-grad-cta-blue: linear-gradient(135deg, #004AAE 0%, #1A40B1 55%, #00B4D8 100%);
}
```

### Button Variant Matrix (Blue Futuristic + TDA Contrast)
1. **Header Gradient CTA (`.btn-ice-cta`)**: `--ice-grad-cta-blue` (or TDA `--ice-grad-cta-primary` accent), `#FFFFFF` bold ink, `min-height: 42px`, `border-radius: 999px`, `box-shadow: 0 14px 30px rgba(26, 64, 177, 0.28)`.
2. **Hero Primary Neon Lime Pill (`.btn-cyber-lime`)**: `#59F45A` fill (with subtle animated `--ice-grad-cta-primary` border/sheen), `#004AAE` bold ink, `min-height: 52px`, `padding: 14px 28px`, `border-radius: 999px`. Hover: `#FFFFFF` bg, `#004AAE` ink.
3. **Hero Glass Ghost Pill (`.btn-glass-pill`)**: `rgba(0, 74, 174, 0.28)` + `backdrop-filter: blur(12px)`, `2px solid rgba(255, 255, 255, 0.72)`, `#FFFFFF` ink. Hover: solid `#FFFFFF` bg, `#004AAE` ink.
4. **Light Surface Solid Blue (`.btn-royal`)**: `#004AAE` bg, `#FFFFFF` ink, `min-height: 48px`, `border-radius: 999px`. Hover: `#59F45A` bg, `#004AAE` ink (or `--ice-grad-cta-blue` with cyan glow).
5. **Light Surface Outline Blue (`.btn-outline-blue`)**: `transparent` bg, `2px solid #004AAE`, `#004AAE` ink; hover fills `#004AAE` with `#FFFFFF` ink.

---

## 4. Typography System (`1440px` vs. `390px`)

### 4A. Measured TDA Type Scale
| Role | Desktop (`1440px`) | Mobile (`390px`) | Weight | Line-Height | Tracking |
|---|---|---|---|---|---|
| **Hero H1** | `76px` (`clamp(38px, 6vw, 76px)`) | `38px` | `800` | `1.05` | `-0.035em` |
| **Closing CTA H2** | `48px` (`clamp(32px, 5vw, 48px)`) | `32px` | `800` | `1.15` | `-0.03em` |
| **Section H2** | `40px` (`clamp(28px, 4vw, 40px)`) | `28px` | `700` | `1.15` | `-0.02em` |
| **Journey Step Numeral** | `44px` | `44px` | `800` | `1.0` | `normal` |
| **Hero Stat Numeral** | `40px` (`clamp(30px, 3vw, 40px)`) | `30px` | `800` | `1.1` | `normal` |
| **Featured Card H3** | `30px` | `30px` | `700` | `1.2` | `-0.035em` |
| **Card H3 (Journey / News)** | `24px` | `24px` | `700` | `1.33` | `-0.035em` |
| **Card H3 (Pillars / Stories)** | `22px` | `22px` | `700` | `1.27` | `-0.035em` |
| **Sub-Card / Insight H3** | `18px` | `18px` | `700` | `1.44` | `-0.03em` |
| **Hero Subtitle** | `20px` | `17px` | `400` | `1.6` | `normal` |
| **Section Lead** | `18px` | `18px` | `400` | `1.67` | `normal` |
| **Base Body / Button** | `16px` | `16px` | `400` / `700` | `1.6` | `normal` |
| **Nav Links / Eyebrows / Badges** | `12.8px` / `14px` / `12px` | Drawer / `14px` / `12px` | `700–750` | `1.4–1.6` | `0.01em` |

### 4B. ICE.CORP Typography Upgrade Rules
- **Display & Headings:** `'Archivo', 'Plus Jakarta Sans', sans-serif` (weights `600, 700, 800`) for crisp geometric futuristic authority, paired with `'Playfair Display'` strictly for editorial quotes / Founder signature accents (`Atta Ul Karim`).
- **Body & UI:** `'Plus Jakarta Sans', system-ui, sans-serif` (`400, 500, 600, 700`) for ultra-legible Indonesian/English copy.
- **Telemetry / SLA / Reference Codes / Counters:** `'JetBrains Mono', monospace` with `font-variant-numeric: tabular-nums` so count-up animations and `01–04` numerals never jitter horizontally.
- **Fluid Scale Tokens:**
  - `--text-hero`: `clamp(2.375rem, 5.4vw, 4.5rem)` (`38px` → `72px`), `line-height: 1.05`, `letter-spacing: -0.035em`
  - `--text-h2`: `clamp(1.75rem, 3.6vw, 2.5rem)` (`28px` → `40px`), `line-height: 1.15`, `letter-spacing: -0.025em`
  - `--text-cta-h2`: `clamp(2rem, 4.4vw, 3rem)` (`32px` → `48px`), `line-height: 1.14`, `letter-spacing: -0.03em`

---

## 5. Spacing, Geometry, Elevation & Responsive Rules

### 5A. Geometry & Spacing Scale
- **Container Max-Width (`1440px`):** `min(1360px, calc(100% - 96px))` (`1344px` effective content width, `48px` gutters) — switching to `calc(100% - 64px)` at `<= 1024px`, and `calc(100% - 40px)` (`350px` effective width, `20px` gutters) at `<= 640px`.
- **Section Vertical Padding:** `64px 0` desktop → `48px 0` mobile (`72px 0` for hero inner & closing CTA).
- **Grid Gaps:** `20px` (4-col pillars, 3-col SLA steps, bento grid), `24px` (hero stats & 3-col portrait cards), `28px` (stacked cards), `32px` (asymmetric 65/35 panels), `48px` (2-col dark split sections).
- **Card Padding:** `16px` (compact horizontal rows), `24px` (standard bento/story cards), `28px` (pillar & split cards), `32px` (journey & flagship bento cards).
- **Radius Scale:** `10px` (thumbnails/dropdown items) · `12px` (marquee tiles & mobile menu button) · `16px` (horizontal list cards) · `20px` (glass panels & news cards) · `24px` (hero-scale feature, journey & bento cards) · `999px` (all pill buttons, badges, search inputs, filter chips).
- **Elevation Strategy:**
  - **Light bands:** Flat by default (`box-shadow: none` + crisp `1px solid var(--ice-line-light)` or `2px solid var(--ice-royal-blue)` border), rising on hover with `transform: translateY(-4px); box-shadow: 0 14px 30px rgba(0, 74, 174, 0.16)`.
  - **Dark / Transparent Blue Glass bands:** Frosted glass fill (`--ice-grad-glass-dark` + `backdrop-filter: blur(16px)`), `1px solid var(--ice-line-glass-dark)`, subtle inner top specular highlight (`inset 0 1px 0 rgba(255,255,255,0.16)`), and electric cyan-blue glow on hover (`0 18px 40px rgba(0, 229, 255, 0.18)`).

### 5B. Mobile (`390px`) Adaptation Rules (From TDA Audit)
1. **Header (`65px`):** Collapse desktop nav + CTA into a bordered `Menu` pill (`44px` min tap target, `12px` radius, `1px solid #D9E2F0`) opening a clean drawer.
2. **Fixed Bottom Tab Bar (`.ice-mobile-dock`, `<= 640px`):** Fixed `64px` translucent frosted bottom bar (`rgba(255, 255, 255, 0.94)` with `backdrop-filter: blur(14px)`, `1px solid #D9E2F0` top border, `#004AAE` active tab — or dark translucent navy `rgba(4, 22, 45, 0.92)` with `#00E5FF` active tab) featuring 5 quick taps: `Beranda`, `Ekosistem`, `Digital`, `Form Klien` (`form.html`), `Menu`. Reserve `padding-bottom: 72px` on `body` at `<= 640px`.
3. **Hero Stack:** Reduce `min-height` to `auto`, `padding: 48px 0 40px`, stack 4 KPI stats cleanly (`grid-template-columns: repeat(2, 1fr)` or `1fr`), keep intrinsic/readable pill CTAs without awkward horizontal clipping.
4. **All Multi-Col Grids → `1fr`:** Bento flagship loses `grid-row: span 2` below `1024px`. Zero horizontal overflow.

---

## 6. Futuristic Transparent Gradient & Motion Architecture ("Animasi Gerak-Gerak")

All continuous and scroll-triggered animations must animate **only GPU-composited properties** (`transform`, `opacity`, `background-position`) and gracefully disable when `@media (prefers-reduced-motion: reduce)` matches.

### Pattern 1 — Floating Translucent Aurora Blobs (Transparent Gradient Backgrounds)
Add 2–3 `pointer-events: none` ambient gradient layers inside dark & soft sections using `filter: blur(64px)` and slow organic drift (`16s–22s`):
```css
.ice-aurora-layer {
  position: absolute;
  inset: -15%;
  pointer-events: none;
  z-index: 0;
  overflow: hidden;
}

.ice-aurora-orb {
  position: absolute;
  border-radius: 999px;
  filter: blur(68px);
  opacity: 0.55;
  will-change: transform;
  animation: ice-aurora-drift 18s ease-in-out infinite alternate;
}

.ice-aurora-orb--blue {
  width: 46vw; height: 46vw; max-width: 580px; max-height: 580px;
  top: -12%; left: -8%;
  background: radial-gradient(circle, rgba(0, 74, 174, 0.48) 0%, rgba(0, 74, 174, 0) 70%);
}

.ice-aurora-orb--cyan {
  width: 38vw; height: 38vw; max-width: 480px; max-height: 480px;
  bottom: -14%; right: -4%;
  background: radial-gradient(circle, rgba(0, 229, 255, 0.28) 0%, rgba(0, 229, 255, 0) 72%);
  animation-duration: 22s;
  animation-delay: -6s;
}

.ice-aurora-orb--lime {
  width: 28vw; height: 28vw; max-width: 360px; max-height: 360px;
  top: 38%; right: 24%;
  background: radial-gradient(circle, rgba(89, 244, 90, 0.16) 0%, rgba(89, 244, 90, 0) 72%);
  animation-duration: 25s;
  animation-delay: -11s;
}

@keyframes ice-aurora-drift {
  0%   { transform: translate3d(0, 0, 0) scale(1); }
  50%  { transform: translate3d(4%, 6%, 0) scale(1.08); }
  100% { transform: translate3d(-3%, 2%, 0) scale(0.96); }
}
```

### Pattern 2 — Masked Cyber Coordinate Grid + Animated Sweep Line
```css
.ice-cyber-grid-masked {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background-image:
    linear-gradient(to right, rgba(56, 189, 248, 0.11) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(56, 189, 248, 0.11) 1px, transparent 1px);
  background-size: 56px 56px;
  mask-image: radial-gradient(ellipse 75% 65% at 50% 42%, #000 30%, transparent 100%);
  -webkit-mask-image: radial-gradient(ellipse 75% 65% at 50% 42%, #000 30%, transparent 100%);
}
```

### Pattern 3 — Frosted Blue Glassmorphism Cards with Hover Sheen Sweep
```css
.ice-glass-card {
  position: relative;
  overflow: hidden;
  background: var(--ice-grad-glass-dark);
  backdrop-filter: blur(16px) saturate(140%);
  -webkit-backdrop-filter: blur(16px) saturate(140%);
  border: 1px solid var(--ice-line-glass-dark);
  border-radius: 24px;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.16);
  transition: transform 240ms cubic-bezier(0.22, 1, 0.36, 1), border-color 240ms ease, box-shadow 240ms ease;
}

.ice-glass-card::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(115deg, transparent 30%, rgba(0, 229, 255, 0.18) 50%, transparent 70%);
  transform: translateX(-120%);
  transition: transform 650ms cubic-bezier(0.22, 1, 0.36, 1);
  pointer-events: none;
}

.ice-glass-card:hover {
  transform: translateY(-4px);
  border-color: var(--ice-line-cyan);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.24), 0 18px 40px rgba(4, 22, 45, 0.45), 0 0 28px rgba(0, 229, 255, 0.20);
}

.ice-glass-card:hover::after {
  transform: translateX(120%);
}
```

### Pattern 4 — Animated Gradient CTA & Edge-Faded Infinite Marquee
- **CTA Shimmer:** `background-size: 200% 200%; animation: ice-grad-flow 6s ease infinite;` (`background-position: 0% 50%` → `100% 50%`).
- **Edge-Faded Marquee Viewport:** Apply `mask-image: linear-gradient(90deg, transparent 0%, #000 8%, #000 92%, transparent 100%)` to `.marquee-viewport` so logos glide seamlessly out of soft transparency, pausing cleanly on `:hover` and via `#marquee-toggle-btn`.

### Pattern 5 — Staggered Scroll Choreography & Viewport-Paused Hero Canvas
- **Scroll Reveal:** Tag grid children with `--stagger: 0..5` and transition `opacity` + `translateY(22px)` (`cubic-bezier(0.22, 1, 0.36, 1)`, `transition-delay: calc(var(--stagger, 0) * 70ms)`).
- **Hero Constellation Canvas (`#hero-particles`):** Already implemented with `IntersectionObserver` pausing when off-screen; throttle particle count (`16` mobile, `34` desktop) and cap DPR at `2`.
- **Pulse Status Dot:** Live indicator dot on hero pill & DB badges (`@keyframes ice-pulse-ring`).

### Pattern 6 — Reduced-Motion & Contrast Guardrails
```css
@media (prefers-reduced-motion: reduce) {
  .ice-aurora-orb,
  .marquee-track,
  .hero-pill-dot,
  [data-animate] {
    animation: none !important;
    transition: none !important;
  }
  .marquee-viewport { overflow-x: auto; }
}
```
- **WCAG Contrast Rule:** Never place text directly over an un-scrimmed translucent gradient or photo. Always ensure `>= 4.5:1` contrast (body) and `>= 3:1` (large headings) via `--ice-grad-hero-scrim` or solid/semi-opaque glass backing (`>= 0.72` opacity on dark, `>= 0.85` on light).

---

## 7. Section-by-Section Mapping & Phased Revamp Plan for `/public/icecorp`

### Target Mapping (`index.html` & `shared.js`)
1. **Topbar + Frosted Sticky Header (`shared.js`):** Match TDA's `36px + 79px` height rhythm (`--ice-grad-topbar` `#04162D → #1A40B1` + frosted white `rgba(255,255,255,0.88)` + `blur(14px)`), crisp `#004AAE` active underline, prominent `Form Klien` link (`form.html`), and blue-cyan gradient primary CTA. Add Mobile 5-Tab Bottom Dock (`<= 640px`).
2. **Hero (`#hero-section`):** Full-bleed background photo + `--ice-grad-hero-scrim` (midnight/royal blue dual transparency) + `--ice-aurora-dark` floating blue/cyan/lime orbs + `--ice-cyber-grid-masked` + cyan/blue particle canvas + 72px `Archivo` H1 with `#59F45A` / `#00E5FF` accent `<span>` + neon lime & glass pill CTAs + 4-col bottom KPI strip (`09+`, `5 Hari`, `38`, `20+`) separated by `1px` translucent hairline.
3. **Ecosystem Marquee (`.marquee-band`):** Soft Ice Blue (`#EEF4FD`) or Deep Space Navy (`#071D49`) band with edge-fade `mask-image`, crisp logo tiles (`1px solid #B9C9E6` or cyan-glass border), and pause/play toggle.
4. **4-Col Core Pillars + Asymmetric Bento (`#agency` & `#ecosystem`):** Adopt TDA's **Asymmetric Bento Grid (`1.3fr 1fr 1fr`)** with `span 2` solid `#004AAE` / glass flagship card (`ICE Digital Works — 5 Hari Kerja`) paired with 4 outlined/glass cards (`Social Media`, `ERP`, `iPOS`, `Custom App`), plus interactive Royal Blue split finder for the 09 ecosystem domains.
5. **Structured SLA / Journey (`#methodology`):** Upgrade to TDA's clean **numbered step cards (`01`..`04`, `44px` tabular numeral in `#1F9D1A`)** on Soft Ice Blue (`#EEF4FD`) with subtle `--ice-grad-aurora-light` translucent glow and `-4px` blue-shadow hover elevation.
6. **Pricing & Client Onboarding (`#pricing` & `#onboarding`):** Keep TDA-style clean high-contrast tiers (`2px solid #004AAE` border + featured card highlight) flowing directly into `#onboarding` (already DB-backed) + clear CTA to the standalone Google Forms–style `form.html`.
7. **Closing Futuristic Conversion CTA + 4-Col Footer:** Add a full-bleed Royal/Midnight Blue + transparent aurora gradient CTA band (`#004AAE` / `#04162D` + neon lime pill CTA) before the `#04162D` 4-col footer encouraging visitors to fill `form.html`.

### Suggested Implementation Phases
- **Phase 1 — Blue Futuristic Tokens & Motion Foundation (`styles.css`):** Replace legacy `:root` tokens with the Blue Futuristic palette (`#04162D`, `#004AAE`, `#EEF4FD`, `#00E5FF`, `#59F45A`), add `.ice-aurora-layer`, `.ice-glass-card`, `.ice-cyber-grid-masked`, staggered reveal utilities, and `prefers-reduced-motion` overrides.
- **Phase 2 — Shell & Mobile Dock (`shared.js` + `styles.css`):** Refine frosted sticky navbar scroll morph (`#D9E2F0` hairline) and add the `<= 640px` 5-tab mobile bottom dock across all pages.
- **Phase 3 — Homepage Sections (`index.html`):** Upgrade Hero dual blue scrim + cyan/blue aurora orbs + cyan hero particles, Asymmetric Bento grid, 4-step SLA numbered cards on `#EEF4FD`, and Closing Blue Futuristic CTA band.
- **Phase 4 — Pillar Pages & Form Alignment (`pakindo.html`, `negeri-kami.html`, `trade-indonesia.html`, `tutur-bangsa.html`, `1langkah.html`, `atta-ul-karim.html`, `form.html`):** Apply consistent blue glass cards, `#FFFFFF` / `#EEF4FD` / `#004AAE` alternation, and subtle blue aurora accents while keeping `form.html` crisp and distraction-free.
