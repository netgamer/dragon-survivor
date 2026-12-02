/**
 * Close-up capture of every monster (camera zoomed for QA only).
 *   node tools/enemy-zoom.mjs
 */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { startServer } from './server.mjs';

const OUT = 'shots/visual';
fs.mkdirSync(OUT, { recursive: true });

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
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
page.on('pageerror', (e) => errors.push(e.message));

await page.goto(url, { waitUntil: 'networkidle' });
await page.waitForFunction(() => window.__dragonSurvivor?.ready === true, null, { timeout: 30000 });
await page.evaluate(() => window.__dragonSurvivor.startBattle());
await page.waitForTimeout(1200);

await page.evaluate(() => {
  const a = window.__dragonSurvivor.arena;
  a.hero.invuln = 999;
  a.time = 42;
  a.enemies.forEach((e) => (e.active = false));
  // zoom in — QA only, the gameplay camera is untouched in the app
  a.camOffset.set(0, 3.2, 1.9);
  a.paused = true;
  a.boss = null;
  a.hero3d.group.visible = false;
  a.heroShadow.visible = false;
  a.heroGlow.visible = false;
});

for (const type of ['slime', 'goblin', 'bat', 'skeleton', 'golem']) {
  await page.evaluate((t) => {
    const a = window.__dragonSurvivor.arena;
    a.enemies.forEach((e) => (e.active = false));
    const e = a.spawnEnemy(t);
    e.x = a.hero.x;
    e.z = a.hero.z - 0.05;
    e.speed = 0;
    e.hp = 99999;
    e.scale = 1;
    e.bob = 0.9;
    a.updateEnemies(0.016);
    a.render(0.016);
  }, type);
  await page.waitForTimeout(220);
  await page.screenshot({ path: `${OUT}/zoom-${type}.png`, clip: { x: 45, y: 300, width: 300, height: 280 } });
}

console.log('errors', errors.slice(0, 5));
await browser.close();
server.close();
