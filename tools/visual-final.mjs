/**
 * Final visual QA shots for the art pass (mobile 390×844).
 *   node tools/visual-final.mjs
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
page.setDefaultTimeout(90000);
const errors = [];
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
page.on('pageerror', (e) => errors.push(e.message));

await page.goto(url, { waitUntil: 'networkidle' });
await page.waitForFunction(() => window.__dragonSurvivor?.ready === true, null, { timeout: 30000 });
await page.waitForTimeout(500);

await page.evaluate(() => window.__dragonSurvivor.startBattle());
await page.waitForTimeout(1800);

// stage a full horde around the hero
await page.evaluate(() => {
  const a = window.__dragonSurvivor.arena;
  a.time = 48;
  a.hero.invuln = 999;
  a.enemies.forEach((e) => (e.active = false));
  const types = ['slime', 'slime', 'goblin', 'bat', 'skeleton', 'golem'];
  for (let i = 0; i < 17; i++) {
    const e = a.spawnEnemy(types[i % 6]);
    if (!e) continue;
    const ang = -1.25 + i * 0.15;
    e.x = a.hero.x + Math.sin(ang) * (2.0 + (i % 3) * 0.7);
    e.z = a.hero.z + Math.cos(ang) * (2.0 + (i % 4) * 0.5);
    e.hp = 99999;
    e.speed = 0.45;
  }
});
await page.waitForTimeout(1200);
await page.evaluate(() => {
  const a = window.__dragonSurvivor.arena;
  a.spawnRing(a.hero.x, a.hero.z, 0x8fe6ff, 0.8, 4.4, 0.5);
  const act = a.enemies.filter((e) => e.active);
  a.hitEnemy(act[0], 214, { crit: true, element: 'fire' });
  a.hitEnemy(act[1], 58, { crit: false, element: 'ice' });
  a.hitEnemy(act[2], 41, { crit: false, element: 'thunder' });
});
await page.waitForTimeout(320);
await page.screenshot({ path: `${OUT}/final-battle.png`, timeout: 90000 });

// boss
await page.evaluate(() => {
  const a = window.__dragonSurvivor.arena;
  a.spawnBoss('magma-golem');
  a.boss.x = a.hero.x + 0.3;
  a.boss.z = a.hero.z - 2.4;
  a.boss.speed = 0;
  a.boss.cdb = 99;
});
await page.waitForTimeout(900);
await page.screenshot({ path: `${OUT}/final-boss.png`, timeout: 90000 });

// enemy line-up for silhouette QA
await page.evaluate(() => {
  const a = window.__dragonSurvivor.arena;
  if (a.boss) {
    a.scene.remove(a.boss.group);
    a.boss = null;
  }
  a.enemies.forEach((e) => (e.active = false));
  a.hero3d.group.visible = false;
  a.heroShadow.visible = false;
  a.heroGlow.visible = false;
  a.camOffset.set(0, 7.2, 4.2);
  const row = ['slime', 'goblin', 'bat', 'skeleton', 'golem'];
  row.forEach((type, i) => {
    const e = a.spawnEnemy(type);
    e.x = a.hero.x + (i - 2) * 1.45;
    e.z = a.hero.z - 0.2;
    e.speed = 0;
    e.hp = 9999;
    e.bob = 0.9;
  });
  a.updateEnemies(0.016);
  a.render(0.016);
});
await page.waitForTimeout(500);
await page.screenshot({ path: `${OUT}/final-lineup.png`, clip: { x: 0, y: 300, width: 390, height: 300 }, timeout: 90000 });

// Toss WebView frame (native capsule strip reserved above the HUD)
await page.evaluate(() => {
  const a = window.__dragonSurvivor.arena;
  a.hero3d.group.visible = true;
  a.heroShadow.visible = true;
  a.heroGlow.visible = true;
  a.camOffset.set(0, 13, 10);
  a.enemies.forEach((e) => (e.active = false));
  window.__dragonSurvivor.dev.setTossFrame(true);
});
await page.waitForTimeout(600);
const layout = await page.evaluate(() => {
  const top = document.querySelector('.hud-top').getBoundingClientRect();
  const row = document.querySelector('.hud-row').getBoundingClientRect();
  return { hudTop: +top.top.toFixed(1), hudRowTop: +row.top.toFixed(1), capsuleBottom: 52 };
});
console.log('toss layout', layout);
await page.screenshot({ path: `${OUT}/final-toss-frame.png`, timeout: 90000 });

console.log('errors', errors.slice(0, 5));
await browser.close();
server.close();
