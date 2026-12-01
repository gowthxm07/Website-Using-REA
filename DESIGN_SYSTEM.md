# Design System Specification
## Close Visual Reconstruction — Wedding Reception Invitation

**Extracted Source:** `extracted/style_0.css` (1,654 lines) & verified runtime computed styles (`1280x900` & `390x844`)

---

## 1. Color System & Semantic Tokens

Every color token below is exact to the CSS `:root` definition in `extracted/style_0.css:5-22`:

| CSS Variable | Exact Value | Luminance / Role | Where Used |
| :--- | :--- | :--- | :--- |
| `--color-ivory` | `#F8F5EE` | Primary warm cotton-paper canvas | `html`, `body`, odd sections (`#scene-opening`, `#scene-couple`, `#scene-datetime`, `#scene-family`, `#scene-closing`), card surfaces in cream sections, button text on dark botanical |
| `--color-cream` | `#F1EBDD` | Secondary warm parchment surface | Alternating sections (`#scene-message`, `#scene-venue`), card surfaces in ivory sections (`.person-plaque`, `.couple-main-portrait-card`, `.detail-layer-card`, `.date-monument-card`, `.family-pillar-card`), `.hero-arch-wrapper` |
| `--color-gold` | `#C5A46D` | Signature metallic trim | Borders, `.eyebrow-tag` lines, `.ornamental-rule`, `.nav-monogram-badge`, `.hero-kv-floating-seal`, `.btn-secondary-gold` border, toast border |
| `--color-gold-dark` | `#9E7E47` | High-contrast antique gold | Italic `&` in `.hero-name-amp` and `.credentials-pair-grid`, `.kv-intro-date`, `14 · 11 · 2026` divider text |
| `--color-gold-line` | `rgba(197, 164, 109, 0.38)` | Translucent hairline divider | Section top borders, `.hero-reception-date-loc`, `.venue-meta-list` dividers, `.crop-tab-btn` border, footer divider |
| `--color-gold-subtle` | `rgba(197, 164, 109, 0.14)` | Soft hover tint | `.nav-monogram-link:hover`, `.nav-pill-btn:hover`, `.btn-secondary-gold:hover` |
| `--color-botanical` | `#465747` | Primary deep sage/forest accent | `.btn-primary-botanical` fill, `.crop-tab-btn.active`, `.eyebrow-tag`, `.hero-reception-title`, `.date-weekday-label`, `.countdown-unit-name`, `.tamil-blessing-pill` text, `.venue-location-line`, `:focus-visible` outline |
| `--color-botanical-dark` | `#334134` | Pressed / hover forest | `.btn-primary-botanical:hover` |
| `--color-botanical-soft` | `rgba(70, 87, 71, 0.10)` | Soft botanical wash | `.tamil-blessing-pill` background |
| `--color-charcoal` | `#302E2A` | Primary ink (warm espresso-charcoal) | Body text, `h1`–`h3` headings, active nav text, `.countdown-digit`, `.toast-notification` background |
| `--color-charcoal-muted` | `rgba(48, 46, 42, 0.76)` | Secondary ink | `.nav-item-link`, `.invitation-body-serif`, `.venue-meta-list`, `.family-residence-box`, `.scroll-explore-btn` |
| `--color-charcoal-subtle` | `rgba(48, 46, 42, 0.56)` | Tertiary ink / captions | `.tz-caption`, footer text, photo lighting note, `TIMER MODE:` label |
| `--color-rose` | `#D9B5A8` | Warm terracotta-blush accent | Route schematic primary road stroke (`#D9B5A8`), scroll progress bar end stop, subtle hero radial glow |
| `--color-rose-soft` | `rgba(217, 181, 168, 0.24)` | Blush wash | `.guest-personal-banner` linear gradient stop |
| `--color-surface-card` | `rgba(248, 245, 238, 0.88)` | Frosted ivory surface | `.nav-bar-inner` (`backdrop-filter: blur(14px)`) |

### Additional Hardcoded Colors Found in `style_0.css` & Inline SVGs
- **Image placeholder fill:** `#E7DFCE` (`.hero-arch-mask`, `.couple-clip-frame`, `.detail-crop-viewport`)
- **Intro overlay radial glow:** `radial-gradient(circle at 50% 45%, #FBF9F4 0%, var(--color-ivory) 55%, var(--color-cream) 100%)`
- **Film overlay radial glow:** `radial-gradient(ellipse at 50% 55%, #FDFBF6 0%, var(--color-ivory) 55%, var(--color-cream) 100%)`
- **Schematic SVG grid lines:** `#E6DEC8` (`stroke-width="1"`)
- **Modal backdrop scrim:** `rgba(48, 46, 42, 0.68)` with `backdrop-filter: blur(6px)`
- **Gradient backgrounds:**
  - `.scene-opening`: `radial-gradient(circle at 50% 12%, rgba(197, 164, 109, 0.13) 0%, transparent 58%), radial-gradient(circle at 85% 82%, rgba(217, 181, 168, 0.16) 0%, transparent 50%), var(--color-ivory)`
  - `.bg-transition-ivory-cream` (Scene 04): `linear-gradient(180deg, var(--color-ivory) 0%, var(--color-cream) 100%)`
  - `.scroll-progress-bar`: `linear-gradient(90deg, var(--color-botanical), var(--color-gold), var(--color-rose))`

---

## 2. Tactile Cotton Paper Grain Texture

Applied globally via `body::before` (`z-index: 40`, `pointer-events: none`, `opacity: 0.032`):
- **SVG Filter:** `<feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/>` on a `200x200` viewBox data URI.
- **Note:** Keep `z-index: 40` below `.site-header (90)` and modals `(120–200)` so grain subtly textures all 8 sections without blocking clicks or muddying active overlays.

---

## 3. Typography System

### Font Loading Specification
```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400;1,600&family=Manrope:wght@300;400;500;600&family=Noto+Serif+Tamil:wght@400;600&family=Playfair+Display:ital,wght@0,400;0,500;1,400&display=swap" rel="stylesheet" />
```

### Font Stack Tokens
- `--font-display`: `'Cormorant Garamond', 'Playfair Display', Georgia, 'Times New Roman', serif`
- `--font-serif-alt`: `'Playfair Display', 'Cormorant Garamond', Georgia, serif`
- `--font-sans`: `'Manrope', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif`
- `--font-tamil`: `'Noto Serif Tamil', 'Cormorant Garamond', Georgia, serif`
- Root `html` baseline: `font-size: 16px; line-height: 1.65; -webkit-font-smoothing: antialiased; text-rendering: optimizeLegibility;`

### Fluid Scale (`clamp()` Formulas & Exact Pixel Calculations at 16px Base)

| Token | CSS Formula | `@390px` (Mobile) | `@1280px` (Desktop) | `@1440px+` (Max) |
| :--- | :--- | :--- | :--- | :--- |
| `--text-2xs` | `clamp(0.68rem, 0.64rem + 0.18vw, 0.76rem)` | `10.94px` | `12.16px` cap | `12.16px` |
| `--text-xs` | `clamp(0.75rem, 0.71rem + 0.2vw, 0.84rem)` | `12.14px` | `13.44px` cap | `13.44px` |
| `--text-sm` | `clamp(0.84rem, 0.80rem + 0.22vw, 0.95rem)` | `13.66px` | `15.20px` cap | `15.20px` |
| `--text-base` | `clamp(0.96rem, 0.92rem + 0.25vw, 1.08rem)` | `15.70px` | `17.28px` cap | `17.28px` |
| `--text-md` | `clamp(1.1rem, 1.02rem + 0.4vw, 1.28rem)` | `17.88px` | `20.48px` cap | `20.48px` |
| `--text-lg` | `clamp(1.28rem, 1.14rem + 0.65vw, 1.62rem)` | `20.78px` | `25.92px` cap | `25.92px` |
| `--text-xl` | `clamp(1.55rem, 1.32rem + 1.1vw, 2.2rem)` | `25.41px` | `35.20px` cap | `35.20px` |
| `--text-2xl` | `clamp(1.95rem, 1.6rem + 1.75vw, 3.05rem)` | `32.43px` | `48.00px` | `48.80px` cap |
| `--text-3xl` | `clamp(2.35rem, 1.85rem + 2.5vw, 3.85rem)` | `39.35px` | `61.60px` cap | `61.60px` |
| `--text-hero-name` | `clamp(2.55rem, 1.9rem + 3.6vw, 4.85rem)` | `44.44px` | `76.48px` | `77.60px` cap |
| `--text-date-giant` | `clamp(5.2rem, 3.8rem + 7vw, 9.8rem)` | `88.10px` | `150.40px` | `156.80px` cap |

*(Note: Plus two inline clamp values in `style_0.css`: `.hero-name-amp` uses `clamp(1.9rem, 1.4rem + 2vw, 3.1rem)`, `.announcement-display-quote` uses `clamp(2.1rem, 1.6rem + 2.8vw, 3.9rem)`, and `.countdown-digit` uses `clamp(2.15rem, 1.7rem + 2vw, 3.25rem)`.)*

### Typographic Hierarchy Specs

| Component Class | Font Family | Size | Weight / Style | Line Height | Letter Spacing | Color |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `.hero-name-primary` | `--font-display` | `--text-hero-name` | `500` | `1.04` | `-0.01em` | `--color-charcoal` |
| `.hero-name-amp` | `--font-display` | `clamp(1.9rem, 1.4rem + 2vw, 3.1rem)` | `400` italic | `1.04` | normal | `--color-gold-dark` |
| `.hero-reception-title` | `--font-display` | `--text-xl` | `500` italic | `1.65` | normal | `--color-botanical` |
| `.hero-reception-date-loc` | `--font-sans` | `--text-sm` | `600` uppercase | `1.65` | `0.16em` | `--color-charcoal` |
| `.eyebrow-tag` | `--font-sans` | `--text-xs` | `600` uppercase | `1.65` | `0.22em` | `--color-botanical` |
| `.editorial-heading` | `--font-display` | `--text-3xl` | `500` | `1.12` | `-0.01em` | `--color-charcoal` |
| `.invitation-lead-quote` | `--font-display` | `--text-xl` | `500` | `1.45` | normal | `--color-charcoal` |
| `.invitation-body-serif` | `--font-display` | `--text-lg` | `400` | `1.65` | normal | `--color-charcoal-muted` |
| `.tamil-invitation-panel` | `--font-tamil` | `--text-base` | `400` (`600` header) | `1.85` | normal | `--color-charcoal` |
| `.announcement-display-quote` | `--font-display` | `clamp(2.1rem, 1.6rem + 2.8vw, 3.9rem)` | `500` | `1.12` | normal | `--color-charcoal` |
| `.date-weekday-label` | `--font-sans` | `--text-sm` | `600` uppercase | `1.65` | `0.28em` | `--color-botanical` |
| `.date-sculptural-14` | `--font-display` | `--text-date-giant` | `500` | `0.92` | `-0.03em` | `--color-charcoal` |
| `.countdown-digit` | `--font-display` | `clamp(2.15rem, 1.7rem + 2vw, 3.25rem)` | `600` (`tabular-nums`) | `1` | normal | `--color-charcoal` |
| `.family-side-tamil` | `--font-tamil` | `--text-xs` | `400` | `1.65` | normal | `--color-botanical` |

---

## 4. Spacing, Layout Containers, Radii & Elevation

### Containers & Section Spacing
- `--space-section-y`: `clamp(4.25rem, 3rem + 5.5vw, 7.75rem)` (~89.5px at 390px, ~124px at 1280px)
- `--space-container-x`: `clamp(1.15rem, 0.75rem + 2.5vw, 3.5rem)` (~28px at 390px, ~56px at 1280px)
- `--max-w-editorial`: `1120px` (Scenes 03, 06, 07, Hero frame, Header pill)
- `--max-w-reading`: `760px` (Scenes 02, 04, 05, 08)

### Border Radii & Card Geometry
- **Stationery Hero Frame:** `border-radius: 26px` (outer) with `::after` inset `8px` (`border-radius: 20px`)
- **Date Monument Card:** `border-radius: 26px`
- **Message Card, Couple Primary Card, Venue Cards:** `border-radius: 24px`
- **Family Pillar Card, Modal Cards:** `border-radius: 22px`
- **Detail Layer Card, Story Note:** `border-radius: 20px`
- **Generic Card (`--radius-card`):** `18px`
- **Temple Arch (`--radius-arch`):** `999px 999px 20px 20px`
- **Pills & Buttons (`--radius-pill`):** `9999px` (min-height `46px` for primary/secondary CTAs)

### Elevation Shadows & Borders
- `--shadow-editorial`: `0 22px 50px -16px rgba(48, 46, 42, 0.11), 0 4px 16px -4px rgba(48, 46, 42, 0.05)`
- `--shadow-float`: `0 12px 32px -8px rgba(48, 46, 42, 0.10)`
- `--border-gold`: `1px solid rgba(197, 164, 109, 0.38)`
- `--border-subtle`: `1px solid rgba(48, 46, 42, 0.10)`

### Motion Curves
- `--ease-out-expo`: `cubic-bezier(0.16, 1, 0.3, 1)`
- `--ease-editorial`: `cubic-bezier(0.22, 1, 0.36, 1)`
- Intro film leave slide: `1.15s cubic-bezier(0.77, 0, 0.18, 1)`
- Monogram conic sweep: `2s cubic-bezier(0.55, 0.05, 0.25, 1)`

---

## 5. Responsive Breakpoint System

Mobile-first progressive enhancement (except `max-width: 520px` compact phone override):

| Media Query | Affected Selectors | Exact Behavior |
| :--- | :--- | :--- |
| `@media (max-width: 520px)` | `.hide-xs`, `.nav-bar-inner`, `.nav-couple-short` | Hides `.hide-xs`; reduces nav padding to `0.4rem 0.65rem`; `.nav-couple-short` font-size `0.94rem`. |
| `@media (min-width: 540px)` | `.countdown-boxes-grid` | Upgrades from `repeat(2, minmax(0, 1fr))` to `repeat(4, minmax(0, 1fr))`. |
| `@media (min-width: 640px)` | `.credentials-pair-grid` | Upgrades from `1fr` vertical stack to `1fr auto 1fr` (Groom – `&` – Bride). |
| `@media (min-width: 720px)` | `.family-cards-grid` | Upgrades from `1fr` stack to `repeat(2, minmax(0, 1fr))`. |
| `@media (min-width: 860px)` | `.hero-layout-grid`, `.couple-editorial-spread`, `.venue-editorial-grid`, GSAP `matchMedia` | Enables 2-column grids (`1.08fr 0.92fr`, `1.12fr 0.88fr`, `1.05fr 0.95fr`) and desktop couple vertical parallax. |
| `@media (min-width: 900px)` | `.nav-links-desktop`, `.mobile-menu-toggle` | Shows horizontal nav links (`display: flex`), hides hamburger toggle (`display: none`). |
| `@media (prefers-reduced-motion: reduce)` | `html`, `*`, `.reveal-item`, `.kv-monogram`, `.site-header`, `.hero-stationery-frame` | Forces `0.01ms` animations/transitions, shows `.kv-monogram` without mask, skips intro overlays, makes all `.reveal-item` visible immediately. |
