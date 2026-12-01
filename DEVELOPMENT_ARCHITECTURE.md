# Development Architecture Blueprint
## Close Visual Reconstruction — Wedding Reception Invitation

**Reference Target:** `https://kavin-vinitha-reception.vercel.app/`  
**Workspace:** `D:\Marriage`  
**Phase:** Phase 2 — Development Architecture & Implementation Planning (Planning-Only)  
**Source Artifacts Audited:** `REVERSE_ENGINEERING_REPORT.md`, `reference_site_raw.html`, `extracted/style_0.css`, `extracted/script_3.js`, `extracted/script_4_clean.js`, `extracted/sections/01..08`, `extracted/assets/`, `screenshots/`

---

## 1. Audit of Phase 1 Report vs. Extracted Implementation (Inconsistencies Resolved)

Before defining the reconstruction architecture, a full audit of `REVERSE_ENGINEERING_REPORT.md` against the actual extracted HTML, CSS (`style_0.css`), JS (`script_3.js`, `script_4_clean.js`), HTTP headers, and screenshots identified **10 concrete discrepancies** that the build must follow from the **actual code**, not the Phase 1 summary prose:

| # | Area | Phase 1 Report Claim | Actual Extracted Implementation | Resolution for Reconstruction |
| :--- | :--- | :--- | :--- | :--- |
| 1 | **Scroll Progress Bar** | "2px fixed gold progress bar" | `.scroll-progress-track` is `height: 3px; background: rgba(197, 164, 109, 0.15); z-index: 100;` and `.scroll-progress-bar` uses `linear-gradient(90deg, var(--color-botanical), var(--color-gold), var(--color-rose))` (`style_0.css:140-156`). | Implement exact `3px` height and 3-stop gradient (`botanical` → `gold` → `rose`). |
| 2 | **Header & Intro Z-Index / Blur** | `header.site-header` `blur(16px)`; `#kv-intro` `z-index: 100` | `.nav-bar-inner` uses `backdrop-filter: blur(14px)` (`z-index: 90` on `.site-header`), `.mobile-nav-drawer` uses `blur(16px)`, `#kv-intro` uses `z-index: 200`, `#kv-film` uses `z-index: 199` (`style_0.css:161-335, 1381, 1404`). | Match exact layering: `#kv-intro (200)` > `#kv-film (199)` > `#luxury-toast (150)` > `#portrait-lightbox-modal (120)` > `.scroll-progress-track (100)` > `.site-header (90)` > `body::before (40)`. |
| 3 | **Typography Rules** | `.editorial-heading` `font-weight: 400; line-height: 1.15`; `.invitation-body-serif` `--text-md`, `--color-charcoal` | `.editorial-heading` is `font-weight: 500; line-height: 1.12; letter-spacing: -0.01em` (`style_0.css:422-429`). `.invitation-body-serif` is `font-size: var(--text-lg); color: var(--color-charcoal-muted); max-width: 640px` (`style_0.css:802-810`). | Use exact CSS values from `style_0.css`. |
| 4 | **Orphaned / Inert JS Selectors** | Mentioned `.ganesha-svg .svg-draw-path` inert query; missed `.closing-monogram-crest` | `script_4_clean.js:763` animates `.closing-monogram-crest` (`scale: 0.8 -> 1, rotation: -15 -> 0`), whereas `08_scene-closing.html:5` uses `.kv-monogram.closing-monogram`. Thus the spin-in GSAP scrub never runs on Scene 08. Also `.ganesha-svg` does not exist in DOM. | Remove `.ganesha-svg` dead code. Decide explicitly in Scene 08 whether to keep `.closing-monogram` conic-sweep only or bind GSAP scrub cleanly (default: match observed runtime or cleanly wire `.closing-monogram` without broken selectors). |
| 5 | **Scene 03 Layout** | "`#parallax-detail-card`: Layered card hovering over primary photo" | Does **not** overlap the primary card; sits in the right column (`.couple-secondary-col` inside `1.12fr 0.88fr` grid) above `.editorial-story-note` with faster vertical scroll parallax (`y: 38 -> -34` vs `20 -> -20`) (`style_0.css:884-945`, `desktop_03_couple.jpg`). | Implement exact 2-column grid (`1.12fr 0.88fr`) with distinct scroll parallax rates, zero overlap. |
| 6 | **Duplicate Base64 Payloads** | Listed `asset_04`/`asset_06` and `asset_05`/`asset_07` as separate items | SHA-256 verification confirms `asset_04.jpg == asset_06.jpg` (`c528e6ecdf8cbdf4`, 253,651 B) and `asset_05.jpg == asset_07.jpg` (`faa5f30ec3bddf36`, 76,592 B). Only 8 unique raster files exist. | Serve external optimized files once; reuse the same URL for Lightbox (`couplePrimary`) and initial detail crop (`crops.hands`). |
| 7 | **Video File Sizes** | Estimated `~1.4 MB` WebM / `~1.8 MB` MOV | HTTP `HEAD` requests verified exact production sizes: `kv-couple-walk-alpha.webm` = **3,324,690 B (~3.17 MiB)**, `kv-couple-walk-alpha.mov` = **4,706,965 B (~4.49 MiB)**. | Plan lazy/conditional preload and ensure custom couple film (or fallback) stays well within bandwidth budget. |
| 8 | **Route Schematic SVG Bug** | Identified `height="auto"` console error | Confirmed (`06_scene-venue.html:73`): `<svg viewBox="0 0 420 220" width="100%" height="auto">` throws `Error: <svg> attribute height: Expected length, "auto"`. | Omit `height="auto"` attribute and set `width: 100%; height: auto;` via CSS instead. |
| 9 | **Skip Button Hover Contrast** | Not noted in Phase 1 report | `.kv-film-skip:hover` sets `background: rgba(29, 27, 24, 0.6)` while keeping dark text `var(--color-charcoal-muted)` (`style_0.css:1472-1474`), creating low contrast on hover. | Fix `.kv-film-skip:hover` text color to `var(--color-ivory)` or use gold-subtle hover background matching other pill buttons. |
| 10 | **Unused CSS Rules & Hardcoded Content** | Stated `WEDDING_EVENT` was "Single Source of Truth" | `style_0.css` contains dead classes (`.nav-pill-btn`, `.modal-dialog-card`, `.input-label`, `.luxury-input`). Moreover, `WEDDING_EVENT` in `script_4_clean.js` only held ~12 fields; Tamil text, families, landmarks, quotes, and Maps URLs were hardcoded in HTML. | Prune dead CSS classes and expand `WEDDING_EVENT` into a true single configuration source that hydrates the DOM cleanly. |

---

## 2. Technology Stack & Architectural Principles

### Core Technology Choices (Strict Minimalist Frontend)
- **Markup:** Semantic **HTML5** (`<header>`, `<nav>`, `<main>`, `<section>`, `<figure>`, `<article>`, `<footer>`) with WAI-ARIA landmarks and live regions (`aria-live="polite"`).
- **Styling:** Modular **CSS3** using CSS Custom Properties (`:root` tokens), CSS `clamp()` fluid typography/spacing, CSS Grid & Flexbox, CSS `@property` conic-gradient mask animation, and `prefers-reduced-motion` safeguards. No CSS preprocessors (Sass/Less) or utility frameworks (Tailwind) required.
- **Scripting:** Modular **Vanilla JavaScript (ES6+)** using native ES Modules (`<script type="module" src="js/main.js"></script>`) — zero bundler, zero transpiler, zero framework runtime (no React, Vue, Next.js, or Svelte).
- **Animation & Smooth Scroll Runtime Dependencies (Exact Versions):**
  - `gsap@3.12.5` (`https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js`, `defer`)
  - `ScrollTrigger@3.12.5` (`https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js`, `defer`)
  - `lenis@1.1.18` (`https://cdn.jsdelivr.net/npm/lenis@1.1.18/dist/lenis.min.js`, `defer`)
- **Typography CDN:** Google Fonts (`Cormorant Garamond`, `Playfair Display`, `Manrope`, `Noto Serif Tamil`) with `preconnect` hints and `display=swap` (with optional self-hosted `.woff2` fallback strategy).
- **Hosting Target:** Static edge deployment on **Vercel** (zero backend, zero database, zero build step required unless an optional image optimization script is run pre-commit).

### Why This Architecture
1. **Zero Hydration Lag & Instant First Paint:** Replacing 2.08 MB of inline base64 URIs with external WebP/AVIF assets reduces `index.html` from ~2.09 MB to **~20–30 KB**, enabling near-instant HTML parsing and pre-paint `.kv-intro` initialization.
2. **Data-Driven DOM Hydration from `WEDDING_EVENT`:** Moving all couple-specific text, dates, addresses, Tamil strings, family records, and image paths into `js/config.js` ensures changing the couple requires editing **one file** (`js/config.js`) plus replacing media files in `assets/` (and adjusting the SVG schematic coordinates if the venue route changes).
3. **Resilient Graceful Degradation:**
   - If GSAP/Lenis fail to load or `prefers-reduced-motion: reduce` is active, CSS defaults keep `.reveal-item` visible (`opacity: 1; transform: none`), native anchor scrolling works, and intro overlays are bypassed cleanly.
   - If the Google Maps web link is opened on mobile, deep query + Place ID launches Google Maps natively; the inline SVG route schematic ensures directions remain readable offline or when embeds are blocked.

---

## 3. Single Source of Truth: `WEDDING_EVENT` Configuration Schema

In the reference site, `WEDDING_EVENT` (`script_4_clean.js:4-30`) controlled only countdown timestamps, ICS generation, and the 3 detail crops. For the new reconstruction, `WEDDING_EVENT` in `js/config.js` is elevated to control **every couple- and event-specific detail** across the entire application.

> **Important Rule:** Unknown details for the new couple must remain explicit `null` or clearly marked `"[TBD — Supply Couple Detail]"` placeholders until provided by the user. Never invent personal details.

### Complete `WEDDING_EVENT` Schema Specification

```javascript
// js/config.js
export const WEDDING_EVENT = {
  // 1. Couple Identity
  couple: {
    groomFull: '[TBD: Groom Full Name]',          // e.g., "R. Kavin Kumar"
    groomShort: '[TBD: Groom Short Name]',        // e.g., "Kavin Kumar"
    groomInitial: '[TBD]',                        // e.g., "K"
    brideFull: '[TBD: Bride Full Name]',          // e.g., "A. Vinitha"
    brideShort: '[TBD: Bride Short Name]',        // e.g., "Vinitha"
    brideInitial: '[TBD]',                        // e.g., "V"
    monogramText: '[TBD]',                        // e.g., "KV" (used in header badge & floating seal)
    combinedShort: '[TBD: Groom & Bride]',        // e.g., "Kavin & Vinitha"
    tamilGroomName: '[TBD: Groom Tamil Name]',    // Used in Tamil invitation summary
    tamilBrideName: '[TBD: Bride Tamil Name]'     // Used in Tamil invitation summary
  },

  // 2. Event Metadata & Date/Time (Single Source for Hero, Monument Card, Countdown, ICS, Google Cal)
  event: {
    typeLabel: 'Wedding Reception',               // Hero subtitle & metadata
    pageTitle: '[TBD: Couple — Wedding Reception Invitation · DD.MM.YYYY]',
    metaDescription: '[TBD: SEO description]',
    weekdayLabel: '[TBD: DAY OF WEEK]',           // e.g., "SATURDAY"
    dayNumber: '[TBD]',                           // e.g., "14" (Sculptural numeral in Scene 05)
    monthYearLabel: '[TBD: MM · YYYY]',           // e.g., "11 · 2026"
    compactDate: '[TBD: DD.MM.YYYY]',             // e.g., "14.11.2026"
    spacedDate: '[TBD: DD · MM · YYYY]',          // e.g., "14 · 11 · 2026"
    cityShort: '[TBD: City]',                     // e.g., "Karur"
    timeRangeDisplay: '[TBD: H:MM PM – H:MM PM]', // e.g., "6:00 PM – 9:00 PM"
    timeZoneName: 'Asia/Kolkata',
    timeZoneLabel: 'IST',
    timeZoneOffsetLabel: 'UTC+05:30',
    isoStart: '[TBD: YYYY-MM-DDTHH:mm:ss+05:30]', // Countdown & ICS target
    isoEnd: '[TBD: YYYY-MM-DDTHH:mm:ss+05:30]',   // Countdown ongoing window end
    utcStart: '[TBD: YYYYMMDDTHHmmssZ]',          // Google Calendar UTC start
    utcEnd: '[TBD: YYYYMMDDTHHmmssZ]',            // Google Calendar UTC end
    icsUid: '[TBD: unique-slug@domain.wedding]',
    icsFilename: '[TBD: Couple-Wedding-Reception-DD-MM-YYYY.ics]'
  },

  // 3. Invitation Copy & Bilingual Text
  copy: {
    heroEyebrowBannerPrefix: 'Cordially inviting',
    heroDefaultGuest: 'Honoured Guest',
    scene2Eyebrow: 'Wedding Reception Invitation',
    scene2Heading: 'A Celebration of Love',
    scene2LeadQuote: '“Together with our families, we warmly invite you to celebrate the beginning of our beautiful journey together.”',
    scene2BodyQuote: '[TBD: Personalized invitation paragraph mentioning couple names]',
    tamilHeader: 'உ · ஸ்ரீ கணபதி துணை · திருமண வரவேற்பு அழைப்பிதழ்',
    tamilBodyTemplate: '[TBD: Full Tamil invitation message]',
    scene3Eyebrow: 'Portrait of Togetherness',
    scene3StoryEyebrow: '[TBD: DAY EVENING · CITY]',
    scene3StoryQuote: '“Every shared smile and quiet promise has led us to this evening of gratitude, surrounded by the elders, relatives, and friends who shaped our lives.”',
    scene3PhotoNote: '[TBD: Photography attribution / lighting note]',
    scene4DisplayQuote: '“Two Hearts. One Beautiful Beginning.”',
    scene4SubQuote: '“Join us as we celebrate this special chapter in our lives.”',
    scene8Heading: '“Your Presence Is Our Greatest Gift”',
    scene8Line1: '“Your presence and blessings will make our celebration even more special.”',
    scene8Line2: '[TBD: With love and warm regards, <Couple> and our families.]',
    calendarDetailsText: '[TBD: Plain-text description for Google Calendar & .ics]',
    footerLine: '[TBD: Full Couple Names · Wedding Reception · Day, DD.MM.YYYY · Venue, City]'
  },

  // 4. Venue & Google Maps Integration
  venue: {
    name: '[TBD: Venue Hall Name]',               // e.g., "V.K.T. Mahal"
    tamilNameLine: '[TBD: Tamil Venue Name · Town]',
    shortLocation: '[TBD: Area, City, State, Country]',
    fullAddressCopyText: '[TBD: Full postal address for Copy Address button]',
    landmark: '[TBD: Street / Landmark, Area, City – PIN]',
    pinLabel: '[TBD: City · PIN XXXXXX]',
    googleMapsQuery: '[TBD: URL-encoded query]',
    googlePlaceId: '[TBD: Google Place ID or null]',
    googleMapsUrl: '[TBD: https://www.google.com/maps/search/?api=1&query=...]',
    schematicRoute: {
      originLabel: '[TBD: Origin Hub e.g. Bus Stand / Rly Stn]',
      midpointLabel: '[TBD: Key Landmark Road]',
      destinationTitle: '[TBD: Venue Hall Name]',
      destinationSubtitle: '[TBD: Area · City]'
    }
  },

  // 5. Families (Scene 07)
  families: {
    eyebrow: 'With the Love & Blessings of Our Elders',
    heading: 'Our Families',
    groomSide: {
      title: 'Groom’s Family',
      tamilTitle: 'மணமகன் வீட்டார்',
      members: ['[TBD: Groom Father]', '[TBD: Groom Mother]'],
      residence: '[TBD: Groom Family Residence]'
    },
    brideSide: {
      title: 'Bride’s Family',
      tamilTitle: 'மணமகள் வீட்டார்',
      members: ['[TBD: Bride Father]', '[TBD: Bride Mother]'],
      residence: '[TBD: Bride Family Residence]'
    }
  },

  // 6. Media Assets & Portrait Crop Settings
  assets: {
    monogramImage: 'assets/icons/monogram.png',   // 1:1 transparent PNG/SVG used as CSS mask/bg
    introFilm: {
      enabled: true,                              // Toggle off if new couple has no alpha film
      movSrc: 'assets/film/couple-walk-alpha.mov',
      webmSrc: 'assets/film/couple-walk-alpha.webm',
      width: 708,
      height: 825,
      ariaLabel: '[TBD: Animation description]'
    },
    heroPortrait: {
      src: 'assets/images/hero-couple.webp',
      fallbackSrc: 'assets/images/hero-couple.jpg',
      alt: '[TBD: Hero portrait alt text]',
      width: 1080,
      height: 1620,
      objectPosition: 'center 18%'                // Tunable per new photo composition!
    },
    groomPortrait: {
      src: 'assets/images/groom-portrait.webp',
      fallbackSrc: 'assets/images/groom-portrait.jpg',
      alt: '[TBD: Groom portrait alt text]',
      width: 800,
      height: 1200,
      objectPosition: 'center center'
    },
    bridePortrait: {
      src: 'assets/images/bride-portrait.webp',
      fallbackSrc: 'assets/images/bride-portrait.jpg',
      alt: '[TBD: Bride portrait alt text]',
      width: 800,
      height: 1200,
      objectPosition: 'center center'
    },
    couplePrimaryPortrait: {
      src: 'assets/images/couple-primary.webp',
      fallbackSrc: 'assets/images/couple-primary.jpg',
      alt: '[TBD: Seated/primary couple portrait alt text]',
      width: 1080,
      height: 1620,
      objectPosition: 'center 15%',
      lightboxTitle: '[TBD: Groom & Bride — Original Portrait]'
    },
    galleryCrops: {
      hands: {
        tabLabel: 'Hands & Mehendi',
        src: 'assets/images/detail-hands.webp',
        fallbackSrc: 'assets/images/detail-hands.jpg',
        alt: '[TBD: Detail I alt text]',
        caption: 'Detail I · Clasped Hands, Mehendi & Bangles',
        objectPosition: 'center center'
      },
      closeup: {
        tabLabel: 'Together',
        src: 'assets/images/detail-closeup.webp',
        fallbackSrc: 'assets/images/detail-closeup.jpg',
        alt: '[TBD: Detail II alt text]',
        caption: '[TBD: Detail II · Couple — Together]',
        objectPosition: 'center center'
      },
      rings: {
        tabLabel: 'The Rings',
        src: 'assets/images/detail-rings.webp',
        fallbackSrc: 'assets/images/detail-rings.jpg',
        alt: '[TBD: Detail III alt text]',
        caption: 'Detail III · The Rings',
        objectPosition: 'center center'
      }
    }
  }
};
```

---

## 4. Global Experience & Orchestration Architecture

All global components sit outside `<main>` (except `#guest-personal-banner` inside Scene 01) and follow strict **z-index**, **lifecycle**, and **animation ownership** contracts to prevent Lenis vs. ScrollTrigger conflicts.

### Z-Index Layering Stack (Exact Hierarchy)

| Z-Index | Selector | Component | Pointer Events |
| :--- | :--- | :--- | :--- |
| `200` | `#kv-intro.kv-intro-overlay` | Monogram Intro Overlay | `auto` (click advances to film) |
| `199` | `#kv-film.kv-film-overlay` | Walking Film Overlay | `auto` (Skip button) |
| `150` | `#luxury-toast.toast-notification` | Toast Notification Pill | `auto` |
| `120` | `#portrait-lightbox-modal.modal-backdrop` | Full-Screen Portrait Lightbox | `auto` |
| `100` | `.scroll-progress-track` | Top 3px Scroll Progress Track | `none` |
| `90` | `header.site-header` | Floating Nav Pill + Mobile Drawer | `none` on header; `auto` on `.nav-bar-inner` & `.mobile-nav-drawer` |
| `40` | `body::before` | Cotton Paper Fractal Noise Grain | `none` |
| `2` | `.container-editorial`, `.container-reading`, `.hero-layout-grid` | Scene Foreground Content | `auto` |

### Global Component Plans

1. **Pre-Paint Intro Gate (`js/prepaint.js` inline in `<head>` or top of `<body>`):**
   - Runs synchronously **before first paint** so the page never flashes behind the intro overlay:
     ```javascript
     if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && !sessionStorage.getItem('kv_intro_seen')) {
       // Note: reference runs on every load without sessionStorage; preserve exact reference behavior unless specified
       document.documentElement.classList.add('kv-anim', 'kv-intro');
     }
     ```
   - Locks `document.documentElement.style.overflow = 'hidden'` during Stage 1 & 2.

2. **Monogram Intro Overlay (`#kv-intro`) + Walking Film Overlay (`#kv-film`):**
   - **Stage 1 (0ms – 2700ms):** Adds `.is-drawing` to `.kv-intro-overlay .kv-monogram`. CSS `@property --kv-sweep` animates `0deg -> 400deg` in `2s cubic-bezier(0.55, 0.05, 0.25, 1)` simultaneously with `kvRise` (`1.1s`). `.kv-intro-date` fades up at `1.35s` delay. Clicking `#kv-intro` or reaching `2700ms` triggers `startFilm()`.
   - **Stage 2 (Film playback):** `#kv-intro` receives `.is-leaving` (`opacity: 0; visibility: hidden` over `0.8s`). If `WEDDING_EVENT.assets.introFilm.enabled` is true and `#kv-film-video` exists, calls `video.play()`. Ends via `ended` event, `error` event, `#kv-film-skip` click, keyboard (`Escape`/`Enter`/`Space`), or `8000ms` safety timeout.
   - **Stage 3 (Reveal & Cleanup):** `finishAll()` adds `.is-leaving` to `#kv-film` (`translateY(-100%)` over `1.15s cubic-bezier(0.77, 0, 0.18, 1)`), adds `.kv-revealing` to `<html>` (triggering CSS `kvContentRise` on `.site-header` at `0.35s` delay and `.hero-stationery-frame` at `0.2s` delay), restores `overflow: ''`, triggers `.hero-monogram.is-drawing`, sets `window.__kvIntroDone = true`, and calls `openTl.play()`. After `1250ms`, removes `.kv-intro` class and removes `#kv-intro` and `#kv-film` nodes from DOM (`video.pause()` first).

3. **Lenis Smooth Scrolling & GSAP ScrollTrigger Integration (`js/motion.js`):**
   - **Conflict-Free Ownership Rules:**
     - `html { scroll-behavior: auto; }` **must** remain `auto` (never `smooth`) so native CSS smooth scroll does not fight Lenis.
     - Lenis is initialized **only** when `!isTouchMobile && !prefersReducedMotion && window.Lenis`. Mobile touch devices keep native momentum scrolling (`isTouchMobile` checks `(hover: none) and (pointer: coarse)`).
     - **Single Ticker Synchronization:**
       ```javascript
       lenisInstance = new window.Lenis({
         lerp: 0.18,
         wheelMultiplier: 1.35,
         touchMultiplier: 1.2,
         smoothWheel: true,
         syncTouch: false
       });
       lenisInstance.on('scroll', window.ScrollTrigger.update);
       window.gsap.ticker.add((time) => lenisInstance.raf(time * 1000));
       window.gsap.ticker.lagSmoothing(0);
       ```
     - **Anchor Navigation Routing:** All internal `#scene-*` links and buttons route through `scrollToSection(sectionId)` using `lenisInstance.scrollTo(target, { offset: -64, duration: 0.65 })` on desktop (or `window.scrollTo({ top: y - 64, behavior: 'smooth' })` fallback) so fixed header (`~56-64px`) never covers section tops.
     - **Cleanup on Resize / Orientation:** Call `ScrollTrigger.refresh()` after dynamic DOM toggles (e.g., Tamil accordion expansion in Scene 02 or Countdown banner toggle in Scene 05) so downstream ScrollTrigger start/end offsets stay accurate! *(Improvement over reference where `toggleScene2Tamil()` shifted page height without refreshing ScrollTrigger.)*

4. **Sticky Glassmorphic Header & Scroll Spy (`js/navigation.js`):**
   - `window.addEventListener('scroll', ..., { passive: true })` throttled via `requestAnimationFrame` (`scrollTicking` flag).
   - Computes percentage `pct = (scrollTop / (scrollHeight - innerHeight)) * 100` and updates `#scroll-progress-bar.style.width`.
   - Checks each of the 7 nav-linked sections (`scene-opening`, `scene-message`, `scene-couple`, `scene-datetime`, `scene-venue`, `scene-family`, `scene-closing`) and marks the last section whose `getBoundingClientRect().top <= window.innerHeight * 0.42` as `.active` on `[data-scene-link]`. (Note: `#scene-announcement` has no desktop nav pill, so `The Couple` remains highlighted through Scene 04, matching `desktop_04_celebration.jpg`.)

5. **Mobile Navigation Drawer (`#mobile-nav-drawer`):**
   - Visible toggle below `900px`. Toggles `.open` class and `aria-expanded`.
   - Clicking any of the 8 numbered links (`01 · Opening` through `08 · Add to Calendar`) closes the drawer (`closeMobileNav()`) and smoothly scrolls with `-64px` offset. Pressing `Escape` closes it.

6. **Personalized Guest Greeting (`#guest-personal-banner`):**
   - Reads `URLSearchParams(window.location.search)` for `?to=` or `?guest=`.
   - Uses `textContent` (never `innerHTML`) to prevent XSS injection when rendering guest names.

7. **Portrait Lightbox (`#portrait-lightbox-modal`):**
   - `role="dialog"`, `aria-modal="true"`. Opens on clicking `Inspect Full Portrait` in Scene 03.
   - Displays full-resolution primary couple portrait (`max-height: 75dvh`). Closes on backdrop click (`evt.target.classList.contains('modal-backdrop')`), Close button, or `Escape` key.

8. **Toast Notification (`#luxury-toast`):**
   - Fixed bottom pill (`max-width: 420px`, charcoal background `#302E2A`, ivory text `#F8F5EE`, gold border).
   - Auto-dismisses after `4200ms` (clears prior timer on rapid clicks). Dismissible immediately via `OK` button.

---

## 5. Missing Inputs, Technical Risks & Mitigation Plan

### Missing Inputs Required Before Phase 3 Content Population
1. New Groom & Bride full names, short names, initials, and Tamil spellings.
2. New Wedding/Reception date, start/end times (IST), and venue hall details (English + Tamil names, street landmark, PIN code, Google Maps Place ID/URL).
3. Groom's parents' names & residence; Bride's parents' names & residence.
4. New couple photographs matching exact aspect ratios (`hero`: 2:3, `groom`: 2:3, `bride`: 2:3, `couplePrimary`: 2:3, `3 detail crops`: 5:4).
5. Custom Couple Monogram PNG/SVG (`1:1`, transparent background, dark charcoal stroke `#302E2A`).
6. Decision on Opening Film: whether a transparent WebM/MOV couple walking animation will be provided, or whether `introFilm.enabled` should be `false` (skipping Stage 2 directly from Monogram Draw to Hero Reveal).
7. Custom route schematic landmarks (if venue is outside Karur / Thanthonimalai).

### Technical Risks & Mitigations

| Risk | Severity | Impact | Mitigation Strategy |
| :--- | :--- | :--- | :--- |
| **CSS `@property --kv-sweep` browser support** | Low | Older browsers (< Chrome 85, < Safari 15.4) skip conic sweep interpolation | `kvRise` (`opacity` + `scale`) still animates; `@supports` or progressive fallback ensures monogram becomes visible (`opacity: 1`). |
| **Transparent Video Alpha Codec Compatibility** | Medium | Safari requires HEVC (`hvc1` in `.mov`), Chrome/Firefox require VP9 alpha (`.webm`). Wrong encoding renders black box | Maintain dual `<source>` order (`.mov` first for Safari, `.webm` second), test in Safari + Chrome, and support `introFilm.enabled: false` clean bypass. |
| **ScrollTrigger Offset Drift after Accordion Toggle** | Medium | Expanding `#scene2-tamil-panel` adds ~160px height, shifting Scene 03–08 triggers | Call `window.ScrollTrigger?.refresh()` after `toggleScene2Tamil()` and after countdown banner state switches. |
| **Photography Face Cropping on Different Couple Photos** | High | Fixed `object-position: center 18%` could cut off heads if new portraits have tighter headroom | Parameterize `objectPosition` per image inside `WEDDING_EVENT.assets` and verify visually at 1280px and 390px. |
| **Countdown Clock Edge Cases Across Timezones** | Medium | Visitors outside India (`UTC+05:30`) might miscalculate if local naive Date parsing is used | Always use explicit ISO 8601 offset (`+05:30`) in `WEDDING_EVENT.event.isoStart` / `isoEnd` and UTC strings (`Z`) for Google Calendar URL. |
| **Tamil Font Rendering Fallback** | Low | Slow networks show system fallback before `Noto Serif Tamil` loads | Include `preconnect` to `fonts.gstatic.com`, `display=swap`, and verify Tamil glyphs (`உ · ஸ்ரீ`, `மணமகன் வீட்டார்`) on Windows, macOS, Android, iOS. |
| **SVG Console Error (`height="auto"`)** | Low | Chromium logs `<svg> attribute height: Expected length, "auto"` | Remove `height="auto"` HTML attribute on the schematic `<svg>` and apply `width: 100%; height: auto;` via CSS. |
