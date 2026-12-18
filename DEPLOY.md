# DEPLOY.md — pau5e.in v2 · Vercel Launch & Dec 21 Flip Checklist

> Hosting decision: **Vercel** (per Dec 17 founder override — Cloudflare Pages dropped so `api/submit-brief.js` works out of the box with the existing Google Form pitch backend).

---

## 1. Staging & Production Deploy on Vercel

1. **Connect Repo / Upload Project:**
   - Open your Vercel dashboard (`https://vercel.com`) and select the **PAU5E** project (or create a new Vercel project pointing at `pau5e-v2`).
   - Framework Preset: **Other** (zero-build static `index.html` + `tokens.css` + `fonts/` + `api/submit-brief.js`).
   - Build Command: *(leave empty)* · Output Directory: `.`
   - Vercel automatically reads `vercel.json` (immutable font cache headers, security headers, 20s function limit on `api/submit-brief.js`).
2. **Staging Preview (`new.pau5e.in` or Vercel Preview URL):**
   - Deploy first as a Preview or bind `new.pau5e.in` under **Project → Settings → Domains**.
   - Make **one clearly labeled test pitch submission** on the live staging URL and confirm it appears in the Google Form Responses tab (note: `api/submit-brief.js` validates origins for `https://www.pau5e.in`, `https://pau5e.in`, and `VERCEL_URL` preview URLs; if you bind `new.pau5e.in`, add `'https://new.pau5e.in'` to `allowedOrigin()` in `api/submit-brief.js` first).

---

## 2. 390px Real-Phone Checklist (Before Flipping Domain)

Open the staging URL on your actual phone (over mobile data / WhatsApp in-app browser AND Safari/Chrome):
- [ ] **Initial load (`scroll = 0`):** Only the giant `PAU5E` wordmark (red `5`) and `SCROLL ↓` appear—zero dim text peeking underneath.
- [ ] **Scroll dock:** Swiping up smoothly shrinks `PAU5E` to the top-left header and reveals `Good work starts with a pause.` cleanly.
- [ ] **Readable scale:** No tiny body text; `Clash Display` + `General Sans` + `Space Mono` render immediately with zero horizontal wobble/overflow.
- [ ] **All 9 sections readable:** Hero → `MORE. FASTER. LOUDER.` → Thesis (`01`) → About (`02`) → Services (`03` stacked cleanly on mobile) → Work (`04` dark crimson-slate section) → Rhythm (`05`) → FAQ (`06` accordions tap open/closed cleanly) → Contact Pitch Form + Footer (`07`).
- [ ] **Pitch form test:** Selecting a service (`Founder films`), filling name/email/brief, and tapping `Tell us what you're building →` returns `Your pitch has been recorded. Thank you.` (and `savar@pau5e.in` mailto link opens email app).

---

## 3. Pre-Flip Checks (Before Dec 21)

- [ ] **Instagram URL:** Send your live Instagram URL so we replace the unlinked `instagram` label in `index.html` footer before production flip.
- [ ] **Google Form settings:** Confirm the linked Google Form (`api/submit-brief.js`) is open to anyone (no sign-in required) and email notifications are enabled in Google Forms (`Responses → Get email notifications`).

---

## 4. Dec 21 Domain Flip & Freeze

1. In Vercel **Project → Settings → Domains**, assign `pau5e.in` and `www.pau5e.in` to the v2 production deployment (redirect `pau5e.in` → `www.pau5e.in` or vice versa cleanly).
2. Verify HTTPS + `/api/submit-brief` response on `https://www.pau5e.in`.
3. **THE FREEZE (Dec 21 → Dec 28):** Once flipped, **do not edit layout or polish** until **Episode 0** drops on **December 28**.
