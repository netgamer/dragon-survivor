import { chromium } from 'playwright';
import { startServer } from './server.mjs';

// A realistic victory screen (some survival time so the gold is not +1).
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
await page.waitForTimeout(700);

await page.evaluate(async () => {
  const app = window.__dragonSurvivor;
  app.ads.supported = true;
  app.ads.showRewarded = async () => ({ status: 'dismissed' });
  await app.dev.mountAdUi();
  app.startBattle();
});
await page.waitForFunction(() => window.__dragonSurvivor.state().battle?.time > 0.4, null, { timeout: 25000 });
await page.evaluate(() => window.__dragonSurvivor.dev.setTimeScale(4));
for (let i = 0; i < 12; i++) {
  await page.waitForTimeout(600);
  await page.evaluate(() => window.__dragonSurvivor.dev.setHp(9999));
}
await page.evaluate(() => window.__dragonSurvivor.dev.setTimeScale(1));
await page.evaluate(() => window.__dragonSurvivor.dev.finish(true));
await page.waitForFunction(() => document.querySelector('#result').classList.contains('open'), null, { timeout: 15000 });
await page.waitForTimeout(500);
const before = await page.evaluate(() => ({
  gold: window.__dragonSurvivor.state().gold,
  text: document.querySelector('#resGold').textContent,
  label: document.querySelector('#goldAdBtn .btn-label').textContent,
}));
await page.screenshot({ path: `${OUT}/8-승리-골드2배-실전골드.png` });

await page.evaluate(() => {
  window.__dragonSurvivor.ads.showRewarded = async () => ({ status: 'rewarded' });
});
await page.click('#goldAdBtn');
await page.waitForTimeout(1000);
const after = await page.evaluate(() => ({
  gold: window.__dragonSurvivor.state().gold,
  text: document.querySelector('#resGold').textContent,
  note: document.querySelector('#resNote').textContent,
  buttonHidden: document.querySelector('#goldAdBtn').hidden,
}));
await page.screenshot({ path: `${OUT}/9-승리-골드2배-수령후-실전골드.png` });

console.log(JSON.stringify({ before, after }, null, 2));
console.log('errors:', errors.length ? errors : 'none');
await browser.close();
server.close();
