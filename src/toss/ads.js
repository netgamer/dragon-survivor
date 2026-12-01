/**
 * Apps in Toss In-App Ad 2.0 ver2 — rewarded full-screen ads.
 *
 * `loadFullScreenAd` / `showFullScreenAd` from `@apps-in-toss/web-framework`
 * only work inside the Toss app WebView. On a plain browser (the GitHub Pages
 * build) the bridge is absent, so `isSupported()` throws / returns false; every
 * call here is therefore guarded and simply reports "unavailable" instead of
 * throwing, which keeps the regular web build clean.
 *
 * Flow required by the Apps in Toss game release checklist:
 *   load -> show -> next load, audio paused for the whole ad, and a reward is
 *   granted ONLY on the `userEarnedReward` event.
 *
 * Console setup: create a rewarded ad group in Apps in Toss Console and pass its
 * id as VITE_AIT_REWARDED_AD_ID at build time. Until then the test id below is
 * used (it serves test ads only).
 */

const TEST_REWARDED_AD_ID = 'ait-ad-test-rewarded-id';
const LOAD_TIMEOUT_MS = 4000;
/** Safety net: a reward event without a following `dismissed` still resolves. */
const REWARD_CLOSE_TIMEOUT_MS = 30000;

const env = (import.meta && import.meta.env) || {};

/** Ad group id — swap the test id for the console id via env, nothing else. */
export const REWARDED_AD_GROUP_ID = String(env.VITE_AIT_REWARDED_AD_ID || '').trim() || TEST_REWARDED_AD_ID;

/** `isSupported()` reads a host-injected constant and throws on a plain page. */
function safeSupported(fn) {
  try {
    return !!(fn && typeof fn.isSupported === 'function' && fn.isSupported() === true);
  } catch (_) {
    return false;
  }
}

/** Same signal the SDK itself uses to recognise the Toss app WebView. */
function inTossWebView() {
  try {
    return typeof window !== 'undefined' && window.ReactNativeWebView != null;
  } catch (_) {
    return false;
  }
}

export class TossRewardedAds {
  constructor(adGroupId = REWARDED_AD_GROUP_ID) {
    this.adGroupId = adGroupId;
    this.sdk = null;
    this.loadFn = null;
    this.showFn = null;
    this.supported = false;
    this.loaded = false;
    this.loading = false;
    this.showing = false;
    this.lastError = null;
    this.hooks = { onStart: null, onEnd: null };
    this._inAd = false;
    this._initPromise = null;
    this._cleanupLoad = null;
    this._loadWaiters = [];
  }

  /**
   * Probe the environment once and preload the first ad.
   * `hooks.onStart` runs right before an ad is displayed, `hooks.onEnd` after it
   * closes — that is where game audio is muted and restored.
   */
  init(hooks = {}) {
    this.hooks = { onStart: hooks.onStart || null, onEnd: hooks.onEnd || null };
    if (this._initPromise) return this._initPromise;
    this._initPromise = (async () => {
      // Outside the Toss app there is no bridge: skip the SDK download entirely
      // and stay in the "ads unavailable" state.
      if (!inTossWebView()) {
        this.supported = false;
        return false;
      }
      try {
        this.sdk = await import('@apps-in-toss/web-framework');
      } catch (_) {
        this.sdk = null;
      }
      this.loadFn = this.sdk?.loadFullScreenAd || null;
      this.showFn = this.sdk?.showFullScreenAd || null;
      this.supported = safeSupported(this.loadFn) && safeSupported(this.showFn);
      if (this.supported) this.preload();
      return this.supported;
    })();
    return this._initPromise;
  }

  /** Resolves true when this environment can show rewarded ads. */
  ready() {
    return this._initPromise || this.init();
  }

  /** Preload an ad so the next `show` can appear without a delay. */
  preload() {
    if (!this.supported || this.loading || this.loaded) return;
    this.loading = true;
    try {
      this._dropLoadListener();
      this._cleanupLoad =
        this.loadFn({
          options: { adGroupId: this.adGroupId },
          onEvent: (event) => {
            if (event?.type !== 'loaded') return;
            this.loaded = true;
            this.loading = false;
            this._flushLoadWaiters(true);
          },
          onError: (error) => {
            this.lastError = error;
            this.loading = false;
            this.loaded = false;
            this._flushLoadWaiters(false);
          },
        }) || null;
    } catch (error) {
      this.lastError = error;
      this.loading = false;
      this.loaded = false;
      this._flushLoadWaiters(false);
    }
  }

  /** Show a rewarded ad. Resolves with one of:
   *  `rewarded` (userEarnedReward seen), `dismissed` (closed early, no reward),
   *  `failed`, or `unsupported`. Never throws.
   */
  async showRewarded() {
    if (!this.supported) {
      if (!this._initPromise) await this.init();
      if (!this.supported) return { status: 'unsupported' };
    }
    if (this.showing) return { status: 'failed', reason: 'busy' };

    if (!this.loaded) {
      this.preload();
      await this._waitForLoad(LOAD_TIMEOUT_MS);
    }
    if (!this.loaded) return { status: 'failed', reason: 'not_loaded' };

    this.showing = true;
    return new Promise((resolve) => {
      let settled = false;
      let rewarded = false;
      let cleanup = null;
      let guard = 0;

      const ended = (status, reason) => {
        if (settled) return;
        settled = true;
        clearTimeout(guard);
        this.showing = false;
        this.loaded = false; // a shown ad can never be shown again
        try {
          cleanup?.();
        } catch (_) {
          /* bridge already gone */
        }
        this._notifyEnd();
        this.preload(); // load -> show -> next load
        resolve(reason ? { status, reason } : { status });
      };

      // silence audio/sfx before the ad covers the screen
      this._notifyStart();
      try {
        cleanup =
          this.showFn({
            options: { adGroupId: this.adGroupId },
            onEvent: (event) => {
              switch (event?.type) {
                case 'show':
                  this._notifyStart(); // idempotent, keeps audio down if it resumed
                  break;
                case 'userEarnedReward':
                  // reward is granted only here — never on `dismissed` alone
                  rewarded = true;
                  clearTimeout(guard);
                  guard = setTimeout(() => ended('rewarded', 'reward_timeout'), REWARD_CLOSE_TIMEOUT_MS);
                  break;
                case 'dismissed':
                  ended(rewarded ? 'rewarded' : 'dismissed');
                  break;
                case 'failedToShow':
                  ended('failed', 'failed_to_show');
                  break;
                default:
                  break;
              }
            },
            onError: (error) => {
              this.lastError = error;
              ended('failed', 'error');
            },
          }) || null;
      } catch (error) {
        this.lastError = error;
        ended('failed', 'error');
      }
    });
  }

  /* ------------------------------------------------------------ internals -- */

  _notifyStart() {
    if (this._inAd) return;
    this._inAd = true;
    try {
      this.hooks.onStart?.();
    } catch (_) {
      /* hook must never break the ad flow */
    }
  }

  _notifyEnd() {
    if (!this._inAd) return;
    this._inAd = false;
    try {
      this.hooks.onEnd?.();
    } catch (_) {
      /* hook must never break the ad flow */
    }
  }

  _dropLoadListener() {
    try {
      this._cleanupLoad?.();
    } catch (_) {
      /* ignore */
    }
    this._cleanupLoad = null;
  }

  _waitForLoad(timeoutMs) {
    if (this.loaded) return Promise.resolve(true);
    return new Promise((resolve) => {
      const waiter = (okLoaded) => {
        clearTimeout(timer);
        this._loadWaiters = this._loadWaiters.filter((w) => w !== waiter);
        resolve(okLoaded);
      };
      const timer = setTimeout(() => waiter(false), timeoutMs);
      this._loadWaiters.push(waiter);
    });
  }

  _flushLoadWaiters(okLoaded) {
    const waiters = this._loadWaiters;
    this._loadWaiters = [];
    for (const w of waiters) w(okLoaded);
  }
}

export const ads = new TossRewardedAds();
export default ads;