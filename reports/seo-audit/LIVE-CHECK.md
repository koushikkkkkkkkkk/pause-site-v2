# Read-only public-host check

Date: 7 October 2026. These observations precede any deployment of the changes in this audit. No authenticated service or private dashboard was accessed.

| Request | Observed result |
|---|---|
| `https://pau5e.in/` (HEAD) | 308, Location `https://www.pau5e.in/` |
| `https://www.pau5e.in/` (HEAD + content fetch) | 200, HTML; Cloudflare/Vercel response headers; HTTPS/HSTS present |
| `https://www.pau5e.in/robots.txt` | 200; `User-agent: *`, `Allow: /`, sitemap points to `http://127.0.0.1:5173/sitemap.xml` |
| `https://www.pau5e.in/sitemap.xml` | 200 XML; only loc is `http://127.0.0.1:5173/`; includes priority/changefreq |
| `https://www.pau5e.in/llms.txt` | 200; home and internal brand-guideline links point to localhost |
| `https://www.pau5e.in/not-a-real-page` (HEAD) | 404; not a 200 homepage fallback |

The public content fetch still showed “Our proposed rhythm,” “Not yet,” “Draft your brief” and wording that the form would be sent directly to the inbox. The current source corrects this, but a source edit is not proof of a public release.

The live response did not expose X-Content-Type-Options, X-Frame-Options, or Referrer-Policy in the inspected homepage header response. The newly added `vercel.json` must be deployed and re-probed to confirm those headers through Cloudflare.

This check did not measure public rankings, Google indexing, CrUX, field INP, backlinks, WAF bot verification, authenticated business profiles, inbox delivery or live Lighthouse scores. The numeric lab results elsewhere in this report are from isolated local production output.
