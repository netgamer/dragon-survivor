/**
 * Visual QA: builds a staged battle scene (every monster family, a boss, a
 * shockwave, crit numbers, missiles in flight) and captures mobile screenshots
 * for eyeballing the art pass. Also prints renderer stats for the perf budget.
 *
 *   node tools/visual-check.mjs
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
page.on('console', (m) => {
  if (m.type() === 'error') errors.push(`console.error: ${m.text()}`);
});
page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));

await page.goto(url, { waitUntil: 'networkidle' });
await page.waitForFunction(() => window.__dragonSurvivor?.ready === true, null, { timeout: 30000 });
await page.waitForTimeout(600);
await page.screenshot({ path: `${OUT}/home.png` });

await page.evaluate(() => window.__dragonSurvivor.startBattle());
await page.waitForTimeout(1200);

/** Stage a full horde ring so every silhouette is on screen at once. */
const stage = await page.evaluate(() => {
  const a = window.__dragonSurvivor.arena;
  a.timeScale = 1;
  a.hero.invuln = 999;
  a.hp = a.maxHp;
  a.time = 42; // all monster families unlocked
  a.enemies.forEach((e) => (e.active = false));
  const place = (type, x, z, extra = {}) => {
    const e = a.spawnEnemy(type);
    if (!e) return null;
    e.x = a.hero.x + x;
    e.z = a.hero.z + z;
    e.speed = 0;
    e.scale = extra.scale || e.scale;
    return e;
  };
  // slime cluster (front)
  for (let i = 0; i < 7; i++) {
    const ang = -0.9 + i * 0.3;
    place('slime', Math.sin(ang) * (2.4 + (i % 3) * 0.5), Math.cos(ang) * (2.4 + (i % 2) * 0.6));
  }
  // goblins (left flank)
  for (let i = 0; i < 3; i++) place('goblin', -2.6 - i * 0.35, 1.2 + i * 0.9);
  // bats (right, flying)
  for (let i = 0; i < 3; i++) place('bat', 2.6 + i * 0.4, 0.4 + i * 0.8);
  // skeletons (back)
  place('skeleton', -0.9, -2.5);
  place('skeleton', 1.1, -2.9);
  // elite golem
  place('golem', 0.2, -4.2);
  a.enemies.forEach((e) => (e.active ? (e.hp = 99999) : null));
  return {
    count: a.enemies.filter((e) => e.active).length,
    types: a.enemies.filter((e) => e.active).map((e) => e.type),
  };
});
console.log('staged', stage);

// let the horde bounce / projectiles fly
await page.waitForTimeout(1600);
await page.screenshot({ path: `${OUT}/battle-horde.png`, timeout: 90000 });

// crit numbers + shockwave
await page.evaluate(() => {
  const a = window.__dragonSurvivor.arena;
  const act = a.enemies.filter((e) => e.active);
  a.hitEnemy(act[0], 128, { crit: true, element: 'fire' });
  a.hitEnemy(act[1], 46, { crit: false, element: 'ice' });
  a.hitEnemy(act[2], 61, { crit: false, element: 'thunder' });
  a.hitEnemy(act[3], 93, { crit: true, element: 'diamond' });
  a.hitEnemy(act[4], 37, { crit: false, element: 'forest' });
  a.spawnRing(a.hero.x, a.hero.z, 0x9affd0, 0.55, 4.2, 0.5);
  a.spark(a.hero.x, 1.2, a.hero.z, 'fire', 8);
  a.flare.emit(a.hero.x, 1.1, a.hero.z, 0.9, 0xffd35c, 0.3, 1);
});
await page.waitForTimeout(650);
const stats = await page.evaluate(() => {
  const a = window.__dragonSurvivor.arena;
  const info = a.renderer.info;
  return {
    drawCalls: info.render.calls,
    triangles: info.render.triangles,
    programs: info.programs?.length,
    geometries: info.memory.geometries,
    textures: info.memory.textures,
    projectiles: a.projectiles.length,
    enemies: a.enemies.filter((e) => e.active).length,
  };
});
console.log('renderer', stats);
await page.screenshot({ path: `${OUT}/battle-crit.png`, timeout: 90000 });

// close-up crop of the monsters so silhouette + material is judgeable
await page.screenshot({
  path: `${OUT}/enemies-closeup.png`,
  clip: { x: 20, y: 330, width: 350, height: 330 },
});

// boss entrance
await page.evaluate(() => {
  const a = window.__dragonSurvivor.arena;
  a.spawnBoss('bone-knight');
  const b = a.boss;
  b.x = a.hero.x + 0.2;
  b.z = a.hero.z - 3.4;
  b.speed = 0;
  b.cdb = 99;
});
await page.waitForTimeout(900);
await page.screenshot({ path: `${OUT}/boss-bone-knight.png`, timeout: 90000 });

// Toss WebView frame: capsule strip reserved above the HUD
await page.evaluate(() => window.__dragonSurvivor.dev.setTossFrame(true));
await page.waitForTimeout(400);
const layout = await page.evaluate(() => {
  const capsuleBottom = 52; // simulated native capsule strip
  const top = document.querySelector('.hud-top').getBoundingClientRect();
  const row = document.querySelector('.hud-row').getBoundingClientRect();
  const lv = document.querySelector('.lvbadge').getBoundingClientRect();
  return {
    hudTop: +top.top.toFixed(1),
    hudRowTop: +row.top.toFixed(1),
    badgeTop: +lv.top.toFixed(1),
    capsuleBottom,
    clear: top.top >= capsuleBottom && row.top >= capsuleBottom && lv.bottom <= 844,
  };
});
console.log('toss layout', layout);
await page.screenshot({ path: `${OUT}/battle-toss-frame.png`, timeout: 90000 });
await page.evaluate(() => window.__dragonSurvivor.dev.setTossFrame(false));

// monster line-up: every family side by side at max zoom for silhouette QA
await page.evaluate(() => {
  const a = window.__dragonSurvivor.arena;
  if (a.boss) {
    a.scene.remove(a.boss.group);
    a.boss = null;
  }
  a.enemies.forEach((e) => (e.active = false));
  a.bullets.length = 0;
  a.projectiles.length = 0;
  const types = ['slime', 'goblin', 'bat', 'skeleton', 'golem'];
  types.forEach((type, i) => {
    const e = a.spawnEnemy(type);
    e.x = a.hero.x + (i - 2) * 1.15;
    e.z = a.hero.z - 1.4;
    e.speed = 0;
    e.hp = 99999;
    e.bob = 1.0;
  });
  a.timeScale = 0;
});
await page.waitForTimeout(500);
await page.screenshot({ path: `${OUT}/enemy-lineup.png`, clip: { x: 20, y: 300, width: 350, height: 260 } });
await page.evaluate(() => (window.__dragonSurvivor.arena.timeScale = 1));

// frame timing sample
const fps = await page.evaluate(
  () =>
    new Promise((resolve) => {
      let frames = 0;
      const t0 = performance.now();
      const tick = () => {
        frames++;
        if (performance.now() - t0 < 1500) requestAnimationFrame(tick);
        else resolve(Math.round((frames * 1000) / (performance.now() - t0)));
      };
      requestAnimationFrame(tick);
    })
);
console.log('fps (software WebGL, reference only)', fps);
console.log('errors', errors.slice(0, 8));

await browser.close();
server.close();
