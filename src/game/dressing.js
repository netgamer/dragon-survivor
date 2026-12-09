/**
 * Biome dressing: the props that tell the six dungeons apart.
 *
 * Everything is one InstancedMesh per prop family (baked CC0 models from
 * Quaternius / KayKit, plus a few procedural families for gears, rails and
 * ember vents), so switching dungeon only changes each mesh's `count` and
 * colour — no rebuild, no extra draw calls beyond the families actually shown.
 *
 * Tall props (trees, columns) stay in a wide ring outside the play space the
 * 76° camera usually frames, while low ones (bushes, rocks, bones, coins) can
 * sit right where the fight happens without ever hiding a monster.
 */
import * as THREE from 'three';
import { propGeometry } from './enemies3d.js';
import { BIOMES } from './stages.js';

const TAU = Math.PI * 2;
const clamp01 = (v) => Math.max(0, Math.min(1, v));

/* ------------------------------------------------------------ decals -- */

function makeCanvas(size = 256) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  return c;
}

/** Ground patches per dungeon: moss, gravel, grime, snow, gold dust, lava. */
function decalTexture(kind, rng) {
  const S = 256;
  const c = makeCanvas(S);
  const x = c.getContext('2d');
  const R = (a, b) => a + rng() * (b - a);
  x.clearRect(0, 0, S, S);
  const blot = (color, count, rMin, rMax, alpha) => {
    for (let i = 0; i < count; i++) {
      const px = rng() * S;
      const py = rng() * S;
      const r = R(rMin, rMax);
      const g = x.createRadialGradient(px, py, 0, px, py, r);
      g.addColorStop(0, `rgba(${color},${alpha})`);
      g.addColorStop(0.7, `rgba(${color},${alpha * 0.5})`);
      g.addColorStop(1, `rgba(${color},0)`);
      x.fillStyle = g;
      x.beginPath();
      x.arc(px, py, r, 0, TAU);
      x.fill();
    }
  };
  if (kind === 'forest') {
    blot('72,124,58', 26, 14, 52, 0.55);
    blot('104,150,70', 18, 8, 30, 0.4);
    for (let i = 0; i < 220; i++) {
      x.fillStyle = `rgba(${150 + rng() * 60},${190 + rng() * 50},110,${R(0.15, 0.5)})`;
      x.fillRect(rng() * S, rng() * S, R(1, 3), R(1, 3));
    }
  } else if (kind === 'stone') {
    blot('86,80,104', 22, 16, 60, 0.5);
    for (let i = 0; i < 420; i++) {
      x.fillStyle = `rgba(${120 + rng() * 60},${112 + rng() * 60},${140 + rng() * 60},${R(0.15, 0.55)})`;
      x.beginPath();
      x.arc(rng() * S, rng() * S, R(1, 3.4), 0, TAU);
      x.fill();
    }
  } else if (kind === 'steel') {
    blot('20,26,32', 20, 20, 70, 0.55);
    x.strokeStyle = 'rgba(120,140,156,0.5)';
    x.lineWidth = 3;
    for (let i = 0; i <= 4; i++) {
      x.beginPath();
      x.moveTo(0, (i * S) / 4);
      x.lineTo(S, (i * S) / 4);
      x.stroke();
      x.beginPath();
      x.moveTo((i * S) / 4, 0);
      x.lineTo((i * S) / 4, S);
      x.stroke();
    }
    for (let i = 0; i < 40; i++) {
      x.fillStyle = `rgba(150,80,40,${R(0.06, 0.22)})`;
      x.fillRect(rng() * S, rng() * S, R(2, 8), R(10, 40));
    }
  } else if (kind === 'ice') {
    blot('216,240,255', 26, 18, 62, 0.6);
    blot('160,210,240', 14, 10, 34, 0.35);
    x.strokeStyle = 'rgba(255,255,255,0.5)';
    x.lineWidth = 1.6;
    for (let i = 0; i < 26; i++) {
      x.beginPath();
      x.moveTo(rng() * S, rng() * S);
      x.lineTo(rng() * S, rng() * S);
      x.stroke();
    }
  } else if (kind === 'gold') {
    blot('120,90,40', 24, 16, 56, 0.45);
    for (let i = 0; i < 320; i++) {
      x.fillStyle = `rgba(${210 + rng() * 45},${160 + rng() * 60},${60 + rng() * 60},${R(0.2, 0.7)})`;
      x.beginPath();
      x.arc(rng() * S, rng() * S, R(0.8, 2.6), 0, TAU);
      x.fill();
    }
  } else {
    // fire: cooled crust with glowing seams
    blot('26,16,16', 30, 16, 64, 0.7);
    for (let i = 0; i < 16; i++) {
      let px = rng() * S;
      let py = rng() * S;
      x.strokeStyle = `rgba(${255},${90 + rng() * 60},${20 + rng() * 30},${R(0.5, 0.95)})`;
      x.lineWidth = R(1.4, 3.4);
      x.beginPath();
      x.moveTo(px, py);
      for (let k = 0; k < 4; k++) {
        px += R(-40, 40);
        py += R(-40, 40);
        x.lineTo(px, py);
      }
      x.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.needsUpdate = true;
  return tex;
}

/* --------------------------------------------------------- geometry -- */

/** Steel dungeon: a gear disc and a pipe section. */
function gearGeo() {
  const parts = [];
  const disc = new THREE.CylinderGeometry(0.5, 0.5, 0.12, 14);
  parts.push(disc);
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * TAU;
    const tooth = new THREE.BoxGeometry(0.16, 0.14, 0.2);
    tooth.applyMatrix4(new THREE.Matrix4().makeRotationY(a));
    tooth.applyMatrix4(new THREE.Matrix4().makeTranslation(Math.cos(a) * 0.55, 0, Math.sin(a) * 0.55));
    parts.push(tooth);
  }
  const hub = new THREE.CylinderGeometry(0.16, 0.16, 0.18, 10);
  parts.push(hub);
  return mergeAll(parts);
}

/** Gold mine: a length of rail with sleepers. */
function railGeo() {
  const parts = [];
  for (const s of [-1, 1]) {
    const rail = new THREE.BoxGeometry(0.09, 0.08, 2.0);
    rail.applyMatrix4(new THREE.Matrix4().makeTranslation(s * 0.32, 0.1, 0));
    parts.push(rail);
  }
  for (let i = 0; i < 5; i++) {
    const tie = new THREE.BoxGeometry(0.86, 0.08, 0.16);
    tie.applyMatrix4(new THREE.Matrix4().makeTranslation(0, 0.05, -0.85 + i * 0.42));
    parts.push(tie);
  }
  return mergeAll(parts);
}

/** Fire dungeon: an obsidian shard cluster. */
function obsidianGeo() {
  const parts = [];
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * TAU + 0.4;
    const shard = new THREE.ConeGeometry(0.16, 0.7 + (i % 2) * 0.3, 4);
    shard.applyMatrix4(new THREE.Matrix4().makeRotationZ((i % 2 ? 1 : -1) * 0.28));
    shard.applyMatrix4(new THREE.Matrix4().makeTranslation(Math.cos(a) * 0.22, 0.34, Math.sin(a) * 0.22));
    parts.push(shard);
  }
  return mergeAll(parts);
}

/** Fire dungeon: a glowing vent (low ring of embers). */
function ventGeo() {
  const parts = [];
  const ring = new THREE.TorusGeometry(0.42, 0.09, 5, 12);
  ring.applyMatrix4(new THREE.Matrix4().makeRotationX(Math.PI / 2));
  parts.push(ring);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * TAU;
    const coal = new THREE.IcosahedronGeometry(0.1 + (i % 3) * 0.035, 0);
    coal.applyMatrix4(new THREE.Matrix4().makeTranslation(Math.cos(a) * 0.4, 0.07, Math.sin(a) * 0.4));
    parts.push(coal);
  }
  return mergeAll(parts);
}

function mergeAll(parts) {
  // local import cycle-free merge (BufferGeometryUtils is already a dep)
  const flat = parts.map((g) => {
    g.deleteAttribute('uv');
    if (!g.attributes.normal) g.computeVertexNormals();
    return g.index ? g.toNonIndexed() : g;
  });
  const merged = flat.reduce((acc, g) => acc || g, null);
  // tiny manual merge (avoids pulling the util into the hot path twice)
  let total = 0;
  for (const g of flat) total += g.attributes.position.count;
  const pos = new Float32Array(total * 3);
  const nrm = new Float32Array(total * 3);
  let o = 0;
  for (const g of flat) {
    pos.set(g.attributes.position.array, o * 3);
    nrm.set(g.attributes.normal.array, o * 3);
    o += g.attributes.position.count;
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  out.setAttribute('normal', new THREE.BufferAttribute(nrm, 3));
  return out;
}

/* ------------------------------------------------------------- build -- */

/**
 * @param {object} ctx  { group, rng, dummy, spot, rand, scene }
 * @returns {{ setBiome: Function, update: Function, dispose: Function }}
 */
export function buildDressing(ctx) {
  const { group, rng, dummy, spot, rand } = ctx;
  const disposables = [];
  const families = {};
  const decalTex = new Map();

  const family = (id, geo, max, opts = {}) => {
    if (!geo) return null;
    const mat = new THREE.MeshPhongMaterial({
      vertexColors: !!geo.attributes.color,
      color: opts.color ?? 0xffffff,
      shininess: opts.shininess ?? 12,
      specular: opts.specular ?? 0x2a2440,
      emissive: opts.emissive ?? 0x000000,
      emissiveIntensity: opts.emissiveIntensity ?? 1,
      transparent: !!opts.opacity,
      opacity: opts.opacity ?? 1,
      side: opts.side ?? THREE.FrontSide,
      flatShading: opts.flat !== false,
      depthWrite: opts.depthWrite !== false,
    });
    const mesh = new THREE.InstancedMesh(geo, mat, max);
    mesh.name = `prop:${id}`;
    mesh.instanceMatrix.setUsage(THREE.StaticDrawUsage);
    mesh.frustumCulled = false;
    mesh.count = 0;
    mesh.visible = false;
    mesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(max * 3).fill(1), 3);
    group.add(mesh);
    disposables.push(mat);
    const fam = { mesh, mat, max, opts, count: 0 };
    families[id] = fam;
    return fam;
  };

  const layout = (id, count, rMin, rMax, sMin, sMax, colors = [0xffffff]) => {
    const f = families[id];
    if (!f) return;
    const n = Math.min(count, f.max);
    for (let i = 0; i < n; i++) {
      const [px, pz] = spot(rMin, rMax);
      const s = rand(sMin, sMax);
      dummy.position.set(px, (f.opts.y || 0) * s, pz);
      dummy.rotation.set(0, rng() * TAU, 0);
      dummy.scale.setScalar(s);
      dummy.updateMatrix();
      f.mesh.setMatrixAt(i, dummy.matrix);
      const c = new THREE.Color(colors[i % colors.length]);
      c.offsetHSL(rand(-0.015, 0.015), rand(-0.04, 0.04), rand(-0.06, 0.06));
      f.mesh.instanceColor.setXYZ(i, c.r, c.g, c.b);
    }
    f.mesh.instanceMatrix.needsUpdate = true;
    f.mesh.instanceColor.needsUpdate = true;
  };

  /* --- baked CC0 props (each geometry decoded once and shared) --- */
  family('treeA', propGeometry('tree_broad'), 30);
  family('treeB', propGeometry('tree_slim'), 26);
  family('pine', propGeometry('pine'), 30);
  family('pineSnow', propGeometry('pine_snow'), 30);
  family('deadTree', propGeometry('tree_dead_snow'), 18);
  family('bush', propGeometry('bush'), 60);
  family('plant', propGeometry('plant'), 60);
  family('flowers', propGeometry('flowers'), 50);
  family('log', propGeometry('log_moss'), 16);
  family('rockMoss', propGeometry('rock_moss'), 60, { y: 0 });
  family('rockSnow', propGeometry('rock_snow'), 60);
  family('rockA', propGeometry('rock_a'), 40);
  family('column', propGeometry('column'), 26, { shininess: 8 });
  family('columnB', propGeometry('column_broken'), 26);
  family('statue', propGeometry('statue'), 10, { shininess: 20 });
  family('crate', propGeometry('crate'), 22);
  family('barrel', propGeometry('barrel'), 22);
  family('torch', propGeometry('torch'), 24, { emissive: 0x3a1a04 });
  family('spikes', propGeometry('spikes'), 16, { shininess: 60, specular: 0x8a8a9a });
  family('coins', propGeometry('coins'), 16, { shininess: 90, specular: 0xffe8a0, emissive: 0x2a1c04 });
  family('skull', propGeometry('skull'), 18);
  family('bones', propGeometry('bones'), 22);
  family('candelabrum', propGeometry('candelabrum'), 10, { emissive: 0x2a1a06 });

  /* --- procedural families --- */
  const gearFam = family('gear', gearGeo(), 20, { color: 0x7a828c, shininess: 120, specular: 0xd8e4f0, flat: true });
  if (gearFam) gearFam.opts.y = 0.06;
  const railFam = family('rail', railGeo(), 18, { color: 0x8a7250, shininess: 70, specular: 0xffe0a0 });
  if (railFam) railFam.opts.y = 0;
  const obsidianFam = family('obsidian', obsidianGeo(), 30, { color: 0x241726, shininess: 140, specular: 0xff9060, emissive: 0x2a0804 });
  const ventFam = family('vent', ventGeo(), 22, { color: 0x3a1a12, emissive: 0xff5a18, emissiveIntensity: 2.4, shininess: 20 });
  if (ventFam) ventFam.mat.emissive = new THREE.Color(0xff5a18);

  /* --- placement (once; each dungeon just shows a subset) --- */
  layout('treeA', 30, 11.5, 68, 0.8, 1.35, [0xd8f0c0, 0xc0e8b0, 0xeadfae]);
  layout('treeB', 26, 13, 68, 0.85, 1.3, [0xd0ecc0, 0xf0e4b8]);
  layout('pine', 30, 12, 68, 0.8, 1.3, [0xb8e0b0, 0xcce8c0]);
  layout('pineSnow', 30, 12, 68, 0.85, 1.35, [0xe8f6ff, 0xd6ecff]);
  layout('deadTree', 18, 14, 66, 0.9, 1.3, [0xe0eef8, 0xc8d8e8]);
  layout('bush', 60, 3.4, 66, 0.8, 1.7, [0xd8f0c0, 0xc0e8b0, 0xa8dca0]);
  layout('plant', 60, 3, 62, 0.9, 1.9, [0xd0eeb0, 0xb8e0a0, 0xe8f0b0]);
  layout('flowers', 50, 3, 60, 0.9, 1.6, [0xffe4f0, 0xfff0c0, 0xd8e0ff]);
  layout('log', 16, 6, 62, 0.8, 1.4, [0xd8c8a8, 0xc8b898]);
  layout('rockMoss', 60, 3, 66, 0.9, 1.9, [0xd8e8c8, 0xc8dcc0]);
  layout('rockSnow', 60, 3, 66, 0.9, 2.0, [0xf0f8ff, 0xe0f0ff]);
  layout('rockA', 40, 3, 68, 0.8, 1.6, [0xdcd6ee, 0xc8c2dc]);
  layout('column', 26, 10, 64, 0.8, 1.2, [0xd8d2e8, 0xc4bcd8]);
  layout('columnB', 26, 6, 64, 0.8, 1.3, [0xd0c8e0, 0xb8b0cc]);
  layout('statue', 10, 12, 62, 0.9, 1.1, [0xc8c0d8]);
  layout('crate', 22, 6, 66, 0.85, 1.3, [0xd8c8a0, 0xc8b890]);
  layout('barrel', 22, 6, 66, 0.85, 1.3, [0xd0b890, 0xb8a078]);
  layout('torch', 24, 6, 66, 0.85, 1.2, [0xffd8a0]);
  layout('spikes', 16, 8, 64, 0.9, 1.4, [0xb8c0c8, 0xa0a8b0]);
  layout('coins', 16, 4, 58, 0.9, 1.5, [0xffe0a0, 0xffd070]);
  layout('skull', 18, 4, 62, 0.9, 1.5, [0xf0ece0]);
  layout('bones', 22, 4, 62, 0.9, 1.5, [0xe8e4d8]);
  layout('candelabrum', 10, 8, 60, 0.85, 1.2, [0xffe0b0]);
  layout('gear', 20, 6, 66, 1.2, 2.6, [0x9aa4b0, 0x7a828c]);
  layout('rail', 18, 5, 62, 0.9, 1.4, [0xb09060, 0x8a7250]);
  layout('obsidian', 30, 4, 66, 1.0, 2.0, [0x6a4a70, 0x4a3050]);
  layout('vent', 22, 4, 64, 1.0, 1.8, [0xff7a3c]);

  /* --- decal sheet (biome ground patches, one big instanced quad) --- */
  const decalGeo = new THREE.PlaneGeometry(1, 1);
  const decalMat = new THREE.MeshBasicMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.3,
    depthWrite: false,
    toneMapped: false,
    blending: THREE.NormalBlending,
    side: THREE.DoubleSide,
  });
  const DECALS = 34;
  const decals = new THREE.InstancedMesh(decalGeo, decalMat, DECALS);
  decals.name = 'prop:decals';
  decals.frustumCulled = false;
  decals.renderOrder = 1;
  decals.count = 0;
  group.add(decals);
  disposables.push(decalGeo, decalMat);
  const decalSeeds = [];
  for (let i = 0; i < DECALS; i++) {
    const [px, pz] = spot(2, 60);
    const size = rand(1.6, 4.2);
    dummy.position.set(px, 0.028, pz);
    dummy.rotation.set(-Math.PI / 2, 0, rng() * TAU);
    dummy.scale.set(size, size * rand(0.7, 1.3), 1);
    dummy.updateMatrix();
    decals.setMatrixAt(i, dummy.matrix);
    decalSeeds.push({ spin: rand(-0.02, 0.02) });
  }
  decals.instanceMatrix.needsUpdate = true;

  /* --- ember sparks (fire dungeon only) --- */
  const EMBERS = 60;
  const emberGeo = new THREE.BufferGeometry();
  const emberPos = new Float32Array(EMBERS * 3);
  const emberVel = new Float32Array(EMBERS * 3);
  for (let i = 0; i < EMBERS; i++) {
    const [px, pz] = spot(0, 40);
    emberPos[i * 3] = px;
    emberPos[i * 3 + 1] = rand(0, 2.4);
    emberPos[i * 3 + 2] = pz;
    emberVel[i * 3] = rand(-0.15, 0.15);
    emberVel[i * 3 + 1] = rand(0.4, 1.3);
    emberVel[i * 3 + 2] = rand(-0.15, 0.15);
  }
  emberGeo.setAttribute('position', new THREE.BufferAttribute(emberPos, 3));
  const emberMat = new THREE.PointsMaterial({
    color: 0xff9a3c,
    size: 0.09,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    toneMapped: false,
  });
  const embers = new THREE.Points(emberGeo, emberMat);
  embers.frustumCulled = false;
  group.add(embers);
  disposables.push(emberGeo, emberMat);

  /* --- biome switching --- */

  const biomeById = new Map(BIOMES.map((b) => [b.id, b]));
  let active = null;

  const show = (id, n) => {
    const f = families[id];
    if (!f) return;
    const count = Math.min(f.max, Math.max(0, Math.round(n)));
    f.mesh.count = count;
    f.mesh.visible = count > 0;
  };

  function setBiome(dungeon, theme) {
    const id = dungeon ? dungeon.id : 'forest';
    const biome = biomeById.get(id) || BIOMES[0];
    active = id;
    const p = biome.props;
    // tall dressing
    show('treeA', p.trees * 0.55);
    show('treeB', p.trees * 0.45);
    show('pine', p.pines);
    show('pineSnow', p.snow * 0.7);
    show('deadTree', p.snow * 0.3);
    // low dressing
    show('bush', p.bushes);
    show('plant', p.plants);
    show('flowers', p.plants * 0.6);
    show('log', p.trees ? 8 : 0);
    show('rockMoss', p.rocks * 0.25);
    show('rockSnow', p.snow ? p.rocks * 0.4 : 0);
    show('rockA', p.rocks * 0.2);
    show('column', p.columns * 0.65);
    show('columnB', p.columns * 0.4);
    show('statue', id === 'gold' ? 8 : id === 'stone' ? 5 : 0);
    show('crate', p.metal * 0.45);
    show('barrel', p.metal * 0.4);
    show('torch', p.metal * 0.3 + (id === 'fire' ? 6 : 0));
    show('spikes', p.metal * 0.25);
    show('coins', p.gold * 0.5);
    show('candelabrum', p.gold * 0.2);
    show('skull', id === 'stone' || id === 'gold' ? 12 : id === 'fire' ? 8 : 0);
    show('bones', id === 'stone' || id === 'gold' ? 14 : 0);
    show('gear', p.metal * 0.4);
    show('rail', id === 'gold' ? 14 : 0);
    show('obsidian', p.fire * 0.6);
    show('vent', p.fire * 0.45);

    // ground patches: one texture per dungeon, tinted by its palette
    if (!decalTex.has(id)) decalTex.set(id, decalTexture(id, rng));
    decalMat.map = decalTex.get(id);
    decalMat.color.setHex(id === 'ice' ? 0xe8f6ff : 0xffffff);
    // a ground patch is a whisper of colour, not a paint bucket: at 30 % it
    // reads as moss / gravel / frost on the flagstones without hiding them
    decalMat.opacity = id === 'fire' ? 0.42 : id === 'ice' ? 0.22 : 0.24;
    decalMat.needsUpdate = true;
    decals.count = Math.min(DECALS, Math.round(p.decals * 0.5));
    decals.visible = decals.count > 0;

    // embers only in the fire dungeon
    emberMat.opacity = id === 'fire' ? 0.85 : 0;

    // family-level colour shifts per dungeon (steel is cold, gold warm…)
    if (families.statue) families.statue.mat.color.setHex(theme && theme.accentHex ? 0xffffff : 0xffffff);
    if (families.coins) families.coins.mat.emissive.setHex(id === 'gold' ? 0x3a2804 : 0x201404);
  }

  let t = 0;
  function update(dt, camera) {
    t += dt;
    if (active === 'fire' && emberMat.opacity > 0) {
      const hx = camera ? camera.position.x : 0;
      const hz = camera ? camera.position.z : 0;
      for (let i = 0; i < EMBERS; i++) {
        emberPos[i * 3] += emberVel[i * 3] * dt;
        emberPos[i * 3 + 1] += emberVel[i * 3 + 1] * dt;
        emberPos[i * 3 + 2] += emberVel[i * 3 + 2] * dt;
        if (emberPos[i * 3 + 1] > 3.2) {
          emberPos[i * 3] = hx + (rng() - 0.5) * 22;
          emberPos[i * 3 + 1] = 0.05;
          emberPos[i * 3 + 2] = hz + (rng() - 0.5) * 22;
        }
      }
      emberGeo.attributes.position.needsUpdate = true;
    }
    // torches and vents flicker by pulsing their emissive
    if (families.torch) families.torch.mat.emissiveIntensity = 1 + Math.sin(t * 6.2) * 0.25;
  }

  function dispose() {
    decalTex.forEach((tex) => tex.dispose());
    decalTex.clear();
    disposables.forEach((d) => d.dispose?.());
  }

  return { setBiome, update, dispose, families };
}
