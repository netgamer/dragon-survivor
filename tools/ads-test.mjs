import { TossRewardedAds, TossAdController, REWARDED_AD_GROUP_ID, AD_GROUP_IDS, AD_LOAD_TIMEOUT_MS, adErrorCode } from '../src/toss/ads.js';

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
ok(AD_LOAD_TIMEOUT_MS === 20000, `광고 로드 대기 20초 (앱인토스 애드몹 5~20초 기준, ${AD_LOAD_TIMEOUT_MS}ms)`);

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

/* ------------------------------------- 3. placement routing · 1003 · 1005 -- */

{
  // every placement gets its own ad group: the console shows a reward per group
  const ctl = new TossAdController({
    gacha: 'ait.v2.live.gacha',
    revive: 'ait.v2.live.revive',
    gold2x: 'ait.v2.live.gold2x',
  });
  ok(ctl.adGroupId === 'ait.v2.live.gacha', `기본 그룹 ID는 알 뽑기 (${ctl.adGroupId})`);
  ok(
    ctl.slots.revive.adGroupId === 'ait.v2.live.revive' && ctl.slots.gold2x.adGroupId === 'ait.v2.live.gold2x',
    '부활·골드 2배는 각자 다른 광고 그룹 사용'
  );
  ok(AD_GROUP_IDS.gacha !== undefined && AD_GROUP_IDS.revive !== undefined && AD_GROUP_IDS.gold2x !== undefined,
    'AD_GROUP_IDS 에 세 지면이 모두 정의됨');

  // no Toss bridge in node: nothing is supported and the UI hook still fires
  let changes = 0;
  ctl.onChange = () => changes++;
  const supported = await ctl.init({});
  ok(supported === false && ctl.supported === false, '브리지 없는 환경에서 컨트롤러 미지원');
  ok(ctl.available === false, '미지원이면 available=false — 광고 버튼 전부 숨김');
  ok(changes > 0, `상태 변화를 UI 에 알림 (${changes}회)`);
  const offline = await ctl.showRewarded('revive');
  ok(offline.status === 'unsupported', `미지원 환경에서 부활 광고 → unsupported (${offline.status})`);
  const unknown = await ctl.showRewarded('nope');
  ok(unknown.status === 'unsupported' && unknown.reason === 'unknown_placement', '없는 지면 → unsupported');
}

{
  // 1003 (no inventory) is temporary: the placement stays usable
  const ad = new TossRewardedAds('test-ad-group');
  const codeErr = Object.assign(new Error('no fill'), { code: 1003 });
  ad.loadFn = Object.assign(
    (params) => {
      setTimeout(() => params.onError(codeErr), 0);
      return () => {};
    },
    { isSupported: () => true }
  );
  ad.showFn = Object.assign((params) => () => {}, { isSupported: () => true });
  ad.supported = true;
  const out = await ad.showRewarded();
  ok(out.status === 'failed' && out.reason === 'no_fill', `1003 → failed/no_fill 재시도 가능 (${out.status}/${out.reason})`);
  ok(ad.limited === false, '1003 은 지면 제한이 아니다 (limited=false)');
  ok(adErrorCode(codeErr) === 1003, 'adErrorCode 가 숫자 코드를 읽는다');
}

{
  // 1005 (제한된 지면) hides every ad button and stops requesting
  const ctl = new TossAdController({ gacha: 'g', revive: 'r', gold2x: 'x' });
  let changes = 0;
  ctl.onChange = () => changes++;
  for (const id of ['g', 'r', 'x']) {
    const slot = Object.values(ctl.slots).find((s) => s.adGroupId === id);
    slot.loadFn = Object.assign(
      (params) => {
        setTimeout(() => params.onError({ code: 1005 }), 0);
        return () => {};
      },
      { isSupported: () => true }
    );
    slot.showFn = Object.assign((params) => () => {}, { isSupported: () => true });
    slot.supported = true;
  }
  ctl.supported = true;
  ctl.initialized = true;
  ctl.setHooks({}); // the real init() wires this hook on every slot
  ctl.preload();
  await tick();
  ok(Object.values(ctl.slots).every((s) => s.limited === true), '1005 를 받은 지면은 limited 로 잠김');
  ok(ctl.limited === true && ctl.available === false, '모든 지면이 제한되면 광고 UI 전부 숨김');
  ok(ctl.canShow('revive') === false && ctl.canShow('gold2x') === false, '부활·골드 버튼도 숨김 판정');
  ok(changes > 0, `제한 사실을 UI 에 알림 (${changes}회)`);
  const blocked = await ctl.showRewarded('gold2x');
  ok(blocked.status === 'unsupported' && blocked.reason === 'limited', '1005 이후에는 광고를 요청하지 않음');
}

/* -------------------------------- 4. load wait: 20초 · 실패 후 재요청 · 사유 -- */

function adWithLoad(loadFn, { loadTimeoutMs = 200 } = {}) {
  const ad = new TossRewardedAds('test-ad-group', 'gacha', { loadTimeoutMs });
  ad.loadFn = Object.assign(loadFn, { isSupported: () => true });
  ad.showFn = Object.assign(
    (params) => {
      setTimeout(() => {
        for (const ev of [{ type: 'show' }, { type: 'userEarnedReward' }, { type: 'dismissed' }]) params.onEvent(ev);
      }, 0);
      return () => {};
    },
    { isSupported: () => true }
  );
  ad.supported = true;
  return ad;
}

{
  // the old 4s cut-off failed every slow fill; a failed preload must be retried
  const ad = new TossRewardedAds('test-ad-group');
  ok(ad.loadTimeoutMs === 20000, `인스턴스 기본 대기시간 20초 (${ad.loadTimeoutMs}ms)`);

  let loads = 0;
  const retried = adWithLoad((params) => {
    loads++;
    setTimeout(() => {
      if (loads === 1) params.onError(Object.assign(new Error('no fill'), { code: 1003 }));
      else params.onEvent({ type: 'loaded' });
    }, 0);
    return () => {};
  });
  retried.preload();
  await tick();
  const loadsAfterFail = loads;
  ok(retried.loaded === false && retried.loading === false, '1003 으로 실패한 선로딩은 로드 상태를 비운다');
  const out = await retried.showRewarded();
  ok(loads > loadsAfterFail, `선로딩이 실패했어도 버튼 클릭이 새 로드를 건다 (${loadsAfterFail} → ${loads}회)`);
  ok(out.status === 'rewarded', `재요청이 성공하면 광고가 뜬다 (${out.status})`);
}

{
  // a load that never answers resolves with reason 'timeout', not a silent failure
  const ad = adWithLoad(() => () => {}, { loadTimeoutMs: 60 });
  const started = Date.now();
  const out = await ad.showRewarded();
  const waited = Date.now() - started;
  ok(out.status === 'failed' && out.reason === 'timeout', `응답 없는 로드는 timeout 으로 실패 (${out.status}/${out.reason})`);
  ok(waited >= 55, `설정한 대기시간만큼 기다린다 (${waited}ms)`);
  ok(ad.limited === false && ad.showing === false, 'timeout 은 지면 제한도, 표시 중 상태도 아니다');
}

{
  // 1003 keeps its own reason so the UI can say (1003) instead of (timeout)
  const ad = adWithLoad((params) => {
    setTimeout(() => params.onError(Object.assign(new Error('no fill'), { code: 1003 })), 0);
    return () => {};
  });
  const out = await ad.showRewarded();
  ok(out.status === 'failed' && out.reason === 'no_fill' && out.code === 1003,
    `1003 → failed/no_fill + 코드 전달 (${out.status}/${out.reason}/${out.code})`);
}

{
  // a request stuck well past the timeout is replaced instead of waited on forever
  let loads = 0;
  const ad = adWithLoad((params) => {
    loads++;
    setTimeout(() => params.onEvent({ type: 'loaded' }), 0);
    return () => {};
  });
  ad.loading = true;
  ad._loadStartedAt = Date.now() - 60000;
  const out = await ad.showRewarded();
  ok(loads >= 1 && out.status === 'rewarded', `멈춘 로드 요청은 버리고 새로 건다 (load ${loads}회 · ${out.status})`);
}

{
  // the controller keeps the last failure (placement + reason) for the debug state
  const ctl = new TossAdController({ gacha: 'g', revive: 'r', gold2x: 'x' }, { loadTimeoutMs: 30 });
  const slot = ctl.slots.revive;
  slot.loadFn = Object.assign(() => () => {}, { isSupported: () => true });
  slot.showFn = Object.assign(() => () => {}, { isSupported: () => true });
  slot.supported = true;
  ctl.supported = true;
  ctl.initialized = true;
  const out = await ctl.showRewarded('revive');
  ok(out.status === 'failed' && out.reason === 'timeout', `컨트롤러 경유 timeout (${out.status}/${out.reason})`);
  ok(ctl.lastOutcome?.placement === 'revive' && ctl.lastOutcome?.reason === 'timeout', '마지막 실패 지면·사유를 상태로 남긴다');
}

console.log('\n============================');
console.log(failed ? `FAILED (${failed})` : 'ADS CHECKS PASSED');
process.exit(failed ? 1 : 0);
