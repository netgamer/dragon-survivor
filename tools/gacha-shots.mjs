import { chromium } from 'playwright';
import { startServer } from './server.mjs';

const { server, url } = await startServer('dist', 0);
const browser = await chromium.launch();
const ctx = await browser.newContext({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 1,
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
await page.evaluate(() => window.__dragonSurvivor.setTab('gacha'));
await page.waitForTimeout(700);
await page.screenshot({ path: 'shots/04-gacha.png' });

await page.evaluate(async () => {
  const A = window.__dragonSurvivor;
  A.queue(['diamond']);
  await A.pull(1);
});
await page.waitForFunction(() => window.__dragonSurvivor.state().hatchOpen === true, null, { timeout: 40000 });
await page.waitForTimeout(500);
await page.screenshot({ path: 'shots/08-egg.png' });
await page.click('#hatchBtn');
await page.waitForFunction(() => document.querySelector('#revealCard .dc') !== null, null, { timeout: 25000 });
await page.waitForTimeout(2200);
await page.screenshot({ path: 'shots/07-hatch.png' });

const st = await page.evaluate(() => window.__dragonSurvivor.state());
console.log(JSON.stringify({ gold: st.gold, gems: st.gems, dragons: st.dragons, pending: st.pending }));
console.log('errors', errors.slice(0, 6));
await browser.close();
server.close();
