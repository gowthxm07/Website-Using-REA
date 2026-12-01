# Testing, Visual Fidelity & Acceptance Plan
## Close Visual Reconstruction — Wedding Reception Invitation

**Reference Baselines:** Desktop `1280×900` (`screenshots/desktop_*.jpg`) & Mobile `390×844` (`screenshots/mobile_*.jpg`)  
**Target:** Close visual reconstruction (matching geometry, rhythm, typography, color, image presentation, and motion timing), not merely functional similarity.

---

## 1. Visual Fidelity Comparison Strategy (Side-by-Side Parity)

During verification, run the local static server (`npx serve site/` or `python -m http.server`) and capture automated browser screenshots at **1280×900** (Desktop) and **390×844** (Mobile) after animations settle (`prefers-reduced-motion` toggled off and scroll triggers settled).

### Per-Scene Visual Comparison Matrix

| Scene | Section Dimensions & Spacing | Positioning & Alignment | Typography & Hierarchy | Image Dimensions & Cropping | Background & Decorative Elements | Animation States |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Header & Progress** | `height: 3px` track; floating pill `max-width: 1120px`, `top: 0.75rem` | Centered fixed pill; monogram left, links center, toggle right | `Manrope` `12px–13.5px` (`--text-xs`); `Cormorant` `1.02rem` couple name | `32×32px` circular monogram badge (`--color-cream`) | `rgba(248,245,238,0.88)` + `blur(14px)`, gold border `0.35` | Progress bar `0–100%`; active pill tint `rgba(197,164,109,0.20)` |
| **01. Opening** | `min-height: 100dvh`; top pad `5.75rem`; frame `max-width: 1120px` | Desktop: `1.08fr : 0.92fr`; Mobile: centered vertical stack | `h1` ~76px (`1280px`) / ~44px (`390px`); italic `&` with side rules | `2:3` arch (`max-width: 410px`), `object-position: center 18%` | Dual gold/rose radial washes + double-line stationery frame (`8px` inset) | Intro `kvDraw` -> `kv-film` -> `kvContentRise` + `openTl` + `KV` seal scrub |
| **02. Invitation** | `max-width: 760px` card; `padding: clamp(2rem, ..., 4.25rem)` | Centered reading card; plaques `1fr auto 1fr` (`>=640px`), `1fr` (`<640px`) | `h2` ~61px; Tamil `Noto Serif Tamil` `line-height: 1.85` | `2:3` portraits (`width: min(100%, 260px)`), `border-radius: 14px` | `--color-cream` section, `--color-ivory` card, gold 4-point star rule | Heading word-mask reveal; gold rule `scaleX(0.15 -> 1)` |
| **03. The Couple** | `max-width: 1120px`; gap `clamp(1.75rem, ..., 3.25rem)` | Desktop: `1.12fr : 0.88fr`; Mobile: single stack | Italic caption `--text-lg`; story quote `--text-lg` | Left `2:3` (`object-position: center 15%`); Right `5:4` (`10/8`) | `--color-ivory` section; `--color-cream` cards (`24px` / `20px` radius) | Primary image zoom `1.1->1.0`; dual-rate parallax (`±20px` vs `38->-34px`) |
| **04. Celebration** | `max-width: 760px`; showcase pad `clamp(2rem,...,4rem) 1rem` | Centered vertical interlude | `h2` `clamp(2.1rem, ..., 3.9rem)`; italic sub-quote `--color-botanical` | No raster images | `180deg` gradient `--color-ivory` -> `--color-cream`; rings SVG divider | Split-word reveal + rule expansion |
| **05. Date & Time** | `max-width: 760px`; monument card `border-radius: 26px` | Centered; countdown `4 cols` (`>=540px`), `2×2` (`<540px`) | Numeral `14` ~150px (`1280px`) / ~88px (`390px`); `tabular-nums` digits | Clock SVG `16×16` inside pill | `--color-ivory` section; `--color-cream` card; `--color-ivory` unit boxes | Numeral `14` scale `0.86->1`; unit cards stagger `0.06s` |
| **06. Venue & Map** | `max-width: 1120px`; gap `1.75rem` | Desktop: `1.05fr : 0.95fr` equal-height flex cards; Mobile: stack | Hall `h3` `--text-2xl`; Tamil pill `--font-tamil` | SVG schematic `420×220` (`21:11`), zero `height="auto"` error | `--color-cream` section; `--color-ivory` cards; `#E6DEC8` map grid | Rose road `#D9B5A8` `strokeDashoffset` scrub draw |
| **07. Families** | `max-width: 1120px`; gap `1.5rem` | Desktop (`>=720px`): 2 equal columns; Mobile: stack | Side title `--text-xl`; names `--text-lg` | No raster images | `--color-ivory` section; `--color-cream` pillar cards (`22px` radius) | Staggered card entrance `y: 24->0, stagger: 0.1` |
| **08. Calendar** | `max-width: 760px`; top border `1px solid --color-gold-line` | Centered reading stack; wrapping CTA row | Closing heading `--text-3xl`; italic botanical line `--text-lg` | `1:1` `.closing-monogram` (`clamp(120px, 16vw, 168px)`) | `--color-ivory` surface, `1px` gold top & footer dividers | IntersectionObserver `is-drawing` sweep at `threshold: 0.5` |

### Visual Acceptance Thresholds
- **Zero Horizontal Overflow:** `document.documentElement.scrollWidth <= window.innerWidth` at `320px`, `390px`, `768px`, `1280px`, and `1440px`.
- **Zero Head/Face Clipping:** Couple faces visible and well-framed in Hero arch (`2:3`), Groom/Bride plaques (`2:3`), Couple main portrait (`2:3`), `Together` crop (`5:4`), and Lightbox modal.
- **Exact Palette & Contrast:** Computed `backgroundColor`, `color`, and font families match `DESIGN_SYSTEM.md` tokens; text passes WCAG AA contrast (`>= 4.5:1` for body/buttons).
- **Zero Console Errors:** No `404` asset errors (including favicon) and no `<svg> attribute height` errors.

---

## 2. Functional, Integration & Accessibility Test Cases

| TC ID | Category | Test Procedure | Expected Result |
| :--- | :--- | :--- | :--- |
| **TC-01** | **Initial Page Loading** | Open fresh URL with throttled network (`Fast 3G`) and hard reload. | Pre-paint script sets `kv-anim kv-intro` before first paint (no FOUC behind overlay); fonts load via `preconnect`; zero 404/console errors. |
| **TC-02** | **Intro Skip & Completion** | 1) Let Stage 1 (`2.7s`) + Stage 2 film run naturally to completion.<br>2) Reload and click `#kv-intro` early.<br>3) Reload and click `Skip ›` or press `Escape`/`Enter`/`Space`. | 1) Monogram sweeps, film plays, curtain lifts (`translateY(-100%)`), hero timeline plays, `overflow` unlocks, overlays removed after `1250ms`.<br>2–3) Immediately advances cleanly without leaving `overflow: hidden` stuck on `<html>`. |
| **TC-03** | **Navigation Between Scenes** | Click every desktop nav link (`Opening`..`Calendar`) and Hero CTAs (`Reception Details`, `V.K.T. Mahal`). | Smoothly scrolls to target section with `-64px` top clearance; active pill highlights `.active` via scroll spy; progress bar reaches `100%` at bottom. |
| **TC-04** | **Mobile Navigation** | Set viewport to `390×844`. Tap hamburger `#btn-mobile-menu`, tap `04 · Celebration`, reopen and press `Escape`. | Drawer toggles `.open` and `aria-expanded="true"`; tapping a link closes drawer and scrolls to Scene 04; `Escape` closes drawer. |
| **TC-05** | **Smooth Scrolling** | Scroll with mouse wheel on desktop (`1280px`) and touch swipe on mobile (`390px`). | Desktop uses Lenis (`lerp: 0.18`); mobile touch bypasses Lenis for native inertia; ScrollTrigger scrubs remain synchronized with zero jitter. |
| **TC-06** | **Countdown Lifecycle** | Click `Live IST Clock`, `Preview “Event Ongoing”`, `Preview “Completed”`, plus mock `Date.now()` before start time (`T-5d 3h 2m 1s`). | Upcoming shows 4-column (`>=540px`) or 2×2 (`<540px`) zero-padded digits ticking every second; Ongoing & Completed hide grid and display exact lifecycle banner. |
| **TC-07** | **Timezone Correctness** | Launch browser with `TZ=America/New_York` (`UTC-05:00`) and `TZ=Asia/Tokyo` (`UTC+09:00`). | Countdown delta and `.ics` / Google Calendar timestamps resolve identically to the exact `Asia/Kolkata` (`+05:30`) instant. |
| **TC-08** | **Image Lightbox & Gallery** | Switch all 3 tabs (`Hands & Mehendi`, `Together`, `The Rings`); click `Inspect Full Portrait`; close via `Close ✕`, backdrop click, and `Escape`. | Crop image & italic caption update accurately; Lightbox displays full portrait within `92dvh` and closes via all 3 exit triggers. |
| **TC-09** | **Tamil Text Rendering** | Click `Show Original Tamil Script Summary (தமிழ்)` in Scene 02; inspect Scene 06 pill and Scene 07 family labels. | Accordion expands smoothly, button label & `aria-expanded` toggle, `ScrollTrigger.refresh()` prevents downstream offset drift, Tamil ligatures render cleanly (`Noto Serif Tamil`). |
| **TC-10** | **Google Maps** | Click `Get Directions` and `Launch Navigation →` in Scene 06. | Opens verified Google Maps URL (`target="_blank" rel="noopener noreferrer"`) pointing to the exact venue query/Place ID. |
| **TC-11** | **Copy Address** | Click `Copy Address` (`#btn-copy-venue`) with Clipboard API enabled and with `navigator.clipboard` stubbed/denied. | Both primary Clipboard API and `textarea` fallback copy exact `WEDDING_EVENT.venue.fullAddressCopyText` and show `#luxury-toast` for `4.2s`. |
| **TC-12** | **Google Calendar** | Inspect and click `Open in Google Calendar` (`#link-google-calendar`). | Opens `calendar.google.com/calendar/render?action=TEMPLATE...` with URL-encoded title, UTC `dates=...Z/...Z`, `ctz=Asia/Kolkata`, location, and details. |
| **TC-13** | **ICS Generation** | Click `Add to Calendar (.ics)` (`#btn-download-ics`) and validate downloaded file. | Downloads `.ics` containing `BEGIN:VCALENDAR`, `VERSION:2.0`, `VTIMEZONE` (`Asia/Kolkata`), `DTSTART;TZID=Asia/Kolkata`, `DTEND`, `\r\n` CRLF line endings; displays toast. |
| **TC-14** | **Responsive Behaviour** | Test widths `320px`, `390px`, `520px`, `540px`, `640px`, `720px`, `860px`, `900px`, `1280px`, `1440px`. | Every breakpoint switches cleanly per `DESIGN_SYSTEM.md`; zero horizontal scrollbar; all interactive targets `>= 44×44px` tap area. |
| **TC-15** | **Reduced-Motion Accessibility** | Emulate `prefers-reduced-motion: reduce` in DevTools. | `.kv-intro` & `.kv-film` skipped immediately; all `.reveal-item` visible at `opacity: 1`; Lenis & GSAP timelines disabled; `.kv-monogram` visible without conic mask. |
| **TC-16** | **Refresh & Direct URL Access** | 1) Load `/?to=Priya+%26+Karthik#scene-venue`.<br>2) Load `/?guest=<script>alert(1)</script>`.<br>3) Refresh page mid-scroll. | 1) Guest banner shows `Priya & Karthik` safely and page lands at `#scene-venue` after intro.<br>2) Script tag renders harmlessly as plain text (`textContent`), zero XSS.<br>3) No broken layout or frozen overlay on refresh. |
