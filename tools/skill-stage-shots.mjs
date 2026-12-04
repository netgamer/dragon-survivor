import { chromium } from 'playwright';
import { startServer } from './server.mjs';

/**
 * Skill-effect stage ladder: Lv.1 (plain seal) → Lv.2 (rune band) → Lv.3
 * (star wheel) → Lv.5 (dense seal) → awakened (golden). One browser per
 * element, each capture paused on the same frame of the cast so the rungs can
 * be compared side by side.
 *
 *   node tools/skill-stage-shots.mjs [fire ice thunder]
 *
 * Writes shots/skill-stage/<element>-<label>.png (full) and -crop.png.
 * The sandbox's software WebGL occasionally loses its context on a cold
 * launch, so each element is retried once when that happens.
 */
const DEFAULT = ['fire', 'ice', 'thunder'];
const EGG_FOR = { gold: 'golden' };
const LADDER = [
  { label: 'lv1', name: 'Lv.1', level: 1, evolved: false },
  { label: 'lv2', name: 'Lv.2', level: 2, evolved: false },
  { label: 'lv3', name: 'Lv.3', level: 3, evolved: false },
  { label: 'lv5', name: 'Lv.5', level: 5, evolved: false },
  { label: 'awaken', name: 'Lv.5 · 각성', level: 5, evolved: true },
];

const elements = process.argv.slice(2).length ? process.argv.slice(2) : DEFAULT;
const { server, url } = await startServer('dist', 0);

async function settle(page) {
  await page.evaluate(
    () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => r(true))))
  );
}

const report = [];

async function shootElement(element) {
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
    }, [EGG_FOR[element] || element, element === 'gold' ? 'gold' : element]);

    await page.evaluate(() => window.__dragonSurvivor.startBattle());
    await page.waitForFunction(() => window.__dragonSurvivor.state().battle?.time > 0.25, null, { timeout: 25000 });
    await page.waitForTimeout(500);

    const lost = await page.evaluate(() =>
      !!window.__dragonSurvivor.arena.renderer?.getContext?.()?.isContextLost?.()
    );
    if (lost || equipped.element !== element) {
      return { retry: true, reason: lost ? 'webgl context lost' : `hatched ${equipped.element}` };
    }

    for (const step of LADDER) {
      const fx = await page.evaluate(([lv, ev]) => {
        const A = window.__dragonSurvivor;
        A.dev.setHp(1e9);
        A.dev.setSkillLevel(lv);
        A.dev.setEvolved(ev);
        A.dev.setHp(1e9);
        A.dev.stepSkillFx(4); // retire every earlier cast first
        for (let i = 0; i < 8; i++) {
          const a = (i / 8) * Math.PI * 2;
          A.dev.spawnEnemyAt('slime', Math.cos(a) * 2.8, Math.sin(a) * 2.8);
        }
        A.dev.castSkillNow();
        return A.dev.skillInfo();
      }, [step.level, step.evolved]);

      const layers = await page.evaluate(() => {
        const A = window.__dragonSurvivor;
        // the shot is about the spell, not the mobs standing in it
        A.arena.enemies.forEach((e) => {
          e.active = false;
          e.dead = true;
        });
        A.dev.stepSkillFx(0.16);
        return A.dev.skillFx();
      });

      await page.waitForTimeout(240);
      await settle(page);
      const base = `shots/skill-stage/${equipped.element}-${step.label}`;
      await page.screenshot({ path: `${base}.png` });
      await page.screenshot({
        path: `${base}-crop.png`,
        clip: { x: 20, y: 250, width: 350, height: 380 },
      });
      const a = layers.active[0] || {};
      report.push({
        element: equipped.element,
        stage: step.label,
        skillLv: fx.level,
        evolved: step.evolved,
        tier: a.stage,
        art: a.tier,
        lux: a.lux,
        radius: a.radius,
        rings: a.rings,
        pillars: a.pillars,
        shards: a.shards,
        awaken: a.awaken,
        decals: layers.decals,
      });
      console.log(
        `${equipped.element} ${step.label}: tier=${a.stage} art=${a.tier} lux=${a.lux} r=${a.radius} ` +
          `rings=${a.rings} pillars=${a.pillars} shards=${a.shards} awaken=${a.awaken} ` +
          `decals=${layers.decals}${errors.length ? ` ERR ${errors[0]}` : ''}`
      );
    }
    return { done: true };
  } finally {
    await browser.close().catch(() => {});
    await new Promise((r) => setTimeout(r, 300));
  }
}

for (const element of elements) {
  let out = null;
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      out = await shootElement(element);
    } catch (e) {
      out = { retry: true, reason: e.message.split('\n')[0] };
    }
    if (out.done) break;
    console.log(`${element}: 재시도 (${out.reason})`);
  }
  if (!out?.done) console.log(element, 'FAILED', out?.reason || 'unknown');
}
server.close();
console.log('\n' + JSON.stringify(report));
