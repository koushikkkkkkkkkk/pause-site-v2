# DESIGN.md — PAU5E v2

Project taste rules extracted from creative director reviews. All tokens live in [tokens.css](file:///home/koushikkkk/Projects/pau5e%20site/pau5e-v2/tokens.css).

## Color

- **Hero and full-bleed dark-field canvas keep `--bg-void: #000000` with `#ede6d8` bone ink and `#eb382d` (`--red-signal`) accent.**
  Why: keeps the 100%-to-`#000000` perimeter vignette on `.eye-frame` plates completely seamless against the Hero background and preserves `>= 4.76:1` crimson contrast on `#000000`.
  <!-- 2026-12-17/18: "I like the dark and red palette" + "100% they fade to black at the edges" -->

## Typography

- **Never use `Inter`, `Roboto`, `Clash Display`, or generic sans families; use self-hosted `Bricolage Grotesque` (`800`, `--font-display`), `Instrument Sans` (`--font-text` / `--font-editorial`), and `Space Mono` (`--font-mono`) with `viewport-fit=cover`.**
  Why: *inferred* cramped inktrap spacing on `Clash Display` visually mashed adjacent words together (`Whatwemake.`), while generic UI sans stripped editorial film-studio authority.
  <!-- 2026-12-17/18: "no boring fonts, no small fonts" + "change the font. I want you to find better fonts for this use case" -->

## Surfaces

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

- **Intro mark (`#heroMark`) starts huge (`~88vw`) stuck cleanly to the top-left roof (`#000000`, `opacity: 1`) like Atmos (`holdMs: 440ms`), then follows a smooth symmetric `easeInOutCubic` translate + scale (`flyMs: 820ms`) straight down into `#brandAnchor` in a borderless, line-free top bar that follows briefly on scroll before sliding away.**
  Why: `easeInOutCubic` on both position and scale preserves exact left-edge alignment while matching the Atmos.earth middle cadence — soft release, brisk mid-shrink, soft corner settle — right between the rushed `~320ms` whip and slow `1850ms` crawl.
  <!-- 2026-12-18: "For the animation for the pause logo going back just follow the ditto animation for the atmosphere okay don't like this this one is way too slow the first one was way too fast you know do something in the middle and just watch that video again and make it exactly like that" -->

## Interaction

- **Never render custom crosshair or follower DOM cursors (`.vf-cursor`) over `.hero-stage` or UI controls; preserve the native OS pointer.**
  Why: *inferred* custom cursor overlays read as dated AI/agency clutter and sit directly on top of readable Hero and Services typography.
  <!-- 2026-12-17: "change the mouse cursor thing to something else" / "I want you to change the mouse" -->
- **Cycle Hero `.eye-frame` plates deterministically on explicit left click inside `#top` (ignoring `a, button, summary, input, textarea`), never via random or background interval timers.**
  Why: unprompted auto-cycling feels erratic and distracts while reading Hero copy.
  <!-- 2026-12-18: "now it just moves randomly... if you press left click, it changes" -->
