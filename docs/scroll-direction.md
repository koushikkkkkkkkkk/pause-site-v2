# PAU5E / Moving poster

## Brief
Self-authored under the founder's creative delegation: “just purely use whatever you have to create things that are good” and “make the site bolder and more artistic.” Existing interview decisions remain in brand-guidelines.md.

- Audience: founders and growing businesses; equal brand & strategy, web design, social media marketing pillars.
- Character: bold, cultural, intentional; premium without exclusivity.
- Structure: distinct typographic scenes, not a continuous virtual world.
- Journey (authored): recognition → quiet conviction → noise-to-intention → capabilities → partnership → invitation.
- Range: expressive typographic poster rather than the old premium-minimal split hero.
- Assets: supplied JPEG remains archived in public; new page uses live type and simple pause-mark geometry, not a raw/cropped JPEG panel or invented client imagery.
- Constraints: all-dark surfaces; no kie.ai, credentials, image-generation services, stock downloads, new scroll engine, or framework migration.
- Action: “Tell us what you're building.” Current brief stays local; do not claim delivery without an inbox.

## Feeling curve (before score)
1. Recognition: a viewport-scale PAU5E wordmark with one displaced red 5.
2. Conviction: a quiet paragraph explaining intention before output.
3. Release, the peak: noisy typographic lines move aside; two pause bars separate to disclose a decisive, readable statement.
4. Clarity: three equally prominent disciplines, no package cards or fake project imagery.
5. Trust: a plainly stated proposed working method, then useful answers.
6. Readiness: the visual volume falls; a local project brief is the concrete next step.

**Tell-someone sentence:** “It's the site where the noise moves aside and makes room for a clear thought.”

## Grammar and implementation
Typographic poster (Scrollcraft §2.5): extreme scale contrast is the imagery; no photographic backgrounds, video, card rails, tilt panels, or parallax applied to reading copy. Essential text remains semantic and visible without JavaScript. The giant wordmark is decorative beside a real H1.

The other grammars are not selected: no product demo for live surface, no geographical journey for continuous world, no catalog of approved work, no magazine-length prose, no film assets, and no need for a utilitarian working surface or rapid cut sequence. Do not force a runtime or template onto the existing Vite app.

Keep the existing GSAP + ScrollTrigger choreography and Lenis (one smooth-scroll engine, chosen over Locomotive because the native document is already integrated). Do not restore the removed scrollcraft experiment. Skill doctor/bootstrap scripts are intentionally skipped: no asset generation/encoding is needed and the user excluded API setup.

| Beat | Device | Why |
| --- | --- | --- |
| Opening | Kinetic brand registration | The displaced 5 settles; brand identity rather than stock illustration |
| Statement | Natural flow, mostly still | Quiet makes the subsequent change meaningful |
| Peak | One bounded pin + typographic wipe | Native scroll moves noise aside and opens the pause mark |
| Disciplines | Clipped entry per typographic row | Three equal, clearly named offers come into focus |
| Method/answers | Sticky heading beside normal flow | Reading stays in the user's control, without another pinned timeline |
| Closing | Static form and oversized terminal wordmark | Resolve and hold; never fade the final CTA away |

Only decorative elements move at different rates in the peak. Reading copy has its own clear zone. No automatic loops, pointer capture, audio, or scroll instructions. Fine-pointer desktop gets a short pinned sequence; compact/touch/reduced-motion layouts get a complete natural-flow composition, never additional empty scroll space.

## Structural comparison
No retained fingerprint registry exists. Compared with the current site: poster grammar replaces split editorial; minimal inline navigation replaces the CTA box; typographic masthead replaces JPEG hero; quiet/pin/reveal/sticky/hold replaces repeated fade-ups; quiet brief plus terminal wordmark replaces generic footer; noise-to-intention replaces a tilted-logo entrance. This is a redesign comparison, not a claim of cross-project uniqueness.

## Verification targets
Build the final source; inspect opening, peak start/middle/end, service transitions, and ending. Check 375/390, 768, 1024, and 1440px layouts; reduced motion; JS-disabled CSS and contact safety; menu keyboard closure; draft validation/copy/download; no hidden text or inaccessible service choices. Record what actually ran, including any browser-tool limitation.

## Delivery verification
- Latest founder revision: the small eye insert and pause/play control were rejected. The supplied eye is now the full-bleed hero backdrop, with the wordmark up top, a clear central gaze, and H1/offer/CTA at the bottom. Phones reframe the iris at large scale. This supersedes the initial typography-only and subsequent side-image plans. `public/eyeani.gif` remains the original; `public/eye-still.png` is frame 5. `src/hero-eye.js` switches automatically to the still offscreen, hidden, or reduced-motion; disabled JavaScript never requests the GIF. There are no playback controls, new scroll engines, generated assets, or remote requests.
- Full-bleed revision checks: 3 unit tests and 15 production-browser tests passed, including background coverage, CTA hit-testing at six sizes, actual animated-frame differences, absence of playback controls, offscreen resume, no GIF fetch for initial reduced motion/no-JS, and failed-GIF fallback. Reviewed desktop animation and phone-sized still screenshots; no physical-device verification is implied.
- Automated viewports: 320×640, 375×812, 390×844, 768×1024, 1024×768, 1440×900. Checked overflow, visible initial H1/CTA, fonts, asset responses, dark surfaces, runtime errors.
- Pinned scene captured at 0, 30, 65, and 100 percent, with a reverse-scroll assertion. Type is visibly displaced, then resolved to a pause mark; the final statement remains present. Touch and reduced motion use the static composition without pin spacing. Preference toggles remove/recreate the pin cleanly.
- Screenshot review covered desktop/mobile openings, intermediate/final scene frames, services, method, contact, and ending. Fixed a mobile menu flash and an initial noise-word crop found in that review; reran production tests after both fixes.
- Service selections reach the locally downloaded text. Empty/invalid-email cases show specific feedback. Denied clipboard access exposes a selected-text fallback. No-JS fields and submit are disabled, CSS/nav remain available, and no personal data enters a query string.
- Production request checks found no third-party requests. No image-generation service, key setup, video encoding, or Three.js was used. Geist is bundled locally with its license.
- Intended contrast is preserved: oversized opening → quieter thought → moving noise → clear pause → readable capabilities → stable closing. Screenshot evidence supports the composition, not a claim about every visitor's emotional reaction.
- Not verified: physical iOS/Android scrolling, Safari/Firefox, live inquiry delivery (not configured), or an award/recognition claim. There is no dedicated lint/typecheck configuration in this vanilla JS project.
