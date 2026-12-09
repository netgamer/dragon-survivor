import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';

/**
 * 앱인토스 게임 등급분류 3단계 '내용정보별 게임 주요화면'(폭력성·공포)용 캡처.
 * 같은 장면을 두 번 찍는다.
 *   - 자체등급분류 게임물 화면: 토스 캡슐 프레임 없이 (스토어 배포판 화면)
 *   - 앱인토스 게임물 화면:      토스 캡슐 프레임 켜고 (dev.setTossFrame)
 */
const OUT = 'toss-rating-20261204/content-20261209';
mkdirSync(OUT, { recursive: true });

const URL_LIVE = 'https://netgamer.github.io/dragon-survivor/';

const browser = await chromium.launch();
const ctx = await browser.newContext({
  viewport: { width: 390, height: 844 },
  isMobile: true,
  hasTouch: true,
  deviceScaleFactor: 2,
  locale: 'ko-KR',
});
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });

await page.goto(URL_LIVE, { waitUntil: 'networkidle', timeout: 90000 });
await page.waitForFunction(() => window.__dragonSurvivor?.ready === true, null, { timeout: 90000 });
console.log('ready');

async function shotPair(name, prep) {
  // 1) 프레임 없는 화면 (자체등급분류)
  await page.evaluate(() => window.__dragonSurvivor.dev.setTossFrame(false));
  await page.waitForTimeout(400);
  await prep();
  await page.screenshot({ path: `${OUT}/${name}-A-자체등급분류.png` });
  // 2) 토스 캡슐 프레임 켠 화면 (앱인토스)
  await page.evaluate(() => window.__dragonSurvivor.dev.setTossFrame(true));
  await page.waitForTimeout(400);
  await page.screenshot({ path: `${OUT}/${name}-B-앱인토스.png` });
  const st = await page.evaluate(() => {
    const b = window.__dragonSurvivor.state().battle;
    return { t: b.time, stage: b.stage, bosses: b.bosses.map((x) => x.name), enemies: b.enemies };
  });
  console.log(name, JSON.stringify(st));
  await page.evaluate(() => window.__dragonSurvivor.leaveBattle());
  await page.waitForTimeout(600);
}

// ── 폭력성: 보스·몹과 실제로 타격하는 전투 장면 ─────────────────────────────
// 스테이지 6(불씨 협곡)에서 용암 골렘 보스 + 몹이 몰린 장면
await page.evaluate(() => {
  const D = window.__dragonSurvivor;
  for (let i = 1; i <= 30; i += 1) D.dev.clearStage(i);
  D.dev.selectStage(6);
  D.startBattle();
});
await page.waitForFunction(() => (window.__dragonSurvivor.state().battle?.time || 0) > 1.2, null, { timeout: 60000 });
await shotPair('01-폭력성', async () => {
  await page.evaluate(() => {
    const D = window.__dragonSurvivor;
    const a = D.arena;
    D.dev.spawnBoss('magma-golem', 2.4, -2.0);
    for (let i = 0; i < 10; i += 1) {
      const ang = (i / 10) * Math.PI * 2;
      D.dev.spawnEnemyAt('slime', Math.cos(ang) * 2.6, Math.sin(ang) * 2.6);
    }
  });
  await page.waitForTimeout(2600);
});

// ── 공포: 어두운 '공허의 입구'(26) + 공허 드래곤 로드 ────────────────────────
await page.evaluate(() => {
  const D = window.__dragonSurvivor;
  D.dev.selectStage(26);
  D.startBattle();
});
await page.waitForFunction(() => (window.__dragonSurvivor.state().battle?.time || 0) > 1.2, null, { timeout: 60000 });
await shotPair('02-공포', async () => {
  await page.evaluate(() => {
    const D = window.__dragonSurvivor;
    D.dev.spawnBoss('void-dragon', 1.6, -2.6);
    for (let i = 0; i < 8; i += 1) {
      const ang = (i / 8) * Math.PI * 2;
      D.dev.spawnEnemyAt('skeleton', Math.cos(ang) * 3.0, Math.sin(ang) * 3.0);
    }
  });
  await page.waitForTimeout(2600);
});

console.log('errors', errors.slice(0, 6).join(' | ') || 'none');
await browser.close();
