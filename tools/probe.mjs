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
page.on('console', (m) => {
  if (m.type() === 'error') errors.push(`console.error: ${m.text()}`);
});
page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}\n${(e.stack || '').split('\n').slice(0, 4).join('\n')}`));
await page.goto(url, { waitUntil: 'networkidle' });
await page.waitForFunction(() => window.__dragonSurvivor?.ready === true, null, { timeout: 30000 });
await page.waitForTimeout(800);
await page.screenshot({ path: 'shots/probe-home.png' });

await page.evaluate(() => window.__dragonSurvivor.startBattle());
await page.waitForTimeout(2500);
const info = await page.evaluate(() => {
  const a = window.__dragonSurvivor.arena;
  return {
    arena: !!a,
    ok: a?.ok,
    running: a?.running,
    paused: a?.paused,
    time: a?.time,
    enemies: a?.enemies?.length,
    active: a?.enemies?.filter((e) => e.active).length,
    projectiles: a?.projectiles?.length,
    inBattle: document.body.classList.contains('in-battle'),
    hidden: document.getElementById('battle').hidden,
    canvas: [document.getElementById('arena').width, document.getElementById('arena').height],
    camOffset: a?.camOffset?.toArray?.(),
    scripts: performance.getEntriesByType('resource').filter((r) => r.name.endsWith('.js')).map((r) => r.name.split('/').pop()),
    rendererInfo: a?.renderer?.info?.render
      ? { calls: a.renderer.info.render.calls, tris: a.renderer.info.render.triangles }
      : null,
  };
});
console.log(JSON.stringify(info, null, 1));
await page.screenshot({ path: 'shots/probe-battle.png' });
console.log('errors', errors.slice(0, 8));
await browser.close();
server.close();
