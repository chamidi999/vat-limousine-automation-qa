
import { test, expect } from '../../fixtures/safe-test';

test('Verify isolated page works', async ({ page }) => {

  const expectedTitle = 'QA Safety Test';

  await page.setContent(`
    <html>
      <head>
        <title>QA Safety Test</title>
      </head>
      <body>
        <h1>Safe Testing Environment</h1>
      </body>
    </html>
  `);

  await expect(page).toHaveTitle(expectedTitle);

});

test('Verify external navigation is blocked', async ({ page }) => {

  const externalURL = 'https://qa-safety.invalid/';

  await expect(
    page.goto(externalURL)
  ).rejects.toThrow();

});

test('Verify external POST request fails', async ({ page }) => {

  await page.setContent('<h1>Network Safety Test</h1>');

  const requestBlocked = await page.evaluate(async () => {

    try {

      await fetch('https://qa-safety.invalid/otp', {
        method: 'POST',
        body: JSON.stringify({
          email: 'tester@example.invalid',
        }),
      });

      return false;

    } catch {

      return true;

    }

  });

  expect(requestBlocked).toBe(true);

});
