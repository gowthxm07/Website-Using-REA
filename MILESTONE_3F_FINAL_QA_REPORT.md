# Milestone 3F — Final Quality Assurance & Deployment Readiness Report

**Project:** `D:\Marriage` — Praveen Sengodan & Swathi Nachimuthu Wedding Invitation  
**Web Root:** `D:\Marriage\site`  
**Previous Baseline Commit:** `3b61b841a425d1875b7bf3a251c32a3a848d9b15`  
**Deployment Status:** Ready for static Vercel deployment (`site/` root) — **Held pending manual approval** (no production deployment performed).

---

## 1. Temple Google Maps Link Integration (`PASS`)

- **Configuration Single Source of Truth ([config.js](file:///d:/Marriage/site/js/config.js#L54-L56)):** Added `event.googleMapsUrl: 'https://maps.app.goo.gl/krfHSuRDP8G7ahuP9'` alongside `venueName: 'Malaiyur Sri Kalyana Kanakagiri Velayutha Swamy Temple'` and `venueAddress: null`.
- **DOM Binding ([index.html](file:///d:/Marriage/site/index.html#L528-L546), [hydrate.js](file:///d:/Marriage/site/js/hydrate.js#L291-L310)):** `#link-ceremony-maps` binds via `data-bind-href="event.googleMapsUrl"` (`href="#scene-venue"` in unhydrated HTML, no duplicated hardcoded temple URL across source files). On load, `hydrateEventContent()` unhides `#ceremony-map-action-row` and `#link-ceremony-maps`, removes `aria-disabled`, and sets `href="https://maps.app.goo.gl/krfHSuRDP8G7ahuP9"` with `target="_blank" rel="noopener noreferrer"`.
- **Spacing Refinement ([scenes.css](file:///d:/Marriage/site/css/scenes.css#L817-L824)):** Added `.venue-ceremony-block .venue-action-row { margin-top: 0.65rem; }` for balanced clearance beneath the ceremony schedule line.
- **Verification:** Confirmed distinct links in live DOM (`Get Temple Directions` -> `https://maps.app.goo.gl/krfHSuRDP8G7ahuP9`, `Get Reception Directions` / `Launch Reception Navigation →` -> `https://maps.app.goo.gl/sPB45TzQ62jxrsXCA`), zero confusion between destinations, and no fabricated temple coordinates or address.

---

## 2. Full Eight-Scene QA Results

| Scene | Scope Checked | Result | Observed Evidence |
| :--- | :--- | :--- | :--- |
| **Opening + Header (`#kv-intro`, `header`)** | PS monogram conic sweep, direct reveal, nav links, favicon | **PASS** | `#kv-intro` renders `.kv-monogram.is-drawing` -> fades out cleanly (`__kvIntroDone: true`, removed from DOM), `videoCount: 0`, `audioCount: 0`, `ps-logo.png` favicon & nav crest loaded. |
| **Scene 01 (`#scene-opening`)** | Couple lockup, `12.03.2027 · FRIDAY`, CTAs, blank hero arch, corner seal | **PASS** | Clean layout on desktop & mobile; `heroPortrait` empty architectural frame preserved; `ps-logo.png` seal rendered cleanly. |
| **Scene 02 (`#scene-message`)** | Invitation copy, groom/bride plaques, Tamil panel suppression | **PASS** | `#scene2-tamil-panel` omitted (`englishOnly: true`); copy highlights Ceremony at temple & Reception at Nalam Mahal; groom/bride portrait slots remain intentionally empty. |
| **Scene 03 (`#scene-couple`)** | Primary portrait frame, 3-tab gallery switcher (`Moment I/II/III`), lightbox guard | **PASS** | Tabs toggle `.active` & update caption (`Gallery I/II/III`); `couple-primary-img` click does not open empty modal (`lightboxOpenedOnEmpty: false`); `#btn-inspect-portrait` hidden (`display: "none"`). |
| **Scene 04 (`#scene-announcement`)** | Interlude heading, sub-quote, rings divider | **PASS** | Static typography, ornamental rules, and background transition verified with zero layout/console issues. |
| **Scene 05 (`#scene-datetime`)** | Sculptural `12 · 03 · 2027`, Ceremony & Reception cards, IST countdown & mode switcher | **PASS** | Separate Ceremony (`Malaiyur Sri Kalyana Kanakagiri Velayutha Swamy Temple`) and Reception (`Nalam Mahal`) cards; live/ongoing/completed states verified (`#countdown-grid-container` & `#countdown-lifecycle-banner`). |
| **Scene 06 (`#scene-venue`)** | Independent Ceremony & Reception venue cards, map links, Copy Address, schematic SVG | **PASS** | Both `Get Temple Directions` (`245×54` desktop / `228×51` mobile) and `Get Reception Directions` (`275×54` desktop / `255×51` mobile) visible and correctly labelled; schematic titled `RECEPTION VENUE ROUTE · ILLUSTRATIVE SCHEMATIC` with explicit disclaimer; zero `<svg>` errors. |
| **Scene 07 (`#scene-family`)** | Parents of Groom & Bride (`Sengodan P`, `Vasanthi S`; `Nachimuthu P`, `Sumathi N`) | **PASS** | Verified exact names in live DOM; residence boxes kept hidden. |
| **Scene 08 (`#scene-closing`)** | Closing message, monogram, `.ics` button, dual Google Calendar links, footer | **PASS** | Closing `ps-logo.png` monogram, clean footer without stale venue lock-in, working `.ics` toast trigger, and distinct Google Calendar `href`s. |

---

## 3. Wedding & Reception Information Verification (`PASS`)

- **Groom:** `Praveen Sengodan` (`Praveen S`) — Parents: `Sengodan P`, `Vasanthi S` — **PASS**
- **Bride:** `Swathi Nachimuthu` (`Swathi N`) — Parents: `Nachimuthu P`, `Sumathi N` — **PASS**
- **Wedding Ceremony:** Friday, `12 March 2027` · `4:30 AM – 5:30 AM IST` (`Asia/Kolkata`) · `Malaiyur Sri Kalyana Kanakagiri Velayutha Swamy Temple` · Map: `https://maps.app.goo.gl/krfHSuRDP8G7ahuP9` — **PASS**
- **Reception:** Friday, `12 March 2027` · `12:30 PM – 3:00 PM IST` (`Asia/Kolkata`) · `Nalam Mahal` · `NH 44, Malaikovilur, Aravakurichi, Karur District, Tamil Nadu 639109.` (`Nalam Mahal, NH 44, Malaikovilur, Aravakurichi, Karur District, Tamil Nadu 639109, India.`) · Map: `https://maps.app.goo.gl/sPB45TzQ62jxrsXCA` — **PASS**
- **Greeting & Audio Flags:** `guestGreetingEnabled: false` (`#guest-personal-banner` stayed `display: "none"` even when loading `?to=<script>alert(1)</script>`), `audioEnabled: false` (`audioCount: 0`) — **PASS**

---

## 4. Countdown & Calendar Verification (`PASS` / Partial `NOT TESTED`)

- **Countdown Engine (`node` unit test + Browser UI):** **PASS**
  - Before start (`2027-03-11T23:00:00+05:30`): `00d 05h 30m 00s` (`status: "upcoming"`).
  - During ceremony (`2027-03-12T04:45:00+05:30`): `"The Wedding Ceremony Is Currently Underway at Malaiyur Sri Kalyana Kanakagiri Velayutha Swamy Temple (4:30 AM – 5:30 AM IST)."` (`status: "ongoing"`).
  - After end (`2027-03-12T06:00:00+05:30`): `"Thank You for Celebrating With Praveen & Swathi on 12.03.2027."` (`status: "completed"`).
- **Multi-VEVENT `.ics` Generation (`node` + UI click):** **PASS**
  - Verified `icsVevents: 2` inside single `VCALENDAR` with `VTIMEZONE` (`TZID:Asia/Kolkata`), CRLF line endings:
    - Ceremony `VEVENT`: `DTSTART;TZID=Asia/Kolkata:20270312T043000`, `DTEND;TZID=Asia/Kolkata:20270312T053000`, `LOCATION:Malaiyur Sri Kalyana Kanakagiri Velayutha Swamy Temple` (no reception address).
    - Reception `VEVENT`: `DTSTART;TZID=Asia/Kolkata:20270312T123000`, `DTEND;TZID=Asia/Kolkata:20270312T150000`, `LOCATION:Nalam Mahal\, NH 44\, Malaikovilur\, Aravakurichi\, Karur District\, Tamil Nadu 639109\, India.`
- **Google Calendar Links (`node` + DOM):** **PASS**
  - Wedding (`dates=20270311T230000Z/20270312T000000Z`, `ctz=Asia/Kolkata`, `location=Malaiyur Sri Kalyana Kanakagiri Velayutha Swamy Temple`).
  - Reception (`dates=20270312T070000Z/20270312T093000Z`, `ctz=Asia/Kolkata`, `location=Nalam Mahal, NH 44, Malaikovilur, Aravakurichi, Karur District, Tamil Nadu 639109, India.`).
- **Cross-Timezone OS Process Launch & Live External Click-Through:** **NOT TESTED** in a separate browser OS TZ environment (`Asia/Kolkata` offsets are hardcoded via ISO `+05:30` strings and tested in Node); external `maps.app.goo.gl` / `calendar.google.com` pages were inspected via `href`, `target="_blank"`, and `rel="noopener noreferrer"` rather than navigating off-origin.

---

## 5. Photograph Placeholders & Optimization Pipeline (`PASS`)

- **Empty Photo Slots Verified:** All 7 personal photo slots (`heroPortrait`, `groomPortrait`, `bridePortrait`, `couplePrimaryPortrait`, `galleryCrops.{hands, closeup, rings}`) remain unpopulated (`src: ''`, `fallbackSrc: ''`).
- **DOM Rendering:** Every `img[data-bind-img]` reports `hidden: true`, `display: "none"`, `hasSrc: false`, keeping the quiet parchment architectural frames intact with zero broken-image icons and disabled lightbox modal.
- **Optimization Script Ready:** `scripts/optimize_assets.py` remains untouched and ready to convert future photographs into `site/assets/images/*.webp`.

---

## 6. Desktop & Mobile Responsive Results

| Viewport | `innerWidth` | `scrollWidth` | Overflow | Key Observations & Status |
| :--- | :--- | :--- | :--- | :--- |
| **`1440 × 900`** | `1440` | `1425` | None | **PASS** — `resize_page(1440, 900)` verified zero overflow; hero primary name `77.6px`. |
| **`1280 × 900`** | `1280` | `1265` | None | **PASS** — Full interactive QA + scroll spy (`activeNav: "scene-venue"`, progress `73.043%`); 2-col Scene 06 (`573.287px 518.7px`); `18` ScrollTriggers; `0` console errors; `24/24` HTTP `200`/`304`. |
| **`768 × 1024`** (`touch`) | `768` | `768` | None | **PASS** — Mobile toggle visible (`flex`), desktop links hidden (`none`), touch guard skipped 3D tilt (`hasTiltClassOnTouch: false`), `16` ScrollTriggers. |
| **`390 × 844`** (`touch`) | `390` | `390` | None | **PASS** — Mobile drawer open/focus-first-link/body-lock/`Escape`-restore-focus verified; both venue CTA buttons `51px` tall (`228×51`, `255×51`); `0` console messages. |
| **`360 × 800`** (`touch`) | `360` | `360` | None | **PASS** — Narrow viewport overflow-free; `templeBtnW: 227`; `heroNameFontSize: "43.36px"`; `0` console messages. |

---

## 7. Accessibility Checks (`PASS` / Partial `NOT TESTED`)

- **Reduced Motion (`prefers-reduced-motion: reduce`):** **PASS** — `#kv-intro` bypassed immediately (`introRemoved: true`, `introDone: true`), `19/19` `.reveal-item` elements rendered at `opacity: 1`.
- **Keyboard & Focus Management:** **PASS** — `Escape`/`Enter`/`Space` dismisses intro; mobile drawer focuses first link on open, locks body scroll, closes on `Escape`, and restores focus to `#btn-mobile-menu`; external links include `rel="noopener noreferrer"` and `target="_blank"`.
- **Semantic HTML, Alt/Labels & Metadata:** **PASS** — Semantic `<header>`, `<nav>`, `<main>`, `<section>`, `<figure>`, `<article>`, `<footer>`; updated `<title>` & `<meta name="description">`; `ps-logo.png` favicon verified.
- **Automated WCAG Audit Tooling (Lighthouse / axe):** **NOT TESTED** programmatically; contrast & readability verified visually across desktop & mobile captures.

---

## 8. Performance Observations (`PASS`)

- **Asset Weight:** Entire deployable `site/` directory totals `191,032 B` (`~186.6 KiB` across HTML `38,762 B`, 6 CSS files `43,833 B`, 8 ES modules `73,972 B`, `ps-logo.png` `30,509 B`, `vercel.json` `741 B`, and small fallback SVGs/metadata `3,215 B`).
- **Network Requests (`1280×900` & mobile):** `24/24` HTTP `200`/`304` requests (`0` failed requests, `0` video/audio requests, `0` unrequested placeholder SVG fetches, deferred GSAP 3.12.5 + ScrollTrigger 3.12.5 + Lenis 1.1.18, `preconnect` to Google Fonts).
- **Console Cleanliness:** `<no console messages found>` (0 errors, 0 warnings) on desktop and mobile; zero `height="auto"` SVG attribute errors.

---

## 9. Production Build & Vercel Readiness (`PASS` Static Audit / Vercel CLI `NOT TESTED`)

- **Build Model:** Zero-build, zero-bundler static frontend (`DEVELOPMENT_ARCHITECTURE.md`, `DEVELOPMENT_ROADMAP.md` — Vercel Build Command: `None`, Output Directory: `.` inside `site/`).
- **JS Syntax Validation (`node --check`):** **PASS** across all 8 modules (`calendar.js`, `config.js`, `countdown.js`, `hydrate.js`, `interactions.js`, `main.js`, `motion.js`, `navigation.js`).
- **Vercel Configuration ([vercel.json](file:///d:/Marriage/site/vercel.json)):** **PASS** — Valid JSON with 3 header rules (`/index.html` `max-age=0, must-revalidate`, `/assets/(.*)` `max-age=86400`, `/(.*)` `X-Content-Type-Options: nosniff` + `Referrer-Policy: strict-origin-when-cross-origin`).
- **Static Security & Path Scan:** **PASS** — Zero `localhost`, `127.0.0.1`, local drive paths (`C:\`/`D:\`), API secrets, or runtime dev-only dependencies in `site/`.
- **Vercel CLI / Remote Project Link:** **NOT TESTED** — `vercel` CLI is not installed on this machine and `.vercel/` is absent; configure Root Directory = `site` (Framework: `Other`, Build Command: empty, Output Directory: `.`) when deploying in Vercel Dashboard or CLI.

---

## 10. Known Limitations

1. **Engagement Photographs:** All 7 personal photo slots remain intentionally empty until photographs are provided and processed through `scripts/optimize_assets.py`.
2. **External Destination & Real-Device Coverage:** External `maps.app.goo.gl` / `calendar.google.com` pages, cross-timezone OS browser processes, automated Lighthouse audits, and physical iOS/Safari hardware were not tested live.
3. **Temple Address Details:** Only the verified temple name and verified Google Maps link are included (no unverified street address or PIN added).

---

## 11. Deployment Readiness Verdict

**READY FOR VERCEL STATIC DEPLOYMENT (`site/` root directory)** — Pending manual approval and (if desired later) insertion of the 7 engagement photographs.

---

## 12. Final Screenshots (Desktop `1280 × 900` & Mobile `390 × 844`)

- **Desktop Hero (`1280 × 900`):** [desktop_hero.png](file:///C:/Users/gowth/.gemini/antigravity/brain/239379b6-ead0-4fdf-93ca-65ae1c532bf1/screenshots/desktop_hero.png)
- **Desktop Scene 06 Venues (`1280 × 900`):** [desktop_venue.png](file:///C:/Users/gowth/.gemini/antigravity/brain/239379b6-ead0-4fdf-93ca-65ae1c532bf1/screenshots/desktop_venue.png)
- **Mobile Hero (`390 × 844`):** [mobile_hero.png](file:///C:/Users/gowth/.gemini/antigravity/brain/239379b6-ead0-4fdf-93ca-65ae1c532bf1/screenshots/mobile_hero.png)
- **Mobile Scene 06 Venues (`390 × 844`):** [mobile_venue.png](file:///C:/Users/gowth/.gemini/antigravity/brain/239379b6-ead0-4fdf-93ca-65ae1c532bf1/screenshots/mobile_venue.png)
