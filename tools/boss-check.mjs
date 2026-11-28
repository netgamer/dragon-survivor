import { chromium } from 'playwright';
import { startServer } from './server.mjs';
const { server, url } = await startServer('dist', 0);
const browser = await chromium.launch();
const page = await (await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true })).newPage();
const errs = [];
page.on('pageerror', (e) => errs.push(e.message));
await page.goto(url, { waitUntil: 'networkidle' });
await page.waitForFunction(() => window.__dragonSurvivor?.ready === true);
await page.evaluate(() => window.__dragonSurvivor.startBattle());
await page.waitForFunction(() => window.__dragonSurvivor.state().battle?.time > 0.3);
await page.evaluate(() => window.__dragonSurvivor.dev.setHp(999999));

const log = [];
for (const t of [54, 109, 164]) {
  await page.evaluate((tt) => window.__dragonSurvivor.dev.setTime(tt), t);
  await page.waitForFunction(() => window.__dragonSurvivor.state().battle?.bossName, null, { timeout: 15000 });
  const b = await page.evaluate(() => {
    const s = window.__dragonSurvivor.state().battle;
    const barVisible = !document.getElementById('bossBar').hidden;
    return { name: s.bossName, hpPct: +s.bossHpPct.toFixed(2), barVisible };
  });
  log.push({ spawned: b });
  await page.evaluate(() => window.__dragonSurvivor.dev.killBoss());
  await page.waitForTimeout(500);
  const after = await page.evaluate(() => {
    const s = window.__dragonSurvivor.state().battle;
    return { boss: s.bossName, barVisible: !document.getElementById('bossBar').hidden, ended: s.ended };
  });
  log.push({ killed: after });
}
await page.waitForTimeout(800);
const end = await page.evaluate(() => ({
  open: document.getElementById('result').classList.contains('open'),
  eyebrow: document.getElementById('resEyebrow').textContent,
  battle: window.__dragonSurvivor.state().battle,
}));
console.log(JSON.stringify({ log, end, errs }, null, 1));
await browser.close(); server.close();
