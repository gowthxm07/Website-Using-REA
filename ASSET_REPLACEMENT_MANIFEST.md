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
| `IMG-01` | `assets/images/hero-couple.webp` (+ `.jpg` fallback) | `1080 × 1620` (portrait) | `2:3` (`0.667`) | WebP (q=82–85, `< 180 KB`) | Headroom above couple's heads so `.hero-arch-mask` curved top doesn't crop faces (`object-position` tunable in `config.js`). | **Missing — User Input Required** |
| `IMG-02` | `assets/images/groom-portrait.webp` | `800 × 1200` (portrait) | `2:3` (`0.667`) | WebP (q=82, `< 100 KB`) | Full/three-quarter solo portrait of new Groom. | **Missing — User Input Required** |
| `IMG-03` | `assets/images/bride-portrait.webp` | `800 × 1200` (portrait) | `2:3` (`0.667`) | WebP (q=82, `< 100 KB`) | Full/three-quarter solo portrait of new Bride. | **Missing — User Input Required** |
| `IMG-04` | `assets/images/couple-primary.webp` | `1080 × 1620` (portrait) | `2:3` (`0.667`) | WebP (q=85, `< 180 KB`) | Reused in both Scene 03 main portrait & Lightbox Modal (eliminates reference duplication). | **Missing — User Input Required** |
| `IMG-05` | `assets/images/detail-hands.webp` | `1000 × 800` (landscape) | `5:4` (`1.250`) | WebP (q=82, `< 80 KB`) | Reused for initial `#secondary-crop-img` and `galleryCrops.hands`. | **Missing — User Input Required** |
| `IMG-06` | `assets/images/detail-closeup.webp` | `1000 × 800` (landscape) | `5:4` (`1.250`) | WebP (q=82, `< 90 KB`) | Close-up couple portrait (`Together` tab). | **Missing — User Input Required** |
| `IMG-07` | `assets/images/detail-rings.webp` | `1000 × 800` (landscape) | `5:4` (`1.250`) | WebP (q=82, `< 80 KB`) | Rings / jewelry macro (`The Rings` tab). | **Missing — User Input Required** |
| `ICO-01` | `assets/icons/monogram.png` (or `.svg`) | `580 × 580` (or vector SVG) | `1:1` (`1.000`) | Transparent PNG (`< 40 KB`) or SVG (`< 10 KB`) | Dark `#302E2A` monogram initials + botanical wreath on **transparent** background for conic-gradient mask sweep. | **Missing — User Input Required** |
| `ICO-02` | `assets/icons/favicon.svg` | Vector `64 × 64` viewBox | `1:1` | Inline/external SVG (`< 2 KB`) | Cream circle with gold border and new couple initials. | To be generated in Phase 3 |
| `VID-01` | `assets/film/couple-walk-alpha.webm` & `.mov` | `708 × 825` | `~0.858` | VP9 alpha `.webm` (`< 2.5 MB`) + HEVC alpha `.mov` (`< 3.5 MB`) | **Optional:** If unavailable for the new couple, set `WEDDING_EVENT.assets.introFilm.enabled = false` in `config.js` so Stage 1 transitions cleanly to Stage 3. | **Missing — Optional User Input** |
| `SVG-05` | Inline in `index.html` (Scene 06) | `420 × 220` viewBox | `21:11` | Inline SVG (`< 2.5 KB`) | Update station/landmark/hall nodes & labels for new venue; remove `height="auto"`. | Needs new venue route data |

---

## 3. Image Optimization & Resolution Guidelines

1. **No Upscaling of Recovered Assets:** The reference photos were already downscaled/compressed to `1080×1620`, `800×1200`, and `1000×800` inside `reference_site_raw.html`; higher-resolution originals do not exist in the deployed bundle.
2. **Optimization Pipeline for New Photos:**
   - Convert provided couple photos to **WebP** (`cwebp -q 84` or `sharp`) with optional `<picture>` fallback or modern browser-universal WebP (97%+ support; `.jpg` fallback optional if legacy support required).
   - Strip EXIF metadata (camera GPS, timestamps) for guest privacy and smaller file sizes.
   - Maintain exact `width` and `height` HTML attributes on every `<img>` so Cumulative Layout Shift (CLS) remains `0.00`.
   - Keep `fetchpriority="high"` + `decoding="async"` on `hero-couple.webp`, and `loading="lazy"` on below-the-fold portraits (`IMG-02` through `IMG-07`).
