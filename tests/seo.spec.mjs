import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { readFile } from 'node:fs/promises';

const origin = 'https://www.pau5e.in';

test('raw production HTML contains complete consistent SEO and factual schema', async ({ request }) => {
  const response = await request.get('/');
  expect(response.status()).toBe(200);
  const html = await response.text();
  expect(html).toContain('<title>PAU5E | Brand Strategy, Web Design &amp; Social Media Marketing</title>');
  expect(html).toContain(`rel="canonical" href="${origin}/"`);
  expect(html).toContain('content="index, follow"');
  expect(html).toContain(`property="og:url" content="${origin}/"`);
  expect(html).toContain(`name="twitter:image" content="${origin}/social-card.png"`);
  expect((html.match(/<h1\b/g) || [])).toHaveLength(1);
  expect(html).not.toMatch(/Site draft|Local draft|proposed rhythm|Not yet\.|public inbox is not available|sent directly to our inbox|toolname=/i);
  const schema = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  expect(schema['@context']).toBe('https://schema.org');
  const graph = schema['@graph'];
  expect(graph.map(node => node['@type'])).toEqual(['Organization', 'WebSite', 'WebPage', 'Service', 'Service', 'Service']);
  const ids = graph.map(node => node['@id']);
  expect(new Set(ids).size).toBe(graph.length);
  for (const node of graph) {
    expect(node['@id']).toMatch(/^https:\/\/www\.pau5e\.in\/#/);
    expect(node).not.toHaveProperty('sameAs');
    expect(node).not.toHaveProperty('aggregateRating');
    if (node.provider) expect(ids).toContain(node.provider['@id']);
  }
  expect(graph[0].email).toBe('PAU5EMediaADMIN@gmail.com');
});

test('crawler files use production URLs; missing paths are not homepage soft 404s', async ({ request }) => {
  for (const path of ['/robots.txt', '/sitemap.xml', '/llms.txt']) {
    const response = await request.get(path);
    expect(response.status()).toBe(200);
    const text = await response.text();
    expect(text).not.toMatch(/localhost|127\.0\.0\.1|\/docs\/brand/);
    expect(text).toContain(origin);
    if (path.endsWith('.xml')) {
      expect(text.match(/<loc>/g)).toHaveLength(1);
      expect(text).toContain(`<loc>${origin}/</loc>`);
      expect(text).not.toMatch(/<priority>|<changefreq>/);
    }
  }
  expect((await request.get('/not-a-real-page')).status()).toBe(404);
  expect((await request.get('/docs/brand-guidelines.md')).status()).toBe(404);
  const notFound = await request.get('/404.html');
  expect(notFound.status()).toBe(200); // Direct file fetch; missing routes must remain 404.
  expect(await notFound.text()).toContain('noindex, follow');
  const image = await request.get('/social-card.png');
  expect(image.status()).toBe(200);
  const bytes = await image.body();
  expect(bytes.subarray(1, 4).toString()).toBe('PNG');
  expect(bytes.readUInt32BE(16)).toBe(1200);
  expect(bytes.readUInt32BE(20)).toBe(630);
});

for (const reducedMotion of ['reduce', 'no-preference']) {
  test(`FAQ repeatedly opens and closes with ${reducedMotion} and accessible buttons`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion });
    await page.goto('/');
    const summary = page.locator('.faq-item summary').first();
    for (let i = 0; i < 3; i++) {
      await summary.click();
      await expect(page.locator('.faq-item').first()).toHaveAttribute('open', '');
      await summary.click();
      await expect(page.locator('.faq-item').first()).not.toHaveAttribute('open', '');
    }
    await page.getByRole('button', { name: 'Add to brief: Web design', exact: true }).click();
    const axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze();
    expect(axe.violations.map(v => ({ id: v.id, targets: v.nodes.map(n => n.target) }))).toEqual([]);
  });
}

test('inner nav capsule follows clicked links, preserves hashes and aligns after resize', async ({ page }, testInfo) => {
  await page.goto('/');
  const surface = page.locator('.nav-indicator');
  for (const hash of ['services', 'faq', 'contact', 'approach']) {
    const link = page.locator(`nav a[href="#${hash}"]`);
    await link.click();
    await expect(link).toHaveAttribute('aria-current', 'location');
    await expect(page).toHaveURL(new RegExp(`#${hash}$`));
    await expect(surface).toHaveCSS('opacity', '1');
    await expect.poll(async () => {
      const a = await link.boundingBox();
      const b = await surface.boundingBox();
      return Math.abs(a.x - b.x) < 2 && Math.abs(a.width - b.width) < 2 && Math.abs(a.y - b.y) < 2;
    }).toBe(true);
  }
  await page.screenshot({ path: testInfo.outputPath('nav-selected.png') });
  await page.setViewportSize({ width: 1024, height: 768 });
  await expect.poll(async () => Math.abs((await surface.boundingBox()).width - (await page.locator('nav a[aria-current]').boundingBox()).width)).toBeLessThan(2);
  await page.goBack();
  await expect(page).toHaveURL(/#contact$/);
  await expect(page.locator('nav a[href="#contact"]')).toHaveAttribute('aria-current', 'location');
});

test('deployment headers are configured without catch-all homepage rewrites', async () => {
  const config = JSON.parse(await readFile('vercel.json', 'utf8'));
  expect(config).not.toHaveProperty('rewrites');
  expect(config.headers[0].headers).toEqual(expect.arrayContaining([
    { key: 'X-Content-Type-Options', value: 'nosniff' },
    { key: 'X-Frame-Options', value: 'DENY' },
  ]));
});
