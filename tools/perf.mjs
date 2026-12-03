import { chromium } from 'playwright';
import { startServer } from './server.mjs';

/**
 * Mobile WebView frame-cost probe.
 *
 * Scenario: a real late-run load — 72 monsters of eight kinds around the hero,
 * skill Lv.5 awakened, a fresh cast on screen — frozen so every run measures
 * exactly the same work.
 *
 * On a 390×844 portrait phone viewport (deviceScaleFactor 3) it reports:
 *   - drawing buffer size and renderer pixelRatio (the resolution cap)
 *   - renderer.info.render: draw calls, triangles, points
 *   - cpu  : JS time for update(1/60) + render(1/60) (scene graph, draw submission)
 *   - fill : the same frame with gl.finish() forced — rasterisation included,
 *            the part that a phone's GPU (and the overhead-heavy layers) costs
 *
 *   node tools/perf.mjs [element] [--json]
 *
 * The sandbox rasterises with software WebGL, so absolute ms are far above a
 * phone's GPU; draw calls, triangles, resolution, the fill/cpu split and the
 * before/after ratio of the same scenario are what transfer.
 */
const element = process.argv[2] && !process.argv[2].startsWith('--') ? process.argv[2] : 'fire';
const asJson = process.argv.includes('--json');
// --wave=N: large late-run horde (the 200~320 mob wave a deep run actually
// reaches) spread evenly over every family; each family's own instance cap
// silently trims its share. Without it the fixed 72-monster scenario runs, so
// old and new numbers stay comparable.
const _waveArg = process.argv.find((a) => a.startsWith('--wave='));
const WAVE = _waveArg ? Math.max(0, Math.min(340, +_waveArg.split('=')[1] || 0)) : 0;
const FRAMES = 12;

const { server, url } = await startServer('dist', 0);

async function measure(page, waveTotal) {
  return page.evaluate(async ([frames, waveTotal]) => {
    const A = window.__dragonSurvivor;
    const a = A.arena;
    const r = a.renderer;
    const gl = r.getContext();

    A.dev.setHp(1e9);
    A.dev.setSkillLevel(5);
    A.dev.setEvolved(true);
    a.paused = true;

    const ring = (type, n, radMin, radMax) => {
      for (let i = 0; i < n; i++) {
        const ang = (i / n) * Math.PI * 2 + (i % 5) * 0.11;
        const rad = radMin + (((i * 7) % 10) / 10) * (radMax - radMin);
        A.dev.spawnEnemyAt(type, Math.cos(ang) * rad, Math.sin(ang) * rad);
      }
    };
    const types = ['slime', 'goblin', 'bat', 'skeleton', 'imp', 'orc', 'wisp', 'gargoyle'];
    if (waveTotal > 0) {
      // benchmark-only: stage 1 stops the horde at 117 bodies, a deep run does not
      if (a.stage) a.stage.maxEnemies = 400;
      // a deep-run wave: every family at once, filling the visible field
      const all = [...types, 'knight', 'golem'];
      const per = Math.floor(waveTotal / all.length);
      const extra = waveTotal - per * all.length;
      all.forEach((t, i) => ring(t, per + (i < extra ? 1 : 0), 2.2, 14));
    } else {
      types.forEach((t, i) => ring(t, 9, 2.0 + i * 0.35, 5.5 + i * 0.5));
    }
    a.enemies.forEach((e) => {
      e.active = true;
      e.spawnT = -99;
      e.hp = 1e9;
    });

    A.dev.castSkillNow();
    A.dev.stepSkillFx(0.14);

    const cpu = [];
    const fill = [];
    let inf = null;
    for (let i = 0; i < frames; i++) {
      const t0 = performance.now();
      a.update(1 / 60);
      a.render(1 / 60);
      const t1 = performance.now();
      gl.finish();
      cpu.push(t1 - t0);
      fill.push(performance.now() - t1);
      if (i === 2) inf = { ...r.info.render };
    }
    r.info.autoReset = true;
    const mem = r.info.memory;

    const stats = (arr) => {
      if (!arr.length) return { mean: null, p50: null, worst: null, n: 0 };
      const s = [...arr].sort((x, y) => x - y);
      return {
        mean: +(arr.reduce((x, y) => x + y, 0) / arr.length).toFixed(2),
        p50: +s[Math.floor(s.length / 2)].toFixed(2),
        worst: +s[s.length - 1].toFixed(2),
        n: arr.length,
      };
    };

    const db = { w: gl.drawingBufferWidth, h: gl.drawingBufferHeight };
    return {
      element: a.stats.element,
      wave: waveTotal || 'default',
      skillLevel: a.stats.skillLevel,
      enemies: a.enemies.filter((e) => e.active).length,
      dpr: window.devicePixelRatio,
      pixelRatio: r.getPixelRatio(),
      dprCeiling: a.dprMax != null ? +a.dprMax.toFixed(2) : null,
      refresh: a.refresh || null,
      buffer: db,
      pixels: db.w * db.h,
      calls: inf.calls,
      triangles: inf.triangles,
      points: inf.points,
      geometries: mem.geometries,
      textures: mem.textures,
      programs: r.info.programs?.length ?? null,
      cpu: stats(cpu),
      fill: stats(fill),
      total: stats(cpu.map((c, i) => c + fill[i])),
      skillFx: a.skillfx.info(),
      diag: { running: a.running, ended: a.ended, time: a.time },
    };
  }, [FRAMES, waveTotal]);
}

const browser = await chromium.launch();
try {
  const ctx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 3,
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
  await page.evaluate(([eggId, want]) => {
    const A = window.__dragonSurvivor;
    for (let i = 0; i < 60; i++) {
      const id = A.dev.hatch(eggId);
      if (A.dev.dragonElement(id) === want) {
        A.equipDragon(id);
        return;
      }
    }
  }, [{ gold: 'golden' }[element] || element, element]);
  await page.evaluate(() => window.__dragonSurvivor.startBattle());
  await page.waitForFunction(() => window.__dragonSurvivor.state().battle?.time > 0.2, null, { timeout: 25000 });
  await page.waitForTimeout(300);
  const res = await measure(page, WAVE);
  res.errors = errors.slice(0, 3);
  if (asJson) console.log(JSON.stringify(res, null, 2));
  else {
    console.log(`\n[${res.element}]${res.wave !== 'default' ? ` wave=${res.wave}` : ''} enemies=${res.enemies} skillLv=${res.skillLevel}`);
    console.log(`buffer=${res.buffer.w}x${res.buffer.h} dpr=${res.dpr} pixelRatio=${res.pixelRatio} ceiling=${res.dprCeiling} panel=${res.refresh || '?'}Hz`);
    console.log(
      `calls=${res.calls} triangles=${res.triangles} points=${res.points} geoms=${res.geometries} tex=${res.textures} programs=${res.programs}`
    );
    console.log(`cpu  ms ${JSON.stringify(res.cpu)}`);
    console.log(`fill ms ${JSON.stringify(res.fill)}`);
    console.log(`total ms ${JSON.stringify(res.total)}`);
    console.log(`skillFx: rigs=${res.skillFx.rigs} shards=${res.skillFx.shards} strikes=${res.skillFx.strikes} decals=${res.skillFx.decals}`);
    if (res.errors.length) console.log('errors:', res.errors);
  }
} finally {
  await browser.close().catch(() => {});
  server.close();
}
