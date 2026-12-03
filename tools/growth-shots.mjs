/**
 * Screenshots for per-dragon growth (level + 강화 split).
 *   node tools/growth-shots.mjs
 * Prints DOM text for each shot so the numbers can be checked, not just seen.
 */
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
page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));

await page.goto(url, { waitUntil: 'networkidle' });
await page.waitForFunction(() => window.__dragonSurvivor?.ready === true, null, { timeout: 30000 });

const ids = await page.evaluate(() => {
  const A = window.__dragonSurvivor;
  A.dev.addGold(60000);
  A.dev.addGems(4000);
  const a = A.meta.activeDragon().id; // starter (점박이)
  const b = A.dev.hatch('fire'); // untouched rookie
  const c = A.dev.hatch('ice'); // half-grown
  A.equipDragon(a);
  // A: a well-grown fighter
  for (const id of ['atk', 'atk', 'atk', 'atk', 'atk', 'atk', 'hp', 'hp', 'hp', 'aspd', 'aspd', 'skillPower', 'skillPower', 'move', 'gold']) {
    A.buyUpgrade(id, a);
  }
  A.dev.addDragonXp(a, 1500);
  // C: a dragon the player has started on
  A.buyUpgrade('atk', c);
  A.buyUpgrade('atk', c);
  A.dev.addDragonXp(c, 260);
  return { a, b, c };
});
await page.evaluate(() => window.__dragonSurvivor.setTab('home'));
await page.waitForTimeout(900);

const report = async (label) => {
  const text = await page.evaluate(() => ({
    hero: document.querySelector('#heroSub')?.textContent.replace(/\s+/g, ' ').trim(),
    growth: document.querySelector('#heroGrowth')?.textContent.replace(/\s+/g, ' ').trim(),
    upHead: document.querySelector('#upTarget')?.textContent.replace(/\s+/g, ' ').trim(),
    rows: [...document.querySelectorAll('#upList .up')].map((r) => `${r.dataset.id}:${r.querySelector('.up-lv').textContent}`).join(' '),
    dex: [...document.querySelectorAll('#dragonGrid .dg')].map((e) => `${e.querySelector('.dg-name').textContent}/${e.querySelector('.dg-lv')?.textContent}/${e.querySelector('.dg-upg')?.textContent}`).join(' | '),
  }));
  console.log(`\n[${label}]`);
  for (const [k, v] of Object.entries(text)) if (v) console.log(`  ${k}: ${v}`);
};

// 1. home — the fighter's own level + 강화
await page.screenshot({ path: 'shots/growth/1-home-dragon-level.png' });
await report('home');

// 2. 강화 tab with dragon A (grown) selected
await page.evaluate(() => window.__dragonSurvivor.setTab('upgrade'));
await page.waitForTimeout(900);
await page.screenshot({ path: 'shots/growth/2-upgrade-dragon-a.png' });
await report('upgrade A');
await page.evaluate(() => {
  const s = document.querySelector('#scr-upgrade');
  s.scrollTop = s.scrollHeight;
});
await page.waitForTimeout(400);
await page.screenshot({ path: 'shots/growth/3-upgrade-dragon-a-bottom.png' });

// 3. switch to dragon B (brand new) in the quick picker
await page.click(`#upPicker [data-pick="${ids.b}"]`);
await page.waitForTimeout(900);
await page.evaluate(() => {
  const s = document.querySelector('#scr-upgrade');
  s.scrollTop = 0;
});
await page.waitForTimeout(300);
await page.screenshot({ path: 'shots/growth/4-upgrade-dragon-b.png' });
await report('upgrade B');
await page.evaluate(() => {
  const s = document.querySelector('#scr-upgrade');
  s.scrollTop = s.scrollHeight;
});
await page.waitForTimeout(400);
await page.screenshot({ path: 'shots/growth/5-upgrade-dragon-b-bottom.png' });

// 4. dex — every card carries its own Lv / 강화
await page.evaluate(() => window.__dragonSurvivor.setTab('dex'));
await page.waitForTimeout(1600);
await page.screenshot({ path: 'shots/growth/6-dex-levels.png' });
await report('dex');

// 5. detail modal for the grown dragon (its own 강화 + stats)
await page.evaluate((a) => window.__dragonSurvivor.openDetail(a), ids.a);
await page.waitForTimeout(1200);
await page.screenshot({ path: 'shots/growth/7-detail-grown.png' });
await page.evaluate(() => window.__dragonSurvivor.closeDetail());

console.log('\nerrors:', errors);
await browser.close();
server.close();
