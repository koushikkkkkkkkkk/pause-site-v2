# PAU5E — SEO action plan

## Implemented and checked locally

- Final www canonical across head, social tags, JSON-LD, robots, sitemap and llms.txt.
- Clear service title/description and complete social cards with actual 1200×630 PNG.
- Factual linked schema graph; unsupported social/local claims removed.
- Public email exposed, remaining draft/pre-launch copy removed, mailto continuation accurately labeled.
- Mobile startup CLS fixed; accessible labels, selected-button contrast, input focus and FAQ/reduced-motion behavior corrected.
- Inner capsule follows selected links, resizes correctly and preserves hash/Back navigation.
- Branded noindex error document; no SPA catch-all; basic Vercel security/cache configuration.
- Repeatable JS/CSS/HTML lint, browser SEO/accessibility regressions, and built-output audit.

## 1. Deploy and verify the exact changes — High

**Dependency:** review this diff and use the project's normal release process. No deployment or Git write was performed in this task.

**Reason:** the public site was still serving localhost discovery URLs during the read-only probe. Source changes cannot fix a previously deployed bundle.

**Accept:** final homepage/raw source, robots, sitemap, llms and social-card requests reflect this build; canonical is `https://www.pau5e.in/`; apex redirects once; bogus routes return 404; no hidden noindex response on the production host. Verify the branded error document is wired as a 404 response, not a redirect with 200.

**Monitor:** Search Console sitemap processing and Google-selected canonical after re-crawl. Do not interpret delayed indexing as immediate proof of failure.

## 2. Integrate the inbox backend if direct web sending is required — High

**Subsequent update:** the Vercel-to-Google-Forms function and frontend submission have now been implemented and pass mocked contract/browser tests. See `docs/form-backend.md`. Deploy and verify one real recorded response; email notifications, durable rate limiting and inbox delivery remain separate steps.

**Dependency:** actual endpoint/provider configuration and server-side credentials. Do not put those credentials in frontend code or commit them.

**Reason:** current interaction opens an email app; it neither sends through a backend nor confirms delivery.

**Accept:** server-side validation, abuse/rate limits, real provider acceptance, visible failure/retry states, privacy/retention decisions, and a delivery-path test to the real inbox. Only then replace “Continue in email” with “Send” and report actual submission acceptance separately from delivery.

**Monitor:** accepted/failed submission counts and delivered inquiry receipts, not button clicks alone. Until then the direct public email remains usable without JS.

## 3. Verify production headers and preview noindex policy — Medium

**Dependency:** deployed Vercel configuration/Cloudflare response behavior.

**Reason:** response security and cache headers are controlled by hosting, not HTML. Current source configuration cannot be called live verification.

**Accept:** HTTPS remains enforced; nosniff, frame denial and referrer policy are returned; hashed assets cache immutably while HTML updates revalidate. Preview hosts send `X-Robots-Tag: noindex`; the production host does not. Design/test a CSP compatible with the small startup script and GSAP before enforcing it.

**Monitor:** public header probes and browser console errors after each release. Do not add universal SPA rewrites that turn errors into soft 404s.

## 4. Validate field experience and indexing — Medium

**Dependency:** owner access to Google Search Console/CrUX or enough public traffic for field data; connected services are not configured in this session.

**Reason:** local Lighthouse SEO 100 is not an indexing/ranking receipt. LCP remains ~2.44–2.55 s and lab TBT cannot establish INP.

**Accept:** check mobile p75 LCP <=2.5 s, INP <=200 ms and CLS <=0.1 when field data exists; run deployed mobile/desktop PageSpeed; review URL Inspection, canonical and sitemap state. Test Safari/Firefox and real phones, including header readability over the moving eye.

**Monitor:** GSC impressions/clicks for branded/service terms and real qualified inquiries. Avoid calling lab improvements ranking gains.

## 5. Strengthen service specificity and genuine trust — Medium

**Dependency:** founder-approved deliverables, real service boundaries, people/legal details and publishable evidence.

**Reason:** broad benefits alone give a buyer limited information. Portfolio/privacy/credentials cannot be invented by an SEO script.

**Accept:** visitors can understand what is included, how scope is agreed and what happens next. Add only consented, accurately labeled work/process evidence. Confirm data handling before publishing privacy/legal copy.

**Monitor:** common inquiry questions and whether prospects understand the services. This can be done without making the withheld portfolio public.

## 6. Plan useful service pages and evidence-led search research — Medium / later

**Dependency:** step 5 content and connected live keyword/SERP/backlink data.

**Reason:** a single homepage has limited topical depth. Separate genuinely useful service pages may support distinct intent; hash sections are not separate ranking pages.

**Accept:** unique service pages grounded in actual scope, linked from home with matching titles/headings/schema and sitemap entries. Validate search intent and query overlap before choosing URLs. No mass city swaps, fake comparisons or filler blog publishing.

**Monitor:** GSC landing-page/query changes and leads by service after a real baseline period. No rank/volume/competitor estimates were fabricated here.
