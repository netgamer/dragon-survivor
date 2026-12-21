import { chromium } from 'playwright';
import { startServer } from './server.mjs';

// Visual check of the two rewarded-ad placements with the buttons forced on.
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
await page.screenshot({ path: '/workspace/browser/ait-ads-gacha.png' });
await page.locator('#adPull1').screenshot({ path: '/workspace/browser/ait-ads-gacha-btn.png' });

// defeat: revive button
await page.evaluate(async () => {
  const app = window.__dragonSurvivor;
  app.ads.supported = true;
  app.ads.showRewarded = async () => ({ status: 'rewarded' });
  await app.dev.mountAdUi();
  app.startBattle();
});
await page.waitForFunction(() => window.__dragonSurvivor.state().battle?.time > 0.5, null, { timeout: 30000 });
await page.evaluate(() => window.__dragonSurvivor.dev.damageHero(1e9));
await page.waitForFunction(() => document.querySelector('#result').classList.contains('open'), null, {
  timeout: 15000,
});
await page.waitForTimeout(600);
await page.screenshot({ path: '/workspace/browser/ait-ads-defeat.png' });

// and what it looks like on the plain web build (no ad buttons)
const plain = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, locale: 'ko-KR' });
const plainPage = await plain.newPage();
await plainPage.goto(url, { waitUntil: 'networkidle' });
await plainPage.waitForFunction(() => window.__dragonSurvivor?.ready === true, null, { timeout: 30000 });
const webAdState = await plainPage.evaluate(() => window.__dragonSurvivor.state().ads);
console.log('web ad state', JSON.stringify(webAdState));

console.log('errors', errors.length ? errors : 'none');
await browser.close();
server.close();
