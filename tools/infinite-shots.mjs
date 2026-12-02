import { chromium } from 'playwright';
import fs from 'node:fs';
import { startServer } from './server.mjs';

/**
 * Screenshots for the endless-level / ten-boss update.
 *
 *   node tools/infinite-shots.mjs <home|bosses|scale|boss-void-dragon>
 *
 * One process per shot: the sandbox's software WebGL renderer is happier with
 * a fresh scene each time.
 */
const OUT = 'shots/v2-infinite';
fs.mkdirSync(OUT, { recursive: true });
const key = process.argv[2] || 'bosses';
const { server, url } = await startServer('dist', 0);
const browser = await chromium.launch();
const dpr = key === 'home' ? 2 : 1.5;
const ctx = await browser.newContext({
  viewport: { width: 390, height: 844 },
  isMobile: true,
  hasTouch: true,
  deviceScaleFactor: dpr,
  locale: 'ko-KR',
});
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
page.on('console', (m) => {
  if (m.type() === 'error') errors.push(`console: ${m.text()}`);
});
await page.goto(url, { waitUntil: 'networkidle' });
await page.waitForFunction(() => window.__dragonSurvivor?.ready === true, null, { timeout: 30000 });
await page.waitForTimeout(500);

async function startStage(n) {
  await page.evaluate((stage) => {
    const A = window.__dragonSurvivor;
    A.dev.clearStage(stage - 1);
    A.dev.selectStage(stage);
    A.startBattle();
  }, n);
  await page.waitForFunction(() => window.__dragonSurvivor.state().battle?.time > 0.4, null, { timeout: 30000 });
  await page.evaluate(() => {
    const a = window.__dragonSurvivor.arena;
    a.timeScale = 0;
    a.hp = a.maxHp = 99999;
    a.spawnCd = 1e9;
    document.querySelector('#toast')?.classList.remove('show');
  });
}

/** Freeze the scene and remove whatever the run spawned. */
async function cleanArena() {
  await page.evaluate(() => {
    const a = window.__dragonSurvivor.arena;
    a.timeScale = 0;
    a.paused = true;
    a.enemies.forEach((e) => (e.active = false));
    for (const b of [...a.bosses]) {
      a.removeBossBody(b);
      a.bosses.splice(a.bosses.indexOf(b), 1);
    }
    a.telegraph.clear();
    a.strikes = [];
    a.bullets = [];
  });
}

/** Floating labels pinned to the boss bodies (projected world → screen). */
async function labelBosses(texts) {
  await page.evaluate((labels) => {
    document.querySelectorAll('.shot-label').forEach((n) => n.remove());
    const a = window.__dragonSurvivor.arena;
    a.bosses.forEach((b, i) => {
      const v = a.camera.position.clone();
      v.set(b.x, (b.homeY || 0) + 2.55 * (b.scaleMul || 1), b.z);
      v.project(a.camera);
      const el = document.createElement('div');
      el.className = 'shot-label';
      el.textContent = labels[i] || b.name;
      el.style.cssText = `position:fixed;left:${(v.x * 0.5 + 0.5) * innerWidth}px;top:${
        (-v.y * 0.5 + 0.5) * innerHeight
      }px;transform:translate(-50%,-50%);font:800 11px/1.2 system-ui;color:#fff;background:rgba(10,6,24,.74);border:1px solid rgba(255,255,255,.28);border-radius:7px;padding:3px 6px;z-index:9999;white-space:nowrap;text-align:center`;
      document.body.appendChild(el);
    });
  }, texts);
}

if (key === 'home') {
  // unlock up to level 22 so the ladder shows ×1.5 and ×2.25 bosses
  await page.evaluate(() => {
    const A = window.__dragonSurvivor;
    A.dev.clearStage(21);
    A.dev.selectStage(22);
  });
  await page.waitForTimeout(600);
  await page.screenshot({ path: `${OUT}/stage-select-infinite.png` });
} else if (key === 'home31') {
  // a save that already cleared the old 30 stages keeps going into the 30s
  await page.evaluate(() => {
    const A = window.__dragonSurvivor;
    A.dev.clearStage(34);
    A.dev.selectStage(31);
  });
  await page.waitForTimeout(600);
  await page.screenshot({ path: `${OUT}/stage-select-31.png` });
} else if (key === 'bosses') {
  await startStage(10);
  await cleanArena();
  const specs = [
    ['abyss-hydra', -2.5, -3.0],
    ['dune-scorpion', 0.1, -3.4],
    ['thunder-griffin', 2.6, -3.0],
    ['iron-titan', -1.2, -5.6],
    ['void-dragon', 1.4, -5.6],
  ];
  await page.evaluate((list) => {
    const a = window.__dragonSurvivor.arena;
    list.forEach(([k, x, z]) => {
      const b = a.spawnBoss(k, { x: a.hero.x + x, z: a.hero.z + z, scaleMul: 1.15 });
      b.speed = 0;
      b.atkCd = 1e9;
      b.facing = 0;
      b.group.position.set(a.hero.x + x, b.homeY, a.hero.z + z);
      b.group.rotation.y = 0;
    });
    // widen the overhead view so all five fit in a portrait frame
    a.camZoom = 1.28;
    a.resize();
    a.placeCamera();
    a.renderer.render(a.scene, a.camera);
    return { camY: a.camOffset.y, zoom: a.camZoom };
  }, specs);
  console.log('gallery camera', await page.evaluate(() => ({ camY: window.__dragonSurvivor.arena.camOffset.y, zoom: window.__dragonSurvivor.arena.camZoom, bosses: window.__dragonSurvivor.arena.bosses.map((b) => [b.kind, b.x, b.z, b.group.position.x, b.group.position.z]) })));
  await labelBosses(['심연의 히드라', '사막 스콜피온 킹', '천둥 그리핀', '강철 타이탄', '공허 드래곤 로드']);
  await page.evaluate(() => document.querySelector('#toast')?.classList.remove('show'));
  await page.waitForTimeout(300);
  await page.screenshot({ path: `${OUT}/new-bosses.png` });
} else if (key === 'balance') {
  // stage 5, eight monsters chewing on a stationary dragon: the bar must drop
  await startStage(5);
  const sim = await page.evaluate(() => {
    const a = window.__dragonSurvivor.arena;
    a.timeScale = 0;
    a.paused = false;
    a.spawnCd = 1e9;
    a.enemies.forEach((e) => (e.active = false));
    for (const b of [...a.bosses]) {
      a.removeBossBody(b);
      a.bosses.splice(a.bosses.indexOf(b), 1);
    }
    a.maxHp = a.stats.maxHp;
    a.hp = a.maxHp;
    a.shield = 0;
    a.hero.invuln = 0;
    a.hero.contactCd = 0;
    for (let i = 0; i < 8; i++) {
      const ang = (i / 8) * Math.PI * 2;
      const e = a.spawnEnemy('goblin', { x: a.hero.x + Math.sin(ang) * 0.55, z: a.hero.z + Math.cos(ang) * 0.55 });
      if (e) {
        e.hp = e.maxHp = 1e9;
        e.speed = 0;
      }
    }
    for (let i = 0; i < 210; i++) a.update(1 / 60);
    a.paused = true;
    a.placeCamera();
    a.renderer.render(a.scene, a.camera);
    document.querySelector('#toast')?.classList.remove('show');
    return { hp: Math.round(a.hp), maxHp: Math.round(a.maxHp), lost: Math.round(a.maxHp - a.hp) };
  });
  console.log('balance', JSON.stringify(sim));
  await page.waitForTimeout(300);
  await page.screenshot({ path: `${OUT}/stage5-danger.png` });
} else if (key === 'scale') {
  await startStage(21);
  await cleanArena();
  await page.evaluate(() => {
    const a = window.__dragonSurvivor.arena;
    const specs = [
      [1, -3.0],
      [1.5, 0.1],
      [2.25, 3.9],
    ];
    for (const [scaleMul, x] of specs) {
      const b = a.spawnBoss('goblin-king', { x: a.hero.x + x, z: a.hero.z - 2.6, scaleMul });
      b.speed = 0;
      b.atkCd = 1e9;
      b.facing = 0;
      b.group.position.set(b.x, 0, b.z);
      b.group.rotation.y = 0;
    }
    a.placeCamera();
    a.renderer.render(a.scene, a.camera);
  });
  await labelBosses(['Lv.1  ×1', 'Lv.11  ×1.5', 'Lv.21  ×2.25']);
  await page.waitForTimeout(250);
  await page.screenshot({ path: `${OUT}/boss-scale-ladder.png` });
} else if (key.startsWith('boss-')) {
  const kind = key.slice(5);
  await startStage(10);
  await cleanArena();
  const pos = await page.evaluate((k) => {
    const a = window.__dragonSurvivor.arena;
    const b = a.spawnBoss(k, { x: a.hero.x, z: a.hero.z - 3.0, scaleMul: 1.15 });
    b.speed = 0;
    b.atkCd = 1e9;
    b.facing = 0;
    b.group.position.set(b.x, b.homeY, b.z);
    b.group.rotation.y = 0;
    a.placeCamera();
    a.renderer.render(a.scene, a.camera);
    return { x: b.x, z: b.z, homeY: b.homeY, name: b.name };
  }, kind);
  await page.evaluate(() => document.querySelector('#toast')?.classList.remove('show'));
  await page.waitForTimeout(350);
  await page.screenshot({ path: `${OUT}/${key}.png` });
  console.log('shot', key, pos.name);
}

if (errors.length) console.log('errors:', errors.slice(0, 3));
console.log('saved', key);
await browser.close();
server.close();
