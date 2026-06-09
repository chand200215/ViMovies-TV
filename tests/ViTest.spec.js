import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://moviesandtv.myvi.in/');

  await page.getByRole('button', { name: 'Home' }).click();
  await page.getByRole('button', { name: 'Sports' }).click();
  await page.getByRole('button', { name: 'Movies' }).click();
  await page.getByRole('button', { name: 'FREE OTTs' }).click();
  await page.getByRole('button', { name: 'Web Series' }).click();
  await expect(page.locator('[id="__next"]')).toContainText('Latest Releases');
  await expect(page.locator('[id="__next"]')).toMatchAriaSnapshot(`- img "header_logo"`);
});
