# Deep Reverse Engineering & Technical Investigation Report
## Reference Target: Kavin Kumar & Vinitha — Wedding Reception Invitation
**Target URL:** `https://kavin-vinitha-reception.vercel.app/`  
**Investigation Date:** 2026-11-30  
**Analyzer Engines:** REA (Reverse Engineer Anything) MCP Server, Chrome DevTools MCP, Chromium CDP Runtime Observation  
**Evidence Record ID:** `ev_86e59985d509e7db3f12d16cea80ea21f4403715fd2205a9633481340102a8a5` (Parent Evidence ID: `ev_007caad020315957ae19ea02e6b9039ce9e6fe317a2fef6e832984df0a3ddbc2`)  
**Workspace Directory:** `D:/Marriage`  

---

## Executive Summary & Target Topology

The reference target is an ultra-premium, single-page wedding reception invitation web application crafted with editorial typography, tactile paper textures, scroll-driven interactive micro-choreography, dynamic IST countdown logic, bilingual English/Tamil typography, and personalized guest greeting capabilities.

The website delivers a high-fidelity native app feel through:
1. **Self-Contained Single-Page HTML/CSS Architecture:** All styles, semantic HTML markup, SVG vector illustrations, and high-resolution photography are embedded directly into a ~2.08 MB standalone document (`reference_site_raw.html`), requiring only three lightweight CDN runtime scripts:
   - **GSAP 3.12.5** (`https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js`)
   - **GSAP ScrollTrigger 3.12.5** (`https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js`)
   - **Lenis 1.1.18** (`https://cdn.jsdelivr.net/npm/lenis@1.1.18/dist/lenis.min.js`)
2. **Three-Tier Typography Stack:** Google Fonts serving `Cormorant Garamond` (display headlines), `Playfair Display` (editorial accents), `Manrope` (modern structural sans-serif), and `Noto Serif Tamil` (traditional Tamil script).
3. **Tactile Paper Grain Texture:** High-frequency procedural SVG fractal noise background overlay rendered via `feTurbulence` with subtle opacity on `body::before`.
4. **Three-Phase Progressive Opening Choreography:** Pre-paint monogram conic-gradient mask stroke reveal (`kvDraw`), followed by an alpha-channel video sequence (`kv-couple-walk-alpha.webm` / `.mov`), concluding with an editorial content rise (`kvContentRise`) and staggered hero typography entrance.

---

## Section 1: Complete Website Section Inventory

The website is structured into 8 distinct full-bleed narrative scenes, wrapped in shared layout shells, navigation, and persistent overlays.

```mermaid
flowchart TD
    Intro["00. Overlays: #kv-intro, #kv-film & Sticky Header"] --> S1["01. Scene Opening: #scene-opening"]
    S1 --> S2["02. Invitation Message: #scene-message"]
    S2 --> S3["03. The Couple: #scene-couple"]
    S3 --> S4["04. Celebration Interlude: #scene-announcement"]
    S4 --> S5["05. Date & Time: #scene-datetime"]
    S5 --> S6["06. Venue & Map: #scene-venue"]
    S6 --> S7["07. Families: #scene-family"]
    S7 --> S8["08. Add to Calendar & Footer: #scene-closing"]
    S8 --> Modals["Global Overlays: #portrait-lightbox-modal & #luxury-toast"]
```

### Detailed Scene Breakdown

#### 1. Global Navigation & Overlays
- **`#kv-intro` (`.kv-intro-overlay`):** Fullscreen modal overlay (`z-index: 100`) containing `.kv-monogram` and date lockup `14 · 11 · 2026`. Executes conic-gradient sweep stroke animation.
- **`#kv-film` (`.kv-film-overlay`):** High-priority walking film video overlay containing `<video id="kv-film-video">` and `#kv-film-skip` button.
- **`.scroll-progress-track` / `#scroll-progress-bar`:** 2px fixed gold progress bar running along the top of the viewport reflecting exact scroll percentage without layout thrashing via `requestAnimationFrame`.
- **`header.site-header`:** Glassmorphic sticky header (`backdrop-filter: blur(16px)`), featuring monogram badge `KV`, couple lockup link, desktop navigation links (`Opening`, `Invitation`, `The Couple`, `Date & Time`, `Venue`, `Families`, `Calendar`), and mobile menu toggle button (`#btn-mobile-menu`).
- **`aside#mobile-nav-drawer`:** Slide-in drawer for viewports `< 900px`, displaying numbered section jump links `01 · Opening →` through `08 · Add to Calendar →`.
- **`#guest-personal-banner`:** Contextual banner reading *"Cordially inviting [Guest Name]"*, dynamically injected when the URL query contains `?to=Name` or `?guest=Name`.
- **`#portrait-lightbox-modal`:** Fullscreen dialog modal with backdrop blur displaying high-resolution couple portrait (`asset_06.jpg`), closable via backdrop click, close button, or `Escape` key.
- **`#luxury-toast`:** Floating pill notification (`#luxury-toast-text`) used for clipboard copy confirmations and ICS generation alerts.

#### 2. Scene 01: Opening (`#scene-opening`)
- **Container:** `.hero-stationery-frame` inside `.scene-opening`.
- **Layout:** Responsive 2-column grid (`.hero-layout-grid`):
  - **Left / Center Column (`.hero-typography-col`):**
    - Emblem: `.kv-monogram.hero-monogram`
    - Personalized greeting: `#guest-personal-banner`
    - Headline: `h1.hero-names-lockup` with spans `Kavin Kumar`, `&`, `Vinitha`
    - Metadata: `p.hero-reception-title` ("Wedding Reception"), `p.hero-reception-date-loc` ("14.11.2026 · Karur")
    - Action buttons: `.btn-primary-botanical` ("Reception Details" -> `#scene-datetime`), `.btn-secondary-gold` ("V.K.T. Mahal · Karur" -> `#scene-venue`)
    - Exploration indicator: `.scroll-explore-btn` with animated vertical pulsing line (`.scroll-line-pulse`)
  - **Right Column (`.hero-portrait-col`):**
    - Arch frame: `.hero-arch-wrapper` with `.hero-arch-mask#hero-photo-mask` (border-radius `999px 999px 20px 20px`)
    - Image: 1080x1620 JPEG portrait of couple in traditional South Indian attire
    - Floating seal: `.hero-kv-floating-seal` (gold embossed circular badge rotating on scroll)

#### 3. Scene 02: Invitation Message (`#scene-message`)
- **Container:** `.section-shell.bg-cream` > `.container-reading` > `.message-card-surface`.
- **Elements:**
  - Eyebrow tag: `.eyebrow-tag` ("Wedding Reception Invitation")
  - Heading: `h2.editorial-heading` ("A Celebration of Love")
  - Ornamental rule: Two gold lines flanking a 4-point gold star SVG
  - Quotes: Two editorial serif paragraphs expressing gratitude and traditional blessings
  - Bilingual Panel: `#scene2-tamil-panel` (collapsible drawer containing classical Tamil invitation text and `உ · ஸ்ரீ கணபதி துணை`)
  - Accordion trigger: `#btn-scene2-tamil` ("Show Original Tamil Script Summary (தமிழ்)")
  - Individual Plaques: `.credentials-pair-grid` featuring 800x1200 portraits of Groom (`R. Kavin Kumar`) and Bride (`A. Vinitha`) flanked by an italic display ampersand (`&`).

#### 4. Scene 03: The Couple (`#scene-couple`)
- **Container:** `.section-shell.bg-ivory` > `.container-editorial`.
- **Elements:**
  - Section header: Eyebrow ("Portrait of Togetherness"), Heading ("Kavin & Vinitha")
  - Editorial spread (`.couple-editorial-spread`):
    - **Primary Card (`.couple-main-portrait-card`):** Full-bleed archival portrait card with caption bar and "Inspect Full Portrait" lightbox trigger.
    - **Secondary Layered Column (`.couple-secondary-col`):**
      - `#parallax-detail-card`: Layered card hovering over primary photo with interactive crop switcher (`switchEditorialCrop`).
      - Crop switch tabs: `Hands & Mehendi` (`hands`), `Together` (`closeup`), `The Rings` (`groom`).
      - Captioned image: `#secondary-crop-img` (1000x800).
      - Story plaque: `.editorial-story-note` with temple light photography attribution and location tagline.

#### 5. Scene 04: Celebration Interlude (`#scene-announcement`)
- **Container:** `.section-shell.bg-transition-ivory-cream` > `.container-reading`.
- **Elements:**
  - Ornamental date rule: Gold divider with italicized date `14 · 11 · 2026`.
  - Display quote: `h2.announcement-display-quote` (*“Two Hearts. One Beautiful Beginning.”*).
  - Sub-quote: `p.announcement-sub-quote` (*“Join us as we celebrate this special chapter in our lives.”*).
  - Divider: Dual intersecting rings SVG.

#### 6. Scene 05: Date & Time + Live IST Countdown (`#scene-datetime`)
- **Container:** `.section-shell.bg-ivory` > `.container-reading`.
- **Elements:**
  - Monument card: `.date-monument-card`.
  - Sculptural date lockup: `SATURDAY`, giant display numeral `14`, `11 · 2026`, and clock pill `6:00 PM – 9:00 PM`.
  - Live Countdown Grid: `#countdown-grid-container` (`4-column` or `2x2` grid) showing real-time `Days`, `Hours`, `Minutes`, `Seconds`.
  - Lifecycle Banner: `#countdown-lifecycle-banner` (dynamically renders "Reception Currently Underway" or "Thank You for Celebrating" based on current timestamp).
  - Timezone attribution: India Standard Time (`Asia/Kolkata` · UTC+05:30).
  - Dev/Verification Switcher: Buttons `Live IST Clock`, `Preview “Event Ongoing”`, `Preview “Completed”` (`setTimerPreviewMode`).

#### 7. Scene 06: Venue & Directions (`#scene-venue`)
- **Container:** `.section-shell.bg-cream` > `.container-editorial`.
- **Elements:**
  - Venue header: Eyebrow ("The Reception Venue"), Heading ("Celebrate With Us").
  - 2-Column Editorial Grid (`.venue-editorial-grid`):
    - **Left Info Card (`.venue-info-card`):** Tamil hall pill (`V.K.T. மஹால் · தாந்தோணிமலை, கரூர்`), English title `V.K.T. Mahal`, full address, Date, Reception Time, Landmark, and action buttons (`Get Directions` via Google Maps link + `Copy Address` button).
    - **Right Schematic Card (`.venue-schematic-card`):** Self-contained vector SVG route schematic illustrating approach road from Karur Town / Railway Station to Thanthonimalai Temple Road and V.K.T. Mahal pin. Road path animates stroke draw synchronously with scroll.

#### 8. Scene 07: Families (`#scene-family`)
- **Container:** `.section-shell.bg-ivory` > `.container-editorial`.
- **Elements:**
  - Header: Eyebrow ("With the Love & Blessings of Our Elders"), Heading ("Our Families").
  - 2-Column Pillar Grid (`.family-cards-grid`):
    - **Groom's Family Card:** Title `Groom’s Family`, Tamil subtitle `மணமகன் வீட்டார்`, Parents `K. Ravi`, `R. Malathi`, Residence `N. Vengidapuram, Karur`.
    - **Bride's Family Card:** Title `Bride’s Family`, Tamil subtitle `மணமகள் வீட்டார்`, Parents `P. Arumugam`, `S. Suseela`, Residence `Ramanur, Karur`.

#### 9. Scene 08: Closing & Calendar Integration (`#scene-closing`)
- **Container:** `.section-shell.bg-ivory` with top gold border.
- **Elements:**
  - Emblem: `.closing-monogram` with scroll-scrubbed scale and rotation.
  - Heading: `“Your Presence Is Our Greatest Gift”`.
  - Valediction quotes and couple lockup `Kavin & Vinitha` / `14.11.2026 · Karur`.
  - Calendar Stack:
    - Button: `Add to Calendar (.ics)` -> triggers client-side RFC 5545 `.ics` blob download.
    - Link: `Open in Google Calendar` -> formatted URL template.
  - Footer: Monogram attribution line.

---

## Section 2: Screenshot References & Visual Artifacts

All screenshots have been verified and archived into `D:/Marriage/screenshots/`:

| Screenshot Reference File | Device / Viewport | Section Captured | Resolution | File Size |
| :--- | :--- | :--- | :--- | :--- |
| [desktop_00_viewport.jpg](file:///d:/Marriage/screenshots/desktop_00_viewport.jpg) | Desktop (1280x900) | Scene 01 Initial Hero Viewport | 1280x900 | 118 KB |
| [desktop_fullpage.jpg](file:///d:/Marriage/screenshots/desktop_fullpage.jpg) | Desktop (1280x900) | Complete Website Full-Page Stitch | 1280x6420 | 263 KB |
| [desktop_01_opening.jpg](file:///d:/Marriage/screenshots/desktop_01_opening.jpg) | Desktop (1280x900) | Scene 01: Hero Opening Section | 1280x880 | 152 KB |
| [desktop_02_invitation.jpg](file:///d:/Marriage/screenshots/desktop_02_invitation.jpg) | Desktop (1280x900) | Scene 02: Invitation Message & Couple Plaques | 1280x820 | 174 KB |
| [desktop_02_tamil_expanded.jpg](file:///d:/Marriage/screenshots/desktop_02_tamil_expanded.jpg) | Desktop (1280x900) | Scene 02: Tamil Script Accordion Expanded | 1280x960 | 228 KB |
| [desktop_03_couple.jpg](file:///d:/Marriage/screenshots/desktop_03_couple.jpg) | Desktop (1280x900) | Scene 03: Editorial Photography Spread | 1280x860 | 235 KB |
| [desktop_lightbox_modal.jpg](file:///d:/Marriage/screenshots/desktop_lightbox_modal.jpg) | Desktop (1280x900) | Scene 03: Full Portrait Lightbox Modal Open | 1280x900 | 92 KB |
| [desktop_04_celebration.jpg](file:///d:/Marriage/screenshots/desktop_04_celebration.jpg) | Desktop (1280x900) | Scene 04: Celebration Interlude Quote | 1280x420 | 48 KB |
| [desktop_05_datetime.jpg](file:///d:/Marriage/screenshots/desktop_05_datetime.jpg) | Desktop (1280x900) | Scene 05: Date Monument & Live Countdown | 1280x780 | 76 KB |
| [desktop_06_venue.jpg](file:///d:/Marriage/screenshots/desktop_06_venue.jpg) | Desktop (1280x900) | Scene 06: Venue & Route Schematic Map | 1280x790 | 103 KB |
| [desktop_07_families.jpg](file:///d:/Marriage/screenshots/desktop_07_families.jpg) | Desktop (1280x900) | Scene 07: Family Pillars | 1280x560 | 60 KB |
| [desktop_08_calendar.jpg](file:///d:/Marriage/screenshots/desktop_08_calendar.jpg) | Desktop (1280x900) | Scene 08: Calendar Actions & Footer | 1280x680 | 83 KB |
| [mobile_fullpage.jpg](file:///d:/Marriage/screenshots/mobile_fullpage.jpg) | Mobile (390x844) | Mobile Full-Page Stitch | 390x8840 | 687 KB |
| [mobile_nav_drawer.jpg](file:///d:/Marriage/screenshots/mobile_nav_drawer.jpg) | Mobile (390x844) | Mobile Navigation Drawer Open | 390x844 | 64 KB |
| [mobile_01_opening.jpg](file:///d:/Marriage/screenshots/mobile_01_opening.jpg) | Mobile (390x844) | Mobile Scene 01: Hero Stacked Layout | 390x980 | 114 KB |
| [mobile_02_invitation.jpg](file:///d:/Marriage/screenshots/mobile_02_invitation.jpg) | Mobile (390x844) | Mobile Scene 02: Invitation & Vertical Plaques | 390x1120 | 185 KB |
| [mobile_03_couple.jpg](file:///d:/Marriage/screenshots/mobile_03_couple.jpg) | Mobile (390x844) | Mobile Scene 03: Stacked Editorial Photography | 390x1240 | 154 KB |
| [mobile_04_celebration.jpg](file:///d:/Marriage/screenshots/mobile_04_celebration.jpg) | Mobile (390x844) | Mobile Scene 04: Interlude Banner | 390x460 | 24 KB |
| [mobile_05_datetime.jpg](file:///d:/Marriage/screenshots/mobile_05_datetime.jpg) | Mobile (390x844) | Mobile Scene 05: 2x2 Countdown Grid | 390x820 | 48 KB |
| [mobile_06_venue.jpg](file:///d:/Marriage/screenshots/mobile_06_venue.jpg) | Mobile (390x844) | Mobile Scene 06: Vertical Venue & Route Map | 390x980 | 77 KB |
| [mobile_07_families.jpg](file:///d:/Marriage/screenshots/mobile_07_families.jpg) | Mobile (390x844) | Mobile Scene 07: Stacked Family Cards | 390x640 | 43 KB |
| [mobile_08_calendar.jpg](file:///d:/Marriage/screenshots/mobile_08_calendar.jpg) | Mobile (390x844) | Mobile Scene 08: Closing Monogram & Buttons | 390x760 | 62 KB |

---

## Section 3: Design System Documentation

### Color Palette

| Token Name | Hex / RGBA Value | Semantic Purpose & Usage |
| :--- | :--- | :--- |
| `--color-ivory` | `#F8F5EE` | Primary background color across page, body, and odd-numbered sections |
| `--color-cream` | `#F1EBDD` | Alternating section background color (`#scene-message`, `#scene-venue`) |
| `--color-gold` | `#C5A46D` | Primary luxury metallic accent, borders, active indicators, badges |
| `--color-gold-dark` | `#9E7E47` | High-contrast gold for text on light backgrounds and ampersand accents |
| `--color-gold-line` | `rgba(197, 164, 109, 0.38)` | Subtle horizontal dividers, card borders, section separators |
| `--color-gold-subtle` | `rgba(197, 164, 109, 0.14)` | Hover backgrounds on links, pill badges, and active tab highlights |
| `--color-botanical` | `#465747` | Primary dark green brand accent for buttons, headings, and road schematic |
| `--color-botanical-dark` | `#334134` | Hover state for botanical buttons and emphasized icons |
| `--color-botanical-soft` | `rgba(70, 87, 71, 0.10)` | Light green tinted background badges and pills |
| `--color-charcoal` | `#302E2A` | Primary body typography color, dark labels, and high-emphasis titles |
| `--color-charcoal-muted`| `rgba(48, 46, 42, 0.76)` | Secondary typography, captions, venue metadata labels |
| `--color-charcoal-subtle`| `rgba(48, 46, 42, 0.56)` | Tertiary text, timestamp attributions, subtle footer notes |
| `--color-rose` | `#D9B5A8` | Warm blush accent used for route schematic road lines |
| `--color-rose-soft` | `rgba(217, 181, 168, 0.24)`| Light blush background fills |
| `--color-surface-card` | `rgba(248, 245, 238, 0.88)`| Glassmorphic card surface fill (`backdrop-filter: blur(12px)`) |

### Tactile Paper Texture Implementation

The website applies a continuous luxury cotton paper grain overlay via `body::before`:
```css
body::before {
  content: "";
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 40;
  opacity: 0.032;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
}
```

### Elevation, Radii & Border Tokens

```css
:root {
  --radius-arch: 999px 999px 20px 20px; /* Traditional South Indian temple arch */
  --radius-card: 18px;                  /* Editorial cards and plaques */
  --radius-sm: 10px;                    /* Buttons and inputs */
  --radius-pill: 9999px;                /* Badges, tags, and pills */

  --shadow-editorial: 0 22px 50px -16px rgba(48, 46, 42, 0.11), 0 4px 16px -4px rgba(48, 46, 42, 0.05);
  --shadow-float: 0 12px 32px -8px rgba(48, 46, 42, 0.10);

  --border-gold: 1px solid var(--color-gold-line);
  --border-subtle: 1px solid rgba(48, 46, 42, 0.10);
}
```

---

## Section 4: Typography & Hierarchy Specifications

### Font Families

1. **Display Serif (`--font-display`):**
   `'Cormorant Garamond', 'Playfair Display', Georgia, 'Times New Roman', serif`
   - Used for: Primary couple names, scene headings, large quote headers, venue titles.
2. **Alternative Serif (`--font-serif-alt`):**
   `'Playfair Display', 'Cormorant Garamond', Georgia, serif`
   - Used for: Italic quote highlights and ampersands.
3. **Primary Structural Sans (`--font-sans`):**
   `'Manrope', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif`
   - Used for: Body copy, navigation links, eyebrow tags, countdown units, button text, addresses.
4. **Tamil Classical Script (`--font-tamil`):**
   `'Noto Serif Tamil', 'Cormorant Garamond', Georgia, serif`
   - Used for: Traditional invitation summary, family side titles (`மணமகன் வீட்டார்`), Tamil hall names.

### Fluid Responsive Typography Scale

Fluid sizing is calculated strictly via CSS `clamp()` functions:

| Token | CSS Formula | Evaluated @ 390px (Mobile) | Evaluated @ 1280px (Desktop) | Semantic Role |
| :--- | :--- | :--- | :--- | :--- |
| `--text-2xs` | `clamp(0.68rem, 0.64rem + 0.18vw, 0.76rem)` | ~11px | ~12px | Timestamps, micro labels |
| `--text-xs` | `clamp(0.75rem, 0.71rem + 0.2vw, 0.84rem)` | ~12px | ~13.5px | Eyebrow tags, PIN codes |
| `--text-sm` | `clamp(0.84rem, 0.80rem + 0.22vw, 0.95rem)` | ~13.5px | ~15px | Date pill, metadata values |
| `--text-base` | `clamp(0.96rem, 0.92rem + 0.25vw, 1.08rem)` | ~15.5px | ~17px | Body paragraphs |
| `--text-md` | `clamp(1.1rem, 1.02rem + 0.4vw, 1.28rem)` | ~17.5px | ~20px | Photo captions, quotes |
| `--text-lg` | `clamp(1.28rem, 1.14rem + 0.65vw, 1.62rem)` | ~20.5px | ~25px | Story highlights, lead text |
| `--text-xl` | `clamp(1.55rem, 1.32rem + 1.1vw, 2.2rem)` | ~25px | ~34px | Sub-headings, plaque names |
| `--text-2xl` | `clamp(1.95rem, 1.6rem + 1.75vw, 3.05rem)` | ~31px | ~46px | Scene headlines |
| `--text-3xl` | `clamp(2.35rem, 1.85rem + 2.5vw, 3.85rem)` | ~37px | ~58px | Major announcements |
| `--text-hero-name`| `clamp(2.55rem, 1.9rem + 3.6vw, 4.85rem)` | ~41px | ~72px | Hero Couple Name (`h1`) |
| `--text-date-giant`| `clamp(5.2rem, 3.8rem + 7vw, 9.8rem)` | ~83px | ~152px | Sculptural "14" Numeral |

### Letter Spacing & Line Height Rules

- **Eyebrow Tags (`.eyebrow-tag`):** `text-transform: uppercase; letter-spacing: 0.18em; font-size: var(--text-xs); font-weight: 600; color: var(--color-botanical);`
- **Headings (`.editorial-heading`):** `font-family: var(--font-display); font-weight: 400; line-height: 1.15; letter-spacing: -0.01em; color: var(--color-charcoal);`
- **Body Copy (`.invitation-body-serif`):** `font-family: var(--font-display); font-size: var(--text-md); line-height: 1.65; color: var(--color-charcoal);`
- **Address & Navigation:** `font-family: var(--font-sans); line-height: 1.5; letter-spacing: 0.02em;`

---

## Section 5: Animation & Interaction Specifications

### 1. Opening Three-Stage Choreography
Implemented in `initMonogram()` in `script_4.js`:

```mermaid
sequenceDiagram
    autonumber
    participant DOM as document.documentElement
    participant Overlay as #kv-intro (.kv-monogram)
    participant Video as #kv-film (<video>)
    participant Hero as #scene-opening (.hero-stationery-frame)

    DOM->>Overlay: Adds classes .kv-anim, .kv-intro
    Note over Overlay: Stage 1: Monogram Conic-Gradient Draw (kvDraw, 2000ms)
    alt User clicks or 2700ms expires
        Overlay->>Video: Overlay gets .is-leaving, Video starts play()
    end
    Note over Video: Stage 2: kv-couple-walk-alpha.webm plays (muted, alpha transparent)
    alt Video ends or user clicks Skip (or 8000ms failsafe)
        Video->>DOM: finishAll() triggered
    end
    Note over DOM: Stage 3: #kv-film gets .is-leaving, DOM gets .kv-revealing
    DOM->>Hero: kvContentRise (translateY 90px -> 0), GSAP openTl.play()
    Note over DOM: Overlays removed after 1250ms
```

- **Stage 1 (Conic Gradient Mask Draw):**
  Uses CSS property `@property --kv-sweep` defined as `<angle>`.
  ```css
  .kv-anim .kv-monogram {
    opacity: 0;
    -webkit-mask: conic-gradient(from -90deg, #000 var(--kv-sweep), transparent calc(var(--kv-sweep) + 24deg));
    mask: conic-gradient(from -90deg, #000 var(--kv-sweep), transparent calc(var(--kv-sweep) + 24deg));
  }
  .kv-anim .kv-monogram.is-drawing {
    animation: kvDraw 2s cubic-bezier(0.55, 0.05, 0.25, 1) forwards,
               kvRise 1.1s var(--ease-out-expo) forwards;
  }
  @keyframes kvDraw { to { --kv-sweep: 400deg; } }
  @keyframes kvRise { from { opacity: 0; transform: scale(0.94); } to { opacity: 1; transform: scale(1); } }
  ```
- **Stage 2 (Walking Film):**
  Transparent WebM/MOV video runs full-viewport. Safety timeout is set to 8000ms. Skippable via `#kv-film-skip` or pressing `Escape`, `Enter`, or `Space`.
- **Stage 3 (Hero Entrance Timeline):**
  GSAP timeline `openTl`:
  - Names entrance: `.hero-names-lockup span` -> `y: 22 -> 0, opacity: 0 -> 1, duration: 0.65s, stagger: 0.09s, ease: power3.out`
  - Portrait zoom reveal: `#hero-photo-mask img` -> `scale: 1.12 -> 1.0, duration: 1.05s, ease: power2.out`

### 2. Lenis Smooth Scrolling Configuration
```javascript
lenisInstance = new window.Lenis({
  lerp: 0.18,
  wheelMultiplier: 1.35,
  touchMultiplier: 1.2,
  smoothWheel: true,
  syncTouch: false
});
lenisInstance.on('scroll', window.ScrollTrigger.update);
window.gsap.ticker.add(function (time) {
  lenisInstance.raf(time * 1000);
});
window.gsap.ticker.lagSmoothing(0);
```

### 3. ScrollTrigger Scrub Animations
- **Hero Image Scrub:** `#hero-photo-mask img` scales from `1.0` to `1.08`, `yPercent: 5`, `scrub: 0.35` between `top top` and `bottom top`.
- **Hero Floating Seal Scrub:** `.hero-kv-floating-seal` rotates `18deg` and moves `y: -18px` on scroll scrub.
- **Split-Word Reveal:** Headings with `.editorial-heading` are dynamically split into `.word-mask-inner` spans. On reaching `top 88%`, words reveal with `yPercent: 105 -> 0, opacity: 0 -> 1, stagger: 0.035s`.
- **Ornamental Rule Expansion:** Gold line dividers (`.ornamental-rule-line`) scale horizontally from `scaleX: 0.15` to `scaleX: 1.0` with `opacity: 0.3 -> 1.0`.
- **Couple Portrait Parallax:** On desktop (`>= 860px`), `.couple-main-portrait-card` shifts `y: 20px -> -20px`, while `#parallax-detail-card` shifts `y: 38px -> -34px` across viewport traversal.
- **Sculptural Date Scrub:** Numeral `14` scales from `0.86 -> 1.0` with `opacity: 0.2 -> 1.0`.
- **Route Schematic Stroke Draw:** The route path with `stroke="#D9B5A8"` calculates its total length via `getTotalLength()` and animates `strokeDashoffset` to `0` linked to scroll progress.
- **Closing Crest Scrub:** `.closing-monogram-crest` scales `0.8 -> 1.0` and rotates `-15deg -> 0deg`.

### 4. Interactive 3D Card Tilt
On desktop (`hover: hover` and `pointer: fine`), moving the mouse across cards (`.hero-arch-wrapper`, `.couple-main-portrait-card`, `.detail-layer-card`, `.family-pillar-card`, `.venue-info-card`, `.venue-schematic-card`) computes 3D perspective rotation:
$$\text{relX} = \frac{\text{clientX} - \text{rect.left}}{\text{rect.width}} - 0.5$$
$$\text{relY} = \frac{\text{clientY} - \text{rect.top}}{\text{rect.height}} - 0.5$$
$$\text{rotateX} = -5.5 \times \text{relY}, \quad \text{rotateY} = 5.5 \times \text{relX}$$
Applied via: `perspective(960px) rotateX(...) rotateY(...) translateZ(2px)`

---

## Section 6: Complete Asset Inventory & Media Specs

All embedded and external media assets extracted from the reference site:

| Asset Identifier | Asset Type | Source Format | Native Dimensions | Aspect Ratio | Byte Size | Usage Location | Description |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `asset_00.png` | Image / Mask | PNG | 580 x 580 | 1.000 (1:1) | 51,993 B | CSS `.kv-monogram` | High-res black/transparent circular monogram crest |
| `asset_01.jpg` | Photo | JPEG | 1080 x 1620 | 0.667 (2:3) | 305,474 B | `#hero-photo-mask img` | Couple full-length portrait in temple arch frame |
| `asset_02.jpg` | Photo | JPEG | 800 x 1200 | 0.667 (2:3) | 134,982 B | `#scene-message .person-portrait` (Groom) | Portrait of the groom, R. Kavin Kumar |
| `asset_03.jpg` | Photo | JPEG | 800 x 1200 | 0.667 (2:3) | 119,858 B | `#scene-message .person-portrait` (Bride) | Portrait of the bride, A. Vinitha |
| `asset_04.jpg` | Photo | JPEG | 1080 x 1620 | 0.667 (2:3) | 253,651 B | `#couple-primary-img` | Couple seated together smiling |
| `asset_05.jpg` | Photo | JPEG | 1000 x 800 | 1.250 (5:4) | 76,592 B | `#secondary-crop-img` (`hands`) | Clasped Hands, Mehendi & Bangles |
| `asset_06.jpg` | Photo | JPEG | 1080 x 1620 | 0.667 (2:3) | 253,651 B | `#portrait-lightbox-modal img` | Full portrait in Lightbox Modal (identical to asset_04) |
| `asset_07.jpg` | Photo | JPEG | 1000 x 800 | 1.250 (5:4) | 76,592 B | `WEDDING_EVENT.crops.hands` | Hand crop data URI in JS |
| `asset_08.jpg` | Photo | JPEG | 1000 x 800 | 1.250 (5:4) | 120,594 B | `WEDDING_EVENT.crops.closeup` | Detail II: Couple close-up smiling portrait |
| `asset_09.jpg` | Photo | JPEG | 1000 x 800 | 1.250 (5:4) | 90,121 B | `WEDDING_EVENT.crops.groom` | Detail III: Wedding rings macro shot |
| `kv-couple-walk-alpha.webm` | Video | VP9 WebM | 708 x 825 | ~0.858 | ~1.4 MB | `#kv-film-video` | Transparent walking animation (Chrome/Firefox/Android) |
| `kv-couple-walk-alpha.mov` | Video | HEVC QuickTime | 708 x 825 | ~0.858 | ~1.8 MB | `#kv-film-video` | Transparent walking animation (Safari/iOS) |
| `svg_schematic` | Vector | Inline SVG | 420 x 220 viewBox | 1.909 (21:11)| 1,890 B | `.schematic-map-canvas` | Karur town to Thanthonimalai approach map |

---

## Section 7: Feature Implementation Requirements

### 1. Single Source of Truth Configuration Object
The website is driven entirely by a single JavaScript configuration block (`WEDDING_EVENT`):
```javascript
const WEDDING_EVENT = {
  groom: 'R. Kavin Kumar',
  groomShort: 'Kavin Kumar',
  bride: 'A. Vinitha',
  brideShort: 'Vinitha',
  title: 'Kavin Kumar & Vinitha — Wedding Reception',
  isoStart: '2026-11-14T18:00:00+05:30',
  isoEnd: '2026-11-14T21:00:00+05:30',
  utcStart: '20261114T123000Z',
  utcEnd: '20261114T153000Z',
  venueName: 'V.K.T. Mahal',
  venueAddress: 'V.K.T. Mahal, Thanthonimalai, Karur, Tamil Nadu, India',
  crops: {
    hands: { src: "...", caption: 'Detail I · Clasped Hands, Mehendi & Bangles' },
    closeup: { src: "...", caption: 'Detail II · Kavin & Vinitha — Together' },
    groom: { src: "...", caption: 'Detail III · The Rings' }
  }
};
```

### 2. Client-Side RFC 5545 `.ics` Calendar File Generation
Executed via `downloadReceptionIcs()`:
- Generates valid iCalendar VCALENDAR 2.0 with embedded VTIMEZONE for `Asia/Kolkata` (+05:30).
- Sets `DTSTART;TZID=Asia/Kolkata:20261114T180000` and `DTEND;TZID=Asia/Kolkata:20261114T210000`.
- Creates client-side `Blob([icsLines.join('\r\n')], { type: 'text/calendar;charset=utf-8' })` and triggers simulated download anchor click.
- Calls custom notification `showToast('Calendar file (.ics) generated...')`.

### 3. Google Calendar Deep Integration URL
Constructed using standard Google Calendar web render parameters:
```
https://calendar.google.com/calendar/render?action=TEMPLATE
  &text=Kavin+Kumar+%26+Vinitha+%E2%80%94+Wedding+Reception
  &dates=20261114T123000Z/20261114T153000Z
  &ctz=Asia/Kolkata
  &location=V.K.T.+Mahal,+Thanthonimalai,+Karur,+Tamil+Nadu,+India
  &details=With+the+blessings+of+Lord+Ganesha,+join+us+to+celebrate+the+Wedding+Reception+of+R.+Kavin+Kumar+and+A.+Vinitha+at+V.K.T.+Mahal,+Thanthonimalai,+Karur+(6:00+PM+to+9:00+PM+IST).
```

### 4. Verified Google Maps Navigation Link
Direct search integration with explicit Google Place ID:
```
https://www.google.com/maps/search/?api=1&query=V.K.T.+Mahal+Thanthonimalai+Karur+Tamil+Nadu&query_place_id=ChIJ2z7oatQvqjsRnLfVKGSzqCA
```

### 5. Real-Time IST Countdown with Lifecycle State Machine
- Computes time delta against India Standard Time:
  - If `nowMs < startMs`: Displays Days, Hours, Minutes, Seconds. Updates `#countdown-grid-container` every 1000ms.
  - If `startMs <= nowMs <= endMs`: Displays *"The Reception Celebration Is Currently Underway at V.K.T. Mahal, Karur (6:00 PM – 9:00 PM IST)."*
  - If `nowMs > endMs`: Displays *"Thank You for Celebrating With Kavin & Vinitha on 14.11.2026."*
- Dev/Preview modes: `setTimerPreviewMode('live' | 'ongoing' | 'completed')`.

### 6. Dynamic Personalized Guest Greeting
In `DOMContentLoaded`:
```javascript
const params = new URLSearchParams(window.location.search);
const guest = params.get('to') || params.get('guest');
if (guest && guest.trim()) {
  document.getElementById('guest-banner-name').textContent = guest.trim();
  document.getElementById('guest-personal-banner').classList.add('visible');
}
```

---

## Section 8: Responsive Layout Specifications

All CSS media queries and responsive layout switches extracted from `style_0.css`:

```mermaid
flowchart LR
    A["< 520px: Small Mobile"] --> B["520px - 640px: Mobile Landscape"]
    B --> C["640px - 720px: Phablet"]
    C --> D["720px - 860px: Tablet"]
    D --> E[">= 860px: Desktop Editorial"]
    E --> F[">= 900px: Full Nav Desktop"]
```

### Breakpoint Matrix

| Breakpoint | Target Devices | Layout Adjustments |
| :--- | :--- | :--- |
| `max-width: 520px` | Small smartphones (iPhone SE, compact Android) | `.hide-xs { display: none !important; }`<br>`.nav-bar-inner { padding: 0.4rem 0.65rem; }`<br>`.nav-couple-short { font-size: 0.94rem; }`<br>Countdown boxes collapse to 2x2 grid. |
| `min-width: 540px` | Standard smartphones | `.countdown-boxes-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); }` (All 4 countdown units in one row). |
| `min-width: 640px` | Large phones / small tablets | `.credentials-pair-grid { grid-template-columns: 1fr auto 1fr; }` (Groom plaque, ampersand, Bride plaque in horizontal row). |
| `min-width: 720px` | Tablets | `.family-cards-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }` (Groom's family and Bride's family side-by-side). |
| `min-width: 860px` | Desktops & Laptops | `.hero-layout-grid { grid-template-columns: 1.08fr 0.92fr; }`<br>`.couple-editorial-spread { grid-template-columns: 1.12fr 0.88fr; }`<br>`.venue-editorial-grid { grid-template-columns: 1.05fr 0.95fr; }`<br>Enables 3D card tilt & multi-layer scroll parallax. |
| `min-width: 900px` | Full Desktop | `.nav-links-desktop { display: flex; }`<br>`.mobile-menu-toggle { display: none; }` (Hamburger hidden, full horizontal nav shown). |
| `prefers-reduced-motion: reduce` | Accessibility | Disables Lenis smooth scrolling, sets `scroll-behavior: auto`, disables all GSAP animations, skips monogram intro and walking film overlays, reveals all `.reveal-item` elements immediately. |

---

## Section 9: Technical Observations & Critical Limitations

### Verified Technical Facts (Observed via CDP & REA)

1. **Console Warning Observed:**
   Upon initial navigation, Chromium logged:
   `Error: <svg> attribute height: Expected length, "auto". (0 args)`
   *Cause:* The route schematic SVG contains `height="auto"` on line 73: `<svg viewBox="0 0 420 220" width="100%" height="auto"...>`. In SVG 1.1/2 specifications, `height` must be an absolute length or percentage, not `"auto"`. Removing `height="auto"` and allowing CSS to govern aspect ratio resolves this warning completely.
2. **Inert Animation Query:**
   `script_4.js` executes:
   `const heroPaths = document.querySelectorAll('.ganesha-svg .svg-draw-path');`
   No `.ganesha-svg` element exists in the DOM. The timeline checks `if (heroPaths.length)`, which safely evaluates to false. This is an inert code branch from an earlier draft of the hero lockup.
3. **Payload Weight Bottleneck:**
   All images are embedded as raw base64 data URIs inside `reference_site_raw.html`. This inflates the initial HTML payload to 2.08 MB. For production reconstruction, these assets should be served as external WebP/AVIF images with explicit `width`, `height`, and `loading="lazy"` attributes, reducing the initial HTML from 2.08 MB to under 45 KB.
4. **Clipboard Copy Fallback:**
   The implementation uses a robust two-tier clipboard helper: modern `navigator.clipboard.writeText` with an automatic fallback to hidden `document.createElement('textarea')` + `document.execCommand('copy')`.
5. **No External Framework Dependencies:**
   The site is 100% vanilla JavaScript, HTML5, and CSS3. There is no React, Vue, Svelte, or Webpack bundle footprint.

---

## Section 10: Recommended Implementation Architecture for Recreating for a New Couple

To reconstruct this website cleanly for another couple, another coding agent can follow this modular blueprint:

```
new-wedding-invitation/
├── index.html                 # Semantic HTML shell with modern WebP references
├── css/
│   ├── tokens.css             # Colors, typography clamps, radii, shadows
│   ├── base.css               # Reset, typography, paper grain texture
│   ├── components.css         # Buttons, badges, plaques, cards, modals, toast
│   ├── sections.css           # Scene 01 to Scene 08 specific layouts
│   └── responsive.css         # Breakpoint rules (520px, 640px, 720px, 860px, 900px)
├── js/
│   ├── config.js              # Single Source of Truth WEDDING_EVENT config
│   ├── motion.js              # Monogram intro, Lenis + GSAP ScrollTrigger
│   ├── countdown.js           # IST real-time clock & lifecycle state machine
│   ├── interactions.js        # Lightbox, crop switch, clipboard, Tamil accordion
│   └── calendar.js            # RFC 5545 .ics blob generation & Google Calendar link
└── assets/
    ├── film/                  # Transparent walking film (WebM & MOV)
    ├── images/                # Converted WebP photos (Hero, Groom, Bride, Crops)
    └── icons/                 # Monogram SVG, route schematic SVG, icon glyphs
```

### Key Steps for the Reconstructing Agent:
1. **Update `config.js`:** Replace names, dates, ISO strings, venue coordinates, Google Place ID, and photo paths.
2. **Replace Imagery:**
   - Couple Arch Portrait (2:3 aspect ratio, min 1080x1620)
   - Groom Portrait (2:3 aspect ratio, min 800x1200)
   - Bride Portrait (2:3 aspect ratio, min 800x1200)
   - 3 Crop Details (5:4 aspect ratio, min 1000x800): Hands/Mehendi, Close-up, Rings.
   - Monogram SVG / PNG mask (1:1 square).
3. **Customize Schematic Map:** Update SVG coordinate markers for the new town, landmarks, and venue address.
4. **Deploy:** Any static host (Vercel, Netlify, Cloudflare Pages, GitHub Pages) without backend servers or databases.

---
*Report completed and verified against runtime target `https://kavin-vinitha-reception.vercel.app/`.*
