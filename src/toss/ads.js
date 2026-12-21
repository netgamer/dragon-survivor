/**
 * Apps in Toss In-App Ad 2.0 ver2 — rewarded full-screen ads.
 *
 * `loadFullScreenAd` / `showFullScreenAd` from `@apps-in-toss/web-framework`
 * only work inside the Toss app WebView. On a plain browser (the GitHub Pages
 * build / 원스토어 · 구글플레이 WebView) the bridge is absent, so `isSupported()`
 * throws / returns false; every call here is therefore guarded and simply
 * reports "unavailable" instead of throwing, which keeps the other builds clean.
 *
 * Flow required by the Apps in Toss game release checklist:
 *   load -> show -> next load, audio paused for the whole ad, and a reward is
 *   granted ONLY on the `userEarnedReward` event.
 *
 * One ad group per rewarded placement (the console prints the reward the player
 * is promised, so a group must not be shared by placements with different
 * rewards):
 *   gacha   — 광고 보고 무료 뽑기 1회      (보상: 젬 100)
 *   revive  — 패배 화면에서 광고 보고 부활 (보상: 부활 1회)
 *   gold2x  — 결과 화면에서 광고 보고 골드 2배 (보상: 골드 2배)
 *
 * Console setup: create each rewarded group and pass its id at build time as
 * VITE_AIT_GACHA_AD_ID / VITE_AIT_REVIVE_AD_ID / VITE_AIT_GOLD2X_AD_ID. Until
 * then the test id below is used (it serves test ads only).
 *
 * Error policy (Apps in Toss docs):
 *   1003 — 광고 재고 없음: temporary, retry later, keep the UI as is.
 *   1005 — 광고 제한 지면(운영 자격 미달): hide every ad button, stop asking.
 */

const TEST_REWARDED_AD_ID = 'ait-ad-test-rewarded-id';
/**
 * Google AdMob through the Apps in Toss hybrid mediation usually needs 5–20s
 * (up to 60s) to fill a rewarded slot. A shorter wait turns a slow-but-live ad
 * into a hard `not_loaded` failure, which is exactly what players saw when the
 * button answered "광고를 불러오지 못했어요" after 4 seconds.
 */
const LOAD_TIMEOUT_MS = 20000;
export const AD_LOAD_TIMEOUT_MS = LOAD_TIMEOUT_MS;
/** Safety net: a reward event without a following `dismissed` still resolves. */
const REWARD_CLOSE_TIMEOUT_MS = 30000;
/** 1005: the app is not allowed to serve ads on this placement right now. */
export const AD_ERROR_LIMITED_PLACEMENT = 1005;
/** 1003: no ad inventory for now — retry later. */
export const AD_ERROR_NO_FILL = 1003;

const env = (import.meta && import.meta.env) || {};
const envId = (key) => String(env[key] || '').trim();

/** Free gacha draw (the original group, kept as the default placement). */
export const REWARDED_AD_GROUP_ID = envId('VITE_AIT_GACHA_AD_ID') || envId('VITE_AIT_REWARDED_AD_ID') || TEST_REWARDED_AD_ID;

/** Placement → ad group id. Each console group promises its own reward. */
export const AD_GROUP_IDS = {
  gacha: REWARDED_AD_GROUP_ID,
  revive: envId('VITE_AIT_REVIVE_AD_ID') || TEST_REWARDED_AD_ID,
  gold2x: envId('VITE_AIT_GOLD2X_AD_ID') || TEST_REWARDED_AD_ID,
};

/** Pull the numeric error code the bridge reports, whatever its shape. */
export function adErrorCode(error) {
  if (!error || typeof error !== 'object') return null;
  const raw = error.code ?? error.errorCode ?? error.data?.code ?? error.error?.code ?? error.cause?.code;
  const n = Number(raw);
  return Number.isFinite(n) ? n : null;
}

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

/** One ad group: preload → show → preload, reward only on `userEarnedReward`. */
export class TossRewardedAds {
  constructor(adGroupId = REWARDED_AD_GROUP_ID, placement = 'gacha', options = {}) {
    this.adGroupId = adGroupId;
    this.placement = placement;
    const asked = Number(options.loadTimeoutMs);
    this.loadTimeoutMs = Number.isFinite(asked) && asked > 0 ? asked : LOAD_TIMEOUT_MS;
    this.sdk = null;
    this.loadFn = null;
    this.showFn = null;
    this.supported = false;
    this.limited = false;
    this.loaded = false;
    this.loading = false;
    this.showing = false;
    this.lastError = null;
    /** Error of the most recent `loadFullScreenAd` attempt only (reset per load). */
    this.lastLoadError = null;
    this.hooks = { onStart: null, onEnd: null, onLimited: null };
    this._inAd = false;
    this._initPromise = null;
    this._cleanupLoad = null;
    this._loadStartedAt = 0;
    this._loadWaiters = [];
  }

  /**
   * Probe the environment once and preload the first ad.
   * `hooks.onStart` runs right before an ad is displayed, `hooks.onEnd` after it
   * closes — that is where game audio is muted and restored.
   */
  init(hooks = {}) {
    this.hooks = {
      onStart: hooks.onStart || null,
      onEnd: hooks.onEnd || null,
      onLimited: hooks.onLimited || null,
    };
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

  /** Mark this placement as blocked by ad policy (error 1005). */
  block(reason = 'limited') {
    if (this.limited) return;
    this.limited = true;
    this.loaded = false;
    this.loading = false;
    this._dropLoadListener();
    try {
      this.hooks.onLimited?.(reason);
    } catch (_) {
      /* hook must never break the ad flow */
    }
  }

  /**
   * Preload an ad so the next `show` can appear without a delay.
   *
   * A failed preload (1003 no-fill, a bridge error) clears `loading`, so the
   * next click starts a fresh request instead of waiting on a dead one. An
   * attempt that has been in flight past the timeout is treated as dead too.
   */
  preload() {
    if (!this.supported || this.limited || this.loaded) return;
    const stale = this.loading && Date.now() - this._loadStartedAt > this.loadTimeoutMs;
    if (this.loading && !stale) return;
    this.loading = true;
    this._loadStartedAt = Date.now();
    this.lastLoadError = null;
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
            this.lastLoadError = error;
            this.loading = false;
            this.loaded = false;
            if (adErrorCode(error) === AD_ERROR_LIMITED_PLACEMENT) this.block('load_1005');
            this._flushLoadWaiters(false);
          },
        }) || null;
    } catch (error) {
      this.lastError = error;
      this.lastLoadError = error;
      this.loading = false;
      this.loaded = false;
      if (adErrorCode(error) === AD_ERROR_LIMITED_PLACEMENT) this.block('load_1005');
      this._flushLoadWaiters(false);
    }
  }

  /** Why the last load did not finish, in a short form the UI can print. */
  loadFailureReason() {
    const code = adErrorCode(this.lastLoadError);
    if (code === AD_ERROR_NO_FILL) return 'no_fill';
    if (code === AD_ERROR_LIMITED_PLACEMENT) return 'limited';
    if (code != null) return `code_${code}`;
    return this.lastLoadError ? 'load_error' : 'timeout';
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
    if (this.limited) return { status: 'unsupported', reason: 'limited' };
    if (this.showing) return { status: 'failed', reason: 'busy' };

    if (!this.loaded) {
      // Kick a fresh request unless one is genuinely in flight: a preload that
      // already failed (1003 등) must not make this click fail immediately.
      this.preload();
      await this._waitForLoad(this.loadTimeoutMs);
    }
    if (!this.loaded) {
      const code = adErrorCode(this.lastLoadError);
      const out = { status: 'failed', reason: this.loadFailureReason() };
      if (code != null) out.code = code;
      try {
        console.warn(`[ads] ${this.placement} ad load failed (${out.reason})`);
      } catch (_) {
        /* no console in some webviews */
      }
      return out;
    }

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
              if (adErrorCode(error) === AD_ERROR_LIMITED_PLACEMENT) this.block('show_1005');
              ended('failed', 'error');
            },
          }) || null;
      } catch (error) {
        this.lastError = error;
        if (adErrorCode(error) === AD_ERROR_LIMITED_PLACEMENT) this.block('show_1005');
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

/**
 * The game's ad surface: one slot per placement, one shared support probe, and
 * a single `onChange` hook so the UI can hide every ad button at once.
 */
export class TossAdController {
  constructor(groupIds = AD_GROUP_IDS, options = {}) {
    this.groupIds = { ...groupIds };
    this.slots = {};
    /** Last `showRewarded` result, with its placement — handy for debugging. */
    this.lastOutcome = null;
    for (const [placement, id] of Object.entries(this.groupIds)) {
      this.slots[placement] = new TossRewardedAds(id, placement, options);
    }
    this.supported = false;
    this.initialized = false;
    this.onChange = null;
    this._initPromise = null;
  }

  /** Ad group id of a placement (`gacha` by default, for older call sites). */
  get adGroupId() {
    return this.groupIds.gacha;
  }

  /** True when no placement can serve ads (all reported 1005). */
  get limited() {
    const slots = Object.values(this.slots);
    return slots.length > 0 && slots.every((s) => s.limited);
  }

  /** True when at least one placement can still serve ads. */
  get available() {
    return this.supported && Object.values(this.slots).some((s) => !s.limited);
  }

  canShow(placement) {
    const slot = this.slots[placement];
    return !!(slot && this.supported && !slot.limited);
  }

  init(hooks = {}) {
    if (this._initPromise) return this._initPromise;
    this._initPromise = (async () => {
      if (!inTossWebView()) {
        this.supported = false;
        this.initialized = true;
        this._changed();
        return false;
      }
      // Probe once with the gacha slot, then hand the result to the rest.
      const probe = this.slots.gacha || Object.values(this.slots)[0];
      if (!probe) {
        this.supported = false;
        this._changed();
        return false;
      }
      const sdkHooks = {
        onStart: hooks.onStart,
        onEnd: hooks.onEnd,
        onLimited: () => this._changed(),
      };
      const ok = await probe.init(sdkHooks);
      this.supported = !!ok;
      for (const slot of Object.values(this.slots)) {
        if (slot === probe) continue;
        slot.sdk = probe.sdk;
        slot.loadFn = probe.loadFn;
        slot.showFn = probe.showFn;
        slot.supported = this.supported;
        slot.hooks = sdkHooks;
        if (this.supported) slot.preload();
      }
      this.initialized = true;
      this._changed();
      return this.supported;
    })();
    return this._initPromise;
  }

  /** Keep the audio hooks on every slot (they are shared). */
  setHooks(hooks = {}) {
    for (const slot of Object.values(this.slots)) {
      slot.hooks = {
        ...slot.hooks,
        onStart: hooks.onStart || slot.hooks.onStart,
        onEnd: hooks.onEnd || slot.hooks.onEnd,
        onLimited: () => this._changed(),
      };
    }
  }

  /** Preload one placement, or every placement when none is named. */
  preload(placement) {
    if (placement) {
      this.slots[placement]?.preload();
      return;
    }
    for (const slot of Object.values(this.slots)) slot.preload();
  }

  /** Show the rewarded ad of a placement. Never throws. */
  async showRewarded(placement = 'gacha') {
    const slot = this.slots[placement];
    if (!slot) return { status: 'unsupported', reason: 'unknown_placement' };
    if (!this.initialized) await this.init();
    if (!this.supported) return { status: 'unsupported' };
    if (slot.limited) return { status: 'unsupported', reason: 'limited' };
    const out = await slot.showRewarded();
    this.lastOutcome = { placement, ...out };
    if (slot.limited) this._changed();
    return out;
  }

  _changed() {
    try {
      this.onChange?.();
    } catch (_) {
      /* UI hook must never break the ad flow */
    }
  }
}

export const ads = new TossAdController();
export default ads;
