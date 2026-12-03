/**
 * Elemental skill cinematography.
 *
 * Every element skill used to be a single coloured ring. This module turns each
 * one into a layered 3D spell: a rotating ground rune, a radial ray burst,
 * stacked shockwave tori, crystal spikes, light pillars, flying shards and a
 * glowing core — plus sky strikes on every chained target.
 *
 * The camera looks almost straight down (76°), so the composition leans on
 * shapes that survive foreshortening: floor runes, radial spokes, expanding
 * rings and spikes that grow out of the ground. Vertical light pillars are made
 * tall enough to read as beams, not capsules.
 *
 * Everything is pooled: a fixed number of rigs is created once with the run's
 * element and a cast simply re-arms a free rig. No geometry or material is
 * allocated during combat, so there is no GC churn and nothing leaks.
 */
import * as THREE from 'three';
import { runeCircleTexture, shockRingTexture, glowDiscTexture, softDotTexture } from './textures.js';

const TAU = Math.PI * 2;
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
/** Shard budget per cast (was 40): 32 still fills the spell's spread evenly. */
const SHARD_MAX = 32;

export const SKILL_PALETTE = {
  // saturated hues survive additive blending; the `hot` tone is reserved for
  // cores and shards so the big shapes keep their colour instead of clipping
  // to white
  fire: { main: 0xff5a10, hot: 0xffc44d, deep: 0x8f1200, ground: 0xff7a2e },
  ice: { main: 0x3cc4ff, hot: 0xd6f7ff, deep: 0x0f45b8, ground: 0x7fdcff },
  thunder: { main: 0x8f45ff, hot: 0xe2ccff, deep: 0x350aa8, ground: 0xb183ff },
  forest: { main: 0x63cf36, hot: 0xd8ff8a, deep: 0x145a20, ground: 0x8ada5a },
  gold: { main: 0xffb000, hot: 0xffe98a, deep: 0x8a5200, ground: 0xffc23a },
  diamond: { main: 0x6fc8ff, hot: 0xf2fbff, deep: 0x1f6fc0, ground: 0xcdeeff },
  white: { main: 0xffc87a, hot: 0xfff6e2, deep: 0xb86a1c, ground: 0xffe6c2 },
  spotted: { main: 0x22e0b4, hot: 0xd8fff6, deep: 0x0b7a62, ground: 0x8ff2dc },
};

function mulberry32(a) {
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function canvasTex(w, h, paint) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  paint(c.getContext('2d'), w, h);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

/** Soft vertical gradient for light pillars (bright at the floor, fading up). */
function pillarTexture() {
  return canvasTex(8, 128, (x) => {
    const g = x.createLinearGradient(0, 128, 0, 0);
    g.addColorStop(0, 'rgba(255,255,255,0.98)');
    g.addColorStop(0.22, 'rgba(255,255,255,0.72)');
    g.addColorStop(0.62, 'rgba(255,255,255,0.22)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g;
    x.fillRect(0, 0, 8, 128);
  });
}

/** Radial spoke burst: the "impact flash" that reads from straight above. */
function rayTexture() {
  const S = 512;
  return canvasTex(S, S, (x) => {
    const c = S / 2;
    x.translate(c, c);
    x.lineCap = 'round';
    x.globalCompositeOperation = 'lighter';
    const n = 22;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * TAU + (i % 2 ? 0.05 : -0.03);
      const len = S * (0.34 + 0.14 * ((i * 37) % 11) / 11);
      const w = i % 3 === 0 ? 34 : 18;
      const g = x.createLinearGradient(
        Math.cos(a) * S * 0.03,
        Math.sin(a) * S * 0.03,
        Math.cos(a) * len,
        Math.sin(a) * len
      );
      g.addColorStop(0, 'rgba(255,255,255,0.35)');
      g.addColorStop(0.5, 'rgba(255,255,255,0.95)');
      g.addColorStop(1, 'rgba(255,255,255,0)');
      x.strokeStyle = g;
      x.lineWidth = w;
      x.beginPath();
      x.moveTo(Math.cos(a) * S * 0.03, Math.sin(a) * S * 0.03);
      x.lineTo(Math.cos(a) * len, Math.sin(a) * len);
      x.stroke();
    }
    // hot centre
    const g = x.createRadialGradient(0, 0, 0, 0, 0, S * 0.26);
    g.addColorStop(0, 'rgba(255,255,255,0.95)');
    g.addColorStop(0.38, 'rgba(255,255,255,0.32)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g;
    x.beginPath();
    x.arc(0, 0, S * 0.26, 0, TAU);
    x.fill();
  });
}

/** Jagged ground crack ring: scorched earth / shattered ice. */
function crackTexture() {
  const S = 512;
  return canvasTex(S, S, (x) => {
    const c = S / 2;
    x.translate(c, c);
    x.lineCap = 'round';
    const rnd = mulberry32(1234);
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * TAU + rnd() * 0.2;
      let r = S * 0.12;
      let px = Math.cos(a) * r;
      let py = Math.sin(a) * r;
      x.beginPath();
      x.moveTo(px, py);
      for (let s = 0; s < 6; s++) {
        r += S * (0.05 + rnd() * 0.035);
        const bend = (rnd() - 0.5) * 0.5;
        px = Math.cos(a + bend) * r;
        py = Math.sin(a + bend) * r;
        x.lineTo(px, py);
      }
      x.strokeStyle = `rgba(255,255,255,${0.5 - i * 0.01})`;
      x.lineWidth = 4;
      x.stroke();
    }
    const g = x.createRadialGradient(0, 0, S * 0.05, 0, 0, S * 0.34);
    g.addColorStop(0, 'rgba(255,255,255,0.32)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g;
    x.beginPath();
    x.arc(0, 0, S * 0.34, 0, TAU);
    x.fill();
  });
}

const easeOut = (t) => 1 - Math.pow(1 - clamp(t, 0, 1), 2.2);

/* --------------------------------------------------------------- stages -- */

/**
 * How much of the spell picture a cast is allowed to show.
 *
 * 0 — Lv.1, not awakened: one plain ring, a handful of shards, no rune, no
 *     ray burst, no floor decal, no screen bloom. Deliberately ordinary.
 * 1 — Lv.2~3: radius grows, a second ring, a dimmed rune, the first small
 *     element feature (flame spires / ice crystals / the lightning column).
 * 2 — Lv.4~5: stacked shockwaves, ground cracks, the full spike and shard
 *     density, thick pillars and a rotating sigil.
 * 3 — awakened: everything above plus the awakened halo ring, a golden
 *     counter-rotating sigil and the widest shard spread.
 */
export function skillFxStage(level = 1, evolved = false) {
  if (evolved) return 3;
  if (level >= 4) return 2;
  if (level >= 2) return 1;
  return 0;
}

const STAGE_TUNE = [
  { rune: false, rays: false, disc: false, crack: false, dome: false, awaken: false, rings: 1, pillars: 0, spikes: 0, shards: 7, radiusMul: 0.88 },
  { rune: true, rays: true, disc: true, crack: false, dome: true, awaken: false, rings: 2, pillars: 3, spikes: 3, shards: 18, radiusMul: 0.95, runeDim: 0.45, rayDim: 0.5 },
  { rune: true, rays: true, disc: true, crack: true, dome: true, awaken: false, rings: 4, pillars: 6, spikes: 7, shards: 32, radiusMul: 1 },
  { rune: true, rays: true, disc: true, crack: true, dome: true, awaken: true, rings: 4, pillars: 6, spikes: 7, shards: 32, radiusMul: 1.08 },
];

/** Relative weight of each layer, for the "is this cast richer than that one" test. */
export function fxLayerWeight(l) {
  return (
    (l.rune ? 4 : 0) +
    (l.rays ? 12 : 0) +
    (l.disc ? 3 : 0) +
    (l.crack ? 4 : 0) +
    (l.dome ? 3 : 0) +
    (l.core ? 1 : 0) +
    (l.awaken ? 10 : 0) +
    l.rings * 2 +
    l.pillars * 3 +
    l.spikes * 2 +
    Math.min(12, Math.round(l.shards / 3))
  );
}

/* ---------------------------------------------------------------- rigs -- */

function makeRig(scene, geo, tex, pal) {
  const group = new THREE.Group();
  group.visible = false;
  group.renderOrder = 4;
  scene.add(group);

  const basic = (opts) =>
    new THREE.MeshBasicMaterial({
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      depthTest: true,
      toneMapped: false,
      side: THREE.DoubleSide,
      ...opts,
    });

  const rune = new THREE.Mesh(geo.plane, basic({ map: tex.rune, color: pal.main }));
  rune.rotation.x = -Math.PI / 2;
  rune.position.y = 0.075;
  group.add(rune);

  const rays = new THREE.Mesh(geo.plane, basic({ map: tex.ray, color: pal.main }));
  rays.rotation.x = -Math.PI / 2;
  rays.position.y = 0.09;
  group.add(rays);

  const disc = new THREE.Mesh(geo.plane, basic({ map: tex.disc, color: pal.main }));
  disc.rotation.x = -Math.PI / 2;
  disc.position.y = 0.05;
  group.add(disc);

  const crack = new THREE.Mesh(geo.plane, basic({ map: tex.crack, color: pal.hot }));
  crack.rotation.x = -Math.PI / 2;
  crack.position.y = 0.06;
  group.add(crack);

  const rings = [];
  for (let i = 0; i < 4; i++) {
    const ring = new THREE.Mesh(geo.torus, basic({ color: pal.main }));
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.12;
    group.add(ring);
    rings.push(ring);
  }

  const pillars = [];
  for (let i = 0; i < 6; i++) {
    const col = new THREE.Mesh(geo.flame, basic({ map: tex.pillar, color: pal.main }));
    col.position.y = 0.5;
    group.add(col);
    pillars.push(col);
  }

  const spikes = [];
  for (let i = 0; i < 7; i++) {
    const sp = new THREE.Mesh(geo.spike, basic({ color: pal.hot }));
    sp.visible = false;
    group.add(sp);
    const data = { angle: 0, tilt: 0, radius: 0.2, height: 1, delay: 0, width: 0.11, axis: new THREE.Vector3(0, 0, 1) };
    sp.userData = data;
    spikes.push(sp);
  }

  const shards = new THREE.InstancedMesh(geo.shard, basic({ color: pal.hot }), SHARD_MAX);
  shards.frustumCulled = false;
  shards.count = 0;
  shards.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  group.add(shards);

  const core = new THREE.Mesh(geo.sphere, basic({ map: tex.dot, color: pal.hot }));
  group.add(core);

  const dome = new THREE.Mesh(geo.dome, basic({ color: pal.main }));
  group.add(dome);

  // awakened-only layers: an outer halo ring and a golden counter-rotating
  // sigil. They exist on every rig (fixed node count) but stay hidden until
  // the dragon awakens.
  const awakenRing = new THREE.Mesh(geo.halo, basic({ color: 0xffb347 }));
  awakenRing.rotation.x = Math.PI / 2;
  awakenRing.position.y = 0.14;
  awakenRing.visible = false;
  group.add(awakenRing);

  const awakenSigil = new THREE.Mesh(geo.plane, basic({ map: tex.rune, color: 0xffc86a }));
  awakenSigil.rotation.x = -Math.PI / 2;
  awakenSigil.position.y = 0.1;
  awakenSigil.visible = false;
  group.add(awakenSigil);

  const dummy = new THREE.Object3D();
  const shardData = Array.from({ length: SHARD_MAX }, () => ({
    x: 0,
    y: 0,
    z: 0,
    vx: 0,
    vy: 0,
    vz: 0,
    s: 1,
    rot: 0,
    spin: 0,
    tilt: 0,
    grav: -9,
  }));
  return {
    group,
    rune,
    rays,
    disc,
    crack,
    rings,
    pillars,
    spikes,
    shards,
    core,
    dome,
    awakenRing,
    awakenSigil,
    awakenPhase: 0,
    dummy,
    shardData,
    kind: null,
    t: 0,
    dur: 0,
    radius: 2,
    power: 1,
    evolved: 0,
    stage: 0,
    shardCount: 0,
    ringCount: 0,
    pillarCount: 0,
    spikeCount: 0,
    seed: 0,
    x: 0,
    z: 0,
  };
}

/** Sky strikes: a thin column of light plus its impact ring on the floor. */
function makeStrike(scene, geo, tex, pal) {
  const basic = (opts) =>
    new THREE.MeshBasicMaterial({
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      depthTest: true,
      toneMapped: false,
      side: THREE.DoubleSide,
      ...opts,
    });
  const group = new THREE.Group();
  group.visible = false;
  scene.add(group);
  const column = new THREE.Mesh(geo.column, basic({ map: tex.pillar, color: pal.main }));
  column.position.y = 5;
  column.scale.set(0.2, 12, 0.2);
  group.add(column);
  const ring = new THREE.Mesh(geo.torus, basic({ color: pal.main }));
  ring.rotation.x = Math.PI / 2;
  ring.position.y = 0.08;
  group.add(ring);
  const spark = new THREE.Mesh(geo.sphere, basic({ map: tex.dot, color: pal.hot }));
  spark.scale.setScalar(0.5);
  group.add(spark);
  return {
    group,
    column,
    ring,
    spark,
    t: 1,
    delay: 0,
    dur: 0.5,
    radius: 1.6,
    width: 0.2,
    height: 12,
    x: 0,
    z: 0,
  };
}

/** Lingering floor decals: scorch, frost, poison pools, holy ground. */
function makeDecal(scene, geo, tex, pal) {
  const mat = new THREE.MeshBasicMaterial({
    map: tex.rune,
    color: pal.main,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    depthTest: true,
    toneMapped: false,
    side: THREE.DoubleSide,
  });
  const mesh = new THREE.Mesh(geo.plane, mat);
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.y = 0.03;
  mesh.visible = false;
  scene.add(mesh);
  return { mesh, mat, t: 0, life: 0, radius: 1, spin: 0, dim: 1, kind: null };
}

/* --------------------------------------------------------------- engine -- */

export class SkillFX {
  constructor(scene, element) {
    this.scene = scene;
    this.element = element;
    this.pal = SKILL_PALETTE[element] || SKILL_PALETTE.white;
    this.rnd = mulberry32(0x51f3a7);
    this.time = 0;
    this.casts = 0;

    this.tex = {
      rune: runeCircleTexture(),
      ring: shockRingTexture(),
      disc: glowDiscTexture(),
      dot: softDotTexture(),
      pillar: pillarTexture(),
      ray: rayTexture(),
      crack: crackTexture(),
    };
    this.geo = {
      plane: new THREE.PlaneGeometry(1, 1),
      // segment counts are the mobile budget: a 40-segment torus ring reads the
      // same as a 64-segment one at this camera distance, for 40% less vertex
      // work on every layer that is drawn simultaneously
      torus: new THREE.TorusGeometry(1, 0.028, 4, 40),
      halo: new THREE.TorusGeometry(1, 0.01, 3, 48),
      column: new THREE.CylinderGeometry(0.34, 1, 1, 10, 1, true),
      flame: new THREE.ConeGeometry(1, 1, 8),
      spike: new THREE.ConeGeometry(1, 1, 5),
      shard: new THREE.ConeGeometry(0.13, 0.52, 4),
      sphere: new THREE.SphereGeometry(1, 10, 8),
      dome: new THREE.SphereGeometry(1, 14, 8, 0, TAU, 0, Math.PI / 2),
    };

    // pools sized for the worst realistic overlap (a cast every ~0.5s, longest
    // rig 1.6s) instead of twice that; every rig is ~20 meshes of scene graph
    this.rigs = Array.from({ length: 6 }, () => makeRig(scene, this.geo, this.tex, this.pal));
    this.strikes = Array.from({ length: 6 }, () => makeStrike(scene, this.geo, this.tex, this.pal));
    this.decals = Array.from({ length: 8 }, () => makeDecal(scene, this.geo, this.tex, this.pal));
    this.cursor = 0;
  }

  /* ------------------------------------------------------------- casting -- */

  cast(kind, x, z, o = {}) {
    const rig = this.rigs.find((r) => r.t >= r.dur) || this.rigs[this.cursor++ % this.rigs.length];
    this.resetRig(rig);
    this.casts++;
    rig.kind = kind;
    rig.x = x;
    rig.z = z;
    rig.t = 0;
    rig.power = clamp(o.level || 1, 1, 6);
    rig.evolved = o.evolved ? 1 : 0;
    rig.stage = o.stage ?? skillFxStage(rig.power, !!rig.evolved);
    const tune = STAGE_TUNE[rig.stage];
    rig.radius = (o.radius || 3) * tune.radiusMul;
    rig.awakenPhase = this.rnd() * TAU;
    this.stage = rig.stage;
    const lv = rig.power + rig.evolved;
    rig.group.position.set(x, 0, z);
    rig.group.visible = true;
    rig.seed = this.rnd() * TAU;
    rig.rays.material.color.setHex(this.pal.main);
    rig.crack.material.color.setHex(this.pal.deep);

    switch (kind) {
      case 'aura':
        rig.dur = 0.95;
        rig.ringCount = 1 + Math.min(3, Math.floor(lv / 2));
        rig.pillarCount = Math.min(6, 2 + lv);
        rig.spikeCount = Math.min(7, 3 + lv);
        this.placeSpikes(rig, { radius: 0.4, height: 3.4, tilt: 0.5, jitter: 0.5, width: 0.14 });
        this.seedShards(rig, 16 + lv * 4, { speed: 3.4 + lv * 0.5, up: 5, spread: 0.9, scale: 1.15 });
        break;
      case 'blizzard':
        rig.dur = 1.3;
        rig.ringCount = 4;
        rig.pillarCount = Math.min(6, 2 + Math.floor(lv / 2));
        rig.spikeCount = Math.min(7, 4 + lv);
        this.placeSpikes(rig, { radius: 0.55, height: 4.2, tilt: 0.62, jitter: 0.3, width: 0.13 });
        this.seedShards(rig, 20 + lv * 4, { speed: 6.2 + lv * 0.7, up: 2.6, spread: 0.35, scale: 1.35 });
        break;
      case 'chain':
        rig.dur = 0.62;
        rig.ringCount = 1 + Math.min(3, Math.floor(lv / 2));
        rig.pillarCount = lv >= 4 ? 3 : 1;
        rig.spikeCount = 0;
        this.seedShards(rig, 12 + lv * 3, { speed: 4.2, up: 6.5, spread: 0.6, scale: 0.9 });
        for (const [tx, tz] of o.targets || []) {
          // the sky column on each chained target grows with the stage too
          const tall = rig.stage >= 2 ? 12 : rig.stage >= 1 ? 9 : 7;
          const wide = rig.stage >= 2 ? 0.15 : rig.stage >= 1 ? 0.11 : 0.07;
          this.strike(tx, tz, {
            delay: 0.05,
            height: tall,
            width: wide,
            radius: (0.62 + lv * 0.04) * STAGE_TUNE[rig.stage].radiusMul,
          });
        }
        break;
      case 'spores':
        rig.dur = 1.6;
        rig.ringCount = 2;
        rig.pillarCount = Math.min(6, 3 + lv);
        rig.spikeCount = Math.min(7, 2 + lv);
        this.placeSpikes(rig, { radius: 0.5, height: 2.4, tilt: 0.55, jitter: 0.5, width: 0.11 });
        this.seedShards(rig, 14 + lv * 3, { speed: 1.7, up: 1.2, spread: 0.55, scale: 0.9, grav: -0.4 });
        break;
      case 'shield':
        rig.dur = 1.1;
        rig.ringCount = 2;
        rig.pillarCount = Math.min(6, 2 + lv);
        rig.spikeCount = 0;
        this.seedShards(rig, 14 + lv * 3, { speed: 5.2, up: 2.8, spread: 0.45, scale: 1.0 });
        break;
      case 'starburst':
        rig.dur = 1.0;
        rig.ringCount = 3;
        rig.pillarCount = Math.min(6, 1 + Math.floor(lv / 2));
        rig.spikeCount = Math.min(7, 3 + lv);
        this.placeSpikes(rig, { radius: 0.48, height: 3.6, tilt: 0.55, jitter: 0.35, width: 0.12 });
        this.seedShards(rig, 20 + lv * 4, { speed: 8.0 + lv * 0.7, up: 2.0, spread: 0.25, scale: 1.5 });
        break;
      case 'shockwave':
        rig.dur = 1.35;
        rig.ringCount = 4;
        rig.pillarCount = Math.min(6, 3 + lv);
        rig.spikeCount = 0;
        this.seedShards(rig, 14 + lv * 3, { speed: 3.6, up: 3.6, spread: 0.6, scale: 0.9, grav: -1.6 });
        break;
      case 'haste':
        rig.dur = 1.6;
        rig.ringCount = 4;
        rig.pillarCount = 2;
        rig.spikeCount = 0;
        this.seedShards(rig, 16 + lv * 4, { speed: 0.2, up: 0.1, spread: 0, scale: 0.95 });
        break;
      default:
        rig.dur = 0.6;
        rig.ringCount = 2;
        this.seedShards(rig, 12, { speed: 3, up: 2, spread: 0.5, scale: 1 });
        break;
    }
    // a stage may only use the layers it has unlocked
    rig.ringCount = Math.min(rig.ringCount, tune.rings);
    rig.pillarCount = Math.min(rig.pillarCount, tune.pillars);
    rig.spikeCount = Math.min(rig.spikeCount, tune.spikes);
    rig.shardCount = Math.min(rig.shardCount, tune.shards);

    // an awakened cast lingers a beat longer than the same skill at Lv.5
    if (rig.stage === 3) rig.dur *= 1.12;

    this.setPalette(rig);
    return rig;
  }

  setPalette(rig) {
    const { main, hot, deep } = this.pal;
    rig.rune.material.color.setHex(main);
    rig.rays.material.color.setHex(main);
    rig.disc.material.color.setHex(main);
    rig.disc.material.color.setHex(main);
    rig.crack.material.color.setHex(deep);
    rig.core.material.color.setHex(hot);
    rig.dome.material.color.setHex(main);
    for (const r of rig.rings) r.material.color.setHex(main);
    for (const p of rig.pillars) p.material.color.setHex(main);
    for (const sp of rig.spikes) sp.material.color.setHex(main);
    rig.shards.material.color.setHex(rig.kind === 'spores' ? main : hot);
  }

  placeSpikes(rig, o) {
    const R = rig.radius;
    for (let i = 0; i < rig.spikes.length; i++) {
      const sp = rig.spikes[i];
      const d = sp.userData;
      const a = (i / Math.max(1, rig.spikes.length)) * TAU + this.rnd() * o.jitter;
      d.angle = a;
      d.radius = R * (o.radius + (this.rnd() - 0.5) * 0.18);
      d.height = o.height * (0.7 + this.rnd() * 0.7);
      d.tilt = o.tilt * (0.7 + this.rnd() * 0.6);
      d.width = o.width || 0.11;
      d.delay = this.rnd() * 0.12;
      d.axis.set(-Math.sin(a), 0, Math.cos(a)).normalize();
    }
  }

  seedShards(rig, count, o) {
    const n = Math.min(rig.shardData.length, Math.round(count));
    rig.shardCount = n;
    const R = rig.radius;
    for (let i = 0; i < n; i++) {
      const s = rig.shardData[i];
      const a = (i / n) * TAU + this.rnd() * 0.5;
      const r = o.spread ? R * (0.22 + this.rnd() * o.spread) : R * 0.55;
      s.x = Math.cos(a) * r;
      s.z = Math.sin(a) * r;
      s.y = 0.35 + this.rnd() * 0.5;
      s.vx = Math.cos(a) * o.speed * (0.6 + this.rnd() * 0.8);
      s.vz = Math.sin(a) * o.speed * (0.6 + this.rnd() * 0.8);
      s.vy = o.up * (0.5 + this.rnd() * 0.9);
      s.s = o.scale * (0.75 + this.rnd() * 0.6);
      s.rot = this.rnd() * TAU;
      s.spin = (this.rnd() - 0.5) * 12;
      s.tilt = this.rnd() * TAU;
      s.grav = o.grav ?? -9;
    }
  }

  strike(x, z, o = {}) {
    const s =
      this.strikes.find((v) => v.t >= v.dur) || this.strikes[this.cursor++ % this.strikes.length];
    s.t = 0;
    s.delay = o.delay || 0;
    s.dur = o.dur || 0.55;
    s.radius = o.radius || 1.6;
    s.x = x;
    s.z = z;
    s.group.position.set(x, 0, z);
    s.group.visible = true;
    s.width = o.width || 0.22;
    s.height = o.height || 14;
    s.column.scale.set(s.width, s.height, s.width);
    s.column.position.y = s.height / 2;
    s.column.material.color.setHex(this.pal.main);
    s.ring.material.color.setHex(this.pal.main);
    s.spark.material.color.setHex(this.pal.hot);
    return s;
  }

  /** Lingering ground patch (scorch / frost / poison / holy). */
  decal(kind, x, z, radius, life = 2) {
    // Lv.1 casts leave no floor art at all; growth leaves a small, short one.
    const st = this.stage ?? 2;
    if (st < 1) return null;
    const d =
      this.decals.find((v) => v.t >= v.life) || this.decals[this.cursor++ % this.decals.length];
    d.kind = kind;
    d.t = 0;
    d.life = st >= 2 ? life : life * 0.6;
    d.dim = st >= 2 ? 1 : 0.55;
    d.radius = st >= 2 ? radius : radius * 0.8;
    d.spin = kind === 'poison' ? 0.5 : 0.22;
    d.mesh.position.set(x, 0.03, z);
    d.mesh.rotation.z = this.rnd() * TAU;
    d.mesh.scale.setScalar(d.radius * 2);
    d.mesh.visible = true;
    const color =
      kind === 'poison'
        ? 0x86e05a
        : kind === 'frost'
          ? 0x9fe8ff
          : kind === 'holy'
            ? 0xfff0d8
            : kind === 'shadow'
              ? 0x8a5cff
              : this.pal.ground;
    d.mat.color.setHex(color);
    d.mat.map = kind === 'poison' ? this.tex.ray : this.tex.rune;
    d.mat.needsUpdate = true;
    return d;
  }

  /* ------------------------------------------------------------- update -- */

  resetRig(r) {
    r.group.visible = false;
    r.rune.material.opacity = 0;
    r.rune.scale.setScalar(0.001);
    r.rays.material.opacity = 0;
    r.rays.scale.setScalar(0.001);
    r.disc.material.opacity = 0;
    r.disc.scale.setScalar(0.001);
    r.crack.material.opacity = 0;
    r.crack.scale.setScalar(0.001);
    for (const ring of r.rings) {
      ring.material.opacity = 0;
      ring.scale.setScalar(0.001);
      ring.rotation.set(Math.PI / 2, 0, 0);
      ring.position.set(0, 0.12, 0);
    }
    for (const p of r.pillars) {
      p.material.opacity = 0;
      p.scale.set(0.001, 0.001, 0.001);
      p.position.set(0, 0.5, 0);
      p.rotation.set(0, 0, 0);
    }
    for (const sp of r.spikes) {
      sp.visible = false;
      sp.material.opacity = 0;
    }
    r.core.material.opacity = 0;
    r.core.scale.setScalar(0.001);
    r.dome.material.opacity = 0;
    r.dome.scale.setScalar(0.001);
    r.rune.visible = true;
    r.rays.visible = true;
    r.disc.visible = true;
    r.crack.visible = true;
    r.dome.visible = true;
    r.core.visible = true;
    for (const ring of r.rings) ring.visible = true;
    for (const p of r.pillars) p.visible = true;
    r.awakenRing.visible = false;
    r.awakenRing.material.opacity = 0;
    r.awakenRing.scale.setScalar(0.001);
    r.awakenRing.rotation.set(Math.PI / 2, 0, 0);
    r.awakenSigil.visible = false;
    r.awakenSigil.material.opacity = 0;
    r.awakenSigil.scale.setScalar(0.001);
    r.shards.count = 0;
    r.shardCount = 0;
    r.ringCount = 0;
    r.pillarCount = 0;
    r.spikeCount = 0;
  }

  update(dt) {
    this.time += dt;
    for (const r of this.rigs) {
      if (r.t >= r.dur) {
        if (r.group.visible) {
          r.group.visible = false;
          r.shards.count = 0;
        }
        continue;
      }
      r.t += dt;
      const p = clamp(r.t / r.dur, 0, 1);
      const fn = ANIM[r.kind] || ANIM.aura;
      fn(this, r, p, dt);
      this.updateSpikes(r, p);
      this.updateShards(r, dt, p);
      this.applyStage(r, p, dt);
      this.hideEmptyLayers(r);
    }
    for (const s of this.strikes) {
      if (s.t >= s.dur) {
        if (s.group.visible) s.group.visible = false;
        continue;
      }
      s.t += dt;
      const t = s.t - s.delay;
      if (t < 0) continue;
      const k = clamp(t / (s.dur - s.delay), 0, 1);
      const flash = Math.exp(-t * 10);
      s.column.material.opacity = 0.9 * flash + 0.1 * (1 - k);
      const h = s.height * (0.5 + 0.5 * easeOut(k));
      const w = s.width * (1 + (1 - k) * 0.7);
      s.column.scale.set(w, h, w);
      s.column.position.y = h / 2;
      s.ring.material.opacity = 0.95 * (1 - k);
      s.ring.scale.setScalar(s.radius * (0.35 + easeOut(k) * 0.9));
      s.ring.rotation.z += dt * 2.4;
      s.spark.material.opacity = Math.exp(-t * 12);
      s.spark.scale.setScalar(s.radius * (0.22 + flash * 0.45));
    }
    for (const d of this.decals) {
      if (d.t >= d.life) {
        if (d.mesh.visible) d.mesh.visible = false;
        continue;
      }
      d.t += dt;
      const k = d.t / d.life;
      const fade = Math.min(1, d.t / 0.15) * (1 - Math.pow(k, 3));
      d.mat.opacity =
        0.5 * (d.dim ?? 1) * fade * (0.85 + Math.sin(this.time * (d.kind === 'poison' ? 6 : 3)) * 0.15);
      d.mesh.rotation.z += dt * d.spin;
    }
  }

  /**
   * Trim a finished frame down to the layers this cast's stage has unlocked,
   * then add the awakened-only halo. Runs after the element animation, which
   * assigns every opacity absolutely, so the dimming below never compounds.
   */
  applyStage(r, p, dt) {
    const t = STAGE_TUNE[r.stage];
    r.rune.visible = t.rune;
    r.rays.visible = t.rays;
    r.disc.visible = t.disc;
    r.crack.visible = t.crack;
    r.dome.visible = t.dome;
    r.core.visible = true;
    const dim = t.runeDim || 1;
    const rayDim = t.rayDim || 1;
    if (!t.rune) r.rune.material.opacity = 0;
    else r.rune.material.opacity *= dim;
    if (!t.rays) r.rays.material.opacity = 0;
    else r.rays.material.opacity *= rayDim;
    if (!t.disc) r.disc.material.opacity = 0;
    else r.disc.material.opacity *= rayDim;
    if (!t.crack) r.crack.material.opacity = 0;
    for (let i = 0; i < r.rings.length; i++) r.rings[i].visible = i < r.ringCount;
    for (let i = 0; i < r.pillars.length; i++) r.pillars[i].visible = i < r.pillarCount;
    for (let i = 0; i < r.spikes.length; i++) r.spikes[i].visible = r.spikes[i].visible && i < r.spikeCount;

    const halo = t.awaken;
    r.awakenRing.visible = halo;
    r.awakenSigil.visible = halo;
    if (!halo) return;
    const rise = Math.min(1, p / 0.12);
    const fade = Math.pow(Math.max(0, 1 - p), 1.15);
    const pulse = 0.74 + 0.26 * Math.sin(r.awakenPhase + this.time * 7);
    // the halo hugs the spell, capped so a wide skill never turns it into a
    // white screen border; a flat local scale keeps its ribbon thin
    const haloR = Math.min(r.radius * (0.5 + 0.55 * Math.pow(p, 1.6)), 4.4);
    r.awakenRing.material.opacity = 0.9 * rise * fade * pulse;
    r.awakenRing.scale.set(haloR, haloR, 1);
    r.awakenRing.rotation.z += dt * 1.5;
    r.awakenSigil.material.opacity = 0.34 * rise * fade;
    r.awakenSigil.scale.setScalar(r.radius * (0.55 + 0.22 * easeOut(p)));
    r.awakenSigil.rotation.z -= dt * 2.3;
    // the outermost shockwave of an awakened spell burns gold
    if (r.ringCount > 0) r.rings[r.ringCount - 1].material.color.setHex(0xffd77a);
  }

  /**
   * A layer faded to nothing still costs a full blended pass over its area
   * (the fire aura, for one, keeps a dome mesh at opacity 0). Once a cast's
   * layers are set, hide every layer this frame actually draws nothing for.
   * `info()` reports the stage's intent, not this per-frame optimisation.
   */
  hideEmptyLayers(r) {
    const list = [r.rune, r.rays, r.disc, r.crack, r.dome, r.core];
    for (const m of list) {
      if (m.visible && !(m.material.opacity > 0.004)) m.visible = false;
    }
  }

  updateSpikes(r, p) {
    for (let i = 0; i < r.spikeCount; i++) {
      const sp = r.spikes[i];
      const d = sp.userData;
      const k = clamp((p - d.delay) / 0.32, 0, 1);
      if (k <= 0) {
        sp.visible = false;
        continue;
      }
      sp.visible = true;
      const grow = Math.sin(Math.PI * Math.min(1, k * 1.6)) * 0.6 + 0.4;
      const H = d.height * easeOut(k) * (1 - p * 0.15);
      const Rr = Math.max(0.04, d.radius * (d.width || 0.11));
      sp.position.set(Math.cos(d.angle) * d.radius, (H / 2) * Math.cos(d.tilt), Math.sin(d.angle) * d.radius);
      sp.scale.set(Rr * grow, Math.max(0.001, H), Rr * grow);
      sp.quaternion.setFromAxisAngle(d.axis, d.tilt);
      sp.material.opacity = 0.95 * Math.pow(1 - p, 1.15);
    }
  }

  updateShards(r, dt, p) {
    if (!r.shardCount) {
      r.shards.count = 0;
      return;
    }
    const dummy = r.dummy;
    const fade = 1 - Math.pow(p, 2);
    let n = 0;
    for (let i = 0; i < r.shardCount; i++) {
      const s = r.shardData[i];
      if (r.kind === 'haste') {
        const a = s.rot + this.time * 8;
        const rad = r.radius * (0.6 + (i % 3) * 0.16);
        s.x = Math.cos(a) * rad;
        s.z = Math.sin(a) * rad;
        s.y = 0.4 + (i % 5) * 0.5 + p * 1.8;
      } else {
        s.x += s.vx * dt;
        s.z += s.vz * dt;
        s.y += s.vy * dt;
        s.vy += (s.grav ?? -9) * dt;
        if (s.y < 0.1) {
          s.y = 0.1;
          s.vy = 0;
          s.vx *= 0.86;
          s.vz *= 0.86;
        }
      }
      dummy.position.set(s.x, s.y, s.z);
      dummy.rotation.set(s.tilt + this.time * s.spin, s.rot + this.time * s.spin * 0.7, 0);
      const sc = s.s * (0.55 + fade * 0.6);
      dummy.scale.setScalar(Math.max(0.0001, sc));
      dummy.updateMatrix();
      r.shards.setMatrixAt(n++, dummy.matrix);
    }
    r.shards.count = n;
    r.shards.instanceMatrix.needsUpdate = true;
  }

  clear() {
    for (const r of this.rigs) {
      r.t = r.dur;
      r.group.visible = false;
      r.shards.count = 0;
    }
    for (const s of this.strikes) {
      s.t = s.dur;
      s.group.visible = false;
    }
    for (const d of this.decals) {
      d.t = d.life;
      d.mesh.visible = false;
    }
  }

  /** Test hook: how many visuals are alive right now. */
  info() {
    const alive = this.rigs.filter((r) => r.t < r.dur && r.group.visible);
    const layers = (r) => {
      const tune = STAGE_TUNE[r.stage] || STAGE_TUNE[0];
      return {
        // the stage's intent: which layers this cast is allowed to show
        rune: tune.rune,
        rays: tune.rays,
        disc: tune.disc,
        crack: tune.crack,
        dome: tune.dome,
        core: true,
        awaken: tune.awaken,
        rings: r.rings.filter((x) => x.visible).length,
        pillars: r.pillars.filter((x) => x.visible).length,
        spikes: r.spikes.filter((x) => x.visible).length,
        shards: r.shardCount,
      };
    };
    return {
      element: this.element,
      casts: this.casts,
      stage: this.stage ?? null,
      rigs: alive.length,
      strikes: this.strikes.filter((s) => s.t < s.dur && s.group.visible).length,
      decals: this.decals.filter((d) => d.t < d.life && d.mesh.visible).length,
      shards: this.rigs.reduce((s, r) => s + (r.t < r.dur ? r.shardCount : 0), 0),
      spikes: this.rigs.reduce((s, r) => s + (r.t < r.dur ? r.spikeCount : 0), 0),
      kinds: alive.map((r) => r.kind),
      active: alive.map((r) => {
        const l = layers(r);
        return {
          kind: r.kind,
          stage: r.stage,
          level: r.power,
          evolved: !!r.evolved,
          radius: Number(r.radius.toFixed(3)),
          ...l,
          lux: fxLayerWeight(l),
        };
      }),
    };
  }

  dispose() {
    for (const r of this.rigs) {
      r.group.removeFromParent();
      r.rune.material.dispose();
      r.rays.material.dispose();
      r.disc.material.dispose();
      r.crack.material.dispose();
      for (const ring of r.rings) ring.material.dispose();
      for (const p of r.pillars) p.material.dispose();
      for (const sp of r.spikes) sp.material.dispose();
      r.shards.material.dispose();
      r.core.material.dispose();
      r.dome.material.dispose();
    }
    for (const s of this.strikes) {
      s.group.removeFromParent();
      s.column.material.dispose();
      s.ring.material.dispose();
      s.spark.material.dispose();
    }
    for (const d of this.decals) {
      d.mesh.removeFromParent();
      d.mat.dispose();
    }
    Object.values(this.geo).forEach((g) => g.dispose());
    Object.values(this.tex).forEach((t) => t.dispose?.());
  }
}

/* ----------------------------------------------------------- animations -- */

/** Rays bloom outward and die fast: the first frame of the impact. */
function bloomRays(r, p, dt, scale = 1.0, spin = 0.6) {
  const k = clamp(p / 0.78, 0, 1);
  r.rays.material.opacity = 0.95 * Math.pow(1 - k, 1.5);
  r.rays.scale.setScalar(r.radius * (0.4 + easeOut(k) * scale));
  r.rays.rotation.z += spin * dt;
  // coloured wash on the floor: the spell owns the ground it lands on. Kept
  // inside the cast radius (the texture's spokes already fade out): a quad
  // that reaches past it is pure overdraw on a phone.
  r.disc.material.opacity = 0.3 * Math.min(1, p / 0.08) * Math.pow(1 - p, 1.6);
  r.disc.scale.setScalar(r.radius * (1.0 + 0.22 * easeOut(p)));
  r.crack.material.opacity = 0.5 * Math.min(1, p / 0.1) * Math.pow(1 - p, 1.7);
  r.crack.scale.setScalar(r.radius * (0.7 + 0.45 * easeOut(p)));
}

const ANIM = {
  /** Fire aura pulse: ground burst + flame spires + rising pillars + embers. */
  aura(fx, r, p, dt) {
    const R = r.radius;
    bloomRays(r, p, dt, 0.98, 1.4);
    r.rune.material.opacity = 0.55 * Math.min(1, p / 0.1) * Math.pow(1 - p, 1.3);
    r.rune.scale.setScalar(R * (1.05 + 0.3 * p));
    r.rune.rotation.z += dt * 1.1;
    for (let i = 0; i < 4; i++) {
      const k = clamp((p - i * 0.09) / 0.85, 0, 1);
      const ring = r.rings[i];
      ring.material.opacity = i < r.ringCount ? 0.7 * Math.pow(1 - k, 1.2) : 0;
      ring.scale.setScalar(R * (0.3 + 0.95 * easeOut(k)));
      ring.position.y = 0.1 + k * 0.9;
      ring.rotation.x = Math.PI / 2 - 0.08 + k * 0.12;
    }
    for (let i = 0; i < r.pillarCount; i++) {
      const col = r.pillars[i];
      const a = r.seed + (i / r.pillarCount) * TAU;
      const off = R * (0.3 + ((i * 37) % 100) / 240);
      const grow = Math.min(1, p / 0.18);
      const h = (5.5 + (i % 3) * 1.6) * grow * (1 - p * 0.3);
      col.position.set(Math.cos(a) * off, h / 2, Math.sin(a) * off);
      col.scale.set(R * 0.07, h, R * 0.07);
      col.material.opacity = 0.8 * grow * Math.pow(1 - p, 1.05);
      col.rotation.y += dt * (2 + i * 0.4);
    }
    r.core.material.opacity = Math.exp(-p * 9);
    r.core.position.set(0, 0.7, 0);
    r.core.scale.setScalar(R * (0.32 + p * 0.6));
    r.dome.material.opacity = 0;
  },

  /** Frost nova: icy rays, crystal spikes, slow rings, frost dome. */
  blizzard(fx, r, p, dt) {
    const R = r.radius;
    bloomRays(r, p, dt, 1.05, 0.5);
    r.rune.material.opacity = 0.6 * Math.min(1, p / 0.12) * Math.pow(1 - p, 1.1);
    r.rune.scale.setScalar(R * (0.95 + 0.4 * easeOut(p)));
    r.rune.rotation.z -= dt * 0.6;
    for (let i = 0; i < 4; i++) {
      const k = clamp((p - i * 0.12) / 0.82, 0, 1);
      const ring = r.rings[i];
      ring.material.opacity = i < r.ringCount ? 0.75 * Math.pow(1 - k, 1.35) : 0;
      ring.scale.setScalar(R * (0.25 + 1.1 * easeOut(k)));
      ring.position.y = 0.12 + k * 0.22;
      ring.rotation.x = Math.PI / 2;
    }
    for (let i = 0; i < r.pillarCount; i++) {
      const col = r.pillars[i];
      const a = r.seed + (i / r.pillarCount) * TAU + 0.6;
      const grow = Math.min(1, p / 0.16);
      col.position.set(Math.cos(a) * R * 0.62, 3, Math.sin(a) * R * 0.62);
      col.scale.set(R * 0.06, 6 * grow * (1 - p * 0.35), R * 0.06);
      col.material.opacity = 0.65 * grow * Math.pow(1 - p, 1.4);
    }
    r.dome.material.opacity = 0.24 * Math.pow(1 - p, 1.7);
    r.dome.scale.setScalar(R * (0.35 + easeOut(p) * 0.9));
    r.core.material.opacity = 0.85 * Math.exp(-p * 9);
    r.core.position.set(0, 0.5, 0);
    r.core.scale.setScalar(R * (0.3 + p * 0.45));
  },

  /** Chain lightning: violet ground burst, sky column, spark shards. */
  chain(fx, r, p, dt) {
    const R = r.radius;
    bloomRays(r, p, dt, 0.82, 5.5);
    r.rune.material.opacity = 0.85 * Math.exp(-p * 4.5);
    r.rune.scale.setScalar(R * (0.45 + easeOut(p) * 0.6));
    r.rune.rotation.z += dt * 4;
    for (let i = 0; i < 4; i++) {
      const k = clamp((p - i * 0.07) / 0.7, 0, 1);
      const ring = r.rings[i];
      ring.material.opacity = i < r.ringCount ? 0.9 * Math.pow(1 - k, 1.6) : 0;
      ring.scale.setScalar(R * (0.28 + 0.82 * easeOut(k)));
      ring.position.y = 0.12 + k * 0.55;
    }
    const top = r.pillars[0];
    for (let i = 0; i < r.pillarCount; i++) {
      const col = r.pillars[i];
      const main = col === top;
      const hh = (main ? 13 + r.stage * 2.5 : 6.5) * Math.min(1, p / 0.1) * (1 - p * 0.15);
      const ang = r.seed + (i - 1) * 2.1;
      const off = main ? 0 : r.radius * 0.5;
      col.position.set(Math.cos(ang) * off, hh / 2, Math.sin(ang) * off);
      const w = r.radius * (main ? 0.13 : 0.07);
      col.scale.set(w, Math.max(0.001, hh), w);
      col.material.opacity = (main ? 0.95 : 0.62) * Math.exp(-p * 7);
    }
    r.core.material.opacity = Math.exp(-p * 10);
    r.core.position.set(0, 1.0, 0);
    r.core.scale.setScalar(R * (0.3 + p * 0.7));
    r.dome.material.opacity = 0;
  },

  /** Spore bloom: mossy rays, bubbling pool, drifting spores, thorn spikes. */
  spores(fx, r, p, dt) {
    const R = r.radius;
    bloomRays(r, p, dt, 1.0, 0.35);
    r.rune.material.opacity = 0.5 * Math.min(1, p / 0.15) * Math.pow(1 - p, 0.9);
    r.rune.scale.setScalar(R * (1.0 + 0.32 * p));
    r.rune.rotation.z += dt * 0.4;
    for (let i = 0; i < 4; i++) {
      const k = clamp((p - i * 0.16) / 0.86, 0, 1);
      const ring = r.rings[i];
      ring.material.opacity = i < r.ringCount ? 0.6 * Math.pow(1 - k, 1.2) : 0;
      ring.scale.setScalar(R * (0.32 + 1.0 * easeOut(k)));
      ring.position.y = 0.1 + k * 0.28;
    }
    for (let i = 0; i < r.pillarCount; i++) {
      const col = r.pillars[i];
      const a = r.seed + (i / r.pillarCount) * TAU;
      const off = R * (0.22 + ((i * 53) % 100) / 210);
      const grow = Math.min(1, p / 0.32);
      col.position.set(Math.cos(a) * off, 1.7, Math.sin(a) * off);
      col.scale.set(R * 0.09, 3.4 * grow * (1 - p * 0.25), R * 0.09);
      col.material.opacity = 0.42 * grow * Math.pow(1 - p, 1.15);
    }
    r.core.material.opacity = 0.55 * Math.sin(Math.PI * Math.min(1, p * 1.4));
    r.core.position.set(0, 0.6, 0);
    r.core.scale.setScalar(R * (0.45 + p * 0.4));
    r.dome.material.opacity = 0;
  },

  /** Golden shield: dome shell, gold rays, coin sparks, tall pillars. */
  shield(fx, r, p, dt) {
    const R = r.radius;
    bloomRays(r, p, dt, 1.0, 1.2);
    r.rune.material.opacity = 0.62 * Math.min(1, p / 0.1) * Math.pow(1 - p, 1.2);
    r.rune.scale.setScalar(R * (0.85 + 0.4 * easeOut(p)));
    r.rune.rotation.z -= dt * 1.3;
    for (let i = 0; i < 4; i++) {
      const k = clamp((p - i * 0.11) / 0.76, 0, 1);
      const ring = r.rings[i];
      ring.material.opacity = i < r.ringCount ? 0.85 * Math.pow(1 - k, 1.25) : 0;
      ring.scale.setScalar(R * (0.4 + 0.82 * easeOut(k)));
      ring.position.y = 0.12 + k * 0.45;
    }
    r.dome.material.opacity = 0.34 * Math.sin(Math.PI * Math.min(1, p * 1.1));
    r.dome.scale.setScalar(R * (0.5 + easeOut(p) * 0.6));
    for (let i = 0; i < r.pillarCount; i++) {
      const col = r.pillars[i];
      const a = r.seed + (i / Math.max(1, r.pillarCount)) * TAU + p * 1.5;
      const grow = Math.min(1, p / 0.18);
      const h = 12 * grow * (1 - p * 0.3);
      col.position.set(Math.cos(a) * R * 0.42, h / 2, Math.sin(a) * R * 0.42);
      col.scale.set(R * 0.07, h, R * 0.07);
      col.material.opacity = 0.7 * grow * Math.pow(1 - p, 1.15);
    }
    r.core.material.opacity = 0.9 * Math.exp(-p * 7);
    r.core.position.set(0, 0.8, 0);
    r.core.scale.setScalar(R * (0.35 + p * 0.45));
  },

  /** Prism burst: hard rays, crystal spikes, three rings, prism core. */
  starburst(fx, r, p, dt) {
    const R = r.radius;
    bloomRays(r, p, dt, 1.08, 3.2);
    r.rune.material.opacity = 0.7 * Math.min(1, p / 0.08) * Math.pow(1 - p, 1.1);
    r.rune.scale.setScalar(R * (0.8 + 0.5 * easeOut(p)));
    r.rune.rotation.z += dt * 3;
    for (let i = 0; i < 4; i++) {
      const k = clamp((p - i * 0.08) / 0.76, 0, 1);
      const ring = r.rings[i];
      ring.material.opacity = i < r.ringCount ? 0.8 * Math.pow(1 - k, 1.3) : 0;
      ring.scale.setScalar(R * (0.25 + 0.95 * easeOut(k)));
      ring.position.y = 0.12 + k * 0.6;
    }
    for (let i = 0; i < r.pillarCount; i++) {
      const col = r.pillars[i];
      const a = r.seed + (i / r.pillarCount) * TAU;
      const grow = Math.min(1, p / 0.14);
      const h = 9 * grow * (1 - p * 0.45);
      col.position.set(Math.cos(a) * R * 0.5, h / 2, Math.sin(a) * R * 0.5);
      col.scale.set(R * 0.06, h, R * 0.06);
      col.material.opacity = 0.7 * grow * Math.pow(1 - p, 1.25);
    }
    r.dome.material.opacity = 0.18 * Math.exp(-p * 5);
    r.dome.scale.setScalar(R * (0.55 + easeOut(p) * 0.5));
    r.core.material.opacity = Math.exp(-p * 8);
    r.core.position.set(0, 0.9, 0);
    r.core.scale.setScalar(R * (0.3 + p * 0.75));
  },

  /** Holy shockwave: sacred rays, descending light pillars, feather sparks. */
  shockwave(fx, r, p, dt) {
    const R = r.radius;
    bloomRays(r, p, dt, 1.05, 0.9);
    r.rune.material.opacity = 0.65 * Math.min(1, p / 0.12) * Math.pow(1 - p, 1.1);
    r.rune.scale.setScalar(R * (0.85 + 0.45 * easeOut(p)));
    r.rune.rotation.z += dt * 0.9;
    for (let i = 0; i < 4; i++) {
      const k = clamp((p - i * 0.12) / 0.82, 0, 1);
      const ring = r.rings[i];
      ring.material.opacity = i < r.ringCount ? 0.8 * Math.pow(1 - k, 1.4) : 0;
      ring.scale.setScalar(R * (0.3 + 1.05 * easeOut(k)));
      ring.position.y = 0.12 + k * 0.32;
    }
    for (let i = 0; i < r.pillarCount; i++) {
      const col = r.pillars[i];
      const a = r.seed + (i / r.pillarCount) * TAU;
      const delay = i * 0.05;
      const k = clamp((p - delay) / 0.5, 0, 1);
      const h = 18 * Math.min(1, k * 2.4) * (1 - k * 0.15);
      col.position.set(Math.cos(a) * R * 0.68, h / 2, Math.sin(a) * R * 0.68);
      col.scale.set(R * 0.075, h, R * 0.075);
      col.material.opacity = 0.85 * Math.pow(1 - k, 1.1);
    }
    r.dome.material.opacity = 0.22 * Math.pow(1 - p, 1.5);
    r.dome.scale.setScalar(R * (0.4 + easeOut(p) * 0.95));
    r.core.material.opacity = Math.exp(-p * 7);
    r.core.position.set(0, 0.8, 0);
    r.core.scale.setScalar(R * (0.35 + p * 0.5));
  },

  /** Wind burst: a spiralling stack of rings with blades orbiting the caster. */
  haste(fx, r, p, dt) {
    const R = r.radius;
    bloomRays(r, p, dt, 0.85, 4.2);
    r.rune.material.opacity = 0.55 * Math.min(1, p / 0.1) * Math.pow(1 - p, 1.2);
    r.rune.scale.setScalar(R * (0.85 + 0.5 * easeOut(p)));
    r.rune.rotation.z += dt * 4;
    for (let i = 0; i < 4; i++) {
      const ring = r.rings[i];
      const k = clamp((p - i * 0.12) / 0.86, 0, 1);
      const rad = R * (0.45 + 0.6 * easeOut(k)) * (1 - i * 0.1);
      ring.scale.setScalar(rad);
      ring.position.y = 0.25 + i * 0.5 + p * 2.6;
      ring.rotation.x = Math.PI / 2 - 0.26 + Math.sin(fx.time * 3.2 + i) * 0.07;
      ring.rotation.z = fx.time * (2.6 + i * 0.7);
      ring.material.opacity = 0.72 * Math.pow(1 - k, 1.1);
    }
    for (let i = 0; i < r.pillarCount; i++) {
      const col = r.pillars[i];
      const a = r.seed + p * 5 + i * Math.PI;
      const h = 4 * (1 - p * 0.4);
      col.position.set(Math.cos(a) * R * 0.55, h / 2, Math.sin(a) * R * 0.55);
      col.scale.set(R * 0.06, h, R * 0.06);
      col.material.opacity = 0.5 * Math.pow(1 - p, 1.2);
    }
    r.core.material.opacity = 0.45 * Math.sin(Math.PI * Math.min(1, p * 2));
    r.core.position.set(0, 0.7, 0);
    r.core.scale.setScalar(R * (0.3 + p * 0.4));
    r.dome.material.opacity = 0;
  },
};

export default SkillFX;
