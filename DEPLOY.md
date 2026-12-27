# DEPLOY.md — pau5e.in v2 · Vercel Launch & Dec 21 Flip Checklist

> Hosting decision: **Vercel** (per Dec 17 founder override — Cloudflare Pages dropped so `api/submit-brief.js` works out of the box with the existing Google Form pitch backend).

---

## 1. Staging & Production Deploy on Vercel

1. **Connect Repo / Upload Project:**
   - Open your Vercel dashboard (`https://vercel.com`) and select the **PAU5E** project (or create a new Vercel project pointing at `pau5e-v2`).
   - Framework Preset: **Other** (zero-build static `index.html` + `tokens.css` + `fonts/` + `api/submit-brief.js`).
   - Build Command: *(leave empty)* · Output Directory: `.`
   - The Vercel configuration sets a 20-second function limit, security headers and long-lived caching for fonts and versioned plates. Bump the plates directory version when replacing cached images.
2. **Staging Preview (`new.pau5e.in` or Vercel Preview URL):**
   - Deploy first as a Preview or bind `new.pau5e.in` under **Project → Settings → Domains**.
   - Send one clearly labeled staging pitch and verify it in Google Forms Responses. The form accepts the production domains, `new.pau5e.in` and the preview URL in `VERCEL_URL`.

---

## 2. 390px Real-Phone Checklist (Before Flipping Domain)

Open the staging URL on your actual phone (over mobile data / WhatsApp in-app browser AND Safari/Chrome):
- [ ] **First visit** shows the full PAU5E mark. It settles into the header automatically. Reloading in the same tab or using reduced motion skips the intro.
- [ ] **Navigation** returns when scrolling up. Check section links and Next Plate. Check the eye fade, pause section and footer, then repeat with reduced motion enabled.
- [ ] **Readable scale** with Archivo Black headings, the Bricolage Grotesque mark, Instrument Sans and Space Mono. Check for clipping and horizontal overflow.
- [ ] **All sections readable** Hero → `MORE. FASTER. LOUDER.` → Thesis (`01`) → About (`02`) → Services (`03` stacked cleanly on mobile) → Rhythm (`05`) → FAQ (`06` accordions tap open/closed cleanly) → Contact Pitch Form + Footer (`07`).
- [ ] **Pitch flow** keeps service choices after Continue to pitch. Confirm the staging submission once, verify the email fallback, and avoid retrying an unconfirmed pitch until you check Responses.

---

## 3. Pre-Flip Checks (Before Dec 21)

- [ ] Leave Instagram out until the founder confirms the account URL.
- [ ] Verify the preview image at `/assets/pau5e.png`, portrait and landscape plates, `/robots.txt` and `/sitemap.xml` on staging.
- [ ] **Google Form settings:** Confirm the linked Google Form (`api/submit-brief.js`) is open to anyone (no sign-in required) and email notifications are enabled in Google Forms (`Responses → Get email notifications`).

---

## 4. Dec 21 Domain Flip & Freeze

1. Assign both production domains in Vercel. Redirect `www.pau5e.in` to `pau5e.in` to match the canonical, social metadata and sitemap.
2. Verify HTTPS, the social image and the pitch endpoint on `https://pau5e.in`.
3. **THE FREEZE (Dec 21 → Dec 28):** Once flipped, **do not edit layout or polish** until **Episode 0** drops on **December 28**.
