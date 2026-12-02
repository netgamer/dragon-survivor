import { chromium } from 'playwright';
import fs from 'node:fs';
import { startServer } from './server.mjs';

/**
 * One screenshot per process: the sandbox's software WebGL renderer crashes
 * when too many scenes are captured in a single browser session.
 *
 *   node tools/stage-shots.mjs <home|horde|windup|impact|lane|enemies>
 */
const OUT = 'shots/stages';
fs.mkdirSync(OUT, { recursive: true });
const key = process.argv[2] || 'horde';
const { server, url } = await startServer('dist', 0);
const browser = await chromium.launch();
const dpr = key === 'home' ? 2 : 1.5;
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: dpr, locale: 'ko-KR' });
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
page.on('console', (m) => { if (m.type() === 'error') errors.push(`console: ${m.text()}`); });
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
  });
}

if (key === 'home') {
  await page.evaluate(() => {
    const A = window.__dragonSurvivor;
    A.dev.clearStage(12);
    A.dev.selectStage(13);
  });
  await page.waitForTimeout(500);
  await page.screenshot({ path: `${OUT}/stage-select.png` });
} else if (key === 'horde') {
  await startStage(30);
  await page.evaluate(() => {
    const a = window.__dragonSurvivor.arena;
    a.enemies.forEach((e) => (e.active = false));
    const types = ['slime', 'goblin', 'bat', 'skeleton', 'imp', 'orc', 'wisp', 'gargoyle', 'knight', 'golem'];
    let n = 0;
    for (let ring = 0; ring < 2; ring++) {
      for (let i = 0; i < 9; i++) {
        const type = types[n % types.length];
        const ang = (i / 9) * Math.PI * 2 + ring * 0.35;
        const r = 2.4 + ring * 1.9;
        const e = a.spawnEnemy(type, { x: a.hero.x + Math.sin(ang) * r, z: a.hero.z + Math.cos(ang) * r });
        if (e) e.speed = 0;
        n++;
      }
    }
    a.bosses.forEach((b) => a.removeBossBody(b));
    a.bosses = [];
    a.spawnBoss('frost-lich', { x: a.hero.x + 2.6, z: a.hero.z - 3.8 });
    a.spawnBoss('magma-golem', { x: a.hero.x - 3.0, z: a.hero.z - 3.2 });
    a.placeCamera();
    a.renderer.render(a.scene, a.camera);
  });
  await page.waitForTimeout(400);
  await page.screenshot({ path: `${OUT}/stage30-horde.png` });
} else if (key === 'windup' || key === 'impact') {
  await startStage(10);
  const setup = await page.evaluate(() => {
    const a = window.__dragonSurvivor.arena;
    a.enemies.forEach((e) => (e.active = false));
    for (const b of [...a.bosses]) {
      a.removeBossBody(b);
      a.bosses.splice(a.bosses.indexOf(b), 1);
    }
    a.telegraph.clear();
    a.strikes = [];
    const b = a.spawnBoss('magma-golem', { x: a.hero.x + 0.3, z: a.hero.z - 3.2 });
    b.speed = 0;
    b.cds = {};
    b.atkCd = 999;
    a.startBossMove(b, 1, 'dualslam');
    a.paused = true;
    b.t = b.move.windup * 0.5;
    b.pose = -0.6;
    a.telegraph.update(0.01);
    b.group.position.set(b.x, 0, b.z);
    b.group.rotation.y = b.facing;
    a.renderer.render(a.scene, a.camera);
    return { pos: [b.x, b.z] };
  });
  void setup;
  await page.waitForTimeout(200);
  if (key === 'windup') {
    await page.screenshot({ path: `${OUT}/boss-windup.png` });
  } else {
    await page.evaluate(() => {
      const a = window.__dragonSurvivor.arena;
      a.timeScale = 1;
      a.paused = false;
      a.last = performance.now();
      const b = a.bosses[0];
      b.t = 0.01;
      b.atkCd = 999;
    });
    await page.waitForFunction(() => window.__dragonSurvivor.arena.bosses[0].state === 'strike', null, { timeout: 8000 }).catch(() => {});
    const st = await page.evaluate(() => {
      const a = window.__dragonSurvivor.arena;
      a.paused = true;
      const b = a.bosses[0];
      a.renderer.render(a.scene, a.camera);
      return { state: b.state, pose: b.pose, scaleY: b.group.scale.y, t: b.t };
    });
    console.log('impact state', JSON.stringify(st));
    await page.screenshot({ path: `${OUT}/boss-impact.png` });
  }
} else if (key === 'lane') {
  await startStage(10);
  await page.evaluate(() => {
    const a = window.__dragonSurvivor.arena;
    a.enemies.forEach((e) => (e.active = false));
    for (const b of [...a.bosses]) {
      a.removeBossBody(b);
      a.bosses.splice(a.bosses.indexOf(b), 1);
    }
    a.telegraph.clear();
    a.strikes = [];
    const b = a.spawnBoss('bone-knight', { x: a.hero.x, z: a.hero.z - 4.4 });
    b.speed = 0;
    b.cds = {};
    b.atkCd = 999;
    a.startBossMove(b, 1, 'dash');
    a.paused = true;
    b.t = b.move.windup * 0.6;
    b.pose = -0.7;
    a.telegraph.update(0.01);
    b.group.position.set(b.x, 0, b.z);
    b.group.rotation.y = b.facing;
    a.renderer.render(a.scene, a.camera);
  });
  await page.waitForTimeout(200);
  await page.screenshot({ path: `${OUT}/boss-lane.png` });
} else if (key === 'multi') {
  await startStage(13);
  await page.evaluate(() => {
    const a = window.__dragonSurvivor.arena;
    a.timeScale = 1;
    a.hp = a.maxHp = 99999;
    a.enemies.forEach((e) => (e.active = false));
    a.bosses.forEach((b) => a.removeBossBody(b));
    a.bosses = [];
    const kinds = ['goblin-king', 'frost-lich', 'magma-golem'];
    kinds.forEach((k, i) => {
      const ang = (i / kinds.length) * Math.PI * 2;
      const b = a.spawnBoss(k, { x: a.hero.x + Math.sin(ang) * 4.4, z: a.hero.z + Math.cos(ang) * 4.4 });
      b.atkCd = 1.2 + i;
    });
  });
  await page.waitForTimeout(2000);
  await page.evaluate(() => {
    const a = window.__dragonSurvivor.arena;
    a.paused = true;
    a.onHud?.(a.hudState());
    a.renderer.render(a.scene, a.camera);
  });
  await page.waitForTimeout(200);
  await page.screenshot({ path: `${OUT}/multi-boss-hud.png` });
} else if (key === 'goblin') {
  await startStage(10);
  const box = await page.evaluate(() => {
    const a = window.__dragonSurvivor.arena;
    a.enemies.forEach((e) => (e.active = false));
    for (const b of [...a.bosses]) {
      a.removeBossBody(b);
      a.bosses.splice(a.bosses.indexOf(b), 1);
    }
    a.telegraph.clear();
    a.paused = true;
    const b = a.spawnBoss('goblin-king', { x: a.hero.x, z: a.hero.z - 2.3 });
    b.speed = 0;
    b.atkCd = 999;
    b.facing = 0;
    b.pose = -1;
    a.camOffset.set(0, 11, 5.2);
    a.placeCamera();
    a.applyBossPose(b);
    a.renderer.render(a.scene, a.camera);
    const p = a.ndcOf(b.x, 1.2, b.z);
    return { x: (p.x * 0.5 + 0.5) * innerWidth, y: (-p.y * 0.5 + 0.5) * innerHeight };
  });
  await page.waitForTimeout(200);
  await page.screenshot({ path: `${OUT}/goblin-windup.png`, clip: { x: Math.max(0, box.x - 170), y: Math.max(0, box.y - 150), width: 340, height: 300 } });
  await page.evaluate(() => {
    const a = window.__dragonSurvivor.arena;
    const b = a.bosses[0];
    b.pose = 1;
    a.applyBossPose(b);
    a.renderer.render(a.scene, a.camera);
  });
  await page.waitForTimeout(150);
  await page.screenshot({ path: `${OUT}/goblin-strike.png`, clip: { x: Math.max(0, box.x - 170), y: Math.max(0, box.y - 150), width: 340, height: 300 } });
} else if (key === 'enemies') {
  await startStage(10);
  await page.evaluate(() => {
    const a = window.__dragonSurvivor.arena;
    a.enemies.forEach((e) => (e.active = false));
    for (const b of [...a.bosses]) {
      a.removeBossBody(b);
      a.bosses.splice(a.bosses.indexOf(b), 1);
    }
    a.spawnEnemy('imp', { x: a.hero.x - 1.5, z: a.hero.z - 1.6 });
    a.spawnEnemy('orc', { x: a.hero.x, z: a.hero.z - 1.6 });
    a.spawnEnemy('wisp', { x: a.hero.x + 1.5, z: a.hero.z - 1.6 });
    a.spawnEnemy('gargoyle', { x: a.hero.x - 0.9, z: a.hero.z - 2.9 });
    a.spawnEnemy('knight', { x: a.hero.x + 0.9, z: a.hero.z - 2.9 });
    a.enemies.forEach((e) => { if (e.active) e.speed = 0; });
    a.renderer.render(a.scene, a.camera);
  });
  await page.waitForTimeout(300);
  await page.screenshot({ path: `${OUT}/new-enemies.png`, clip: { x: 0, y: 230, width: 390, height: 300 } });
}
console.log(`${key}: ${errors.join('\n') || 'no errors'}`);
await ctx.close();
await browser.close();
server.close();
