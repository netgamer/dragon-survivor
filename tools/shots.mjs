import { chromium } from 'playwright';
import { startServer } from './server.mjs';

/**
 * Deliverable screenshots — one browser per shot. The sandbox's software
 * renderer dies after a few composited frames, so every capture gets a clean
 * process of its own.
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

async function shot({ name, file, dpr = 1.5, seed = null, run }) {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: dpr,
    isMobile: true,
    hasTouch: true,
    locale: 'ko-KR',
  });
  if (seed) await ctx.addInitScript(seed);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(`${name}: ${e.message}`));
  page.on('console', (m) => m.type() === 'error' && errors.push(`${name}: ${m.text()}`));
  try {
    await page.goto(url, { waitUntil: 'networkidle' });
    await page.waitForFunction(() => window.__dragonSurvivor?.ready === true, null, { timeout: 30000 });
    await page.waitForTimeout(1100);
    await run(page);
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
  await page.evaluate(() => {
    const A = window.__dragonSurvivor;
    A.dev.setTimeScale(3);
  });
  await page.waitForTimeout(3000);
  await page.evaluate(() => {
    const A = window.__dragonSurvivor;
    A.dev.setTimeScale(1);
    A.dev.setTime(52);
    A.dev.setHp(78);
    const list = [
      ['slime', 3.0, -2.4],
      ['slime', -2.6, -3.4],
      ['slime', 3.9, 1.9],
      ['goblin', 4.2, -0.4],
      ['goblin', -3.9, 1.1],
      ['goblin', -4.8, -1.5],
      ['bat', -2.0, -5.0],
      ['bat', 2.0, -4.4],
      ['skeleton', 1.9, 3.4],
      ['skeleton', -4.1, -2.7],
      ['skeleton', 4.6, 3.2],
      ['slime', 0.7, 4.4],
      ['slime', -1.3, 4.9],
      ['golem', -5.2, 2.7],
      ['slime', 5.4, -3.6],
      ['slime', -0.9, -5.8],
    ];
    for (const [t, x, z] of list) A.dev.spawnEnemyAt(t, x, z);
  });
};

await shot({
  name: 'home',
  file: 'shots/01-home.png',
  dpr: 1.5,
  seed: SEED,
  run: async (page) => page.waitForTimeout(600),
});

await shot({
  name: 'home-starter',
  file: 'shots/00-home-starter.png',
  dpr: 1.5,
  run: async (page) => page.waitForTimeout(600),
});

await shot({
  name: 'gacha',
  file: 'shots/04-upgrade-gacha.png',
  dpr: 1.5,
  seed: SEED,
  run: async (page) => {
    await page.evaluate(() => window.__dragonSurvivor.setTab('gacha'));
    await page.waitForTimeout(900);
  },
});

await shot({
  name: 'upgrade',
  file: 'shots/05-upgrade.png',
  dpr: 1.5,
  seed: SEED,
  run: async (page) => {
    await page.evaluate(() => window.__dragonSurvivor.setTab('upgrade'));
    await page.waitForTimeout(600);
  },
});

await shot({
  name: 'dex',
  file: 'shots/06-dex.png',
  dpr: 1.5,
  seed: SEED,
  run: async (page) => {
    await page.evaluate(() => window.__dragonSurvivor.setTab('dex'));
    await page.waitForTimeout(2400);
  },
});

await shot({
  name: 'battle',
  file: 'shots/02-battle.png',
  dpr: 2,
  seed: SEED,
  run: async (page) => {
    await page.evaluate(() => window.__dragonSurvivor.startBattle());
    await page.waitForFunction(() => window.__dragonSurvivor.state().battle?.time > 0.3, null, { timeout: 20000 });
    await spawnCrowd(page);
    await page.mouse.move(150, 640);
    await page.mouse.down();
    await page.mouse.move(198, 678, { steps: 6 });
    await page.waitForTimeout(620);
  },
});

await shot({
  name: 'overhead',
  file: 'shots/09-overhead.png',
  dpr: 2,
  seed: SEED,
  run: async (page) => {
    await page.evaluate(() => window.__dragonSurvivor.startBattle());
    await page.waitForFunction(() => window.__dragonSurvivor.state().battle?.time > 0.3, null, { timeout: 20000 });
    await page.evaluate(() => {
      window.__dragonSurvivor.dev.setTimeScale(2.4);
      window.__dragonSurvivor.dev.setHp(99999);
    });
    await page.waitForTimeout(8000);
    await page.evaluate(() => window.__dragonSurvivor.dev.setTimeScale(1));
    await page.waitForTimeout(300);
  },
});

await shot({
  name: 'levelup',
  file: 'shots/03-levelup.png',
  dpr: 2,
  seed: SEED,
  run: async (page) => {
    await page.evaluate(() => window.__dragonSurvivor.startBattle());
    await page.waitForFunction(() => window.__dragonSurvivor.state().battle?.time > 0.3, null, { timeout: 20000 });
    await spawnCrowd(page);
    await page.evaluate(() => window.__dragonSurvivor.dev.grantXp(300));
    await page.waitForFunction(() => document.querySelectorAll('#luCards .lucard').length === 3, null, { timeout: 15000 });
    await page.waitForTimeout(600);
  },
});

await shot({
  name: 'result',
  file: 'shots/08-result.png',
  dpr: 1.5,
  seed: SEED,
  run: async (page) => {
    await page.evaluate(() => window.__dragonSurvivor.startBattle());
    await page.waitForFunction(() => window.__dragonSurvivor.state().battle?.time > 0.3, null, { timeout: 20000 });
    await spawnCrowd(page);
    await page.waitForTimeout(1200);
    await page.evaluate(() => window.__dragonSurvivor.dev.finish(false));
    await page.waitForFunction(() => document.querySelector('#result').classList.contains('open'), null, { timeout: 12000 });
    await page.waitForTimeout(600);
  },
});

await shot({
  name: 'hatch',
  file: 'shots/07-hatch.png',
  dpr: 1.5,
  seed: SEED,
  run: async (page) => {
    await page.evaluate(() => window.__dragonSurvivor.setTab('gacha'));
    await page.evaluate(async () => {
      const A = window.__dragonSurvivor;
      A.queue(['diamond']);
      await A.pull(1);
    });
    await page.waitForFunction(() => window.__dragonSurvivor.state().hatchOpen === true, null, { timeout: 40000 });
    await page.click('#hatchBtn');
    await page.waitForFunction(() => document.querySelector('#revealCard .dc') !== null, null, { timeout: 25000 });
    await page.waitForTimeout(2400);
  },
});

console.log('errors', errors.slice(0, 6));
server.close();
