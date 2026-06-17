import { test, expect } from '@playwright/test';

test('verify raj landing page and video modal', async ({ page }) => {
  // Go to the Raj landing page
  await page.goto('http://localhost:8080/raj');

  // Verify the page title/header
  await expect(page.getByText('Raj Multimedia Education', { exact: false })).toBeVisible();

  // Capture initial screenshot
  await page.screenshot({ path: '/home/jules/verification/raj_landing.png', fullPage: true });

  // Find and click the play button for the video
  const playButton = page.locator('button:has(svg.lucide-play)');
  await expect(playButton).toBeVisible();
  await playButton.click();

  // Verify the Dialog content (YouTube iframe)
  const iframe = page.locator('iframe[title="YouTube video player"]');
  await expect(iframe).toBeVisible();
  const src = await iframe.getAttribute('src');
  expect(src).toContain('rCXfm9VHoMc');

  // Capture modal screenshot
  await page.screenshot({ path: '/home/jules/verification/raj_video_modal.png' });
});
