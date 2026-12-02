# Walking-Film Intro Redesign Report

**Project:** `D:\Marriage` — Praveen & Swathi Wedding Invitation Website  
**Scope:** Ground-up visual and animation rebuild of the Stage 2 walking-film overlay (`site/assets/film/praveen-swathi-walking-film.webm` and `site/assets/film/praveen-swathi-walking-film.mp4`) and responsive `<video>` box sizing (`site/css/global-overlays.css`).  
**Baseline Preserved:** No changes were made to earlier commit `0e231ddaf519122df2c225e62d46aa804c5d944a`, copy, monogram artwork, blank photo slots, countdown, calendar, venue schematic, or Milestone 3F scope.

---

## 1. Why the Previous Implementation Failed

1. **Wrong visual language:** The previous Stage 2 video rendered a semi-realistic illustrated couple in wedding attire with garment details/borders over a plain white background, departing from the reference site's restrained dark editorial silhouette aesthetic.
2. **Stiff anatomy and gait:** The prior figure relied on frontal geometry and rigid capsule-like legs without knee flexion, heel-toe weight transfer, or cohesive hand-holding inverse kinematics.
3. **Framing and integration gaps:** It lacked the warm radial ivory/parchment integration, fine paper grain texture, static champagne-gold double arch, soft foot contact shadows, and drifting ambient highlights seen in `https://kavin-vinitha-reception.vercel.app/` (`kv-couple-walk-alpha.webm`), and mobile viewports distorted the `<video>` container aspect ratio when constrained by viewport width/height.

---

## 2. Reference Findings & Visual Design

Inspection of the live reference (`https://kavin-vinitha-reception.vercel.app/`, `kv-couple-walk-alpha.webm`) established:

- **Format & timing:** `4.00s` duration, `708×825` portrait aspect (`0.8582`).
- **Motion silhouette:** Subtle scale/step expansion across the 4-second sequence inside a softly framed portrait canvas (`minX: 156 -> 26`, `maxX: 616 -> 686`, `w: 460 -> 660`, `h: 712 -> 786`).
- **Aesthetic:** Minimalist dark-charcoal silhouettes (`#262320` / `#2D2926`), centered hand-in-hand three-quarter silhouette stance, warm alabaster radial backdrop (`#FFFBF1 -> #F8F5EE -> #F1EBDD`), delicate static double champagne-gold arch (`#BA9C6C`), fine paper grain, grounded foot shadows, and gentle drifting gold particles.

---

## 3. Silhouette Art & Biomechanical Walking System

Instead of reusing or recoloring the rejected video, the sequence was rebuilt procedurally in Python (`NumPy`, `Pillow`, and `imageio_ffmpeg` FFmpeg):

1. **Continuous Cubic/Quadratic Bezier Silhouettes (`3×` Supersampled):**
   - Rendered at `2124×2475` and downsampled via `LANCZOS` to `708×825` for smooth anti-aliased editorial edges.
   - Sculpted organic S-curve waist-to-gown contours, tapered footwear counters, and rounded fingertips in dark charcoal tones (`#262320` / `#2D2926`).
2. **Zero-Slip Biomechanical Gait & 2-Bone IK:**
   - Periodic `1.35`-cycle walk (~3 slow steps over `4.00s` at `30 fps`, `S = 0.56` stance / `0.44` swing phase) with zero ground foot-slip.
   - Analytical 2-bone leg inverse kinematics (`g_thigh = 362`, `g_shin = 360`, hip height `746`) combined with double-frequency `cos(4π * phase)` vertical hip bob (peaking at mid-stance so the standing leg remains straight and poised while the swing leg bends naturally).
   - Shared inner clasped-hand arm IK (`b_el_l`, `bend_sign = +1`) keeping the couple's inner hands cleanly connected across every stride phase without detachment or overlap artifacts.
3. **Compositing, Atmospheric Grain & Halo Elimination:**
   - Eliminated dark RGBA `GaussianBlur` halo artifacts by computing radial parchment luminance analytically in float32 (`#FFFBF1 -> #F8F5EE -> #F1EBDD`) and pre-filling `RGBA` overlay buffers with foreground RGB at `alpha = 0` prior to anti-aliased alpha feathering.
   - Layered static double champagne-gold arch (`#BA9C6C`), dynamic foot-weight contact shadows, fine paper grain, and 18 drifting gold particles.

---

## 4. Exported Video & Preview Specifications

| Asset | Purpose | Codec / Pixel Format | Dimensions (Aspect) | Frame Rate / Duration | File Size | Audio |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `site/assets/film/praveen-swathi-walking-film.webm` | Primary web overlay | VP9 (`libvpx-vp9`, `yuva420p` alpha) | `708×825` (`0.8582`) | `30 fps` / `4.00s` | `544,556 B` | Muted (none) |
| `site/assets/film/praveen-swathi-walking-film.mp4` | H.264 fallback | H.264 (`libx264`, `yuv420p`, `+faststart`) | `708×826` (`0.8571`) | `30 fps` / `4.00s` | `179,419 B` | Muted (none) |

### Review Artifacts (Preserved Outside Workspace Repo)

- **Contact Sheet (12 frames: indices `[0, 11, 22, 32, 43, 54, 65, 76, 87, 97, 108, 119]`):**  
  `C:\Users\gowth\.gemini\antigravity\brain\239379b6-ead0-4fdf-93ca-65ae1c532bf1\scratch\walk_preview\contact_sheet_preview.png`
- **Preview Videos (identical byte payloads):**  
  - `C:\Users\gowth\.gemini\antigravity\brain\239379b6-ead0-4fdf-93ca-65ae1c532bf1\scratch\walk_preview\preview-walking-film.webm` (`544,556 B`)  
  - `C:\Users\gowth\.gemini\antigravity\brain\239379b6-ead0-4fdf-93ca-65ae1c532bf1\scratch\walk_preview\preview-walking-film.mp4` (`179,419 B`)

---

## 5. Responsive Overlay Integration Fix

In `site/css/global-overlays.css`, `.kv-film-overlay video` previously allowed asymmetric width/height bounds to distort the `<video>` element box on narrow mobile viewports. It was updated to enforce explicit aspect-ratio preservation:

```css
.kv-film-overlay video {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  width: min(86vw, 395px, 48.06vh);
  height: auto;
  aspect-ratio: 708 / 825;
  object-fit: contain;
  display: block;
  background: transparent;
}
```

---

## 6. Verification Matrix (Post-Fix Live HTTP Server `http://127.0.0.1:4180/`)

| Verification Check | Viewport / Condition | Observed Result |
| :--- | :--- | :--- |
| **Desktop Natural Sequence (Stage 1 -> Stage 2 -> Stage 3)** | `1280×900`, `prefers-reduced-motion: no-preference` | Loaded `praveen-swathi-walking-film.webm` (`708×825`, `4s`); computed box `395px × 460.275px` (`395×460`, ratio `0.8582`); `__kvIntroDone: true`; `#kv-intro` & `#kv-film` removed cleanly; `scrollWidth: 1265` (`<= innerWidth: 1280`, no overflow); `ScrollTrigger.getAll().length === 18`; 0 console errors; all 26 network requests HTTP `200`/`304`. |
| **Mobile Natural Sequence** | `390×844` (`mobile, touch`) | `introCompletedNaturally: true`; computed box `335.737px × 391.212px` (`336×391`, ratio `0.8582`); `scrollWidth: 390` (`innerWidth: 390`, `hasOverflow: false`); `ScrollTrigger.getAll().length === 16`; 0 console messages. |
| **Skip Control Interaction** | `1280×900` (Stage 2 active) | Clicking `#kv-film-skip` immediately added `.is-leaving` (`filmHasLeavingClass: true`) and completed transition (`introDoneAfterSkipClick: true`). *(Checked prior to final CSS width/aspect adjustment; same `#kv-film-skip` control & JS path.)* |
| **Reduced Motion Preference** | `1280×900`, `prefers-reduced-motion: reduce` | Stage 1 and Stage 2 bypassed (`introRemoved: true`, `filmRemoved: true`, `introDone: true`); all 19 `.reveal-item` elements visible (`invisibleRevealsCount: 0`). |
| **Playback-Failure Fallback** | `1280×900` (`HTMLMediaElement.prototype.play` rejected + `'error'` event on `#kv-film-video`) | Graceful recovery (`simulatedErrorTriggered: true`, `introDone: true`, `elapsedMs: 301`), `#kv-film` and `#kv-intro` removed cleanly, hero visible (`opacity: "1"`). |
| **Visual Inspection (Contact Sheet & Stills)** | 12-tile contact sheet + keyframe stills (`0011`, `0054`, `0097`) + Desktop Hero capture | Verified dark charcoal silhouettes, connected clasped hands across all 12 frames, zero foot clipping, warm radial parchment blending, static double arch, subtle particles, and clean Hero reveal after intro. |

---

## 7. Known Constraints & Next Action

- **Scope boundary:** Only the walking-film media files, responsive `<video>` box CSS, and this report were modified in this fix.
- **Manual review gate:** Ready for manual inspection of `preview-walking-film.webm` / `.mp4`, `contact_sheet_preview.png`, and `WALKING_FILM_REDESIGN_REPORT.md` prior to any Milestone 3F work.
