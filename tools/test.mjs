import { chromium } from 'playwright';
import fs from 'node:fs';
import { startServer } from './server.mjs';

/**
 * Ad group ID the current dist/ was built with: an explicit env var wins, then
 * `.env.production` (which `vite build` loads on its own), else the test ID.
 */
function expectedRewardedAdId() {
  const fromEnv = String(process.env.VITE_AIT_REWARDED_AD_ID || '').trim();
  if (fromEnv) return fromEnv;
  for (const file of ['.env.production', '.env.local', '.env']) {
    try {
      const text = fs.readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');
      const hit = text.match(/^\s*VITE_AIT_REWARDED_AD_ID\s*=\s*(.+?)\s*$/m);
      if (hit) return hit[1].replace(/^['"]|['"]$/g, '');
    } catch (_) {
      /* file may not exist */
    }
  }
  return 'ait-ad-test-rewarded-id';
}
const EXPECTED_AD_ID = expectedRewardedAdId();

/**
 * End-to-end suite for the built game (dist/).
 *
 * Each phase gets a fresh browser: this sandbox's software WebGL renderer is
 * memory-fragile, and a fresh process keeps a failure about the app instead of
 * about the previous phase. A crashed renderer is retried once.
 */

const failures = [];
const notes = [];
const ok = (cond, msg) => {
  if (!cond) failures.push(msg);
  console.log(`${cond ? 'PASS' : 'FAIL'}  ${msg}`);
};

const { server, url } = await startServer('dist', 0);
console.log(`serving dist at ${url}`);

const MOBILE = { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, locale: 'ko-KR' };
const DESKTOP = { viewport: { width: 1280, height: 900 }, locale: 'ko-KR' };

async function attempt(fn, ctxOpts, seed) {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ deviceScaleFactor: 1, ...ctxOpts });
  if (seed) await ctx.addInitScript(seed);
  const page = await ctx.newPage();
  const errors = [];
  const env = [];
  const isEnv = (t) => /ERR_INSUFFICIENT_RESOURCES|SharedImage|GPU process|context lost/i.test(t);
  page.on('console', (m) => {
    if (m.type() !== 'error') return;
    (isEnv(m.text()) ? env : errors).push(`console.error: ${m.text()}`);
  });
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
  page.on('requestfailed', (r) => {
    const t = `requestfailed: ${r.url()}`;
    (isEnv(t) ? env : errors).push(t);
  });
  page.on('response', (r) => {
    if (r.status() >= 400) errors.push(`http ${r.status()}: ${r.url()}`);
  });
  let crashed = false;
  page.on('crash', () => (crashed = true));
  const goto = async () => {
    await page.goto(url, { waitUntil: 'networkidle' });
    await page.waitForFunction(() => window.__dragonSurvivor?.ready === true, null, { timeout: 30000 });
  };
  let error = null;
  try {
    await fn({ page, errors, env, goto });
  } catch (e) {
    error = e;
  }
  await ctx.close().catch(() => {});
  await browser.close().catch(() => {});
  await new Promise((r) => setTimeout(r, 350));
  return { crashed, error, errors, env };
}

// Optional chunking for CI: TEST_PHASE_START/END (1-based) run a subset of the
// phases in separate invocations without changing what each one asserts.
const PHASE_START = Number(process.env.TEST_PHASE_START || 1);
const PHASE_END = Number(process.env.TEST_PHASE_END || 99);
let phaseIndex = 0;

async function phase(name, ctxOpts, fn, seed) {
  phaseIndex++;
  if (phaseIndex < PHASE_START || phaseIndex > PHASE_END) {
    console.log(`\n--- ${name} (skipped: outside phase chunk) ---`);
    return;
  }
  console.log(`\n=== ${name} ===`);
  for (let i = 1; i <= 2; i++) {
    const before = failures.length;
    const res = await attempt(fn, ctxOpts, seed);
    if (res.env.length) notes.push(`${name}: 환경 경고 ${res.env.length}건 (무시)`);
    if (res.crashed) {
      if (i === 1) {
        notes.push(`${name}: 렌더러 크래시로 1회 재시도`);
        failures.length = before;
        console.log('  (renderer crashed — retry once)');
        continue;
      }
      failures.push(`${name}: 렌더러가 두 번 크래시 (앱 오류 아님)`);
      console.log('FAIL  renderer crashed twice');
      return;
    }
    if (res.error && /Target crashed|Target page, context or browser has been closed/.test(res.error.message)) {
      if (i === 1) {
        failures.length = before;
        console.log('  (target closed — retry once)');
        continue;
      }
    }
    if (res.error) {
      failures.length = before;
      failures.push(`${name}: ${res.error.message.split('\n')[0]}`);
      console.log(`FAIL  ${name} threw: ${res.error.message.split('\n')[0]}`);
    }
    if (res.errors.length) {
      failures.push(`${name}: ${res.errors.slice(0, 3).join(' | ')}`);
      console.log(`FAIL  ${name} console: ${res.errors.slice(0, 3).join(' | ')}`);
    }
    return;
  }
}

const startBattle = async (page) => {
  await page.evaluate(() => window.__dragonSurvivor.startBattle());
  await page.waitForFunction(
    () => {
      const b = window.__dragonSurvivor.state().battle;
      return b && b.ok && b.time > 0.4;
    },
    null,
    { timeout: 25000 }
  );
};

/* --------------------------------------------------------- 1. first load -- */
await phase('모바일 390×844 — 첫 로드 · 스타터 드래곤 · 4탭', MOBILE, async ({ page, errors, goto }) => {
  await goto();
  await page.waitForTimeout(1200);
  const st = await page.evaluate(() => window.__dragonSurvivor.state());
  ok(st.dragons === 1, `스타터 드래곤 1마리 (${st.dragons})`);
  ok(!!st.activeId, '출격 드래곤이 지정됨');
  ok(st.gems >= 200 && st.gold >= 300, `시작 재화 (💰${st.gold} / 💎${st.gems})`);

  const tabs = await page.$$eval('.tab', (els) => els.map((e) => e.dataset.tab));
  ok(
    JSON.stringify(tabs) === JSON.stringify(['home', 'upgrade', 'gacha', 'dex']),
    `탭 4개: ${tabs.join(', ')}`
  );
  const name = await page.textContent('#heroName');
  ok(!!name && name.includes('드래곤'), `홈에 드래곤 이름 (${name})`);

  // the 2D portrait card actually painted
  await page.waitForFunction(
    () => {
      const img = document.querySelector('#heroCard img.dc-canvas');
      return img && img.classList.contains('ready') && img.naturalWidth > 0;
    },
    null,
    { timeout: 20000 }
  );
  const art = await page.$eval('#heroCard img.dc-canvas', (i) => ({ w: i.naturalWidth, h: i.naturalHeight }));
  ok(art.w >= 300 && art.h >= 300, `드래곤 초상화 렌더 ${art.w}×${art.h}`);
  const aura = await page.$eval('#heroCard canvas.dc-aura', (c) => [c.width, c.height]);
  ok(aura[0] > 20 && aura[1] > 20, `라이브 오라 캔버스 ${aura[0]}×${aura[1]}`);
  const rarity = await page.$eval('#heroCard .dc', (e) => e.dataset.rarity);
  ok(['common', 'rare', 'epic', 'legendary'].includes(rarity), `4단계 등급 프레임 (${rarity})`);

  const layout = await page.evaluate(() => ({
    scrollW: document.documentElement.scrollWidth,
    vw: innerWidth,
    cta: document.querySelector('#battleBtn').getBoundingClientRect(),
    nav: document.querySelector('.tabbar').getBoundingClientRect(),
  }));
  ok(layout.scrollW <= layout.vw + 1, `가로 스크롤 없음 (${layout.scrollW}/${layout.vw})`);
  ok(layout.cta.bottom <= layout.nav.top + 1, `출격 버튼이 탭바 위 (${Math.round(layout.cta.bottom)} ≤ ${Math.round(layout.nav.top)})`);
  ok(errors.length === 0, `오류 0 (${errors.slice(0, 2).join(' | ') || 'none'})`);
});

/* ------------------------------------------------------------ 2. desktop -- */
await phase('데스크톱 1280×900 — 레이아웃 · WASD 이동', DESKTOP, async ({ page, errors, goto }) => {
  await goto();
  await page.waitForTimeout(1200);
  const box = await page.evaluate(() => {
    const card = document.querySelector('#heroCard').getBoundingClientRect();
    const side = document.querySelector('.hero-side').getBoundingClientRect();
    return { cardR: card.right, sideL: side.left, cardW: card.width, vw: innerWidth, scrollW: document.documentElement.scrollWidth };
  });
  ok(box.cardW > 150, `데스크톱 카드 폭 ${Math.round(box.cardW)}px`);
  ok(box.cardR <= box.sideL + 2, '카드와 스탯 2단 배치');
  ok(box.scrollW <= box.vw + 1, '가로 스크롤 없음');

  await startBattle(page);
  const before = await page.evaluate(() => window.__dragonSurvivor.arena.hero.z);
  await page.keyboard.down('w');
  await page.waitForTimeout(900);
  await page.keyboard.up('w');
  const after = await page.evaluate(() => window.__dragonSurvivor.arena.hero.z);
  ok(after < before - 0.4, `W키로 위로 이동 (${before.toFixed(2)} → ${after.toFixed(2)})`);
  const st = await page.evaluate(() => window.__dragonSurvivor.state().battle);
  ok(st.enemies > 0, `적 스폰 (${st.enemies})`);
  ok(errors.length === 0, `오류 0 (${errors.slice(0, 2).join(' | ') || 'none'})`);
});

/* ------------------------------------------------------ 3. battle systems -- */
await phase('모바일 — 자동 공격 · 처치 · 젬 · 레벨업 3택', MOBILE, async ({ page, errors, goto }) => {
  await goto();
  await startBattle(page);
  await page.evaluate(() => window.__dragonSurvivor.dev.setTimeScale(2.5));
  await page.evaluate(() => window.__dragonSurvivor.dev.setHp(99999));

  await page.waitForFunction(
    () => {
      const b = window.__dragonSurvivor.state().battle;
      return b.projectileCount > 0 || b.kills > 0;
    },
    null,
    { timeout: 25000 }
  );
  ok(true, '기본 공격이 자동으로 발사됨');

  await page.waitForFunction(() => window.__dragonSurvivor.state().battle.kills > 0, null, { timeout: 40000 });
  const killed = await page.evaluate(() => window.__dragonSurvivor.state().battle);
  ok(killed.kills > 0, `적 처치 (${killed.kills})`);

  await page.waitForFunction(() => window.__dragonSurvivor.state().battle.gemCount > 0, null, { timeout: 30000 });
  const gems = await page.evaluate(() => window.__dragonSurvivor.state().battle);
  ok(gems.gemCount > 0, `XP 젬 드롭 (${gems.gemCount})`);

  await page.waitForFunction(
    () => {
      const b = window.__dragonSurvivor.state().battle;
      return b.xp > 0 || b.level > 1;
    },
    null,
    { timeout: 30000 }
  );
  ok(true, 'XP 젬 획득 (자석)');

  // force a level-up and check the 3-card modal
  await page.evaluate(() => window.__dragonSurvivor.dev.grantXp(500));
  await page.waitForFunction(() => document.querySelectorAll('#luCards .lucard').length === 3, null, { timeout: 12000 });
  const lu = await page.evaluate(() => {
    const b = window.__dragonSurvivor.state().battle;
    return { cards: document.querySelectorAll('#luCards .lucard').length, open: b.levelupOpen, paused: b.paused };
  });
  ok(lu.cards === 3, `레벨업 카드 3장 (${lu.cards})`);
  ok(lu.open && lu.paused, '레벨업 중 전장 일시정지');

  const firstId = await page.getAttribute('#luCards .lucard', 'data-id');
  await page.click('#luCards .lucard');
  await page.waitForFunction(() => window.__dragonSurvivor.state().battle.levelupOpen === false, null, { timeout: 8000 });
  // a big XP grant can queue several levels: drain them one card at a time
  for (let i = 0; i < 12; i++) {
    const st = await page.evaluate(() => window.__dragonSurvivor.state().battle);
    if (!st.levelupOpen && st.pendingLevels === 0) break;
    await page
      .waitForFunction(
        () => document.querySelector('#levelup').classList.contains('open') && document.querySelectorAll('#luCards .lucard').length === 3,
        null,
        { timeout: 6000 }
      )
      .catch(() => {});
    await page.click('#luCards .lucard').catch(() => {});
    await page.waitForTimeout(180);
  }
  const after = await page.evaluate(() => window.__dragonSurvivor.state().battle);
  ok((after.levels[firstId] || 0) >= 1, `업그레이드 적용 (${firstId} Lv${after.levels[firstId]})`);
  notes.push(`레벨업 드레인 후: level=${after.level} pending=${after.level} paused=${after.paused} ended=${after.ended} open=${after.levelupOpen}`);
  ok(after.ended || (after.paused === false && after.levelupOpen === false), `선택 후 전장 재개 (paused=${after.paused}, ended=${after.ended})`);
  await page.waitForTimeout(700);
  ok(
    after.ended || (await page.evaluate(() => window.__dragonSurvivor.state().battle.time)) > after.time,
    '재개 후 시간이 다시 흐름'
  );
  ok(errors.length === 0, `오류 0 (${errors.slice(0, 2).join(' | ') || 'none'})`);
});

/* --------------------------------------------------------- 4. run rewards -- */
await phase('모바일 — 패배/승리 보상이 메타로 지급', MOBILE, async ({ page, errors, goto }) => {
  await goto();
  const startGold = await page.evaluate(() => window.__dragonSurvivor.state().gold);
  const startGems = await page.evaluate(() => window.__dragonSurvivor.state().gems);
  await startBattle(page);
  await page.evaluate(() => window.__dragonSurvivor.dev.setTimeScale(3));
  await page.waitForTimeout(2200);
  await page.evaluate(() => window.__dragonSurvivor.dev.finish(false));
  await page.waitForFunction(() => document.querySelector('#result').classList.contains('open'), null, { timeout: 12000 });
  const res = await page.evaluate(() => ({
    gold: document.querySelector('#resGold').textContent,
    gem: document.querySelector('#resGem').textContent,
    title: document.querySelector('#resTitle').textContent,
    state: window.__dragonSurvivor.state(),
  }));
  ok(/^\+\d+/.test(res.gold) && /^\+\d+/.test(res.gem), `결과 보상 표시 (${res.gold} / ${res.gem})`);
  ok(res.state.gold > startGold, `골드가 메타로 지급 (${startGold} → ${res.state.gold})`);
  ok(res.state.gems > startGems, `젬이 메타로 지급 (${startGems} → ${res.state.gems})`);
  ok(res.state.best && res.state.best.time >= 0, '최고 기록 저장');

  // victory path
  await page.click('#againBtn');
  await page.waitForFunction(() => window.__dragonSurvivor.state().battle.time > 0.3, null, { timeout: 20000 });
  await page.evaluate(() => window.__dragonSurvivor.dev.finish(true));
  await page.waitForFunction(() => document.querySelector('#result').classList.contains('open'), null, { timeout: 12000 });
  const win = await page.evaluate(() => ({
    eyebrow: document.querySelector('#resEyebrow').textContent,
    title: document.querySelector('#resTitle').textContent,
  }));
  ok(win.eyebrow === 'VICTORY', `승리 결과 화면 (${win.eyebrow})`);
  ok(errors.length === 0, `오류 0 (${errors.slice(0, 2).join(' | ') || 'none'})`);
});

/* ------------------------------------------------------ 5. permanent upgrades -- */
await phase('모바일 — 영구 강화 구매', MOBILE, async ({ page, errors, goto }) => {
  await goto();
  await page.evaluate(() => window.__dragonSurvivor.dev.addGold(6000));
  await page.evaluate(() => window.__dragonSurvivor.setTab('upgrade'));
  await page.waitForTimeout(400);
  const rows = await page.$$eval('#upList .up', (els) => els.length);
  ok(rows === 6, `영구 강화 6종 (${rows})`);
  const goldBefore = await page.evaluate(() => window.__dragonSurvivor.state().gold);
  const atkBefore = await page.$eval('#upList .up[data-id="atk"] .up-lv', (e) => e.textContent);
  await page.click('#upList .up[data-id="atk"] .up-buy');
  await page.waitForTimeout(400);
  const st = await page.evaluate(() => window.__dragonSurvivor.state());
  const atkAfter = await page.$eval('#upList .up[data-id="atk"] .up-lv', (e) => e.textContent);
  ok(st.perms.atk === 1, `공격력 강화 Lv1 (${atkBefore} → ${atkAfter})`);
  ok(st.gold < goldBefore, `골드 차감 (${goldBefore} → ${st.gold})`);

  // the upgrade must reach the fighter's stats
  const stats = await page.evaluate(() => {
    const { computeStats } = window.__dragonSurvivor.dev.statsApi;
    return computeStats(window.__dragonSurvivor.meta.activeDragon(), { perms: window.__dragonSurvivor.meta.perms }).atk;
  });
  const base = await page.evaluate(() => {
    const { computeStats } = window.__dragonSurvivor.dev.statsApi;
    return computeStats(window.__dragonSurvivor.meta.activeDragon(), { perms: {} }).atk;
  });
  ok(stats > base, `강화가 전투 스탯에 반영 (${base.toFixed(2)} → ${stats.toFixed(2)})`);
  ok(errors.length === 0, `오류 0 (${errors.slice(0, 2).join(' | ') || 'none'})`);
});

/* --------------------------------------------------------------- 6. gacha -- */
await phase('모바일 — 알 뽑기 · 부화 · 출격 교체 · 도감', MOBILE, async ({ page, errors, goto }) => {
  await goto();
  await page.evaluate(() => window.__dragonSurvivor.dev.addGems(1000));
  const before = await page.evaluate(() => window.__dragonSurvivor.state());
  await page.evaluate(() => window.__dragonSurvivor.setTab('gacha'));
  await page.waitForTimeout(300);
  await page.evaluate(async () => {
    const A = window.__dragonSurvivor;
    A.queue(['thunder']);
    await A.pull(1);
  });
  await page.waitForFunction(() => window.__dragonSurvivor.state().hatchOpen === true, null, { timeout: 40000 });
  const afterPull = await page.evaluate(() => window.__dragonSurvivor.state());
  ok(afterPull.gems === before.gems - 100, `뽑기 비용 차감 (💎${before.gems} → ${afterPull.gems})`);
  ok(afterPull.pending === 1, `부화 대기 알 1개 (${afterPull.pending})`);

  await page.waitForTimeout(300);
  await page.click('#hatchBtn');
  await page.waitForFunction(() => document.querySelector('#revealCard .dc') !== null, null, { timeout: 25000 });
  await page.waitForFunction(
    () => {
      const img = document.querySelector('#revealCard img.dc-canvas');
      return img && img.classList.contains('ready');
    },
    null,
    { timeout: 25000 }
  );
  const reveal = await page.evaluate(() => ({
    state: window.__dragonSurvivor.state(),
    rarity: document.querySelector('#revealCard .dc').dataset.rarity,
    traits: document.querySelectorAll('#revealCard .dc-trait').length,
    name: document.querySelector('#revealCard .dc-name').textContent,
  }));
  ok(reveal.state.dragons === before.dragons + 1, `새 드래곤 부화 (${before.dragons} → ${reveal.state.dragons})`);
  ok(reveal.traits === 6, `6파츠 표시 (${reveal.traits})`);
  ok(!!reveal.name, `드래곤 이름 (${reveal.name})`);

  const prevActive = reveal.state.activeId;
  await page.click('#equipNew');
  await page.waitForTimeout(300);
  const equipped = await page.evaluate(() => window.__dragonSurvivor.state());
  ok(equipped.activeId !== prevActive, '새 드래곤을 출격 드래곤으로 교체');
  await page.click('#revealClose');
  await page.waitForTimeout(300);

  await page.evaluate(() => window.__dragonSurvivor.setTab('dex'));
  await page.waitForTimeout(600);
  const dex = await page.$$eval('#dragonGrid .dg', (els) => els.length);
  ok(dex === before.dragons + 1, `도감에 ${dex}마리 표시`);
  const active = await page.$$eval('#dragonGrid .dg.is-active', (els) => els.length);
  ok(active === 1, '출격 중 표시 1개');
  ok(errors.length === 0, `오류 0 (${errors.slice(0, 2).join(' | ') || 'none'})`);
});

/* ------------------------------------------- 7. overhead view & spawn ring -- */
await phase('모바일 — 탑다운 시점 · 소형 유닛 · 화면 밖 적 스폰', MOBILE, async ({ page, errors, goto }) => {
  await goto();
  await startBattle(page);

  const cam = await page.evaluate(() => {
    const a = window.__dragonSurvivor.arena;
    const dir = a.camLook.clone().sub(a.camera.position).normalize();
    const pitch = (Math.atan2(-dir.y, Math.hypot(dir.x, dir.z)) * 180) / Math.PI;
    const b = a.viewBounds();
    return {
      pitch,
      b: { w: b.w, h: b.h, minX: b.minX, maxX: b.maxX, minZ: b.minZ, maxZ: b.maxZ },
      heroScale: a.hero3d.group.scale.x,
      aspect: a.camera.aspect,
      heroX: a.hero.x,
      heroZ: a.hero.z,
    };
  });
  ok(cam.pitch >= 70 && cam.pitch <= 88, `탑다운 시점 (지면 기준 ${cam.pitch.toFixed(1)}° / 수직에서 ${(90 - cam.pitch).toFixed(1)}°)`);
  ok(cam.heroScale >= 0.45 && cam.heroScale <= 0.8, `드래곤 메시 축소 (${cam.heroScale.toFixed(2)}×)`);
  ok(cam.b.w >= 8 && cam.b.h >= 16 && cam.b.w < cam.b.h, `세로 화면 시야 ${cam.b.w.toFixed(1)}×${cam.b.h.toFixed(1)} 단위`);

  const dirTest = await page.evaluate(() => {
    const a = window.__dragonSurvivor.arena;
    const c = a.ndcOf(a.hero.x, 0.3, a.hero.z);
    const up = a.ndcOf(a.hero.x, 0.3, a.hero.z - 2);
    const right = a.ndcOf(a.hero.x + 2, 0.3, a.hero.z);
    return { c: [c.x, c.y], up: [up.x, up.y], right: [right.x, right.y] };
  });
  ok(dirTest.up[1] > dirTest.c[1] + 0.1, '위로 미는 조이스틱 = 화면 위(-z)');
  ok(dirTest.right[0] > dirTest.c[0] + 0.1, '오른쪽 조이스틱 = 화면 오른쪽(+x)');

  const spawn = await page.evaluate(() => {
    const a = window.__dragonSurvivor.arena;
    a.timeScale = 0;
    a.enemies.forEach((e) => (e.active = false));
    const res = { total: 0, outside: 0, onScreen: 0, maxRadius: 0, samples: [] };
    const spots = [
      [0, 0],
      [40, 20],
      [-50, -45],
      [0, -55],
      [55, 55],
    ];
    for (const [hx, hz] of spots) {
      a.hero.x = hx;
      a.hero.z = hz;
      a.placeCamera();
      const b = a.viewBounds();
      for (let i = 0; i < 14; i++) {
        const e = a.spawnEnemy(i % 3 === 0 ? 'goblin' : i % 5 === 0 ? 'bat' : 'slime');
        if (!e) continue;
        const inRect = e.x > b.minX && e.x < b.maxX && e.z > b.minZ && e.z < b.maxZ;
        const p = a.ndcOf(e.x, 0.3, e.z);
        const onScreen = Math.abs(p.x) <= 1 && Math.abs(p.y) <= 1;
        res.total++;
        if (!inRect && !onScreen) res.outside++;
        if (onScreen) res.onScreen++;
        res.maxRadius = Math.max(res.maxRadius, e.radius);
        if (res.samples.length < 3) {
          res.samples.push({ x: +e.x.toFixed(1), z: +e.z.toFixed(1), ndc: [+p.x.toFixed(2), +p.y.toFixed(2)] });
        }
      }
    }
    a.hero.x = 0;
    a.hero.z = 0;
    a.enemies.forEach((e) => (e.active = false));
    return res;
  });
  ok(
    spawn.total >= 60 && spawn.outside === spawn.total && spawn.onScreen === 0,
    `새 적 ${spawn.total}마리 전부 화면 밖에서 등장 (화면 안 ${spawn.onScreen})`
  );
  ok(spawn.maxRadius <= 0.3, `몹 히트박스 축소 (최대 반지름 ${spawn.maxRadius.toFixed(2)})`);

  const boss = await page.evaluate(() => {
    const a = window.__dragonSurvivor.arena;
    a.spawnBoss('goblin-king');
    const b = a.boss;
    const p = a.ndcOf(b.x, 1, b.z);
    const onScreen = Math.abs(p.x) <= 1 && Math.abs(p.y) <= 1;
    const out = { onScreen, radius: b.radius, scale: b.group.scale.x, ndc: [+p.x.toFixed(2), +p.y.toFixed(2)] };
    b.alive = false;
    a.scene.remove(b.group);
    a.boss = null;
    return out;
  });
  ok(!boss.onScreen, `보스도 화면 밖에서 등장 (ndc ${boss.ndc.join(', ')})`);
  ok(boss.radius <= 0.95 && boss.scale <= 0.7, `보스 축소 (반지름 ${boss.radius.toFixed(2)} / ${boss.scale}×)`);
  ok(errors.length === 0, `오류 0 (${errors.slice(0, 2).join(' | ') || 'none'})`);
});

/* ------------------------------------ 8. landscape keeps the overhead ring -- */
await phase('데스크톱 1280×900 — 가로 화면 시야 · 화면 밖 스폰', DESKTOP, async ({ page, errors, goto }) => {
  await goto();
  await startBattle(page);
  const r = await page.evaluate(() => {
    const a = window.__dragonSurvivor.arena;
    a.timeScale = 0;
    a.enemies.forEach((e) => (e.active = false));
    const b = a.viewBounds();
    let total = 0;
    let outside = 0;
    for (let i = 0; i < 30; i++) {
      const e = a.spawnEnemy('slime');
      if (!e) continue;
      total++;
      const p = a.ndcOf(e.x, 0.3, e.z);
      const inRect = e.x > b.minX && e.x < b.maxX && e.z > b.minZ && e.z < b.maxZ;
      if (!inRect && !(Math.abs(p.x) <= 1 && Math.abs(p.y) <= 1)) outside++;
    }
    a.enemies.forEach((e) => (e.active = false));
    return { w: b.w, h: b.h, total, outside, aspect: a.camera.aspect };
  });
  ok(r.w > 18 && r.h >= 13, `가로 화면 시야 ${r.w.toFixed(1)}×${r.h.toFixed(1)} 단위 (aspect ${r.aspect.toFixed(2)})`);
  ok(r.total === 30 && r.outside === 30, `가로 화면에서도 적 ${r.total ?? 0}마리 모두 화면 밖`);
  ok(errors.length === 0, `오류 0 (${errors.slice(0, 2).join(' | ') || 'none'})`);
});

/* --------------------------------------------------------- 9. persistence -- */
await phase(
  '모바일 — 새로고침 후 저장 복원',
  MOBILE,
  async ({ page, errors, goto }) => {
    await goto();
    const st = await page.evaluate(() => window.__dragonSurvivor.state());
    ok(st.gold === 1520, `저장된 골드 복원 (${st.gold})`);
    ok(st.gems === 1160, `저장된 젬 복원 (${st.gems})`);
    ok(st.dragons === 2, `저장된 드래곤 2마리 (${st.dragons})`);
    ok(st.perms.atk === 1, '저장된 영구 강화');
    ok(errors.length === 0, `오류 0 (${errors.slice(0, 2).join(' | ') || 'none'})`);
  },
  () => {
    // seed the save the previous phase produced, so this phase runs alone too
    const save = {
      v: 1,
      gold: 1520,
      gems: 1160,
      perms: { atk: 1 },
      dragons: [
        { id: 'd2x', serial: 2, egg: 'thunder', parts: { bg: 'storm', wings: 'storm', body: 'storm', eyes: 'storm', horns: 'storm', acc: 'storm' }, rarity: 'epic', affinity: 1, ts: 1 },
        { id: 'd1x', serial: 1, egg: 'spotted', parts: { bg: 'ivory', wings: 'storm', body: 'spotted', eyes: 'sandstone', horns: 'moss', acc: 'ivory' }, rarity: 'common', affinity: 0.83, ts: 0 },
      ],
      nextSerial: 3,
      activeId: 'd2x',
      best: { time: 12, wave: 2, kills: 9, level: 3 },
      runs: 2,
      wins: 1,
      pulls: 1,
      pending: [],
    };
    localStorage.setItem('dragon-survivor.save.v1', JSON.stringify(save));
  }
);

/* ------------------------------------------------- 10. toss rewarded ads -- */
await phase('모바일 — 앱인토스 리워드 광고 연동 (웹 폴백 · 부활 · 무료 뽑기)', MOBILE, async ({ page, errors, goto }) => {
  await goto();

  // 1. plain web: no Toss bridge -> ads unavailable, buttons hidden, no errors
  const boot = await page.evaluate(() => window.__dragonSurvivor.state().ads);
  ok(boot.supported === false, `웹 빌드에서 광고 미지원 판정 (supported=${boot.supported})`);
  ok(boot.freePullVisible === false, '웹 빌드에서 무료 뽑기 광고 버튼 숨김');
  ok(boot.reviveVisible === false, '웹 빌드에서 부활 광고 버튼 숨김');
  ok(boot.groupId === EXPECTED_AD_ID, `빌드에 실린 광고 그룹 ID (${boot.groupId} == ${EXPECTED_AD_ID})`);

  await page.evaluate(() => window.__dragonSurvivor.setTab('gacha'));
  await page.waitForTimeout(400);
  const gachaHidden = await page.$eval('#adPull1', (b) => b.hidden);
  ok(gachaHidden === true, '알 뽑기 탭에서도 광고 버튼은 숨겨진 채 유지');

  // 2. stubbed Toss bridge: rewarded draw is free, a dismissed ad gives nothing
  const freebie = await page.evaluate(async () => {
    const app = window.__dragonSurvivor;
    app.ads.supported = true;
    app.ads.showRewarded = async () => ({ status: 'dismissed' });
    document.querySelector('#adPull1').hidden = false;
    const before = app.state();
    await app.dev.adPull();
    const afterDismissed = app.state();
    app.ads.showRewarded = async () => ({ status: 'rewarded' });
    await app.dev.adPull();
    const afterReward = app.state();
    return {
      gemsBefore: before.gems,
      pendingAfterDismissed: afterDismissed.pending,
      gemsAfterDismissed: afterDismissed.gems,
      pendingAfterReward: afterReward.pending,
      gemsAfterReward: afterReward.gems,
    };
  });
  ok(
    freebie.pendingAfterDismissed === 0 && freebie.gemsAfterDismissed === freebie.gemsBefore,
    `광고를 닫기만 하면 무료 뽑기 없음 (대기 ${freebie.pendingAfterDismissed}, 💎${freebie.gemsAfterDismissed})`
  );
  ok(
    freebie.pendingAfterReward === 1 && freebie.gemsAfterReward === freebie.gemsBefore,
    `리워드 획득 시 무료 알 1개 · 젬 차감 없음 (대기 ${freebie.pendingAfterReward}, 💎${freebie.gemsBefore}→${freebie.gemsAfterReward})`
  );
  await page.evaluate(() => window.__dragonSurvivor.closeHatch());
  await page.waitForTimeout(200);

  // 3. defeat screen offers one revive per run and resumes the battle
  await page.evaluate(() => {
    const app = window.__dragonSurvivor;
    app.ads.supported = true;
    app.ads.showRewarded = async () => ({ status: 'rewarded' });
  });
  await startBattle(page);
  await page.evaluate(() => window.__dragonSurvivor.dev.damageHero(1e9));
  await page.waitForFunction(() => document.querySelector('#result').classList.contains('open'), null, {
    timeout: 15000,
  });
  const offer = await page.evaluate(() => ({
    ads: window.__dragonSurvivor.state().ads,
    gold: document.querySelector('#resGold').textContent,
    gem: document.querySelector('#resGem').textContent,
    note: document.querySelector('#resNote').textContent,
    goldMeta: window.__dragonSurvivor.state().gold,
  }));
  ok(offer.ads.reviveOffered === true && offer.ads.reviveVisible === true, '패배 화면에 부활 광고 버튼 노출');
  ok(offer.gold === '—' && offer.gem === '—', `부활 대기 중에는 보상이 아직 지급되지 않은 표시 (${offer.gold}/${offer.gem})`);

  await page.click('#reviveAdBtn');
  await page.waitForFunction(() => !document.querySelector('#result').classList.contains('open'), null, {
    timeout: 15000,
  });
  const revived = await page.evaluate(() => {
    const a = window.__dragonSurvivor.arena;
    return {
      hp: a.hp,
      maxHp: a.maxHp,
      ended: a.ended,
      paused: a.paused,
      invuln: a.hero.invuln,
      state: window.__dragonSurvivor.state().ads,
    };
  });
  ok(revived.hp === revived.maxHp, `부활 시 HP 가득 (${revived.hp}/${revived.maxHp})`);
  ok(revived.ended === false && revived.paused === false, '부활 후 전장 재개');
  ok(revived.invuln > 0, `부활 무적 시간 부여 (${revived.invuln.toFixed(1)}s)`);

  // second death in the same run: no second revive, rewards are paid out now
  const goldBeforeSecond = await page.evaluate(() => window.__dragonSurvivor.state().gold);
  await page.evaluate(() => {
    window.__dragonSurvivor.arena.hero.invuln = 0;
    window.__dragonSurvivor.dev.damageHero(1e9);
  });
  await page.waitForFunction(() => document.querySelector('#result').classList.contains('open'), null, {
    timeout: 15000,
  });
  const second = await page.evaluate(() => ({
    ads: window.__dragonSurvivor.state().ads,
    gold: document.querySelector('#resGold').textContent,
    goldMeta: window.__dragonSurvivor.state().gold,
    reviveUsed: window.__dragonSurvivor.state().ads.reviveUsed,
  }));
  ok(second.ads.reviveOffered === false && second.ads.reviveVisible === false, '한 판에 부활은 1회뿐');
  ok(/^\+\d+/.test(second.gold), `두 번째 패배에서는 보상 지급 (${second.gold})`);
  ok(second.goldMeta > goldBeforeSecond, `보상이 메타로 반영 (${goldBeforeSecond} → ${second.goldMeta})`);

  // 4. walking away from the revive offer settles the run's rewards
  await startBattle(page);
  await page.evaluate(() => window.__dragonSurvivor.dev.damageHero(1e9));
  await page.waitForFunction(() => document.querySelector('#result').classList.contains('open'), null, {
    timeout: 15000,
  });
  const pendingGold = await page.evaluate(() => window.__dragonSurvivor.state().gold);
  await page.click('#homeBtn');
  await page.waitForTimeout(500);
  const settled = await page.evaluate(() => ({
    gold: window.__dragonSurvivor.state().gold,
    battleOpen: window.__dragonSurvivor.state().battleOpen,
    tab: window.__dragonSurvivor.state().tab,
  }));
  ok(settled.gold > pendingGold, `부활을 건사뛰고 홈으로 가도 보상은 지급 (${pendingGold} → ${settled.gold})`);
  ok(settled.battleOpen === false && settled.tab === 'home', '홈 복귀');

  ok(errors.length === 0, `오류 0 (${errors.slice(0, 2).join(' | ') || 'none'})`);
});

/* ---------------------------------------------------------------- verdict -- */
console.log('\n============================');
if (notes.length) console.log('notes:\n - ' + notes.join('\n - '));
if (failures.length) {
  console.log(`FAILED (${failures.length}):`);
  for (const f of failures) console.log(' - ' + f);
} else {
  console.log('ALL CHECKS PASSED');
}
server.close();
process.exit(failures.length ? 1 : 0);
