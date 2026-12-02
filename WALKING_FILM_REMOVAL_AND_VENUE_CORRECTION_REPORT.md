# Walking-Film Removal & Venue Correction Report

**Project:** `D:\Marriage` — Praveen Sengodan & Swathi Nachimuthu Wedding Invitation  
**Scope:** Focused correction to Milestone 3E-B following commit `6d8edf034dd2533b12fdb7b25e4c16a999f1f71e` (no Milestone 3F work started; no deployment performed).

---

## 1. Walking-Film Components Removed

All walking-film markup, styles, configuration, playback handlers, and Stage 2 orchestration were permanently removed from the active website:

- **[index.html](file:///d:/Marriage/site/index.html):** Removed `#kv-film`, `<video id="kv-film-video">`, and `#kv-film-skip`.
- **[global-overlays.css](file:///d:/Marriage/site/css/global-overlays.css#L182-L227):** Removed `.kv-film-overlay`, `html.kv-intro .kv-film-overlay`, `.is-leaving` vertical slide-up rule, `.kv-film-overlay video`, and `.kv-film-skip` styling; added `pointer-events: none` on `.kv-intro-overlay.is-leaving` so the main invitation becomes interactive immediately as the intro fades.
- **[motion.js](file:///d:/Marriage/site/js/motion.js#L94-L154):** Removed `attachFilmSources`, `filmStarted`, `stage2TimerId`, `#kv-film` / `#kv-film-video` / `#kv-film-skip` queries, video preloading/playback/error callbacks, `ended` listeners, and Stage 2 timeout handlers.
- **[config.js](file:///d:/Marriage/site/js/config.js#L151-L156):** Removed `WEDDING_EVENT.assets.introFilm` (`movSrc`, `webmSrc`, `mp4Src`, `width`, `height`, `ariaLabel`) and replaced it with a simple PS-intro setting: `assets.monogramIntro: { enabled: true, durationMs: 2600 }`.

---

## 2. Video & Preview Assets Removed

- Deleted production walking-film binaries from `site/assets/film/`:
  - `site/assets/film/praveen-swathi-walking-film.webm`
  - `site/assets/film/praveen-swathi-walking-film.mp4`
- Deleted the temporary preview/contact-sheet directory from the conversation scratch folder (`scratch/walk_preview/`).
- Preserved `site/assets/icons/ps-logo.png`, `site/assets/film/.gitkeep`, all Milestone reports, and all Phase 1/2 reverse-engineering evidence.

---

## 3. Opening Sequence Behaviour After Change

1. **Stage 1 (`#kv-intro`):** On non-reduced-motion loads, `#kv-intro` renders the official `ps-logo.png` monogram with its conic-gradient sweep animation (`is-drawing`) and `12 · 03 · 2027` subtitle (`durationMs: 2600`). Clicking the overlay or pressing `Escape`, `Enter`, or `Space` skips immediately.
2. **Direct Main-Site Reveal:** `finishIntro()` adds `.is-leaving` (`opacity: 0; visibility: hidden; pointer-events: none`) to `#kv-intro`, adds `kv-revealing` to `<html>`, clears `document.documentElement.style.overflow = ''` immediately, plays the Hero entrance timeline (`window.__kvOpenTl`), and removes `#kv-intro` plus `kv-intro` from the DOM after `900ms` before calling `refreshScrollTriggers()`.
3. **Accessibility & Reduced Motion:** Under `prefers-reduced-motion: reduce`, `#kv-intro` is removed synchronously on boot (`__kvIntroDone = true`), no scroll lock is applied, zero overlay/video/audio elements exist (`videoCount: 0`, `audioCount: 0`), and all `19` `.reveal-item` blocks render visible.

---

## 4. Wedding Venue & Reception Venue Corrections

`WEDDING_EVENT` in [config.js](file:///d:/Marriage/site/js/config.js#L29-L100) now separates Wedding Ceremony (`WEDDING_EVENT.event`) and Wedding Reception (`WEDDING_EVENT.reception`) cleanly without a shared ambiguous venue object:

- **Wedding Ceremony (`WEDDING_EVENT.event`):**
  - **Venue Name:** `Malaiyur Sri Kalyana Kanakagiri Velayutha Swamy Temple`
  - **Date & Time:** Friday, `12 March 2027` · `4:30 AM – 5:30 AM IST` (`Asia/Kolkata`, `2027-03-12T04:30:00+05:30` to `2027-03-12T05:30:00+05:30`)
  - **Address & Map URL:** `venueAddress: null`, `googleMapsUrl: null` (no address, PIN code, coordinates, or route invented; Nalam Mahal is never reused here).
  - **Scene 06 Presentation:** Displays Wedding Ceremony title, temple name, and `12 March 2027 | 4:30 AM – 5:30 AM IST`; `#ceremony-map-action-row` and `#link-ceremony-maps` remain hidden (`display: none` via `[hidden] { display: none !important; }` in [base.css](file:///d:/Marriage/site/css/base.css#L11-L13)) and `aria-disabled="true"` until a temple URL is provided.
- **Wedding Reception (`WEDDING_EVENT.reception`):**
  - **Venue Name:** `Nalam Mahal`
  - **Date & Time:** Friday, `12 March 2027` · `12:30 PM – 3:00 PM IST` (`Asia/Kolkata`, `2027-03-12T12:30:00+05:30` to `2027-03-12T15:00:00+05:30`)
  - **Address:** `NH 44, Malaikovilur, Aravakurichi, Karur District, Tamil Nadu 639109.` (copyable text: `Nalam Mahal, NH 44, Malaikovilur, Aravakurichi, Karur District, Tamil Nadu 639109, India.`)
  - **Google Maps URL:** `https://maps.app.goo.gl/sPB45TzQ62jxrsXCA`
  - **Scene 06 Route Schematic:** Explicitly titled **Reception Venue Route · Illustrative Schematic** (`Karur → NH 44 → Nalam Mahal`, `Approx. 19.8 km · ~26 mins`) with a travel note stating directions to the wedding temple will be shared separately.

---

## 5. Countdown & Calendar Verification

- **JS Syntax (`node --check`):** Passed cleanly on all 8 files in `site/js/`.
- **Countdown ([countdown.js](file:///d:/Marriage/site/js/countdown.js)):**
  - Simulated instant `2027-03-11T23:00:00+05:30` returned exact `00d 05h 30m 00s` targeting `2027-03-12T04:30:00+05:30`.
  - Ongoing state returned: `"The Wedding Ceremony Is Currently Underway at Malaiyur Sri Kalyana Kanakagiri Velayutha Swamy Temple (4:30 AM – 5:30 AM IST)."`.
  - Scene 05 displays two separate schedule cards (`12 March 2027 · Malaiyur Sri Kalyana Kanakagiri Velayutha Swamy Temple` and `12 March 2027 · Nalam Mahal`), plus explicit temple countdown caption.
- **Calendar ([calendar.js](file:///d:/Marriage/site/js/calendar.js)):**
  - Updated `resolveEventEntries()` so Wedding Ceremony reads only `ev.venueAddress || ev.venueName` (`LOCATION:Malaiyur Sri Kalyana Kanakagiri Velayutha Swamy Temple`) instead of falling back to Nalam Mahal.
  - Verified generated `.ics` contains `VTIMEZONE` (`Asia/Kolkata`) and two separate `VEVENT` entries:
    - `UID:praveen-swathi-ceremony-20270312@wedding.invitation`, `20270312T043000`–`20270312T053000`, `LOCATION:Malaiyur Sri Kalyana Kanakagiri Velayutha Swamy Temple`
    - `UID:praveen-swathi-reception-20270312@wedding.invitation`, `20270312T123000`–`20270312T150000`, `LOCATION:Nalam Mahal\, NH 44\, Malaikovilur\, Aravakurichi\, Karur District\, Tamil Nadu 639109\, India.`
  - Verified distinct Google Calendar links (`#link-google-calendar` with `dates=20270311T230000Z%2F20270312T000000Z` & temple location; `#link-google-calendar-reception` with `dates=20270312T070000Z%2F20270312T093000Z` & Nalam Mahal address, both `ctz=Asia%2FKolkata`).

---

## 6. Browser QA Results (`http://127.0.0.1:4181/`)

| Environment / Check | Key Verified Results |
| :--- | :--- |
| **Desktop (`1280 × 900`, `no-preference`)** | `#kv-intro` drew `.kv-monogram.is-drawing` (`opacity: 1`) and transitioned cleanly to main invitation (`__kvIntroDone: true`, `introOverlayAfterDone: false`, `filmOverlayAfterDone: false`); `rootOverflow: ""`, `bodyOverflow: ""`; Scene 06 `#ceremony-map-action-row` & `#link-ceremony-maps` `display: "none"`; Nalam Mahal links `https://maps.app.goo.gl/sPB45TzQ62jxrsXCA`; `scrollWidth: 1265` (no overflow); `18` ScrollTriggers; `0` console errors/warnings; `25/25` HTTP `200` requests with zero `<video>` / `<audio>` requests. |
| **Desktop Reduced Motion (`prefers-reduced-motion: reduce`)** | `#kv-intro` removed synchronously (`introDone: true`, `introRemoved: true`, `filmRemoved: true`), `19/19` `.reveal-item` elements visible (`invisibleRevealsCount: 0`), Scene 06 inspected visually via screenshot confirming dual-venue layout & reception schematic. |
| **Mobile (`390 × 844`, `dpr=2,mobile,touch`)** | `#kv-intro` transitioned cleanly (`__kvIntroDone: true`, `introRemoved: true`, `filmRemoved: true`); zero overflow (`scrollWidth: 390`, `innerWidth: 390`); `16` ScrollTriggers; mobile drawer opened and closed on `Escape`; `#btn-copy-venue` toast fired cleanly; `0` console errors/warnings; `25/25` HTTP `200` requests with zero video requests; Scene 06 visually inspected via screenshot. |
| **Assets & Empty Photo Slots** | All 7 reserved `img[data-bind-img]` slots remain `hidden: true`, `hasSrc: false`, `naturalWidth: 0`; visible `ps-logo.png` images loaded `complete: true` (`325 × 231`). |

---

## 7. Remaining Scope & Limitations

1. **Temple Address & Google Maps Link:** Intentionally omitted (`venueAddress: null`, `googleMapsUrl: null`) with `#ceremony-map-action-row` / `#link-ceremony-maps` kept hidden until verified temple coordinates or a Google Maps link are provided.
2. **Personal Photograph Slots:** All 7 photograph slots (`heroPortrait`, `groomPortrait`, `bridePortrait`, `couplePrimaryPortrait`, `galleryCrops.{hands, closeup, rings}`) remain intentionally blank awaiting final engagement photos.
3. **Milestone 3F & Deployment:** Not started per instructions.
