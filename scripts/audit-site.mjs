// Reproducible local production audit. Never uses an attached browser/profile.
import { spawn } from 'node:child_process';
import { mkdir, writeFile, stat } from 'node:fs/promises';
import { chromium } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import lighthouse from 'lighthouse';
import { launch } from 'chrome-launcher';

const phase = process.argv[2] || 'after';
if (!/^[a-z-]+$/.test(phase)) throw new Error('Use a simple audit label.');
const output = `reports/seo-audit/evidence/${phase}`;
await mkdir(output, { recursive: true });
const origin = 'http://127.0.0.1:4175';
const server = spawn(process.execPath, ['node_modules/vite/bin/vite.js', 'preview', '--host', '127.0.0.1', '--port', '4175', '--strictPort'], { stdio: 'pipe' });
let serverOutput = '';
server.stdout.on('data', text => { serverOutput += text; });
server.stderr.on('data', text => { serverOutput += text; });
let browser;
let chrome;
try {
  for (let attempt = 0; attempt < 60; attempt++) {
    if (server.exitCode !== null) throw new Error(`Preview exited: ${serverOutput}`);
    try { if ((await fetch(origin)).ok) break; } catch { /* wait for startup */ }
    if (attempt === 59) throw new Error('Preview startup timed out');
    await new Promise(resolve => setTimeout(resolve, 100));
  }
  browser = await chromium.launch();
  const raw = await (await fetch(origin)).text();
  const evidence = { phase, measuredAt: new Date().toISOString(), origin, rawHtmlBytes: Buffer.byteLength(raw), pages: {}, endpoints: {}, assets: {} };
  for (const [label, width, height] of [['desktop', 1440, 900], ['mobile', 390, 844]]) {
    const context = await browser.newContext({ viewport: { width, height }, reducedMotion: 'reduce' });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(origin);
    await page.evaluate(() => document.fonts.ready);
    const markup = await page.evaluate(() => ({
      title: document.title,
      description: document.querySelector('meta[name="description"]')?.content,
      canonical: document.querySelector('link[rel="canonical"]')?.href,
      robots: document.querySelector('meta[name="robots"]')?.content,
      headings: Array.from(document.querySelectorAll('h1,h2,h3')).map(el => ({ level: el.tagName, text: el.textContent.trim() })),
      brokenFragments: Array.from(document.querySelectorAll('a[href^="#"]')).map(a => a.getAttribute('href')).filter(href => !document.getElementById(href.slice(1))),
      wordCount: document.querySelector('main').innerText.split(/\s+/).filter(Boolean).length,
      overflows: document.documentElement.scrollWidth > innerWidth,
      images: Array.from(document.images).map(image => ({ src: image.getAttribute('src'), alt: image.getAttribute('alt'), width: image.width, height: image.height })),
      schema: Array.from(document.querySelectorAll('script[type="application/ld+json"]')).map(el => JSON.parse(el.textContent)),
    }));
    for (const faq of await page.locator('.faq-item').all()) await faq.evaluate(el => { el.open = true; });
    const axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
    evidence.pages[label] = { ...markup, errors, axeViolations: axe.violations, axeIncomplete: axe.incomplete.map(item => ({ id: item.id, nodes: item.nodes.map(node => node.target) })) };
    await page.screenshot({ path: `${output}/${label}.png`, fullPage: true });
    await context.close();
  }
  const nojs = await browser.newPage({ javaScriptEnabled: false });
  await nojs.goto(origin);
  evidence.noJavaScript = { h1: await nojs.locator('h1').innerText(), serviceCount: await nojs.locator('.service-title').count(), submitDisabled: await nojs.locator('button[type="submit"]').isDisabled() };
  await nojs.close();
  for (const path of ['/robots.txt', '/sitemap.xml', '/llms.txt', '/llms-full.txt', '/studio.md', '/404.html', '/not-a-real-page']) {
    const response = await fetch(origin + path);
    evidence.endpoints[path] = { status: response.status, contentType: response.headers.get('content-type'), body: path.endsWith('.txt') || path.endsWith('.xml') ? await response.text() : undefined };
  }
  for (const path of ['public/eyeani.gif', 'public/eye-still.png', 'public/pauselogo.jpeg', 'public/fonts/geist-latin-variable.woff2']) evidence.assets[path] = (await stat(path)).size;
  await writeFile(`${output}/evidence.json`, JSON.stringify(evidence, null, 2));
  await browser.close(); browser = null;
  chrome = await launch({ chromePath: chromium.executablePath(), chromeFlags: ['--headless', '--no-sandbox'], logLevel: 'silent' });
  evidence.lighthouse = {};
  for (const formFactor of ['mobile', 'desktop']) {
    const result = await lighthouse(origin, { port: chrome.port, output: 'json', logLevel: 'error', onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo', 'agentic-browsing'], ...(formFactor === 'desktop' ? { formFactor: 'desktop', screenEmulation: { mobile: false, width: 1440, height: 900, deviceScaleFactor: 1, disabled: false } } : {}) });
    await writeFile(`${output}/lighthouse-${formFactor}.json`, result.report);
    const { lhr } = result;
    const agentChecks = lhr.categories['agentic-browsing']?.auditRefs.map(ref => ({ id: ref.id, score: lhr.audits[ref.id].score, mode: lhr.audits[ref.id].scoreDisplayMode, weight: ref.weight })) || [];
    const counted = agentChecks.filter(check => check.weight > 0 && check.score !== null && !['informative', 'notApplicable', 'manual'].includes(check.mode));
    evidence.lighthouse[formFactor] = { version: lhr.lighthouseVersion, scores: Object.fromEntries(Object.entries(lhr.categories).map(([key, value]) => [key, value.score])), metrics: Object.fromEntries(['largest-contentful-paint', 'cumulative-layout-shift', 'total-blocking-time', 'speed-index'].map(key => [key, lhr.audits[key]?.numericValue])), failures: Object.entries(lhr.audits).filter(([, audit]) => audit.score !== null && audit.score < 1 && audit.scoreDisplayMode === 'binary').map(([id, audit]) => ({ id, title: audit.title, description: audit.description })), warnings: lhr.runWarnings };
    evidence.lighthouse[formFactor].agentic = { fraction: `${counted.filter(check => check.score === 1).length}/${counted.length}`, checks: agentChecks };
  }
  await writeFile(`${output}/evidence.json`, JSON.stringify(evidence, null, 2));
  console.log(JSON.stringify({ phase, assets: evidence.assets, axe: Object.fromEntries(Object.entries(evidence.pages).map(([key, page]) => [key, page.axeViolations.map(v => ({ id: v.id, count: v.nodes.length }))])), endpoints: Object.fromEntries(Object.entries(evidence.endpoints).map(([key, value]) => [key, value.status])), lighthouse: evidence.lighthouse }, null, 2));
} finally {
  await browser?.close();
  await chrome?.kill();
  server.kill();
}
