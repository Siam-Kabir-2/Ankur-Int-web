import { chromium } from '@playwright/test';

const url = process.env.PREVIEW_URL || 'http://127.0.0.1:3000/';
const browser = await chromium.launch({ channel: 'msedge', headless: true });

for (const [name, width, height] of [['home', 1440, 1000], ['mobile', 390, 844]]) {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1, reducedMotion: 'reduce' });
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 600) {
      scrollTo(0, y);
      await new Promise(resolve => setTimeout(resolve, 35));
    }
    scrollTo(0, 0);
  });
  await page.waitForTimeout(500);
  await page.screenshot({ path: `docs/preview-${name}.png`, fullPage: true });
  const pageWidth = await page.evaluate(() => document.documentElement.scrollWidth);
  if (pageWidth > width) throw new Error(`${name} overflows: ${pageWidth}px > ${width}px`);
  await page.close();
}

await browser.close();
