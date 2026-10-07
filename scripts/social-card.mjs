import { readFile, stat } from 'node:fs/promises';
import { chromium } from '@playwright/test';

const font = (await readFile('public/fonts/geist-latin-variable.woff2')).toString('base64');
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  await page.setContent(`<!DOCTYPE html><html lang="en"><head><style>
    @font-face { font-family: Geist; src: url(data:font/woff2;base64,${font}) format('woff2'); font-weight: 100 900; }
    * { box-sizing: border-box; } body { margin: 0; background: #181818; color: #f5f1e9; font-family: Geist, sans-serif; }
    main { padding: 52px 64px; height: 630px; display: flex; flex-direction: column; justify-content: space-between; }
    .label { margin: 0; color: #c2bbb3; font-size: 22px; letter-spacing: .07em; }
    h1 { margin: 0; font-size: 248px; line-height: 1; font-weight: 700; letter-spacing: -.065em; }
    h1 span { display: inline-block; color: #c72f24; transform: rotate(-8deg); }
    .base { border-top: 2px solid #c72f24; padding-top: 28px; display: flex; justify-content: space-between; align-items: end; }
    h2 { font-weight: 500; font-size: 40px; letter-spacing: -.035em; line-height: 1.1; margin: 0; }
    .domain { margin: 0; font-size: 22px; color: #c2bbb3; }
  </style></head><body><main><p class="label">CREATIVE STUDIO · BRAND / WEB / SOCIAL</p><h1>PAU<span>5</span>E</h1><div class="base"><h2>Good work starts<br>with a pause.</h2><p class="domain">pau5e.in</p></div></main></body></html>`);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: 'public/social-card.png' });
  console.log(`public/social-card.png: 1200×630, ${(await stat('public/social-card.png')).size} bytes`);
} finally { await browser.close(); }
