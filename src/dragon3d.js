/**
 * Procedural 3D dragon built from the hatched record.
 *
 * Every one of the six rolled parts changes something you can actually see:
 *   body  → scale colour / metalness / emissive veins
 *   wings → wing silhouette family + flap motion + membrane colour
 *   horns → horn geometry + colour
 *   eyes  → emissive eye colour
 *   acc   → collar + pendant gem
 *   bg    → adds a floating halo sigil behind the wings
 * and the dragon's element drives the whole palette plus the orbiting aura.
 */
import * as THREE from 'three';
import { dragonElement } from './dragon.js';
import { mergeSiblingsByMaterial } from './merge-parts.js';
import { PART_BY_ID } from './dragon-parts.js';

/* ------------------------------------------------------------- palette -- */

const PALETTE = {
  fire: {
    body: 0x3a1210, crest: 0x8a2a12, belly: 0xff7a2e, glow: 0xff4d0a,
    eye: 0xffb347, horn: 0xffd9b0, membrane: 0xb8321a, metal: 0.18, rough: 0.5,
    aura: 0xff8a3c, trim: 0xffb066, vein: 0xff5a12,
  },
  ice: {
    body: 0xbde9fb, crest: 0x86cfe8, belly: 0xeafaff, glow: 0x66d8ff,
    eye: 0x7fe8ff, horn: 0xdff6ff, membrane: 0xcdf2ff, metal: 0.1, rough: 0.18,
    aura: 0x8fe6ff, trim: 0xa9ecff, vein: 0x66d8ff,
  },
  thunder: {
    body: 0x2a1f52, crest: 0x4b338f, belly: 0xa88cff, glow: 0x8a5cff,
    eye: 0xc9a6ff, horn: 0xf0e6ff, membrane: 0x7a5cff, metal: 0.3, rough: 0.4,
    aura: 0xbb8cff, trim: 0xd8bcff, vein: 0x9a6bff,
  },
  forest: {
    body: 0x1f3a1c, crest: 0x3f6b2f, belly: 0xa6d37e, glow: 0x8fe06a,
    eye: 0xd6ff8f, horn: 0xcfe3a0, membrane: 0x6f9f4a, metal: 0.08, rough: 0.72,
    aura: 0xa6d37e, trim: 0xd8f0a8, vein: 0x8fe06a,
  },
  gold: {
    body: 0x7a4a10, crest: 0xffc23d, belly: 0xffe7a3, glow: 0xffb01e,
    eye: 0xffd35c, horn: 0xfff0b8, membrane: 0xffd76a, metal: 0.95, rough: 0.24,
    aura: 0xffd35c, trim: 0xffe9a6, vein: 0xffc23d,
  },
  diamond: {
    body: 0x15161c, crest: 0x262834, belly: 0x39425c, glow: 0x9fc4d8,
    eye: 0x8fe8d8, horn: 0xdde6f2, membrane: 0xc9d8e8, metal: 0.22, rough: 0.36,
    aura: 0xdff3ff, trim: 0xffffff, vein: 0x222638,
  },
  white: {
    body: 0xf2e6d2, crest: 0xdccbb3, belly: 0xfffaf0, glow: 0xffe6c2,
    eye: 0xffd79a, horn: 0xfff6e6, membrane: 0xfff8ec, metal: 0.12, rough: 0.45,
    aura: 0xffe6c2, trim: 0xfff3dc, vein: 0xffd9a8,
  },
  spotted: {
    body: 0x2fa89a, crest: 0x1d7f77, belly: 0xa8f0e0, glow: 0x6ff0d4,
    eye: 0x9ff5dc, horn: 0xd9fff6, membrane: 0x8fe8d8, metal: 0.22, rough: 0.4,
    aura: 0x9ff5dc, trim: 0xd9fff6, vein: 0x6ff0d4,
  },
};

export function paletteFor(element) {
  return PALETTE[element] || PALETTE.white;
}

const RARITY_RANK = { common: 0, rare: 1, epic: 2, legendary: 3 };

/* ------------------------------------------------------------- helpers -- */

/** Tapered tube along a catmull-rom curve (horns, tail, neck). */
export function taperTube(points, r0, r1, tubular = 16, radial = 8) {
  const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)));
  const frames = curve.computeFrenetFrames(tubular, false);
  const pos = [];
  const nor = [];
  const idx = [];
  const p = new THREE.Vector3();
  const n = new THREE.Vector3();
  for (let i = 0; i <= tubular; i++) {
    const u = i / tubular;
    curve.getPoint(u, p);
    const r = r0 + (r1 - r0) * u;
    const N = frames.normals[Math.min(i, frames.normals.length - 1)];
    const B = frames.binormals[Math.min(i, frames.binormals.length - 1)];
    for (let j = 0; j <= radial; j++) {
      const v = (j / radial) * Math.PI * 2;
      n.set(
        Math.cos(v) * N.x + Math.sin(v) * B.x,
        Math.cos(v) * N.y + Math.sin(v) * B.y,
        Math.cos(v) * N.z + Math.sin(v) * B.z
      ).normalize();
      pos.push(p.x + n.x * r, p.y + n.y * r, p.z + n.z * r);
      nor.push(n.x, n.y, n.z);
    }
  }
  for (let i = 0; i < tubular; i++) {
    for (let j = 0; j < radial; j++) {
      const a = i * (radial + 1) + j;
      const b = a + radial + 1;
      idx.push(a, b, a + 1, b, b + 1, a + 1);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setIndex(idx);
  return g;
}

function mat(color, opts = {}) {
  return new THREE.MeshStandardMaterial({
    color,
    flatShading: opts.flat !== false,
    metalness: opts.metal ?? 0.2,
    roughness: opts.rough ?? 0.5,
    emissive: opts.emissive ?? 0x000000,
    emissiveIntensity: opts.emissiveIntensity ?? 0.6,
    transparent: !!opts.transparent,
    opacity: opts.opacity ?? 1,
    side: opts.side ?? THREE.FrontSide,
    depthWrite: opts.depthWrite !== false,
  });
}

/** Flat polygon panel (wings, fins) in the local XY plane. */
function panel(points, material) {
  const shape = new THREE.Shape(points.map(([x, y]) => new THREE.Vector2(x, y)));
  const geo = new THREE.ShapeGeometry(shape, 8);
  const m = new THREE.Mesh(geo, material);
  m.rotation.x = -Math.PI / 2;
  return m;
}

/* ---------------------------------------------------------------- wings -- */

/**
 * Wing families, keyed by the rolled wing part's element.
 * Each builder returns a Group whose local +X is the wing span.
 */
function buildWing(element, pal, rank) {
  const g = new THREE.Group();
  const glow = 0.35 + rank * 0.24;
  const membraneMat = mat(pal.membrane, {
    flat: false,
    metal: pal.metal * 0.6,
    rough: pal.rough,
    emissive: pal.glow,
    emissiveIntensity: 0.12 + rank * 0.1,
    transparent: true,
    opacity: 0.94,
    side: THREE.DoubleSide,
  });
  const boneMat = mat(pal.horn, { metal: 0.25, rough: 0.45, emissive: pal.glow, emissiveIntensity: 0.1 });

  const addSpar = (a, b, r = 0.028) => {
    const dir = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
    const len = dir.length();
    const geo = new THREE.CylinderGeometry(r * 0.55, r, len, 6);
    const m = new THREE.Mesh(geo, boneMat);
    m.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
    g.add(m);
    return m;
  };

  if (element === 'ice' || element === 'diamond') {
    // crystal shards fanning from the shoulder
    const shardMat = mat(element === 'ice' ? 0xd8f6ff : 0xffffff, {
      metal: 0.5,
      rough: 0.08,
      emissive: pal.glow,
      emissiveIntensity: 0.35 + rank * 0.12,
      transparent: true,
      opacity: 0.92,
    });
    const cfg = [
      [1.15, 0.1, -0.16, 0.36],
      [0.95, 0.24, -0.42, 0.29],
      [0.78, 0.02, -0.66, 0.24],
      [0.5, 0.36, -0.5, 0.18],
    ];
    for (const [len, y, z, r] of cfg) {
      const geo = new THREE.ConeGeometry(r, len, 4, 1);
      const m = new THREE.Mesh(geo, shardMat);
      m.position.set(len * 0.48, y + 0.1, z * 0.5);
      m.rotation.z = -Math.PI / 2 + 0.22;
      m.rotation.x = z * 0.9;
      m.rotation.y = Math.PI / 4;
      g.add(m);
    }
    addSpar([0.05, 0.1, 0], [0.85, 0.16, -0.18], 0.035);
    return g;
  }

  if (element === 'forest') {
    // three broad leaf blades with a vein
    const leafMat = mat(pal.membrane, {
      flat: false,
      rough: 0.62,
      metal: 0.05,
      emissive: pal.glow,
      emissiveIntensity: 0.16,
      side: THREE.DoubleSide,
    });
    for (const [i, cfg] of [
      [0.0, 1.05, 0.46, 0.2],
      [-0.34, 0.92, 0.38, 0.16],
      [0.34, 0.86, 0.34, 0.14],
    ].entries()) {
      const [zOff, len, w, lift] = cfg;
      const leaf = panel(
        [
          [0, 0],
          [len * 0.45, w],
          [len, 0.02],
          [len * 0.45, -w],
        ],
        leafMat
      );
      leaf.position.set(0.06, lift + 0.12 + i * 0.02, zOff);
      leaf.rotation.z = -0.06 * i;
      g.add(leaf);
      addSpar([0.02, lift + 0.12, zOff], [len * 0.92, lift + 0.14, zOff], 0.018);
    }
    return g;
  }

  if (element === 'white' || element === 'gold') {
    // layered feathers, curving up and back
    const featherMat = mat(element === 'gold' ? 0xffe08a : pal.membrane, {
      flat: false,
      metal: element === 'gold' ? 0.85 : 0.1,
      rough: element === 'gold' ? 0.3 : 0.55,
      emissive: pal.glow,
      emissiveIntensity: 0.16 + rank * 0.08,
      side: THREE.DoubleSide,
    });
    for (let i = 0; i < 6; i++) {
      const len = 0.55 + i * 0.14;
      const feather = panel(
        [
          [0, 0],
          [len * 0.5, 0.17],
          [len, 0.05],
          [len * 0.5, -0.15],
        ],
        featherMat
      );
      feather.position.set(0.05, 0.14 + i * 0.035, -0.05 - i * 0.1);
      feather.rotation.z = -0.12 + i * 0.1;
      feather.rotation.y = -0.12 * i;
      g.add(feather);
    }
    addSpar([0.02, 0.12, 0], [0.95, 0.3, -0.42], 0.03);
    return g;
  }

  if (element === 'spotted') {
    // soft rounded fin with light dots
    const fin = panel(
      [
        [0, 0],
        [0.55, 0.36],
        [1.05, 0.2],
        [1.0, -0.28],
        [0.5, -0.4],
        [0.06, -0.16],
      ],
      membraneMat
    );
    fin.position.set(0.04, 0.12, -0.06);
    g.add(fin);
    const dotMat = mat(0xffffff, { emissive: pal.glow, emissiveIntensity: 0.9, rough: 0.3 });
    const dots = [
      [0.4, -0.02],
      [0.62, 0.16],
      [0.78, -0.16],
      [0.9, 0.04],
    ];
    for (const [x, z] of dots) {
      const d = new THREE.Mesh(new THREE.SphereGeometry(0.045, 6, 5), dotMat);
      d.position.set(x, 0.2, z - 0.02);
      g.add(d);
    }
    addSpar([0.03, 0.14, 0], [0.92, 0.2, -0.08], 0.03);
    return g;
  }

  // fire / thunder → bat membrane with a swept leading edge and scalloped trail
  const jag = element === 'thunder' ? 0.06 : 0.03;
  const mem = panel(
    [
      [0, 0],
      [0.3, -0.18],
      [0.82, -0.2],
      [1.32, -0.04],
      [1.16, 0.24 + jag],
      [1.24, 0.46 + jag],
      [0.96, 0.36],
      [1.0, 0.66 + jag],
      [0.72, 0.5],
      [0.74, 0.82 + jag],
      [0.46, 0.6],
      [0.4, 0.9 + jag],
      [0.16, 0.62],
      [0.02, 0.68],
    ],
    membraneMat
  );
  mem.position.set(0.02, 0.12, -0.02);
  g.add(mem);
  addSpar([0.02, 0.12, 0], [0.46, 0.12, -0.14]);
  addSpar([0.46, 0.12, -0.14], [1.3, 0.12, -0.04], 0.022);
  addSpar([0.46, 0.12, -0.14], [0.72, 0.10, 0.5], 0.016);
  addSpar([0.02, 0.12, 0], [0.16, 0.10, 0.62], 0.02);
  // claw tip glow
  const tip = new THREE.Mesh(
    new THREE.ConeGeometry(0.055, 0.22, 5),
    mat(pal.trim, { emissive: pal.glow, emissiveIntensity: 0.7 + glow * 0.4, metal: 0.6, rough: 0.2 })
  );
  tip.position.set(1.34, 0.16, -0.04);
  tip.rotation.z = -Math.PI / 2 + 0.3;
  g.add(tip);
  return g;
}

/* ---------------------------------------------------------------- horns -- */

function buildHorns(element, pal, rank, side) {
  const g = new THREE.Group();
  const hornMat = mat(pal.horn, {
    metal: element === 'gold' ? 0.9 : 0.25,
    rough: element === 'gold' ? 0.25 : 0.42,
    emissive: pal.glow,
    emissiveIntensity: element === 'gold' ? 0.2 : 0.08 + rank * 0.05,
  });
  const s = side; // +1 right, -1 left

  if (element === 'forest') {
    // branching antler
    g.add(new THREE.Mesh(taperTube([[0, 0, 0], [s * 0.08, 0.16, -0.04], [s * 0.14, 0.34, -0.14]], 0.05, 0.022), hornMat));
    g.add(new THREE.Mesh(taperTube([[s * 0.08, 0.16, -0.04], [s * 0.2, 0.28, -0.02], [s * 0.26, 0.38, 0.04]], 0.028, 0.008), hornMat));
    g.add(new THREE.Mesh(taperTube([[s * 0.12, 0.26, -0.1], [s * 0.05, 0.4, -0.16], [s * 0.02, 0.5, -0.24]], 0.022, 0.007), hornMat));
    return g;
  }
  if (element === 'ice' || element === 'diamond') {
    // cluster of crystal spikes
    const cfg = [
      [0.0, 0.26, -0.02, 0.075, 0.16],
      [s * 0.1, 0.2, -0.08, 0.06, -0.5],
      [s * 0.02, 0.18, -0.14, 0.05, 1.0],
    ];
    for (const [x, h, z, r, tilt] of cfg) {
      const spike = new THREE.Mesh(new THREE.ConeGeometry(r, h, 5), mat(element === 'ice' ? 0xdff6ff : 0xffffff, {
        metal: 0.4,
        rough: 0.1,
        emissive: pal.glow,
        emissiveIntensity: 0.4,
        transparent: true,
        opacity: 0.95,
      }));
      spike.position.set(x, h * 0.4, z);
      spike.rotation.z = tilt * 0.4 + s * 0.25;
      spike.rotation.x = -0.3;
      g.add(spike);
    }
    return g;
  }
  if (element === 'thunder') {
    // zig-zag lightning horn
    const pts = [
      [0, 0, 0],
      [s * 0.1, 0.14, -0.02],
      [s * 0.02, 0.24, -0.1],
      [s * 0.16, 0.36, -0.14],
      [s * 0.06, 0.46, -0.22],
    ];
    g.add(new THREE.Mesh(taperTube(pts, 0.06, 0.006, 18, 6), hornMat));
    return g;
  }
  if (element === 'gold') {
    // royal crown spike
    const crown = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.3, 6), hornMat);
    crown.position.set(s * 0.09, 0.2, 0);
    crown.rotation.z = s * 0.25;
    g.add(crown);
    const jewel = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.045, 0),
      mat(0xff4d6d, { emissive: 0xff2d55, emissiveIntensity: 1.2, metal: 0.8, rough: 0.15 })
    );
    jewel.position.set(s * 0.09, 0.12, 0.05);
    g.add(jewel);
    return g;
  }
  if (element === 'spotted') {
    // short rounded nubs
    const nub = new THREE.Mesh(new THREE.CapsuleGeometry(0.06, 0.1, 4, 8), hornMat);
    nub.position.set(s * 0.11, 0.1, -0.02);
    nub.rotation.z = s * 0.3;
    g.add(nub);
    return g;
  }
  // white / fire / fallback → elegant swept-back horn
  const pts = [
    [0, 0, 0],
    [s * 0.1, 0.16, -0.05],
    [s * 0.18, 0.3, -0.18],
    [s * 0.2, 0.36, -0.34],
  ];
  g.add(new THREE.Mesh(taperTube(pts, 0.07, 0.008, 18, 7), hornMat));
  return g;
}

/* ----------------------------------------------------------------- build -- */

/**
 * @param dragon stored dragon record {parts, rarity, ...}
 * @param opts { scale, aura:boolean }
 * @returns { group, update(dt,state), dispose(), mouth:Object3D, height }
 */
export function buildDragon3D(dragon, opts = {}) {
  const element = dragonElement(dragon);
  const pal = paletteFor(element);
  const rank = RARITY_RANK[dragon.rarity] || 0;
  const wingEl = (PART_BY_ID[`wings:${dragon.parts.wings}`] || {}).element || element;
  const hornEl = (PART_BY_ID[`horns:${dragon.parts.horns}`] || {}).element || element;
  const eyeEl = (PART_BY_ID[`eyes:${dragon.parts.eyes}`] || {}).element || element;
  const accEl = (PART_BY_ID[`acc:${dragon.parts.acc}`] || {}).element || element;
  const bgEl = (PART_BY_ID[`bg:${dragon.parts.bg}`] || {}).element || element;

  const root = new THREE.Group();
  const bodyG = new THREE.Group(); // bobs / leans
  root.add(bodyG);
  const scale = (opts.scale ?? 1) * (0.98 + rank * 0.06);
  root.scale.setScalar(scale);

  const skin = mat(pal.body, {
    metal: pal.metal + rank * 0.04,
    rough: pal.rough,
    emissive: pal.vein,
    emissiveIntensity: 0.06 + rank * 0.05,
  });
  const crestMat = mat(pal.crest, {
    metal: pal.metal * 0.8,
    rough: pal.rough * 0.9,
    emissive: pal.glow,
    emissiveIntensity: 0.1 + rank * 0.06,
  });
  const bellyMat = mat(pal.belly, {
    metal: pal.metal * 0.4,
    rough: Math.max(0.2, pal.rough * 0.8),
    emissive: pal.glow,
    emissiveIntensity: 0.12 + rank * 0.08,
  });

  /* ---- torso: a sturdy chest behind the wings, a pinched waist, then a slim
     tail base — from above the outline runs neck → shoulders → waist → tail */
  const torso = new THREE.Mesh(new THREE.SphereGeometry(0.38, 14, 10), skin);
  torso.scale.set(0.72, 0.82, 1.28);
  torso.position.set(0, 0.97, -0.10);
  bodyG.add(torso);

  const hips = new THREE.Mesh(new THREE.SphereGeometry(0.33, 12, 9), skin);
  hips.scale.set(0.76, 0.84, 0.94);
  hips.position.set(0, 0.9, -0.54);
  bodyG.add(hips);

  const chest = new THREE.Mesh(new THREE.SphereGeometry(0.29, 12, 9), skin);
  chest.scale.set(1.02, 1.0, 0.92);
  chest.position.set(0, 1.08, 0.26);
  bodyG.add(chest);

  /* belly plates — a shallow panel that follows the chest/torso curve, so the
     belly never pokes out as a lump in 3/4 view */
  const belly = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 9), bellyMat);
  belly.scale.set(0.66, 0.92, 0.28);
  belly.position.set(0, 0.84, 0.30);
  bodyG.add(belly);
  for (let i = 0; i < 3; i++) {
    const plate = new THREE.Mesh(new THREE.BoxGeometry(0.26 - i * 0.05, 0.03, 0.08), crestMat);
    plate.position.set(0, 0.72 + i * 0.12, 0.34 - i * 0.02);
    plate.rotation.x = 0.3;
    bodyG.add(plate);
  }

  /* back crest spikes along the spine */
  for (let i = 0; i < 5; i++) {
    const spike = new THREE.Mesh(new THREE.ConeGeometry(0.05 - i * 0.005, 0.2 - i * 0.02, 5), crestMat);
    spike.position.set(0, 1.28 - i * 0.045, 0.02 - i * 0.18);
    spike.rotation.x = -0.4 - i * 0.1;
    bodyG.add(spike);
  }

  /* ---- legs: sturdy haunches with claws */
  const clawMat = mat(pal.horn, { metal: 0.4, rough: 0.35 });
  const legs = [];
  const addLeg = (x, z, front) => {
    const leg = new THREE.Group();
    const thigh = new THREE.Mesh(new THREE.CapsuleGeometry(0.125, 0.2, 4, 8), skin);
    thigh.position.y = -0.02;
    if (!front) thigh.scale.set(1.15, 1.0, 1.1);
    leg.add(thigh);
    const shin = new THREE.Mesh(new THREE.CapsuleGeometry(0.085, 0.24, 4, 8), skin);
    shin.position.set(0, -0.26, front ? 0.02 : -0.02);
    leg.add(shin);
    const foot = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.07, 0.24), skin);
    foot.position.set(0, -0.42, 0.06);
    leg.add(foot);
    for (let c = -1; c <= 1; c++) {
      const claw = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.08, 4), clawMat);
      claw.position.set(c * 0.055, -0.43, 0.19);
      claw.rotation.x = Math.PI / 2.1;
      leg.add(claw);
    }
    leg.position.set(x, 0.5, z);
    leg.rotation.z = x > 0 ? -0.08 : 0.08;
    bodyG.add(leg);
    legs.push(leg);
    return leg;
  };
  addLeg(0.24, 0.26, true);
  addLeg(-0.24, 0.26, true);
  addLeg(0.28, -0.42, false);
  addLeg(-0.28, -0.42, false);

  /* ---- neck rising forward out of the chest */
  const neck = new THREE.Mesh(
    taperTube([[0, 1.16, 0.28], [0, 1.36, 0.4], [0, 1.52, 0.5]], 0.145, 0.095, 10, 9),
    skin
  );
  bodyG.add(neck);

  /* ---- head */
  const headG = new THREE.Group();
  headG.position.set(0, 1.66, 0.58);
  bodyG.add(headG);

  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.165, 12, 10), skin);
  skull.scale.set(1.0, 0.95, 1.15);
  headG.add(skull);

  // brow ridges over each eye
  for (const s of [-1, 1]) {
    const ridge = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.045, 0.14), crestMat);
    ridge.position.set(s * 0.085, 0.085, 0.07);
    ridge.rotation.z = s * 0.3;
    ridge.rotation.x = 0.1;
    headG.add(ridge);
  }

  // tapered snout
  const snout = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.082, 0.24, 8), skin);
  snout.rotation.x = Math.PI / 2;
  snout.position.set(0, -0.045, 0.18);
  headG.add(snout);
  const noseTip = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 6), skin);
  noseTip.scale.set(1, 0.82, 0.8);
  noseTip.position.set(0, -0.045, 0.3);
  headG.add(noseTip);
  // nostrils
  for (const s of [-1, 1]) {
    const n = new THREE.Mesh(new THREE.SphereGeometry(0.016, 5, 4), new THREE.MeshBasicMaterial({ color: 0x120a14 }));
    n.position.set(s * 0.024, -0.025, 0.335);
    headG.add(n);
  }
  // lower jaw
  const jaw = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.038, 0.2), bellyMat);
  jaw.position.set(0, -0.1, 0.17);
  headG.add(jaw);
  // mouth line
  const mouth = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.012, 0.15), new THREE.MeshBasicMaterial({ color: 0x1a0d18 }));
  mouth.position.set(0, -0.08, 0.19);
  headG.add(mouth);

  /* cheek spikes */
  for (const s of [-1, 1]) {
    const cheek = new THREE.Mesh(new THREE.ConeGeometry(0.028, 0.13, 4), crestMat);
    cheek.position.set(s * 0.18, -0.02, -0.01);
    cheek.rotation.z = s * -1.5;
    cheek.rotation.y = s * 0.4;
    headG.add(cheek);
  }

  /* ---- eyes: glowing iris + slit pupil (rolled eyes part → colour) */
  const eyePal = PALETTE[eyeEl] || pal;
  const eyeMat = new THREE.MeshStandardMaterial({
    color: eyePal.eye,
    emissive: eyePal.eye,
    emissiveIntensity: 2.4 + rank * 0.4,
    roughness: 0.15,
    metalness: 0.1,
    toneMapped: false,
  });
  const pupilMat = new THREE.MeshBasicMaterial({ color: 0x0a0610, toneMapped: false });
  for (const s of [-1, 1]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.062, 10, 8), eyeMat);
    eye.position.set(s * 0.105, 0.03, 0.095);
    eye.scale.set(0.55, 1.0, 0.85);
    eye.rotation.z = s * 0.3;
    eye.rotation.y = s * -0.3;
    headG.add(eye);
    const pupil = new THREE.Mesh(new THREE.BoxGeometry(0.013, 0.07, 0.02), pupilMat);
    pupil.position.set(s * 0.128, 0.03, 0.115);
    pupil.rotation.z = s * 0.3;
    headG.add(pupil);
    const glow = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: radialTexture(),
        color: eyePal.eye,
        blending: THREE.AdditiveBlending,
        transparent: true,
        depthWrite: false,
        opacity: 0.5,
        toneMapped: false,
      })
    );
    glow.scale.setScalar(0.3);
    glow.position.set(s * 0.12, 0.03, 0.12);
    headG.add(glow);
  }

  /* ---- horns (rolled horns part → shape + colour) */
  for (const s of [-1, 1]) {
    const h = buildHorns(hornEl, paletteFor(hornEl), rank, s);
    h.position.set(s * 0.085, 0.085, -0.05);
    h.rotation.x = -0.22;
    h.scale.setScalar(0.92);
    headG.add(h);
  }

  /* ---- wings (rolled wings part → family + colour)
     buildWing spans toward local +X, so the left wing is mirrored to span
     toward -X. Both roots sit on the shoulders (chest height, just behind the
     neck) and open outward instead of crossing over the back. */
  const wingL = new THREE.Group();
  const wingR = new THREE.Group();
  wingL.rotation.x = -0.26;
  wingR.rotation.x = -0.26;
  wingL.position.set(-0.27, 1.05, 0.1);
  wingR.position.set(0.27, 1.05, 0.1);
  wingL.scale.setScalar(0.76);
  wingR.scale.setScalar(0.76);
  const lWing = buildWing(wingEl, paletteFor(wingEl), rank);
  lWing.scale.x = -1; // span toward the dragon's own left (-X)
  wingL.add(lWing);
  wingR.add(buildWing(wingEl, paletteFor(wingEl), rank)); // span toward +X
  bodyG.add(wingL, wingR);

  /* ---- tail */
  const tailSegs = [];
  const tailPivot = new THREE.Group();
  tailPivot.position.set(0, 0.84, -0.74);
  bodyG.add(tailPivot);
  let parent = tailPivot;
  let r = 0.12;
  for (let i = 0; i < 6; i++) {
    const seg = new THREE.Group();
    const len = 0.2 - i * 0.015;
    const mesh = new THREE.Mesh(new THREE.ConeGeometry(r, len + 0.06, 7), i % 2 ? crestMat : skin);
    mesh.rotation.x = Math.PI / 2;
    mesh.position.z = -len / 2 - 0.02;
    seg.add(mesh);
    const spike = new THREE.Mesh(new THREE.ConeGeometry(0.025, 0.09, 4), crestMat);
    spike.position.set(0, r * 0.85, -len * 0.5);
    spike.rotation.x = -0.4;
    seg.add(spike);
    seg.position.z = i === 0 ? 0 : -0.16;
    parent.add(seg);
    parent = seg;
    tailSegs.push(seg);
    r *= 0.78;
  }
  const tip = new THREE.Mesh(new THREE.ConeGeometry(0.085, 0.24, 5), crestMat);
  tip.rotation.x = -Math.PI / 2;
  tip.position.z = -0.18;
  parent.add(tip);

  /* ---- ornament (rolled acc part → collar + pendant) */
  const accPal = PALETTE[accEl] || pal;
  const collarMat = mat(rank >= 2 ? 0xffe08a : accPal.trim, {
    metal: 0.9,
    rough: 0.28,
    emissive: accPal.glow,
    emissiveIntensity: 0.3,
  });
  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.03, 6, 18), collarMat);
  collar.position.set(0, 1.2, 0.34);
  collar.rotation.x = Math.PI / 2 - 0.4;
  bodyG.add(collar);

  const pendant = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.075, 0),
    new THREE.MeshStandardMaterial({
      color: accPal.trim,
      emissive: accPal.glow,
      emissiveIntensity: 1.3,
      metalness: 0.7,
      roughness: 0.15,
      toneMapped: false,
    })
  );
  pendant.position.set(0, 1.03, 0.46);
  bodyG.add(pendant);
  const pendantGlow = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: radialTexture(),
      color: accPal.glow,
      blending: THREE.AdditiveBlending,
      transparent: true,
      depthWrite: false,
      opacity: 0.6,
      toneMapped: false,
    })
  );
  pendantGlow.scale.setScalar(0.34);
  pendantGlow.position.copy(pendant.position);
  bodyG.add(pendantGlow);

  /* ---- bg part → a thin sigil floating behind the shoulders (never a hoop
     around the hips) */
  const halo = new THREE.Mesh(
    new THREE.TorusGeometry(0.66, 0.005, 4, 64),
    new THREE.MeshBasicMaterial({
      color: (PALETTE[bgEl] || pal).aura,
      transparent: true,
      opacity: 0.3 + rank * 0.08,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      toneMapped: false,
    })
  );
  halo.position.set(0, 1.1, -0.3);
  halo.rotation.x = -Math.PI / 2 + 0.22;
  bodyG.add(halo);

  /* rarity ring on the ground */
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(0.62, 0.7, 48),
    new THREE.MeshBasicMaterial({
      color: rarityColor(dragon.rarity),
      transparent: true,
      opacity: 0.2 + rank * 0.1,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
      toneMapped: false,
    })
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.03;
  root.add(ring);

  /* ---- element aura motes */
  let aura = null;
  let auraPos = null;
  if (opts.aura !== false) {
    const COUNT = 70;
    const pos = new Float32Array(COUNT * 3);
    const seeds = new Float32Array(COUNT * 3);
    for (let i = 0; i < COUNT; i++) {
      seeds[i * 3] = Math.random() * Math.PI * 2;
      seeds[i * 3 + 1] = 0.5 + Math.random() * 1.5;
      seeds[i * 3 + 2] = 0.4 + Math.random() * 0.62;
      pos[i * 3 + 1] = Math.random() * 2;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const material = new THREE.PointsMaterial({
      size: 0.15 + rank * 0.015,
      map: radialTexture(),
      color: pal.aura,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      opacity: 0.9,
      sizeAttenuation: true,
      toneMapped: false,
    });
    aura = new THREE.Points(geo, material);
    aura.frustumCulled = false;
    root.add(aura);
    auraPos = { arr: pos, seeds, count: COUNT, geo };
  }

  /* mouth anchor for projectiles */
  const mouthAnchor = new THREE.Object3D();
  mouthAnchor.position.set(0, -0.03, 0.34);
  headG.add(mouthAnchor);

  /* --------------------------------------------------------------- anim */
  let t = Math.random() * 10;
  let attackPulse = 0;
  const state = { moving: 0, hurt: 0 };

  function update(dt, s = {}) {
    t += dt;
    state.moving += ((s.moving ?? 0) - state.moving) * Math.min(1, dt * 8);
    if (s.aim !== undefined) {
      let diff = s.aim - root.rotation.y;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      root.rotation.y += diff * Math.min(1, dt * 12);
    }
    if (s.hurt) state.hurt = Math.min(1, state.hurt + s.hurt);

    const mv = state.moving;
    const haste = s.haste || 0;
    const flap = 7.0 + mv * 5 + haste * 6;
    const amp = 0.42 + mv * 0.26 + haste * 0.22;

    // mirror-symmetric flap: the left wing's span points along -X, so its
    // sign is the opposite of the right wing's on both axes
    wingL.rotation.z = -(0.3 + Math.sin(t * flap) * amp * 0.45);
    wingR.rotation.z = 0.3 + Math.sin(t * flap) * amp * 0.45;
    wingL.rotation.y = -(0.16 + Math.sin(t * flap + 0.6) * 0.07);
    wingR.rotation.y = 0.16 + Math.sin(t * flap + 0.6) * 0.07;

    bodyG.position.y = Math.sin(t * 2.1) * 0.022 + Math.abs(Math.sin(t * 9)) * 0.05 * mv;
    bodyG.rotation.x = -mv * 0.09 + Math.sin(t * 2.1) * 0.01;
    bodyG.rotation.z = Math.sin(t * 4.2) * 0.018 * (0.4 + mv);

    legs.forEach((leg, i) => {
      leg.rotation.x = Math.sin(t * 12 + (i % 2 ? Math.PI : 0)) * 0.42 * mv;
    });

    tailSegs.forEach((seg, i) => {
      seg.rotation.y = Math.sin(t * 3.2 - i * 0.55) * (0.1 + mv * 0.08) + (i === 0 ? -(s.turnLag || 0) : 0);
      seg.rotation.x = Math.sin(t * 2.4 - i * 0.4) * 0.04;
    });

    let headDiff = 0;
    if (s.aim !== undefined) {
      headDiff = s.aim - root.rotation.y;
      while (headDiff > Math.PI) headDiff -= Math.PI * 2;
      while (headDiff < -Math.PI) headDiff += Math.PI * 2;
      headDiff = Math.max(-0.45, Math.min(0.45, headDiff));
    }
    headG.rotation.y += (headDiff * 0.55 - headG.rotation.y) * Math.min(1, dt * 6);
    headG.rotation.x = Math.sin(t * 2.3) * 0.03;

    if (s.attack) attackPulse = 1;
    if (attackPulse > 0) {
      attackPulse = Math.max(0, attackPulse - dt * 6);
      const k = Math.sin(attackPulse * Math.PI);
      headG.position.z = 0.64 + k * 0.06;
      jaw.scale.y = 1 + k * 2.2;
      jaw.position.y = -0.105 - k * 0.025;
    } else {
      headG.position.z = 0.64;
      jaw.scale.y = 1;
      jaw.position.y = -0.105;
    }

    if (state.hurt > 0) {
      state.hurt = Math.max(0, state.hurt - dt * 4);
      skin.emissiveIntensity = 0.06 + state.hurt * 1.5;
      skin.emissive.setHex(state.hurt > 0.02 ? 0xff2f4d : pal.vein);
    }

    halo.rotation.z += dt * 0.5;
    halo.material.opacity = 0.16 + Math.sin(t * 2) * 0.05 + rank * 0.06;
    pendant.rotation.y += dt * 1.4;
    pendantGlow.material.opacity = 0.42 + Math.sin(t * 3) * 0.16;
    ring.material.opacity = 0.14 + Math.sin(t * 1.7) * 0.05 + rank * 0.07;
    ring.rotation.z += dt * 0.25;

    if (aura) {
      const arr = auraPos.arr;
      for (let i = 0; i < auraPos.count; i++) {
        const ph = auraPos.seeds[i * 3];
        const top = auraPos.seeds[i * 3 + 1];
        const rad = auraPos.seeds[i * 3 + 2];
        const speed = 0.35 + (i % 5) * 0.06;
        let y = arr[i * 3 + 1] + dt * speed;
        if (y > top) y = 0.05;
        arr[i * 3 + 1] = y;
        const a = ph + t * (0.5 + (i % 3) * 0.2);
        arr[i * 3] = Math.cos(a) * (rad + 0.12) * (0.6 + y * 0.35);
        arr[i * 3 + 2] = Math.sin(a) * (rad + 0.12) * (0.6 + y * 0.35);
      }
      auraPos.geo.attributes.position.needsUpdate = true;
      aura.material.opacity = 0.55 + Math.sin(t * 2.4) * 0.15 + haste * 0.3;
    }
  }

  function dispose() {
    root.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
      if (o.material) {
        const mats = Array.isArray(o.material) ? o.material : [o.material];
        mats.forEach((m) => {
          if (m.map && m.map.dispose) m.map.dispose();
          m.dispose();
        });
      }
    });
  }

  // bake the static part meshes together (see mergeSiblingsByMaterial) after
  // every part is in place and before the animation closes over them
  const mergeReport = mergeSiblingsByMaterial(root, new Set([jaw, halo, pendant, ring]));

  return { group: root, update, dispose, mouth: mouthAnchor, headG, bodyG, state, mergeReport };
}

export function rarityColor(rarity) {
  return { common: 0xa9b8cf, rare: 0x3fc8ff, epic: 0xb673ff, legendary: 0xffd24d }[rarity] || 0xa9b8cf;
}

/* shared radial glow sprite */
let _radial = null;
function radialTexture() {
  // a fresh texture per call: these live inside a scene that may be disposed
  // when the arena is rebuilt, and a cached texture would be disposed with it
  const size = 64;
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const x = c.getContext('2d');
  const g = x.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.25, 'rgba(255,255,255,0.85)');
  g.addColorStop(0.55, 'rgba(255,255,255,0.25)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g;
  x.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

export { radialTexture };
