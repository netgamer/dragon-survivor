import { chromium } from 'playwright';
import { startServer } from './server.mjs';

const { server, url } = await startServer('dist', 0);
const errors = [];

async function session(name, dpr, seed, fn) {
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
  try {
    await page.goto(url, { waitUntil: 'networkidle' });
    await page.waitForFunction(() => window.__dragonSurvivor?.ready === true, null, { timeout: 30000 });
    await page.waitForTimeout(1200);
    await fn(page);
    console.log(`${name}: ok`);
  } catch (e) {
    console.log(`${name}: FAILED ${e.message.split('\n')[0]}`);
  } finally {
    await browser.close().catch(() => {});
    await new Promise((r) => setTimeout(r, 300));
  }
}

const seedDragons = () => {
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

/* home with a legendary dragon + upgraded wallet */
await session('home-legendary', 1.5, seedDragons, async (page) => {
  await page.screenshot({ path: 'shots/00-home-legendary.png' });
});

/* dex */
await session('dex', 1.5, seedDragons, async (page) => {
  await page.evaluate(() => window.__dragonSurvivor.setTab('dex'));
  await page.waitForTimeout(2200);
  await page.screenshot({ path: 'shots/06-dex.png' });
});

/* result card from a short run */
await session('result', 2, null, async (page) => {
  await page.evaluate(() => window.__dragonSurvivor.startBattle());
  await page.waitForFunction(() => window.__dragonSurvivor.state().battle?.time > 0.3, null, { timeout: 20000 });
  await page.evaluate(() => {
    window.__dragonSurvivor.dev.setTime(96);
    window.__dragonSurvivor.dev.spawnEnemyAt('slime', 2, 0);
    window.__dragonSurvivor.dev.setTimeScale(3);
  });
  await page.waitForTimeout(1200);
  await page.evaluate(() => window.__dragonSurvivor.dev.finish(false));
  await page.waitForFunction(() => document.querySelector('#result').classList.contains('open'), null, { timeout: 12000 });
  await page.waitForTimeout(600);
  await page.screenshot({ path: 'shots/08-result.png' });
});

console.log('errors', errors.slice(0, 6));
server.close();
