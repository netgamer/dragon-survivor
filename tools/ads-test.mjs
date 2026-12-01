import { TossRewardedAds, REWARDED_AD_GROUP_ID } from '../src/toss/ads.js';

/**
 * Unit checks for the Apps in Toss rewarded-ad wrapper.
 *
 * The real SDK only answers inside the Toss app WebView, so the ad lifecycle is
 * exercised here against a stubbed bridge: what matters is that a reward is
 * granted only on `userEarnedReward`, that audio hooks bracket the ad, that the
 * next ad is preloaded, and that a plain browser degrades to `unsupported`.
 */

let failed = 0;
const ok = (cond, msg) => {
  if (!cond) failed++;
  console.log(`${cond ? 'PASS' : 'FAIL'}  ${msg}`);
};
const tick = () => new Promise((r) => setTimeout(r, 10));

/* --------------------------------------------- 1. plain browser / no bridge -- */

ok(REWARDED_AD_GROUP_ID === 'ait-ad-test-rewarded-id', `기본 광고 그룹 ID는 테스트 ID (${REWARDED_AD_GROUP_ID})`);

const plain = new TossRewardedAds();
const supportedInNode = await plain.init({});
ok(supportedInNode === false, 'Toss 브리지 없는 환경에서 isSupported()=false 로 판정');
ok(plain.supported === false, '지원 플래그 false — 광고 버튼은 숨겨진다');
let threw = false;
let out = null;
try {
  out = await plain.showRewarded();
} catch (_) {
  threw = true;
}
ok(!threw, '브리지 없는 환경에서 showRewarded()가 예외를 던지지 않는다');
ok(out && out.status === 'unsupported', `결과 unsupported (${out && out.status})`);

/* ------------------------------------------------- 2. rewarded lifecycle -- */

function makeBridge({ events, loadOk = true, showThrows = false }) {
  const log = { loads: 0, shows: 0, shownAt: -1 };
  const loadFn = (params) => {
    log.loads++;
    log.lastLoadOptions = params.options;
    setTimeout(() => (loadOk ? params.onEvent({ type: 'loaded' }) : params.onError(new Error('load failed'))), 0);
    return () => {
      log.loadCleanup = true;
    };
  };
  loadFn.isSupported = () => true;
  const showFn = (params) => {
    log.shows++;
    log.lastShowOptions = params.options;
    log.shownAt = log.loads;
    if (showThrows) throw new Error('bridge gone');
    for (const ev of events) setTimeout(() => params.onEvent(ev), 0);
    return () => {
      log.showCleanup = true;
    };
  };
  showFn.isSupported = () => true;
  return { loadFn, showFn, log };
}

async function runCase(name, events, expected, { loadOk = true, showThrows = false } = {}) {
  const ad = new TossRewardedAds('test-ad-group');
  const bridge = makeBridge({ events, loadOk, showThrows });
  ad.loadFn = bridge.loadFn;
  ad.showFn = bridge.showFn;
  ad.supported = true;
  const hooks = [];
  ad.hooks = { onStart: () => hooks.push('start'), onEnd: () => hooks.push('end') };
  ad.preload(); // screen entry preload
  await tick();
  const loadedBeforeShow = ad.loaded;
  const result = await ad.showRewarded();
  await tick();
  return { ad, bridge, hooks, result, loadedBeforeShow };
}

{
  const r = await runCase('dismissed', [{ type: 'show' }, { type: 'impression' }, { type: 'dismissed' }]);
  ok(r.loadedBeforeShow, '화면 진입 시 광고 선로딩 완료');
  ok(r.result.status === 'dismissed', `중간에 닫으면 리워드 없음 (${r.result.status})`);
  ok(r.bridge.log.shows === 1, 'show 는 한 번만 호출');
  ok(r.bridge.log.lastLoadOptions?.adGroupId === 'test-ad-group', 'load 에 같은 adGroupId 전달');
  ok(r.bridge.log.lastShowOptions?.adGroupId === 'test-ad-group', 'show 에 같은 adGroupId 전달');
  ok(r.hooks.join(',') === 'start,end', `오디오 훅: 시작/종료 (${r.hooks.join(',')})`);
  ok(r.bridge.log.loads >= 2, `광고 닫힌 뒤 다음 광고 프리로드 (load ${r.bridge.log.loads}회)`);
  ok(r.bridge.log.showCleanup === true, 'show 콜백 정리');
}

{
  const r = await runCase('reward', [
    { type: 'show' },
    { type: 'impression' },
    { type: 'userEarnedReward', data: { unitType: 'coin', unitAmount: 1 } },
    { type: 'dismissed' },
  ]);
  ok(r.result.status === 'rewarded', `userEarnedReward → rewarded (${r.result.status})`);
  ok(r.hooks.join(',') === 'start,end', `오디오 훅: 시작/종료 (${r.hooks.join(',')})`);
}

{
  const r = await runCase('failed', [{ type: 'requested' }, { type: 'failedToShow' }]);
  ok(r.result.status === 'failed', `failedToShow → failed (${r.result.status})`);
  ok(r.hooks.join(',') === 'start,end', `실패해도 오디오는 복구 (${r.hooks.join(',')})`);
  ok(r.ad.showing === false, '실패 후 showing 플래그 해제');
}

{
  const ad = new TossRewardedAds('test-ad-group');
  const bridge = makeBridge({ events: [], showThrows: true });
  ad.loadFn = bridge.loadFn;
  ad.showFn = bridge.showFn;
  ad.supported = true;
  const hooks = [];
  ad.hooks = { onStart: () => hooks.push('start'), onEnd: () => hooks.push('end') };
  const result = await ad.showRewarded();
  ok(result.status === 'failed', `show 예외 → failed, throw 없음 (${result.status})`);
  ok(hooks.join(',') === 'start,end', `예외에도 오디오 복구 (${hooks.join(',')})`);
}

{
  const ad = new TossRewardedAds('test-ad-group');
  ad.loadFn = makeBridge({ events: [] }).loadFn;
  ad.showFn = makeBridge({ events: [] }).showFn;
  ad.supported = false;
  ad._initPromise = Promise.resolve(false);
  const result = await ad.showRewarded();
  ok(result.status === 'unsupported', `미지원 인스턴스 → unsupported (${result.status})`);
}

console.log('\n============================');
console.log(failed ? `FAILED (${failed})` : 'ADS CHECKS PASSED');
process.exit(failed ? 1 : 0);
