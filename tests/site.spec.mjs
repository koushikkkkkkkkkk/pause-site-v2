import { test, expect } from '@playwright/test';

// Isolated headless testing of the local app, not an attached desktop/browser session.
test.beforeEach(async ({ context }) => {
  await context.addInitScript(() => {
    Element.prototype.requestPointerLock = () => Promise.resolve();
    Element.prototype.setPointerCapture = () => {};
    Element.prototype.releasePointerCapture = () => {};
  });
});

for (const [width, height] of [[320, 640], [375, 812], [390, 844], [768, 1024], [1024, 768], [1440, 900]]) {
  test(`composition fits ${width}x${height} with all-dark surfaces`, async ({ page }, testInfo) => {
    await page.setViewportSize({ width, height });
    const errors = [];
    const failed = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('response', response => { if (response.status() >= 400) failed.push(response.url()); });
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator('#submit-brief')).toBeEnabled();
    await expect(page.locator('h1')).toBeInViewport();
    await expect(page.locator('.hero-actions a')).toBeInViewport();
    await expect(page.locator('#hero-eye-image')).toBeInViewport();
    expect(await page.locator('#hero-eye-image').evaluate(image => image.naturalWidth)).toBe(600);
    await expect(page.locator('.hero-eye-toggle')).toHaveCount(0);
    const backgroundBox = await page.locator('.hero-eye').boundingBox();
    const heroBox = await page.locator('.hero').boundingBox();
    expect(backgroundBox.width).toBe(width);
    expect(backgroundBox.height).toBeGreaterThanOrEqual(heroBox.height - 2);
    expect(await page.locator('.hero-actions a').evaluate(el => {
      const { x, y, width, height } = el.getBoundingClientRect();
      return el.contains(document.elementFromPoint(x + width / 2, y + height / 2));
    })).toBe(true);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    expect(await page.evaluate(() => document.fonts.check('16px Geist'))).toBe(true);
    for (const selector of ['.site-header', '.hero', '.pause-section', '.services', '.contact']) {
      const background = await page.locator(selector).evaluate(el => getComputedStyle(el).backgroundColor);
      expect(['rgba(0, 0, 0, 0)', 'rgb(24, 24, 24)', 'rgb(31, 31, 31)']).toContain(background);
    }
    await page.waitForTimeout(900); // Capture the resolved one-time masthead entrance.
    if (width < 768) await expect(page.locator('.nav-links')).toHaveCSS('opacity', '0');
    await page.screenshot({ path: testInfo.outputPath(`opening-${width}.png`) });
    await page.locator('#contact').scrollIntoViewIfNeeded();
    await expect(page.locator('#brief-message')).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    expect(errors).toEqual([]);
    expect(failed).toEqual([]);
  });
}

test('glass capsule stays inset while content scrolls beneath and contrast mode stays solid', async ({ page }, testInfo) => {
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  const capsule = page.locator('.header-inner');
  await expect(capsule).toHaveCSS('border-radius', '999px');
  const before = await capsule.boundingBox();
  expect(before.x).toBeGreaterThan(15);
  await page.evaluate(() => window.scrollTo(0, 300));
  await expect.poll(async () => Math.round((await capsule.boundingBox()).y)).toBe(12);
  const glass = await capsule.evaluate(el => {
    const style = getComputedStyle(el, '::before');
    return { blur: style.backdropFilter, color: style.backgroundColor };
  });
  expect(glass.blur).toContain('blur(40px)');
  expect(glass.color).toBe('rgba(31, 31, 31, 0.2)');
  await page.screenshot({ path: testInfo.outputPath('glass-navbar-scrolled.png') });
  await page.emulateMedia({ contrast: 'more' });
  expect(await capsule.evaluate(el => getComputedStyle(el, '::before').backdropFilter)).toBe('none');
  expect(await capsule.evaluate(el => getComputedStyle(el, '::before').backgroundColor)).toBe('rgb(31, 31, 31)');
});

test('hero background auto-animates without controls and stops offscreen', async ({ page }, testInfo) => {
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  const eye = page.locator('#hero-eye-image');
  await expect(page.locator('.hero-eye-toggle')).toHaveCount(0);
  await expect(eye).toHaveAttribute('src', '/eyeani.gif');
  await eye.evaluate(image => image.decode());
  await page.waitForTimeout(900);
  const frames = [];
  for (let frame = 0; frame < 4; frame++) {
    frames.push((await eye.screenshot({ path: testInfo.outputPath(`eye-motion-${frame}.png`) })).toString('base64'));
    await page.waitForTimeout(190);
  }
  expect(new Set(frames).size).toBeGreaterThan(1);
  await page.screenshot({ path: testInfo.outputPath('hero-desktop-animated.png') });
  await page.locator('#contact').scrollIntoViewIfNeeded();
  await expect(eye).toHaveAttribute('src', '/eye-still.png');
  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(eye).toHaveAttribute('src', '/eyeani.gif');
});

test('reduced motion uses the full-size still without fetching GIF or adding controls', async ({ page }, testInfo) => {
  const animations = [];
  page.on('request', request => { if (request.url().endsWith('/eyeani.gif')) animations.push(request.url()); });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const eye = page.locator('#hero-eye-image');
  await eye.evaluate(image => image.decode());
  await expect(page.locator('.hero-eye-toggle')).toHaveCount(0);
  await expect(eye).toHaveAttribute('src', '/eye-still.png');
  expect(animations).toEqual([]);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: testInfo.outputPath('hero-desktop-still.png') });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await expect(eye).toHaveAttribute('src', '/eyeani.gif');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(eye).toHaveAttribute('src', '/eye-still.png');
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await expect(eye).toHaveAttribute('src', '/eyeani.gif');
});

test('unavailable GIF falls back to the supplied still without retrying', async ({ page }) => {
  let attempts = 0;
  await page.route('**/eyeani.gif', route => { attempts++; return route.abort(); });
  await page.goto('/');
  await expect.poll(() => attempts).toBe(1);
  await expect(page.locator('#hero-eye-image')).toHaveAttribute('src', '/eye-still.png');
  await expect(page.locator('.hero-eye-toggle')).toHaveCount(0);
  await page.locator('#contact').scrollIntoViewIfNeeded();
  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(page.locator('#hero-eye-image')).toBeInViewport();
  expect(attempts).toBe(1);
});

test('desktop scroll has distinct start, midpoint and resolved states', async ({ page }, testInfo) => {
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  await expect(page.locator('.pause-section')).toHaveClass(/scroll-active/);
  const start = await page.locator('.pin-spacer').evaluate(el => el.getBoundingClientRect().top + scrollY);
  const travel = Math.min(1000, 900 * 1.15);
  const states = [];
  for (const progress of [0, .3, .65, 1]) {
    await page.evaluate(y => window.scrollTo(0, y), start + progress * travel);
    await page.waitForTimeout(650); // ScrollTrigger scrub catch-up, not application timing.
    states.push(await page.locator('.noise-line').first().evaluate(el => getComputedStyle(el).opacity));
    await page.screenshot({ path: testInfo.outputPath(`peak-${progress}.png`) });
    await expect(page.locator('.pause-title')).toBeInViewport();
  }
  expect(Number(states[0])).toBeGreaterThan(.8);
  expect(Number(states.at(-1))).toBeLessThan(.05);
  await expect(page.locator('.pause-title')).toHaveCSS('opacity', '1');
  expect(await page.locator('.pause-bar--left').evaluate(el => getComputedStyle(el).transform)).not.toBe('none');
  await page.evaluate(y => window.scrollTo(0, y), start);
  await page.waitForTimeout(650);
  expect(Number(await page.locator('.noise-line').first().evaluate(el => getComputedStyle(el).opacity))).toBeGreaterThan(.8);
});

test('desktop navigation and backend brief validate before posting complete services', async ({ page }) => {
  const submissions = [];
  await page.route('**/api/submit-brief', async route => {
    submissions.push(route.request().postDataJSON());
    await route.fulfill({ json: { ok: true, message: 'Your brief has been recorded. Thank you.' } });
  });
  await page.goto('/');
  await page.locator('nav a[href="#services"]').click();
  await expect(page.locator('nav')).not.toHaveAttribute('inert', '');
  await page.getByRole('button', { name: 'Add to brief: Web design', exact: true }).click();
  await page.getByRole('button', { name: 'Add to brief: Brand & strategy', exact: true }).click();
  await expect(page.locator('#selected-services')).toContainText('Web design, Brand & strategy');
  await page.getByRole('button', { name: 'Added to brief: Brand & strategy', exact: true }).click();
  await page.locator('#brief-name').fill('Mira');
  await page.locator('#brief-email').fill('mira@example.test');
  await page.locator('#submit-brief').click();
  await expect(page.locator('#form-status')).toContainText('at least 10 characters');
  await page.locator('#brief-message').fill('We need a thoughtful website for our growing business.');
  await page.locator('#brief-email').fill('not-valid');
  await page.locator('#submit-brief').click();
  await expect(page.locator('#form-status')).toContainText('email format');
  await page.locator('#brief-email').fill('mira@example.test');
  
  expect(submissions).toEqual([]);
  await page.locator('#submit-brief').click();
  await expect(page.locator('#submit-brief')).toContainText('Send brief');
  await expect(page.locator('#submit-brief')).toBeDisabled();
  await expect(page.locator('#form-status')).toContainText('Your brief has been recorded');
  await expect(page.locator('#form-status')).not.toContainText(/sent|delivered/i);
  expect(submissions).toEqual([{ name: 'Mira', email: 'mira@example.test', message: 'We need a thoughtful website for our growing business.', services: ['Web design'], website: '' }]);
  await expect(page).not.toHaveURL(/^mailto:/);
});

test('reading sequence and final brief stay visible throughout the production page', async ({ page }, testInfo) => {
  const external = [];
  const errors = [];
  page.on('request', request => { if (!request.url().startsWith('http://127.0.0.1:4174') && !request.url().startsWith('blob:')) external.push(request.url()); });
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/');
  for (const id of ['studio', 'philosophy', 'services', 'approach', 'faq', 'contact']) {
    await page.locator(`#${id}`).scrollIntoViewIfNeeded();
    await page.waitForTimeout(700);
    await expect(page.locator(`#${id} h2`)).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.screenshot({ path: testInfo.outputPath(`${id}.png`) });
  }
  await page.locator('footer').scrollIntoViewIfNeeded();
  await page.screenshot({ path: testInfo.outputPath('ending.png') });
  expect(external).toEqual([]);
  expect(errors).toEqual([]);
});

test.describe('mobile input', () => {
  test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  test('touch has no pin; keyboard menu closes and restores focus', async ({ page }, testInfo) => {
    await page.goto('/');
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.locator('#hero-eye-image').evaluate(image => image.decode());
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: testInfo.outputPath('hero-mobile-still.png') });
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await expect(page.locator('.pin-spacer')).toHaveCount(0);
    const menu = page.getByRole('button', { name: 'Menu', exact: true });
    await menu.focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('.nav-links')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(menu).toBeFocused();
    await expect(page.locator('.nav-links')).toHaveAttribute('inert', '');
    await menu.click();
    await expect(page.locator('.nav-links')).toHaveCSS('opacity', '1');
    await page.screenshot({ path: testInfo.outputPath('glass-mobile-menu.png') });
    await page.locator('.hero-title').click();
    await expect(menu).toHaveAttribute('aria-expanded', 'false');
    await menu.click();
    await page.locator('nav a[href="#services"]').click();
    await expect(menu).toHaveAttribute('aria-expanded', 'false');
    await expect(page.locator('#services')).toBeFocused();
    await expect(page.locator('#services')).toBeInViewport();
    await page.locator('#philosophy').scrollIntoViewIfNeeded();
    await expect(page.locator('.pause-title')).toBeVisible();
    await page.screenshot({ path: testInfo.outputPath('mobile-peak.png') });
  });
});

test.describe('motion disabled', () => {
  test.use({ reducedMotion: 'reduce' });
  test('static page is complete and responsive preference changes clean up pinning', async ({ page }, testInfo) => {
    await page.goto('/');
    await expect(page.locator('.pin-spacer')).toHaveCount(0);
    await expect(page.locator('html')).not.toHaveClass(/lenis/);
    await page.locator('#philosophy').scrollIntoViewIfNeeded();
    await expect(page.locator('.pause-title')).toHaveCSS('opacity', '1');
    await page.screenshot({ path: testInfo.outputPath('reduced-peak.png') });
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await expect(page.locator('.pin-spacer')).toHaveCount(1);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await expect(page.locator('.pin-spacer')).toHaveCount(0);
    await expect(page.locator('html')).not.toHaveClass(/lenis/);
  });
});

test.describe('no JavaScript', () => {
  test.use({ javaScriptEnabled: false, viewport: { width: 375, height: 812 } });
  test('navigation and dark content remain available; personal data cannot submit', async ({ page }, testInfo) => {
    const animations = [];
    page.on('request', request => { if (request.url().endsWith('/eyeani.gif')) animations.push(request.url()); });
    await page.goto('/');
    await expect(page.locator('#hero-eye-image')).toHaveAttribute('src', '/eye-still.png');
    await expect(page.locator('.hero-eye-toggle')).toBeHidden();
    expect(animations).toEqual([]);
    await expect(page.locator('body')).toHaveCSS('color', 'rgb(245, 241, 233)');
    await expect(page.locator('nav a[href="#services"]')).toBeVisible();
    await expect(page.locator('.nav-toggle')).toBeHidden();
    await expect(page.locator('.pin-spacer')).toHaveCount(0);
    await expect(page.locator('#brief-name')).toBeDisabled();
    await expect(page.locator('#submit-brief')).toBeDisabled();
    await page.locator('nav a[href="#contact"]').click();
    await expect(page.locator('noscript')).toBeVisible();
    await page.screenshot({ path: testInfo.outputPath('no-js-contact.png') });
    expect(new URL(page.url()).search).toBe('');
  });
});
