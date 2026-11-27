import { test, expect } from '@playwright/test';

const RELEASES = 'https://github.com/turman17/Domovy/releases/latest';

test('hero has the pitch, a download link and the install lines', async ({ page }) => {
  await page.goto('');
  await expect(page.locator('h1')).toHaveText('Tidy up after your AI coding agents.');
  await expect(page.locator('.hero a.btn-primary')).toHaveAttribute('href', RELEASES);
  const install = await page.locator('.hero-install pre').innerText();
  expect(install).toContain('brew install --cask turman17/tap/domovy');
  expect(install).toContain('xattr -dr com.apple.quarantine /Applications/Domovy.app');
  await expect(page.locator('.hero-install')).toContainText('not notarized');
});

test('every section is present and reachable from the nav', async ({ page }) => {
  await page.goto('');
  for (const id of ['what', 'agents', 'safety', 'ask', 'privacy', 'faq', 'download']) {
    await expect(page.locator(`section#${id} h2`), id).toBeVisible();
  }
  const hrefs = await page.$$eval('.nav a', (as) => as.map((a) => a.getAttribute('href')));
  for (const href of hrefs.filter((h) => h?.includes('#'))) {
    const id = href!.split('#')[1];
    expect(await page.locator(`#${id}`).count(), `nav target #${id}`).toBe(1);
  }
});

test('agents table lists verified and experimental agents', async ({ page }) => {
  await page.goto('');
  const verified = await page.locator('.agent-cell-verified li').allInnerTexts();
  const experimental = await page.locator('.agent-cell-experimental li').allInnerTexts();
  expect(verified).toContain('Claude Code');
  expect(verified).toContain('Claude Desktop');
  expect(experimental).toContain('Aider');
  expect(experimental).toContain('LM Studio');
  for (const name of verified) expect(experimental, `${name} in both columns`).not.toContain(name);
});

test('footer links the sibling apps', async ({ page }) => {
  await page.goto('');
  await expect(page.locator('.footer a[href="https://turman17.github.io/FinderConvert-website/"]')).toHaveCount(1);
  await expect(page.locator('.footer a[href="https://turman17.github.io/MarkPeek-website/"]')).toHaveCount(1);
});

test('no payment, pricing or donation wording', async ({ page }) => {
  await page.goto('');
  // The hero screenshot shows a sample session titled "The pricing table ...", so check text, not images
  const text = (await page.locator('body').innerText()).toLowerCase();
  for (const word of ['price', 'pricing', 'donate', 'donation', 'sponsor', 'buy ', 'purchase', 'subscription']) {
    expect(text, word).not.toContain(word);
  }
  const ld = await page.locator('script[type="application/ld+json"]').innerText();
  expect(ld).not.toContain('"offers"');
});

test('dark mode swaps the palette and the hero screenshot', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('');
  const bg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  expect(bg).toBe('rgb(20, 21, 27)');
  const src = await page.locator('.hero-shot img').evaluate((i: HTMLImageElement) => i.currentSrc);
  expect(src).toContain('sessions-dark.webp');
});

// Full-page captures for a visual check, in the test output folder (test-results/screenshots/)
for (const scheme of ['light', 'dark'] as const) {
  test(`screenshot: ${scheme}`, async ({ page }, info) => {
    await page.emulateMedia({ colorScheme: scheme });
    await page.goto('', { waitUntil: 'load' });
    await page.$$eval('img', (imgs) => imgs.forEach((i) => (i.loading = 'eager')));
    await page.waitForLoadState('networkidle');
    await page.evaluate(() => document.fonts.ready);
    const device = info.project.name.startsWith('mobile') ? 'mobile' : 'desktop';
    // CSS pixels: a 3x mobile capture of the whole page exceeds Chrome's texture limit and repeats sections
    await page.screenshot({ path: `test-results/screenshots/${device}-${scheme}.png`, fullPage: true, scale: 'css' });
  });
}
