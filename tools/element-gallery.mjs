import { chromium } from 'playwright';
import { startServer } from './server.mjs';

/**
 * Visual check of the procedural 3D dragon for every elemental affinity.
 * One browser per element: the sandbox's software WebGL context is fragile and
 * a fresh process is the only reliable way to render eight scenes in a row.
 */
const eggs = ['fire', 'ice', 'thunder', 'forest', 'golden', 'diamond', 'white', 'spotted'];
const { server, url } = await startServer('dist', 0);

for (const egg of eggs) {
  const browser = await chromium.launch();
  try {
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
    const info = await page.evaluate((id) => {
      const A = window.__dragonSurvivor;
      const dragonId = A.dev.hatch(id);
      A.equipDragon(dragonId);
      return { element: A.dev.dragonElement(dragonId) };
    }, egg);
    await page.evaluate(() => window.__dragonSurvivor.startBattle());
    await page.waitForFunction(() => window.__dragonSurvivor.state().battle?.time > 0.25, null, { timeout: 20000 });
    await page.evaluate(() => {
      const a = window.__dragonSurvivor.arena;
      a.paused = true;
      a.hero3d.group.rotation.y = 0;
      a.camOffset.set(2.6, 5.6, 9.2);
    });
    await page.waitForTimeout(500);
    await page.screenshot({ path: `shots/elem-${egg}.png`, clip: { x: 45, y: 300, width: 300, height: 360 } });
    console.log(egg, '→', info.element, errors.length ? `ERR ${errors[0]}` : 'ok');
  } catch (e) {
    console.log(egg, 'FAILED', e.message.split('\n')[0]);
  } finally {
    await browser.close().catch(() => {});
    await new Promise((r) => setTimeout(r, 300));
  }
}
server.close();
