/**
 * Rewarded-ad UI for the Apps in Toss build.
 *
 * The plain web build (GitHub Pages · Android store WebView) has no ad bridge,
 * so it must not carry any "광고 보고 …" buttons or copy. This module is
 * therefore loaded with a dynamic `import()` from `ensureAdUi()` in
 * `src/main.js`, only after `ads.init()` reports that the Toss bridge can
 * serve rewarded ads. A browser outside Toss never fetches this chunk and the
 * page HTML has no ad buttons, so the web build has no reward-ad UI at all.
 *
 * Inside Toss the three rewarded placements (see `src/toss/ads.js`):
 *   gacha  — 📺 광고 보고 무료 알 뽑기
 *   gold2x — 📺 광고 보고 골드 2배
 *   revive — 📺 광고 보고 부활 (1회)
 */

export const AD_COPY = {
  gacha: { label: '📺 광고 보고 무료 알 뽑기', sub: '광고를 끝까지 보면 1회 무료' },
  gold2x: { label: '📺 광고 보고 골드 2배', sub: '이번 판 골드를 한 번 더' },
  revive: { label: '📺 광고 보고 부활 (1회)', sub: '체력 가득 + 잠깐 무적' },
};

/** Shown on the pressed button while the ad loads (up to 20s). */
export const AD_LOADING = { label: '⏳ 광고 불러오는 중...', sub: '잠시만 기다려 주세요' };

/** Toast text for a rewarded-ad attempt that did not pay out. */
const AD_ACTION = { gacha: '무료 뽑기를', gold2x: '골드 2배를', revive: '부활을' };
export function adOutcomeText(out, placement) {
  if (out.status === 'unsupported') return '지금은 광고를 볼 수 없어요';
  if (out.status === 'failed') {
    const tag = { timeout: 'timeout', no_fill: '1003', limited: '1005' }[out.reason] || out.reason || 'error';
    return `광고를 불러오지 못했어요 · 잠시 후 다시 시도해 주세요 (${tag})`;
  }
  return `광고를 끝까지 봐야 ${AD_ACTION[placement] || '보상을'} 받을 수 있어요`;
}

/** Result screen copy for the gold 2× offer. */
export const goldButtonLabel = (reward) => `📺 광고 보고 골드 2배 (+${reward})`;
export const goldDoubledNote = (bonus) => `광고 보너스 +${bonus} 골드까지 받았어요 · 이 드래곤만 성장합니다`;
export const goldDoubledToast = (bonus) => `골드 2배! 💰 +${bonus}`;
export const reviveOfferNote = () => '광고를 끝까지 보면 그 자리에서 부활해 이번 판을 이어갈 수 있어요';
export const reviveSettledToast = () => '부활하지 못했지만 보상은 정산했어요';
export const reviveDoneToast = () => '부활했습니다! 잠시 무적이에요';

function makeAdButton(id, copy) {
  const btn = document.createElement('button');
  btn.className = 'btn btn-ad';
  btn.id = id;
  btn.type = 'button';
  btn.hidden = true;
  const label = document.createElement('span');
  label.className = 'btn-label';
  label.textContent = copy.label;
  const sub = document.createElement('span');
  sub.className = 'btn-sub';
  sub.textContent = copy.sub;
  btn.append(label, sub);
  return btn;
}

/**
 * Create the rewarded-ad buttons at the same spots the static markup used to
 * have them: the free gacha draw right under the gacha hint, and the gold 2× /
 * revive buttons above "다시 출격" in the result modal. All start hidden.
 */
export function mountAdButtons(doc = document) {
  const out = { adPull1: null, goldAdBtn: null, reviveAdBtn: null };
  const gachaHint = doc.getElementById('gachaHint');
  if (gachaHint) {
    out.adPull1 = makeAdButton('adPull1', AD_COPY.gacha);
    gachaHint.insertAdjacentElement('afterend', out.adPull1);
  }
  const againBtn = doc.getElementById('againBtn');
  if (againBtn) {
    out.goldAdBtn = makeAdButton('goldAdBtn', AD_COPY.gold2x);
    out.reviveAdBtn = makeAdButton('reviveAdBtn', AD_COPY.revive);
    againBtn.insertAdjacentElement('beforebegin', out.goldAdBtn);
    againBtn.insertAdjacentElement('beforebegin', out.reviveAdBtn);
  }
  return out;
}
