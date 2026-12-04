/**
 * Close-up captures of the 3D dragon for the belly-panel fix, in the real game
 * arena (same terrain, lights, top-down camera).
 *
 *   node test/belly-fix/capture.mjs <distDir> <outDir> <poseSign:after|before> [elements]
 *
 * Nothing in src/ is touched: build a throwaway dist from the source variant.
 */
import { chromium } from 'playwright';
import { mkdir, writeFile } from 'node:fs/promises';
import { startServer } from '../../tools/server.mjs';

const distDir = process.argv[2];
const outDir = process.argv[3];
const pose = process.argv[4] || 'after';
const only = process.argv[5] ? process.argv[5].split(',').map((s) => s.trim()) : null;

const ELEMENTS = {
  diamond: ['diamond', 'prism'],
  fire: ['fire', 'magma'],
  white: ['white', 'ivory'],
};

const ZOOMS = {
  quarter: { camOffset: [4.2, 4.6, 7.2] },
  front: { camOffset: [0.6, 3.4, 8.6] },
  top: { camOffset: [0.01, 9.2, 2.2] },
  close: { zoom: 0.3 },
};

await mkdir(outDir, { recursive: true });
const { server, url } = await startServer(distDir, 0);
let n = 0;

for (const element of Object.keys(ELEMENTS)) {
  if (only && !only.includes(element)) continue;
  const part = ELEMENTS[element][1];
  const egg = ELEMENTS[element][0];
  const browser = await chromium.launch();
  const ctx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
    locale: 'ko-KR',
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  try {
    await page.goto(url, { waitUntil: 'networkidle' });
    await page.waitForFunction(() => window.__dragonSurvivor?.ready === true, null, { timeout: 40000 });
    await page.evaluate(({ part, egg }) => {
      const A = window.__dragonSurvivor;
      const d = A.meta.addDragon({
        egg,
        parts: { body: part, wings: part, horns: part, eyes: part, acc: part, bg: part },
        rarity: 'epic',
        affinity: 1,
      });
      A.equipDragon(d.id);
    }, { part, egg });
    await page.evaluate(() => window.__dragonSurvivor.startBattle());
    await page.waitForFunction(() => window.__dragonSurvivor.state().battle?.time > 0.2, null, { timeout: 20000 });
    await page.waitForTimeout(300);
    await page.evaluate((pose) => {
      const a = window.__dragonSurvivor.arena;
      a.paused = true;
      const body = a.hero3d.bodyG;
      body.position.y = 0;
      body.rotation.set(0, 0, 0);
      a.hero3d.group.position.set(0, 0, 0);
      a.hero3d.group.rotation.y = 0;
      const wings = body.children.filter(
        (c) => c.isGroup && c.children.length === 1 && c.children[0].isGroup && c.position.y > 0.9
      );
      const L = wings.find((w) => w.position.x < 0);
      const R = wings.find((w) => w.position.x > 0);
      if (!L || !R) return;
      const s = pose === 'after' ? 1 : -1;
      L.rotation.set(-0.26, -0.17 * s, -0.34 * s);
      R.rotation.set(-0.26, 0.17 * s, 0.34 * s);
    }, pose);

    const canvas = page.locator('#arena');
    for (const [name, zoom] of Object.entries(ZOOMS)) {
      await page.evaluate((z) => {
        const a = window.__dragonSurvivor.arena;
        if (z.camOffset) {
          a.camOffset.set(...z.camOffset);
          a.placeCamera();
        } else {
          a.camZoom = z.zoom;
          a.resize();
          a.placeCamera();
        }
      }, zoom);
      await page.waitForTimeout(450);
      const bbox = await page.evaluate(() => {
        const a = window.__dragonSurvivor.arena;
        const cam = a.camera;
        const group = a.hero3d.group;
        const v = a.heroShadow.position.clone();
        let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
        group.updateWorldMatrix(true, true);
        group.traverse((o) => {
          if (!o.isMesh || !o.geometry) return;
          const g = o.geometry;
          if (!g.boundingBox) g.computeBoundingBox();
          const bb = g.boundingBox;
          for (let i = 0; i < 8; i++) {
            v.set(i & 1 ? bb.max.x : bb.min.x, i & 2 ? bb.max.y : bb.min.y, i & 4 ? bb.max.z : bb.min.z);
            v.applyMatrix4(o.matrixWorld);
            v.project(cam);
            const x = (v.x * 0.5 + 0.5) * a.vw;
            const y = (-v.y * 0.5 + 0.5) * a.vh;
            if (x < minX) minX = x;
            if (x > maxX) maxX = x;
            if (y < minY) minY = y;
            if (y > maxY) maxY = y;
          }
        });
        return { x: minX, y: minY, w: maxX - minX, h: maxY - minY, vw: a.vw, vh: a.vh };
      });
      const path = `${outDir}/${element}-${name}.png`;
      await canvas.screenshot({ path });
      await writeFile(path.replace(/\.png$/, '.json'), JSON.stringify(bbox));
      n++;
      console.log(`  ${element}-${name}: box ${Math.round(bbox.x)},${Math.round(bbox.y)} ${Math.round(bbox.w)}x${Math.round(bbox.h)}`);
    }
    console.log(`${element}: ok${errors.length ? ` ERR ${errors[0]}` : ''}`);
  } catch (e) {
    console.log(`${element}: FAILED ${e.message.split('\n')[0]}`);
  } finally {
    await ctx.close().catch(() => {});
    await browser.close().catch(() => {});
    await new Promise((r) => setTimeout(r, 250));
  }
}
server.close();
console.log(`\n${n} shots → ${outDir}`);
