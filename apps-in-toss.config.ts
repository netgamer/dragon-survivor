import { defineConfig } from '@apps-in-toss/web-framework/config';

// Apps in Toss (앱인토스) mini-app config — SDK 3.x.
// `appName` must match the app registered in Apps in Toss Console.
// `ait build` packs `webBundleDir` into `dragon-survivor.ait`.
export default defineConfig({
  appName: 'dragon-survivor',
  // game-friendly WebView: no rubber-band scroll, no pull-to-refresh,
  // no overscroll glow and no swipe-back gesture stealing drags.
  webView: {
    bounces: false,
    pullToRefreshEnabled: false,
    overScrollMode: 'never',
    allowsBackForwardNavigationGestures: false,
  },
  permissions: [],
  webBundleDir: 'dist',
});
