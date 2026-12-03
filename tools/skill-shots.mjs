import { chromium } from 'playwright';
import { startServer } from './server.mjs';

/**
 * Every element skill at Lv.5, captured mid-cast.
 *
 * One browser per element: the sandbox's software WebGL context is fragile and
 * a fresh process is the only reliable way to render eight spells in a row.
 *
 * The egg decides the parts, not the element, so we hatch until the rolled
 * dragon actually has the element we want, then force a skill cast.
 *
 *   node tools/skill-shots.mjs [fire ice ...]
 */
const ALL = ['fire', 'ice', 'thunder', 'forest', 'golden', 'diamond', 'white', 'spotted'];
const EGG_FOR = { gold: 'golden' };
const eggs = process.argv.slice(2).length ? process.argv.slice(2) : ALL;
const { server, url } = await startServer('dist', 0);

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
          return { id, element: want, tries: i + 1 };
        }
      }
      const id = A.dev.hatch(eggId);
      A.equipDragon(id);
      return { id, element: A.dev.dragonElement(id), tries: 40 };
    }, [EGG_FOR[egg] || egg, egg === 'gold' || egg === 'golden' ? 'gold' : egg]);

    await page.evaluate(() => window.__dragonSurvivor.startBattle());
    await page.waitForFunction(() => window.__dragonSurvivor.state().battle?.time > 0.2, null, { timeout: 25000 });

    const skill = await page.evaluate(() => {
      const A = window.__dragonSurvivor;
      A.dev.setHp(999999);
      A.dev.setSkillLevel(5);
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        A.dev.spawnEnemyAt('slime', Math.cos(a) * 2.8, Math.sin(a) * 2.8);
      }
      A.dev.castSkillNow();
      return A.dev.skillInfo();
    });

    // freeze the run and step only the spell so both captures are deterministic
    await page.evaluate(() => {
      const a = window.__dragonSurvivor.arena;
      // hide the dummies: the shot is about the spell, not the mob auras
      a.enemies.forEach((e) => {
        e.active = false;
        e.dead = true;
      });
      window.__dragonSurvivor.dev.stepSkillFx(0.16);
    });
    await page.waitForTimeout(220);
    await settle(page);
    const fx = await page.evaluate(() => window.__dragonSurvivor.dev.skillFx());
    await page.screenshot({ path: `shots/skill/${equipped.element}-${skill.kind}-peak.png` });
    await page.screenshot({
      path: `shots/skill/${equipped.element}-${skill.kind}-peak-zoom.png`,
      clip: { x: 20, y: 250, width: 350, height: 380 },
    });
    await page.evaluate(() => window.__dragonSurvivor.dev.stepSkillFx(0.2));
    await page.waitForTimeout(220);
    await settle(page);
    await page.screenshot({ path: `shots/skill/${equipped.element}-${skill.kind}-late.png` });
    await page.evaluate(() => window.__dragonSurvivor.dev.resumeBattle());
    console.log(
      egg,
      '→',
      equipped.element,
      `(hatch ${equipped.tries})`,
      JSON.stringify(skill),
      'fx=',
      JSON.stringify(fx),
      errors.length ? `ERR ${errors[0]}` : 'ok'
    );
  } catch (e) {
    console.log(egg, 'FAILED', e.message.split('\n')[0]);
  } finally {
    await browser.close().catch(() => {});
    await new Promise((r) => setTimeout(r, 300));
  }
}
server.close();
