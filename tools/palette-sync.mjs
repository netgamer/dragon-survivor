import { chromium } from 'playwright';
import { startServer } from './server.mjs';
import fs from 'node:fs';

/**
 * プロフィール card (2D composite) vs in-arena 3D dragon, one shot per element,
 * taken under the real stage-1 lighting. One browser per element: the sandbox's
 * software WebGL context is fragile after repeated arena rebuilds.
 *
 *   node tools/palette-sync.mjs [element ...]
 */
const ALL = ['fire', 'ice', 'thunder', 'forest', 'gold', 'diamond', 'white', 'spotted'];
const eggs = process.argv.length > 2 ? process.argv.slice(2) : ALL;
const outDir = 'shots/palette-sync';
fs.mkdirSync(outDir, { recursive: true });

const { server, url } = await startServer('dist', 0);
const report = [];

for (const elId of eggs) {
  const browser = await chromium.launch();
  try {
    const ctx = await browser.newContext({
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: 2,
      isMobile: true,
      hasTouch: true,
      locale: 'ko-KR',
    });
    const page = await ctx.newPage();
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await page.goto(url, { waitUntil: 'networkidle' });
    await page.waitForFunction(() => window.__dragonSurvivor?.ready === true, null, { timeout: 30000 });

    const info = await page.evaluate(([want, eggId]) => {
      const A = window.__dragonSurvivor;
      let id = null;
      let tries = 0;
      while (tries++ < 80) {
        id = A.dev.hatch(eggId);
        if (A.dev.dragonElement(id) === want) break;
        id = null;
      }
      if (!id) return { error: 'no body part for ' + want };
      A.equipDragon(id);
      A.setTab('home');
      const d = A.meta.findDragon(id);
      return { id, name: d ? d.parts.body : null, tries };
    }, [elId, elId === 'gold' ? 'golden' : elId]);
    if (info.error) throw new Error(info.error);

    // profile card art (same 2D composite the gallery and home card use)
    const art = await page.waitForSelector('#heroCard .dc-art img.dc-canvas.ready', { timeout: 20000 });
    await page.waitForTimeout(500);
    await art.screenshot({ path: `${outDir}/card-${elId}.png` });

    // the same dragon in the arena, stage 1 lighting, close 3/4 view
    await page.evaluate(() => window.__dragonSurvivor.startBattle());
    await page.waitForFunction(() => window.__dragonSurvivor.state().battle?.time > 0.25, null, { timeout: 20000 });
    await page.evaluate(() => {
      const a = window.__dragonSurvivor.arena;
      a.paused = true;
      a.hero3d.group.rotation.y = 0;
      a.hero3d.update(0.2, { moving: 0, aim: 0 });
    });
    await page.waitForTimeout(500);
    // the real gameplay framing first: the dragon at the overhead camera scale
    await page.screenshot({ path: `${outDir}/play-${elId}.png`, clip: { x: 100, y: 300, width: 190, height: 220 } });
    await page.evaluate(() => {
      window.__dragonSurvivor.arena.camOffset.set(2.6, 5.6, 9.2);
    });
    await page.waitForTimeout(600);
    await page.screenshot({ path: `${outDir}/game-${elId}.png`, clip: { x: 45, y: 300, width: 300, height: 360 } });

    // tighter framing for colour inspection
    await page.evaluate(() => {
      window.__dragonSurvivor.arena.camOffset.set(1.4, 3.1, 5.6);
    });
    await page.waitForTimeout(500);
    await page.screenshot({ path: `${outDir}/zoom-${elId}.png`, clip: { x: 30, y: 200, width: 330, height: 420 } });

    report.push({ element: elId, ...info, errors: errors.slice(0, 2) });
    console.log(elId, '→', info.tries, 'hatches', errors.length ? `ERR ${errors[0]}` : 'ok');
  } catch (e) {
    console.log(elId, 'FAILED', e.message.split('\n')[0]);
    report.push({ element: elId, error: e.message.split('\n')[0] });
  } finally {
    await browser.close().catch(() => {});
    await new Promise((r) => setTimeout(r, 300));
  }
}
server.close();
fs.writeFileSync(`${outDir}/report.json`, JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));
