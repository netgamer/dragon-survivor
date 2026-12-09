import { chromium } from 'playwright';
import { startServer } from './server.mjs';

/**
 * Google Play phone screenshots — 1080 x 1920 (CSS 360x640 @ dpr 3).
 * One browser per shot with retries: the sandbox's software renderer
 * occasionally loses the WebGL context.
 *
 *   node tools/play-store-latest.mjs   (needs LD_LIBRARY_PATH for chromium libs)
 */
const { server, url } = await startServer('dist', 0);
const errors = [];
const OUT = 'shots/play-store-latest';
const ARGS = ['--use-angle=swiftshader', '--disable-gpu-sandbox', '--in-process-gpu'];

const seed = (activeId = 'dX6', cleared = 14, selected = 15) => `(() => {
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
    progress: { cleared: ${cleared}, selected: ${selected} },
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

async function shot({ name, file, activeId = 'dX6', cleared = 14, selected = 15, run, tries = 4 }) {
  for (let attempt = 1; attempt <= tries; attempt++) {
    if (await shotOnce({ name, file, activeId, cleared, selected, run })) return;
    console.log(`${name}: retry ${attempt}/${tries}`);
    await new Promise((r) => setTimeout(r, 1500));
  }
}

async function shotOnce({ name, file, activeId, cleared, selected, run }) {
  const browser = await chromium.launch({ args: ARGS });
  const ctx = await browser.newContext({
    viewport: { width: 360, height: 640 },
    deviceScaleFactor: 3,
    isMobile: true,
    hasTouch: true,
    locale: 'ko-KR',
  });
  await ctx.addInitScript(seed(activeId, cleared, selected));
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(`${name}: ${e.message}`));
  try {
    await page.goto(url, { waitUntil: 'networkidle' });
    await page.waitForFunction(() => window.__dragonSurvivor?.ready === true, null, { timeout: 40000 });
    await page.waitForTimeout(1600);
    if (run) await run(page);
    await page.screenshot({ path: file });
    console.log(`${name}: ok ${file}`);
    return true;
  } catch (e) {
    console.log(`${name}: FAILED ${e.message.split('\n')[0]}`);
    return false;
  } finally {
    await browser.close().catch(() => {});
    await new Promise((r) => setTimeout(r, 400));
  }
}

const battleStart = async (page, stage) => {
  await page.evaluate((stage) => window.__dragonSurvivor.dev.selectStage(stage), stage);
  await page.evaluate(() => window.__dragonSurvivor.startBattle());
  await page.waitForFunction(() => window.__dragonSurvivor.state().battle?.time > 0.2, null, { timeout: 25000 });
};

const setup = (page, { time, hp, skill, evolved }) =>
  page.evaluate((cfg) => {
    const A = window.__dragonSurvivor;
    A.dev.setTime(cfg.time);
    A.dev.setHp(cfg.hp);
    A.dev.setSkillLevel(cfg.skill);
    A.dev.setEvolved(cfg.evolved);
  }, { time, hp, skill, evolved });

const crowd = (page, list = CROWD) =>
  page.evaluate((list) => {
    for (const [t, x, z] of list) window.__dragonSurvivor.dev.spawnEnemyAt(t, x, z);
  }, list);

const closeLevelUp = async (page) => {
  const open = await page.evaluate(() => document.querySelectorAll('#luCards .lucard').length);
  if (open) await page.evaluate(() => document.querySelectorAll('#luCards .lucard')[0].click());
  return !!open;
};

// 1) home — active dragon, wallet, stage map
await shot({ name: 'home', file: `${OUT}/01-home.png`, run: (page) => page.waitForTimeout(2200) });

// 2) egg gacha — 3D egg roulette
await shot({
  name: 'gacha',
  file: `${OUT}/02-gacha.png`,
  run: async (page) => {
    await page.evaluate(() => window.__dragonSurvivor.setTab('gacha'));
    await page.waitForTimeout(2800);
  },
});

// 3) dex — hatched dragons, grade frames
await shot({
  name: 'dex',
  file: `${OUT}/03-dex.png`,
  run: async (page) => {
    await page.evaluate(() => window.__dragonSurvivor.setTab('dex'));
    await page.waitForTimeout(2800);
  },
});

// 4) upgrade — per-dragon level and enhancement
await shot({
  name: 'upgrade',
  file: `${OUT}/04-upgrade.png`,
  run: async (page) => {
    await page.evaluate(() => window.__dragonSurvivor.setTab('upgrade'));
    await page.waitForTimeout(2800);
  },
});

// 5) battle — fire element magic circle bursting over a crowded field
await shot({
  name: 'battle',
  file: `${OUT}/05-battle.png`,
  activeId: 'dX1',
  run: async (page) => {
    await battleStart(page, 3);
    await setup(page, { time: 22, hp: 150, skill: 4, evolved: true });
    await crowd(page);
    await page.waitForTimeout(600);
    await page.evaluate(() => window.__dragonSurvivor.dev.castSkillNow());
    await page.waitForTimeout(300);
  },
});

// 6) boss battle — void dragon lord on the field (no skill cast: keeps the
//    level-up card from covering the fight)
await shot({
  name: 'boss',
  file: `${OUT}/06-boss.png`,
  activeId: 'dX1',
  run: async (page) => {
    await battleStart(page, 5);
    await setup(page, { time: 30, hp: 180, skill: 3, evolved: false });
    await crowd(page);
    await page.waitForTimeout(600);
    await page.evaluate(() => window.__dragonSurvivor.dev.spawnBoss('void-dragon', 1.8, 0.2));
    await page.waitForTimeout(1100);
    await page.evaluate(() => window.__dragonSurvivor.dev.setHp(170));
    await page.waitForTimeout(200);
  },
});

// 7) stage clear — first-clear result card with real run stats
await shot({
  name: 'result',
  file: `${OUT}/07-result.png`,
  activeId: 'dX1',
  cleared: 6,
  selected: 7,
  run: async (page) => {
    await battleStart(page, 7);
    await page.evaluate(() => window.__dragonSurvivor.dev.setTimeScale(3));
    for (let i = 0; i < 6; i++) {
      await crowd(page);
      await page.evaluate(() => window.__dragonSurvivor.dev.setHp(260));
      await page.waitForTimeout(1400);
      await closeLevelUp(page);
    }
    await page.evaluate(() => window.__dragonSurvivor.dev.setTimeScale(1));
    const st = await page.evaluate(() => window.__dragonSurvivor.state().battle);
    console.log('   run stats', JSON.stringify({ kills: st.kills, gold: st.gold, level: st.level, wave: st.wave }));
    await page.evaluate(() => window.__dragonSurvivor.dev.setHp(240));
    await page.evaluate(() => window.__dragonSurvivor.dev.setTime(66));
    await page.waitForTimeout(1400);
    await closeLevelUp(page);
    await page.evaluate(() => window.__dragonSurvivor.dev.setHp(240));
    const late = await page.evaluate(() => window.__dragonSurvivor.state().battle);
    console.log('   late stats', JSON.stringify({ kills: late.kills, wave: late.wave, time: Math.round(late.time) }));
    await page.evaluate(() => window.__dragonSurvivor.dev.finish(true));
    await page.waitForTimeout(1900);
  },
});

console.log('errors', errors.slice(0, 8));
server.close();
