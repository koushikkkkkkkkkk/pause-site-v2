# PAU5E

Dark typographic studio site. Vite, vanilla HTML/CSS/JS, GSAP ScrollTrigger, one Lenis instance, and a Vercel inquiry function connected to the supplied Google Form. No image-generation service.

```sh
npm ci
npm run dev -- --host 127.0.0.1 --port 5173 --strictPort
```

Keep the dev terminal open. Preview: http://localhost:5173/. Build with `npm run build`; static output is `dist/`.

## Verification
```sh
npx playwright install chromium   # first setup only
npm run test:unit
npm run lint
npm test
npm run audit:site
```

Browser tests launch an isolated headless Chromium against the production build on port 4174. They cover layout at six widths, forward/reverse scroll states, service selection, backend-brief request/validation/receipt/error states (mocked), fluid navigation, keyboard focus, FAQ toggling, reduced motion, JavaScript-disabled safety, crawler files, static metadata, JSON-LD, and accessibility. Node tests separately invoke the Vercel handler with Google POSTs mocked. They do not certify real iOS/Android hardware, live Google recording or email delivery. Test screenshots are in `test-results/`.

`npm run lint` checks first-party JavaScript/config/tests/scripts with ESLint, all first-party CSS in `src/` and `public/` with CSS Tree, and both HTML pages with HTML Validate. CSS Tree checks syntax, known properties, font-face descriptors and statically resolvable values; runtime `var()` substitutions and the documented WebKit tap-highlight extension are excluded from value validation. Generated bundles and third-party skill/vendor code are not edited or linted.

`npm run audit:site` builds and audits the production output on isolated port 4175 with axe and Lighthouse 13.5.0, saving reproducible raw reports/screenshots under `reports/seo-audit/evidence/after/`. These are lab checks, not Search Console/CrUX field metrics. It does not deploy or alter the live site. See `reports/seo-audit/FULL-AUDIT-REPORT.md` and `ACTION-PLAN.md` for scope and remaining work.

## Content and assets
- `docs/brand-guidelines.md`: brand source of truth.
- `docs/scroll-direction.md`: authored journey and visual/motion decisions.
- `public/fonts/geist-latin-variable.woff2`: Geist Latin variable, supplied by Google Fonts; license alongside it. Source: `https://fonts.gstatic.com/s/geist/v5/gyByhwUxId8gMEwcGFU.woff2`.
- `public/pauselogo.jpeg`: founder-supplied working logo, retained for provenance, not displayed as a panel.
- `public/social-card.png`: original 1200×630 branded share image, rendered locally with Geist. Rebuild via `npm run generate:social-card`.
- `public/eyeani.gif`: founder-supplied full-bleed hero background, unchanged (600×338, 14 frames, 980 ms loop). `public/eye-still.png` is its open-eye frame 5, used for reduced motion, no-JS, offscreen and hidden-page states. `src/hero-eye.js` owns automatic playback by switching image sources, with lifecycle cleanup and load-failure fallback. The founder requested no visible playback controls. Local scrims protect copy; the phone layout reframes the iris rather than shrinking it to an inset.
- Other artwork is semantic typography and simple pause-mark geometry. No third-party calls at runtime and no kie.ai integration.

The brief posts to the Vercel function `api/submit-brief.js`, which validates it and records the four inquiry fields in the supplied Google Form. Submission opens no email app. The visible `PAU5EMediaADMIN@gmail.com` link remains an independent no-JS fallback; static form fields are disabled to prevent accidental GET submission. A successful UI receipt means the function saw Google's recorded-response confirmation, not that an email notification was delivered. Mapping, deployment steps, Google Forms compatibility limits, spam protections and local-testing boundaries are documented in `docs/form-backend.md`. No real Google test lead was submitted during implementation; verify one after deployment.

The homepage is indexable and canonicals, crawler files, social metadata and schema use `https://www.pau5e.in/`, the verified final HTTPS host. No unverified social profiles, location, awards, reviews or staff are included. `vercel.json` adds basic security headers and long-lived caching only for content-hashed `/assets/` files. It contains no SPA catch-all rewrite. `public/404.html` provides a branded error document; confirm its hosting integration returns actual 404 status for missing paths after deployment. Preview and production hosts should not share an indexable staging URL: configure deployment-level `X-Robots-Tag: noindex` on preview hosts only.
