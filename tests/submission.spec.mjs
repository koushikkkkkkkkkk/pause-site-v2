import { test, expect } from '@playwright/test';

async function fillBrief(page) {
  await page.goto('/');
  await page.locator('#brief-name').fill('Mira');
  await page.locator('#brief-email').fill('mira@example.test');
  await page.locator('#brief-message').fill('We are building a new brand and website.');
}

test('required name, email and meaningful brief prevent any backend request', async ({ page }) => {
  let calls = 0;
  await page.route('**/api/submit-brief', route => { calls++; return route.fulfill({ json: { ok: true } }); });
  await page.goto('/');
  await page.locator('#submit-brief').click();
  await expect(page.locator('#form-status')).toHaveText('Please tell us your name.');
  await page.locator('#brief-name').fill('Mira');
  await page.locator('#submit-brief').click();
  await expect(page.locator('#form-status')).toHaveText('Please check the email format.');
  await page.locator('#brief-email').fill('invalid-email');
  await page.locator('#submit-brief').click();
  await expect(page.locator('#brief-email')).toBeFocused();
  await page.locator('#brief-email').fill('mira@example.test');
  await page.locator('#brief-message').fill('short');
  await page.locator('#submit-brief').click();
  await expect(page.locator('#form-status')).toContainText('at least 10 characters');
  expect(calls).toBe(0);
});

test('pending submission freezes controls and prevents duplicates; editing clears receipt', async ({ page }, testInfo) => {
  let complete;
  let calls = 0;
  const wait = new Promise(resolve => { complete = resolve; });
  await page.route('**/api/submit-brief', async route => {
    calls++;
    await wait;
    await route.fulfill({ json: { ok: true, message: 'Your brief has been recorded. Thank you.' } });
  });
  await fillBrief(page);
  await page.locator('#submit-brief').click();
  await expect(page.locator('#submit-brief')).toHaveText('Sending…');
  await expect(page.locator('#brief-form')).toHaveAttribute('aria-busy', 'true');
  await expect(page.locator('#brief-name')).toBeDisabled();
  await expect(page.locator('.service-select').first()).toBeDisabled();
  await page.locator('#brief-form').evaluate(form => { form.requestSubmit(); form.requestSubmit(); });
  expect(calls).toBe(1);
  complete();
  await expect(page.locator('#form-status')).toHaveText('Your brief has been recorded. Thank you.');
  await expect(page.locator('#brief-form')).toHaveAttribute('aria-busy', 'false');
  await expect(page.locator('#submit-brief')).toBeDisabled();
  await expect(page.locator('#brief-name')).toHaveValue('Mira');
  await page.screenshot({ path: testInfo.outputPath('brief-confirmed-mock.png') });
  await page.locator('#brief-form').evaluate(form => form.requestSubmit());
  expect(calls).toBe(1);
  await page.locator('#brief-message').fill('We are updating our project requirements.');
  await expect(page.locator('#submit-brief')).toBeEnabled();
});

for (const scenario of ['rejected', 'unconfirmed', 'malformed', 'network']) {
  test(`backend ${scenario} preserves values and never reports success`, async ({ page }) => {
    let calls = 0;
    await page.route('**/api/submit-brief', route => {
      calls++;
      if (scenario === 'network') return route.abort('failed');
      if (scenario === 'malformed') return route.fulfill({ status: 200, contentType: 'text/html', body: '<html>not a receipt</html>' });
      return route.fulfill({ status: scenario === 'rejected' ? 400 : 502, json: { ok: false, errorCode: scenario === 'rejected' ? 'INVALID_BRIEF' : 'SUBMISSION_UNCONFIRMED', message: 'Invalid brief.' } });
    });
    await fillBrief(page);
    await page.getByRole('button', { name: 'Add to brief: Brand & strategy' }).click();
    await page.locator('#submit-brief').click();
    await expect(page.locator('#form-status')).toHaveAttribute('data-state', 'error');
    if (scenario !== 'rejected') await expect(page.locator('#form-status')).toContainText('may have been received');
    await expect(page.locator('#brief-email')).toHaveValue('mira@example.test');
    await expect(page.locator('#brief-message')).toHaveValue('We are building a new brand and website.');
    await expect(page.locator('#selected-services')).toContainText('Brand & strategy');
    await expect(page.locator('#submit-brief')).toBeEnabled();
    expect(calls).toBe(1);
    await expect(page.locator('#form-status')).not.toContainText('Thank you');
  });
}
