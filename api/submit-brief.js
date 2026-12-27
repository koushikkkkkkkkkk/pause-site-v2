const FORM_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSc6BTeREiaBrgUmtMXIIK5bTyRfZsK8ghdkcWyaMEMBFe5bfw/formResponse?hl=en';
const MAX_BYTES = 16 * 1024;
const SERVICES = new Set([
  'Founder films',
  'The builder generation — our series',
  'Brand & web',
]);

function reply(res, status, errorCode, message) {
  res.statusCode = status;
  res.end(JSON.stringify(errorCode ? { ok: false, errorCode, message } : { ok: true, message }));
}

function allowedOrigin(origin) {
  const allowed = new Set(['https://www.pau5e.in', 'https://new.pau5e.in', 'https://pau5e.in']);
  const preview = process.env.VERCEL_URL;
  if (preview && /^[a-z0-9.-]+(?::\d+)?$/i.test(preview)) allowed.add(`https://${preview}`);
  if (process.env.NODE_ENV !== 'production') {
    allowed.add('http://localhost:5173');
    allowed.add('http://127.0.0.1:5173');
    allowed.add('http://localhost:3000');
    allowed.add('http://127.0.0.1:3000');
  }
  return typeof origin === 'string' && allowed.has(origin);
}

function validEmail(email) {
  if (typeof email !== 'string' || email.length > 254 || /\s/.test(email)) return false;
  const parts = email.split('@');
  if (parts.length !== 2) return false;
  const [local, domain] = parts;
  if (!local || local.length > 64 || !/^[a-z0-9!#$%&'*+/=?^_`{|}~.-]+$/i.test(local)
    || local.startsWith('.') || local.endsWith('.') || local.includes('..')) return false;
  const labels = domain.split('.');
  return domain.length <= 253 && labels.length >= 2
    && labels.every(label => label.length <= 63 && /^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/i.test(label))
    && /^[a-z]{2,63}$/i.test(labels.at(-1));
}

async function readBody(req) {
  const length = req.headers?.['content-length'];
  if (length !== undefined && (!/^\d+$/.test(String(length)) || Number(length) > MAX_BYTES)) {
    throw new Error('size');
  }
  let raw = req.body;
  if (raw === undefined) {
    const chunks = [];
    let bytes = 0;
    for await (const chunk of req) {
      const buffer = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
      bytes += buffer.length;
      if (bytes > MAX_BYTES) throw new Error('size');
      chunks.push(buffer);
    }
    raw = Buffer.concat(chunks);
  }
  if (Buffer.isBuffer(raw)) {
    if (raw.length > MAX_BYTES) throw new Error('size');
    raw = raw.toString('utf8');
  }
  if (typeof raw === 'string') {
    if (Buffer.byteLength(raw) > MAX_BYTES) throw new Error('size');
    return JSON.parse(raw);
  }
  if (Buffer.byteLength(JSON.stringify(raw) ?? '') > MAX_BYTES) throw new Error('size');
  return raw;
}

export default async function submitBrief(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return reply(res, 405, 'METHOD_NOT_ALLOWED', 'Use POST to submit a pitch.');
  }
  if (!allowedOrigin(req.headers?.origin)) return reply(res, 403, 'ORIGIN_NOT_ALLOWED', 'Submission is not permitted.');
  if (!/^application\/json(?:\s*;.*)?$/i.test(req.headers?.['content-type'] ?? '')) {
    return reply(res, 415, 'UNSUPPORTED_MEDIA_TYPE', 'Submit your pitch as JSON.');
  }
  let body;
  try {
    body = await readBody(req);
  } catch (error) {
    return reply(res, 400, 'INVALID_BRIEF', error.message === 'size' ? 'The pitch is too large.' : 'Invalid pitch.');
  }
  if (!body || typeof body !== 'object' || Array.isArray(body)
    || typeof body.name !== 'string' || typeof body.message !== 'string'
    || !validEmail(body.email) || !Array.isArray(body.services) || body.services.length > 3
    || body.services.some(service => !SERVICES.has(service))
    || (body.website !== undefined && (typeof body.website !== 'string' || body.website.length > 0))) {
    return reply(res, 400, 'INVALID_BRIEF', 'Invalid pitch.');
  }
  const name = body.name.trim();
  const message = body.message.trim();
  if (!name || name.length > 120 || message.length < 10 || message.length > 4000) {
    return reply(res, 400, 'INVALID_BRIEF', 'Invalid pitch.');
  }
  const payload = new URLSearchParams({
    'entry.971340714': name,
    'entry.1045168007': body.email,
    'entry.1443957148': [...new Set(body.services)].join(', ') || 'Not yet decided',
    'entry.1613321142': message,
    fvv: '1',
    pageHistory: '0',
  });
  try {
    const response = await fetch(FORM_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: payload,
      redirect: 'manual',
      signal: AbortSignal.timeout(10_000),
    });
    if (response.status !== 200) return reply(res, 502, 'SUBMISSION_UNCONFIRMED', 'We could not confirm your pitch was recorded.');
    const html = await response.text();
    const text = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
      .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '')
      .replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ');
    if (!/\bYour response has been recorded\b/i.test(text)) {
      return reply(res, 502, 'SUBMISSION_UNCONFIRMED', 'We could not confirm your pitch was recorded.');
    }
    return reply(res, 200, null, 'Your pitch has been recorded. Thank you.');
  } catch (error) {
    const timeout = error?.name === 'TimeoutError' || error?.name === 'AbortError';
    return reply(res, timeout ? 504 : 502, 'SUBMISSION_UNCONFIRMED',
      'We could not confirm your pitch was recorded. It may have been received; please check before submitting again.');
  }
}
