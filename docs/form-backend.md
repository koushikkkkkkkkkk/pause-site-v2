# PAU5E project-brief backend

## What is connected

`api/submit-brief.js` is a Vercel Node function at **POST `/api/submit-brief`**. The website sends name, email, project message and selected services; it no longer opens an email app when submitting. The standalone public email link is retained as a fallback.

The supplied public responder form is:
https://docs.google.com/forms/d/e/1FAIpQLSc6BTeREiaBrgUmtMXIIK5bTyRfZsK8ghdkcWyaMEMBFe5bfw/viewform

Public-field mapping inspected from that form on 7 October 2026:

| Website field | Google question | Google entry ID | Required |
|---|---|---|---|
| `name` | Name | `entry.971340714` | Yes |
| `email` | Email | `entry.1045168007` | Yes |
| `services` | Services | `entry.1443957148` | No |
| `message` | Project Brief | `entry.1613321142` | Yes |

Services are joined with commas; no selection records “Not yet decided.” Timestamping is handled by Google Forms. The hidden website honeypot is checked by our function and never forwarded to Google. No referrer, cookies, tokens, tracking data or unrelated fields are forwarded.

## Vercel setup — no secret needed for this public form

1. Deploy this changed project through the existing Vercel connection. No deployment was performed by this implementation task.
2. Vercel discovers the root `api/submit-brief.js` function alongside the Vite `dist/` output. `vercel.json` sets a 20-second function limit; the Google request has a 10-second timeout.
3. Keep the Google Form accepting responses and accessible without Google sign-in. Do not enable “Limit to 1 response,” organization-only access, file upload or other features that require respondent authentication.
4. In Google Forms, open **Responses → Link to Sheets** if you want a spreadsheet. Saving a form response does not automatically link a Sheet.
5. For notification emails, use the Form's Responses menu to enable **Get email notifications for new responses**. The Vercel function records a response; it does not send an email notification or verify inbox delivery itself.
6. After deployment, make one clearly identified test submission and check the Google Form Responses tab for all four values. This has not been done automatically, to avoid adding fake leads.

The function permits requests from `https://www.pau5e.in`, `https://pau5e.in`, and its exact `VERCEL_URL` preview host. If you add another production domain, update the explicit origin list. No wildcard CORS or host-header-derived authorization is used.

## Validation and safety

- Only JSON POST requests; max payload 16 KB.
- Trimmed name 1–120 characters; email syntax/length/domain-label validation; trimmed brief 10–4000 characters.
- Services must be an array of the site's three exact allowed service names, maximum three entries; duplicates removed.
- Nonempty honeypot, malformed payload, invalid email or incomplete fields are rejected before contacting Google.
- Browser validation is convenience; server validation is authoritative. Email syntax checks **do not prove ownership or deliverability**. Verified email ownership requires a separate verification flow.
- Google response must return 200 and its recorded-response confirmation. An error page with HTTP 200 is not success. No automatic backend or frontend retry is used.
- Timeouts/network ambiguity may mean the response was recorded but the confirmation was lost. Values are preserved; users are warned to check by direct email before resubmitting.
- Controls are locked while sending; a successful receipt prevents repeated clicks until the visitor edits the brief. This is client duplicate prevention, **not durable server idempotency**.
- Origin checks/honeypots are not authentication and do not stop a determined bot from forging requests. **No durable distributed rate limiter or CAPTCHA is configured.** Configure Vercel Firewall rate limiting for `/api/submit-brief` in your project dashboard, or add a managed store/challenge before exposure to significant abuse. Do not use an in-memory function counter and call it reliable rate limiting.
- Request bodies, Google response HTML and private errors are not logged by the handler. Google still receives the inquiry fields. Confirm your privacy/retention policy and access to the responses/Sheet.

## Google Forms compatibility

This uses Google's public form-response endpoint, **not an official Google Forms response-creation API**. Google can change the endpoint/confirmation HTML. Deleting/recreating questions changes entry IDs. Custom confirmation text must retain the recorded-response wording or the function will conservatively report an unconfirmed submission. Recheck the mapping and confirmation when changing the form; keep failure states visible rather than silently reporting success.

## Local verification

```sh
npm run lint
npm run test:unit
npm test
```

Node tests exercise the actual handler with mocked upstream replies. Browser tests intercept `/api/submit-brief`, so they test the frontend contract without sending test leads to Google. These checks **do not prove a response arrived in the live Google Form**.

Implementation verification: `npm run lint` passed, `npm run test:unit` passed 11 tests (including the nested API contract cases), and `npm test` built the production bundle and passed 28 browser tests. A headless contact screenshot shows the success UI using an explicitly mocked recorded-response receipt. No real Google submission, deployment, commit or push was performed.

`npm run dev` and Vite preview serve the frontend only; they do not execute Vercel Functions. Use Vercel's development runtime (`npx vercel dev`, after account/project setup) or a deployed Vercel preview for a real endpoint test. The function allows localhost:5173 only outside production. Never share Vercel/Google credentials in chat or frontend source.
