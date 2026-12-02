import { chromium } from 'playwright';

/**
 * Live-site smoke check: the deployed GitHub Pages build must show the 30-stage
 * ladder and run a battle with the new boss AI.
 */
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1.5, locale: 'ko-KR' });
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
await page.goto('https://netgamer.github.io/dragon-survivor/', { waitUntil: 'networkidle', timeout: 60000 });
await page.waitForFunction(() => window.__dragonSurvivor?.ready === true, null, { timeout: 60000 });
const st = await page.evaluate(() => ({
  stages: window.__dragonSurvivor.state().stages,
  stage: window.__dragonSurvivor.state().stage,
  cards: document.querySelectorAll('#stageStrip .stage').length,
  cta: document.querySelector('#battleBtn .cta-main')?.textContent,
}));
console.log('live', JSON.stringify(st));
await page.screenshot({ path: 'shots/stages/live-home.png' });
await page.evaluate(() => window.__dragonSurvivor.startBattle());
await page.waitForFunction(() => window.__dragonSurvivor.state().battle?.time > 0.5, null, { timeout: 40000 });
await page.evaluate(() => {
  const a = window.__dragonSurvivor.arena;
  window.__dragonSurvivor.dev.spawnBoss('magma-golem', a.hero.x + 2.6, a.hero.z - 2.6);
});
await page.waitForTimeout(1800);
console.log('battle', JSON.stringify(await page.evaluate(() => {
  const b = window.__dragonSurvivor.state().battle;
  return { t: b.time, stage: b.stage, bosses: b.bosses.map((x) => x.name), enemies: b.enemies };
})));
await page.screenshot({ path: 'shots/stages/live-boss.png' });
console.log('errors', errors.slice(0, 5).join(' | ') || 'none');
await browser.close();
