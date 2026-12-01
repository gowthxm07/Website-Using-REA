# Scene Implementation Plan (Scenes 01–08)
## Close Visual Reconstruction — Wedding Reception Invitation

**Reference Sources:** `extracted/sections/01_scene-opening.html` through `08_scene-closing.html`, `extracted/style_0.css`, `extracted/script_4_clean.js`, and `screenshots/desktop_01..08` + `screenshots/mobile_01..08`.

---

## Scene 01: Opening Invitation Hero (`#scene-opening`)

### 1. HTML Structure
- Root: `<section id="scene-opening" class="scene-opening" aria-label="Opening Wedding Reception Invitation">`
- Outer stationery frame: `<div class="hero-stationery-frame">`
- Grid wrapper: `<div class="hero-layout-grid">`
  - **Left Column (`.hero-typography-col`):**
    - `.kv-monogram.hero-monogram` (`role="img"`, dynamic `aria-label`)
    - `#guest-personal-banner.guest-personal-banner` (`aria-live="polite"`) with `<span>Cordially inviting</span>` and `<strong id="guest-banner-name">Honoured Guest</strong>`
    - `<h1 class="hero-names-lockup reveal-item">` containing `<span class="hero-name-primary">` (Groom), `<span class="hero-name-amp" aria-label="and">&amp;</span>`, `<span class="hero-name-primary">` (Bride)
    - `.hero-reception-meta.reveal-item` with `p.hero-reception-title` and `p.hero-reception-date-loc`
    - Action button group (`display: flex; flex-wrap: wrap; gap: 0.65rem; justify-content: center;`) containing `.btn-primary-botanical` (`#scene-datetime`) and `.btn-secondary-gold` (`#scene-venue`)
    - `.scroll-explore-wrap.reveal-item` with `<button type="button" class="scroll-explore-btn">` -> `"Scroll to explore"` + `.scroll-line-track` > `.scroll-line-pulse`
  - **Right Column (`.hero-portrait-col.reveal-item`):**
    - `.hero-arch-wrapper` > `<figure class="hero-arch-mask" id="hero-photo-mask">` > `<img>` (`fetchpriority="high"`, `decoding="async"`, `width="1080"`, `height="1620"`)
    - `.hero-kv-floating-seal` (`aria-hidden="true"`) containing `<span>` initials (e.g., `KV` or new couple monogram)

### 2. CSS Requirements
- `.scene-opening`: `min-height: 100dvh; padding: 5.75rem var(--space-container-x) 3rem; display: flex; flex-direction: column; justify-content: center;` with dual radial gradients (gold top-center 13%, rose bottom-right 16%) over `--color-ivory`.
- `.hero-stationery-frame`: `max-width: 1120px; border: 1px solid rgba(197, 164, 109, 0.42); border-radius: 26px; padding: clamp(1.5rem, 1rem + 2.5vw, 3.25rem); background: rgba(248, 245, 238, 0.72); box-shadow: var(--shadow-editorial);` with `::after` hairline inset `8px` (`border-radius: 20px`).
- `.hero-arch-wrapper`: `max-width: 410px; padding: 10px; border: 1px solid var(--color-gold); border-radius: 999px 999px 20px 20px; background: var(--color-cream);`.
- `.hero-arch-mask`: `aspect-ratio: 2 / 3; border-radius: var(--radius-arch); overflow: hidden; background: #E7DFCE;` and `img` uses `object-fit: cover; object-position: center 18%;` (configurable via `WEDDING_EVENT`).
- `.hero-kv-floating-seal`: `58px × 58px` circle positioned `bottom: -16px; right: 18px; border: 1.5px solid var(--color-gold);`.

### 3. Desktop Layout (`>= 860px`, ref `1280px`)
- `.hero-layout-grid` uses `grid-template-columns: 1.08fr 0.92fr; gap: clamp(1.85rem, 1.2rem + 2.5vw, 3.5rem); align-items: center;`.
- Typography column sits left; Arch portrait sits right; both buttons sit side-by-side horizontally.

### 4. Mobile Layout (`< 860px`, ref `390px`)
- Single-column vertical stack: Typography column first, Arch portrait below (`mobile_01_opening.jpg`).
- Top padding (`5.75rem` = `92px`) ensures `.site-header` does not overlap `.hero-stationery-frame` at `scrollY = 0`.

### 5. Animation Sequence
1. **CSS Content Rise (on Stage 3 reveal):** `html.kv-revealing .hero-stationery-frame` runs `kvContentRise` (`1.25s`, delay `0.2s`, `translateY(90px -> 0)`).
2. **Monogram Draw:** `.hero-monogram` receives `.is-drawing` (`kvDraw` 2s + `kvRise` 1.1s).
3. **GSAP `openTl` (plays when intro completes):**
   - Names stagger: `.hero-names-lockup .hero-name-primary, .hero-names-lockup .hero-name-amp` (`y: 22 -> 0, opacity: 0 -> 1, duration: 0.65, stagger: 0.09, ease: power3.out`, offset `0.1`).
   - Portrait zoom-out: `#hero-photo-mask img` (`scale: 1.12 -> 1.0, duration: 1.05, ease: power2.out`, offset `0.08`).
4. **Idle Pulse:** `.scroll-line-pulse` loops `scrollPulseLoop` (`2.2s infinite ease-in-out`).
5. **Scroll Scrub (`#scene-opening` top -> bottom):** `#hero-photo-mask img` (`scale: 1.08, yPercent: 5, scrub: 0.35`); `.hero-kv-floating-seal` (`rotation: 18, y: -18, scrub: 0.35`).
6. **Desktop Hover:** 3D tilt on `.hero-arch-wrapper` (`±2.75deg`), image subtle `scale(1.03)`.

### 6. User Interactions
- Click `Reception Details` -> smooth scroll to `#scene-datetime` (offset `-64px`).
- Click `Venue` button -> smooth scroll to `#scene-venue` (offset `-64px`).
- Click `Scroll to explore` -> calls `scrollToSection('scene-message')`.
- URL `?to=Name` or `?guest=Name` -> reveals `#guest-personal-banner` with sanitized `textContent`.

### 7. Dependencies
- `WEDDING_EVENT.couple`, `WEDDING_EVENT.event`, `WEDDING_EVENT.assets.heroPortrait`, `monogram.png`, GSAP 3.12.5 + ScrollTrigger, Lenis (desktop).

### 8. Acceptance Criteria
- Above-the-fold framing matches `desktop_00_viewport.jpg` at `1280x900` and `mobile_01_opening.jpg` at `390x844`.
- Arch portrait has `2:3` aspect ratio with faces unobstructed by header or floating seal.
- Intro overlay cleanly removes itself without locking `html` scroll overflow.

---

## Scene 02: Invitation Message (`#scene-message`)

### 1. HTML Structure
- `<section id="scene-message" class="section-shell bg-cream" aria-labelledby="heading-celebration-of-love">`
- `.container-reading` (`max-width: 760px`) > `.message-card-surface.reveal-item`
  - `<span class="eyebrow-tag">`
  - `<h2 id="heading-celebration-of-love" class="editorial-heading">`
  - `.ornamental-rule` (two `.ornamental-rule-line` flanking a 4-point star `22x22` SVG)
  - `<p class="invitation-lead-quote">` & `<p class="invitation-body-serif">`
  - `<div id="scene2-tamil-panel" class="tamil-invitation-panel" lang="ta">` (2 `<p>` tags: invocation header + invitation message with `<strong>` couple names)
  - `<button type="button" id="btn-scene2-tamil" class="crop-tab-btn" aria-expanded="false" aria-controls="scene2-tamil-panel">`
  - `.credentials-pair-grid`:
    - Groom `.person-plaque`: `img.person-portrait` (`800x1200`, `loading="lazy"`), `span.person-role-label` ("The Groom"), `h3.person-full-name`
    - Center ampersand `div` (`font-family: var(--font-display); font-style: italic; font-size: 1.85rem; color: var(--color-gold-dark);`)
    - Bride `.person-plaque`: `img.person-portrait` (`800x1200`, `loading="lazy"`), `span.person-role-label` ("The Bride"), `h3.person-full-name`

### 2. CSS Requirements
- Section background: `--color-cream` (`#F1EBDD`).
- `.message-card-surface`: `--color-ivory` surface, `border-radius: 24px`, gold hairline border, `padding: clamp(2rem, 1.4rem + 3vw, 4.25rem)`, `--shadow-editorial`.
- `.tamil-invitation-panel`: hidden by default (`display: none`), `.active` sets `display: block`; background `rgba(241, 235, 221, 0.65)`, `--font-tamil`, `line-height: 1.85`.
- `.person-portrait`: `width: min(100%, 260px); aspect-ratio: 2 / 3; object-fit: cover; border-radius: 14px; border: 1px solid var(--color-gold-line); box-shadow: var(--shadow-float);`.

### 3. Desktop Layout (`>= 640px`, ref `1280px`)
- Card centered inside `760px` container.
- `.credentials-pair-grid` uses `grid-template-columns: 1fr auto 1fr; gap: 1rem;` placing Groom plaque, `&`, and Bride plaque side-by-side (`desktop_02_invitation.jpg`).

### 4. Mobile Layout (`< 640px`, ref `390px`)
- `.credentials-pair-grid` stacks vertically (`grid-template-columns: 1fr`) with `&` centered between plaques (`mobile_02_invitation.jpg`).

### 5. Animation Sequence
- `.message-card-surface.reveal-item` fades up via IntersectionObserver (`0.46s`).
- `#heading-celebration-of-love` split-word reveal (`top 88%`, `yPercent: 105 -> 0, stagger: 0.035`).
- `.ornamental-rule-line` expands `scaleX: 0.15 -> 1` (`top 90%`, `duration: 0.65`).

### 6. User Interactions
- Clicking `#btn-scene2-tamil` toggles `.active` on `#scene2-tamil-panel` and `#btn-scene2-tamil`, updates button text between *"Show Original Tamil Script Summary (தமிழ்)"* and *"Hide Original Tamil Script Summary (தமிழ்)"*, updates `aria-expanded`, and calls `ScrollTrigger.refresh()` so downstream scene triggers recalculate accurately.

### 7. Dependencies
- `Noto Serif Tamil` font, `WEDDING_EVENT.copy` & `assets.groomPortrait` / `bridePortrait`.

### 8. Acceptance Criteria
- Expanding Tamil panel shifts layout smoothly without clipping or overflowing `390px` width.
- Both `2:3` individual plaques match `desktop_02_invitation.jpg` proportions.

---

## Scene 03: The Couple — Editorial Gallery (`#scene-couple`)

### 1. HTML Structure
- `<section id="scene-couple" class="section-shell bg-ivory" aria-labelledby="heading-the-couple">`
- `.container-editorial` (`max-width: 1120px`):
  - Centered header `.reveal-item` (`margin-bottom: 2.5rem`): `.eyebrow-tag`, `<h2 id="heading-the-couple" class="editorial-heading">`
  - `.couple-editorial-spread`:
    - **Left Primary Figure (`figure.couple-main-portrait-card.reveal-item`):**
      - `.couple-clip-frame` > `<img id="couple-primary-img" width="1080" height="1620" loading="lazy">`
      - `figcaption.couple-caption-bar`: `span.couple-caption-title` + `<button type="button" class="crop-tab-btn">` ("Inspect Full Portrait")
    - **Right Secondary Column (`.couple-secondary-col`):**
      - `#parallax-detail-card.detail-layer-card.reveal-item`:
        - `.detail-crop-viewport` > `<img id="secondary-crop-img" width="1000" height="800" loading="lazy">`
        - `.crop-switcher-group`: `<span id="secondary-crop-caption">` + 3 `.crop-tab-btn` tabs (`Hands & Mehendi`, `Together`, `The Rings`)
      - `.editorial-story-note.reveal-item`: 3 paragraphs (eyebrow `SATURDAY EVENING · CITY`, display serif quote, subtle photo credit)

### 2. CSS Requirements
- Section background: `--color-ivory`.
- `.couple-main-portrait-card`: `--color-cream` padding frame (`border-radius: 24px`), `.couple-clip-frame` `aspect-ratio: 2 / 3; border-radius: 16px;`.
- `.detail-layer-card`: `--color-cream` surface (`border-radius: 20px`), `.detail-crop-viewport` `aspect-ratio: 10 / 8;` (`5:4`), `border-radius: 12px`.
- `.crop-tab-btn.active`: `--color-botanical` fill, `--color-ivory` text.

### 3. Desktop Layout (`>= 860px`, ref `1280px`)
- `.couple-editorial-spread` uses `grid-template-columns: 1.12fr 0.88fr; gap: clamp(1.75rem, 1.2rem + 2.5vw, 3.25rem); align-items: center;`.
- Primary card sits left; secondary column (`#parallax-detail-card` + `.editorial-story-note`) sits right (`desktop_03_couple.jpg`).

### 4. Mobile Layout (`< 860px`, ref `390px`)
- Single column stack: Primary portrait card -> Detail switcher card -> Story note (`mobile_03_couple.jpg`). No parallax `y` offset applied (`matchMedia('(min-width: 860px)')`).

### 5. Animation Sequence
- `#couple-primary-img` scrub zoom: `scale: 1.1 -> 1.0` (`start: 'top 85%'`, `end: 'center center'`, `scrub: 0.35`).
- Desktop parallax (`>= 860px`): `.couple-main-portrait-card` (`y: 20 -> -20`) and `#parallax-detail-card` (`y: 38 -> -34`) across `top bottom` -> `bottom top` (`scrub: 0.35`).
- 3D hover tilt enabled on both cards on non-touch desktops.

### 6. User Interactions
- **3-Tab Crop Switcher (`switchEditorialCrop`):** Updates `#secondary-crop-img` (`src`, `alt`, `objectPosition`), updates `#secondary-crop-caption`, and moves `.active` tab state.
- **Lightbox Trigger (`openLightboxModal`):** Opens `#portrait-lightbox-modal` displaying the full couple portrait (`max-height: 75dvh`); closes via `Close ✕`, backdrop click, or `Escape`.

### 7. Dependencies
- `WEDDING_EVENT.assets.couplePrimaryPortrait`, `WEDDING_EVENT.assets.galleryCrops`, GSAP `matchMedia`.

### 8. Acceptance Criteria
- Switching all 3 tabs swaps image and caption immediately without layout shift (`aspect-ratio: 10 / 8` preserved).
- Lightbox opens centered over darkened blurred backdrop (`desktop_lightbox_modal.jpg`) and closes cleanly with `Escape`.

---

## Scene 04: Celebration Announcement Interlude (`#scene-announcement`)

### 1. HTML Structure
- `<section id="scene-announcement" class="section-shell bg-transition-ivory-cream" aria-labelledby="heading-two-hearts">`
- `.container-reading` > `.announcement-showcase.reveal-item`:
  - Top `.ornamental-rule`: lines flanking italic date `14 · 11 · 2026`
  - `<h2 id="heading-two-hearts" class="announcement-display-quote">`
  - `<p class="announcement-sub-quote">`
  - Bottom `.ornamental-rule`: lines flanking intersecting wedding rings SVG (`20x20`, two `<circle cx="9/15" cy="12" r="5"/>`)

### 2. CSS Requirements
- Background: `linear-gradient(180deg, var(--color-ivory) 0%, var(--color-cream) 100%)`.
- `.announcement-showcase`: `text-align: center; padding: clamp(2rem, 1.5rem + 3vw, 4rem) 1rem;`.
- `.announcement-display-quote`: `font-family: var(--font-display); font-size: clamp(2.1rem, 1.6rem + 2.8vw, 3.9rem); font-weight: 500; line-height: 1.12;`.

### 3. Desktop & 4. Mobile Layout
- Centered editorial showcase at both `1280px` (`desktop_04_celebration.jpg`) and `390px` (`mobile_04_celebration.jpg`). Quote wraps gracefully across 2–3 lines on mobile.

### 5. Animation Sequence
- Both `.ornamental-rule` dividers animate `scaleX: 0.15 -> 1`.
- `#heading-two-hearts` runs split-word masked reveal (`word-mask-inner`).

### 6. User Interactions
- Purely narrative breather/transition section (accessible from mobile drawer `04 · Celebration`).

### 7. Dependencies
- GSAP ScrollTrigger heading splitter & rule animations.

### 8. Acceptance Criteria
- Smooth visual gradient transition from Scene 03 (`#F8F5EE`) toward Scene 05, centered proportions matching `desktop_04_celebration.jpg`.

---

## Scene 05: Date and Time + Live IST Countdown (`#scene-datetime`)

### 1. HTML Structure
- `<section id="scene-datetime" class="section-shell bg-ivory" aria-labelledby="heading-reception-schedule">`
- `.container-reading` > `.date-monument-card.reveal-item`:
  - `.eyebrow-tag` ("Mark Your Calendar") & `<h2 id="heading-reception-schedule" class="sr-only">Reception Date and Time</h2>`
  - Date monument stack: `span.date-weekday-label`, `span.date-sculptural-14`, `span.date-month-year-label`, `.date-time-pill` (clock `16x16` SVG + time range)
  - `#countdown-grid-container.countdown-boxes-grid` (`role="timer"`, `aria-live="polite"`): 4 `.countdown-unit-card` items (`#cd-days`, `#cd-hours`, `#cd-minutes`, `#cd-seconds`)
  - `#countdown-lifecycle-banner.countdown-state-banner` (`role="status"`, `aria-live="polite"`)
  - `p.tz-caption`: `Synchronized to India Standard Time (<code>Asia/Kolkata</code> · UTC+05:30)...`
  - Timer verification toolbar: `TIMER MODE:` + 3 `.crop-tab-btn` buttons (`#btn-timer-live`, `#btn-timer-ongoing`, `#btn-timer-completed`)

### 2. CSS Requirements
- `.date-monument-card`: `--color-cream` background, `border-radius: 26px`, gold border, `--shadow-editorial`.
- `.date-sculptural-14`: `font-size: var(--text-date-giant); line-height: 0.92; letter-spacing: -0.03em;`.
- `.countdown-digit`: `font-variant-numeric: tabular-nums;` (prevents horizontal digit jitter every second).
- `.countdown-state-banner.active`: `display: block; border: 1.5px solid var(--color-botanical); color: var(--color-botanical); background: var(--color-ivory);`.

### 3. Desktop Layout (`>= 540px`, ref `1280px`)
- `.countdown-boxes-grid` displays 4 equal columns (`repeat(4, minmax(0, 1fr))`, `max-width: 640px`).
- Timer preview buttons sit in one horizontal row.

### 4. Mobile Layout (`< 540px`, ref `390px`)
- `.countdown-boxes-grid` collapses cleanly to 2x2 (`repeat(2, minmax(0, 1fr))`).
- Timer preview buttons wrap cleanly (`flex-wrap: wrap`, verified in `mobile_05_datetime.jpg`).

### 5. Animation Sequence
- `.date-sculptural-14` scrubs `scale: 0.86 -> 1, opacity: 0.2 -> 1` (`start: 'top 82%', end: 'center 52%', scrub: 0.35`).
- `.countdown-unit-card` staggers entrance `y: 20 -> 0, opacity: 0 -> 1, stagger: 0.06` (`start: 'top 88%'`).

### 6. User Interactions
- 1-second `setInterval` updates `Days / Hours / Minutes / Seconds` in `Asia/Kolkata` (`isoStart` / `isoEnd`).
- Clicking `Live IST Clock`, `Preview “Event Ongoing”`, or `Preview “Completed”` switches `timerPreviewMode` and updates DOM immediately.

### 7. Dependencies
- `WEDDING_EVENT.event` (`isoStart`, `isoEnd`, `weekdayLabel`, `dayNumber`, `monthYearLabel`, `timeRangeDisplay`).

### 8. Acceptance Criteria
- All 3 states (`upcoming`, `ongoing`, `completed`) render accurately regardless of user's browser timezone.
- Zero layout shift on tick updates (`tabular-nums`).

---

## Scene 06: Venue & Verified Google Maps Directions (`#scene-venue`)

### 1. HTML Structure
- `<section id="scene-venue" class="section-shell bg-cream" aria-labelledby="heading-celebrate-with-us">`
- `.container-editorial`:
  - Centered header `.reveal-item`: `.eyebrow-tag` + `<h2 id="heading-celebrate-with-us" class="editorial-heading">`
  - `.venue-editorial-grid`:
    - **Left Card (`.venue-info-card.reveal-item`):**
      - `.tamil-blessing-pill` (`lang="ta"`)
      - `h3.venue-title-serif`, `p.venue-location-line`
      - `ul.venue-meta-list`: 3 `.venue-meta-item` rows (`Date:`, `Reception:`, `Landmark:`)
      - `.venue-action-row`: `<a id="link-google-maps-directions" class="btn-primary-botanical" target="_blank" rel="noopener noreferrer">` ("Get Directions") + `<button id="btn-copy-venue" class="btn-secondary-gold">` ("Copy Address")
    - **Right Card (`.venue-schematic-card.reveal-item`):**
      - Header row (`LOCATION & APPROACH SCHEMATIC` + PIN label)
      - `.schematic-map-canvas` (`role="img"`, dynamic `aria-label`): inline `<svg viewBox="0 0 420 220" width="100%" fill="none">` *(NO `height="auto"` attribute!)* with grid lines, rose road `<path stroke="#D9B5A8">`, dashed botanical overlay `<path stroke="#465747" stroke-dasharray="5 5">`, origin circle, landmark circle, and destination callout box.
      - Footer row: `"Opens directly in Google Maps app on iOS & Android"` + `<a target="_blank" rel="noopener noreferrer">Launch Navigation →</a>`

### 2. CSS Requirements
- Section background: `--color-cream`.
- `.venue-info-card`, `.venue-schematic-card`: `--color-ivory` surface, `border-radius: 24px`, `display: flex; flex-direction: column; justify-content: space-between;`.
- `.schematic-map-canvas svg`: `width: 100%; height: auto; display: block;` via CSS (prevents SVG console error).

### 3. Desktop Layout (`>= 860px`, ref `1280px`)
- `.venue-editorial-grid` uses `grid-template-columns: 1.05fr 0.95fr; gap: 1.75rem; align-items: stretch;` (`desktop_06_venue.jpg`). Both cards stretch to equal height.

### 4. Mobile Layout (`< 860px`, ref `390px`)
- Vertical stack: Info card first, Route Schematic card second (`mobile_06_venue.jpg`).

### 5. Animation Sequence
- GSAP finds `.schematic-map-canvas path[stroke="#D9B5A8"]`, sets `strokeDasharray` / `strokeDashoffset` to `getTotalLength()`, and animates `strokeDashoffset -> 0` scrubbed between `top 80%` and `center 55%`.
- 3D hover tilt enabled on both `.venue-info-card` and `.venue-schematic-card` on desktop.

### 6. User Interactions
- `Get Directions` & `Launch Navigation →`: Opens verified Google Maps search/Place ID URL in new tab (`noopener noreferrer`).
- `Copy Address`: Copies `WEDDING_EVENT.venue.fullAddressCopyText` using `navigator.clipboard.writeText` (with `textarea` fallback) and fires `#luxury-toast`.

### 7. Dependencies
- `WEDDING_EVENT.venue`, `copyTextToClipboard()`, `showToast()`.

### 8. Acceptance Criteria
- Zero SVG console errors on load.
- Route schematic labels & Google Maps URLs update dynamically for the new venue.

---

## Scene 07: Families (`#scene-family`)

### 1. HTML Structure
- `<section id="scene-family" class="section-shell bg-ivory" aria-labelledby="heading-family-blessings">`
- `.container-editorial`:
  - Centered header `.reveal-item`: `.eyebrow-tag` + `<h2 id="heading-family-blessings" class="editorial-heading">`
  - `.family-cards-grid`:
    - `article.family-pillar-card.reveal-item` (`aria-label="Groom's Family"`): `h3.family-side-title`, `span.family-side-tamil` (`lang="ta"`), `ul.family-members-list` (`li.family-member-name`), `.family-residence-box`
    - `article.family-pillar-card.reveal-item` (`aria-label="Bride's Family"`): identical structure for bride's family

### 2. CSS Requirements
- `.family-pillar-card`: `--color-cream` surface, `border-radius: 22px`, gold border, `padding: clamp(1.6rem, 1.2rem + 2vw, 2.5rem)`, `text-align: center`, `--shadow-float`.
- `.family-residence-box`: `--color-ivory` pill with gold hairline border.

### 3. Desktop Layout (`>= 720px`, ref `1280px`)
- `.family-cards-grid`: `grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1.5rem;` (`desktop_07_families.jpg`).

### 4. Mobile Layout (`< 720px`, ref `390px`)
- Single column stack (`mobile_07_families.jpg`).

### 5. Animation Sequence
- `.family-pillar-card` staggers `y: 24 -> 0, opacity: 0 -> 1, duration: 0.55, stagger: 0.1` (`start: 'top 82%'`).
- 3D hover tilt enabled on desktop.

### 6. User Interactions
- Static editorial display with tactile 3D tilt hover on desktop.

### 7. Dependencies
- `WEDDING_EVENT.families`.

### 8. Acceptance Criteria
- Equal visual balance across both family cards; Tamil subtitles render crisply in `Noto Serif Tamil`.

---

## Scene 08: Closing & Add to Calendar (`#scene-closing`)

### 1. HTML Structure
- `<section id="scene-closing" class="section-shell bg-ivory" style="border-top: 1px solid var(--color-gold-line);" aria-labelledby="heading-closing-gift">`
- `.container-reading` (`text-align: center`):
  - `.reveal-item`:
    - `.kv-monogram.closing-monogram` (`role="img"`, dynamic `aria-label`)
    - `<h2 id="heading-closing-gift" class="editorial-heading">`
    - `<p class="invitation-body-serif">` & italic botanical valediction paragraph
    - Couple & Date signature lockup
    - `.closing-actions-stack` (`role="group"`):
      - `<button type="button" id="btn-download-ics" class="btn-primary-botanical">` (calendar `17x17` SVG + `"Add to Calendar (.ics)"`)
      - `<a id="link-google-calendar" class="btn-secondary-gold" target="_blank" rel="noopener noreferrer">` (`"Open in Google Calendar"`)
  - `<footer>` (`margin-top: 3.5rem; padding-top: 1.5rem; border-top: 1px solid var(--color-gold-line); font-size: var(--text-xs); color: var(--color-charcoal-subtle);`)

### 2. CSS Requirements
- Top border divider: `1px solid var(--color-gold-line)`.
- `.closing-monogram`: `width: clamp(120px, 16vw, 168px); margin: 0 auto 1.5rem;`.
- `.closing-actions-stack`: `display: flex; flex-wrap: wrap; justify-content: center; gap: 0.85rem; margin: 2rem 0;`.

### 3. Desktop & 4. Mobile Layout
- Centered single reading column (`max-width: 760px`). Buttons sit side-by-side on desktop (`desktop_08_calendar.jpg`) and wrap cleanly on narrow mobile viewports (`mobile_08_calendar.jpg`).

### 5. Animation Sequence
- `IntersectionObserver` (`threshold: 0.5`) adds `.is-drawing` to `.closing-monogram` (`kvDraw` 2s + `kvRise` 1.1s). *(Note: Fix reference bug by either wiring `.closing-monogram` cleanly or keeping conic sweep without the orphaned `.closing-monogram-crest` selector.)*

### 6. User Interactions
- `Add to Calendar (.ics)`: Invokes `downloadReceptionIcs()`, generating a standards-compliant `text/calendar` `.ics` file with `\r\n` line endings and `Asia/Kolkata` VTIMEZONE, triggering browser download + toast confirmation.
- `Open in Google Calendar`: Opens pre-filled Google Calendar event template in new tab.

### 7. Dependencies
- `WEDDING_EVENT.event`, `WEDDING_EVENT.venue`, `WEDDING_EVENT.copy`, `downloadReceptionIcs()`, `buildGoogleCalendarUrl()`.

### 8. Acceptance Criteria
- Downloaded `.ics` imports cleanly into Apple Calendar, Google Calendar, and Outlook at the exact IST time.
- Closing monogram completes its sweep cleanly when scrolled into view (no stuck half-drawn state).
