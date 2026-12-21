import { chromium } from 'playwright';
import fs from 'node:fs';
import { startServer } from './server.mjs';

/**
 * Ad group ID the current dist/ was built with: an explicit env var wins, then
 * `.env.production` (which `vite build` loads on its own), else the test ID.
 */
function expectedAdId(key, fallback = 'ait-ad-test-rewarded-id') {
  const fromEnv = String(process.env[key] || '').trim();
  if (fromEnv) return fromEnv;
  for (const file of ['.env.production', '.env.local', '.env']) {
    try {
      const text = fs.readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');
      const hit = text.match(new RegExp(`^\\s*${key}\\s*=\\s*(.+?)\\s*$`, 'm'));
      if (hit) return hit[1].replace(/^['"]|['"]$/g, '');
    } catch (_) {
      /* file may not exist */
    }
  }
  return fallback;
}
const EXPECTED_AD_ID = expectedAdId('VITE_AIT_GACHA_AD_ID', expectedAdId('VITE_AIT_REWARDED_AD_ID'));
const EXPECTED_REVIVE_AD_ID = expectedAdId('VITE_AIT_REVIVE_AD_ID');
const EXPECTED_GOLD_AD_ID = expectedAdId('VITE_AIT_GOLD2X_AD_ID');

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
  // a queued level can reopen the modal before a poll sees it closed, so give
  // the pick a beat instead of requiring a closed window
  await page.waitForTimeout(600);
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
  ok(/^STAGE \d+ CLEAR$/.test(win.eyebrow), `승리 결과 화면 (${win.eyebrow})`);
  ok(errors.length === 0, `오류 0 (${errors.slice(0, 2).join(' | ') || 'none'})`);
});

/* ------------------------------------------------------ 5. permanent upgrades -- */
await phase('모바일 — 영구 강화 구매', MOBILE, async ({ page, errors, goto }) => {
  await goto();
  await page.evaluate(() => window.__dragonSurvivor.dev.addGold(6000));
  await page.evaluate(() => window.__dragonSurvivor.setTab('upgrade'));
  await page.waitForTimeout(400);
  const rows = await page.$$eval('#upList .up', (els) => els.length);
  ok(rows === 9, `영구 강화 9종 (${rows})`);
  const ids = await page.$$eval('#upList .up', (els) => els.map((e) => e.dataset.id));
  ok(
    ['skillPower', 'skillSize', 'skillCd'].every((id) => ids.includes(id)),
    `속성 스킬 전용 강화 3종 (${ids.slice(6).join(', ')})`
  );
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
  ok(spawn.maxRadius <= 0.56, `몹 히트박스 유지 (최대 반지름 ${spawn.maxRadius.toFixed(2)})`);

  const boss = await page.evaluate(() => {
    const a = window.__dragonSurvivor.arena;
    a.spawnBoss('goblin-king');
    const b = a.boss;
    const p = a.ndcOf(b.x, 1, b.z);
    const onScreen = Math.abs(p.x) <= 1 && Math.abs(p.y) <= 1;
    const out = { onScreen, radius: b.radius, scale: b.group.scale.x, ndc: [+p.x.toFixed(2), +p.y.toFixed(2)] };
    b.alive = false;
    a.removeBossBody(b);
    a.bosses = [];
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
await phase('모바일 — 앱인토스 리워드 광고 연동 (웹 폴백 · 부활 · 무료 뽑기 · 골드 2배)', MOBILE, async ({ page, errors, goto }) => {
  await goto();

  // 1. plain web: no Toss bridge -> ads unavailable, buttons hidden, no errors
  const boot = await page.evaluate(() => window.__dragonSurvivor.state().ads);
  ok(boot.supported === false, `웹 빌드에서 광고 미지원 판정 (supported=${boot.supported})`);
  ok(boot.freePullVisible === false, '웹 빌드에서 무료 뽑기 광고 버튼 숨김');
  ok(boot.reviveVisible === false, '웹 빌드에서 부활 광고 버튼 숨김');
  ok(boot.groupId === EXPECTED_AD_ID, `빌드에 실린 알 뽑기 광고 그룹 ID (${boot.groupId} == ${EXPECTED_AD_ID})`);
  ok(boot.groups.revive === EXPECTED_REVIVE_AD_ID, `부활 지면 광고 그룹 ID (${boot.groups.revive} == ${EXPECTED_REVIVE_AD_ID})`);
  ok(boot.groups.gold2x === EXPECTED_GOLD_AD_ID, `골드 2배 지면 광고 그룹 ID (${boot.groups.gold2x} == ${EXPECTED_GOLD_AD_ID})`);
  ok(boot.goldVisible === false, '웹 빌드에서 골드 2배 광고 버튼 숨김');

  await page.evaluate(() => window.__dragonSurvivor.setTab('gacha'));
  await page.waitForTimeout(400);
  const webAdUi = await page.evaluate(() => ({
    buttons: ['adPull1', 'goldAdBtn', 'reviveAdBtn'].filter((id) => document.getElementById(id)),
    copy: /광고 보고/.test(document.documentElement.innerHTML),
  }));
  ok(webAdUi.buttons.length === 0, `웹 빌드 페이지에는 광고 버튼이 없다 (${webAdUi.buttons.join(', ') || 'none'})`);
  ok(webAdUi.copy === false, '웹 빌드 HTML·DOM에 "광고 보고" 문구 없음');

  // 2. stubbed Toss bridge: rewarded draw is free, a dismissed ad gives nothing
  const freebie = await page.evaluate(async () => {
    const app = window.__dragonSurvivor;
    app.ads.supported = true;
    app.ads.showRewarded = async () => ({ status: 'dismissed' });
    await app.dev.mountAdUi(); // Toss WebView only — lazy ad-ui chunk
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

  // 2b. while the ad loads the button says so, ignores a second tap, then restores
  const loading = await page.evaluate(async () => {
    const app = window.__dragonSurvivor;
    app.ads.supported = true;
    const btn = document.querySelector('#adPull1');
    btn.hidden = false;
    const original = { label: btn.querySelector('.btn-label').textContent, sub: btn.querySelector('.btn-sub').textContent };
    let calls = 0;
    let release;
    app.ads.showRewarded = () => {
      calls++;
      return new Promise((resolve) => {
        release = resolve;
      });
    };
    const pending = app.dev.adPull();
    await app.dev.adPull(); // second tap while loading must be ignored
    await new Promise((r) => setTimeout(r, 80));
    const during = {
      label: btn.querySelector('.btn-label').textContent,
      sub: btn.querySelector('.btn-sub').textContent,
      disabled: btn.disabled,
      busy: btn.getAttribute('aria-busy'),
      calls,
    };
    release({ status: 'dismissed' });
    await pending;
    await new Promise((r) => setTimeout(r, 80));
    const after = {
      label: btn.querySelector('.btn-label').textContent,
      sub: btn.querySelector('.btn-sub').textContent,
      disabled: btn.disabled,
      busy: btn.getAttribute('aria-busy'),
    };
    return { original, during, after };
  });
  ok(/광고 불러오는 중/.test(loading.during.label), `로딩 중 버튼 문구 ("${loading.during.label}")`);
  ok(loading.during.disabled === true && loading.during.busy === 'true', '로딩 중에는 버튼이 눌리지 않는다');
  ok(loading.during.calls === 1, `로딩 중 두 번째 탭은 새 요청을 만들지 않는다 (${loading.during.calls}회)`);
  ok(
    loading.after.label === loading.original.label && loading.after.sub === loading.original.sub,
    `끝나면 원래 문구로 돌아온다 ("${loading.after.label}")`
  );
  ok(loading.after.disabled === false && loading.after.busy === null, '끝나면 다시 누를 수 있다');
  await page.evaluate(() => {
    window.__dragonSurvivor.ads.showRewarded = async () => ({ status: 'dismissed' });
  });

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

  // 5. victory screen: watch an ad to take this run's gold a second time (once)
  await page.evaluate(() => {
    const app = window.__dragonSurvivor;
    app.ads.supported = true;
    app.ads.showRewarded = async () => ({ status: 'dismissed' });
  });
  await startBattle(page);
  await page.evaluate(() => window.__dragonSurvivor.dev.finish(true));
  await page.waitForFunction(() => document.querySelector('#result').classList.contains('open'), null, {
    timeout: 15000,
  });
  const winOffer = await page.evaluate(() => ({
    ads: window.__dragonSurvivor.state().ads,
    goldText: document.querySelector('#resGold').textContent,
    goldLabel: document.querySelector('#goldAdBtn .btn-label').textContent,
    gold: window.__dragonSurvivor.state().gold,
  }));
  const rewardGold = Number(String(winOffer.goldText).replace(/[^\d]/g, ''));
  ok(winOffer.ads.goldVisible === true, '승리 결과 화면에 골드 2배 광고 버튼 노출');
  ok(
    winOffer.goldLabel.includes(`${rewardGold}`),
    `버튼이 두 배 받을 골드양을 알려 줌 ("${winOffer.goldLabel}" vs +${rewardGold})`
  );

  // loading state on the result screen: same label restore, with the gold amount kept
  const goldLoading = await page.evaluate(async () => {
    const app = window.__dragonSurvivor;
    app.ads.supported = true;
    const btn = document.querySelector('#goldAdBtn');
    const originalLabel = btn.querySelector('.btn-label').textContent;
    let release;
    app.ads.showRewarded = () =>
      new Promise((resolve) => {
        release = resolve;
      });
    btn.click();
    await new Promise((r) => setTimeout(r, 80));
    const during = { label: btn.querySelector('.btn-label').textContent, disabled: btn.disabled };
    release({ status: 'dismissed' });
    await new Promise((r) => setTimeout(r, 80));
    const after = { label: btn.querySelector('.btn-label').textContent, disabled: btn.disabled };
    return { originalLabel, during, after };
  });
  ok(/광고 불러오는 중/.test(goldLoading.during.label) && goldLoading.during.disabled === true,
    `골드 2배 버튼도 로딩 중 표시 ("${goldLoading.during.label}")`);
  ok(goldLoading.after.label === goldLoading.originalLabel && goldLoading.after.disabled === false,
    `골드 금액이 담긴 원래 문구로 복귀 ("${goldLoading.after.label}")`);
  await page.evaluate(() => {
    window.__dragonSurvivor.ads.showRewarded = async () => ({ status: 'dismissed' });
  });

  await page.click('#goldAdBtn');
  await page.waitForTimeout(500);
  const dismissed = await page.evaluate(() => ({
    ads: window.__dragonSurvivor.state().ads,
    gold: window.__dragonSurvivor.state().gold,
    goldText: document.querySelector('#resGold').textContent,
  }));
  ok(dismissed.gold === winOffer.gold, `광고를 닫기만 하면 골드 그대로 (${winOffer.gold} → ${dismissed.gold})`);
  ok(dismissed.goldText === winOffer.goldText, `표시도 그대로 (${dismissed.goldText})`);
  ok(dismissed.ads.goldVisible === true, '닫았으면 다시 시도할 수 있다');

  await page.evaluate(() => {
    window.__dragonSurvivor.ads.showRewarded = async () => ({ status: 'rewarded' });
  });
  await page.click('#goldAdBtn');
  await page.waitForFunction(
    (prev) => document.querySelector('#resGold').textContent !== prev,
    winOffer.goldText,
    { timeout: 15000 }
  );
  const doubled = await page.evaluate(() => ({
    ads: window.__dragonSurvivor.state().ads,
    gold: window.__dragonSurvivor.state().gold,
    goldText: document.querySelector('#resGold').textContent,
    note: document.querySelector('#resNote').textContent,
  }));
  ok(
    doubled.gold === winOffer.gold + rewardGold,
    `리워드 획득 시 골드를 한 번 더 지급 (${winOffer.gold} + ${rewardGold} = ${doubled.gold})`
  );
  ok(
    doubled.goldText === `+${rewardGold * 2}`,
    `결과 화면 표시가 2배 (${doubled.goldText})`
  );
  ok(doubled.ads.goldVisible === false, '골드 2배 버튼은 받은 뒤 사라진다');
  const twice = await page.evaluate(() => window.__dragonSurvivor.dev.goldNow());
  ok(twice === false, '한 판에 골드 2배는 1회');

  ok(errors.length === 0, `오류 0 (${errors.slice(0, 2).join(' | ') || 'none'})`);
});

/* ------------------------------ 11. endless ladder · boss wheel · scaling -- */
await phase('모바일 — 무제한 스테이지 사다리 · 10종 보스 휠 · 1.5배 스케일', MOBILE, async ({ page, errors, goto }) => {
  await goto();
  await page.waitForTimeout(600);
  const cards = await page.$$eval('#stageStrip .stage', (els) => els.length);
  const locked = await page.$$eval('#stageStrip .stage.is-locked', (els) => els.length);
  ok(cards >= 12, `미리보기 포함 스테이지 카드 ${cards}개 (무제한)`);
  ok(locked === cards - 1, `처음에는 1레벨만 열림 (${locked}/${cards} 잠김)`);
  const first = await page.evaluate(() => ({
    stage: window.__dragonSurvivor.state().stage,
    text: document.querySelector('#stageStrip .stage.is-on .stage-no')?.textContent,
    cta: document.querySelector('#battleBtn .cta-main')?.textContent,
    tag: document.querySelector('#stageTag')?.textContent,
  }));
  ok(first.stage === 1 && first.text === '1', `스테이지 1 기본 선택 (${first.text})`);
  ok(/스테이지 1 출격/.test(first.cta), `출격 버튼이 선택 스테이지를 표시 (${first.cta})`);
  ok(/\/ 9,999$/.test(first.tag), `스테이지 상한 9,999 표기 (${first.tag})`);
  const lockedTry = await page.evaluate(() => window.__dragonSurvivor.dev.selectStage(5));
  ok(lockedTry === false, '잠긴 스테이지는 선택되지 않음');

  // the dungeon boss rotation: inside one dungeon the roster turns every ten
  // levels (S1 고블린 대왕 → S11 숲 거미 여왕 → S21 고블린 대왕) and the size
  // multiplier climbs ×1 → ×1.5 → ×2.25; S31 opens the stone dungeon
  const wheel = await page.evaluate(() => [1, 11, 21, 31, 41, 10, 20].map((n) => window.__dragonSurvivor.dev.stageInfo(n)));
  const s1 = wheel[0];
  const s11 = wheel[1];
  const s21 = wheel[2];
  const s31 = wheel[3];
  ok(
    s1.bossKind === 'goblin-king' && s11.bossKind === 'forest-spider' && s21.bossKind === 'goblin-king',
    `숲속 던전 보스 순환 (${[s1, s11, s21].map((s) => s.bossKind).join(' / ')})`
  );
  ok(s31.bossKind === 'rock-titan' && s31.dungeon.id === 'stone',
    `31레벨부터 돌산의 던전 · 바위 거신 (${s31.dungeon.id}/${s31.bossKind})`);
  const near = (a, b) => Math.abs(a - b) < 1e-6;
  ok(near(s11.bossScale, 1.5) && near(s21.bossScale, 2.25) && near(s31.bossScale, 3.375),
    `10레벨마다 1.5배 크기 (${s1.bossScale} / ${s11.bossScale} / ${s21.bossScale} / ${s31.bossScale})`);
  ok(s11.bossHpMul > s1.bossHpMul * 2 && s21.bossHpMul > s11.bossHpMul && s31.bossHpMul > s21.bossHpMul,
    `보스 체력도 함께 상승 (×${s1.bossHpMul.toFixed(2)} / ×${s11.bossHpMul.toFixed(2)} / ×${s21.bossHpMul.toFixed(2)} / ×${s31.bossHpMul.toFixed(2)})`);
  ok(wheel[4].bossScale <= 4, `고레벨 보스 크기 캡 (Lv.41 ×${wheel[4].bossScale})`);
  ok(wheel[5].bossKind === 'goblin-king' && wheel[6].bossKind === 'forest-spider',
    `10·20레벨은 던전 보스 순환 (${wheel[5].bossKind} / ${wheel[6].bossKind})`);
  ok(s1.duration < s21.duration, `후반 레벨이 더 길다 (${s1.duration}s → ${s21.duration}s)`);
  ok(s1.bossKinds.length === 1 && s21.bossKinds.length >= 3, `보스 편성 확장 (${s1.bossKinds.length} → ${s21.bossKinds.length})`);
  ok(s1.bossKinds[0] === 'goblin-king' && s21.bossKinds[s21.bossKinds.length - 1] === 'goblin-king',
    '각 레벨의 주인공 보스가 마지막에 등장');

  // normal monsters: a constant HP step and a meaningful attack step every level
  const curve = await page.evaluate(() => [1, 2, 3, 4, 5, 10, 11, 21, 31].map((n) => window.__dragonSurvivor.dev.stageInfo(n)));
  const hpSteps = curve.slice(0, 5).map((s, i) => (i ? s.hpMul - curve[i - 1].hpMul : 0)).slice(1);
  ok(hpSteps.every((d) => Math.abs(d - hpSteps[0]) < 1e-6), `챕터 내 체력 상승 폭 일정 (${hpSteps.map((d) => d.toFixed(2)).join(', ')})`);
  const dmgSeq = curve.map((s) => s.dmgMul);
  const dmgMono = dmgSeq.every((d, i) => i === 0 || d > dmgSeq[i - 1]);
  ok(dmgMono, `레벨마다 적 공격력 상승 (${dmgSeq.map((d) => d.toFixed(2)).join(' → ')})`);
  ok(dmgSeq[4] > dmgSeq[0] * 1.4, `스테이지 5 공격력이 유의미하게 상승 (×${dmgSeq[4].toFixed(2)})`);
  ok(curve[6].bossDmgMul > curve[0].bossDmgMul * 1.8, `보스 공격력도 함께 상승 (×${curve[0].bossDmgMul.toFixed(2)} → ×${curve[6].bossDmgMul.toFixed(2)})`);

  const unlocked = await page.evaluate(() => window.__dragonSurvivor.dev.clearStage(1));
  ok(unlocked === 2, `S1 클리어 → S2 해금 (${unlocked})`);
  const after = await page.evaluate(() => window.__dragonSurvivor.state());
  ok(after.progress.cleared === 1 && after.stage === 2, `진행 저장 (cleared=${after.progress.cleared}, selected=${after.stage})`);
  const openNow = await page.$$eval('#stageStrip .stage.is-locked', (els) => els.length);
  ok(openNow === cards - 2, `해금 후 잠김 하나 감소 (${openNow})`);

  // a repeated boss carries its name and its 거대화 badge on the level card
  await page.evaluate(() => window.__dragonSurvivor.dev.clearStage(10));
  const card11 = await page.evaluate(() => {
    const el = document.querySelector('#stageStrip .stage[data-stage="11"]');
    return el ? { text: el.textContent.replace(/\s+/g, ' ').trim(), title: el.title, disabled: el.disabled } : null;
  });
  ok(!!card11 && card11.disabled === false, '11레벨 카드가 열림');
  ok(/숲 거미 여왕/.test(card11.text) && /×1\.5/.test(card11.text), `11레벨 카드에 보스 이름·거대화 표기 (${card11.text})`);
  ok(/거대화 ×1\.5/.test(card11.title), `카드 툴팁에 거대화 정보 (${card11.title})`);

  // the selected stage reaches the arena, theme included
  await page.evaluate(() => window.__dragonSurvivor.startBattle());
  await page.waitForFunction(() => window.__dragonSurvivor.state().battle?.time > 0.4, null, { timeout: 25000 });
  const run11 = await page.evaluate(() => {
    const a = window.__dragonSurvivor.arena;
    const b = a.spawnBoss('goblin-king', { x: a.hero.x + 3.2, z: a.hero.z });
    return {
      stage: a.stage.n,
      scale: a.stage.bossScale,
      camZoom: a.camZoom,
      bossScaleMul: b.scaleMul,
      groupScale: b.group.scale.x,
      radius: b.radius,
    };
  });
  ok(run11.stage === 11 && near(run11.scale, 1.5), `선택한 S11 출격 (배율 ×${run11.scale})`);
  ok(near(run11.bossScaleMul, 1.5) && run11.groupScale > 0.62 * 1.4, `S11 보스가 실제로 1.5배 크게 소환 (${run11.groupScale.toFixed(2)})`);
  ok(run11.radius > 1.15 * 0.62 * 1.3, `보스 충돌 반지름도 확대 (${run11.radius.toFixed(2)})`);
  ok(run11.camZoom > 1.02, `거대 보스에 맞춰 카메라가 살짝 물러남 (×${run11.camZoom.toFixed(2)})`);

  const theme = await page.evaluate(() => {
    const A = window.__dragonSurvivor;
    A.dev.clearStage(15);
    const okSelect = A.dev.selectStage(16);
    A.startBattle();
    return { okSelect };
  });
  await page.waitForFunction(() => window.__dragonSurvivor.state().battle?.stage === 16, null, { timeout: 25000 });
  await page.waitForFunction(() => window.__dragonSurvivor.state().battle?.time > 0.3, null, { timeout: 25000 });
  const themed = await page.evaluate(() => {
    const a = window.__dragonSurvivor.arena;
    return { stage: a.stage.n, theme: a.theme.id, bg: a.scene.background.getHex(), sky: a.theme.sky, dungeon: a.stage.dungeon };
  });
  ok(theme.okSelect && themed.stage === 16 && themed.theme === 'forest', `S16 테마 적용 (${themed.theme})`);
  ok(themed.dungeon && themed.dungeon.id === 'forest' && themed.dungeon.badge === '🌲',
    `S16 던전 배지 (${themed.dungeon && themed.dungeon.badge})`);
  ok(themed.bg === themed.sky, '스테이지 테마가 배경색에 반영');
  ok(errors.length === 0, `오류 0 (${errors.slice(0, 2).join(' | ') || 'none'})`);
});

/* ------------------------------------------- 11b. ten bosses, ten patterns -- */
await phase('모바일 — 14종 보스 · 각 3개 고유 공격 패턴', MOBILE, async ({ page, errors, goto }) => {
  await goto();
  const catalog = await page.evaluate(() => window.__dragonSurvivor.dev.bossCatalog());
  ok(catalog.length === 14, `보스 14종 (${catalog.map((c) => c.name).join(', ')})`);
  ok(catalog.every((c) => c.moves.length === 3), '모든 보스가 공격 패턴 3개 보유');
  const signatures = catalog.map((c) => c.moves.map((m) => `${m.effect}:${m.shape}`).sort().join('|'));
  ok(new Set(signatures).size === 14, `보스마다 서로 다른 패턴 조합 (${new Set(signatures).size}/14)`);
  ok(
    ['abyss-hydra', 'dune-scorpion', 'thunder-griffin', 'iron-titan', 'void-dragon', 'forest-spider', 'rock-titan', 'glacier-dragon', 'gold-golem'].every((k) =>
      catalog.some((c) => c.kind === k)
    ),
    '신규 5종 보스가 카탈로그에 포함'
  );
  const effects = new Set(catalog.flatMap((c) => c.moves.map((m) => m.effect)));
  ok(
    ['breath3', 'zone', 'chain', 'ringstrikes', 'shockwave', 'laser', 'pull', 'rift'].every((e) => effects.has(e)),
    `신규 공격 메커니즘 8종 구현 (${[...effects].length}종)`
  );
  ok(errors.length === 0, `오류 0 (${errors.slice(0, 2).join(' | ') || 'none'})`);
});

/* ---------------------------- 11c. every boss actually performs its moves -- */
await phase('모바일 — 보스 14종 실전: 모델·예고·공격 실행', MOBILE, async ({ page, errors, goto }) => {
  await goto();
  await page.evaluate(() => {
    const A = window.__dragonSurvivor;
    A.dev.clearStage(3);
    A.dev.selectStage(4);
    A.startBattle();
  });
  await page.waitForFunction(() => window.__dragonSurvivor.state().battle?.time > 0.3, null, { timeout: 30000 });
  const report = await page.evaluate(() => {
    const a = window.__dragonSurvivor.arena;
    const catalog = window.__dragonSurvivor.dev.bossCatalog();
    a.timeScale = 0;
    a.spawnCd = 1e9;
    a.hp = a.maxHp = 1e9;
    // keep the clock from scheduling the stage's own bosses mid-measurement
    a.stage.bossTimes = [];
    a.stage.duration = 99999;
    const out = [];
    for (const kind of catalog.map((c) => c.kind)) {
      for (const b of [...a.bosses]) {
        a.removeBossBody(b);
        a.bosses.splice(a.bosses.indexOf(b), 1);
      }
      a.enemies.forEach((e) => (e.active = false));
      a.strikes = [];
      a.chains = [];
      a.shockwaves = [];
      a.lasers = [];
      a.pulls = [];
      a.clearZones();
      a.telegraph.clear();
      const b = a.spawnBoss(kind, { x: a.hero.x + 2.6, z: a.hero.z - 2.6, scaleMul: 1 });
      const moves = catalog.find((c) => c.kind === kind).moves;
      const row = { kind, parts: Object.keys(b.parts || {}).length, moves: [] };
      for (const m of moves) {
        a.strikes = [];
        a.chains = [];
        a.shockwaves = [];
        a.lasers = [];
        a.pulls = [];
        a.clearZones();
        a.telegraph.clear();
        a.bullets = [];
        b.cds = {};
        b.state = 'walk';
        b.atkCd = 1e9;
        b.dashing = null;
        b.spiraling = null;
        const tgt = moves.find((x) => x.id === m.id);
        const started = a.startBossMove(b, 1, tgt.id);
        const telegraph = !!(b.telegraph && b.telegraph.root && b.telegraph.root.visible);
        const x0 = b.x;
        const z0 = b.z;
        for (let i = 0; i < 60; i++) a.update(1 / 30);
        const hz = {
          zones: a.zones.length,
          shockwaves: a.shockwaves.length,
          lasers: a.lasers.length,
          pulls: a.pulls.length,
          strikes: a.strikes.length,
          bullets: a.bullets.length,
        };
        const fired = Object.values(hz).some((v) => v > 0) || Math.hypot(b.x - x0, b.z - z0) > 0.15 || b.state !== 'windup';
        row.moves.push({ id: m.id, effect: m.effect, telegraph, fired, hz });
      }
      out.push(row);
    }
    return out;
  });
  ok(report.length === 14, `14종 보스 전부 소환 (${report.length})`);
  ok(report.every((r) => r.parts >= 4), `모든 보스 3D 파츠 구성 (${report.map((r) => r.parts).join(',')})`);
  const allMoves = report.flatMap((r) => r.moves);
  ok(allMoves.length === 42, `42개 공격 패턴 실행 (${allMoves.length})`);
  ok(allMoves.every((m) => m.fired), `모든 패턴이 실제 공격으로 이어짐 (${allMoves.filter((m) => !m.fired).map((m) => m.id).join(', ') || '전부 성공'})`);
  ok(allMoves.filter((m) => m.telegraph).length >= 12, `바닥 예고가 있는 패턴 ${allMoves.filter((m) => m.telegraph).length}개`);
  ok(errors.length === 0, `오류 0 (${errors.slice(0, 2).join(' | ') || 'none'})`);
});

/* ----------------------------------- 11d. stage-5 crowd damage is real -- */
await phase('모바일 — 스테이지 5 군중 피해 밸런스 (체력 업그레이드 없이)', MOBILE, async ({ page, errors, goto }) => {
  await goto();
  await page.evaluate(() => {
    const A = window.__dragonSurvivor;
    A.dev.clearStage(4);
    A.dev.selectStage(5);
    A.startBattle();
  });
  await page.waitForFunction(() => window.__dragonSurvivor.state().battle?.time > 0.3, null, { timeout: 30000 });
  const sim = await page.evaluate(() => {
    const a = window.__dragonSurvivor.arena;
    a.timeScale = 0;
    a.paused = false;
    a.spawnCd = 1e9;
    a.enemies.forEach((e) => (e.active = false));
    for (const b of [...a.bosses]) {
      a.removeBossBody(b);
      a.bosses.splice(a.bosses.indexOf(b), 1);
    }
    a.hp = a.maxHp;
    a.shield = 0;
    a.hero.invuln = 0;
    a.hero.contactCd = 0;
    const start = a.hp;
    const maxHp = a.maxHp;
    let n = 0;
    for (let i = 0; i < 8; i++) {
      const ang = (i / 8) * Math.PI * 2;
      const e = a.spawnEnemy('goblin', { x: a.hero.x + Math.sin(ang) * 0.55, z: a.hero.z + Math.cos(ang) * 0.55 });
      if (e) {
        e.hp = e.maxHp = 1e9;
        e.speed = 0;
        n++;
      }
    }
    for (let i = 0; i < 150; i++) a.update(1 / 30);
    return {
      start,
      maxHp,
      hp: a.hp,
      lost: start - a.hp,
      ended: a.ended,
      dmgMul: a.stage.dmgMul,
      enemyDmg: a.enemies.find((e) => e.active)?.dmg ?? 0,
      spawned: n,
    };
  });
  ok(sim.spawned >= 6, `스테이지 5에 몹 ${sim.spawned}마리 밀집`);
  ok(sim.dmgMul > 1.4, `스테이지 5 적 공격력 배율 ×${sim.dmgMul.toFixed(2)}`);
  ok(sim.ended || sim.lost > sim.maxHp * 0.3, `5초 군중 속에서 체력이 눈에 띄게 감소 (${sim.start} → ${Math.max(0, sim.hp)} / ${Math.round((sim.lost / sim.maxHp) * 100)}%)`);
  ok(errors.length === 0, `오류 0 (${errors.slice(0, 2).join(' | ') || 'none'})`);
});

/* ----------------------- 11e. a 30-stage save continues into the endless ladder -- */
await phase(
  '모바일 — 기존 30스테이지 저장 하위 호환 · 무제한 이어가기',
  MOBILE,
  async ({ page, errors, goto }) => {
    await goto();
    const st = await page.evaluate(() => window.__dragonSurvivor.state());
    ok(st.progress.cleared === 30 && st.stage === 31, `30클리어 저장을 그대로 이어받음 (cleared=${st.progress.cleared}, selected=${st.stage})`);
    const cards = await page.$$eval('#stageStrip .stage', (els) => els.length);
    ok(cards >= 34, `31레벨 이후 카드까지 표시 (${cards}개)`);
    const card31 = await page.evaluate(() => {
      const el = document.querySelector('#stageStrip .stage[data-stage="31"]');
      return el ? { disabled: el.disabled, text: el.textContent.replace(/\s+/g, ' ').trim(), title: el.title } : null;
    });
    ok(!!card31 && card31.disabled === false, '이어서 31레벨 도전 가능');
    ok(/×3\.375/.test(card31.text), `31레벨 카드에 거대화 ×3.375 (${card31.text})`);
    ok(/거대화 ×3\.375/.test(card31.title), `31레벨 툴팁 (${card31.title})`);
    const s31 = await page.evaluate(() => window.__dragonSurvivor.dev.stageInfo(31));
    ok(s31.bossKind === 'rock-titan' && Math.abs(s31.bossScale - 3.375) < 1e-6, `31레벨 = 바위 거신 ×3.375 (${s31.bossKind})`);
    ok(errors.length === 0, `오류 0 (${errors.slice(0, 2).join(' | ') || 'none'})`);
  },
  () => {
    localStorage.setItem(
      'dragon-survivor.save.v1',
      JSON.stringify({ gold: 500, gems: 300, progress: { cleared: 30, selected: 31 }, dragons: [], perms: {} })
    );
  }
);

/* --------------------------------- 12. several bosses alive at the same time -- */
await phase('모바일 — 다중 보스: 이전 보스가 얼어붙지 않는다', MOBILE, async ({ page, errors, goto }) => {
  await goto();
  await startBattle(page);
  await page.evaluate(() => {
    const a = window.__dragonSurvivor.arena;
    a.timeScale = 2;
    a.hp = a.maxHp = 100000;
    a.enemies.forEach((e) => (e.active = false));
  });
  const spawned = await page.evaluate(() => {
    const a = window.__dragonSurvivor.arena;
    a.spawnBoss('bone-knight', { x: a.hero.x + 3.2, z: a.hero.z - 3.2 });
    a.spawnBoss('magma-golem', { x: a.hero.x - 3.2, z: a.hero.z - 3.2 });
    return a.bosses.map((b) => ({ kind: b.kind, x: b.x, z: b.z }));
  });
  ok(spawned.length === 2, `보스 2마리 동시 등장 (${spawned.length})`);

  await page.waitForTimeout(700);
  const moved = await page.evaluate(() =>
    window.__dragonSurvivor.arena.bosses.map((b) => ({ kind: b.kind, x: b.x, z: b.z, state: b.state }))
  );
  const movedCount = moved.filter((m, i) => Math.hypot(m.x - spawned[i].x, m.z - spawned[i].z) > 0.1).length;
  ok(movedCount === 2, `이전·신규 보스 모두 이동 (${movedCount}/2)`);

  const bars = await page.$$eval('#bossGroup .bossbar', (els) => els.map((e) => e.textContent.trim()));
  ok(bars.length === 2, `보스 체력바 2개 (${bars.join(' | ')})`);
  const multi = await page.$eval('#bossGroup', (e) => e.classList.contains('multi'));
  ok(multi, '다중 보스용 컴팩트 체력바 배치');

  const dmg = await page.evaluate(() => {
    const a = window.__dragonSurvivor.arena;
    const before = a.bosses.map((b) => b.hp);
    a.bosses.forEach((b) => a.hitEnemy(b, 200, {}));
    return { before, after: a.bosses.map((b) => b.hp) };
  });
  ok(
    dmg.after.every((h, i) => h < dmg.before[i]),
    `두 보스 모두 피격 (${Math.round(dmg.before[0] - dmg.after[0])}, ${Math.round(dmg.before[1] - dmg.after[1])})`
  );

  const killed = await page.evaluate(() => {
    const a = window.__dragonSurvivor.arena;
    a.hitEnemy(a.bosses[0], 1e12, {});
    return {
      count: a.bosses.length,
      kinds: a.bosses.map((b) => b.kind),
      ended: a.ended,
      pos: [a.bosses[0].x, a.bosses[0].z],
    };
  });
  ok(killed.count === 1 && killed.kinds[0] === 'magma-golem', `한 마리 처치 후 남은 보스 유지 (${killed.kinds.join(',')})`);
  ok(killed.ended === false, '계획된 보스가 남아 있으면 스테이지는 끝나지 않음');

  await page.waitForTimeout(700);
  const still = await page.evaluate(() => {
    const b = window.__dragonSurvivor.arena.bosses[0];
    return { x: b.x, z: b.z, state: b.state, hp: b.hp, pose: b.pose };
  });
  ok(
    Math.hypot(still.x - killed.pos[0], still.z - killed.pos[1]) > 0.08 || still.state !== 'walk',
    `남은 보스도 계속 움직이거나 공격 (${still.state})`
  );
  ok(errors.length === 0, `오류 0 (${errors.slice(0, 2).join(' | ') || 'none'})`);
});

/* ------------------------------- 13. boss attack motion & ground telegraph -- */
await phase('모바일 — 보스 공격 모션 · 바닥 예고 · 피해', MOBILE, async ({ page, errors, goto }) => {
  await goto();
  await startBattle(page);
  await page.evaluate(() => {
    const a = window.__dragonSurvivor.arena;
    a.timeScale = 1.6;
    a.hp = a.maxHp = 99999;
  });
  const kinds = ['goblin-king', 'bone-knight', 'magma-golem', 'storm-wyvern', 'frost-lich'];
  for (const kind of kinds) {
    const res = await page.evaluate(async (k) => {
      const A = window.__dragonSurvivor;
      const a = A.arena;
      for (const b of [...a.bosses]) {
        a.removeBossBody(b);
        a.bosses.splice(a.bosses.indexOf(b), 1);
      }
      a.strikes = [];
      a.telegraph.clear();
      a.enemies.forEach((e) => (e.active = false));
      a.bullets = [];
      const b = a.spawnBoss(k, { x: a.hero.x + 1.6, z: a.hero.z - 1.9 });
      b.speed = 0;
      b.atkCd = 999;
      b.cds = {};
      a.hero.invuln = 0;
      const hp0 = a.hp;
      a.startBossMove(b, 1);
      const move = b.move ? b.move.id : null;
      const tele = !!(b.telegraph && b.telegraph.root.visible);
      const shape = b.telegraph ? b.telegraph.mode : null;
      const telePos = b.telegraph ? [Math.round(b.telegraph.root.position.x * 10) / 10, Math.round(b.telegraph.root.position.z * 10) / 10] : null;
      await new Promise((r) => setTimeout(r, 260));
      const poseWindup = b.pose;
      const lift = b.parts && (b.parts.clubArm || b.parts.swordArm || b.parts.armL || b.parts.wingL || b.parts.staffArm);
      const partRot = lift ? Math.round((lift.rotation ? lift.rotation.x : 0) * 100) / 100 : null;
      b.t = 0.02;
      await new Promise((r) => setTimeout(r, 320));
      return {
        kind: k,
        move,
        tele,
        shape,
        telePos,
        poseWindup,
        partRot,
        state: b.state,
        pose: b.pose,
        hp0,
        hp: a.hp,
      };
    }, kind);
    ok(res.tele && ['circle', 'cone', 'line'].includes(res.shape), `${kind}: 바닥 예고 (${res.shape}, ${res.move})`);
    ok(res.poseWindup < -0.1, `${kind}: 예고 중 무기/몸을 들어올림 (pose ${res.poseWindup.toFixed(2)})`);
    ok(res.state === 'strike' || res.state === 'recover', `${kind}: 예고 뒤 공격 모션 (${res.state})`);
    ok(res.pose > 0.5, `${kind}: 내려치는 자세 (pose ${res.pose.toFixed(2)})`);
    ok(res.hp < res.hp0, `${kind}: 공격이 영웅에게 피해 (${Math.round(res.hp0 - res.hp)})`);
  }

  // pattern primitives: summon adds minions, volley and spiral add bullets
  const patterns = await page.evaluate(async () => {
    const A = window.__dragonSurvivor;
    const a = A.arena;
    for (const b of [...a.bosses]) {
      a.removeBossBody(b);
      a.bosses.splice(a.bosses.indexOf(b), 1);
    }
    a.enemies.forEach((e) => (e.active = false));
    a.bullets = [];
    const king = a.spawnBoss('goblin-king', { x: a.hero.x + 2.4, z: a.hero.z - 2.4 });
    king.speed = 0;
    king.cds = {};
    const minions0 = a.enemies.filter((e) => e.active).length;
    a.startBossMove(king, 1, 'summon');
    king.t = 0.01;
    await new Promise((r) => setTimeout(r, 260));
    const minions1 = a.enemies.filter((e) => e.active).length;

    const knight = a.spawnBoss('bone-knight', { x: a.hero.x - 2.4, z: a.hero.z - 2.4 });
    knight.speed = 0;
    knight.cds = {};
    a.bullets = [];
    a.startBossMove(knight, 1, 'wave');
    knight.t = 0.01;
    await new Promise((r) => setTimeout(r, 120));
    const volley = a.bullets.length;

    const golem = a.spawnBoss('magma-golem', { x: a.hero.x, z: a.hero.z - 3.4 });
    golem.speed = 0;
    golem.cds = {};
    a.bullets = [];
    a.startBossMove(golem, 1, 'spin');
    golem.t = 0.01;
    await new Promise((r) => setTimeout(r, 900));
    const spiral = a.bullets.length;
    return { minions0, minions1, volley, spiral };
  });
  ok(patterns.minions1 > patterns.minions0, `부하 소환 (${patterns.minions0} → ${patterns.minions1})`);

  // a leaping boss lands beside the dragon, never on the same tile
  const leap = await page.evaluate(async () => {
    const A = window.__dragonSurvivor;
    const a = A.arena;
    for (const b of [...a.bosses]) {
      a.removeBossBody(b);
      a.bosses.splice(a.bosses.indexOf(b), 1);
    }
    a.enemies.forEach((e) => (e.active = false));
    const b = a.spawnBoss('goblin-king', { x: a.hero.x + 3, z: a.hero.z - 1 });
    b.cds = {};
    a.startBossMove(b, 1, 'leap');
    b.t = 0.01;
    await new Promise((r) => setTimeout(r, 1100));
    return { dist: Math.hypot(b.x - a.hero.x, b.z - a.hero.z), radius: b.radius, state: b.state };
  });
  ok(leap.dist > leap.radius + 0.3, `도약 착지가 영웅과 겹치지 않음 (${leap.dist.toFixed(2)} > ${leap.radius.toFixed(2)})`);
  ok(patterns.volley >= 4, `검기 탄막 (${patterns.volley}발)`);
  ok(patterns.spiral >= 4, `회전 화염탄 (${patterns.spiral}발)`);
  ok(errors.length === 0, `오류 0 (${errors.slice(0, 2).join(' | ') || 'none'})`);
});

/* ---------------------------------- 14. new monster families & behaviours -- */
await phase('모바일 — 신규 몹 5종 · 원거리 공격 · 방어력', MOBILE, async ({ page, errors, goto }) => {
  await goto();
  await startBattle(page);
  const res = await page.evaluate(async () => {
    const a = window.__dragonSurvivor.arena;
    a.timeScale = 1;
    a.hp = a.maxHp = 5000;
    a.enemies.forEach((e) => (e.active = false));
    a.bullets = [];
    const out = {};
    for (const t of ['imp', 'orc', 'wisp', 'gargoyle', 'knight']) {
      const e = a.spawnEnemy(t, { x: a.hero.x + 3.4, z: a.hero.z - 1.4 });
      if (!e) {
        out[t] = null;
        continue;
      }
      e.fireCd = 0;
      e.speed = 0;
      const mesh = a.enemyMeshes[t];
      out[t] = { hp: Math.round(e.hp), cap: mesh ? mesh.instanceMatrix.count : 0, ranged: !!e.ranged };
    }
    // one frame of horde drawing plus the first ranged volley in flight
    await new Promise((r) => setTimeout(r, 320));
    for (const t of Object.keys(out)) {
      const mesh = a.enemyMeshes[t];
      out[t].drawable = !!(mesh && mesh.count > 0);
      out[t].count = mesh ? mesh.count : 0;
    }
    const bullets = a.bullets.length;
    const colors = [...new Set(a.bullets.map((b) => b.color))];
    const k = a.enemies.find((e) => e.type === 'knight');
    const o = a.enemies.find((e) => e.type === 'orc');
    const kh = k.hp;
    const oh = o.hp;
    a.hitEnemy(k, 100, {});
    a.hitEnemy(o, 100, {});
    return { out, bullets, colors, knightLoss: Math.round(kh - k.hp), orcLoss: Math.round(oh - o.hp) };
  });
  const names = Object.keys(res.out);
  ok(
    names.length === 5 && names.every((n) => res.out[n] && res.out[n].drawable && res.out[n].cap > 0),
    `신규 몹 5종이 인스턴스 메시로 그려짐 (${names.join(', ')})`
  );
  ok(res.out.imp.ranged && res.out.wisp.ranged && !res.out.orc.ranged, '임프·서리 정령은 원거리, 오크는 근접');
  ok(res.bullets > 0, `원거리 몹 탄 발사 (${res.bullets}발, 색 ${res.colors.join('/')})`);
  ok(res.knightLoss < res.orcLoss, `갑옷 기사 피해 감소 (${res.knightLoss} < ${res.orcLoss})`);
  ok(errors.length === 0, `오류 0 (${errors.slice(0, 2).join(' | ') || 'none'})`);
});

/* ------------------------------------------ 15. seamless floor tile edges -- */
await phase('모바일 — 바닥 타일 이음새(seamless) 검사', MOBILE, async ({ page, errors, goto }) => {
  await goto();
  await startBattle(page);
  const seam = await page.evaluate(() => window.__dragonSurvivor.dev.seamStats());
  ok(!!seam && seam.width >= 512, `바닥 텍스처 로드 (${seam && seam.width}px)`);
  ok(seam.edge <= seam.inner * 3 + 6, `좌우 타일 경계 연속 (경계 ${seam.edge.toFixed(1)} / 내부 ${seam.inner.toFixed(1)})`);
  ok(seam.rowEdge <= seam.inner * 3 + 6, `상하 타일 경계 연속 (${seam.rowEdge.toFixed(1)})`);
  ok(
    seam.normal && seam.normal.edge <= seam.normal.inner * 3 + 8,
    `노멀맵 경계 연속 (${seam.normal && seam.normal.edge.toFixed(1)} / ${seam.normal && seam.normal.inner.toFixed(1)})`
  );
  ok(errors.length === 0, `오류 0 (${errors.slice(0, 2).join(' | ') || 'none'})`);
});

/* ------------------------------- 16. scheduled bosses -> real stage clear -- */
await phase('모바일 — 예정된 보스 2마리 → 실제 클리어·해금', MOBILE, async ({ page, errors, goto }) => {
  await goto();
  await page.evaluate(() => {
    const A = window.__dragonSurvivor;
    A.dev.clearStage(3);
    A.dev.selectStage(4);
    A.startBattle();
  });
  await page.waitForFunction(() => window.__dragonSurvivor.state().battle?.time > 0.4, null, { timeout: 25000 });
  const times = await page.evaluate(() => window.__dragonSurvivor.dev.stageInfo(4).bossTimes);
  await page.evaluate(() => {
    const a = window.__dragonSurvivor.arena;
    a.hp = a.maxHp = 100000;
    a.hero.invuln = 99999;
    a.enemies.forEach((e) => (e.active = false));
    a.timeScale = 1;
  });
  // first scheduled boss
  await page.evaluate((t) => {
    window.__dragonSurvivor.arena.time = t + 0.05;
  }, times[0]);
  await page.waitForFunction(() => window.__dragonSurvivor.arena.bosses.length === 1, null, { timeout: 15000 });
  // second boss arrives while the first is still alive — the reported freeze
  await page.evaluate((t) => {
    window.__dragonSurvivor.arena.time = t + 0.05;
  }, times[1]);
  await page.waitForFunction(() => window.__dragonSurvivor.arena.bosses.length === 2, null, { timeout: 15000 });
  const before = await page.evaluate(() =>
    window.__dragonSurvivor.arena.bosses.map((b) => ({ kind: b.kind, x: b.x, z: b.z }))
  );
  ok(before.length === 2, `예정 보스 2마리가 동시에 존재 (${before.map((b) => b.kind).join(', ')})`);
  await page.waitForTimeout(700);
  const moved = await page.evaluate(() =>
    window.__dragonSurvivor.arena.bosses.map((b) => ({ kind: b.kind, x: b.x, z: b.z, state: b.state }))
  );
  const bothMove = moved.every((m, i) => Math.hypot(m.x - before[i].x, m.z - before[i].z) > 0.05 || m.state !== 'walk');
  ok(bothMove, `두 보스 모두 살아 움직임 (${moved.map((m) => m.state).join(', ')})`);

  const firstKill = await page.evaluate(() => {
    const a = window.__dragonSurvivor.arena;
    a.hitEnemy(a.bosses[0], 1e12, {});
    return { left: a.bosses.length, ended: a.ended };
  });
  ok(firstKill.left === 1 && firstKill.ended === false, `첫 보스 처치 후에도 전장 유지 (남은 ${firstKill.left})`);

  await page.evaluate(() => {
    const a = window.__dragonSurvivor.arena;
    a.hitEnemy(a.bosses[0], 1e12, {});
  });
  await page.waitForFunction(() => document.querySelector('#result').classList.contains('open'), null, { timeout: 15000 });
  const res = await page.evaluate(() => ({
    ended: window.__dragonSurvivor.arena.ended,
    eyebrow: document.querySelector('#resEyebrow').textContent,
    title: document.querySelector('#resTitle').textContent,
    wave: document.querySelector('#resWave').textContent,
    state: window.__dragonSurvivor.state(),
  }));
  ok(res.ended === true, '마지막 보스 처치 시 전투 종료');
  ok(/^STAGE 4 CLEAR$/.test(res.eyebrow), `클리어 결과 화면 (${res.eyebrow} / ${res.title})`);
  ok(res.state.progress.cleared === 4 && res.state.stage === 5, `S5 해금·선택 (cleared=${res.state.progress.cleared}, selected=${res.state.stage})`);
  const unlockedCard = await page.evaluate(() => {
    const el = document.querySelector('#stageStrip .stage[data-stage="5"]');
    return el ? el.disabled === false : null;
  });
  ok(unlockedCard === true, '홈 사다리에서 S5가 열림');
  ok(errors.length === 0, `오류 0 (${errors.slice(0, 2).join(' | ') || 'none'})`);
});


/* ------------------------------------------------- 17. element skill level -- */
await phase('모바일 — 속성 스킬 레벨업 (전투 중 Lv.1 → Lv.5)', MOBILE, async ({ page, errors, goto }) => {
  await goto();
  const equipped = await page.evaluate(() => {
    const A = window.__dragonSurvivor;
    for (let i = 0; i < 60; i++) {
      const id = A.dev.hatch('fire');
      if (A.dev.dragonElement(id) === 'fire') {
        A.equipDragon(id);
        A.startBattle();
        return true;
      }
    }
    return false;
  });
  ok(equipped, '불꽃 드래곤으로 출격');
  await page.waitForFunction(() => window.__dragonSurvivor.state().battle?.time > 0.2, null, { timeout: 25000 });
  await page.evaluate(() => window.__dragonSurvivor.dev.setHp(999999));

  const hud = await page.evaluate(() => ({
    name: document.querySelector('#hudSkillName').textContent,
    lv: document.querySelector('#hudSkillLv').textContent,
  }));
  ok(/작열의 오라/.test(hud.name), `전장 HUD에 속성 스킬 이름 (${hud.name})`);
  ok(/Lv\.1/.test(hud.lv), `전장 HUD에 스킬 레벨 (${hud.lv})`);

  const base = await page.evaluate(() => window.__dragonSurvivor.dev.skillInfo());
  // a level-up always offers the element skill itself
  await page.evaluate(() => {
    document.querySelector('#luCards').innerHTML = '';
    window.__dragonSurvivor.dev.grantXp(60);
  });
  await page.waitForFunction(
    () =>
      document.querySelector('#levelup').classList.contains('open') &&
      document.querySelectorAll('#luCards .lucard').length === 3,
    null,
    { timeout: 12000 }
  );
  const cards = await page.$$eval('#luCards .lucard', (els) =>
    els.map((e) => ({
      id: e.dataset.id,
      title: e.querySelector('.lu-card-title').textContent,
      desc: e.querySelector('.lu-card-desc').textContent,
      lv: e.querySelector('.lu-lv').textContent,
      tier: e.className,
    }))
  );
  const card = cards.find((c) => c.id === 'skillLv');
  ok(!!card, `레벨업 3택에 속성 스킬 카드 (${cards.map((c) => c.id).join(', ')})`);
  ok(card && /작열의 오라/.test(card.title), `카드에 스킬 이름 (${card && card.title})`);
  ok(card && /Lv\.1 → 2/.test(card.lv), `카드에 현재→다음 레벨 (${card && card.lv})`);
  ok(card && /위력 \+28%/.test(card.desc), `카드에 구체적 강화 내용 (${card && card.desc})`);
  ok(card && /tier-element/.test(card.tier), '속성 스킬 전용 카드 스타일');

  await page.click('#luCards .lucard[data-id="skillLv"]');
  await page.waitForTimeout(500);
  const after = await page.evaluate(() => ({
    levels: window.__dragonSurvivor.state().levels,
    skill: window.__dragonSurvivor.dev.skillInfo(),
    hudLv: document.querySelector('#hudSkillLv').textContent,
  }));
  ok(after.levels.skillLv === 1 && after.skill.level === 2, `스킬 Lv.2 적용 (${after.skill.level})`);
  ok(after.skill.mult > base.mult, `위력 상승 (${base.mult.toFixed(2)} → ${after.skill.mult.toFixed(2)})`);
  ok(after.skill.radius > base.radius, `범위 상승 (${base.radius.toFixed(2)} → ${after.skill.radius.toFixed(2)})`);
  ok(after.skill.cd < base.cd, `쿨타임 감소 (${base.cd.toFixed(2)}s → ${after.skill.cd.toFixed(2)}s)`);

  // drain any queued levels, then the HUD catches up once the battle resumes
  for (let i = 0; i < 10; i++) {
    const open = await page.$eval('#levelup', (e) => e.classList.contains('open'));
    if (!open) break;
    await page.click('#luCards .lucard');
    await page.waitForTimeout(320);
  }
  const hudAfter = await page.evaluate(async () => {
    const A = window.__dragonSurvivor;
    const want = `Lv.${A.dev.skillInfo().level}`;
    for (let i = 0; i < 40; i++) {
      if (document.querySelector('#hudSkillLv').textContent === want) break;
      await new Promise((r) => setTimeout(r, 60));
    }
    return { shown: document.querySelector('#hudSkillLv').textContent, want, level: A.dev.skillInfo().level };
  });
  ok(hudAfter.shown === hudAfter.want, `HUD 레벨이 실제 스킬 레벨과 일치 (${hudAfter.shown} / Lv.${hudAfter.level})`);
  const top = await page.evaluate(() => {
    const A = window.__dragonSurvivor;
    A.dev.setSkillLevel(5);
    return A.dev.skillInfo();
  });
  ok(top.level === 5, `Lv.5 도달 (${top.level})`);
  ok(top.mult > after.skill.mult && top.cd < after.skill.cd, `레벨업이 실제 수치에 반영 (위력 ${top.mult.toFixed(2)}, 쿨 ${top.cd.toFixed(2)}s)`);

  await page.evaluate(() => {
    document.querySelector('#luCards').innerHTML = '';
    window.__dragonSurvivor.dev.grantXp(600);
  });
  await page.waitForFunction(
    () =>
      document.querySelector('#levelup').classList.contains('open') &&
      document.querySelectorAll('#luCards .lucard').length === 3,
    null,
    { timeout: 12000 }
  );
  const maxCards = await page.$$eval('#luCards .lucard', (els) => els.map((e) => e.dataset.id));
  ok(!maxCards.includes('skillLv'), `Lv.5 이후에는 스킬 카드가 나오지 않음 (${maxCards.join(', ')})`);
  ok(errors.length === 0, `오류 0 (${errors.slice(0, 2).join(' | ') || 'none'})`);
});

/* -------------------------------------------- 18. skill permanent upgrades -- */
await phase('모바일 — 속성 스킬 영구 강화 · 구세이브 하위호환', MOBILE, async ({ page, errors, goto }) => {
  await goto();
  // plant a save from the build before the element-skill upgrades existed
  const oldSave = await page.evaluate(() => {
    const old = {
      v: 1,
      gold: 4000,
      gems: 50,
      perms: { atk: 3, aspd: 1, hp: 2, move: 1, magnet: 1, gold: 2 },
      dragons: [],
      nextSerial: 1,
      activeId: null,
      best: { time: 42, wave: 2, kills: 9, level: 4 },
      runs: 3,
      wins: 1,
      pulls: 2,
      pending: [],
      progress: { cleared: 2, selected: 2 },
    };
    localStorage.setItem('dragon-survivor.save.v1', JSON.stringify(old));
    return old;
  });
  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForFunction(() => window.__dragonSurvivor?.ready === true, null, { timeout: 30000 });
  const loaded = await page.evaluate(() => window.__dragonSurvivor.state());
  ok(loaded.perms.atk === 3 && loaded.perms.gold === 2, `구세이브의 기존 강화 유지 (atk ${loaded.perms.atk})`);
  ok(loaded.perms.skillPower === 0 && loaded.perms.skillSize === 0 && loaded.perms.skillCd === 0, '새 강화 항목은 0으로 시작');
  ok(loaded.progress.cleared === 2 && loaded.best.time === 42, '구세이브 진행도·기록 유지');
  ok(loaded.gold === oldSave.gold, `골드 유지 (${loaded.gold})`);

  const statsBefore = await page.evaluate(() => {
    const A = window.__dragonSurvivor;
    const st = A.dev.statsApi.computeStats(A.meta.activeDragon(), { perms: { ...A.meta.perms } });
    return { mult: st.skillMult, radius: st.skill.radius * st.skillRadius, cd: st.skill.cd * st.skillCd };
  });
  const bought = await page.evaluate(() => {
    const A = window.__dragonSurvivor;
    const out = [];
    out.push(A.buyUpgrade('skillPower'), A.buyUpgrade('skillPower'), A.buyUpgrade('skillPower'));
    out.push(A.buyUpgrade('skillSize'), A.buyUpgrade('skillSize'));
    out.push(A.buyUpgrade('skillCd'), A.buyUpgrade('skillCd'));
    return { out, perms: A.state().perms };
  });
  ok(bought.out.every(Boolean), '속성 스킬 강화 구매 성공');
  ok(bought.perms.skillPower === 3, `속성 스킬 위력 Lv.3 (${bought.perms.skillPower})`);
  const statsAfter = await page.evaluate(() => {
    const A = window.__dragonSurvivor;
    const st = A.dev.statsApi.computeStats(A.meta.activeDragon(), { perms: { ...A.meta.perms } });
    return { mult: st.skillMult, radius: st.skill.radius * st.skillRadius, cd: st.skill.cd * st.skillCd };
  });
  ok(statsAfter.mult > statsBefore.mult, `영구 위력이 전투 수치에 반영 (${statsBefore.mult.toFixed(2)} → ${statsAfter.mult.toFixed(2)})`);
  ok(statsAfter.radius > statsBefore.radius, `영구 범위 반영 (${statsBefore.radius.toFixed(2)} → ${statsAfter.radius.toFixed(2)})`);
  ok(statsAfter.cd < statsBefore.cd, `영구 쿨감 반영 (${statsBefore.cd.toFixed(2)}s → ${statsAfter.cd.toFixed(2)}s)`);
  ok(errors.length === 0, `오류 0 (${errors.slice(0, 2).join(' | ') || 'none'})`);
});

/* ----------------------------------------- 19. per-dragon 강화 & level -- */
await phase('모바일 — 드래곤별 개별 강화·레벨 분리', MOBILE, async ({ page, errors, goto }) => {
  await goto();
  const ids = await page.evaluate(() => {
    const A = window.__dragonSurvivor;
    A.dev.addGold(30000);
    const a = A.meta.activeDragon().id;
    const b = A.dev.hatch('fire');
    A.equipDragon(a);
    return { a, b };
  });
  ok(ids.a !== ids.b, '드래곤 A(출격)·B(새 알) 확보');

  await page.evaluate(() => window.__dragonSurvivor.setTab('upgrade'));
  await page.waitForTimeout(400);
  const target0 = await page.evaluate(() => window.__dragonSurvivor.state().upgradeTarget);
  ok(target0 === ids.a, `강화 탭은 출격 드래곤부터 시작 (${target0})`);

  // two attack levels bought for A through the real buttons
  await page.click('#upList .up[data-id="atk"] .up-buy');
  await page.waitForTimeout(250);
  await page.click('#upList .up[data-id="atk"] .up-buy');
  await page.waitForTimeout(250);
  let g = await page.evaluate(
    ([a, b]) => {
      const A = window.__dragonSurvivor;
      return { a: A.dev.dragonGrowth(a), b: A.dev.dragonGrowth(b) };
    },
    [ids.a, ids.b]
  );
  ok(g.a.perms.atk === 2 && g.a.upgrades === 2, `A 공격력 Lv.2 (강화 +${g.a.upgrades})`);
  ok((g.b.perms.atk || 0) === 0 && g.b.upgrades === 0, `B는 강화 0 그대로 (강화 +${g.b.upgrades})`);

  // switch the upgrade target to B in the quick picker
  await page.click(`#upPicker [data-pick="${ids.b}"]`);
  await page.waitForTimeout(300);
  const bRow = await page.$eval('#upList .up[data-id="atk"] .up-lv', (e) => e.textContent);
  ok(/Lv\.0/.test(bRow), `B로 전환하면 공격력 Lv.0 (${bRow})`);
  const bCost = await page.$eval('#upList .up[data-id="atk"] .up-buy', (e) => e.textContent.trim());
  ok(bCost.includes('80'), `B의 다음 강화는 기본 비용 (${bCost})`);
  await page.click('#upList .up[data-id="hp"] .up-buy');
  await page.waitForTimeout(300);
  g = await page.evaluate(
    ([a, b]) => {
      const A = window.__dragonSurvivor;
      return { a: A.dev.dragonGrowth(a), b: A.dev.dragonGrowth(b) };
    },
    [ids.a, ids.b]
  );
  ok(g.b.perms.hp === 1 && !g.b.perms.atk, `B에 체력 강화만 적용 (${JSON.stringify(g.b.perms)})`);
  ok(g.a.perms.atk === 2 && !g.a.perms.hp, `A의 강화는 그대로 (${JSON.stringify(g.a.perms)})`);

  // back to A: its own levels come back
  await page.click(`#upPicker [data-pick="${ids.a}"]`);
  await page.waitForTimeout(300);
  const aRow = await page.$eval('#upList .up[data-id="atk"] .up-lv', (e) => e.textContent);
  ok(/Lv\.2/.test(aRow), `A로 돌아오면 강화 복원 (${aRow})`);

  // combat stats only carry the selected dragon's own upgrades
  const stats = await page.evaluate(
    ([a, b]) => {
      const A = window.__dragonSurvivor;
      const S = A.dev.statsApi.computeStats;
      const da = A.meta.findDragon(a);
      const db = A.meta.findDragon(b);
      return {
        aWith: S(da, { perms: A.meta.upgradesOf(a) }).atk,
        aBare: S(da, { perms: {} }).atk,
        bWith: S(db, { perms: A.meta.upgradesOf(b) }).atk,
        bBare: S(db, { perms: {} }).atk,
      };
    },
    [ids.a, ids.b]
  );
  ok(stats.aWith > stats.aBare, `A 스탯에 A의 강화 반영 (${stats.aBare.toFixed(2)} → ${stats.aWith.toFixed(2)})`);
  ok(
    Math.abs(stats.bWith - stats.bBare) < 1e-9,
    `B 스탯에 A의 강화가 새지 않음 (${stats.bBare.toFixed(2)} = ${stats.bWith.toFixed(2)})`
  );

  // the live arena is built from the fighter's own map
  await page.evaluate(() => window.__dragonSurvivor.startBattle());
  await page.waitForFunction(() => window.__dragonSurvivor.state().battle?.time > 0.2, null, { timeout: 25000 });
  const arenaA = await page.evaluate(() => window.__dragonSurvivor.arena.stats.atk);
  await page.evaluate(() => window.__dragonSurvivor.leaveBattle());
  ok(Math.abs(arenaA - stats.aWith) < 1e-6, `A 전투 스탯 = A 강화 (${arenaA.toFixed(2)})`);
  await page.evaluate((b) => window.__dragonSurvivor.equipDragon(b), ids.b);
  await page.evaluate(() => window.__dragonSurvivor.startBattle());
  await page.waitForFunction(() => window.__dragonSurvivor.state().battle?.time > 0.2, null, { timeout: 25000 });
  const arenaB = await page.evaluate(() => window.__dragonSurvivor.arena.stats.atk);
  await page.evaluate(() => window.__dragonSurvivor.leaveBattle());
  ok(Math.abs(arenaB - stats.bWith) < 1e-6, `B 전투 스탯 = B 강화 (${arenaB.toFixed(2)})`);

  // home / dex / upgrade header show each dragon's own numbers
  await page.evaluate(() => window.__dragonSurvivor.setTab('home'));
  await page.waitForTimeout(400);
  const heroSub = await page.$eval('#heroSub', (e) => e.textContent);
  ok(/Lv\.\d/.test(heroSub) && /강화 \+\d/.test(heroSub), `홈에 Lv·강화 표시 (${heroSub.replace(/\s+/g, ' ')})`);
  await page.evaluate(() => window.__dragonSurvivor.setTab('dex'));
  await page.waitForTimeout(500);
  const dex = await page.$$eval('#dragonGrid .dg', (els) =>
    els.map((e) => ({
      lv: e.querySelector('.dg-lv')?.textContent || '',
      upg: e.querySelector('.dg-upg')?.textContent || '',
    }))
  );
  ok(
    dex.length === 2 && dex.every((d) => /Lv\.\d/.test(d.lv) && /강화 \+\d/.test(d.upg)),
    `도감 카드마다 Lv·강화 표시 (${JSON.stringify(dex)})`
  );
  await page.evaluate(() => window.__dragonSurvivor.setTab('upgrade'));
  await page.waitForTimeout(400);
  const upHead = await page.$eval('#upTarget', (e) => e.textContent.replace(/\s+/g, ' '));
  ok(/Lv\.\d/.test(upHead) && /강화 \+\d/.test(upHead), `강화 탭 상단에 대상 드래곤 성장 표시 (${upHead.trim()})`);
  ok(errors.length === 0, `오류 0 (${errors.slice(0, 2).join(' | ') || 'none'})`);
});

/* ----------------------------- 20. legacy shared `perms` save migration -- */
await phase('모바일 — 공용 강화 세이브 → 드래곤별 이관', MOBILE, async ({ page, errors, goto }) => {
  await goto();
  await page.evaluate(() => {
    const save = {
      v: 1,
      gold: 5000,
      gems: 120,
      perms: { atk: 4, hp: 3, skillPower: 2, gold: 1 },
      dragons: [
        { id: 'd2m', serial: 2, egg: 'thunder', parts: { bg: 'storm', wings: 'storm', body: 'storm', eyes: 'storm', horns: 'storm', acc: 'storm' }, rarity: 'epic', affinity: 1, ts: 1 },
        { id: 'd1m', serial: 1, egg: 'spotted', parts: { bg: 'ivory', wings: 'storm', body: 'spotted', eyes: 'sandstone', horns: 'moss', acc: 'ivory' }, rarity: 'common', affinity: 0.83, ts: 0 },
      ],
      nextSerial: 3,
      activeId: 'd2m',
      best: { time: 20, wave: 2, kills: 15, level: 4 },
      runs: 2,
      wins: 1,
      pulls: 3,
      pending: [],
      progress: { cleared: 3, selected: 3 },
    };
    localStorage.setItem('dragon-survivor.save.v1', JSON.stringify(save));
  });
  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForFunction(() => window.__dragonSurvivor?.ready === true, null, { timeout: 30000 });

  let st = await page.evaluate(() => window.__dragonSurvivor.state());
  ok(st.perms.atk === 4 && st.perms.hp === 3 && st.perms.skillPower === 2, `구세이브 강화가 그대로 (${JSON.stringify(st.perms)})`);
  const owner = st.growth.filter((d) => d.upgrades > 0);
  ok(owner.length === 1 && owner[0].id === 'd2m', `이관 대상은 출격 드래곤 (${owner.map((d) => d.id).join(',')})`);
  const other = st.growth.find((d) => d.id === 'd1m');
  ok(other.upgrades === 0 && !other.perms.atk, '다른 드래곤은 강화 0으로 출발');
  ok(st.progress.cleared === 3 && st.best.time === 20, '구세이브 진행도·기록 유지');
  ok(st.gold === 5000, `골드 유지 (${st.gold})`);

  const raw = await page.evaluate(() => JSON.parse(localStorage.getItem('dragon-survivor.save.v1')));
  ok(!('perms' in raw) && raw.dragonUpgrades && raw.dragonUpgrades.d2m.atk === 4, '세이브가 드래곤별 구조로 다시 쓰임');

  // a second load must not double-apply or lose anything
  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForFunction(() => window.__dragonSurvivor?.ready === true, null, { timeout: 30000 });
  st = await page.evaluate(() => window.__dragonSurvivor.state());
  ok(st.perms.atk === 4, `재로드 후에도 이관 유지 (atk ${st.perms.atk})`);
  ok(st.growth.filter((d) => d.upgrades > 0).length === 1, '재로드 후 중복 이관 없음');

  const fresh = await page.evaluate(() => {
    const A = window.__dragonSurvivor;
    return A.dev.dragonGrowth(A.dev.hatch('ice'));
  });
  ok(fresh.level === 1 && fresh.xp === 0 && fresh.upgrades === 0, `새 드래곤은 Lv.1·강화 0 (Lv.${fresh.level} · +${fresh.upgrades})`);
  ok(errors.length === 0, `오류 0 (${errors.slice(0, 2).join(' | ') || 'none'})`);
});

/* ------------------------------- 21. per-dragon battle XP raises its level -- */
await phase('모바일 — 드래곤 개별 레벨 (전투 성장)', MOBILE, async ({ page, errors, goto }) => {
  await goto();
  const ids = await page.evaluate(() => {
    const A = window.__dragonSurvivor;
    const a = A.meta.activeDragon().id;
    const b = A.dev.hatch('ice');
    A.equipDragon(a);
    return { a, b };
  });

  await startBattle(page);
  // a real end of the run: some fighting, then death
  await page.evaluate(() => {
    const A = window.__dragonSurvivor;
    A.dev.grantXp(120);
    A.dev.spawnEnemyAt('slime', 2, 0);
  });
  await page.waitForTimeout(1600);
  await page.evaluate(() => window.__dragonSurvivor.dev.finish(false));
  await page.waitForFunction(() => document.querySelector('#result').classList.contains('open'), null, { timeout: 15000 });

  const res = await page.evaluate(() => ({
    note: document.querySelector('#resNote').textContent,
    g: window.__dragonSurvivor.dev.dragonGrowth(),
    other: window.__dragonSurvivor.state().growth,
  }));
  ok(res.g.xp > 0, `전투한 드래곤이 경험치 획득 (${res.g.xp} XP)`);
  ok(/XP|달성/.test(res.note), `결과 화면에 성장 표시 (${res.note})`);
  const other = res.other.find((d) => d.id !== res.g.id);
  ok(other && other.xp === 0, '전투하지 않은 드래곤은 경험치 0');

  // levels grow the dragon's own stats a little, and persist
  const before = await page.evaluate(() => {
    const A = window.__dragonSurvivor;
    const d = A.meta.activeDragon();
    return { lv: A.dev.dragonGrowth(d.id).level, atk: A.dev.statsApi.computeStats(d, { perms: A.meta.upgradesOf(d.id) }).atk };
  });
  const grown = await page.evaluate(() => {
    const A = window.__dragonSurvivor;
    const d = A.meta.activeDragon();
    const before = d.xp;
    const xpSave = d.xp;
    const out = A.dev.addDragonXp(d.id, 900);
    const after = A.dev.statsApi.computeStats(d, { perms: A.meta.upgradesOf(d.id) }).atk;
    return { before: before, saved: xpSave, out, after, info: A.dev.dragonGrowth(d.id) };
  });
  ok(grown.info.level > before.lv, `경험치로 드래곤 레벨 상승 (Lv.${before.lv} → Lv.${grown.info.level})`);
  ok(grown.after > before.atk, `레벨이 기본 스탯에 반영 (${before.atk.toFixed(2)} → ${grown.after.toFixed(2)})`);

  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForFunction(() => window.__dragonSurvivor?.ready === true, null, { timeout: 30000 });
  const kept = await page.evaluate(() => window.__dragonSurvivor.dev.dragonGrowth());
  ok(kept.level === grown.info.level && kept.xp === grown.info.xp, `레벨이 세이브에 유지 (Lv.${kept.level} · ${kept.xp} XP)`);
  ok(errors.length === 0, `오류 0 (${errors.slice(0, 2).join(' | ') || 'none'})`);
});

/* ------------------------------------------------ 19/20. every element fx -- */
const ELEMENT_FX = [
  ['fire', 'fire', 'aura'],
  ['ice', 'ice', 'blizzard'],
  ['thunder', 'thunder', 'chain'],
  ['forest', 'forest', 'spores'],
  ['gold', 'golden', 'shield'],
  ['diamond', 'diamond', 'starburst'],
  ['white', 'white', 'shockwave'],
  ['spotted', 'spotted', 'haste'],
];

async function runElementFx(page, element, egg, kind) {
  const equipped = await page.evaluate(
    ([el, eggId]) => {
      const A = window.__dragonSurvivor;
      for (let i = 0; i < 60; i++) {
        const id = A.dev.hatch(eggId);
        if (A.dev.dragonElement(id) === el) {
          A.equipDragon(id);
          return true;
        }
      }
      return false;
    },
    [element, egg]
  );
  if (!equipped) {
    ok(false, `${element}: 드래곤 확보`);
    return;
  }
  await page.evaluate(() => window.__dragonSurvivor.startBattle());
  await page.waitForFunction(() => window.__dragonSurvivor.state().battle?.time > 0.15, null, { timeout: 25000 });
  await page.evaluate(() => {
    const A = window.__dragonSurvivor;
    A.dev.setHp(1e9);
    A.dev.setSkillLevel(5);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      A.dev.spawnEnemyAt('slime', Math.cos(a) * 2.5, Math.sin(a) * 2.5);
    }
    A.dev.castSkillNow();
  });
  const fx = await page.evaluate(() => window.__dragonSurvivor.dev.skillFx());
  const info = await page.evaluate(() => window.__dragonSurvivor.dev.skillInfo());
  ok(fx.element === element, `${element}: 이펙트 세트 로드 (${fx.element})`);
  ok(fx.rigs >= 1 && fx.kinds.includes(kind), `${element}: ${kind} 리그 생성 (${fx.kinds.join(',')})`);
  ok(fx.shards > 0, `${element}: 파편/불씨 레이어 (${fx.shards})`);
  ok(fx.decals >= 1, `${element}: 바닥 잔상 (${fx.decals})`);
  if (kind === 'chain') ok(fx.strikes >= 1, `${element}: 낙뢰 지점 (${fx.strikes})`);
  ok(info.level === 5, `${element}: 스킬 Lv.5 (${info.level})`);

  // pooled: casting again must not add scene nodes (no per-cast allocation)
  const nodes = await page.evaluate(() => window.__dragonSurvivor.arena.scene.children.length);
  const afterBurst = await page.evaluate(() => {
    const A = window.__dragonSurvivor;
    for (let i = 0; i < 10; i++) A.dev.castSkillNow();
    return A.arena.scene.children.length;
  });
  ok(afterBurst === nodes, `${element}: 반복 시전에도 씬 노드 수 일정 (${nodes} → ${afterBurst})`);

  // lifetime end returns every slot to the pool
  await page.evaluate(() => window.__dragonSurvivor.dev.stepSkillFx(4));
  const ended = await page.evaluate(() => window.__dragonSurvivor.dev.skillFx());
  ok(
    ended.rigs === 0 && ended.strikes === 0 && ended.decals === 0,
    `${element}: 수명 종료 후 전부 정리 (rig ${ended.rigs} / strike ${ended.strikes} / decal ${ended.decals})`
  );
  await page.evaluate(() => window.__dragonSurvivor.leaveBattle());
}

for (const [element, egg, kind] of ELEMENT_FX) {
  await phase(`모바일 — ${element} 속성 스킬 이펙트 (${kind})`, MOBILE, async ({ page, errors, goto }) => {
    await goto();
    await runElementFx(page, element, egg, kind);
    ok(errors.length === 0, `오류 0 (${errors.slice(0, 2).join(' | ') || 'none'})`);
  });
}

/* ------------------------------------------- 21. skill fx stage ladder -- */
const STAGE_FX = [
  ['fire', 'fire', 'aura'],
  ['ice', 'ice', 'blizzard'],
  ['thunder', 'thunder', 'chain'],
];

/** Cast once at a given skill level / awakening and report what was drawn. */
async function sampleStage(page, level, evolved) {
  return page.evaluate(
    ([lv, ev]) => {
      const A = window.__dragonSurvivor;
      A.dev.setHp(1e9);
      A.dev.setSkillLevel(lv);
      A.dev.setEvolved(ev);
      A.dev.setHp(1e9);
      A.dev.stepSkillFx(4); // hand every pooled slot back first
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        A.dev.spawnEnemyAt('slime', Math.cos(a) * 2.5, Math.sin(a) * 2.5);
      }
      A.dev.castSkillNow();
      A.dev.stepSkillFx(0.16);
      return {
        fx: A.dev.skillFx(),
        info: A.dev.skillInfo(),
        nodes: A.arena.scene.children.length,
      };
    },
    [level, evolved]
  );
}

async function runStageLadder(page, element, egg, kind) {
  const equipped = await page.evaluate(
    ([el, eggId]) => {
      const A = window.__dragonSurvivor;
      for (let i = 0; i < 60; i++) {
        const id = A.dev.hatch(eggId);
        if (A.dev.dragonElement(id) === el) {
          A.equipDragon(id);
          return true;
        }
      }
      return false;
    },
    [element, egg]
  );
  if (!equipped) {
    ok(false, `${element}: 드래곤 확보`);
    return;
  }
  await page.evaluate(() => window.__dragonSurvivor.startBattle());
  await page.waitForFunction(() => window.__dragonSurvivor.state().battle?.time > 0.15, null, { timeout: 25000 });

  const s0 = await sampleStage(page, 1, false);
  const s1 = await sampleStage(page, 3, false);
  const s2 = await sampleStage(page, 5, false);
  const s3 = await sampleStage(page, 5, true);
  const sMid = await sampleStage(page, 2, false);
  const [a0, a1, a2, a3] = [s0, s1, s2, s3].map((s) => s.fx.active[0]);
  const aMid = sMid.fx.active[0];
  const tag = `${element}(${kind})`;
  console.log(
    `  ${tag} 단계: ` +
      [a0, a1, a2, a3]
        .map(
          (a) =>
            `stage${a.stage} lux${a.lux} r${a.radius} 마법진${a.circles} 파동${a.rings} 파편${a.shards}` +
            `${a.awaken ? ' 각성' : ''}`
        )
        .join(' → ')
  );

  ok(s0.fx.stage === 0 && a0.stage === 0, `${tag}: Lv.1 = 1단계 (평범)`);
  ok(s1.fx.stage === 1 && a1.stage === 1, `${tag}: Lv.3 = 2단계 (성장)`);
  ok(s2.fx.stage === 2 && a2.stage === 2, `${tag}: Lv.5 = 3단계 (고레벨)`);
  ok(s3.fx.stage === 3 && a3.stage === 3, `${tag}: 각성 = 4단계 (최대)`);

  ok(
    a0.rune && a0.circles === 1 && a0.rings === 0 && a0.glow === 0 && !a0.awaken,
    `${tag}: Lv.1은 마법진 1장뿐 (충격파·글로우·각성 없음)`
  );
  // the circle art itself climbs a ladder: plain → rune band → star wheel →
  // dense seal → awakened. This is what the phone screenshots compare.
  ok(sMid.fx.stage === 1 && aMid.tier === 2, `${tag}: Lv.2 = 2단계 문양 (tier ${aMid.tier})`);
  ok(
    a0.tier === 1 && aMid.tier === 2 && a1.tier === 3 && a2.tier === 4 && a3.tier === 5,
    `${tag}: 마법진 문양이 레벨따라 단계화 (t${a0.tier} → t${aMid.tier} → t${a1.tier} → t${a2.tier} → 각성 t${a3.tier})`
  );
  ok(a0.shards > 0, `${tag}: Lv.1도 작은 파편은 남김 (${a0.shards})`);
  ok(a1.circles >= 2 && a1.glow > 0, `${tag}: Lv.3 보조 마법진·속성 파티클 등장`);
  ok(a2.rings >= 2 && a2.rings > a1.rings, `${tag}: Lv.5 충격파 파동 해금 (${a1.rings} → ${a2.rings})`);
  ok(a2.shards > a1.shards, `${tag}: 파편 밀도 상승 (${a1.shards} → ${a2.shards})`);
  ok(a3.awaken && a3.circles === 3 && a3.rings >= a2.rings, `${tag}: 각성 황금 마법진·삼중 레이어 해금`);
  ok(
    a0.lux < a1.lux && a1.lux < a2.lux && a2.lux < a3.lux,
    `${tag}: 화려함 지수 단조 증가 (${a0.lux} < ${a1.lux} < ${a2.lux} < ${a3.lux})`
  );
  ok(
    a3.radius > a2.radius && a2.radius >= a1.radius && a1.radius >= a0.radius,
    `${tag}: 반경 확대 (${a0.radius} → ${a1.radius} → ${a2.radius} → ${a3.radius})`
  );
  ok(s0.fx.decals === 0, `${tag}: Lv.1은 바닥 잔상 없음`);
  ok(s2.fx.decals >= 1, `${tag}: Lv.5는 바닥 잔상 표시`);
  ok(
    s0.nodes === s1.nodes && s1.nodes === s2.nodes && s2.nodes === s3.nodes,
    `${tag}: 단계가 올라도 씬 노드 수 불변 (${s0.nodes})`
  );

  const repeat = await page.evaluate(() => {
    const A = window.__dragonSurvivor;
    A.dev.setSkillLevel(1);
    A.dev.setEvolved(false);
    const before = A.arena.scene.children.length;
    for (let i = 0; i < 8; i++) A.dev.stepSkillFx(1);
    for (let i = 0; i < 12; i++) {
      A.dev.stepSkillFx(1);
      A.dev.castSkillNow();
    }
    A.dev.stepSkillFx(4);
    return { before, after: A.arena.scene.children.length, fx: A.dev.skillFx() };
  });
  ok(
    repeat.before === repeat.after && repeat.fx.rigs === 0,
    `${tag}: Lv.1 반복 시전에도 노드 수 일정·풀 복귀 (${repeat.before} → ${repeat.after})`
  );
  await page.evaluate(() => window.__dragonSurvivor.leaveBattle());
}

for (const [element, egg, kind] of STAGE_FX) {
  await phase(`모바일 — ${element} 스킬 이펙트 단계화 (Lv.1 < Lv.2 < Lv.3 < 각성)`, MOBILE, async ({ page, errors, goto }) => {
    await goto();
    await runStageLadder(page, element, egg, kind);
    ok(errors.length === 0, `오류 0 (${errors.slice(0, 2).join(' | ') || 'none'})`);
  });
}

/* ------------------------------------------------- GPU: instancing & adaptive -- */

await phase('모바일 — 대규모 웨이브 배칭·적응형 해상도', { ...MOBILE, deviceScaleFactor: 3 }, async ({ page, errors, goto }) => {
  await goto();
  await page.evaluate(() => window.__dragonSurvivor.startBattle());
  await page.waitForFunction(() => window.__dragonSurvivor.state().battle?.time > 0.2, null, { timeout: 25000 });

  // one draw call per monster family: 300 more bodies may not add 30 calls
  const batch = await page.evaluate(() => {
    const A = window.__dragonSurvivor;
    const a = A.arena;
    a.paused = true;
    a.render(1 / 60);
    const low = { calls: a.renderer.info.render.calls, enemies: a.enemies.filter((e) => e.active).length };
    if (a.stage) a.stage.maxEnemies = 400;
    const types = ['slime', 'goblin', 'bat', 'skeleton', 'imp', 'orc', 'wisp', 'gargoyle', 'knight', 'golem'];
    types.forEach((t, ti) => {
      for (let i = 0; i < 30; i++) {
        const ang = (i / 30) * Math.PI * 2 + ti * 0.2;
        const rad = 2.2 + ((i * 7) % 10) * 0.9;
        A.dev.spawnEnemyAt(t, Math.cos(ang) * rad, Math.sin(ang) * rad);
      }
    });
    a.enemies.forEach((e) => {
      e.active = true;
      e.spawnT = -99;
      e.hp = 1e9;
    });
    for (let i = 0; i < 3; i++) a.update(1 / 60);
    a.render(1 / 60);
    const info = a.renderer.info;
    return {
      low,
      high: { calls: info.render.calls, enemies: a.enemies.filter((e) => e.active).length, tris: info.render.triangles },
      families: Object.keys(a.enemyMeshes).length,
    };
  });
  ok(batch.high.enemies >= 300, `대규모 웨이브 300마리 이상 활성 (${batch.low.enemies} → ${batch.high.enemies})`);
  ok(
    batch.high.calls - batch.low.calls < 30,
    `적 ${batch.high.enemies}마리에서도 드로우콜 증가 억제 (${batch.low.calls} → ${batch.high.calls}, +${batch.high.calls - batch.low.calls})`
  );

  // adaptive resolution follows the panel: 120Hz budget, heavy frames drop it,
  // calm frames climb it back and eventually sharpen the ceiling itself
  const adapt = await page.evaluate(() => {
    const A = window.__dragonSurvivor;
    const a = A.arena;
    // stop the live loop so only the frames fed here drive the tuner
    cancelAnimationFrame(a.raf);
    a.running = false;
    a.paused = false;
    a.ended = false;
    a.adaptive = true;
    a.refresh = 120;
    a.refreshKnown = true;
    a.dprHardMax = Math.min(window.devicePixelRatio || 1, 2);
    a.dprMax = Math.min(a.dprHardMax, 1.5);
    a.dpr = a.dprMax;
    a.renderer.setPixelRatio(a.dpr);
    a.resize();
    const feed = (ms, frames) => {
      a.running = true;
      for (let i = 0; i < frames; i++) a.tuneResolution(ms / 1000);
      a.running = false;
    };
    feed(20, 380); // 20ms frames = 50fps, far under a 120Hz budget
    const dropped = a.dpr;
    feed(7, 2600); // 7ms frames = 143fps worth of headroom
    return { dropped, climbed: a.dpr, ceiling: a.dprMax, hard: a.dprHardMax, refresh: a.refresh };
  });
  ok(adapt.dropped < 1.5 - 0.001, `120Hz 예산에서 무거운 프레임은 해상도 하향 (1.5 → ${adapt.dropped})`);
  ok(adapt.climbed > adapt.dropped, `여유가 생기면 해상도 복귀 (${adapt.dropped} → ${adapt.climbed})`);
  ok(
    adapt.ceiling > 1.5 + 0.001 || adapt.hard <= 1.5,
    `여유 지속 시 상한선 자체 상향 (상한 ${adapt.ceiling}, 기기 최대 ${adapt.hard})`
  );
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
