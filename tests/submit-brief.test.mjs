import test from 'node:test';
import assert from 'node:assert/strict';
import { Readable } from 'node:stream';
import submitBrief from '../api/submit-brief.js';

const valid = { name: '  Alex & Co  ', email: 'alex+brief@example.com', message: '  A thoughtful project brief.  ', services: ['Brand & strategy', 'Web design', 'Web design'], website: '' };

test('submit brief API contract (mock upstream only)', { concurrency: false }, async t => {
  const originalFetch = globalThis.fetch;
  const originalPreview = process.env.VERCEL_URL;
  const originalMode = process.env.NODE_ENV;
  t.after(() => {
    globalThis.fetch = originalFetch;
    if (originalPreview === undefined) delete process.env.VERCEL_URL;
    else process.env.VERCEL_URL = originalPreview;
    if (originalMode === undefined) delete process.env.NODE_ENV;
    else process.env.NODE_ENV = originalMode;
  });
  process.env.NODE_ENV = 'production';
  process.env.VERCEL_URL = 'pau5e-test.vercel.app';
  let calls;
  let upstream;
  async function invoke({ body = valid, method = 'POST', headers = {}, stream } = {}) {
    calls = [];
    globalThis.fetch = async (...args) => {
      calls.push(args);
      return upstream ? upstream(...args) : { status: 200, text: async () => '<div>Your response has been recorded.</div>' };
    };
    const req = stream ? Readable.from(stream) : { body };
    req.method = method;
    req.headers = { origin: 'https://www.pau5e.in', 'content-type': 'application/json', ...headers };
    const res = {
      headers: {},
      setHeader(key, value) { this.headers[key] = value; },
      end(value) { this.body = JSON.parse(value); },
    };
    await submitBrief(req, res);
    assert.equal(res.headers['Cache-Control'], 'no-store');
    assert.equal(res.headers['Content-Type'], 'application/json; charset=utf-8');
    return res;
  }
  async function reject(options, status) {
    const res = await invoke(options);
    assert.equal(res.statusCode, status);
    assert.equal(res.body.ok, false);
    assert.equal(calls.length, 0);
    return res;
  }

  await t.test('encoded fixed mapping, trimming, deduplication and no extra forwarding', async () => {
    const res = await invoke({ body: { ...valid, secret: 'never forward' } });
    assert.deepEqual(res.body, { ok: true, message: 'Your brief has been recorded. Thank you.' });
    assert.equal(res.statusCode, 200);
    assert.equal(calls.length, 1);
    const [url, options] = calls[0];
    assert.equal(url, 'https://docs.google.com/forms/d/e/1FAIpQLSc6BTeREiaBrgUmtMXIIK5bTyRfZsK8ghdkcWyaMEMBFe5bfw/formResponse?hl=en');
    assert.equal(options.method, 'POST');
    assert.equal(options.redirect, 'manual');
    assert.ok(options.signal instanceof AbortSignal);
    assert.equal(options.headers['Content-Type'], 'application/x-www-form-urlencoded');
    assert.ok(options.body instanceof URLSearchParams);
    assert.deepEqual(Object.fromEntries(options.body), {
      'entry.971340714': 'Alex & Co', 'entry.1045168007': valid.email,
      'entry.1443957148': 'Brand & strategy, Web design', 'entry.1613321142': 'A thoughtful project brief.', fvv: '1', pageHistory: '0',
    });
    assert.match(options.body.toString(), /Alex\+%26\+Co/);
  });
  await t.test('empty services uses explicit fallback', async () => {
    await invoke({ body: { ...valid, services: [] } });
    assert.equal(calls[0][1].body.get('entry.1443957148'), 'Not yet decided');
  });
  await t.test('invalid fields reject before contacting Google', async () => {
    const patches = [
      { name: '' }, { name: '   ' }, { name: 'a'.repeat(121) }, { name: 1 },
      ...['a@b', 'a b@example.com', 'a\n@example.com', '.a@example.com', 'a..b@example.com', 'a@-example.com', 'a@example_.com', 'a@@example.com', 'a@example.c', `${'a'.repeat(65)}@example.com`, `a@${'b'.repeat(250)}.com`].map(email => ({ email })),
      { message: 'short' }, { message: ' '.repeat(20) }, { message: 'a'.repeat(4001) }, { message: null },
      { services: ['Unknown'] }, { services: ['web design'] }, { services: [null] }, { services: 'Web design' },
      { services: Array(4).fill('Web design') }, { website: 'bot' }, { website: ' ' }, { website: 2 },
    ];
    for (const patch of patches) await reject({ body: { ...valid, ...patch } }, 400);
    for (const body of [null, [], 'broken JSON', '42']) await reject({ body }, 400);
  });
  await t.test('raw JSON and stream accepted; malformed and oversized bodies rejected', async () => {
    assert.equal((await invoke({ body: JSON.stringify(valid) })).statusCode, 200);
    assert.equal((await invoke({ stream: [Buffer.from(JSON.stringify(valid))] })).statusCode, 200);
    await reject({ stream: ['{broken'] }, 400);
    await reject({ body: 'é'.repeat(9000) }, 400);
    await reject({ body: { ...valid, extra: 'x'.repeat(17000) } }, 400);
    await reject({ stream: ['x'.repeat(9000), 'x'.repeat(9000)] }, 400);
    await reject({ headers: { 'content-length': '16385' } }, 400);
    await reject({ headers: { 'content-length': 'invalid' } }, 400);
    await reject({ body: 'x'.repeat(17000), headers: { 'content-length': '1' } }, 400);
  });
  await t.test('method, origin and MIME enforcement', async () => {
    for (const method of ['GET', 'PUT', 'OPTIONS']) {
      assert.equal((await reject({ method }, 405)).headers.Allow, 'POST');
    }
    for (const origin of [undefined, 'https://evil.test', 'https://www.pau5e.in.evil.test', 'http://pau5e.in', 'https://pau5e.in/', 'http://localhost:5173']) {
      await reject({ headers: { origin, host: 'www.pau5e.in' } }, 403);
    }
    for (const origin of ['https://pau5e.in', 'https://pau5e-test.vercel.app']) {
      assert.equal((await invoke({ headers: { origin } })).statusCode, 200);
    }
    process.env.NODE_ENV = 'development';
    for (const origin of ['http://localhost:5173', 'http://127.0.0.1:5173']) {
      assert.equal((await invoke({ headers: { origin } })).statusCode, 200);
    }
    process.env.NODE_ENV = 'production';
    for (const mime of [undefined, 'text/plain', 'application/jsonp']) await reject({ headers: { 'content-type': mime } }, 415);
    assert.equal((await invoke({ headers: { 'content-type': 'application/json; charset=utf-8' } })).statusCode, 200);
  });
  await t.test('Google errors, closed forms, login and redirects are unconfirmed', async () => {
    for (const [status, html] of [[200, 'This form is closed'], [200, 'Sign in to continue'], [200, 'This is a required question'], [200, '<script>Your response has been recorded</script>'], [302, ''], [500, '']]) {
      upstream = async () => ({ status, text: async () => html });
      const res = await invoke();
      assert.equal(res.statusCode, 502);
      assert.equal(res.body.errorCode, 'SUBMISSION_UNCONFIRMED');
      assert.equal(calls.length, 1);
    }
  });
  await t.test('timeout and network failure never retry and warn of possible receipt', async () => {
    for (const name of ['TimeoutError', 'AbortError', 'TypeError']) {
      upstream = async () => { throw Object.assign(new Error('private upstream details'), { name }); };
      const res = await invoke();
      assert.equal(res.statusCode, name === 'TypeError' ? 502 : 504);
      assert.equal(res.body.errorCode, 'SUBMISSION_UNCONFIRMED');
      assert.match(res.body.message, /may have been received/);
      assert.equal(calls.length, 1);
      assert.ok(!JSON.stringify(res.body).includes('private upstream details'));
    }
    upstream = undefined;
  });
});
