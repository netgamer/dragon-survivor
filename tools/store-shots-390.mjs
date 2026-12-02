import { chromium } from 'playwright';
import { startServer } from './server.mjs';

/** Portrait previews at the exact 636x1048 listing size, rendered from a
 *  390x643 CSS viewport (aspect matches) and a 1.6308 device pixel ratio. */
const { server, url } = await startServer('dist', 0);
const errors = [];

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
      v: 1, gold: 4820, gems: 780,
      perms: { atk: 3, aspd: 2, hp: 2, move: 1, magnet: 1, gold: 2 },
      dragons: list, nextSerial: 7, activeId: 'dX6',
      best: { time: 121, wave: 6, kills: 214, level: 14 },
      runs: 7, wins: 1, pulls: 6, pending: [],
    })
  );
};

async function shot({ name, file, seed = true, run }) {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({
    viewport: { width: 390, height: 643 },
    deviceScaleFactor: 636 / 390,
    isMobile: true,
    hasTouch: true,
    locale: 'ko-KR',
  });
  if (seed) await ctx.addInitScript(SEED);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(`${name}: ${e.message}`));
  page.on('console', (m) => m.type() === 'error' && errors.push(`${name}: ${m.text()}`));
  try {
    await page.goto(url, { waitUntil: 'networkidle' });
    await page.waitForFunction(() => window.__dragonSurvivor?.ready === true, null, { timeout: 30000 });
    await page.waitForTimeout(1200);
    if (run) await run(page);
    await page.screenshot({ path: file });
    console.log(`${name}: ok`);
  } catch (e) {
    console.log(`${name}: FAILED ${e.message.split('\n')[0]}`);
  } finally {
    await browser.close().catch(() => {});
    await new Promise((r) => setTimeout(r, 300));
  }
}

const spawnCrowd = async (page) => {
  await page.evaluate(() => window.__dragonSurvivor.dev.setTimeScale(3));
  await page.waitForTimeout(2600);
  await page.evaluate(() => {
    const A = window.__dragonSurvivor;
    A.dev.setTimeScale(1);
    A.dev.setTime(52);
    A.dev.setHp(78);
    const list = [
      ['slime', 3.0, -2.4], ['slime', -2.6, -3.4], ['slime', 3.9, 1.9],
      ['goblin', 4.2, -0.4], ['goblin', -3.9, 1.1], ['goblin', -4.8, -1.5],
      ['bat', -2.0, -5.0], ['bat', 2.0, -4.4],
      ['skeleton', 1.9, 3.4], ['skeleton', -4.1, -2.7], ['skeleton', 4.6, 3.2],
      ['slime', 0.7, 4.4], ['slime', -1.3, 4.9], ['golem', -5.2, 2.7],
      ['slime', 5.4, -3.6], ['slime', -0.9, -5.8],
    ];
    for (const [t, x, z] of list) A.dev.spawnEnemyAt(t, x, z);
  });
};

await shot({ name: 's1-home', file: 'shots/store/s1-home.png', run: async (p) => p.waitForTimeout(700) });
await shot({ name: 's2-gacha', file: 'shots/store/s2-gacha.png', run: async (p) => {
  await p.evaluate(() => window.__dragonSurvivor.setTab('gacha'));
  await p.waitForTimeout(1000);
} });
await shot({ name: 's3-dex', file: 'shots/store/s3-dex.png', run: async (p) => {
  await p.evaluate(() => window.__dragonSurvivor.setTab('dex'));
  await p.waitForTimeout(2400);
} });
await shot({ name: 's4-battle', file: 'shots/store/s4-battle.png', run: async (p) => {
  await p.evaluate(() => window.__dragonSurvivor.startBattle());
  await p.waitForFunction(() => window.__dragonSurvivor.state().battle?.time > 0.3, null, { timeout: 20000 });
  await spawnCrowd(p);
  await p.mouse.move(150, 500);
  await p.mouse.down();
  await p.mouse.move(190, 540, { steps: 6 });
  await p.waitForTimeout(700);
} });
await shot({ name: 's5-levelup', file: 'shots/store/s5-levelup.png', run: async (p) => {
  await p.evaluate(() => window.__dragonSurvivor.startBattle());
  await p.waitForFunction(() => window.__dragonSurvivor.state().battle?.time > 0.3, null, { timeout: 20000 });
  await spawnCrowd(p);
  await p.evaluate(() => window.__dragonSurvivor.dev.grantXp(300));
  await p.waitForFunction(() => document.querySelectorAll('#luCards .lucard').length === 3, null, { timeout: 15000 });
  await p.waitForTimeout(600);
} });

console.log('errors', errors.slice(0, 5));
server.close();
