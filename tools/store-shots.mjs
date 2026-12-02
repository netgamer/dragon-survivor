import { chromium } from 'playwright';
import { startServer } from './server.mjs';

/**
 * Apps in Toss store listing assets.
 * - portrait previews: 636 x 1048 (viewport 636x1048, dpr 1)
 * - landscape preview: 1504 x 741
 * - app logo source: 1200 x 1200 dragon render (downscaled later to 600x600)
 */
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
      v: 1,
      gold: 4820,
      gems: 780,
      perms: { atk: 3, aspd: 2, hp: 2, move: 1, magnet: 1, gold: 2 },
      dragons: list,
      nextSerial: 7,
      activeId: 'dX6',
      best: { time: 121, wave: 6, kills: 214, level: 14 },
      runs: 7,
      wins: 1,
      pulls: 6,
      pending: [],
    })
  );
};

async function shot({ name, file, width, height, seed = true, run, clip }) {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: 1,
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
    await page.screenshot({ path: file, clip });
    console.log(`${name}: ok ${width}x${height}`);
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

const P = { width: 636, height: 1048 };
const L = { width: 1504, height: 741 };

// ---------- portrait previews (636 x 1048) ----------
await shot({
  name: 'p-home', file: 'shots/store/p1-home.png', ...P,
  run: async (page) => page.waitForTimeout(600),
});

await shot({
  name: 'p-battle', file: 'shots/store/p2-battle.png', ...P,
  run: async (page) => {
    await page.evaluate(() => window.__dragonSurvivor.startBattle());
    await page.waitForFunction(() => window.__dragonSurvivor.state().battle?.time > 0.3, null, { timeout: 20000 });
    await spawnCrowd(page);
    await page.mouse.move(240, 800);
    await page.mouse.down();
    await page.mouse.move(300, 850, { steps: 6 });
    await page.waitForTimeout(700);
  },
});

await shot({
  name: 'p-gacha', file: 'shots/store/p3-gacha.png', ...P,
  run: async (page) => {
    await page.evaluate(() => window.__dragonSurvivor.setTab('gacha'));
    await page.waitForTimeout(1000);
  },
});

await shot({
  name: 'p-dex', file: 'shots/store/p4-dex.png', ...P,
  run: async (page) => {
    await page.evaluate(() => window.__dragonSurvivor.setTab('dex'));
    await page.waitForTimeout(2400);
  },
});

await shot({
  name: 'p-levelup', file: 'shots/store/p5-levelup.png', ...P,
  run: async (page) => {
    await page.evaluate(() => window.__dragonSurvivor.startBattle());
    await page.waitForFunction(() => window.__dragonSurvivor.state().battle?.time > 0.3, null, { timeout: 20000 });
    await spawnCrowd(page);
    await page.evaluate(() => window.__dragonSurvivor.dev.grantXp(300));
    await page.waitForFunction(() => document.querySelectorAll('#luCards .lucard').length === 3, null, { timeout: 15000 });
    await page.waitForTimeout(600);
  },
});

// ---------- landscape preview (1504 x 741) ----------
await shot({
  name: 'l-battle', file: 'shots/store/l1-battle.png', ...L,
  run: async (page) => {
    await page.evaluate(() => window.__dragonSurvivor.startBattle());
    await page.waitForFunction(() => window.__dragonSurvivor.state().battle?.time > 0.3, null, { timeout: 20000 });
    await spawnCrowd(page);
    await page.waitForTimeout(700);
  },
});

// ---------- dragon render for the logo ----------
await shot({
  name: 'dragon-logo', file: 'shots/store/dragon-raw.png', width: 900, height: 900,
  run: async (page) => {
    await page.evaluate(() => {
      const A = window.__dragonSurvivor;
      A.setTab('dex');
    });
    await page.waitForTimeout(2400);
  },
});

console.log('errors', errors.slice(0, 6));
server.close();
