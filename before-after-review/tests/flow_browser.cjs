// Run with the same Playwright environment as board_browser.cjs.
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { execFileSync } = require('node:child_process');
const folder = fs.mkdtempSync(
  path.join(require('node:os').tmpdir(), 'flow-test-'),
);
const board = path.join(folder, 'review.html');
const manifest = path.join(folder, 'manifest.json');

(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.PLAYWRIGHT_EXECUTABLE_PATH,
  });
  try {
    fs.writeFileSync(
      manifest,
      JSON.stringify({
        id: 'test',
        title: 'Flow',
        groups: [
          {
            id: 'checkout',
            title: 'Checkout',
            states: [
              { id: 'form', name: 'Form', html: '<input placeholder="Name">' },
              {
                id: 'done',
                name: 'Done',
                desktop: { html: 'Done' },
                mobile: { html: 'Finished' },
              },
            ],
          },
        ],
      }),
    );
    execFileSync('python3', [
      path.join(__dirname, '../scripts/build_board.py'),
      manifest,
      '--output',
      board,
    ]);
    const page = await browser.newPage();
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.setDefaultTimeout(3000);
    await page.goto(pathToFileURL(board).href);
    assert.equal(await page.locator('#copy-result,[data-choice]').count(), 0);
    const input = page.frameLocator('#preview-desktop').locator('input');
    await input.fill('Unsent');
    await page.click('#mobile');
    await page.click('#menu');
    await page.click('#menu');
    await page.click('#desktop');
    assert.equal(await input.inputValue(), 'Unsent');
    await page.click('#settle-form');
    await page.reload();
    assert.equal(
      await page.getAttribute('#settle-form', 'aria-pressed'),
      'true',
    );
    await page.click('#all-checkout');
    assert.equal(await page.innerText('#progress'), '2 / 2 settled');
    await page.click('#all-checkout');
    assert.equal(await page.innerText('#progress'), '0 / 2 settled');
    await page.click('#state-done');
    await page.keyboard.press('m');
    await page.reload();
    assert.equal(await page.innerText('#change-title'), 'Done');
    assert.equal(
      await page.frameLocator('#preview-mobile').locator('body').innerText(),
      'Finished',
    );
    await page.setViewportSize({ width: 375, height: 740 });
    await page.click('#menu');
    assert.ok(await page.isVisible('#preview-mobile'));
    assert.equal(await page.evaluate(() => document.body.scrollWidth), 375);
    assert.deepEqual(errors, []);
    console.log('Flow checks passed');
  } finally {
    await browser.close();
    fs.rmSync(folder, { recursive: true, force: true });
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
