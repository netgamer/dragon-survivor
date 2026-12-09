/**
 * Procedural canvas textures for the arena.
 *
 * Everything here is painted once at boot on a 2D canvas and uploaded as a
 * CanvasTexture — no image files, no per-frame canvas work, so the mobile
 * renderer only ever samples a handful of small textures.
 */
import * as THREE from 'three';

const TAU = Math.PI * 2;

function makeCanvas(w, h = w) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

/** Draw a shape at every wrapped position so the tile has no visible seam. */
function wrapped(S, px, py, reach, paint) {
  for (let dx = -1; dx <= 1; dx++) {
    for (let dy = -1; dy <= 1; dy++) {
      const qx = px + dx * S;
      const qy = py + dy * S;
      if (qx < -reach || qx > S + reach || qy < -reach || qy > S + reach) continue;
      paint(qx, qy);
    }
  }
}

function toTexture(canvas, aniso = 4, srgb = true) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = aniso;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  return tex;
}

/* ------------------------------------------------------------ stone floor -- */

/**
 * Dark ancient flagstone floor: 4×4 worn slabs with bevels, grout, hairline
 * cracks, moss patina and faint engraved runes. Kept low-contrast so monsters
 * and projectiles stay the brightest thing on screen.
 */
export function groundTextures(aniso = 4) {
  const S = 1024;
  const c = makeCanvas(S);
  const x = c.getContext('2d');
  const rnd = (a, b) => a + Math.random() * (b - a);

  // grout under the stones: dark, but not black, so the joints stay soft
  x.fillStyle = '#141418';
  x.fillRect(0, 0, S, S);

  // broad mineral blotches under the stones (wrapped, very low alpha)
  for (let i = 0; i < 26; i++) {
    const r = 90 + Math.random() * 240;
    const px = Math.random() * S;
    const py = Math.random() * S;
    const tint = i % 3 === 0 ? '96,76,152' : i % 3 === 1 ? '44,62,84' : '22,16,44';
    wrapped(S, px, py, r, (qx, qy) => {
      const g = x.createRadialGradient(qx, qy, 0, qx, qy, r);
      g.addColorStop(0, `rgba(${tint},0.12)`);
      g.addColorStop(1, `rgba(${tint},0)`);
      x.fillStyle = g;
      x.beginPath();
      x.arc(qx, qy, r, 0, TAU);
      x.fill();
    });
  }

  /* -------------------------------------------------- irregular flagstones --
   * Staggered rows of hand-cut stone: every plate gets its own tone, jittered
   * corners and a lit top-left / dropped bottom-right bevel, so the floor reads
   * as an old ruin instead of a printed grid.
   */
  const N = 7;
  const cell = S / N;
  // one jitter per lattice corner, reused through the modulo so the tile wraps
  const jitterX = [];
  const jitterY = [];
  for (let i = 0; i < N; i++) {
    jitterX[i] = [];
    jitterY[i] = [];
    for (let j = 0; j < N; j++) {
      jitterX[i][j] = rnd(-0.24, 0.24) * cell;
      jitterY[i][j] = rnd(-0.24, 0.24) * cell;
    }
  }
  const corners = (i, j) => {
    const ci = i % N;
    const cj = j % N;
    return [i * cell + jitterX[ci][cj], j * cell + jitterY[ci][cj]];
  };

  /* Every stone is rolled once into a record. Both wrapped copies are painted
   * from the same record, so grain, cracks and bevels match across the tile
   * edge — otherwise the seam shows as a line of mismatched detail. */
  const stones = [];
  for (let i = 0; i < N; i++) {
    for (let j = 0; j < N; j++) {
      const quad = [corners(i, j), corners(i + 1, j), corners(i + 1, j + 1), corners(i, j + 1)];
      const roll = Math.random();
      const tone = roll < 0.04 ? 3 : roll < 0.14 ? 2 : roll < 0.24 ? 4 : 0;
      const warm = tone === 3;
      const teal = tone === 2;
      const darkt = tone === 4;
      // neutral stone: the six dungeons tint this one texture through the
      // material colour, so the albedo must not carry a hue of its own
      const base = rnd(46, 56);
      let r0 = base + rnd(-3, 3), g0 = base + rnd(-3, 3), b0 = base + rnd(-4, 4);
      if (warm) { r0 += 7; g0 += 2; b0 -= 3; }
      if (teal) { r0 -= 4; g0 += 2; b0 += 7; }
      if (darkt) { r0 -= 12; g0 -= 12; b0 -= 10; }
      const lift = rnd(10, 18);
      const gx0 = Math.min(quad[0][0], quad[1][0], quad[2][0], quad[3][0]);
      const gy0 = Math.min(quad[0][1], quad[1][1], quad[2][1], quad[3][1]);
      const gx1 = Math.max(quad[0][0], quad[1][0], quad[2][0], quad[3][0]);
      const gy1 = Math.max(quad[0][1], quad[1][1], quad[2][1], quad[3][1]);
      const area = Math.abs((gx1 - gx0) * (gy1 - gy0));
      const grain = [];
      const grainCount = 18 + Math.floor(area / 700);
      for (let k = 0; k < grainCount; k++) {
        grain.push({
          x: gx0 + Math.random() * (gx1 - gx0),
          y: gy0 + Math.random() * (gy1 - gy0),
          r: 0.5 + Math.random() * 1.8,
          a: 0.02 + Math.random() * 0.06,
          lit: Math.random() > 0.5,
        });
      }
      let hollow = null;
      if (Math.random() > 0.6) {
        hollow = {
          x: gx0 + 10 + Math.random() * Math.max(1, gx1 - gx0 - 20),
          y: gy0 + 10 + Math.random() * Math.max(1, gy1 - gy0 - 20),
          r: 8 + Math.random() * 18,
        };
      }
      let crack = null;
      if (Math.random() > 0.68) {
        let px = gx0 + 6 + Math.random() * Math.max(1, gx1 - gx0 - 12);
        let py = gy0 + 6;
        let ang = Math.PI / 2 + (Math.random() - 0.5) * 0.6;
        crack = [[px, py]];
        for (let k = 0; k < 3; k++) {
          ang += (Math.random() - 0.5) * 1.0;
          px = Math.min(gx1 - 5, Math.max(gx0 + 5, px + Math.cos(ang) * (6 + Math.random() * 14)));
          py = Math.min(gy1 - 5, Math.max(gy0 + 5, py + Math.sin(ang) * (6 + Math.random() * 14)));
          crack.push([px, py]);
        }
      }
      stones.push({ quad, r0, g0, b0, lift, grain, hollow, crack, bevel: rnd(0.1, 0.18) });
    }
  }

  const drawStone = (st, dx, dy) => {
    const quad = st.quad.map(([px, py]) => [px + dx, py + dy]);
    const [a, b, c2, d] = quad;
    const gx0 = Math.min(a[0], b[0], c2[0], d[0]);
    const gy0 = Math.min(a[1], b[1], c2[1], d[1]);
    const gx1 = Math.max(a[0], b[0], c2[0], d[0]);
    const gy1 = Math.max(a[1], b[1], c2[1], d[1]);
    const { r0, g0, b0, lift } = st;
    const grad = x.createLinearGradient(gx0, gy0, gx1, gy1);
    grad.addColorStop(0, `rgb(${Math.round(r0 + lift)},${Math.round(g0 + lift)},${Math.round(b0 + lift * 1.1)})`);
    grad.addColorStop(0.6, `rgb(${Math.round(r0)},${Math.round(g0)},${Math.round(b0)})`);
    grad.addColorStop(1, `rgb(${Math.round(r0 - 6)},${Math.round(g0 - 6)},${Math.round(b0 - 9)})`);

    const path = () => {
      x.beginPath();
      x.moveTo(a[0], a[1]);
      x.lineTo(b[0], b[1]);
      x.lineTo(c2[0], c2[1]);
      x.lineTo(d[0], d[1]);
      x.closePath();
    };
    path();
    x.fillStyle = grad;
    x.fill();

    // bevel: lit upper-left edges, shadowed lower-right edges, hairline joint
    x.strokeStyle = 'rgba(4,2,12,0.55)';
    x.lineWidth = 2.0;
    x.lineJoin = 'round';
    path();
    x.stroke();
    x.strokeStyle = `rgba(206,200,255,${st.bevel})`;
    x.lineWidth = 1.6;
    x.beginPath();
    x.moveTo(d[0], d[1]);
    x.lineTo(a[0], a[1]);
    x.lineTo(b[0], b[1]);
    x.stroke();
    x.strokeStyle = 'rgba(2,1,8,0.35)';
    x.lineWidth = 2.2;
    x.beginPath();
    x.moveTo(b[0], b[1]);
    x.lineTo(c2[0], c2[1]);
    x.lineTo(d[0], d[1]);
    x.stroke();

    // grain inside the stone (same pattern on every wrapped copy)
    for (const q of st.grain) {
      x.fillStyle = q.lit ? `rgba(200,192,255,${q.a})` : `rgba(4,2,12,${q.a})`;
      x.beginPath();
      x.arc(q.x + dx, q.y + dy, q.r, 0, TAU);
      x.fill();
    }

    // a worn hollow
    if (st.hollow) {
      const h = st.hollow;
      const g = x.createRadialGradient(h.x + dx, h.y + dy, 0, h.x + dx, h.y + dy, h.r);
      g.addColorStop(0, 'rgba(4,2,12,0.22)');
      g.addColorStop(1, 'rgba(4,2,12,0)');
      x.fillStyle = g;
      x.beginPath();
      x.arc(h.x + dx, h.y + dy, h.r, 0, TAU);
      x.fill();
    }

    // hairline crack
    if (st.crack) {
      x.strokeStyle = 'rgba(3,2,9,0.5)';
      x.lineWidth = 1.4;
      x.beginPath();
      st.crack.forEach(([px, py], k) => {
        if (k === 0) x.moveTo(px + dx, py + dy);
        else x.lineTo(px + dx, py + dy);
      });
      x.stroke();
    }
  };

  const quads = [];
  for (const st of stones) {
    // paint all nine wrapped placements: a plate that crosses any tile edge
    // reappears exactly on the opposite edge, so the floor has no seam
    for (const dx of [-S, 0, S]) {
      for (const dy of [-S, 0, S]) {
        const minX = Math.min(...st.quad.map((p) => p[0])) + dx;
        const maxX = Math.max(...st.quad.map((p) => p[0])) + dx;
        const minY = Math.min(...st.quad.map((p) => p[1])) + dy;
        const maxY = Math.max(...st.quad.map((p) => p[1])) + dy;
        if (maxX < -4 || minX > S + 4 || maxY < -4 || minY > S + 4) continue;
        drawStone(st, dx, dy);
        quads.push(st.quad.map(([px, py]) => [px + dx, py + dy]));
      }
    }
  }

  // --- moss / patina creeping out of the joints
  for (let i = 0; i < 30; i++) {
    const px = Math.random() * S;
    const py = Math.random() * S;
    const r = 18 + Math.random() * 60;
    const green = Math.random() > 0.55;
    wrapped(S, px, py, r, (qx, qy) => {
      const g = x.createRadialGradient(qx, qy, 0, qx, qy, r);
      g.addColorStop(0, green ? 'rgba(62,124,84,0.13)' : 'rgba(60,76,140,0.11)');
      g.addColorStop(1, green ? 'rgba(62,124,84,0)' : 'rgba(60,76,140,0)');
      x.fillStyle = g;
      x.beginPath();
      x.arc(qx, qy, r, 0, TAU);
      x.fill();
    });
  }

  // --- loose grit
  for (let i = 0; i < 420; i++) {
    const px = Math.random() * S;
    const py = Math.random() * S;
    const rr = 0.6 + Math.random() * 1.4;
    const a = 0.03 + Math.random() * 0.06;
    const lit = Math.random() > 0.45;
    wrapped(S, px, py, 3, (qx, qy) => {
      x.fillStyle = lit ? `rgba(196,186,240,${a})` : `rgba(6,4,16,${a})`;
      x.beginPath();
      x.arc(qx, qy, rr, 0, TAU);
      x.fill();
    });
  }

  // --- large soft wear patches break up the tile repetition
  for (let i = 0; i < 14; i++) {
    const px = Math.random() * S;
    const py = Math.random() * S;
    const r = 90 + Math.random() * 190;
    wrapped(S, px, py, r, (qx, qy) => {
      const g = x.createRadialGradient(qx, qy, 0, qx, qy, r);
      const dark = Math.random() > 0.5;
      g.addColorStop(0, dark ? 'rgba(6,4,16,0.16)' : 'rgba(150,140,220,0.05)');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      x.fillStyle = g;
      x.beginPath();
      x.arc(qx, qy, r, 0, TAU);
      x.fill();
    });
  }

  // --- fine grit across the whole floor (wrapped so edge dots are not cut)
  for (let i = 0; i < 2600; i++) {
    const px = Math.random() * S;
    const py = Math.random() * S;
    const rr = 0.4 + Math.random() * 1.1;
    const a = 0.015 + Math.random() * 0.045;
    const style = Math.random() > 0.5 ? `rgba(210,200,255,${a})` : `rgba(3,2,10,${a})`;
    wrapped(S, px, py, 2, (qx, qy) => {
      x.fillStyle = style;
      x.beginPath();
      x.arc(qx, qy, rr, 0, TAU);
      x.fill();
    });
  }

  const tex = toTexture(c, aniso);
  tex.repeat.set(21, 21);
  return { map: tex, normalMap: normalFromQuads(quads), quads: quads.length };
}

/**
 * Build a tangent-space normal map from the same stone polygons the albedo was
 * painted with: plates are raised, joints are sunk, and the plate edge gets a
 * bevel ramp. The scene's key light then sculpts the floor for real instead of
 * faking depth with painted lines.
 */
function normalFromQuads(quads, size = 512, strength = 4.2) {
  const k = size / 1024;
  const hc = makeCanvas(size);
  const hx = hc.getContext('2d');
  hx.fillStyle = '#101010';
  hx.fillRect(0, 0, size, size);

  const path = (pts) => {
    hx.beginPath();
    pts.forEach(([px, py], i) => (i ? hx.lineTo(px * k, py * k) : hx.moveTo(px * k, py * k)));
    hx.closePath();
  };

  // raised plate faces
  hx.fillStyle = '#e2e2e2';
  for (const pts of quads) {
    path(pts);
    hx.fill();
  }
  // bevel rings: bright on the plate crown, dark at the joint
  hx.save();
  for (const pts of quads) {
    path(pts);
    hx.clip();
    hx.lineJoin = 'round';
    hx.lineWidth = 7;
    hx.strokeStyle = '#f2f2f2';
    hx.save();
    hx.translate(-2, -2);
    path(pts);
    hx.stroke();
    hx.restore();
    hx.strokeStyle = '#8a8a8a';
    hx.save();
    hx.translate(2.5, 2.5);
    path(pts);
    hx.stroke();
    hx.restore();
    hx.restore();
  }

  // soften so the normal map does not alias at grazing angles
  const bc = makeCanvas(size);
  const bx = bc.getContext('2d');
  try {
    bx.filter = 'blur(2.5px)';
  } catch (_) {
    /* filter unsupported: leave the height map sharp */
  }
  // draw the height map tiled so the blur samples the wrapped neighbours too
  for (let dx = -1; dx <= 1; dx++) {
    for (let dy = -1; dy <= 1; dy++) bx.drawImage(hc, dx * size, dy * size);
  }

  const data = bx.getImageData(0, 0, size, size).data;
  const out = new Uint8Array(size * size * 4);
  const H = (x, y) => data[((((y + size) % size) * size + ((x + size) % size)) * 4)] / 255;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const dx = H(x + 1, y) - H(x - 1, y);
      const dy = H(x, y + 1) - H(x, y - 1);
      let nx = -dx * strength;
      let ny = -dy * strength;
      let nz = 1;
      const len = Math.hypot(nx, ny, nz) || 1;
      nx /= len;
      ny /= len;
      nz /= len;
      const i = (y * size + x) * 4;
      out[i] = Math.round((nx * 0.5 + 0.5) * 255);
      out[i + 1] = Math.round((ny * 0.5 + 0.5) * 255);
      out[i + 2] = Math.round((nz * 0.5 + 0.5) * 255);
      out[i + 3] = 255;
    }
  }

  const tex = new THREE.DataTexture(out, size, size, THREE.RGBAFormat);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(21, 21);
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.generateMipmaps = true;
  tex.colorSpace = THREE.NoColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/* ----------------------------------------------------------- rune sigils -- */

/**
 * A ritual circle drawn in white/greys so the material colour tints it:
 * concentric rings, tick marks, an inner star and a rune band.
 */
export function runeCircleTexture() {
  const S = 512;
  const c = makeCanvas(S);
  const x = c.getContext('2d');
  const cx = S / 2;
  const cy = S / 2;

  x.translate(cx, cy);
  x.lineCap = 'round';

  const ring = (r, w, a, blur = 0) => {
    x.beginPath();
    x.strokeStyle = `rgba(255,255,255,${a})`;
    x.lineWidth = w;
    x.shadowColor = `rgba(255,255,255,${blur})`;
    x.shadowBlur = blur ? 12 : 0;
    x.arc(0, 0, r, 0, TAU);
    x.stroke();
    x.shadowBlur = 0;
  };

  ring(S * 0.47, 3, 0.85);
  ring(S * 0.44, 1.2, 0.4);
  ring(S * 0.34, 2.2, 0.55);
  ring(S * 0.30, 1, 0.30);
  ring(S * 0.16, 1.6, 0.5);
  ring(S * 0.05, 2, 0.7);

  // tick marks in the outer band
  for (let i = 0; i < 48; i++) {
    const a = (i / 48) * TAU;
    const long = i % 4 === 0;
    const r0 = S * 0.44;
    const r1 = S * (long ? 0.415 : 0.428);
    x.strokeStyle = `rgba(255,255,255,${long ? 0.7 : 0.34})`;
    x.lineWidth = long ? 2.4 : 1.3;
    x.beginPath();
    x.moveTo(Math.cos(a) * r0, Math.sin(a) * r0);
    x.lineTo(Math.cos(a) * r1, Math.sin(a) * r1);
    x.stroke();
  }

  // rune band between the two inner rings
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * TAU;
    const r = S * 0.318;
    x.save();
    x.rotate(a);
    x.translate(r, 0);
    x.rotate(Math.PI / 2);
    x.strokeStyle = `rgba(255,255,255,0.42)`;
    x.lineWidth = 1.7;
    const n = 2 + (i % 3);
    for (let k = 0; k < n; k++) {
      x.beginPath();
      x.moveTo((Math.random() - 0.5) * 8, (Math.random() - 0.5) * 10);
      x.lineTo((Math.random() - 0.5) * 8, (Math.random() - 0.5) * 10);
      x.stroke();
    }
    x.restore();
  }

  // inner star
  x.strokeStyle = 'rgba(255,255,255,0.45)';
  x.lineWidth = 1.8;
  const points = 7;
  for (let s = 0; s < 2; s++) {
    x.beginPath();
    for (let i = 0; i <= points; i++) {
      const a = (i / points) * TAU + s * 0.45;
      const r = S * 0.29;
      const px = Math.cos(a) * r;
      const py = Math.sin(a) * r;
      if (i === 0) x.moveTo(px, py);
      else x.lineTo(px, py);
    }
    x.stroke();
  }

  // central glow
  const g = x.createRadialGradient(0, 0, 0, 0, 0, S * 0.2);
  g.addColorStop(0, 'rgba(255,255,255,0.5)');
  g.addColorStop(0.45, 'rgba(255,255,255,0.12)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g;
  x.beginPath();
  x.arc(0, 0, S * 0.2, 0, TAU);
  x.fill();

  return toTexture(c, 4);
}

/* ------------------------------------------------------------ shock rings -- */

/** Energy shockwave: soft inner wake, hard outer rim and radial streaks. */
export function shockRingTexture() {
  const S = 256;
  const c = makeCanvas(S);
  const x = c.getContext('2d');
  const cx = S / 2;
  const cy = S / 2;

  const g = x.createRadialGradient(cx, cy, S * 0.2, cx, cy, S * 0.5);
  g.addColorStop(0, 'rgba(255,255,255,0)');
  g.addColorStop(0.5, 'rgba(255,255,255,0.05)');
  g.addColorStop(0.72, 'rgba(255,255,255,0.20)');
  g.addColorStop(0.845, 'rgba(255,255,255,0.62)');
  g.addColorStop(0.905, 'rgba(255,255,255,0.95)');
  g.addColorStop(0.945, 'rgba(255,255,255,0.42)');
  g.addColorStop(0.985, 'rgba(255,255,255,0.06)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g;
  x.beginPath();
  x.arc(cx, cy, S * 0.5, 0, TAU);
  x.fill();

  // radial streaks riding the wave (short arcs at slightly different radii so
  // the ring reads as moving energy, not a flat circle)
  for (let i = 0; i < 54; i++) {
    const a = (i / 54) * TAU + Math.random() * 0.05;
    const spread = 0.02 + Math.random() * 0.05;
    const rIn = S * (0.62 + Math.random() * 0.16);
    const rOut = S * (0.90 + Math.random() * 0.06);
    const alpha = 0.10 + Math.random() * 0.34;
    x.strokeStyle = `rgba(255,255,255,${alpha})`;
    x.lineWidth = 1 + Math.random() * 2.6;
    x.beginPath();
    x.arc(cx, cy, (rIn + rOut) * 0.5, a - spread, a + spread);
    x.stroke();
  }

  // a few brighter sparks on the rim
  for (let i = 0; i < 14; i++) {
    const a = Math.random() * TAU;
    const r = S * 0.9;
    const px = cx + Math.cos(a) * r;
    const py = cy + Math.sin(a) * r;
    const rg = x.createRadialGradient(px, py, 0, px, py, 7);
    rg.addColorStop(0, 'rgba(255,255,255,0.95)');
    rg.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = rg;
    x.beginPath();
    x.arc(px, py, 7, 0, TAU);
    x.fill();
  }

  return toTexture(c, 2);
}

/** Soft glowing disc: the wake inside a shockwave, muzzle light, impact pool. */
export function glowDiscTexture() {
  const S = 128;
  const c = makeCanvas(S);
  const x = c.getContext('2d');
  const g = x.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
  g.addColorStop(0, 'rgba(255,255,255,0.9)');
  g.addColorStop(0.35, 'rgba(255,255,255,0.34)');
  g.addColorStop(0.7, 'rgba(255,255,255,0.08)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g;
  x.fillRect(0, 0, S, S);
  const tex = toTexture(c, 2);
  tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

/** Four-point star flare for muzzle flashes and hit sparks. */
export function flareTexture() {
  const S = 128;
  const c = makeCanvas(S);
  const x = c.getContext('2d');
  const cx = S / 2;
  const cy = S / 2;
  const g = x.createRadialGradient(cx, cy, 0, cx, cy, S * 0.24);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.5, 'rgba(255,255,255,0.45)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g;
  x.beginPath();
  x.arc(cx, cy, S * 0.24, 0, TAU);
  x.fill();
  x.globalCompositeOperation = 'lighter';
  for (const rot of [0, Math.PI / 2]) {
    x.save();
    x.translate(cx, cy);
    x.rotate(rot);
    const lg = x.createLinearGradient(-S * 0.5, 0, S * 0.5, 0);
    lg.addColorStop(0, 'rgba(255,255,255,0)');
    lg.addColorStop(0.5, 'rgba(255,255,255,0.85)');
    lg.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = lg;
    x.fillRect(-S * 0.5, -2.2, S, 4.4);
    x.restore();
  }
  return toTexture(c, 2);
}

/** Round soft dot used for mist, dust and projectile trails. */
export function softDotTexture() {
  const S = 64;
  const c = makeCanvas(S);
  const x = c.getContext('2d');
  const g = x.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.4, 'rgba(255,255,255,0.55)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g;
  x.fillRect(0, 0, S, S);
  const tex = toTexture(c, 2);
  tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

/** Vertical gradient used for the redrawn sky/void behind the arena edge. */
export function voidGradientTexture() {
  const H = 256;
  const c = makeCanvas(4, H);
  const x = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#171334');
  g.addColorStop(0.55, '#14112c');
  g.addColorStop(1, '#0d0a1e');
  x.fillStyle = g;
  x.fillRect(0, 0, 4, H);
  const tex = toTexture(c, 1);
  tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}
