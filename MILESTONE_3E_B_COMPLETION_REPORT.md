# Milestone 3E-B Completion Report
## Praveen & Swathi Wedding Invitation Customization

**Project:** Wedding Invitation Website Reconstruction  
**Reference:** `https://kavin-vinitha-reception.vercel.app/`  
**Workspace:** `D:\Marriage` (Web root: `D:\Marriage\site`)  
**Milestone:** 3E-B — Wedding Customization, Official Logo, Venue Schematic & Original Walking Film  
**Status:** Completed & Validated (Stopped prior to Milestone 3F & Vercel deployment; photograph slots remain intentionally blank until final engagement portraits arrive)

---

## 1. Official Wedding Information Integrated (`site/js/config.js`)

All couple, schedule, venue, family, and media values live in the single-source-of-truth `WEDDING_EVENT` object inside [config.js](file:///d:/Marriage/site/js/config.js):

- **Groom:** `Praveen Sengodan` (`Praveen S`), Parents: `Sengodan P`, `Vasanthi S`
- **Bride:** `Swathi Nachimuthu` (`Swathi N`), Parents: `Nachimuthu P`, `Sumathi N`
- **Wedding Ceremony (Primary Countdown Anchor):** Friday, `12 March 2027`, `4:30 AM – 5:30 AM IST` (`Asia/Kolkata`, `isoStart: 2027-03-12T04:30:00+05:30`, `isoEnd: 2027-03-12T05:30:00+05:30`)
- **Wedding Reception (Independently Configurable):** Friday, `12 March 2027`, `12:30 PM – 3:00 PM IST` (`isoStart: 2027-03-12T12:30:00+05:30`, `isoEnd: 2027-03-12T15:00:00+05:30`) at `Nalam Mahal`
- **Venue:** `Nalam Mahal, NH 44, Malaikovilur, Aravakurichi, Karur District, Tamil Nadu 639109, India.` · Google Maps URL: `https://maps.app.goo.gl/sPB45TzQ62jxrsXCA`
- **Language & Disabled Features (`WEDDING_EVENT.features`):**
  - `englishOnly: true` — Collapsible Tamil invitation drawer/toggle, venue Tamil pill, and family Tamil subtitles suppressed in both HTML and hydration.
  - `guestGreetingEnabled: false` — `#guest-personal-banner` permanently hidden regardless of `?to=` / `?guest=` query parameters.
  - `audioEnabled: false` — Zero background audio or music elements; `#kv-film-video` remains muted.
- **Editorial Copy:** Warm, concise English copy tailored to both families without invented rituals or stories.

---

## 2. Official Logo Discovery & Integration (`D:\Marriage\logo.png`)

- **Discovery & Audit:** Located [logo.png](file:///d:/Marriage/logo.png) (`90,593 B`, `325 × 231` px PNG, aspect ratio `1.407`, opaque warm cream background `#FBF6EE` with `alpha = 255` everywhere).
- **Original File Preserved:** Left `D:\Marriage\logo.png` byte-for-byte untouched (verified by SHA-256).
- **Transparent Production Copy:** Created [ps-logo.png](file:///d:/Marriage/site/assets/icons/ps-logo.png) (`30,509 B`, `325 × 231` PNG, `-66.3%`, `89.65%` transparent background) by mathematically un-premultiplying the uniform cream matte while preserving every dark espresso stroke, botanical sprig, and heart flourish.
- **Placement & Scaling:**
  - `.kv-monogram` updated to `aspect-ratio: 325 / 231` with `background-size: contain` across `#kv-intro`, Scene 01 `.hero-monogram`, and Scene 08 `.closing-monogram`.
  - Header crest `.nav-monogram-badge` and Scene 01 corner wax seal `.hero-kv-floating-seal` render `ps-logo.png` via `object-fit: contain` without cropping or stretching.
  - `<link rel="icon" type="image/png" href="assets/icons/ps-logo.png" />` wired in `<head>`.

---

## 3. Reserved Empty Photograph Slots & Lightbox Safeguards

Because the real engagement photographs are still being prepared:
- All 7 photograph configuration slots (`heroPortrait`, `groomPortrait`, `bridePortrait`, `couplePrimaryPortrait`, `galleryCrops.{hands, closeup, rings}`) in [config.js](file:///d:/Marriage/site/js/config.js) use empty string `src: ''` and `fallbackSrc: ''`.
- [hydrate.js](file:///d:/Marriage/site/js/hydrate.js) (`applyImageWithFallback`) removes any `src` attribute, sets `hidden = true` + `aria-hidden="true"` on empty `<img>` tags, and applies `.is-photo-empty` on their reserved aspect-ratio containers (`.hero-arch-mask`, `.person-portrait-slot`, `.couple-clip-frame`, `.detail-crop-viewport`) styled with an understated warm parchment gradient and hairline border (`scenes.css`).
- No broken-image icons, silhouettes, stock images, filenames, or `"placeholder"` labels appear anywhere.
- `#btn-inspect-portrait` and `openLightboxModal()` in [interactions.js](file:///d:/Marriage/site/js/interactions.js) are guarded by `isPrimaryPortraitConfigured()` so an empty portrait modal never opens.
- Exact target paths (`assets/images/hero-couple.webp`, `groom-portrait.webp`, `bride-portrait.webp`, `couple-primary.webp`, `detail-hands.webp`, `detail-closeup.webp`, `detail-rings.webp`) remain documented in [ASSET_REPLACEMENT_MANIFEST.md](file:///d:/Marriage/ASSET_REPLACEMENT_MANIFEST.md).

---

## 4. Countdown, Independent Reception Display & Multi-VEVENT Calendar

- **Countdown ([countdown.js](file:///d:/Marriage/site/js/countdown.js)):** Targets `2027-03-12T04:30:00+05:30` (**12 March 2027, 4:30 AM IST**) in `Asia/Kolkata`. Scene 05 displays the sculptural `FRIDAY · 12 · 03 · 2027` monument lockup alongside two side-by-side `.schedule-event-card` blocks for **Wedding Ceremony (`4:30 AM – 5:30 AM IST`)** and **Wedding Reception (`12:30 PM – 3:00 PM IST`)** at `Nalam Mahal`.
- **Dual-Event Calendar ([calendar.js](file:///d:/Marriage/site/js/calendar.js)):**
  - Single `.ics` download (`Praveen-Swathi-Wedding-12-03-2027.ics`) emits one `VCALENDAR` containing `VTIMEZONE` (`Asia/Kolkata`) and two separate `VEVENT` entries (`20270312T043000`/`20270312T053000` and `20270312T123000`/`20270312T150000`).
  - Scene 08 renders two distinct Google Calendar action links (`#link-google-calendar` for Wedding Ceremony `20270311T230000Z/20270312T000000Z` and `#link-google-calendar-reception` for Reception `20270312T070000Z/20270312T093000Z`, both `ctz=Asia/Kolkata`).

---

## 5. Scene 06 Venue & Approach Schematic (`Nalam Mahal`)

- Left card ([index.html](file:///d:/Marriage/site/index.html)) displays Nalam Mahal's full NH 44 Malaikovilur address, both ceremony & reception timings, nearby landmarks (`Panaiyampalayam / Nagampalli`, `Sellaparaiamman Temple & Arulmigu Sellandiamman Temple`), highway access notes (`service road`, `spacious parking`, `moderate highway traffic`), `Get Directions` linking to `https://maps.app.goo.gl/sPB45TzQ62jxrsXCA`, and `Copy Address`.
- Right schematic card preserves the existing inline SVG and GSAP scroll-scrubbed `[data-schematic-road]` animation (`373.75px -> 0px`) labeled **Karur → NH 44 · Malaikovilur → Nalam Mahal** (`Approx. 19.8 km · ~26 mins`), explicitly marked as an illustrative schematic with `Launch Navigation →` pointing to the supplied Google Maps URL.

---

## 6. Original Walking-Film Intro (`VID-01`)

- **Creation Pipeline:** Rendered locally on Windows (`Python` + `Pillow` + `NumPy` + `imageio_ffmpeg` `9.0.2` with `libvpx-vp9` and `libx264`, zero cloud APIs or external downloads) at `2×` supersampled resolution (`1416 × 1650`) and LANCZOS-downsampled to match the reference `708 × 825` overlay slot.
- **Visual Direction:** Anonymous dark espresso-charcoal silhouettes (`#302E2A`) in traditional veshti/angavastram and Kanjeevaram silk saree with animated zari trim (`#C5A46D`), jasmine hair veni, hand-in-hand forward stride kinematics, subtle architectural arch backdrop, warm golden backlit halo, and drifting ivory/blush petals—zero facial features and zero reused reference footage.
- **Delivered Assets (`site/assets/film/`):**
  - [praveen-swathi-walking-film.webm](file:///d:/Marriage/site/assets/film/praveen-swathi-walking-film.webm): `708 × 825`, 30 fps, `4.00s`, VP9 `yuva420p` alpha channel, `431,171 B` (`421.1 KiB`), muted.
  - [praveen-swathi-walking-film.mp4](file:///d:/Marriage/site/assets/film/praveen-swathi-walking-film.mp4): `708 × 826`, 30 fps, `4.00s`, H.264 `yuv420p` (`+faststart`) parchment-composited fallback, `181,407 B` (`177.2 KiB`), muted.
- **Integration ([motion.js](file:///d:/Marriage/site/js/motion.js)):** `WEDDING_EVENT.assets.introFilm.enabled = true`. Stage 1 monogram transitions cleanly into `#kv-film`, `#kv-film-skip` & keyboard skip jump cleanly to Stage 3, `error` / `8000ms` safety fallback prevents stalling, and `prefers-reduced-motion: reduce` removes both overlays immediately.

---

## 7. Verification Results (`1280 × 900`, Reduced Motion & `390 × 844`)

- **Node Syntax & Calendar Unit Checks (`node`):**
  - All 8 JS modules passed `node --check`.
  - Sample IST countdown check (`2027-03-11T23:00:00+05:30` -> `2027-03-12T04:30:00+05:30`) returned exact `00d 05h 30m 00s`.
  - Generated `.ics` confirmed `veventCount = 2` (`DTSTART;TZID=Asia/Kolkata:20270312T043000` & `20270312T123000`), and both Google Calendar URLs generated distinct UTC windows.
- **Desktop (`1280 × 900`, `?to=TestGuest`):**
  - Zero `[TBD` strings (`hasTbd: false`), zero `"placeholder"` text (`hasPlaceholderWord: false`), `#guest-personal-banner` stayed hidden (`guestBannerHidden: true`), `0` visible Tamil elements.
  - Stage 2 video played `praveen-swathi-walking-film.webm` (`708 × 825`, `4.0s`, `muted: true`, `hasAudioTracks: false`), and explicit `#kv-film-skip` click set `window.__kvIntroDone = true` with `.is-leaving`.
  - All 5 reserved photo containers held exact aspect ratios (`0.667` for `2:3` portraits, `1.25` for `5:4` gallery) with `imgHidden: true` and `0` broken visible images. Clicking `#couple-primary-img` did not open the empty lightbox.
  - `scrollWidth: 1265` (`hasOverflow: false`), `ScrollTrigger.getAll().length === 18`, schematic road scrubbed `373.75px -> 0px`, Google Maps & Copy Address & Dual Calendar actions verified, `0` console errors/warnings, all `26` network requests `200`/`206`/`304`.
- **Reduced Motion (`prefers-reduced-motion: reduce`):**
  - Both `#kv-intro` and `#kv-film` skipped/removed immediately; all `19` `.reveal-item` elements visible (`invisibleRevealsCount === 0`).
- **Mobile (`390 × 844`, `mobile,touch`, `dpr=2`):**
  - Zero horizontal overflow (`scrollWidth === 390`), `ScrollTrigger.getAll().length === 16`, Stage 1 -> Stage 2 (`praveen-swathi-walking-film.webm [206]`) -> Stage 3 completed naturally, `ps-logo.png` rendered without clipping in header & hero, mobile drawer opened/trapped focus/locked body scroll/restored focus on `Escape`, `0` console messages/warnings, `25/25` network requests `200`/`206`/`304`.

---

## 8. Remaining Work Requiring Engagement Photographs

All photograph slots remain intentionally blank, so final visual parity QA against photographic frames **cannot be completed yet**. Once Praveen & Swathi's 7 photographs arrive:
1. Run `python scripts/optimize_assets.py --optimize-photos <source_dir>` to stage `hero-couple.webp`, `groom-portrait.webp`, `bride-portrait.webp`, `couple-primary.webp`, `detail-hands.webp`, `detail-closeup.webp`, and `detail-rings.webp` in `site/assets/images/`.
2. Populate their `src`, `alt`, and focal `objectPosition` entries in [config.js](file:///d:/Marriage/site/js/config.js) (`WEDDING_EVENT.assets`), which automatically reveals `#btn-inspect-portrait` and the lightbox modal.
3. Proceed to **Milestone 3F** (visual framing check, final acceptance QA, and Vercel deployment).
