# Development Roadmap, GitHub Workflow & Deployment Strategy
## Close Visual Reconstruction — Wedding Reception Invitation

**Output Target:** `D:\Marriage\site\`  
**Phase Status:** Planning Blueprint (Implementation starts ONLY after user approval of Phase 2 and supply of couple inputs)

---

## 1. Recommended Implementation Order & Complexity Estimates

| Phase | Milestone Title | Scope & Deliverables | Complexity | Est. Effort | Dependencies |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **3A** | **Repository & Scaffolding Setup** | Initialize Git repo, `.gitignore`, `site/` directory layout, `vercel.json`, `favicon.svg`, `js/config.js` (`WEDDING_EVENT` schema), CSS token & base layers (`tokens.css`, `base.css`, `layout.css`). | **Low** | 1–2 hrs | Approved Phase 2 plan |
| **3B** | **Static Shell & Core Scenes (01–08) Markup + CSS** | Build semantic `site/index.html`, `css/global-overlays.css`, `css/scenes.css`, and `js/hydrate.js` so all 8 scenes render statically with exact layout, typography, paper grain, and responsive breakpoints (with placeholder or supplied media). | **Medium** | 3–4 hrs | 3A + Couple Details |
| **3C** | **Global Overlays & Interactive Logic** | Implement `js/interactions.js`, `js/countdown.js`, `js/calendar.js`, and `js/navigation.js` (Tamil accordion, 3-tab crop switcher, Lightbox, Toast, Clipboard, IST countdown state machine, `.ics` & Google Calendar, `?to=` guest banner, mobile drawer, scroll spy). | **Medium** | 2–3 hrs | 3B |
| **3D** | **Motion Choreography & Opening Sequence** | Implement `css/motion.css`, inline pre-paint script, and `js/motion.js` (`kvDraw` monogram intro, optional walking film overlay, Lenis 1.1.18 + GSAP 3.12.5 ScrollTrigger timelines, word-mask heading splitter, 3D card tilt, reduced-motion safeguards). | **High** | 3–4 hrs | 3B, 3C, Monogram & Film assets |
| **3E** | **Asset Optimization & Schematic Map Customization** | Convert couple photos to WebP (`hero`, `groom`, `bride`, `couplePrimary`, 3 detail crops), update `objectPosition` framing, customize Scene 06 route schematic SVG (`width="100%"`, zero `height="auto"`), strip EXIF. | **Medium** | 1.5–2 hrs | Couple photos & venue landmarks |
| **3F** | **QA, Visual Fidelity Audit & Deployment** | Run full 16-point `TESTING_AND_ACCEPTANCE_PLAN.md` at `1280×900` and `390×844`, compare screenshots side-by-side against `screenshots/`, verify zero console errors, tag release, and deploy `site/` to Vercel. | **Medium** | 2–3 hrs | 3A–3E complete |

---

## 2. GitHub & Milestone Workflow (Strict Gate Policy)

**Golden Rules:**
- **Never deploy incomplete work.** Vercel production deployment occurs **only in Milestone 3F** after full local validation passes.
- **Keep Phase 1 & 2 artifacts clean:** Configure `.gitignore` or deploy strictly from `site/` root directory on Vercel so `reference_site_raw.html`, `extracted/`, `screenshots/`, and planning `.md` files stay out of the public web root.
- **Every milestone follows a 4-step gate:**
  1. **Implement** milestone scope cleanly.
  2. **Test locally** via local HTTP server + DevTools/Playwright verification.
  3. **Write a concise Milestone Completion Report** (files changed, test results, known gaps).
  4. **Commit to Git** with semantic commit messages only after local tests pass.

### Planned Commit Sequence
1. `chore(init): initialize project structure, design tokens, and WEDDING_EVENT config schema` *(Milestone 3A)*
2. `feat(scenes): build semantic HTML5 shell, responsive CSS layout, and DOM hydration for scenes 01-08` *(Milestone 3B)*
3. `feat(interactions): implement IST countdown, RFC 5545 .ics calendar, Tamil toggle, lightbox, and nav` *(Milestone 3C)*
4. `feat(motion): add 3-stage monogram/film intro, Lenis smooth scroll, GSAP ScrollTrigger, and 3D tilt` *(Milestone 3D)*
5. `feat(assets): integrate optimized WebP couple photography, monogram crest, and venue route schematic` *(Milestone 3E)*
6. `test(qa): verify 1280px/390px visual fidelity, accessibility, and deploy validated site to Vercel` *(Milestone 3F)*

---

## 3. Vercel Deployment Configuration Blueprint (`site/vercel.json`)

When deploying `site/` as the Vercel Root Directory:
- **Build Command:** None (Static HTML/CSS/ES Modules)
- **Output Directory:** `.` (inside `site/`)
- **Recommended `vercel.json` Headers:**
  - Cache `assets/images/*`, `assets/film/*`, `assets/icons/*` with `Cache-Control: public, max-age=31536000, immutable` (if filenames are versioned on updates) or `max-age=86400`.
  - Ensure `index.html` uses `Cache-Control: public, max-age=0, must-revalidate` so guest link updates reflect immediately.
  - Set security headers (`X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`).

---

## 4. Pre-Phase 3 Readiness Gate (Inputs Required From User)

Before executing Milestone 3A/3B, confirm or supply:
1. **Couple Identity:** Groom full/short name, Bride full/short name, Monogram initials, Tamil spellings.
2. **Schedule:** Reception date, day of week, start/end time (IST).
3. **Venue:** Hall name (English & Tamil), street/landmark, city, PIN code, Google Maps link / Place ID, and schematic route labels.
4. **Families:** Groom's parents & hometown; Bride's parents & hometown.
5. **Visual Assets:** 7 photographs (matching `2:3` and `5:4` specs in `ASSET_REPLACEMENT_MANIFEST.md`), transparent `1:1` monogram artwork, and optional walking film (`WebM`/`MOV`) or instruction to disable `introFilm`.
6. **GitHub Repository URL / Vercel Project Preference** (when ready for Milestone 3F).
