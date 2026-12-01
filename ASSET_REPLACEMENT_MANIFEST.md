# Asset Replacement Manifest & Optimization Strategy
## Close Visual Reconstruction — Wedding Reception Invitation

**Extracted Source Audit:** `reference_site_raw.html`, `extracted/assets/`, and HTTP `HEAD` inspection of `https://kavin-vinitha-reception.vercel.app/film/*`

---

## 1. Complete Audit & Classification of Reference Assets

All assets from the reference website have been audited, SHA-256 hashed, and classified below.  
*(Note: Original couple photographs and personal data belong exclusively to Kavin & Vinitha and must NOT be reused in the new website. All photography, monogram artwork, and optional film assets must be supplied separately for the new couple.)*

### A. Couple Photographs (Full / Seated / Hero)

| Ref Asset | SHA-256 Prefix | Format & Dimensions | Aspect Ratio | Original Size | DOM Target(s) | Visual Subject |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `asset_01.jpg` | `fb4535bac86f8617` | JPEG · `1080 × 1620` | `2:3` (`0.667`) | 305,474 B | `#hero-photo-mask img` (Scene 01) | Couple standing together in traditional attire, framed inside temple arch |
| `asset_04.jpg` | `c528e6ecdf8cbdf4` | JPEG · `1080 × 1620` | `2:3` (`0.667`) | 253,651 B | `#couple-primary-img` (Scene 03) | Couple seated together smiling |
| `asset_06.jpg` | `c528e6ecdf8cbdf4` | JPEG · `1080 × 1620` | `2:3` (`0.667`) | 253,651 B | `#portrait-lightbox-modal img` | **Duplicate** of `asset_04.jpg` in reference HTML |

### B. Individual Portraits

| Ref Asset | SHA-256 Prefix | Format & Dimensions | Aspect Ratio | Original Size | DOM Target(s) | Visual Subject |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `asset_02.jpg` | `d570ed740333c9f0` | JPEG · `800 × 1200` | `2:3` (`0.667`) | 134,982 B | `#scene-message .person-portrait` (Groom) | Solo portrait of Groom |
| `asset_03.jpg` | `4949bc1501c28f8f` | JPEG · `800 × 1200` | `2:3` (`0.667`) | 119,858 B | `#scene-message .person-portrait` (Bride) | Solo portrait of Bride |

### C. Editorial Detail Gallery Crops (Scene 03 Interactive Switcher)

| Ref Asset | SHA-256 Prefix | Format & Dimensions | Aspect Ratio | Original Size | DOM / JS Target(s) | Visual Subject |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `asset_05.jpg` | `faa5f30ec3bddf36` | JPEG · `1000 × 800` | `5:4` (`1.250`) | 76,592 B | `#secondary-crop-img` initial HTML `src` | Clasped hands, mehendi & bangles |
| `asset_07.jpg` | `faa5f30ec3bddf36` | JPEG · `1000 × 800` | `5:4` (`1.250`) | 76,592 B | `WEDDING_EVENT.crops.hands.src` | **Duplicate** of `asset_05.jpg` in JS config |
| `asset_08.jpg` | `3b89c67009e03a62` | JPEG · `1000 × 800` | `5:4` (`1.250`) | 120,594 B | `WEDDING_EVENT.crops.closeup.src` | Couple smiling close-up (`Together` tab) |
| `asset_09.jpg` | `aebda81f76d42b06` | JPEG · `1000 × 800` | `5:4` (`1.250`) | 90,121 B | `WEDDING_EVENT.crops.groom.src` | Wedding rings on mehendi palm (`The Rings` tab) |

### D. Decorative Illustrations & Motion Video

| Ref Asset | Format & Dimensions | Original Size | DOM Target(s) | Description |
| :--- | :--- | :--- | :--- | :--- |
| `asset_00.png` | PNG (RGBA) · `580 × 580` (`1:1`) | 51,993 B | `.kv-monogram` (Intro, Hero, Closing) | Charcoal calligraphy `K&V` inside open circle + botanical leaf branch at lower-left (`c8d1919dd8639019`) |
| `kv-couple-walk-alpha.webm` | VP9 WebM (Alpha) · `708 × 825` | 3,324,690 B (~3.17 MiB) | `#kv-film-video` `<source>` | Transparent 3D/cut-out walking animation for Chrome/Edge/Firefox/Android |
| `kv-couple-walk-alpha.mov` | HEVC QuickTime (Alpha) · `708 × 825` | 4,706,965 B (~4.49 MiB) | `#kv-film-video` `<source>` | Transparent walking animation for Safari/iOS (`codecs="hvc1"`) |

### E. Inline SVG Elements (7 Vector Graphics)

| SVG # | ViewBox | Usage | Stroke / Fill | Replacement Needed? |
| :--- | :--- | :--- | :--- | :--- |
| SVG 0 | `0 0 24 24` (`18×18`) | Mobile hamburger icon (`#btn-mobile-menu`) | `currentColor`, `stroke-width: 1.8` | No (reusable UI icon) |
| SVG 1 | `0 0 24 24` (`22×22`) | Scene 02 4-point ornamental star divider | `currentColor` (`--color-gold`), `stroke-width: 1.4` | No (reusable decorative icon) |
| SVG 2 | `0 0 24 24` (`20×20`) | Scene 04 intersecting wedding rings divider | `currentColor` (`--color-gold`), `stroke-width: 1.4` | No (reusable decorative icon) |
| SVG 3 | `0 0 24 24` (`16×16`) | Scene 05 time pill clock icon | `currentColor`, `stroke-width: 2` | No (reusable UI icon) |
| SVG 4 | `0 0 24 24` (`17×17`) | Scene 06 map pin icon (`Get Directions`) | `currentColor`, `stroke-width: 2` | No (reusable UI icon) |
| SVG 5 | `0 0 420 220` | Scene 06 Route Schematic Map | `#F8F5EE`, `#E6DEC8`, `#D9B5A8`, `#465747`, `#C5A46D`, `#302E2A` | **Yes** — Update text labels, coordinates & landmarks for new venue |
| SVG 6 | `0 0 24 24` (`17×17`) | Scene 08 calendar icon (`Add to Calendar`) | `currentColor`, `stroke-width: 2` | No (reusable UI icon) |

### F. Background Elements & Fonts
- **Cotton Paper Grain Texture:** Procedural inline SVG `<feTurbulence>` data URI (`opacity: 0.032` on `body::before`) — keep verbatim, zero replacement required.
- **Google Fonts:** `Cormorant Garamond` (300–700 + italic 400, 600), `Playfair Display` (400, 500 + italic 400), `Manrope` (300–600), `Noto Serif Tamil` (400, 600) — keep verbatim (or self-host `.woff2` if offline stability is desired).
- **Favicon:** Reference site returned `404 /favicon.ico`. Create `site/assets/icons/favicon.svg` matching the new couple's circular monogram badge.

---

## 2. Replacement Asset Manifest (For New Couple)

All replacement assets must be staged into `site/assets/` following these exact specifications so layouts, aspect ratios, and animations remain pixel-faithful:

| Slot ID | Target Path | Required Dimensions (Min) | Required Aspect Ratio | Recommended Format & Budget | Framing & Cropping Notes | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `IMG-01` | `assets/images/hero-couple.webp` (`WEDDING_EVENT.assets.heroPortrait.src`) | `1080 × 1620` (portrait) | `2:3` (`0.667`) | WebP (q=82–85, `< 180 KB`) | Headroom above couple's heads so `.hero-arch-mask` curved top doesn't crop faces (`object-position` tunable in `config.js`). | **Reserved Blank (`src: ''`, Waiting on Final Photos)** |
| `IMG-02` | `assets/images/groom-portrait.webp` (`WEDDING_EVENT.assets.groomPortrait.src`) | `800 × 1200` (portrait) | `2:3` (`0.667`) | WebP (q=82, `< 100 KB`) | Solo portrait of Praveen Sengodan. | **Reserved Blank (`src: ''`, Waiting on Final Photos)** |
| `IMG-03` | `assets/images/bride-portrait.webp` (`WEDDING_EVENT.assets.bridePortrait.src`) | `800 × 1200` (portrait) | `2:3` (`0.667`) | WebP (q=82, `< 100 KB`) | Solo portrait of Swathi Nachimuthu. | **Reserved Blank (`src: ''`, Waiting on Final Photos)** |
| `IMG-04` | `assets/images/couple-primary.webp` (`WEDDING_EVENT.assets.couplePrimaryPortrait.src`) | `1080 × 1620` (portrait) | `2:3` (`0.667`) | WebP (q=85, `< 180 KB`) | Reused in both Scene 03 main portrait & Lightbox Modal (`#btn-inspect-portrait` unlocks automatically when `src` is populated). | **Reserved Blank (`src: ''`, Waiting on Final Photos)** |
| `IMG-05` | `assets/images/detail-hands.webp` (`WEDDING_EVENT.assets.galleryCrops.hands.src`) | `1000 × 800` (landscape) | `5:4` (`1.250`) | WebP (q=82, `< 80 KB`) | Scene 03 detail crop tab 1 (`Moment I`). | **Reserved Blank (`src: ''`, Waiting on Final Photos)** |
| `IMG-06` | `assets/images/detail-closeup.webp` (`WEDDING_EVENT.assets.galleryCrops.closeup.src`) | `1000 × 800` (landscape) | `5:4` (`1.250`) | WebP (q=82, `< 90 KB`) | Scene 03 detail crop tab 2 (`Moment II`). | **Reserved Blank (`src: ''`, Waiting on Final Photos)** |
| `IMG-07` | `assets/images/detail-rings.webp` (`WEDDING_EVENT.assets.galleryCrops.rings.src`) | `1000 × 800` (landscape) | `5:4` (`1.250`) | WebP (q=82, `< 80 KB`) | Scene 03 detail crop tab 3 (`Moment III`). | **Reserved Blank (`src: ''`, Waiting on Final Photos)** |
| `ICO-01` | `assets/icons/ps-logo.png` (from `D:\Marriage\logo.png`) | `325 × 231` | `1.407` | Transparent PNG (`30,509 B`, `-66.3%`) | Derived cleanly from `D:\Marriage\logo.png` (original untouched) with cream matte removed for seamless parchment composition across `#kv-intro`, hero, closing, header crest, floating seal, and favicon. | **Integrated (Milestone 3E-B)** |
| `ICO-02` | `<link rel="icon" href="assets/icons/ps-logo.png">` | `325 × 231` | `1.407` | Transparent PNG | Uses official `ps-logo.png` directly without recreated initials. | **Integrated (Milestone 3E-B)** |
| `VID-01` | `assets/film/praveen-swathi-walking-film.webm` & `.mp4` | `708 × 825` (`.mp4`: `708 × 826`) | `~0.858` | VP9 alpha `.webm` (`431,171 B`) + H.264 `.mp4` (`181,407 B`) | Original 4.00s, 30 fps anonymous South Indian bridal silhouette walk sequence (`introFilm.enabled = true`). | **Integrated (Milestone 3E-B)** |
| `SVG-05` | Inline in `index.html` (`.schematic-map-canvas svg`) & `config.js` (`venue.schematicRoute`) | `420 × 220` viewBox | `21:11` | Inline SVG + config object | Hydrated for **Karur → NH 44 · Malaikovilur → Nalam Mahal** (`Approx. 19.8 km · ~26 mins`). | **Configured (`isConfigured: true`)** |

---

## 3. Current Site Asset Inventory & SVG Optimization (Milestone 3E-A)

All existing placeholder and decorative assets in `site/assets/` were audited and optimized via `scripts/optimize_assets.py --optimize-svgs` (stripping XML comments and redundant inter-tag whitespace without altering viewBox or vector geometry):

| File Path | Format | Intrinsic Size / ViewBox | Before | After | Delta | Usage | Type |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `site/assets/icons/favicon.svg` | SVG | `0 0 64 64` | 423 B | 396 B | -27 B (6.4%) | Browser `<link rel="icon">` | Replaceable with couple monogram favicon |
| `site/assets/icons/monogram-placeholder.svg` | SVG | `0 0 580 580` | 749 B | 737 B | -12 B (1.6%) | `#monogram-intro` conic-mask drawing target (`monogramFallback`) | Replaceable (`ICO-01`) |
| `site/assets/images/placeholder-2x3.svg` | SVG | `0 0 800 1200` | 795 B | 777 B | -18 B (2.3%) | Fallback & placeholder for `IMG-01`..`IMG-04` (`heroPortrait`, `groomPortrait`, `bridePortrait`, `couplePrimaryPortrait`) | Replaceable neutral wireframe |
| `site/assets/images/placeholder-5x4.svg` | SVG | `0 0 1000 800` | 613 B | 598 B | -15 B (2.4%) | Fallback & placeholder for `IMG-05`..`IMG-07` (`galleryCrops.{hands,closeup,rings}`) | Replaceable neutral wireframe |
| Inline SVGs in `index.html` | Inline SVG | Various (`18–420` px) | Embedded | Embedded | — | Top/bottom dividers, wax seal, Scene 02 lotus/kalash/lamps, Scene 06 schematic map, UI icons | Functional/Decorative (Scene 06 route hydrated by `config.js`) |

---

## 4. Image Optimization Pipeline & Replacement Guide (`scripts/optimize_assets.py`)

When the new couple's photographs arrive, convert and stage them cleanly using `scripts/optimize_assets.py` (backed by **Pillow 11.3.0** with WebP and AVIF support verified):

1. **Stage Raw Source Files:** Place source `.jpg`, `.jpeg`, `.png`, or `.webp` photos in a temporary folder outside `site/` named by target stem:
   - `hero-couple.*` -> `1080 × 1620` (`2:3`, quality `84`, `< 180 KB`)
   - `groom-portrait.*` -> `800 × 1200` (`2:3`, quality `82`, `< 100 KB`)
   - `bride-portrait.*` -> `800 × 1200` (`2:3`, quality `82`, `< 100 KB`)
   - `couple-primary.*` -> `1080 × 1620` (`2:3`, quality `85`, `< 180 KB`)
   - `detail-hands.*` -> `1000 × 800` (`5:4`, quality `82`, `< 80 KB`)
   - `detail-closeup.*` -> `1000 × 800` (`5:4`, quality `82`, `< 90 KB`)
   - `detail-rings.*` -> `1000 × 800` (`5:4`, quality `82`, `< 80 KB`)
2. **Run Pipeline:**
   ```powershell
   python scripts/optimize_assets.py --optimize-photos <source_dir>
   # Optional: also emit AVIF copies alongside WebP:
   python scripts/optimize_assets.py --optimize-photos <source_dir> --avif
   ```
   The script automatically:
   - Applies EXIF orientation (`ImageOps.exif_transpose`) and converts pixel data to clean RGB, stripping all camera EXIF/GPS metadata.
   - Crops and resamples using LANCZOS (`centering=(0.5, 0.25)` for portrait `2:3` frames to protect headroom, `(0.5, 0.5)` for `5:4` landscape crops).
   - Writes optimized `.webp` outputs directly to `site/assets/images/`.
3. **Update `site/js/config.js`:** Update `WEDDING_EVENT.assets.*.src`, meaningful `alt` text, and tune `objectPosition` (e.g., `'center 18%'`) after visual check in desktop/mobile views. Keep `fallbackSrc` pointing to the matching neutral SVG placeholder so broken URLs never show broken-image icons.

---

## 5. Image Loading & Graceful Error Fallback Architecture

- **Explicit Intrinsic Dimensions:** Every `<img>` keeps exact HTML `width` and `height` attributes paired with CSS `aspect-ratio` (`2 / 3` or `5 / 4`) to maintain zero layout shift (`CLS = 0.00`).
- **Eager vs Lazy Loading:**
  - Hero portrait (`#hero-photo-mask img`): `loading="eager"`, `fetchpriority="high"`, `decoding="async"` so LCP is prioritized as soon as Stage 3 begins.
  - Below-the-fold portraits (`.couple-arch-card img`, `#primary-couple-img`, `#secondary-crop-img`, `#portrait-lightbox-modal img`): `loading="lazy"`, `decoding="async"`.
- **Automatic Fallback Handling (`site/js/hydrate.js` & `site/js/interactions.js`):**
  - `applyImageWithFallback(img, assetConfig, defaultFallback)` attaches a one-shot `error` listener (`dataset.fallbackApplied`) before assigning `src`. If any configured photo fails to load at runtime, the image gracefully reverts to `assetConfig.fallbackSrc` (or the ratio-matched SVG placeholder) without infinite error loops.

---

## 6. Monogram & Venue Schematic Replacement Specifications

### A. Couple Monogram (`ICO-01` & `ICO-02`)
- **Overlay Animation Contract:** `motion.js` reveals `#monogram-reveal` using a clockwise `conic-gradient` CSS mask sweep (`--reveal-angle` -> `360deg` via `.is-drawing`), followed by `.monogram-stage.is-zooming`.
- **Artwork Requirements:** Provide `site/assets/icons/monogram.png` (`580 × 580`, transparent background, dark `#302E2A` / `#2A2622` artwork) or `site/assets/icons/monogram.svg` (`viewBox="0 0 580 580"`).
- **Config Wiring:** Set `WEDDING_EVENT.assets.monogramImage` in `site/js/config.js` while leaving `monogramFallback: 'assets/icons/monogram-placeholder.svg'`. Also regenerate `site/assets/icons/favicon.svg` with the couple's initials.

### B. Customizable Venue Route Schematic (`SVG-05`)
Scene 06 renders an inline `420 × 220` route illustration whose labels, path geometry, and marker positions are driven by `WEDDING_EVENT.venue.schematicRoute` in `site/js/config.js` (applied by `hydrateSchematicRoute()` in `site/js/hydrate.js`):
- `isConfigured`: Set `true` once real approach route data is entered.
- `ariaLabel`: Accessible route summary on `#scene-venue .schematic-map-wrap svg`.
- `roadPathD`: SVG `<path d="...">` string for `[data-schematic-road]` (maintains animated `stroke-dashoffset` scroll-draw).
- `originLabel` + `originPoint` (`cx`, `cy`, `labelX`, `labelY`): Updates `#schematic-origin-dot` and `#schematic-origin-label`.
- `midpointLabel` + `midpointPoint` (`cx`, `cy`, `labelX`, `labelY`): Updates `#schematic-midpoint-dot` and `#schematic-midpoint-text`.
- `destinationTitle`, `destinationSubtitle`, + `destinationPoint` (`cx`, `cy`): Updates `#schematic-dest-ring`, `#schematic-dest-dot`, `#schematic-destination-title`, and `#schematic-destination-subtitle`.

---

## 7. Intro Walking Film Specification (`VID-01`)
- **Current State (Milestone 3E-B):** `WEDDING_EVENT.assets.introFilm.enabled = true` (Stage 1 monogram transitions into Stage 2 walking film, then slides upward into Stage 3 hero reveal).
- **Stage 2 Media Files (`site/assets/film/`):**
  - `praveen-swathi-walking-film.webm`: `708 × 825`, 30 fps, `4.00s`, VP9 with alpha channel (`yuva420p`), `431,171 B` (`421.1 KiB`), audio omitted (`muted`).
  - `praveen-swathi-walking-film.mp4`: `708 × 826`, 30 fps, `4.00s`, H.264 (`yuv420p`, `+faststart`) parchment-composited fallback, `181,407 B` (`177.2 KiB`).
- **How to Drop In Future Engagement Photographs (`IMG-01`..`IMG-07`):**
  1. Stage high-resolution photographs named `hero-couple.*`, `groom-portrait.*`, `bride-portrait.*`, `couple-primary.*`, `detail-hands.*`, `detail-closeup.*`, and `detail-rings.*` in a temporary directory and run `python scripts/optimize_assets.py --optimize-photos <dir>`.
  2. Set `src` (and optional `fallbackSrc` / `objectPosition` / `alt`) for each slot in `WEDDING_EVENT.assets` inside [config.js](file:///d:/Marriage/site/js/config.js). Empty frames automatically unhide their `<img>` elements and unlock `#btn-inspect-portrait` + `#portrait-lightbox-modal` without changing layout or animation code.
