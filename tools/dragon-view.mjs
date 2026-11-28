import { chromium } from 'playwright';
import { startServer } from './server.mjs';

const { server, url } = await startServer('dist', 0);
const browser = await chromium.launch();
const ctx = await browser.newContext({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  isMobile: true,
  hasTouch: true,
  locale: 'ko-KR',
});
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
await page.goto(url, { waitUntil: 'networkidle' });
await page.waitForFunction(() => window.__dragonSurvivor?.ready === true, null, { timeout: 30000 });
await page.evaluate(() => window.__dragonSurvivor.startBattle());
await page.waitForTimeout(1200);
await page.evaluate(() => {
  const a = window.__dragonSurvivor.arena;
  a.paused = true;
  a.hero3d.group.rotation.y = 0;
  a.hero3d.update(0.2, { moving: 0, aim: 0 });
});
// the real in-game camera, cropped close
await page.evaluate(() => {
  const a = window.__dragonSurvivor.arena;
  a.camOffset.set(0, 13.33, 14.8);
});
await page.waitForTimeout(400);
await page.screenshot({ path: 'shots/dragon-ingame.png', clip: { x: 70, y: 430, width: 250, height: 300 } });

const views = [
  ['front', [0, 4.2, 9.5]],
  ['quarter', [4.5, 5.0, 8.0]],
  ['side', [9.5, 4.0, 0.5]],
  ['back', [0, 4.2, -9.5]],
  ['top', [0.01, 9.5, 3.0]],
];
for (const [name, off] of views) {
  await page.evaluate((o) => {
    const a = window.__dragonSurvivor.arena;
    a.camOffset.set(o[0], o[1], o[2]);
  }, off);
  await page.waitForTimeout(420);
  await page.screenshot({ path: `shots/dragon-${name}.png`, clip: { x: 40, y: 300, width: 310, height: 380 } });
}
console.log('errors', errors.slice(0, 5));
await browser.close();
server.close();
