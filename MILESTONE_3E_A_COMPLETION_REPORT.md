# Milestone 3E-A Completion Report
## Asset Optimization & Customization Preparation

**Project:** Wedding Invitation Website Reconstruction  
**Reference:** `https://kavin-vinitha-reception.vercel.app/`  
**Workspace:** `D:\Marriage` (Web root: `D:\Marriage\site`)  
**Milestone:** 3E-A — Asset Optimization & Customization Preparation  
**Commit:** `d1ef6791b3fecd0b30fa6dd30fb8e0e5a691a546` (`feat: prepare optimized wedding assets and customizable venue schematic`)  
**Status:** Completed & Validated (Stopped prior to Milestone 3E-B / 3F pending couple details and photographs)

---

## 1. Files Created and Modified

- **Created:**
  - [optimize_assets.py](file:///d:/Marriage/scripts/optimize_assets.py) — Python/Pillow asset optimization pipeline outside `site/` (so static deployment excludes build scripts) supporting `--optimize-svgs`, `--optimize-photos <source_dir>`, and `--avif`.
- **Modified:**
  - [ASSET_REPLACEMENT_MANIFEST.md](file:///d:/Marriage/ASSET_REPLACEMENT_MANIFEST.md) — Updated replacement status and added inventory/before-after table, Pillow CLI pipeline guide, loading & fallback architecture, monogram/schematic contracts, and intro film specs.
  - [config.js](file:///d:/Marriage/site/js/config.js) — Added `assets.monogramFallback`, `fallbackSrc` on all 7 portrait/crop slots, target asset path comments, and `venue.schematicRoute` (`isConfigured: false`, labels, `roadPathD`, and coordinate objects).
  - [hydrate.js](file:///d:/Marriage/site/js/hydrate.js) — Added exported `applyImageWithFallback()` and `resolveGoogleMapsUrl()`, plus `hydrateMonogram()` (preload + fallback + accessible label) and `hydrateSchematicRoute()` (hydrating `.schematic-map-canvas`, `[data-schematic-road]`, `#schematic-origin-dot`, `#schematic-origin-text`, `#schematic-midpoint-dot`, `#schematic-midpoint-text`, `#schematic-dest-halo`, `#schematic-dest-pin`, and label `data-bind` spans).
  - [interactions.js](file:///d:/Marriage/site/js/interactions.js) — Updated `switchEditorialCrop()` to apply crop images via `applyImageWithFallback(..., 'assets/images/placeholder-5x4.svg')`.
  - [index.html](file:///d:/Marriage/site/index.html) — Added `loading="eager"` on `#hero-photo-mask img` (paired with `fetchpriority="high"`), `loading="lazy" decoding="async"` on `#portrait-lightbox-modal img`, and `data-schematic-road` / `#schematic-*` attributes on the Scene 06 schematic `<svg>`.
  - Optimized SVG assets in `site/assets/icons/` and `site/assets/images/`.

---

## 2. Asset Audit & SVG Optimization Summary

Executed via `python d:\Marriage\scripts\optimize_assets.py --optimize-svgs`:

| File | Format | ViewBox | Before | After | Reduction | Usage & Replaceability |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `site/assets/icons/favicon.svg` | SVG | `0 0 64 64` | 423 B | 396 B | -27 B (6.4%) | Page icon; replace with couple monogram badge |
| `site/assets/icons/monogram-placeholder.svg` | SVG | `0 0 580 580` | 749 B | 737 B | -12 B (1.6%) | Monogram fallback & placeholder (`ICO-01`) |
| `site/assets/images/placeholder-2x3.svg` | SVG | `0 0 800 1200` | 795 B | 777 B | -18 B (2.3%) | Fallback & placeholder for `IMG-01`..`IMG-04` |
| `site/assets/images/placeholder-5x4.svg` | SVG | `0 0 1000 800` | 613 B | 598 B | -15 B (2.4%) | Fallback & placeholder for `IMG-05`..`IMG-07` |

*(Note: Inline decorative SVGs in `index.html`, cotton-paper SVG noise texture, and Google Fonts remain functional/decorative. Walking film overlays remain disabled via `WEDDING_EVENT.assets.introFilm.enabled = false`.)*

---

## 3. Image Optimization Pipeline & Loading Strategy

- **Conversion Tooling:** Verified **Pillow 11.3.0** with native WebP (`True`) and AVIF (`True`) encoders. `scripts/optimize_assets.py` reads source `.jpg`/`.jpeg`/`.png`/`.webp` files by slot stem (`hero-couple`, `groom-portrait`, `bride-portrait`, `couple-primary`, `detail-hands`, `detail-closeup`, `detail-rings`), applies `ImageOps.exif_transpose()`, converts to clean RGB (stripping EXIF/GPS metadata), center-crops with LANCZOS resampling (`(0.5, 0.25)` headroom bias for portrait `2:3` frames, `(0.5, 0.5)` for `5:4` detail frames), and writes `.webp` (and optional `--avif`) outputs into `site/assets/images/`.
- **Loading & Fallback Architecture:**
  - `#hero-photo-mask img`: `loading="eager"`, `fetchpriority="high"`, `decoding="async"`, `width="1080" height="1620"`.
  - Below-the-fold images (`.person-portrait`, `#couple-primary-img`, `#secondary-crop-img`, `#portrait-lightbox-modal img`): `loading="lazy"` with explicit HTML `width`/`height`.
  - `applyImageWithFallback()` binds a one-shot `error` handler (`dataset.fallbackBound` / `dataset.fallbackApplied`) so any missing image path reverts once to `assetConfig.fallbackSrc`.

---

## 4. Customizable Venue Schematic & Monogram Replacement Guide

- **Venue Schematic (`WEDDING_EVENT.venue.schematicRoute`):**
  - Update `isConfigured: true`, `ariaLabel`, `originLabel`, `midpointLabel`, `destinationTitle`, `destinationSubtitle`, `roadPathD`, `originPoint`, `midpointPoint`, and `destinationPoint` in `site/js/config.js`.
  - `hydrateSchematicRoute()` updates both static text nodes and SVG coordinates while preserving the GSAP scroll-scrubbed `strokeDashoffset` reveal on `[data-schematic-road]`.
- **Monogram Replacement:**
  - Place the couple's `580 × 580` transparent dark-ink artwork (`monogram.png` or `monogram.svg`) in `site/assets/icons/` and update `WEDDING_EVENT.assets.monogramImage` in `site/js/config.js`.
  - `hydrateMonogram()` preloads `monogramImage` and sets CSS custom property `--monogram-image`, falling back cleanly to `monogramFallback` on error while preserving `.is-drawing` conic-gradient mask animation.
  - Update `site/assets/icons/favicon.svg` to match the couple's initials.

---

## 5. Verification Results

All checks ran against commit-ready code via local HTTP (`127.0.0.1:4178`) and Chrome DevTools MCP:

- **Static & CLI Validation:**
  - `node --check` passed on all 8 modules (`calendar.js`, `config.js`, `countdown.js`, `hydrate.js`, `interactions.js`, `main.js`, `motion.js`, `navigation.js`).
  - ESM import check confirmed `WEDDING_EVENT` keys (`couple,event,calendar,copy,venue,families,assets`).
  - `python scripts/optimize_assets.py --help` and `--optimize-svgs` exited `0`.
- **Desktop (`1280 × 900`):**
  - 8 scenes rendered (`scrollWidth: 1265`, `innerWidth: 1280`, zero horizontal overflow).
  - `ScrollTrigger.getAll().length === 18`; Stage 1 monogram revealed via `.is-drawing` cleanly and transitioned to Stage 3 hero.
  - All 6 rendered `<img>` elements reported `complete === true` and `naturalWidth > 0` (`brokenImgsCount === 0`) after scrolling through lazy sections.
  - Scene 06 schematic road draw scrubbed from `strokeDashoffset: 373.75px` down to `0px`; `[aria-disabled="true"]` Maps guard and Calendar `.ics` guard displayed luxury toasts cleanly; Tamil accordion (`#btn-scene2-tamil`), Lightbox modal (`#portrait-lightbox-modal` + Escape), and all 3 editorial crop tabs (`hands`, `closeup`, `rings`) switched cleanly.
  - Direct test of `applyImageWithFallback()` against a missing URL triggered the expected fallback (`dataset.fallbackApplied === "true"`, `src: "assets/images/placeholder-2x3.svg"`).
  - *Note:* In our initial desktop pass before updating selector checks, Chrome DevTools logged 1 informational issue (`Lazy-loaded images should have explicit dimensions`) for hidden modal image; on our clean mobile verification reload, console output was zero messages (`<no console messages found>`) and all 29 HTTP requests returned `200`.
- **Reduced Motion (`prefers-reduced-motion: reduce`):**
  - Overlays skipped immediately (`introDoneImmediately: true`, `filmHidden: true`); all `19` `.reveal-item` elements rendered immediately visible (`invisibleRevealsCount: 0`).
- **Mobile (`390 × 844`, `mobile,touch`, `dpr=2`):**
  - Zero horizontal overflow (`scrollWidth: 390`, `innerWidth: 390`).
  - `ScrollTrigger.getAll().length === 16`; `brokenImgsCount: 0` across all 6 images.
  - Mobile drawer (`#btn-mobile-menu` / `#mobile-nav-drawer`) opened cleanly, trapped focus inside drawer, locked body overflow (`hidden`), and closed on `Escape` restoring focus to `#btn-mobile-menu`.
  - Clean mobile reload recorded 0 console messages/errors and 29/29 HTTP `200` responses.

---

## 6. Photo Optimization Pipeline Validation (`--optimize-photos` & `--avif`)

Validated [optimize_assets.py](file:///d:/Marriage/scripts/optimize_assets.py) end-to-end against 5 synthetic source photographs stored in a temporary directory (`%TEMP%\wedding_photo_pipeline_test_*`) containing camera EXIF tags (`Make`, `Model`, `Software`, `DateTime`, `Orientation` `1`/`3`/`6`/`8` — `6` tags total) and GPS IFD coordinates (`4` tags total), executed via:

```powershell
python d:\Marriage\scripts\optimize_assets.py --optimize-photos <temp_dir> --avif
```

### Input vs. Output Dimensions, Sizes & Compression

| Slot / Stem | Input File (Stored Dims, EXIF Orient.) | Target Path (`site/assets/images/`) | Output Dims (Aspect) | Input Size | WebP Size (Delta) | AVIF Size (Delta) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `IMG-01` | `hero-couple.jpg` (`2400×3600`, `Orient=3`) | `site/assets/images/hero-couple.{webp,avif}` | `1080×1620` (`0.6667`, `2:3`) | 1,506,222 B | 194,048 B (`-87.1%`) | 135,891 B (`-91.0%`) |
| `IMG-02` | `groom-portrait.jpg` (`2400×1600`, `Orient=6`) | `site/assets/images/groom-portrait.{webp,avif}` | `800×1200` (`0.6667`, `2:3`) | 634,952 B | 87,958 B (`-86.1%`) | 79,628 B (`-87.5%`) |
| `IMG-03` | *(omitted)* | `site/assets/images/bride-portrait.*` | — | — | `SKIP bride-portrait` | — |
| `IMG-04` | `couple-primary.png` (`1620×2430`, `Orient=1`) | `site/assets/images/couple-primary.{webp,avif}` | `1080×1620` (`0.6667`, `2:3`) | 40,696 B *(flat PNG)* | 169,456 B (`+316.4%`) | 117,229 B (`+188.1%`) |
| `IMG-05` | `detail-hands.jpg` (`1200×1500`, `Orient=8`) | `site/assets/images/detail-hands.{webp,avif}` | `1000×800` (`1.25`, `5:4`) | 290,413 B | 6,614 B (`-97.7%`) | 1,430 B (`-99.5%`) |
| `IMG-06` | *(omitted)* | `site/assets/images/detail-closeup.*` | — | — | `SKIP detail-closeup` | — |
| `IMG-07` | `detail-rings.webp` (`1500×1200`, `Orient=1`) | `site/assets/images/detail-rings.{webp,avif}` | `1000×800` (`1.25`, `5:4`) | 241,072 B | 70,564 B (`-70.7%`) | 60,002 B (`-75.1%`) |

*(Note: For the synthetic lossless `couple-primary.png` containing uniform flat bands and sharp synthetic stripes, lossless PNG stored more compactly than lossy `WebP q=85` / `AVIF q=71`; real camera photographs follow photographic JPEG compression ratios as seen in `IMG-01`, `IMG-02`, `IMG-05`, and `IMG-07`.)*

### Security, Geometry & Pipeline Checks

- **WebP & AVIF Support:** Both WebP (`q=82–85`) and AVIF (`q=68–71`) outputs encoded and decoded cleanly via Pillow 11.3.0.
- **EXIF & GPS Stripping:** Every generated `.webp` and `.avif` reported `exif_tag_count = 0`, `gps_tag_count = 0`, and `metadata_info_keys = []` (stripping all 6 EXIF tags and 4 GPS IFD tags present in every source image).
- **Orientation Correction & Aspect Ratio:** Pixel sampling confirmed `ImageOps.exif_transpose()` rotated `Orientation=3` (180° flip on `hero-couple.jpg`), `Orientation=6` (90° CW landscape-to-portrait rotation on `groom-portrait.jpg`), and `Orientation=8` (90° CCW portrait-to-landscape rotation on `detail-hands.jpg`) before cropping to exact `2:3` (`0.6667`) and `5:4` (`1.25`) manifest dimensions.
- **Source Invariance & Manifest Naming:** SHA-256 hashes and byte sizes of all 5 source images matched identically before and after execution (`sources_unchanged = true`), and output paths matched [ASSET_REPLACEMENT_MANIFEST.md](file:///d:/Marriage/ASSET_REPLACEMENT_MANIFEST.md). Missing stems (`bride-portrait`, `detail-closeup`) skipped cleanly.
- **Cleanup Verified:** Temporary source folder, validation runner, and all 10 generated test outputs in `site/assets/images/` were deleted after verification; `site/assets/images/` contains only `.gitkeep`, `placeholder-2x3.svg`, and `placeholder-5x4.svg`, with zero unintended changes to source code.

---

## 7. Outstanding Inputs Needed Before Milestone 3E-B / 3F

Neutral placeholders (`[TBD: ...]` and SVG wireframes) intentionally remain in place. Visual parity checks with live photographs cannot run until the following real couple materials are supplied:

1. **Couple Identity:** Groom & Bride full/short names, initials/monogram text (`G&B`), and Tamil names/greeting copy.
2. **Schedule & Calendar Metadata:** Reception date, day/weekday label, start & end times (`isoStart`, `isoEnd`, `utcStart`, `utcEnd`), `.ics` summary/details text.
3. **Venue & Route Details:** Hall name, Tamil venue line, postal address, landmark, PIN code, Google Maps query / Place ID / URL, plus Scene 06 schematic origin/midpoint landmarks and path coordinates (`venue.schematicRoute`).
4. **Families (Scene 07):** Groom's and Bride's parent/elder names and residence lines.
5. **Media Assets:**
   - 7 couple photographs (`hero-couple`, `groom-portrait`, `bride-portrait`, `couple-primary`, `detail-hands`, `detail-closeup`, `detail-rings`).
   - Transparent `580 × 580` monogram PNG/SVG artwork (`ICO-01`) and matching `favicon.svg` initials.
   - *(Optional)* Transparent walking footage (`couple-walk-alpha.webm` & `.mov`) if enabling `introFilm.enabled = true`.
