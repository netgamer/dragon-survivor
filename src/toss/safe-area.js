/**
 * Apps in Toss safe area.
 *
 * Inside the Toss app the game is drawn edge-to-edge under the native status
 * bar and the floating `⋯ / ✕` capsule at the top-right. Both overlap the top
 * of the HUD (HP / XP bars, level badge, timer chips), so we reserve room for
 * them:
 *
 *   - `SafeArea.get()` gives the real insets of the current device,
 *   - plus a fixed capsule reserve (`--capsule-top`) since the capsule is drawn
 *     by the host app, not part of the webview's insets.
 *
 * In a normal browser nothing is touched: `env(safe-area-inset-*)` keeps
 * working through the CSS fallbacks.
 */

const CAPSULE_TOP = 52; // status of the Toss capsule: 40px tall + 12px gap

function inTossWebView() {
  try {
    return typeof window !== 'undefined' && window.ReactNativeWebView != null;
  } catch (_) {
    return false;
  }
}

function applyInsets(insets) {
  if (!insets) return;
  const root = document.documentElement;
  const top = Number(insets.top) || 0;
  const bottom = Number(insets.bottom) || 0;
  const left = Number(insets.left) || 0;
  const right = Number(insets.right) || 0;
  root.style.setProperty('--safe-t', `${top}px`);
  root.style.setProperty('--safe-b', `${bottom}px`);
  root.style.setProperty('--safe-l', `${left}px`);
  root.style.setProperty('--safe-r', `${right}px`);
}

/** Mark the document and (when available) read the live insets. */
export async function initSafeArea() {
  const root = document.documentElement;
  if (!inTossWebView()) {
    root.style.setProperty('--capsule-top', '0px');
    return false;
  }
  root.classList.add('in-toss');
  root.style.setProperty('--capsule-top', `${CAPSULE_TOP}px`);
  try {
    const sdk = await import('@apps-in-toss/web-framework');
    const area = sdk.SafeArea || sdk.SafeAreaInsets;
    applyInsets(area?.get?.());
    area?.subscribe?.({ onEvent: applyInsets });
  } catch (_) {
    /* bridge missing: the fixed capsule reserve is still applied */
  }
  return true;
}
