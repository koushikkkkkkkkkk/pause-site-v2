# DESIGN.md — PAU5E v2

Project taste rules extracted from creative director reviews. All tokens live in [tokens.css](file:///home/koushikkkk/Projects/pau5e%20site/pau5e-v2/tokens.css).

## Color

- **Hero and full-bleed dark-field canvas keep `--bg-void: #000000` with `#ede6d8` bone ink and `#eb382d` (`--red-signal`) accent.**
  Why: keeps the 100%-to-`#000000` perimeter vignette on `.eye-frame` plates completely seamless against the Hero background and preserves `>= 4.76:1` crimson contrast on `#000000`.
  <!-- 2026-12-17/18: "I like the dark and red palette" + "100% they fade to black at the edges" -->

## Typography

- **Never use `Inter`, `Roboto`, `Clash Display`, or generic sans families; use self-hosted `Archivo Black` (`400`, `--font-display`) for headings and pause words, `Bricolage Grotesque` (`800`, `--font-mark`) for the PAU5E wordmark, `Instrument Sans` (`--font-text` / `--font-editorial`), and `Space Mono` (`--font-mono`) with `viewport-fit=cover`.**
  Why: *inferred* cramped inktrap spacing on `Clash Display` visually mashed adjacent words together (`Whatwemake.`), while generic UI sans stripped editorial film-studio authority.
  <!-- 2026-12-17/18: "no boring fonts, no small fonts" + "change the font. I want you to find better fonts for this use case" -->

## Surfaces

- **Direction A (2026-12-20)** uses pill silhouettes for calls to action, service selections and the plate control. Keep the tabs underlined and film frames square.

- **Background halftone plates (`.eye-frame`) must be 1-bit threshold Bayer dithering (`#000000` / `#ede6d8`) using full-frame straight-on human or archival photography locked to `(50%, 50%)` center — never side glances or triangular cutouts.**
  Why: straight-on centered pupils preserve continuous match-cut alignment across cycles, and triangular/angled crops break the full-bleed darkfield composition.
  <!-- 2026-12-17/18: "only select pictures of eyes that look directly at you", "iris is centered on the hero section", "proper dithering and threshold effect", "ditch the triangle" -->
- **Hero backdrop plates keep reduced exposure (`brightness(0.72) contrast(1.06)`) and dissolve cleanly across all four borders to pure `#000000`.**
  Why: *inferred* brighter or hard-edged imagery competes with foreground `#ede6d8` Hero copy and exposes rectangular image boundaries on `#000000`.
  <!-- 2026-12-18: "a little slightly dimmer", "edges are also fading out to black", "100% they fade to black at the edges" -->

## Spacing & layout

- **Keep wide horizontal desktop framing (`--wrap: min(1680px, 100%)`) and generous vertical breathing room (`--section-pad: clamp(6.5rem, 12vw, 11.5rem)`).**
  Why: narrower box widths and tighter vertical padding make large editorial statements feel squished.
  <!-- 2026-12-17: "take more space up horizontally", "expand vertically a lil bit cuz it feels like its squished" -->

## Motion

- **Intro mark (`#heroMark`, inline SVG vector) starts edge-to-edge inside the header gutter pinned to a fixed `transform-origin: left top`, fades in over black (`mark-in 300ms cubic-bezier(.9, 0, .1, 1)`), holds briefly (`500ms`), and squeezes straight into its docked corner size (`mark-dock 1000ms cubic-bezier(.9, 0, .1, 1) 800ms`) in a borderless, line-free top bar while the eye fades smoothly (`700ms`) and pulls into focus slowly (`is-eye-focusing` / `eye-focus 2200ms cubic-bezier(0.33, 1, 0.68, 1) 450ms`, `blur(16px) → 0`, fixed scale, independent of `mark-dock` ending so it never snaps) and nav links stagger in (`1400ms`, `500ms cubic-bezier(.05, .5, .1, 1)`, `0/70/140ms`).**
  Why: matches the measured Atmos.earth logo squeeze and corner-pinned scale around a single SVG with zero font-hinting jitter, while delivering a deeper, slower, unhurried cinema rack-focus at fixed scale; replays on reload at the top and skips/cancels immediately on scroll, deep links, restored positions, focus, and reduced motion.
  <!-- 2026-12-20/21: "look at atmos.earth site..." + "increase the blur, reduce the blur going off speed" -->

## Interaction

- **Never render custom crosshair or follower DOM cursors (`.vf-cursor`) over `.hero-stage` or UI controls; preserve the native OS pointer.**
  Why: *inferred* custom cursor overlays read as dated AI/agency clutter and sit directly on top of readable Hero and Services typography.
  <!-- 2026-12-17: "change the mouse cursor thing to something else" / "I want you to change the mouse" -->
- **Cycle Hero `.eye-frame` plates deterministically on explicit left click inside `#top` (ignoring `a, button, summary, input, textarea`), never via random or background interval timers.**
  Why: unprompted auto-cycling feels erratic and distracts while reading Hero copy.
  <!-- 2026-12-18: "now it just moves randomly... if you press left click, it changes" -->
