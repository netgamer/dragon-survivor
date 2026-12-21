import { chromium } from 'playwright';
import { startServer } from './server.mjs';

// Visual check of the three rewarded-ad placements with the buttons forced on:
//   gacha free draw · defeat revive · victory gold 2×
const OUT = '/workspace/projects/dragon-survivor/shots/ads-20261209';
const { server, url } = await startServer('dist', 0);
const browser = await chromium.launch();
const ctx = await browser.newContext({
  viewport: { width: 390, height: 844 },
  isMobile: true,
  hasTouch: true,
  locale: 'ko-KR',
});
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));

await page.goto(url, { waitUntil: 'networkidle' });
await page.waitForFunction(() => window.__dragonSurvivor?.ready === true, null, { timeout: 30000 });
await page.waitForTimeout(800);

// gacha: free draw button
await page.evaluate(async () => {
  window.__dragonSurvivor.ads.supported = true;
  window.__dragonSurvivor.setTab('gacha');
  await window.__dragonSurvivor.dev.mountAdUi();
});
await page.evaluate(() => {
  document.querySelector('#adPull1').hidden = false;
});
await page.waitForTimeout(700);
await page.locator('#adPull1').screenshot({ path: `${OUT}/1-광고버튼-무료뽑기.png` });

// defeat: revive button
await page.evaluate(async () => {
  const app = window.__dragonSurvivor;
  app.ads.supported = true;
  app.ads.showRewarded = async () => ({ status: 'dismissed' });
  await app.dev.mountAdUi();
  app.startBattle();
});
await page.waitForFunction(() => window.__dragonSurvivor.state().battle?.time > 0.5, null, { timeout: 25000 });
await page.evaluate(() => window.__dragonSurvivor.dev.damageHero(1e9));
await page.waitForFunction(() => document.querySelector('#result').classList.contains('open'), null, { timeout: 15000 });
await page.waitForTimeout(400);
await page.screenshot({ path: `${OUT}/2-패배-부활광고.png` });
await page.locator('#reviveAdBtn').screenshot({ path: `${OUT}/3-광고버튼-부활.png` });

// victory: gold 2× button, then the doubled result
await page.evaluate(() => window.__dragonSurvivor.setTab('home'));
await page.evaluate(() => {
  document.querySelector('#result').classList.remove('open');
  window.__dragonSurvivor.startBattle();
});
await page.waitForFunction(() => window.__dragonSurvivor.state().battle?.time > 0.5, null, { timeout: 25000 });
await page.evaluate(() => window.__dragonSurvivor.dev.finish(true));
await page.waitForFunction(() => document.querySelector('#result').classList.contains('open'), null, { timeout: 15000 });
await page.waitForTimeout(400);
await page.screenshot({ path: `${OUT}/4-승리-골드2배광고.png` });
await page.locator('#goldAdBtn').screenshot({ path: `${OUT}/5-광고버튼-골드2배.png` });

await page.evaluate(() => {
  window.__dragonSurvivor.ads.showRewarded = async () => ({ status: 'rewarded' });
});
await page.click('#goldAdBtn');
await page.waitForTimeout(900);
await page.screenshot({ path: `${OUT}/6-골드2배-받은뒤.png` });

// web build (no Toss bridge): no ad buttons at all
await page.evaluate(() => {
  const app = window.__dragonSurvivor;
  app.ads.supported = false;
  document.querySelector('#result').classList.remove('open');
  app.startBattle();
});
await page.waitForFunction(() => window.__dragonSurvivor.state().battle?.time > 0.5, null, { timeout: 25000 });
await page.evaluate(() => window.__dragonSurvivor.dev.finish(true));
await page.waitForFunction(() => document.querySelector('#result').classList.contains('open'), null, { timeout: 15000 });
await page.waitForTimeout(400);
await page.screenshot({ path: `${OUT}/7-웹빌드-광고버튼없음.png` });

console.log('errors:', errors.length ? errors : 'none');
await browser.close();
server.close();
