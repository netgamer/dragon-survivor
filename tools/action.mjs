import { chromium } from 'playwright';
import { startServer } from './server.mjs';

const { server, url } = await startServer('dist', 0);
const browser = await chromium.launch();
const ctx = await browser.newContext({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  isMobile: true,
  hasTouch: true,
  locale: 'ko-KR',
});
const page = await ctx.newPage();
const errors = [];
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
page.on('pageerror', (e) => errors.push(e.message));
await page.goto(url, { waitUntil: 'networkidle' });
await page.waitForFunction(() => window.__dragonSurvivor?.ready === true, null, { timeout: 30000 });
await page.evaluate(() => window.__dragonSurvivor.startBattle());
// fast-forward a little so waves, gems and damage numbers exist
await page.evaluate(() => window.__dragonSurvivor.dev.setTimeScale(3));
await page.waitForTimeout(2600);
await page.evaluate(() => {
  const A = window.__dragonSurvivor;
  A.dev.setTimeScale(1);
  A.dev.setTime(64);
  const list = [
    ['slime', 2.2, -1.6],
    ['slime', -2.0, -2.2],
    ['goblin', 2.8, 1.4],
    ['bat', -2.6, 1.2],
    ['skeleton', -1.2, -3.4],
    ['slime', 0.8, -3.2],
    ['goblin', -3.2, -0.4],
  ];
  for (const [t, x, z] of list) A.dev.spawnEnemyAt(t, x, z);
  A.dev.spawnBoss('goblin-king');
  A.dev.grantXp(4);
});
await page.waitForTimeout(1400);
await page.screenshot({ path: 'shots/act-battle.png' });
const st = await page.evaluate(() => window.__dragonSurvivor.state().battle);
console.log(JSON.stringify({ enemies: st.enemies, proj: st.projectiles, gems: st.gemsOnGround, lv: st.level, levelup: st.levelupOpen }));
console.log('errors', errors.slice(0, 6));
await browser.close();
server.close();
