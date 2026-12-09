/**
 * 파츠 2D 텍스처 테스트 페이지 캡처 (Vite dev 서버 사용 — 게임 빌드/배포는 건드리지 않음).
 * 실행: node tools/dragon-2d-shots.mjs
 */
import { chromium } from 'playwright';
import { spawn } from 'node:child_process';
import path from 'node:path';
import fs from 'node:fs/promises';

const ROOT = path.resolve(import.meta.dirname, '..');
const OUT = path.join(ROOT, 'shots', 'dragon2d');
const PORT = 4271;
await fs.mkdir(OUT, { recursive: true });

const vite = spawn(path.join(ROOT, 'node_modules', '.bin', 'vite'), ['--port', String(PORT), '--strictPort', '--host', '127.0.0.1'], {
  cwd: ROOT,
  stdio: ['ignore', 'pipe', 'pipe'],
});
const base = `http://127.0.0.1:${PORT}/`;
await new Promise((resolve, reject) => {
  const t = setTimeout(() => reject(new Error('vite start timeout')), 25000);
  vite.stdout.on('data', (d) => {
    if (String(d).includes('Local:')) { clearTimeout(t); setTimeout(resolve, 600); }
  });
  vite.stderr.on('data', (d) => process.stderr.write(d));
});

const errors = [];

async function shot({ file, w, h, mode, variant = 'diamond', dpr = 2, wait = 900, act }) {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({
    viewport: { width: w, height: h },
    deviceScaleFactor: dpr,
    isMobile: mode === 'compare',
    hasTouch: false,
    locale: 'ko-KR',
  });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(`${file}: ${e.message}`));
  page.on('console', (m) => m.type() === 'error' && errors.push(`${file}: ${m.text()}`));
  try {
    await page.goto(`${base}test/dragon-parts-2d/index.html?mode=${mode}&variant=${variant}&note=${mode === 'compare' ? 1 : 0}&labels=${mode === 'compare' ? 1 : 0}`, { waitUntil: 'networkidle' });
    await page.waitForFunction(() => window.__ready === true, null, { timeout: 40000 });
    await page.waitForTimeout(wait);
    if (act) await act(page);
    await page.screenshot({ path: path.join(OUT, file) });
    console.log('ok', file);
  } catch (e) {
    console.log('FAILED', file, e.message.split('\n')[0]);
  } finally {
    await browser.close().catch(() => {});
    await new Promise((r) => setTimeout(r, 250));
  }
}

await shot({ file: 'compare-phone.png', w: 390, h: 844, mode: 'compare' });
await shot({ file: 'compare-phone-fire.png', w: 390, h: 844, mode: 'compare', variant: 'fire' });
await shot({ file: 'compare-wide.png', w: 980, h: 620, mode: 'compare' });
await shot({ file: 'zoom-both.png', w: 1000, h: 1000, mode: 'zoom' });
await shot({ file: 'solo-3d.png', w: 640, h: 640, mode: 'solo3d' });
await shot({ file: 'solo-2d.png', w: 640, h: 640, mode: 'solo2d' });
await shot({ file: 'solo-2d-fire.png', w: 640, h: 640, mode: 'solo2d', variant: 'fire' });

// wing-flap frames (solo 2D)
{
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 520, height: 520 }, deviceScaleFactor: 2 });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(`anim: ${e.message}`));
  try {
    await page.goto(`${base}test/dragon-parts-2d/index.html?mode=solo2d`, { waitUntil: 'networkidle' });
    await page.waitForFunction(() => window.__ready === true, null, { timeout: 40000 });
    for (let i = 0; i < 8; i++) {
      await page.evaluate((tv) => window.__dragonTest.setTime(tv), 2.4 + i * 0.24);
      await page.waitForTimeout(160);
      await page.screenshot({ path: path.join(OUT, `anim-${i}.png`) });
    }
    console.log('ok anim frames');
  } catch (e) {
    console.log('FAILED anim', e.message.split('\n')[0]);
  } finally {
    await browser.close().catch(() => {});
  }
}

vite.kill('SIGTERM');
console.log(errors.length ? `ERRORS:\n${errors.slice(0, 10).join('\n')}` : 'no page errors');
