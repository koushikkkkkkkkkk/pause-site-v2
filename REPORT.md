## run 1 — 2026-12-17 (~12m)

did:
- Initialized `pau5e-v2/` workspace with `AGENTS.md` (including Dec 17 founder overrides: §2 locked copy, pitch form carried over, Instagram present / LinkedIn & YouTube omitted for now, dark+red bold in-your-face aesthetic, zero weird gradients / no boring or small fonts, Vercel hosting).
- **T1 (Gallery Longlist):** Scraped `minimal.gallery`, `siteinspire`, `godly/recent.design`, `land-book`, `onepagelove`, `httpster`, `lapa.ninja`; captured **30 live site full-page screenshots** + `.meta.json` telemetry into `refs/gallery/` and ranked them in `refs/SHORTLIST.md` with top-8 recommendations.
- **T2 (Heritage Vault):** Installed/ran `internetarchive` via `uv`, downloaded **15 public-domain Archive.org items** (SMPTE/Technicolor countdown leaders, title cards, Prelinger workshop/industry clips) into `assets/ia/`, recorded every license/creator/URL in `assets/ia/SOURCES.md`, and built `assets/ia/contact-sheet.html`.
- **T3 (Type Trios):** Downloaded 9 bold Fontshare & Google font families (`.woff2` local binaries, zero third-party requests) into `fonts/` with `fonts/SOURCES.md` and built `candidates/type-1.html`, `candidates/type-2.html`, `candidates/type-3.html` rendering locked hero copy at 3 sizes (poster, mid, 390px phone).
- **T4 (Palettes):** Built `candidates/palette-1.html` (Film Leader Dark `#141311/#F3EDE2/#E03426`), `candidates/palette-2.html` (Warm Bone + Carbon + Oxblood `#EFE7DA/#12100E/#B81D13`), and `candidates/palette-3.html` (Pitch Obsidian + Alert Red `#0E0D0D/#EBE5DC/#FF2D20`) — all zero-gradient, including full dark WORK section variants.
- **T5 (Signature Interactions):** Built `candidates/interaction-1.html` (Spacebar/button Pause Freeze + 24fps timecode halt + `PAUSED — good work starts with a pause` film slate), `candidates/interaction-2.html` (`MORE. FASTER. LOUDER.` noise-to-pause split gate), and `candidates/interaction-3.html` (16mm 3-2-1 leader countdown + sprocket rail + frame stepper).
- **T6 Skeleton & Vercel Pitch Backend:** Pre-built `tokens.css`, `index.html` skeleton, `vercel.json`, `api/submit-brief.js` (updated for v2 services & Google Form entry IDs), and `candidates/INDEX.html` review board.
- Verified all 11 candidate/contact-sheet HTML pages at `1440px` and `390px` in headless Chromium: 0 console errors, 0 horizontal overflow, and verified Spacebar pause toggle in `interaction-1.html`.

options awaiting human:
- **Decision Board:** `candidates/INDEX.html`
- **T1 Reference Cut (30 → 10):** `refs/SHORTLIST.md` + `refs/gallery/`
- **T3 Type Trio (pick 1):** `candidates/type-1.html` (Clash Display + General Sans + Space Mono) · `candidates/type-2.html` (Syne + Switzer + JetBrains Mono) · `candidates/type-3.html` (Cabinet Grotesk + Satoshi + IBM Plex Mono)
- **T4 Palette (pick 1):** `candidates/palette-1.html` · `candidates/palette-2.html` · `candidates/palette-3.html`
- **T5 Signature Interaction (pick 1):** `candidates/interaction-1.html` · `candidates/interaction-2.html` · `candidates/interaction-3.html`

blocked:
- 3 individual reference sites timed out or failed DNS (`culture.doberman.co`, `isslander.com`, `independentphotographyfestival.com`) during T1; routed around cleanly using the remaining pool to hit 30/30 live captures.
- A1 Gallery MCP is not yet connected; T1 ran cleanly via the 7 public galleries.

next:
- **T6:** Assemble final single-file `index.html` + `tokens.css` + carried-over pitch form wired to `api/submit-brief.js` once Tier B-2 picks arrive.
- **T7:** Full-section 390px + 1440px screenshot QA into `qa/`, character-by-character §2 copy verification, and anti-goal audit.
- **T8:** Produce `DEPLOY.md` for Vercel staging + `pau5e.in` production flip.

human checklist:
1. Open `candidates/INDEX.html` in your browser and pick **1 Type Trio**, **1 Palette**, and **1 Signature Interaction** (note any tweaks like wanting the `MORE. FASTER. LOUDER.` pause section combined with spacebar pause).
2. Review `refs/SHORTLIST.md` (and `refs/gallery/`) and cut **30 → 10** keepers with one steal per keeper.
3. Share your **Instagram URL/handle** so it can be linked in the footer before T6 assembly.

## run 2 — 2026-12-17 (~6m)

did:
- Recorded founder's Tier B-2 selections:
  - **Type Trio:** **Type 01** (`Clash Display` + `General Sans` + `Space Mono`) locked.
  - **Palette:** **Palette 01 + Palette 03 fusion** (`#0E0D0D` / `#141311` obsidian-charcoal, `#F3EDE2` bone, `#E03426` / `#FF2D20` signal red, zero gradients) locked.
  - **Shortlist Cut:** Saved 8 founder-selected references and exact steals in `refs/SHORTLIST_SELECTED.md` (`typographyprinciples.obys.agency`, `cthdrl.co`, `atmos.earth`, `sanfranciscointernationalbookclub.com`, `studiofables.com/en`, `blond.cc`, `kaitamaki.com`, `ryodgie.com`).
- Rebuilt all 3 `T5` Signature Interaction candidates using locked **Type 01** + **Palette 01/03** and the Obys/Cthdrl/Atmos motion grammar:
  - `candidates/interaction-1.html` — Spacebar Pause + Cthdrl hairline marquee rail + custom `[PAUSE]` cursor pill + dropping `PAUSED — good work starts with a pause` film slate.
  - `candidates/interaction-2.html` — Atmos Scale-Dock hero (`PAU5E` shrinks & docks to top-left on scroll) + sticky thesis column + magnetic CTA.
  - `candidates/interaction-3.html` — Cthdrl × Obys dual-axis horizontal scroll reel (vertical scroll pans sideways across Hero, `MORE. FASTER. LOUDER.` pause cut, Thesis, & Slate 001; click nav jumps directly).
- Updated `candidates/INDEX.html` and verified all pages at `1440px` and `390px` in headless Chromium (`0` errors, `0` horizontal overflow, local fonts loaded, Spacebar pause verified).

options awaiting human:
- **Signature Interaction (pick 1):** `candidates/interaction-1.html` · `candidates/interaction-2.html` · `candidates/interaction-3.html` (all linked in `candidates/INDEX.html`).

blocked:
- Still awaiting founder's **Instagram URL/handle** for the footer.

next:
- **T6 → T8:** Assemble final single-file `index.html` + `tokens.css` + carried-over pitch form (`api/submit-brief.js`), capture `qa/` screenshots at 390px & 1440px, run character-by-character §2 copy & anti-goal audit, and write `DEPLOY.md` for Vercel.

human checklist:
1. Open `candidates/INDEX.html` and test the 3 rebuilt interactions (`interaction-1.html`, `interaction-2.html`, `interaction-3.html`) — pick **1** (or tell me if you want one specific combo, e.g. Interaction 3's Cthdrl sideways reel + Interaction 1's Spacebar pause).
2. Drop your **Instagram URL/handle** for the footer.

## run 3 — 2026-12-17 (~10m)

did:
- **T6 (Full Build):** Assembled `tokens.css` and `index.html` combining **Interaction 02 + Interaction 03** with **Type 01** (`Clash Display` + `General Sans` + `Space Mono`) and **Palette 01+03** (`#0E0D0D` / `#151412` / `#070606` + `#F3EDE2` + `#E03426` / `#FF2D20`, zero gradients):
  - Full-screen `PAU5E` wordmark at `scroll = 0` with **zero dim text underneath** (`visibility: hidden; opacity: 0` on `#heroStage`), smoothly shrinking and docking into the Cthdrl hairline top header on scroll as the Hero reveals.
  - `MORE. FASTER. LOUDER.` pause bars cut, Atmos sticky-headline Thesis (`01`), About (`02`), Cthdrl×Obys horizontal Services reel (`03`) with click-to-jump tabs on desktop and clean vertical stack on mobile, dark Work (`04`) with Slate 001, Rhythm (`05`), FAQ (`06`), carried-over Pitch Form synced to service buttons + `api/submit-brief.js` (`mailto:savar@pau5e.in` fallback), and Footer (`07`, unlinked `instagram`, omitted `linkedin`/`youtube`).
- **T7 (Self-QA Loop):** Verified all 11 sections at `1440px` and `390px` in headless Chromium (`qa/1440-*.png`, `qa/390-*.png`):
  - Fixed 4 visual/QA issues found during screenshot inspection: hid cursor pill at `(0,0)` before pointer movement, aligned docked `PAU5E` inside header slot so it never overlaps the marquee, tightened mobile `390px` header nav + CTA so nothing clips or wraps awkwardly, and hid `SCROLL SIDEWAYS →` hint on vertical mobile stack.
  - Final pass results: `0` console errors, `0` external requests, `0` horizontal overflow at `1440px` & `390px`, `0` missing §2 copy strings, all 3 self-hosted `.woff2` fonts loaded, and mocked `/api/submit-brief` returned `Your pitch has been recorded. Thank you.`.
- **T8 (Deploy Prep):** Created `DEPLOY.md` with Vercel deployment, `new.pau5e.in` staging test, `390px` real-phone checklist, and Dec 21 freeze checklist.

options awaiting human:
- **Section Approvals (Tier B-3):** Review `index.html` and `qa/` screenshots (`1440-*.png` / `390-*.png`).

blocked:
- **Instagram URL:** Still pending founder's Instagram link (left as plain `instagram` text in footer for now).

next:
- Wire Instagram `href` once founder provides it, run live staging test on Vercel (`DEPLOY.md`), and flip `pau5e.in` on Dec 21.

human checklist:
1. Preview `index.html` (or review `qa/1440-*.png` and `qa/390-*.png`) and flag any section tweaks.
2. Send the **Instagram URL/handle** when ready.
3. Follow `DEPLOY.md` to deploy to Vercel staging, test one real pitch submission on your phone, and flip `pau5e.in` by Dec 21.

## run 4 — 2026-12-17 (~8m)

did:
- Applied `/frontend-design`, `/animate`, `/choreograph`, and `/emil-design-eng` to strip AI-slop template chrome and rebuild motion & cursor behavior in `tokens.css` and `index.html`:
  - **De-slopped UI:** Switched to true cinema black (`#000000` + `#0d0d0c`), warm bone (`#ede6d8`), and crimson (`#df291f`); removed all `01 // SECTION` monospace eyebrow tags, boxed header cells, header marquee, single-word red headline highlight, and 4-column SaaS grid in Rhythm (replaced with editorial index rows).
  - **Fixed First Scroll-Down Animation:** Replaced linear wheel-stepped dock math with a dedicated GPU-only `.hero-mark` scaled via critically-damped lerp (`0.18` smoothing + `easeOutCubic`), paired with a single unified `clip-path: inset(0 0 100% 0)` → `inset(0)` + `24px` rise choreography (`560ms cubic-bezier(0.23, 1, 0.32, 1)`) for the Hero (`90ms` overlap for supporting copy/CTA).
  - **Replaced Text-Pill Cursor:** Restored the native cursor (`cursor: none` removed) and added `.lens-reticle` — a subtle spring-lagged `mix-blend-mode: difference` optical circle that expands (`scale(2.15)`) over interactive elements (fine-pointer + reduced-motion gated).
  - **Tactile Press Feedback:** Added `:active { transform: scale(0.97) }` (`130ms`) and explicit property-scoped CSS transitions across buttons and tabs.
- Re-ran T7 Playwright QA at `1440×900` and `390×844` (`qa/1440-*.png`, `qa/390-*.png`): `0` console errors, `0` external requests, `0` horizontal overflow, `0` missing §2 copy strings, and verified pitch form submission.

options awaiting human:
- **Live Motion & Taste Review:** Open `index.html` in a browser to test the spring-damped first scroll and `.lens-reticle`.
- **`/learn-taste` Rules Proposal:** Pending founder approval (`write all` / `write N`) before creating `DESIGN.md`.

## run 5 — 2026-12-17 (~6m)

did:
- Implemented all findings from the `/better-interface`, `/better-motion`, and `/improve-animations` audits in `tokens.css` and `index.html`:
  - **Colors (`HIGH`):** Adjusted `--red-signal` from `#df291f` (`4.47:1`) to `#eb382d` (`5.14:1` on `#000000`, `4.76:1` on `#0d0d0c`) to clear WCAG 1.4.3 AA across buttons and Slate 001.
  - **Accessibility & Layout (`HIGH`):** Added `scroll-padding-block-start: 64px` for sticky header clearance; gated `.brand-anchor` and `.header-nav` with `visibility: hidden` when undocked so Tab at `scroll = 0` skips invisible links; tightened `<= 360px` header spacing (`hdrRight: 300px` at `320px` width); wired `aria-invalid`, `aria-describedby="form-status"`, and `.focus()` onto invalid pitch form submissions; used `100dvh` on sticky hero/reel and logical `border-inline-start` on `.selected-bar`.
  - **Motion, Performance & Polish (`HIGH`/`MEDIUM`/`LOW`):** Cached `brandAnchor` geometry on init/resize so `applyDock()` never triggers forced reflow inside rAF; overlapped `.header-nav` entrance (`p > 0.78`) with `.hero-mark` fade-out (`p > 0.90`); standardized press feedback to `scale(0.96)` over `150ms var(--ease-out)` with `:not(:disabled)`; dropped hover transitions to `150ms` inside `@media (hover: hover)` + `-webkit-tap-highlight-color: transparent`; removed unused `--ease-in-out` and static `will-change`; added smooth `mouseleave` reticle shrink/fade, FAQ `<details>` reveal animation, horizontal pause-bars split drift, and `#selected-services` confirmation flash; raised `body` (`1.5`), `.hero-sub` (`1.42`), and `.about-copy` (`1.28`) line-heights.
- Re-verified in Playwright across `320×640`, `390×844`, `1440×900`, `reducedMotion: 'reduce'`, `scroll=0` Tab traversal, and mocked `/api/submit-brief` (`0` errors, `0` overflow, `0` missing §2 strings).

## run 6 — 2026-12-17 (~10m)

did:
- Evaluated `/apple-design` (applied exponential/physics-damped curve + `backdrop-filter` header depth) and `/ui-ux-pro-max` (skipped its template generator to protect locked §2 copy and custom direction).
- **Exponential First Scroll + Strict Sequential Reveal:** Switched `.hero-mark` dock to `easeInExpoBlend(t)` (`0.14 * t + 0.86 * 2^(10*(t-1))`) so initial scroll nudges gently and accelerates exponentially into the top-left corner; gated `.hero-stage` + `.hero-eye-plate` strictly until arrival (`e > 0.82 || p >= 0.92`), then rising upward cleanly (`translate3d(0, 72px, 0) -> 0`).
- **Upper Negative Space Eye Visual:** Filled the upper Hero space with the grunge halftone close-up eye (`assets/eyeani.gif` + `assets/eye-still.png` reduced-motion fallback), softly vignetted into `#000000`.
- **Camera Viewfinder Pointer:** Replaced the circle reticle with `.vf-cursor` (4 corner viewfinder brackets + `#eb382d` center focal pip, native cursor intact, spring-interpolated, fine-pointer & reduced-motion gated).
- **Typography Contrast & Decluttering:** Added `Switzer` (`font-editorial`) for editorial statements/descriptions/FAQ summaries and `IBM Plex Mono` for slate/timecode metadata while keeping `Clash Display` for monumental headlines; tightened copy widths and kept header nav strictly unnumbered (`Thesis`, `Services`, `Work`, `Pitch`).
- **Redesigned Work Stage (`#work`):** Built an interactive 16mm archival preview monitor using public-domain Internet Archive *Man With A Movie Camera* (`ChelovekskinoapparatomManWithAMovieCamera`) + *How the Eye Functions* (`HowtheEy1941`) assets with a live `HOLD SLATE` / `ROLL REEL` toggle around locked `SLATE 001` copy.
- Verified in Playwright at `1440×900` and `390×844`: `0` console errors, `0` external requests, `0` horizontal overflow, strict mid-scroll hidden hero verified (`heroVisMid: "hidden"`), `0` missing §2 strings, and mocked `/api/submit-brief` confirmed.


## run 7 — 2026-12-17 (~12m)

did:
- **Removed Copyrighted Pinterest Asset:** Deleted `assets/eyeani.gif` and `assets/eye-still.png` completely from the project.
- **Public-Domain Archive.org Eye Extractions (`assets/ia/eyes/` + `assets/ia/SOURCES.md`):** Downloaded public-domain optical/eye archival films (`0929Eyesight` from 1928, `HowtheEy1941` from Prelinger Archives 1941, and `79691p` Dziga Vertov *Kino-glaz* 1924) via `internetarchive` and processed 8 candidate clips into both **Raw 16mm** (`-raw.gif`) and **Bayer Halftone Grunge** (`-halftone.gif`, 4-tone high-contrast Bayer dither) plus static stills (`-still.png`):
  - `eye-closeup-1928` (`0929Eyesight` @ `03:43`): real 1928 close-up human eye dilating.
  - `eye-burst-1941` (`HowtheEy1941` @ `00:20`): full-frame radial halftone-burst eye illustration (set as Hero preview default).
  - `eye-iris-1928` (`0929Eyesight` @ `03:28`): contracting mechanical iris aperture on black.
  - `eye-xray-1941` (`00:54`), `eye-portrait-1941` (`00:36`), `eye-rays-1941` (`04:54`), `eye-lens-1928` (`02:22`), and `eye-kinoglaz-1924` (`02:20`).
- **Created Eye Candidate Board (`candidates/eye-board.html`):** Built an 8-card, 16-GIF side-by-side comparison board (`A · RAW 16MM` vs `B · HALFTONE GRUNGE`) with verified Archive.org source links & licenses, linked from `candidates/INDEX.html`.
- **Fixed Hero Vertical Gap (`index.html`):** Moved `.hero-eye-plate` inside `.hero-stage` so the eye stays anchored directly above the `"Creative studio — Bangalore"` eyebrow across laptop (`1440×900`, `29px` gap) and wide (`1920×1080`, `35px` gap) viewports instead of drifting into an empty void.
- **Verified in Playwright (`scratch/qa_verify.mjs`):** Checked `/` at `1920×1080`, `1440×900`, `390×844`, and `320×568` (`0` missing §2 copy strings, `0` overflow, `0` console errors, `0` external requests, strict hidden hero until `e > 0.82 || p >= 0.92`, mocked `/api/submit-brief` pass) and `candidates/eye-board.html` at `1440×900` & `390×844` (`16/16` images loaded, `0` overflow, `0` errors).

options awaiting human:
- **Pick Hero Eye (`candidates/eye-board.html`):** Choose `EYE 01`–`EYE 08` and variant `A` (Raw 16mm) or `B` (Halftone Grunge). Hero currently previews `EYE 02-B` (`eye-burst-1941-halftone.gif`).
- **MCP Decision (optional):** Direct `uv` + `internetarchive` CLI + `ffmpeg` is already working without blockers; founder can optionally wire `mcp-archiveorg` (`npx -y mcp-archiveorg`) or A1 Gallery MCP later if desired.


## run 8 — 2026-12-17 (~15m)

did:
- **Single Continuous Logo Travel (Zero Fade/Pop-In):** Removed the duplicate visual `.brand-anchor` crossfade so a single `#heroMark` `<a href="#top">` element physically scales and travels exponentially from screen center (`50vw, 50vh`) directly into the top-left header slot (`left: 48px, top: 22px` on `1920px`) with `opacity: 1` throughout.
- **Strict Post-Arrival Reveal:** Gated `.site-header::before` (top separating rule + backdrop blur), `.header-nav`, and `#heroStage` strictly on `p >= 0.995 && dockTarget >= 0.995` so the header bar line and content appear ONLY after `PAU5E` physically finishes landing in the top-left corner (`heroMarkOpacityMid: "1"`, `headerBgOpacityMid: "0"`, `heroVisMid: "hidden"` verified mid-scroll).
- **Wider Horizontal Scale (`tokens.css` + `index.html`):** Expanded `--wrap` from `1360px` to `1680px` (`--gutter: clamp(1.25rem, 3vw, 3rem)`), broadened hero `h1` (`17ch`, up to `7.2rem`), `.hero-bottom` (`1.45fr auto`), `.sticky-split`, `.about-copy` (`44ch`), `.srv-title` (`20ch`) / `.srv-desc` (`52ch`), `.work-grid` (`0.95fr 1.25fr`), `.rhythm-row` (`88px 260px 1fr`), FAQ, Contact, and Footer widths.
- **Public-Domain Vintage Eye Deck + Bayer Halftone Shuffle (`assets/ia/eyes/` + `candidates/eye-board.html` + `assets/ia/SOURCES.md`):**
  - `www.rawpixel.com` returned Cloudflare HTTP `403` security verification (not bypassed); sourced the exact matching 17th–19th c. Public Domain Mark (`pdm`) anatomical/physiognomy eye engravings directly from Wellcome Collection (`V0008055FA` T. Milton 1809, `V0009409` C. Le Brun *Eight eyes*, `V0009240` J.C. Lavater 1794), cropped 10 distinct eyes (`raw-milton-01`..`04`, `raw-milton-closed`, `raw-lebrun-01`..`04`, `raw-lavater-01`), and applied 8×8 Bayer halftone dithering onto `#000000` / `#ede6d8`.
  - Wired Hero `#heroEyeImg` to start on founder's top pick **EYE 01-B** (`eye-closeup-1928-halftone.gif`) and cycle cleanly through the 10 dithered vintage engraved eyes every `1250ms` while visible.
- **Verified in Playwright (`scratch/qa_verify.mjs`) after final edit:** `1920×1080`, `1440×900`, `390×844`, `320×568` all passed (`0` console errors, `0` external requests, `0` overflow, `0` missing §2 copy, live eye shuffle `raw-milton-01.png` -> `raw-lebrun-01.png` verified, mocked `/api/submit-brief` verified); `candidates/eye-board.html` loaded `27/27` images with `0` overflow and `0` errors.


## run 9 — 2026-12-17 (~6m)

did:
- **Full-Bleed Monumental Background Hero Eye (`index.html` + `assets/ia/eyes/`):**
  - Promoted `.hero-eye-plate` out of the text stack into a full-viewport (`position: absolute; inset: 0; width: 100%; height: 100%`) backdrop behind `.hero-stage` inside `.hero-sticky`, strictly revealed alongside Hero text and header rule only after `PAU5E` finishes docking (`eyeVisMid: "hidden"` verified mid-scroll).
  - Re-rendered all 10 Wellcome Collection vintage engraved eye crops (`raw-milton-01`..`04`, `raw-milton-closed`, `raw-lebrun-01`..`04`, `raw-lavater-01`) from `2000px` master scans into `1600×900` widescreen `8×8` Bayer halftone plates with wide border feathering so each eye fills the entire viewport background (`object-fit: cover; object-position: center 38%`) with subtle darkroom falloff (`linear-gradient(to top, rgba(0,0,0,0.94) ..., rgba(0,0,0,0.48))`) preserving headline/CTA legibility.
- **Verified in Playwright (`scratch/qa_verify.mjs`) after final edit:** `1920×1080`, `1440×900`, `390×844`, and `320×568` all cleared (`eyeFullBleed: true`, `0` overflow, `0` console errors, `0` external requests, `0` missing §2 copy, live shuffle `raw-milton-01.png` -> `raw-lebrun-01.png` confirmed, mocked `/api/submit-brief` confirmed); `candidates/eye-board.html` loaded `27/27` images cleanly.


## run 10 — 2026-12-17 (~10m)

did:
- **1-Bit Threshold Bayer Halftone Engine (`assets/ia/eyes/hero-eye-01.png`..`09.png` + `eye-closeup-1928-halftone.gif`):**
  - Replaced mid-gray smudge/wash with strict **2-color 1-bit Bayer halftone** (`#000000` + `#E0D9CC` bone dots, `dot_px=4`), darkroom shadow crush (`gamma=1.32–1.55`), and clean elliptical perimeter drop-off to pure `#000000` so every plate matches the original halftone GIF texture.
  - Filtered strictly to **direct-stare eyes looking straight at the viewer** (excluded all left/right/upward/closed glances) from CC0 Wikimedia Commons (`01_wiki_aug2024_cc0`, `02_wiki_amber_cc0`), CC0 Openverse/Flickr (`22_ov_78496f02_cc0`), Wellcome Collection `pdm` direct plates (T. Milton 1809 `FIG I–IV`, Le Brun front gaze), and Prelinger `HowtheEy1941`.
  - Centered every pupil identically at `(50%, 45%)` in `1600×900` frames for true Kubrick/Vertov match-cut continuity.
- **Upgraded Eye Shuffle Architecture (`index.html`):**
  - Mounted all 9 pre-decoded `<img class="eye-frame">` layers inside `#heroEyeStack` for `0ms` decode-free switching (`23K–46K` per plate).
  - Implemented film-editor **burst-then-hold cadence** (`135ms` 3-frame match-cut burst around locked pupil followed by `1850ms` editorial hold) + subtle rAF-damped pointer parallax (`±18px / ±12px`, zero extra listener).
- **Updated `candidates/eye-board.html`, `assets/ia/SOURCES.md`, and verified in Playwright (`scratch/qa_verify.mjs`):** `1920×1080`, `1440×900`, `390×844`, and `320×568` all passed (`eyeStackCount: 9`, `eyeBrokenInStack: []`, `eyeFullBleed: true`, `0` overflow, `0` console errors, `0` external requests, live cut `hero-eye-03.png` -> `hero-eye-09.png` confirmed); `eye-board.html` loaded `25/25` images cleanly.


## run 11 — 2026-12-17 (~12m)

did:
- **Edge-to-Edge Fade + Higher-Res `2048×1152` `2×2` Halftone Deck (`assets/ia/eyes/hero-eye-01.png` .. `08.png`):**
  - Replaced `1600×900` `4px`-dot crops (which left visible oval cutoffs on the sides) with `2048×1152` `2×2` Bayer 1-bit halftone plates generated from `2400px–7531px` unscaled Public Domain / CC0 / CC BY 4.0 originals (`rx=0.96, ry=0.94`), fading smoothly all the way across the entire Hero canvas and down to the bottom edge (`.hero-eye-plate::after` bottom scrim tuned to `0.84` with protective text shadows on `h1` & `.hero-sub`).
  - Added US $1 Bill Eye of Providence (`United States one dollar bill, reverse.jpg`, `7531×3347` PD-USGov), Pyramid banknote triangle eye (`Illuminati_triangle_eye.png`, PD, dark-void inverted & corner-cleaned), `4288×2848` Grauvision studio eye (`CC BY 4.0`), `CC0` macro eyes, `HowtheEy1941`, and `2400px` Milton 1809 copperplate — zero ShareAlike copyleft dependencies.
- **Expanded Vertical Breathing Room (`tokens.css` + `index.html`):**
  - Increased `--section-pad` to `clamp(6.5rem, 12vw, 11.5rem)`, `.pause-band` vertical padding to `clamp(7rem, 13.5vw, 12.5rem)`, `.services-header` to `clamp(5.5rem, 9.5vw, 8.5rem)`, `.reel-track` to `270vh`, `.rhythm-row` to `clamp(2rem, 3.8vw, 3rem)`, `.faq-item` padding to `2.1rem`, and `footer` padding to `clamp(6.5rem, 11.5vw, 10rem)`.
- **Updated `candidates/eye-board.html` and `assets/ia/SOURCES.md`** with all 8 high-res direct-stare sources and licenses; re-ran full Playwright QA after final edit.


## run 12 — 2026-12-18 (~8m)

did:
- **Strict `(50%, 50%)` Iris-Centered Straight-On Calibration (`hero-eye-01.png`..`08.png` + `index.html`):**
  - Replaced three-quarter/angled eye (`female_4k`) with 100% front-facing T. Milton 1809 `FIG II` (`hero-eye-02.png`, Wellcome `pdm`), removed edge-clamping crop drift by padding/fading out-of-bounds areas in affine transform space so every iris aligns to exact pixel `(1024, 576)` (`50.0% X, 50.0% Y`) — verified via red crosshair overlay across all 8 plates (`$1 Bill Providence`, `Milton II`, `Flickr CC0`, `Blue Macro CC0`, `Amber Macro CC0`, `Triangle Currency`, `HowtheEy1941`, `Milton I`).
  - Set `.hero-eye-plate .eye-frame` `object-position: 50% 50%` across desktop and mobile so the iris stays locked to the exact center of the Hero section at every viewport.
  - Updated `candidates/eye-board.html` and `assets/ia/SOURCES.md` (`100%` Public Domain & CC0 across the entire Hero deck) and ran full Playwright QA.


## run 13 — 2026-12-18 (~6m)

did:
- **Left-Click Eye Cycling (Zero Random Timer Jitter):** Removed automatic background `setTimeout` shuffling; added `#top` click listener (ignoring interactive links/buttons/inputs) so each left click in the Hero cleanly advances to the next `(50%, 50%)` centered eye plate (`hero-eye-03.png?v=20261218` -> `hero-eye-01.png?v=20261218` -> ...).
- **Dimmer Background Exposure & Exact 30px All-Edge Black Fade:** Updated `.hero-eye-plate .eye-frame` to `brightness(0.72) contrast(1.06)` and `.hero-eye-plate::after` to fade all four borders uniformly (`30px` inward to pure `#000000` on left, right, top, and bottom) across every image and viewport, plus added `?v=20261218` cache-busting params in `index.html` and `candidates/eye-board.html`.
- **Verified in Playwright (`scratch/qa_verify.mjs`) after final edit:** `1920×1080`, `1440×900`, `390×844`, and `320×568` all passed (`eyeBeforeClickSrc: hero-eye-03.png?v=20261218`, `eyeShuffledSrc` after left click: `hero-eye-01.png?v=20261218`, `0` overflow, `0` console errors, `0` external requests, `24/24` images on `eye-board.html`).


## run 14 — 2026-12-18 (~10m)

did:
- **Replaced Trapezoid Triangle Cutout (`hero-eye-06.png`):** Replaced the trapezoid `Illuminati_triangle_eye` cutout with a full-frame `4080×3060` CC0 macro brown eye (`A_human_male_brown_eye.jpg` from Wikimedia Commons, centered mathematically to `(50%, 50%)` via crosshair check and rendered as a `2048×1152` `2×2` 1-bit Bayer halftone plate).
- **100% Fade-to-Black All-Edge Vignette:** Upgraded `.hero-eye-plate::after` with `box-shadow: inset 0 0 110px 44px #000000` paired with directional edge fades (`0%` pure `#000000` across top `5%`, bottom `7%`, and left/right `11%`) so all four borders dissolve cleanly into pure `#000000` on every image and viewport.
- **Click Lens Pull-In & Cinema Breath Zoom:** Added `@keyframes eyeLensIn` (`scale(1.07) -> scale(1)` over `560ms var(--ease-out)` on each left click) and `.hero-eye-zoom` `@keyframes eyeBreathe` (`scale(1) -> scale(1.045)` over `14s`), both disabled cleanly under `prefers-reduced-motion: reduce`.
- **Verified in Playwright (`scratch/qa_verify.mjs`) after final edit** and bumped cache-buster `?v=20261218b`.


## run 15 — 2026-12-18 (~8m)

did:
- **Smooth Fluid Continuous Logo Dock (Fixed Corner Jitter):**
  - Added GPU compositor layer hints (`will-change: transform; backface-visibility: hidden`) on `#heroMark` and cached `startHalfW` / `startHalfH` in `cacheDockGeometry()` so `translate3d(...) scale(...)` runs cleanly with zero `calc(-50% + ...)` string mix.
  - Replaced the steep cliff `easeInExpoBlend` (`6.1×` impact velocity + `0.002` snap jump) with C²-smooth `easeDockCurve(t)` (`s = t^1.85; s*s*(3 - 2*s)`), yielding a gentle start, fast mid-sweep, and zero-velocity corner arrival with tightened `0.0001` convergence threshold (`arrived = p >= 0.985 && dockTarget >= 0.99`).
- **Removed Dollar/Triangle Eye (`hero-eye-01.png?v=20261218c`):** Replaced the US $1 dollar pyramid eye with a `2428×2257` Public Domain human eye showing a standing silhouette reflection inside the centered pupil (`Green (51630371173).jpg`), leaving 8 normal human & archival eyes with zero triangles.
- **Updated `candidates/eye-board.html` and `assets/ia/SOURCES.md`**, and ran full Playwright QA (`scratch/qa_verify.mjs`) across all viewports.


## run 16 — 2026-12-18 (~10m)

did:
- **Layout, Typography, UI Polish & Apple-Design Hardening (`tokens.css` + `index.html`):**
  - *Layout (`better-layout`):* Added `viewport-fit=cover` + `env(safe-area-inset-left/right)` across `.site-header`, `.wrap`, `.hero-stage`, and reduced-motion `.hero-mark`; replaced bare `fr` tracks with `minmax(0, ...)` across desktop and mobile grids; migrated desktop Services `.reel-sticky` / `.reel-strip` / `.srv-slide` from `300vw` / `100vw` / `-200vw` to scrollbar-safe percentage tracks (`width: 300%`, `calc(100% / 3)`, `min-height: 0`, `-66.6667%`) with tuned vertical padding (`clamp(2.4rem, 5vh, 4.5rem)`); increased borderless hit targets on `.header-nav a` and `.srv-tab`.
  - *Typography (`better-typography`):* Moved `-webkit-font-smoothing: antialiased` & `-moz-osx-font-smoothing: grayscale` to `html`; added crimson `::selection`, `text-wrap: balance` on `h1, h2, h3`, `text-wrap: pretty` on `p`, `font-variant-numeric: tabular-nums` on telemetry/counters/indices, `text-decoration-thickness: from-font` + `text-underline-offset: 0.22em` on prose links, `-0.025em` tracking on `h1, h2`, and tuned body line-heights (`1.46–1.55`).
  - *UI & Apple Craft (`better-ui` + `apple-design`):* Upgraded `.site-header::before` to frosted cinema glass (`rgba(8, 8, 8, 0.78)` + `backdrop-filter: blur(20px) saturate(140%)`) with `@media (prefers-reduced-transparency: reduce)` solid black fallback; added `@media (prefers-contrast: more)` token overrides in `tokens.css`; tightened `--t-press` to `100ms` with uniform `scale(0.97)` press feedback and optical asymmetric arrow padding on `.cta-btn`; added `1px solid oklch(1 0 0 / 0.1)` hairline outline on `.monitor-screen`; gated hover rules behind `@media (hover: hover)`; added `document.fonts.ready` geometry re-cache so `#heroMark` locks onto `#brandAnchor` within `0.2px` regardless of font-load timing.
- **Verified in Playwright after final edit:**
  - `scratch/qa_verify.mjs` across `1920×1080` (`left: 47.8` vs `48`), `1440×900` (`43` vs `43.2`), `390×844` (`20.1` vs `20`), and `320×568` (`19.8` vs `20`): `0` overflow, `missingLockedCopy: []`, `consoleErrors: []`, `externalRequests: []`, `24/24` images on `eye-board.html`, live Hero eye click cycle + mocked `/api/submit-brief` confirmed.
  - Extra checks: Services desktop slide 2 pan (`02 / 03`, `translate3d(-33.2107%, 0, 0)`, `s2BottomInsideSticky: true`), `prefers-reduced-motion: reduce` + `prefers-contrast: more` (`heroOpacity: 1`, `inkDimColor: rgb(198, 191, 179)`, `overflowX: false`), and `200%` root font scaling at `1280×720` (`overflowX: false`). Forced `[dir="rtl"]` at `390px` reported horizontal overflow (`scrollWidth: 10389`, English LTR build); `prefers-reduced-transparency: reduce` not separately rendered in browser.


## run 17 — 2026-12-18 (~8m)

did:
- **UI/UX Pro Max Typography Upgrade (`tokens.css`, `index.html`, `fonts/`, `candidates/type-v2.html`):**
  - Queried `ui-ux-pro-max` (`--design-system`, `--domain typography`, `--domain google-fonts`) for cinema/editorial/brutalist pairings suited to PAU5E's true-black halftone-eye direction, replacing the generic `Clash Display + Switzer + General Sans + IBM Plex Mono` stack.
  - Self-hosted SIL Open Font License 1.1 variable WOFF2 binaries into `fonts/` (`bricolage-grotesque`, `instrument-sans`, `space-mono`, `big-shoulders-display`, `archivo`, `unbounded`, `space-grotesk`), removed duplicate variable clones, and documented licenses/sources in `fonts/SOURCES.md`.
  - Applied **Bricolage Grotesque 800 (`opsz 12..96`)** (`--font-display`) + **Instrument Sans** (`--font-editorial` / `--font-text`) + **Space Mono** (`--font-mono`) live across `tokens.css` and `index.html`, eliminating `Clash Display`'s cramped word spacing (`What we make.`, `Founder films`) and sharpening editorial contrast.
  - Built side-by-side live specimen `candidates/type-v2.html` comparing the 3 UI/UX Pro Max directions (`01 Bricolage Grotesque + Instrument Sans + Space Mono` [live], `02 Big Shoulders Display + Archivo + Space Mono`, `03 Unbounded + Space Grotesk + Space Mono`).
- **Verified in Playwright after final edit:**
  - `scratch/qa_verify.mjs` across `1920×1080`, `1440×900`, `390×844`, and `320×568` all passed (`["Bricolage Grotesque","Instrument Sans","Space Mono"]`, `0` overflow, `0` console errors, `0` external requests, `missingLockedCopy: []`, `#heroMark` docked cleanly within `< 1px` on all viewports).
  - `candidates/type-v2.html` rendered all 7 webfont families (`0` broken images, `0` overflow, `0` console errors, `0` external requests).


## run 18 — 2026-12-18 (~6m)

did:
- **`design-taste-frontend-v2-experimental` Anti-Slop Cleanup (`index.html`):**
  - Fixed stale `<link rel="preload">` tags so browser preloads active `./fonts/bricolage-grotesque-1.woff2` and `./fonts/instrument-sans-1.woff2` instead of retired `clash-display`/`switzer`.
  - Removed custom cursor `.vf-cursor` HTML, CSS, and pointer cursor-bracket rAF rendering (keeping subtle optical Hero eye parallax + native accessible cursor intact).
  - Removed overlaid status pill (`IN PRODUCTION`) and overlaid slate banner from inside the Work 16:10 archival film monitor; moved locked `.slate-block` cleanly below `.monitor-screen` and dropped the redundant `ARCHIVE.ORG // PUBLIC DOMAIN REEL` credit caption.
  - Removed `"Scroll sideways"` / `"Scroll to pan"` cues and the filled `.reel-rail` progress track bar from `#services`, leaving clean tab navigation and crisp `01 / 03` telemetry.
- **`learn-taste` Extraction:** Prepared the propose-then-stop taste rule table for `DESIGN.md` (awaiting user approval before creating/writing `DESIGN.md`).
- **Verified in Playwright (`scratch/qa_verify.mjs`) after final edit:** `1920×1080`, `1440×900`, `390×844`, and `320×568` all passed (`0` overflow, `0` missing §2 copy, `0` console errors, `0` external requests).


## run 19 — 2026-12-18 (~5m)

did:
- **Approved `learn-taste` Rules Written (`DESIGN.md`, `AGENTS.md`, `qa_verify.mjs`):**
  - Created `DESIGN.md` at repo root capturing all 7 approved project rules (`Color`, `Typography`, `Surfaces`, `Spacing & layout`, `Motion`, `Interaction`) with user quotes and inferred rationale comments.
  - Added `Before building or changing UI, read DESIGN.md.` pointer to `AGENTS.md`.
  - Added automated assertions to `scratch/qa_verify.mjs` (`customCursorFound: false`, `voidBgToken: "#000000"`, `displayFontToken` contains `'Bricolage Grotesque'`, `externalRequests: []`, `eyeBrokenInStack: []`) — verified `0` violations across `1920`, `1440`, `390`, `320`.
- **`/impeccable audit` Technical Audit (`16/20 — Good`):**
  - Ran 5-dimension Chromium + source audit (read-only per `audit.md`): Accessibility `3/4`, Performance `3/4`, Theming `3/4`, Responsive Design `3/4`, Implementation Integrity `4/4` (top items: `[P1]` keyboard/focusable control for Hero eye cycling, `[P1]` eager loading of all 7 inactive `2048×1152` Hero eye PNGs totaling `~922 KB` extra above-the-fold, `[P1]` interactive controls `< 44×44px` on mobile/desktop).


## run 20 — 2026-12-18 (~8m)

did:
- **Hardening (`/impeccable harden`):**
  - Added keyboard-operable `#eyeCycleBtn` (`PLATE 01 / 08`) synced cleanly with `#heroEyeStack` and live `aria-label` counts.
  - Added `skip-link` / `heroStage` keyboard focus auto-unlock (`revealHeroForKeyboard`) so pressing `Tab` past `.skip-link` at `scrollY = 0` immediately completes the dock reveal instead of trapping or skipping past `visibility: hidden` Hero controls.
  - Added `12000ms` `AbortController` timeout + distinct HTTP `429` / `>= 500` error recovery copy on `#brief-form`, removed dead `.srv-hint` CSS, standardized `.monitor-btn`/`.form-pick` `:active` to `scale(0.97)`, and added `overflow-wrap: break-word` across prose/heading containers.
- **Optimization (`/impeccable optimize`):**
  - Set `fetchpriority="high"` on initial active `hero-eye-03.png` (`81.8 KB`) and deferred the 7 remaining `2048×1152` Hero plates via `data-src` + `requestIdleCallback` warmup (or immediate on-demand `hydrateEye` on click/key press) — cutting initial Hero PNG load from `1,004.4 KB` down to `81.8 KB` (`-92%` critical path bytes).
  - Created `.vercelignore` excluding `candidates/`, `refs/`, `qa/`, `AGENTS.md`, `DESIGN.md`, `DEPLOY.md`, `REPORT.md`, unused archive crops, and retired/duplicate font files from production Vercel deployment.
- **Adaptation (`/impeccable adapt`):**
  - Upgraded `.header-nav a`, `.srv-tab`, `.monitor-btn`, `.form-pick`, `#eyeCycleBtn`, `.email-fallback`, and `.footer-meta a` to `>= 44px` height, plus `.hero-mark::after { inset: -14px -8px; }` (`~87×49px` touch box with zero visual scale distortion).
- **Verified in Playwright (`scratch/qa_verify.mjs` + targeted diagnostics):**
  - `1920`, `1440`, `390`, `320` all passed (`0` overflow, `0` console errors, `0` external requests, `missingLockedCopy: []`).
  - Verified pre-idle `EYE_HYDRATION: ["hero-eye-03.png"]` (`afterIdleCount: 8`), keyboard `Tab` unlock (`activeId: "heroMark"`), `#eyeCycleBtn` (`PLATE 02 / 08`), HTTP `429` fallback, and `390×844` `hasTouch: true` tap + `0` remaining sub-`44px` buttons/nav links.


## run 21 — 2026-12-18 (~6m)

did:
- **Typographic System Refinement (`/impeccable typeset` in `tokens.css` + `index.html`):**
  - Added dark-surface tracking and scale role tokens in `tokens.css` (`--track-display: -0.025em`, `--track-heading: -0.02em`, `--track-body: 0.005em`, `--track-mono: 0.05em`, `--text-meta: clamp(0.8rem, 0.9vw, 0.88rem)`).
  - Fixed Services heading scale inversion so `h2 What we make.` (`73.6px` @ 1440px) leads `.srv-title` `h3` (`60px` / `clamp(2rem, 4.2vw, 3.75rem)`, `line-height: 1.02`, weight `700`) cleanly.
  - Eliminated synthesized `font-weight: 500` on `Space Mono` metadata (`.hero-footnote`, `.eye-cycle-btn`, `.reel-footer`, `.srv-counter`, `.monitor-caption` now explicitly `font-weight: 400`, matching local `400`/`700` WOFF2 files) and lifted metadata floor to `--text-meta` (`12.96px` @ 1440px).
  - Added `--track-body` (`0.005em`) and tuned leading/measures on dark-surface paragraphs (`.thesis-body`, `.hero-sub`, `.srv-desc`, `.work-body`, `.rhythm-row p` `max-width: 54ch`, `.faq-item p` `max-width: 62ch`).
- **Verified in Playwright (`scratch/qa_verify.mjs` + computed typography check) after final edit:** `1920`, `1440`, `390`, `320` all passed (`0` overflow, `0` console errors, `0` external requests, `missingLockedCopy: []`).


## run 22 — 2026-12-18 (~5m)

did:
- **Atmos-Style Loading Dock Entrance (`index.html` + `DESIGN.md`):**
  - Replaced the `168vh` scroll runway and fixed `"Scroll"` cue with a normal `min-height: 100dvh` Hero (`overflow: hidden`) and an automatic time-driven loading sequence on load: `PAU5E` holds centered on pure `#000000` (`420ms` min / font-ready gate), glides continuously on `easeDockCurve` over `920ms` straight to `#brandAnchor` in the top-left header, and reveals `.site-header::before`, `.header-nav`, `.hero-eye-plate`, and `#heroStage` strictly upon arrival (`p >= 0.985`).
  - Added immediate skip/interrupt safety if user reloads scrolled (`scrollY > 40`), starts scrolling early (`scrollY > 24`), tabs past `.skip-link`, or has `prefers-reduced-motion: reduce`.
  - Updated `DESIGN.md` Motion rule and `scratch/qa_verify.mjs` (`domcontentloaded` hold -> `720ms` mid-flight -> `0` scroll auto-arrival verification).
- **Verified in Playwright (`scratch/qa_verify.mjs`) after final edit:** `1920`, `1440`, `390`, `320` all passed at `scrollY = 0` (`midCheck.heroMarkOpacityMid: "1"`, `headerBgOpacityMid: "0"`, smooth convergence onto `#brandAnchor` within `0.1–0.3px`, `0` overflow, `0` console errors, `0` external requests, `missingLockedCopy: []`).


## run 23 — 2026-12-18 (~5m)

did:
- **Edge-to-Edge Atmos Intro Scale + Tilted Crimson `5` Brand Mark (`index.html`):**
  - Expanded `#heroMark` intro scale to `clamp(5.2rem, 30vw, 42rem)` capped cleanly at `90vw` (`introScale = Math.min(1, (window.innerWidth * 0.90) / markW)`) so `PAU5E` opens massive edge-to-edge on `#000000` (`460ms` hold), then glides cleanly onto `#brandAnchor` (`1100ms` quintic ease-in-out curve).
  - Applied `transform: rotate(40deg) translate(0.01em, -0.045em); transform-origin: 50% 54%;` across `.hero-mark span`, `.brand-anchor span`, and `.bigword span` matching the tilted crimson `5` brand reference.
- **Verified in Playwright (`scratch/qa_verify.mjs`) after final edit:** `1920`, `1440`, `390`, `320` all passed (`0` overflow, `0` console errors, `0` external requests, `missingLockedCopy: []`, docked within `0.1–0.2px` of `#brandAnchor`).


## run 24 — 2026-12-18 (~4m)

did:
- **Top-Right Roof Opening Anchor (`index.html` + `DESIGN.md`):**
  - Updated `cacheDockGeometry()` and `applyDock()` so `#heroMark` opens huge (`84vw`, leaving open black breathing space on the left) pinned directly to the top-right roof (`rightPad` + `topPad`), then glides and scales diagonally down-left onto `#brandAnchor` (`top-left`) with zero corner jitter.
- **Verified in Playwright (`scratch/qa_verify.mjs`) after final edit:** `1920`, `1440`, `390`, `320` all passed (`0` overflow, `0` console errors, `0` external requests, `missingLockedCopy: []`, docked within `0.1–0.2px` of `#brandAnchor`).


## run 25 — 2026-12-18 (~8m)

did:
- **Exact Atmos Header + Top-Left Roof Exponential Dock (`index.html` + `DESIGN.md`):**
  - Anchored `#heroMark` huge (`~88vw`) flush to the **top-left roof** (`anchorRect.left` + `topPad`) at load, scaling exponentially (`1 - e^(-7.2t)`) straight down into `#brandAnchor` in the top-left header.
  - Removed `.site-header::before` frosted slab and horizontal separating border completely (`headerBorderBottom: "none"`) so nav links float borderlessly over the Hero.
  - Implemented follow-then-exit scroll choreography (`updateHeaderScroll`: header + docked `#heroMark` stay pinned for the first `32%` of hero height, then translate smoothly upward off-screen between `scrollY` `~280px` and `~440px`).
- **Footer Particle-Mosaic `PAU5E` Canvas (`index.html`):**
  - Replaced flat static `.bigword` text in `<footer>` with `#footerLogoCanvas` (`aria-hidden="true"`, paired with `<span class="visually-hidden">PAU5E</span>` for a11y + locked copy), rasterizing `Bricolage Grotesque 800` `PAU5E` + rotated crimson `5` onto a square-pixel mosaic with organic edge breakups and floating halo squares.
  - Particles start scattered and swarm/assemble as `<footer>` scrolls into view, keep organic edge shimmer + pointer-proximity scatter (`pointermove`), pause offscreen via `IntersectionObserver`, and draw statically once under `prefers-reduced-motion: reduce`.
- **Verified in Playwright (`scratch/qa_verify.mjs` + scroll/footer check) after final edit:** `1920`, `1440`, `390`, `320` all passed (`0` overflow, `0` console errors, `0` external requests, `missingLockedCopy: []`, `headerBorderBottom: "none"`, `HEADER_FOLLOW_THEN_AWAY: at0=0, at180=0, at560=-84`, and `1440-11-footer-settled.png` verified visually).


## run 26 — 2026-12-18 (~3m)

did:
- **Calm Linear Movement & Linear Scale (`index.html` + `DESIGN.md`):**
  - Replaced exponential `1 - e^(-7.2t)` easing and logarithmic scale (`Math.pow(...)`) with strict constant-rate linear progression (`easeDockCurve(t) = t`, `scale = introScale + e * (targetScale - introScale)`), keeping `PAU5E` locked flush along the left gutter edge (`leftEdge(t) === anchorLeft`) throughout the entire glide.
  - Slowed the opening hold + travel duration from `360ms / 1050ms` to `520ms / 1850ms` for calm, legible pacing.
- **Verified in Playwright (`scratch/qa_verify.mjs`) after final edit:** `1920`, `1440`, `390`, `320` all verified linear width shrinkage along exact left anchor (`1440`: `left: 43.1 → 43.1 → 43.0`, `width: 558.4 → 294.8 → 70.5`, `0` overflow, `0` console errors, `0` external requests, `missingLockedCopy: []`).


## run 27 — 2026-12-18 (~5m)

did:
- **Final Polish Pass (`/impeccable polish` across `tokens.css` + `index.html`):**
  - Promoted all remaining inline color literals (`--ink-hover: #f5efe4`, `--ink-eyebrow`, `--scrim-deep`, `--scrim-edge`, `--scrim-mid`, `--scrim-soft`) into `tokens.css`, eliminated raw `#fff`/`#000`/`rgba(...)` in inline `<style>`, wired `#footerLogoCanvas` directly to CSS tokens (`--ink-bone`, `--red-signal`), and removed unused `--t-reveal`.
  - Styled browser surfaces (`caret-color: var(--red-signal)`, `scrollbar-color: var(--rule-strong) var(--bg-void)`, `scrollbar-width: thin`), updated `scroll-padding-block-start: 2rem` for the scroll-away header, added `.cta-btn:disabled` (`opacity: 0.55; cursor: progress`) and input `:hover` border states.
  - Set desktop `.reel-sticky` to `top: 0; height: 100dvh;` (eliminating the `64px` top gap after the header scrolls off) and scaled `#footerLogoCanvas` (`fontSize: min(fW * 0.275, fH * 0.88)`) to span ~85%+ of the footer width.
- **Verified in Playwright (`scratch/qa_verify.mjs` + polish audit) after final edit:** `rawHex: []`, `rawRgba: []` inside `index.html` `<style>`, `srvOk: {top: 0, h: 900, s2Inside: true}`, `1920`, `1440`, `390`, `320` all passed (`0` overflow, `0` console errors, `0` external requests, `missingLockedCopy: []`).


## run 28 — 2026-12-18 (~3m)

did:
- **Atmos-Exact Middle-Paced Dock Curve (`index.html` + `DESIGN.md`):**
  - Audited extracted `15fps` frames (`s_06`–`s_20`) of `/home/koushikkkk/Downloads/screenrecording-2026-12-18_22-05-01.mp4`: Atmos holds huge at top-left, then shrinks swiftly with soft release and soft deceleration into the top-left corner while revealing hero/nav cleanly upon landing.
  - Tuned opening cadence in `index.html` (`holdMs: 440`, `flyMs: 820`, `arrived = p >= 0.96`) with symmetric `easeInOutCubic` (`4t³` / `1 - (-2t+2)³/2`) applied identically to scale and center coordinates (`leftEdge(t) === anchorLeft` maintained within `±0.2px` across every frame — bridging the gap between the `~320ms` snap and `1850ms` linear crawl).
  - Updated `DESIGN.md` Motion rule and `scratch/qa_verify.mjs` wait checkpoints (`680ms` mid-flight + `[220, 220, 250, 350]ms` arrival).
- **Verified in Playwright (`scratch/qa_verify.mjs`) + Preview Server (`http://127.0.0.1:4173/`, `200 OK`) after final edit:**
  - `1920`, `1440`, `390`, and `320` all passed (`1440`: `midCheck.isDockedMid: false`, `headerBorderBottom: "none"`, `dockSteps` `left: 43 → 43 → 43` on `anchorLeft: 43.2`, `width: 254.9 → 73.2 → 70.5`, `0` overflow, `0` console errors, `0` external requests, `missingLockedCopy: []`).
  - Visually inspected rendered `qa/1440-01-intro.png` and `qa/1440-02-hero.png`.


## run 29 — 2026-12-18 (~2m)

did:
- **Hero Left Gutter Alignment (`index.html`):**
  - Updated `.hero-stage` from `width: var(--wrap); margin: 0 auto;` (`min(1680px, 100%)` centered) to `width: 100%;` with `padding-inline: max(var(--gutter), env(safe-area-inset-left)) max(var(--gutter), env(safe-area-inset-right));` so hero eyebrow, headline, subcopy, and footnote align flush to the exact same left rail as the top-left `PAU5E` header mark (`48px` at `1920px`), while keeping the red CTA and `PLATE 01 / 08` toggle flush on the right gutter (`1872px` at `1920px`).
- **Verified in Playwright (`scratch/qa_verify.mjs` + `1920px` rect audit) after final edit:**
  - `1920`, `1440`, `390`, and `320` all passed (`1920px`: `#brandAnchor`, `.hero-eyebrow`, `#hero-title`, `.hero-sub`, `.hero-footnote` all `left: 48`, `.header-nav`, `.hero-bottom .cta-btn`, `#eyeCycleBtn` all `right: 1872`, `0` overflow, `0` console errors, `0` external requests, `missingLockedCopy: []`).


## run 30 — 2026-12-18 (~5m)

did:
- **Refined Footer Halftone Stipple Constellation (`index.html`):**
  - Replaced chunky `fillRect` squares (`fW / 148`) with smaller crisp circular particles (`ctx.arc`, radius `1.05px+`, ~`stepX * 0.255`) arranged on a staggered hexagonal lattice (`stepX = max(4.4, fW / 215)`, `stepY = stepX * 0.866`) so open `#000000` space breathes around every dot.
  - Added 3 particle tiers (dense interior stipple dots, soft shimmering contour dots, and fine floating dust pinpoints), left-to-right cubic-eased assembly wave, spring-damper return (`k = 0.088`, `damp = 0.78`) with tangential magnetic pointer ripple, and 6 batched draw calls (`2 colors × 3 alpha tiers`).
- **Tilted Red `5` Browser Tab Favicon (`favicon.ico`, `favicon-32.png`, `favicon-16.png`, `apple-touch-icon.png`, `index.html`):**
  - Rasterized the exact `Bricolage Grotesque 800` `'5'` rotated `40deg` in `#eb382d` on transparent ground (`16px`, `32px`, `48px`, `180px`) and wired favicon `<link>` tags into `<head>`.
- **Verified in Playwright (`scratch/qa_verify.mjs` + settled footer + asset HTTP check) after final edit:**
  - `1920`, `1440`, `390`, `320` all passed (`0` overflow, `0` console errors, `0` external requests, `missingLockedCopy: []`), `ico/f32/f16/apple` all `200 OK`, visually verified settled stipple (`scratch/1440-footer-stipple.png`).

## run 31 — 2026-12-20 (~2m)
did: Audited local Chromium layouts at 320, 390, 768 and 1440 × 844. No horizontal page overflow or uncaught page errors. Axe returned no violations at 390 and 1440 in the initial state. Checked keyboard focus through Services, selection sync, empty form focus, offline and simulated 502 recovery. Site unchanged.
options awaiting human: Prioritize Services navigation, hero loading and pitch recovery. Keep existing visual direction.
blocked: No live submission or production network measurements. Used a mocked endpoint to avoid sending test leads.
next: Align desktop reel focus and active state, use direct section anchors for reduced motion, defer unused plates and preserve uncertain delivery feedback.
human checklist: Review the priorities and decide whether to retain the desktop pinned reel. Check the final pitch flow on a real phone before launch.

## run 32 — 2026-12-20 (~7 min)
did: Implemented the audit recommendations. Desktop Services uses editorial tabs above 859px with arrow keys, Home and End. Mobile retains all three services. Added pitch handoff, explicit confirmation and recovery, larger mobile labels, returning navigation, a once-per-session intro, tighter Thesis/About and mobile Rhythm spacing, and a static email fallback. Removed the placeholder social handle. Switched to versioned lossless WebP plates with portrait crops and one plate ahead, deferred footer particle generation, and replaced the archival GIF with a labeled, visibility-aware MP4. Added sharing metadata and artwork, canonical URL, Organization data, sitemap, robots, deployment exclusions, cache headers and staging origin support. Updated DEPLOY.md and assets/SOURCES.md.

QA: All 44 checked copy strings matched. Chromium passed 320, 390, 768, 860, 1440 and 1920px widths, keyboard tabs, responsive switching, all FAQs, the plate cycle and reel controls. Reduced motion checked at 320, 860 and 1440. Axe found no violations in tested 320, 390 and 1440 states. Tested client and API with simulated upstream confirmation, timeout, unconfirmed response, offline and rate limiting. No live submission. Saved 20 section screenshots and two local Lighthouse reports under qa/dec20/.

Local mobile Lighthouse, isolated before and after runs: 1,225 to 329 KiB initial transfer, LCP 3.0 to 2.6 s, FCP 1.5 to 1.7 s, CLS 0, TBT 0 ms. Performance 94 to 96, accessibility and SEO 100. Post-change performance varied from 91 to 96 across runs including concurrent QA. These are local lab numbers only.
options awaiting human: Review desktop Services tabs and mobile pitch flow. Canonical host is pau5e.in.
blocked: Production metrics, a physical phone check and Google Forms delivery verification require the founder's staging/deployment checkpoint.
next: Review the section screenshots and verify staging per DEPLOY.md. No deployment or domain changes made.
human checklist: Check desktop tabs, mobile service selection and the social card. On staging, submit one labeled test and verify the response before the Dec 21 flip.

## run 33 — 2026-12-20 (~3 min)
did: Built candidates/hero-comparison.html with three hero studies, phone and desktop layouts, individual views and independent button shapes. Verified font loading, controls, spacing and overflow at 320, 390, 728 and 1440px. Recorded the Archivo Black source and OFL license. The production site is unchanged in this run.
options awaiting human: A Archivo Black with pill buttons, B Unbounded with 8px corners, C Space Grotesk with square buttons.
blocked: None.
next: Apply the selected styling after creative approval.
human checklist: Compare A, B and C on phone and desktop. Try the same shape across all three, then pick a headline font and corner style.

## run 34 — 2026-12-20 (~3 min)
did: Applied A across the local build. Archivo Black headings, Instrument Sans CTAs, pill buttons, original Bricolage Grotesque wordmark and Space Mono metadata. Updated social artwork, type rules, deploy notes and font exclusions. All 44 copy checks passed. Checked layouts at 320, 390, 768, 860, 1440 and 1920px including keyboard, reduced motion and service selection. Saved 20 section screenshots in qa/direction-a/. Tested the separate serif comparison at 320, 390, 728 and 1440px.
options awaiting human: candidates/serif-comparison.html compares A as built, B with Fraunces italic on “pause.” and C with full Fraunces headings. Both Fraunces files stay outside the production build.
blocked: None locally. No deployment.
next: Keep A unless the founder chooses a serif treatment.
human checklist: Review the headline on phone and desktop and decide whether “pause.” should switch to italic.

## run 35 — 2026-12-20 (~1 min)
did: Made a separate hero study in candidates/instrument-serif.html. Tuned upright Instrument Serif at 1.16em on “pause.” and verified three type choices in phone and desktop modes at 320, 390, 728 and 1440px. Recorded the font source and OFL under candidates/fonts/. Production files unchanged.
options awaiting human: A Archivo Black throughout, B Fraunces Italic on “pause.”, C Instrument Serif Regular on “pause.”
blocked: None.
next: Keep direction A on the main site until the accent is approved.
human checklist: Compare B and C at phone size.

## run 36 — 2026-12-20 (~6 min)
did: Applied the founder's privacy and portfolio direction. Omitted the previous footer biography and the first Work sentence. Replaced playback with a custom Episode 0 announcement using the existing release date and slate copy. Excluded the retired reel and poster from the Vercel upload. Updated the opening sequence, plate swaps, directional navigation, scroll-linked pause on phone and desktop, text entrances, service tabs, selection handoff, process rows, native FAQ disclosures, inline pitch errors and footer animation. Kept the selected Archivo Black direction.
QA: 43 retained copy strings matched. Checked the public HTML, CSS and API for personal details and removed claims. Chromium passed 320, 390, 768, 860, 1440 and 1920px with additional reduced-motion and keyboard runs. Tested the pause stop, fast intro exit, direction threshold, tab geometry, FAQ opening and closing, motion preference changes and footer settling. Pitch tests used simulated Google responses. Saved 20 screenshots and local Lighthouse output under qa/ux/. Local mobile scores were 94 performance, 100 accessibility and 100 SEO, with zero layout shift.
options awaiting human: Review the announcement, pause sequence and contact flow.
blocked: Live delivery and physical device checks reserved for staging. No deployment.
next: Founder review before staging and domain flip.
human checklist: On a phone, scroll through the pause sequence, select a service, follow Continue to pitch and check the footer email action. Confirm the announced release date and verify one staging submission.

## run 37 — 2026-12-20 (~3 min)
did: Removed the release announcement, Work navigation link, and dated hero and footer references. Services now flows directly into Rhythm. Kept the general docuseries offering. The first eye fades in once decoded, with a fixed scale and a gentler pointer response. Manual changes dissolve over the preceding eye. Updated the staging checklist and narrow-phone spacing.
QA: Checked 320, 390, 768, 860, 1440 and 1920px layouts, all section links, keyboard navigation, plate cycling, FAQs, service handoff and reduced motion in Chromium. Sampled opacity on a normal load, a delayed image, an interrupted intro and reduced motion. The eye faded continuously while text loaded independently. Checked the hero control row from 320 to 390px. Saved 19 screenshots in qa/eye-fade/.
options awaiting human: Review the new entrance on a fresh visit.
blocked: None locally. No deployment.
next: Staging review when ready.
human checklist: Check the opening, Next Plate and the transition from Services to Rhythm on a phone.

## run 38 — 2026-12-20 (~8 min)
did: Reviewed Internet Archive search results and selected two CC0 photographs from Wikimedia Commons. Kept the opening image, reframed 03 and softened the reflection in the former 08. Added the two new eyes at 02 and 04. The hero now cycles through five photographs. Updated the cache path, source records and local comparison boards. Moved five original PNGs and all sixteen previous WebPs into assets/eye-library/ and verified their SHA-256 hashes. Vercel excludes the library.
QA: Checked all five plates at 390px and 1440px, saved screenshots in qa/eyes-v2/ and tested wraparound and rapid taps at 320px, 390px and 1440px. Only two images loaded initially. Normal, delayed, skipped and reduced-motion entrances passed. Section checks and axe passed at 390px and 1440px.
options awaiting human: Review the five images in order, especially the new 02 and 04.
blocked: Internet Archive results were mostly illustrations. Used CC0 photographs from Wikimedia Commons instead. Local file URLs flagged font preload failures, so the request checks were repeated using browser routes backed by local files and passed.
next: Staging review when ready. No deployment.
human checklist: Tap Next Plate five times on a phone to check the sequence and return to the original opening.
