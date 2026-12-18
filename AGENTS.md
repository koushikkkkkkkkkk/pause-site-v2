# AGENTS.md — pau5e.in v2 · autonomous build brief

> save this file as `AGENTS.md` in an empty project folder (e.g. `pau5e-v2/`) and point your agent at it. the agent runs everything in **TIER A** on its own, produces options + a report, and stops at the **TIER B** checkpoints — those are human-only.

---

## 0. roles

- **you (the agent)** = researcher + builder + QA. you gather, generate candidates, build sections, verify. you never make final taste decisions.
- **koushik** = creative director. he selects. your job is to make his selections take 10 seconds each by preparing exactly 3 strong options per decision.
- reference files if present in the folder: `pau5e_art_direction.md` (method), `pau5e_reference_stack.md` (tools). if absent, this file is self-sufficient.

## 1. mission + non-negotiables

build **pau5e.in v2**: a one-page site for PAU5E, a bangalore film studio for founders ("the studio documenting india's builder generation"). vanilla html/css/js, single file preferred, zero dependencies, no frameworks.

**non-negotiables:**
1. copy is LOCKED — use §2 verbatim. never invent, "improve," or reorder words. if copy seems missing, ask, don't guess.
2. one-page flow, section order fixed: hero → ticker(optional) → thesis → about → services → work → rhythm → faq → footer/contact.
3. ONE signature interaction max (candidate list in T5; human picks).
4. every section must pass at 390px width (phone) before it counts as done.
5. no template defaults: no pure white `#fff` background, no inter/roboto as identity font, no bootstrap-looking components, no gradient-purple SaaS energy. this studio is warm, filmic, editorial.
6. **hard deadline: dec 21.** if total agent work exceeds ~1 day of compute, stop and ship the strongest 4 sections (hero, thesis, services, work) and hide the rest.
7. work async: after each autonomous run, update `REPORT.md` (format in §8) and stop. never wait blocking on the human.

## 2. locked copy (verbatim — do not edit)

```
HERO
eyebrow: Creative studio — Bangalore
h1: Good work starts with a pause.
sub: We make films about the people building things — launch films, founder stories, and a series documenting India's builder generation.
cta: Tell us what you're building →   (mailto:savar@pau5e.in)
hero footnote: EP 0 — 12.28.2026 · scroll ↓

THESIS (01)
h2: We document the builder generation.
body: India is building things right now — startups, studios, side projects, one-person companies. Almost none of it is being filmed. PAU5E exists to point the camera at the people doing the work.

ABOUT (02)
PAU5E is a film studio for founders. Attention belongs to the people doing the building — not the agencies doing the posting. So we point the camera at the actual work: the build, the process, the launch. Films with a point of view, made about people with one.

SERVICES (03) "What we make."
01 Founder films (tag: Core) — Launch films, product stories, and founder reels that make people care about what you're shipping. Shot lean, edited sharp, delivered in weeks — not months.
02 The builder generation — our series (tag: Original IP) — Our own docuseries. We sit with the people building India's next things and film the story honestly. It's free to watch. Want your build documented? Tell us what you're building.
03 Brand & web (tag: On request) — The foundation underneath the film — identity, site, and a social presence that matches it. We take these on when the project calls for them.

WORK (04) dark section
h2: Episode 0 drops on December 28.
body: We're a young studio, so we'll say the honest thing: our portfolio is one film — being shot right now. The best way to judge a studio is to watch it work. So we're publishing everything we make, starting with our own.
slate block: PAU5E ORIGINALS — SLATE 001 · EPISODE 0 · 12.28.2026 — WATCH THIS SPACE

RHYTHM (05)
h2: Listen first. Make with purpose.
01 Listen — Understand what you're building and who it's for.
02 Define — Agree on the story, not just the deliverable.
03 Make — Film it, cut it, make it worth watching.
04 Refine — Review together, sharpen, ship.

FAQ (06) "A little more clarity."
Who is PAU5E for? → Founders, builders, studios — anyone shipping something worth filming.
Do you only make films? → Films are the core. Brand, web, and social are the supporting layer — we take them on when the project genuinely calls for them.
Do you have packages or prices? → Scope and pricing are shaped around your goals and the work involved. Tell us what you're building and we'll shape it with you.
What does the process look like? → Listen, define, make, refine. A conversation first, a film after.

FOOTER (07)
lead: Four students in Bangalore who build things — and film the people who build things. You're watching episode zero of it.
cta: Tell us what you're building →
bigword: PAU5E
meta: © 2026 pau5e — bangalore · instagram · linkedin · youtube · savar@pau5e.in · EP 0 — 12.28.2026

META
title: PAU5E — founder films & the builder generation
description: A Bangalore studio making launch films, founder stories, and a docuseries about India's builder generation.
```

## 3. workspace layout to create

```
pau5e-v2/
├── AGENTS.md            (this file)
├── REPORT.md            (your running log — format §8)
├── index.html           (the build)
├── tokens.css           (palette + type + motion tokens)
├── refs/
│   ├── gallery/         (screenshot + meta.json per ref)
│   └── SHORTLIST.md     (30-ref longlist → human cuts to 10)
├── assets/ia/           (archive.org downloads + contact-sheet.html)
├── fonts/               (downloaded woff2 + LICENSE notes)
├── candidates/
│   ├── palette-1.html palette-2.html palette-3.html
│   ├── type-1.html type-2.html type-3.html
│   └── interaction-1.html interaction-2.html interaction-3.html
└── qa/                  (per-section screenshots 390px + 1440px)
```

## 4. TIER A — run autonomously, in order, without asking

**T1 · gallery longlist.** using your browser: visit minimal.gallery, siteinspire.co.uk, godly.website, land-book.com, onepagelove.com, httpster.net, lapa.ninja. collect **30 candidate references** that fit: typographic / editorial / filmic / warm / restrained. for each: full-page screenshot, url, extracted fonts + colors (from page source if possible), one-line style note. write `refs/SHORTLIST.md` ranked by fit, and mark your top-8 with reasoning. do NOT pick the final 10 — human cuts.

**T2 · heritage vault.** `pip install internetarchive`, then search + download into `assets/ia/`: film countdown leaders, film title cards, prelinger ephemeral clips relevant to "startup / workshop / machine / city" (public domain only). build `contact-sheet.html` thumbnailing everything. note license/creator per item in `assets/ia/SOURCES.md`. these serve as design reference + possible episode-0 texture. if network blocks downloads, log it and continue.

**T3 · type candidates.** from fontshare.com (free license) + uncut.wtf + google fonts: assemble **3 type trios** (display + text + mono). download woff2 into `fonts/`, build 3 specimen pages (`candidates/type-N.html`) rendering THE LOCKED HERO COPY in each trio at 3 sizes. prefer: clash display / cabinet grotesk / general sans / satoshi / switzer zone — but surprise is allowed if the specimen justifies it. no inter/roboto as identity.

**T4 · palette candidates.** build 3 palette pages rendering full sections in each. constraints: warm paper background (never `#fff`), ink near-black, ONE accent, ≤3 colors total. zones to explore: warm bone+oxblood · warm gray+signal orange · cream+deep green+chromium yellow · charcoal+bone+red (film-leader energy). render the WORK section dark variant in each too.

**T5 · interaction candidates.** research codrops (tympanus.net) + your own craft: build 3 demo pages, each implementing ONE candidate signature interaction on the locked hero copy. candidates must include: **(a) the pause interaction** — pressing space or a button freezes the entire site (animations halt, timecode counter stops, a film-slate bar drops in reading "PAUSED — good work starts with a pause"); invent (b) and (c) freely in the same conceptual league (film-language interactions: leader countdown on load, sprocket-edge scrollbar, frame-stepper hero, etc.). each demo = one self-contained html.

**T6 · build the sections.** once human returns picks (TIER B-2), assemble `index.html` + `tokens.css` from the chosen trio/palette/interaction with the locked copy, all 9 sections, responsive, single file, no deps. while awaiting picks: pre-build section skeletons with token placeholders so assembly is fast.

**T7 · self-QA loop.** for every section: screenshot at 390px AND 1440px into `qa/`, check console errors, check copy against §2 character-by-character, run this audit and fix violations yourself:
> audit this section against: no pure-white bg · no template defaults · copy matches locked §2 exactly · one accent color · type hierarchy holds at 390px · loads fast (no heavy assets inline). name violations, apply smallest fixes, do not redesign.

**T8 · deploy prep.** produce `DEPLOY.md`: exact cloudflare pages steps (drag-drop + github route), staging-subdomain plan (`new.pau5e.in`), the 390px phone-check list for the human, and the domain-flip checklist for dec 21. you cannot create accounts — leave every account-requiring click to the human with precise instructions.

## 5. TIER B — human-only checkpoints (agent stops here, never proceeds past without input)

1. **accounts (5 min):** free a1.gallery account IF you want the agent MCP-wired to it (optional — T1 already covers references); cloudflare account at deploy time.
2. **the three picks (10 min):** cut SHORTLIST 30→10 · pick type trio · pick palette · pick signature interaction. all options will be waiting as rendered pages.
3. **section approvals:** after T6, human reviews qa/ screenshots (or live preview) per section. agent fixes on feedback.
4. **deploy + flip (dec 21):** human does cloudflare steps, phone-checks staging, flips pau5e.in.
5. **the freeze:** after flip, site is frozen until episode 0 (dec 28). agent must refuse site-polish requests after freeze unless copy of new work arrives.

## 6. standing rules for the agent

- if a tool/site blocks you, note it in REPORT.md and route around (alternate gallery / manual screenshot). never stall >10 min on one blocker.
- free-tier caps (21st.dev 2/day, velox 3/day) exist — you likely won't need them; vanilla-first. hitting caps = stop that thread, not wait.
- all downloads: record source url + license in a SOURCES file next to the asset. public domain only for ia footage.
- never touch: `pau5e_site_copy.md` content, §2 copy, the deadline, the section order.
- when in doubt between pretty and fast: fast. between clever and clear: clear.

## 7. budget

total autonomous compute target: ≤1 day across all runs. if exceeded → execute the 4-section cut (§1.6), update REPORT.md with what shipped vs. what's parked.

## 8. REPORT.md format (append per run)

```
## run N — <date> <duration>
did: <tasks completed, files produced>
options awaiting human: <which candidates, where they live>
blocked: <what + workaround taken>
next: <what tier-A work remains>
human checklist: <exact 10-minute actions>
```

---

## 9. Human Direction Overrides (2026-12-17)

- **Locked Copy:** §2 above is confirmed verbatim.
- **Pitch Form:** Carry over the interactive pitch form from v1 (`api/submit-brief.js` → Google Form) alongside the `savar@pau5e.in` email fallback.
- **Social Links:** PAU5E has Instagram (handle/URL TBD by founder); LinkedIn and YouTube do not exist yet and should be omitted/unlinked until confirmed.
- **Art Direction / Anti-Moodboard:** Keep bold, high-contrast, in-your-face typography and dark + red energy (and keep the `MORE. FASTER. LOUDER.` pause concept as a strong option). Hard anti-goals: **no weird gradients**, **no boring fonts**, **no small fonts**. Everything must feel bold and in-your-face.
- **Hosting / Deploy:** Ditch Cloudflare Pages; keep Vercel (`vercel.json` + `api/submit-brief.js`) for deployment when ready.
- **A1 Gallery MCP:** Founder may wire A1 Gallery MCP later; proceed with T1 using public galleries now.
- Before building or changing UI, read DESIGN.md.
