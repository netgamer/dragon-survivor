// Live GitHub Pages verification: loads the deployed URL on a mobile viewport,
// collects console/page errors and failed requests, then plays into a battle
// and checks the 3D arena and part art actually came up.
import { chromium } from 'playwright';

const URL_ = process.argv[2] || 'https://netgamer.github.io/dragon-survivor/';
const SHOT_DIR = process.argv[3] || 'shots';

const browser = await chromium.launch();
const context = await browser.newContext({
  viewport: { width: 390, height: 844 },
  isMobile: true,
  hasTouch: true,
  deviceScaleFactor: 2,
});
const page = await context.newPage();

const errors = [];
const warnings = [];
const failed = [];
page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
page.on('console', (m) => {
  if (m.type() === 'error') errors.push(`console.error: ${m.text()}`);
  else if (m.type() === 'warning') warnings.push(m.text());
});
page.on('response', (r) => {
  if (r.status() >= 400) failed.push(`http ${r.status()} ${r.url()}`);
});
page.on('requestfailed', (r) => failed.push(`requestfailed ${r.failure()?.errorText} ${r.url()}`));

const t0 = Date.now();
const res = await page.goto(URL_, { waitUntil: 'networkidle', timeout: 45000 });
const status = res?.status();
const loadMs = Date.now() - t0;

await page.waitForFunction(() => window.__dragonSurvivor?.ready === true, null, { timeout: 30000 });
await page.waitForTimeout(1500);

const art = await page.$eval('#heroCard img.dc-canvas', (i) => ({
  w: i.naturalWidth,
  h: i.naturalHeight,
  ok: i.classList.contains('ready'),
}));
await page.screenshot({ path: `${SHOT_DIR}/live-home.png` });

const home = await page.evaluate(() => window.__dragonSurvivor.state());

// gacha screen, one pull, hatch
await page.evaluate(() => window.__dragonSurvivor.setTab('gacha'));
await page.waitForTimeout(400);
await page.screenshot({ path: `${SHOT_DIR}/live-gacha.png` });

await page.evaluate(() => window.__dragonSurvivor.startBattle());
await page.waitForFunction(() => window.__dragonSurvivor.state().battle?.time > 0.5, null, { timeout: 20000 });
await page.waitForTimeout(1200);
await page.screenshot({ path: `${SHOT_DIR}/live-battle.png` });
const inBattle = await page.evaluate(() => ({
  state: window.__dragonSurvivor.state().battle,
  arenaOk: window.__dragonSurvivor.arena.ok,
  canvas: (() => {
    const c = document.querySelector('#arena');
    return { w: c.width, h: c.height, css: [c.clientWidth, c.clientHeight] };
  })(),
}));

// let it run a bit longer and confirm fps-ish progress + no explosion
await page.waitForTimeout(3000);
const later = await page.evaluate(() => window.__dragonSurvivor.state().battle);

await browser.close();

const out = {
  url: URL_,
  httpStatus: status,
  loadMs,
  art,
  home: { gold: home.gold, gems: home.gems, dragons: home.dragons, tab: home.tab },
  inBattle,
  laterTime: later?.time,
  laterKills: later?.kills,
  errors,
  failed,
  warnings: warnings.slice(0, 5),
};
console.log(JSON.stringify(out, null, 2));
if (errors.length || failed.length || status !== 200 || !art.ok || !inBattle.arenaOk) {
  process.exitCode = 1;
}
