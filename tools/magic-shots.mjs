import { chromium } from 'playwright';
import { startServer } from './server.mjs';

/**
 * Magic-circle ladder shots: the same element at Lv.1, Lv.5 and awakened, so
 * the four-stage ladder can be judged as pictures, not just as numbers.
 *
 *   node tools/magic-shots.mjs [fire ice ...]
 */
const ALL = ['fire', 'ice', 'thunder', 'forest', 'golden', 'diamond', 'white', 'spotted'];
const EGG_FOR = { gold: 'golden' };
const eggs = process.argv.slice(2).length ? process.argv.slice(2) : ALL;
const { server, url } = await startServer('dist', 0);

const STAGES = [
  ['lv1', 1, false],
  ['lv5', 5, false],
  ['awaken', 5, true],
];

async function settle(page) {
  await page.evaluate(
    () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => r(true))))
  );
}

for (const egg of eggs) {
  const browser = await chromium.launch();
  try {
    const ctx = await browser.newContext({
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: 1.5,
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

    const equipped = await page.evaluate(([eggId, want]) => {
      const A = window.__dragonSurvivor;
      for (let i = 0; i < 40; i++) {
        const id = A.dev.hatch(eggId);
        if (A.dev.dragonElement(id) === want) {
          A.equipDragon(id);
          return { id, element: want };
        }
      }
      const id = A.dev.hatch(eggId);
      A.equipDragon(id);
      return { id, element: A.dev.dragonElement(id) };
    }, [EGG_FOR[egg] || egg, egg === 'gold' || egg === 'golden' ? 'gold' : egg]);

    await page.evaluate(() => window.__dragonSurvivor.startBattle());
    await page.waitForFunction(() => window.__dragonSurvivor.state().battle?.time > 0.2, null, { timeout: 25000 });

    for (const [tag, lv, ev] of STAGES) {
      const info = await page.evaluate(
        ([level, evolved]) => {
          const A = window.__dragonSurvivor;
          A.dev.setHp(999999);
          A.dev.setSkillLevel(level);
          A.dev.setEvolved(evolved);
          A.dev.stepSkillFx(4);
          for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            A.dev.spawnEnemyAt('slime', Math.cos(a) * 2.8, Math.sin(a) * 2.8);
          }
          A.dev.castSkillNow();
          return A.dev.skillInfo();
        },
        [lv, ev]
      );
      // freeze the run and step only the spell so the shot is deterministic
      await page.evaluate(() => {
        const a = window.__dragonSurvivor.arena;
        a.enemies.forEach((e) => {
          e.active = false;
          e.dead = true;
        });
        window.__dragonSurvivor.dev.stepSkillFx(0.14);
      });
      await page.waitForTimeout(200);
      await settle(page);
      const fx = await page.evaluate(() => window.__dragonSurvivor.dev.skillFx());
      await page.screenshot({ path: `shots/magic/${equipped.element}-${tag}.png` });
      console.log(egg, tag, info.kind, 'stage=', fx.active[0]?.stage, 'circles=', fx.active[0]?.circles, 'rings=', fx.active[0]?.rings);
    }
    if (errors.length) console.log(egg, 'ERRORS', errors[0]);
  } catch (e) {
    console.log(egg, 'FAILED', e.message.split('\n')[0]);
  } finally {
    await browser.close().catch(() => {});
    await new Promise((r) => setTimeout(r, 300));
  }
}
server.close();
