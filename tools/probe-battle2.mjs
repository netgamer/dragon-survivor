import { chromium } from 'playwright';
import { startServer } from './server.mjs';

const { server, url } = await startServer('dist', 0);
const ARGS = ['--use-angle=swiftshader', '--disable-gpu-sandbox', '--in-process-gpu'];

const seed = (activeId) => `(() => {
  const parts = {
    fire: { bg: 'magma', wings: 'magma', body: 'magma', eyes: 'magma', horns: 'magma', acc: 'magma' },
    ice: { bg: 'frost', wings: 'frost', body: 'frost', eyes: 'frost', horns: 'frost', acc: 'frost' },
    diamond: { bg: 'prism', wings: 'prism', body: 'prism', eyes: 'prism', horns: 'prism', acc: 'prism' },
    storm: { bg: 'storm', wings: 'storm', body: 'storm', eyes: 'storm', horns: 'storm', acc: 'storm' },
    gilded: { bg: 'gilded', wings: 'gilded', body: 'gilded', eyes: 'gilded', horns: 'gilded', acc: 'gilded' },
    moss: { bg: 'moss', wings: 'moss', body: 'moss', eyes: 'moss', horns: 'moss', acc: 'moss' },
  };
  const list = [
    { id: 'dX6', serial: 6, egg: 'diamond', parts: parts.diamond, rarity: 'legendary', affinity: 1, ts: 6 },
    { id: 'dX5', serial: 5, egg: 'thunder', parts: parts.storm, rarity: 'epic', affinity: 1, ts: 5 },
    { id: 'dX4', serial: 4, egg: 'golden', parts: parts.gilded, rarity: 'epic', affinity: 1, ts: 4 },
    { id: 'dX3', serial: 3, egg: 'forest', parts: parts.moss, rarity: 'common', affinity: 1, ts: 3 },
    { id: 'dX2', serial: 2, egg: 'ice', parts: parts.ice, rarity: 'rare', affinity: 1, ts: 2 },
    { id: 'dX1', serial: 1, egg: 'fire', parts: parts.fire, rarity: 'rare', affinity: 1, ts: 1 },
  ];
  localStorage.setItem('dragon-survivor.save.v1', JSON.stringify({
    v: 1, gold: 12480, gems: 1680,
    perms: { atk: 5, aspd: 4, hp: 4, move: 2, magnet: 2, gold: 3 },
    dragons: list, nextSerial: 7, activeId: '${activeId}',
    best: { time: 268, wave: 9, kills: 486, level: 22 },
    runs: 14, wins: 4, pulls: 6, pending: [],
    progress: { cleared: 14, selected: 15 },
  }));
})()`;

const CROWD = [
  ['slime', 1.8, -1.6], ['slime', -1.5, -2.2], ['slime', 2.4, 1.2],
  ['goblin', 2.6, -0.4], ['goblin', -2.5, 0.9], ['goblin', -3.0, -1.2],
  ['bat', -1.4, -3.0], ['bat', 1.6, -2.8],
  ['skeleton', 1.4, 2.2], ['skeleton', -2.6, -1.8], ['skeleton', 2.9, 2.0],
  ['slime', 0.6, 2.8], ['slime', -1.0, 3.0], ['golem', -3.2, 1.9],
  ['slime', 3.2, -2.4], ['slime', -0.7, -3.4],
];

async function capture(name, cfg) {
  const { stage = 8, time = 34, hp = 150, skill = 4, evolved = true, boss = null, castDelay = 300, activeId = 'dX6' } = cfg;
  const browser = await chromium.launch({ args: ARGS });
  const ctx = await browser.newContext({ viewport: { width: 360, height: 640 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, locale: 'ko-KR' });
  await ctx.addInitScript(seed(activeId));
  const page = await ctx.newPage();
  try {
    await page.goto(url, { waitUntil: 'networkidle' });
    await page.waitForFunction(() => window.__dragonSurvivor?.ready === true, null, { timeout: 40000 });
    await page.waitForTimeout(1400);
    await page.evaluate((stage) => window.__dragonSurvivor.dev.selectStage(stage), stage);
    await page.evaluate(() => window.__dragonSurvivor.startBattle());
    await page.waitForFunction(() => window.__dragonSurvivor.state().battle?.time > 0.2, null, { timeout: 25000 });
    await page.evaluate(({ time, hp, skill, evolved }) => {
      const A = window.__dragonSurvivor;
      A.dev.setTime(time);
      A.dev.setHp(hp);
      A.dev.setSkillLevel(skill);
      A.dev.setEvolved(evolved);
    }, { time, hp, skill, evolved });
    await page.evaluate((list) => {
      for (const [t, x, z] of list) window.__dragonSurvivor.dev.spawnEnemyAt(t, x, z);
    }, CROWD);
    await page.waitForTimeout(500);
    if (boss) {
      await page.evaluate((b) => window.__dragonSurvivor.dev.spawnBoss(...b), boss);
      await page.waitForTimeout(2600);
    }
    await page.evaluate(() => window.__dragonSurvivor.dev.castSkillNow());
    await page.waitForTimeout(castDelay);
    await page.screenshot({ path: `shots/play-store-latest/probe-${name}.png` });
    console.log(name, 'ok');
  } catch (e) {
    console.log(name, 'FAILED', e.message.split('\n')[0]);
  } finally {
    await browser.close().catch(() => {});
    await new Promise((r) => setTimeout(r, 400));
  }
}

await capture('fire-s3-cast300', { stage: 3, time: 22, skill: 4, evolved: true, castDelay: 300, activeId: 'dX1' });
await capture('void-s5', { stage: 5, time: 30, hp: 180, skill: 3, evolved: false, boss: ['void-dragon', 1.0, 2.6], castDelay: 900, activeId: 'dX6' });
await capture('golem-s5', { stage: 5, time: 30, hp: 180, skill: 3, evolved: false, boss: ['magma-golem', 1.0, 2.6], castDelay: 900, activeId: 'dX1' });

server.close();
