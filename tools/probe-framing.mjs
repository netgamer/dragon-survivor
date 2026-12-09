import { chromium } from 'playwright';
import { startServer } from './server.mjs';

const { server, url } = await startServer('dist', 0);
const ARGS = ['--use-angle=swiftshader', '--disable-gpu-sandbox', '--in-process-gpu'];

const SEED = () => {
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
  localStorage.setItem(
    'dragon-survivor.save.v1',
    JSON.stringify({
      v: 1,
      gold: 12480,
      gems: 1680,
      perms: { atk: 5, aspd: 4, hp: 4, move: 2, magnet: 2, gold: 3 },
      dragons: list,
      nextSerial: 7,
      activeId: 'dX6',
      best: { time: 268, wave: 9, kills: 486, level: 22 },
      runs: 14,
      wins: 4,
      pulls: 6,
      pending: [],
      progress: { cleared: 14, selected: 15 },
    })
  );
};

const CROWD = [
  ['slime', 3.0, -2.4], ['slime', -2.6, -3.4], ['slime', 3.9, 1.9],
  ['goblin', 4.2, -0.4], ['goblin', -3.9, 1.1], ['goblin', -4.8, -1.5],
  ['bat', -2.0, -5.0], ['bat', 2.0, -4.4],
  ['skeleton', 1.9, 3.4], ['skeleton', -4.1, -2.7], ['skeleton', 4.6, 3.2],
  ['slime', 0.7, 4.4], ['slime', -1.3, 4.9], ['golem', -5.2, 2.7],
  ['slime', 5.4, -3.6], ['slime', -0.9, -5.8],
];

async function run(name, viewport, dpr, stage, time, bossArgs) {
  const browser = await chromium.launch({ args: ARGS });
  const ctx = await browser.newContext({ viewport, deviceScaleFactor: dpr, isMobile: true, hasTouch: true, locale: 'ko-KR' });
  await ctx.addInitScript(SEED);
  const page = await ctx.newPage();
  const errs = [];
  page.on('pageerror', (e) => errs.push(e.message));
  try {
    await page.goto(url, { waitUntil: 'networkidle' });
    await page.waitForFunction(() => window.__dragonSurvivor?.ready === true, null, { timeout: 40000 });
    await page.waitForTimeout(1500);
    await page.evaluate((stage) => window.__dragonSurvivor.dev.selectStage(stage), stage);
    await page.evaluate(() => window.__dragonSurvivor.startBattle());
    await page.waitForFunction(() => window.__dragonSurvivor.state().battle?.time > 0.2, null, { timeout: 25000 });
    await page.evaluate((time) => {
      const A = window.__dragonSurvivor;
      A.dev.setTime(time);
      A.dev.setHp(150);
      A.dev.setSkillLevel(4);
    }, time);
    await page.evaluate((list) => {
      for (const [t, x, z] of list) window.__dragonSurvivor.dev.spawnEnemyAt(t, x, z);
    }, CROWD);
    await page.waitForTimeout(400);
    if (bossArgs) await page.evaluate((args) => window.__dragonSurvivor.dev.spawnBoss(...args), bossArgs);
    await page.waitForTimeout(600);
    await page.evaluate(() => window.__dragonSurvivor.dev.castSkillNow());
    await page.waitForTimeout(400);
    await page.screenshot({ path: `shots/play-store-latest/probe-${name}.png` });
    console.log(name, 'ok', viewport.width, 'dpr', dpr);
  } catch (e) {
    console.log(name, 'FAILED', e.message.split('\n')[0], errs.slice(0, 2));
  } finally {
    await browser.close().catch(() => {});
  }
}

await run('360x640-s8', { width: 360, height: 640 }, 3, 8, 34, null);
await run('540x960-s8', { width: 540, height: 960 }, 2, 8, 34, null);
await run('390x844-s8', { width: 390, height: 844 }, 2.46, 8, 34, null);

server.close();
