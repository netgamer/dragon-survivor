import { chromium } from 'playwright';
import { startServer } from './server.mjs';

const { server, url } = await startServer('dist', 0);

const variants = [
  { name: 'default-540x960-dpr2', viewport: { width: 540, height: 960 }, dpr: 2, args: [] },
  { name: 'angle-swiftshader-dpr2', viewport: { width: 540, height: 960 }, dpr: 2, args: ['--use-angle=swiftshader', '--disable-gpu-sandbox', '--in-process-gpu'] },
  { name: 'default-390x844-dpr2', viewport: { width: 390, height: 844 }, dpr: 2, args: [] },
  { name: 'single-process-dpr2', viewport: { width: 540, height: 960 }, dpr: 2, args: ['--single-process', '--use-angle=swiftshader'] },
];

for (const v of variants) {
  const browser = await chromium.launch({ args: v.args });
  const ctx = await browser.newContext({
    viewport: v.viewport,
    deviceScaleFactor: v.dpr,
    isMobile: true,
    hasTouch: true,
    locale: 'ko-KR',
  });
  const page = await ctx.newPage();
  const logs = [];
  page.on('pageerror', (e) => logs.push('pageerror ' + e.message));
  page.on('crash', () => logs.push('CRASH event'));
  try {
    await page.goto(url, { waitUntil: 'networkidle', timeout: 30000 });
    const info = await page.evaluate(() => {
      const c = document.createElement('canvas');
      const gl = c.getContext('webgl2') || c.getContext('webgl');
      if (!gl) return { gl: false };
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      return { gl: true, renderer: ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER) };
    });
    logs.push('webgl ' + JSON.stringify(info));
    await page.evaluate(() => window.__dragonSurvivor?.startBattle?.());
    await page.waitForTimeout(3000);
    const st = await page.evaluate(() => ({ ok: !!window.__dragonSurvivor?.ready, battle: window.__dragonSurvivor?.state?.().battle?.time }));
    logs.push('state ' + JSON.stringify(st));
    await page.screenshot({ path: `/tmp/probe-${v.name}.png` });
    logs.push('screenshot ok');
  } catch (e) {
    logs.push('FAILED ' + e.message.split('\n')[0]);
  } finally {
    await browser.close().catch(() => {});
  }
  console.log(v.name, '->', logs.join(' | '));
}

server.close();
