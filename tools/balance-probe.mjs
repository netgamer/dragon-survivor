import { chromium } from 'playwright';
import { startServer } from './server.mjs';

/**
 * Balance probe: does a passive starter dragon clear stage 1..N, and how long
 * does the boss fight take? HP is kept topped up so the run is about damage,
 * not dodging.
 */
const { server, url } = await startServer('dist', 0);
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1, locale: 'ko-KR' });
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
await page.goto(url, { waitUntil: 'networkidle' });
await page.waitForFunction(() => window.__dragonSurvivor?.ready === true, null, { timeout: 30000 });

const stages = [10, 16, 24];
for (const n of stages) {
  const out = await page.evaluate(async (stage) => {
    const A = window.__dragonSurvivor;
    // a mid-game player: a fire dragon and a few permanent upgrades
    const id = A.dev.hatch('fire');
    A.equipDragon(id);
    A.meta.perms = { atk: 8, aspd: 6, hp: 6, move: 3, magnet: 4, gold: 3 };
    A.dev.clearStage(stage - 1);
    A.dev.selectStage(stage);
    A.startBattle();
    await new Promise((r) => setTimeout(r, 250));
    const a = A.arena;
    a.render = () => {};
    a.timeScale = 6;
    a.time = 0.5;
    let firstBossAt = null;
    let guard = 0;
    while (!a.ended && guard++ < 3000) {
      a.hp = a.maxHp;
      a.hero.invuln = 9999;
      if (a.levelupOpen) {
        const c = document.querySelector('#luCards .lucard');
        if (c) A.pickLevelUp(c.dataset.id);
      }
      if (firstBossAt === null && a.bosses.length) firstBossAt = a.time;
      await new Promise((r) => setTimeout(r, 20));
    }
    const res = {
      stage,
      win: a.gameOverReason === 'victory',
      reason: a.gameOverReason,
      time: Math.round(a.time * 10) / 10,
      firstBossAt: firstBossAt && Math.round(firstBossAt * 10) / 10,
      level: a.level,
      atk: Math.round(a.stats.atk),
      kills: a.kills,
      guard,
    };
    if (a.ended) A.leaveBattle();
    a.timeScale = 1;
    return res;
  }, n);
  console.log(JSON.stringify(out));
}
console.log(errors.join('\n'));
await ctx.close();
await browser.close();
server.close();
