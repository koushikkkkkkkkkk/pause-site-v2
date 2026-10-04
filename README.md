# PAU5E

Dark typographic studio site. Vite, vanilla HTML/CSS/JS, GSAP ScrollTrigger, and one Lenis instance. No server-side inquiry service or generated images.

```sh
npm ci
npm run dev -- --host 127.0.0.1 --port 5173 --strictPort
```

Keep the dev terminal open. Preview: http://localhost:5173/. Build with `npm run build`; static output is `dist/`.

## Verification
```sh
npx playwright install chromium   # first setup only
npm run test:unit
npm test
```

Browser tests launch an isolated headless Chromium against the production build on port 4174. They cover layout at six widths, forward/reverse scroll states, service selection, local draft validation/download/clipboard fallback, mobile navigation, reduced motion, and JavaScript-disabled safety. They do not certify real iOS/Android hardware. Screenshots are in `test-results/`.

## Content and assets
- `docs/brand-guidelines.md`: brand source of truth.
- `docs/scroll-direction.md`: authored journey and visual/motion decisions.
- `public/fonts/geist-latin-variable.woff2`: Geist Latin variable, supplied by Google Fonts; license alongside it. Source: `https://fonts.gstatic.com/s/geist/v5/gyByhwUxId8gMEwcGFU.woff2`.
- `public/pauselogo.jpeg`: founder-supplied working logo, retained for provenance and draft social metadata, not displayed as a panel.
- `public/eyeani.gif`: founder-supplied full-bleed hero background, unchanged (600×338, 14 frames, 980 ms loop). `public/eye-still.png` is its open-eye frame 5, used for reduced motion, no-JS, offscreen and hidden-page states. `src/hero-eye.js` owns automatic playback by switching image sources, with lifecycle cleanup and load-failure fallback. The founder requested no visible playback controls. Local scrims protect copy; the phone layout reframes the iris rather than shrinking it to an inset.
- Other artwork is semantic typography and simple pause-mark geometry. No third-party calls at runtime and no kie.ai integration.

The brief only copies to clipboard or downloads a text file; it does not submit or retain leads. The page stays `noindex` until a real contact destination, production domain/social URL, and launch review are supplied.
