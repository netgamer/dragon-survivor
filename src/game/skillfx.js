/**
 * Elemental skill cinematography — magic-circle edition.
 *
 * Nothing here is built from 3D rods any more. Every earlier version had some
 * straight bar in it (feather rays, prism lances, lightning columns) and on a
 * phone those read as white sticks lying across the arena, so the effect is now
 * the ground art and nothing else: an illustrated elemental magic circle, a
 * counter-rotating echo of it, thin shockwave rings, a hot core and a handful
 * of tiny drifting sparks.
 *
 * The circle itself also grows up with the skill: the generator draws five
 * rungs per element (Lv.1, Lv.2, Lv.3, Lv.4~5 and the golden awakened ring), so
 * a low level really does cast a plain circle and the top rung is a dense
 * arcane seal.
 *
 * Ladder:
 *   0 Lv.1        one plain circle (tier 1), a few sparks, no wave, no glow bed
 *   1 Lv.2~3      tier 2/3 circle, counter-rotating echo, glow bed, sparks
 *   2 Lv.4~5      tier 4 seal, its echo, two grand shockwave rings
 *   3 awakened    tier 4 seal + tier 3 counter-rotation + golden ring overlay
 *
 * Everything is pooled: rigs are created once with the run's element and a cast
 * re-arms a free one, so no geometry, material or texture is allocated during
 * combat. The two textures a cast needs are warmed when the effect is built.
 */
import * as THREE from 'three';
import { glowDiscTexture, softDotTexture, shockRingTexture } from './textures.js';

/** Every tier renders through Vite as a plain URL; the image decodes on demand. */
const CIRCLE_FILES = import.meta.glob('../assets/magic-circles/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
});

const CIRCLE_URL = {};
for (const [path, url] of Object.entries(CIRCLE_FILES)) {
  // 'fire-t3.webp' -> CIRCLE_URL['fire:3'], 'awaken.webp' -> CIRCLE_URL.awaken
  const file = path.split('/').pop().replace('.webp', '');
  const [el, t] = file.split('-t');
  CIRCLE_URL[t ? `${el}:${t}` : el] = url;
}

const TAU = Math.PI * 2;
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
/** Shard budget per cast: 32 still fills a spell's spread evenly. */
const SHARD_MAX = 32;

export const SKILL_PALETTE = {
  // accents (rings, shards, glow, embers) still use the element hue; the
  // illustrated sigils carry their own colour and are drawn untinted
  fire: { main: 0xff5a10, hot: 0xffc44d, deep: 0x8f1200, ground: 0xff7a2e },
  ice: { main: 0x3cc4ff, hot: 0xd6f7ff, deep: 0x0f45b8, ground: 0x7fdcff },
  thunder: { main: 0x8f45ff, hot: 0xe2ccff, deep: 0x350aa8, ground: 0xb183ff },
  forest: { main: 0x63cf36, hot: 0xd8ff8a, deep: 0x145a20, ground: 0x8ada5a },
  gold: { main: 0xffb000, hot: 0xffe98a, deep: 0x8a5200, ground: 0xffc23a },
  diamond: { main: 0x6fc8ff, hot: 0xf2fbff, deep: 0x1f6fc0, ground: 0xcdeeff },
  white: { main: 0xffc87a, hot: 0xfff6e2, deep: 0xb86a1c, ground: 0xffe6c2 },
  spotted: { main: 0x22e0b4, hot: 0xd8fff6, deep: 0x0b7a62, ground: 0x8ff2dc },
};

/* ------------------------------------------------------- circle textures -- */

/**
 * The circle art a skill level shows.
 *
 * 1 → Lv.1 plain seal, 2 → Lv.2 rune band, 3 → Lv.3 star wheel, 4 → Lv.4~5
 * dense arcane seal, 5 → awakened (tier 4 art under the golden overlay).
 */
export function circleTier(level = 1, evolved = false) {
  if (evolved) return 5;
  return clamp(Math.round(level) || 1, 1, 4);
}

/** One loader for the whole session: a dragon swap must not refetch art. */
const circleCache = new Map();

function circleTexture(element, tier) {
  const key = tier ? `${element}:${tier}` : 'awaken';
  if (!circleCache.has(key)) {
    const url = CIRCLE_URL[key] || CIRCLE_URL[`${element}:1`] || CIRCLE_URL.awaken;
    const tex = new THREE.TextureLoader().load(url);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.magFilter = THREE.LinearFilter;
    circleCache.set(key, tex);
  }
  return circleCache.get(key);
}

/** Fetch this element's whole ladder once, so a level-up never hitches. */
function warmCircles(element) {
  for (let t = 1; t <= 4; t++) circleTexture(element, t);
  circleTexture(element, 0);
}

function mulberry32(a) {
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const easeOut = (t) => 1 - Math.pow(1 - clamp(t, 0, 1), 2.2);

/* --------------------------------------------------------------- stages -- */

/**
 * How much of the spell picture a cast is allowed to show.
 *
 * 0 — Lv.1, not awakened: one clean magic circle and a handful of shards.
 * 1 — Lv.2~3: a second counter-rotating circle, a glow bed, denser sparks.
 * 2 — Lv.4~5: the double circle plus two grand shockwave rings.
 * 3 — awakened: a third golden sigil layer, the widest wave and the halo.
 */
export function skillFxStage(level = 1, evolved = false) {
  if (evolved) return 3;
  if (level >= 4) return 2;
  if (level >= 2) return 1;
  return 0;
}

const STAGE_TUNE = [
  // circles: how many sigil planes; rings: shockwave count; glow: ground wash
  { circles: 1, rings: 0, glow: 0, shards: 8, radiusMul: 0.86, bloom: 1.0, awaken: false },
  { circles: 2, rings: 0, glow: 0.5, shards: 18, radiusMul: 0.96, bloom: 1.0, awaken: false },
  { circles: 2, rings: 2, glow: 0.85, shards: 32, radiusMul: 1.06, bloom: 1.0, awaken: false },
  { circles: 3, rings: 3, glow: 1, shards: 32, radiusMul: 1.16, bloom: 1.15, awaken: true },
];

/** Relative weight of each layer, for the "is this cast richer than that one" test. */
export function fxLayerWeight(l) {
  return (
    (l.rune ? 6 : 0) +
    l.circles * 5 +
    l.rings * 4 +
    Math.round((l.glow || 0) * 6) +
    (l.core ? 1 : 0) +
    (l.awaken ? 12 : 0) +
    Math.min(12, Math.round(l.shards / 3))
  );
}

/* ------------------------------------------------------------------ rigs -- */

function basicMat(opts = {}) {
  return new THREE.MeshBasicMaterial({
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    depthTest: true,
    toneMapped: false,
    side: THREE.DoubleSide,
    ...opts,
  });
}

function makeRig(scene, geo, tex, pal, element) {
  const group = new THREE.Group();
  group.visible = false;
  group.renderOrder = 4;
  scene.add(group);

  const circleMesh = (map, y, order) => {
    const m = new THREE.Mesh(geo.plane, basicMat({ map, color: 0xffffff }));
    m.rotation.x = -Math.PI / 2;
    m.position.y = y;
    m.renderOrder = order;
    group.add(m);
    return m;
  };

  // the illustrated sigils carry their own colour: tinting them with the
  // palette would multiply two mid-tones and muddy the art. The map itself is
  // chosen per cast (see setCircleTier): Lv.1 and Lv.5 do not share art.
  const circleA = circleMesh(circleTexture(element, 1), 0.085, 4);
  const circleB = circleMesh(circleTexture(element, 1), 0.095, 5);
  const circleC = circleMesh(circleTexture(element, 0), 0.105, 6);

  const glow = new THREE.Mesh(geo.plane, basicMat({ map: tex.glow, color: pal.ground }));
  glow.rotation.x = -Math.PI / 2;
  glow.position.y = 0.05;
  group.add(glow);

  // the expanding waves are faint copies of the seal itself: the old 3D torus
  // read as a thick purple band sweeping across the arena once it grew
  const rings = [];
  for (let i = 0; i < 3; i++) {
    const ring = new THREE.Mesh(geo.ripple, basicMat({ map: circleTexture(element, 1), color: 0xffffff }));
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.115 + i * 0.004;
    group.add(ring);
    rings.push(ring);
  }

  const shards = new THREE.InstancedMesh(geo.shard, basicMat({ color: 0xffffff }), SHARD_MAX);
  shards.frustumCulled = false;
  shards.count = 0;
  shards.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  // per-instance colour: the shards tint from their element colour and fade
  // their brightness with the cast (the old near-white additive shards were the
  // main white-out source when several casts overlapped)
  shards.setColorAt(0, new THREE.Color(0xffffff));
  if (shards.instanceColor) shards.instanceColor.setUsage(THREE.DynamicDrawUsage);
  group.add(shards);

  const core = new THREE.Mesh(geo.sphere, basicMat({ map: tex.dot, color: pal.hot }));
  group.add(core);

  const dummy = new THREE.Object3D();
  const shardData = Array.from({ length: SHARD_MAX }, () => ({
    x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, s: 1, rot: 0, spin: 0, tilt: 0, grav: -9,
  }));

  return {
    group, circleA, circleB, circleC, glow, rings, shards, core,
    dummy, shardData,
    kind: null, t: 0, dur: 0, radius: 2, power: 1, evolved: 0, stage: 0,
    shardCount: 0, ringCount: 0, circleCount: 0, seed: 0, x: 0, z: 0,
    spinA: 1, spinB: -1, grown: 0,
    shardColor: new THREE.Color(0xffffff),
  };
}

/**
 * A lightning hit mark: an impact seal stamped on the ground plus a burst of
 * light. It used to stand a 12-unit column of mesh over the target, which from
 * this camera read as a white stick in the middle of the arena.
 */
function makeStrike(scene, geo, tex, pal, element) {
  const group = new THREE.Group();
  group.visible = false;
  scene.add(group);
  const sigil = new THREE.Mesh(geo.plane, basicMat({ map: circleTexture(element, 1), color: 0xffffff }));
  sigil.rotation.x = -Math.PI / 2;
  sigil.position.y = 0.06;
  group.add(sigil);
  const spark = new THREE.Mesh(geo.sphere, basicMat({ map: tex.dot, color: pal.hot }));
  spark.scale.setScalar(0.5);
  spark.position.y = 0.9;
  group.add(spark);
  return { group, sigil, spark, t: 1, delay: 0, dur: 0.5, radius: 1.6, x: 0, z: 0 };
}

/** Lingering floor decals: a faint copy of the element's own sigil. */
function makeDecal(scene, geo, tex, pal, element) {
  const mat = basicMat({ map: circleTexture(element, 2), color: 0xffffff });
  const mesh = new THREE.Mesh(geo.plane, mat);
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.y = 0.03;
  mesh.visible = false;
  mesh.renderOrder = 2;
  scene.add(mesh);
  return { mesh, mat, t: 0, life: 0, radius: 1, spin: 0, dim: 1, kind: null };
}

/* ---------------------------------------------------------------- engine -- */

export class SkillFX {
  constructor(scene, element) {
    this.scene = scene;
    this.element = element;
    this.pal = SKILL_PALETTE[element] || SKILL_PALETTE.white;
    this.rnd = mulberry32(0x51f3a7);
    this.time = 0;
    this.casts = 0;

    this.tex = {
      glow: glowDiscTexture(),
      dot: softDotTexture(),
      wave: shockRingTexture(),
    };
    // decode every rung now: a level-up mid-fight must not hitch on an image
    warmCircles(element);
    this.geo = {
      plane: new THREE.PlaneGeometry(1, 1),
      // 2x2 so that scaling a ripple by r gives a ring of radius r, the same
      // number the animations used when these were torus meshes
      ripple: new THREE.PlaneGeometry(2, 2),
      shard: new THREE.ConeGeometry(0.13, 0.52, 4),
      // a small heart: the old unit sphere scaled by the cast radius read as
      // a white egg floating over the seal
      sphere: new THREE.SphereGeometry(0.16, 10, 8),
    };

    // pools sized for the worst realistic overlap (a cast every ~0.5s, longest
    // rig 1.6s); every rig is ~8 meshes of scene graph
    this.rigs = Array.from({ length: 6 }, () => makeRig(scene, this.geo, this.tex, this.pal, element));
    this.strikes = Array.from({ length: 6 }, () => makeStrike(scene, this.geo, this.tex, this.pal, element));
    this.decals = Array.from({ length: 8 }, () => makeDecal(scene, this.geo, this.tex, this.pal, element));
    this.cursor = 0;
    this._shardColor = new THREE.Color();
  }

  /* ------------------------------------------------------------- casting -- */

  cast(kind, x, z, o = {}) {
    // 빙결의 회오리: one seal at a time. Its cooldown (0.5~0.84s) is shorter
    // than the cast's own life (1.3~1.46s), so the old pool let 2~3 additive
    // seals stack on the same spot and burn the centre of the screen to white.
    // A new cast now takes over the live blizzard rig instead of stacking.
    let rig = null;
    if (kind === 'blizzard') {
      rig = this.rigs.find((r) => r.kind === 'blizzard' && r.t < r.dur) || null;
      if (rig) {
        rig.t = rig.dur;
        rig.group.visible = false;
        rig.shards.count = 0;
      }
    }
    rig = rig || this.rigs.find((r) => r.t >= r.dur) || this.rigs[this.cursor++ % this.rigs.length];
    this.resetRig(rig);
    this.casts++;
    rig.kind = kind;
    rig.x = x;
    rig.z = z;
    rig.t = 0;
    rig.power = clamp(o.level || 1, 1, 6);
    rig.evolved = o.evolved ? 1 : 0;
    rig.stage = o.stage ?? skillFxStage(rig.power, !!rig.evolved);
    this.setCircleTier(rig, circleTier(rig.power, !!rig.evolved));
    const tune = STAGE_TUNE[rig.stage];
    rig.radius = (o.radius || 3) * tune.radiusMul;
    this.stage = rig.stage;
    const lv = rig.power + rig.evolved;
    rig.group.position.set(x, 0, z);
    rig.group.visible = true;
    rig.seed = this.rnd() * TAU;

    const anim = ANIM[kind] || ANIM.aura;
    rig.dur = anim.dur * (rig.stage === 3 ? 1.12 : 1);
    rig.spinA = anim.spinA;
    rig.spinB = anim.spinB;
    rig.circleA.rotation.z = this.rnd() * TAU;
    rig.circleB.rotation.z = this.rnd() * TAU;
    rig.circleC.rotation.z = this.rnd() * TAU;

    this.seedShards(rig, (anim.shards || 14) + lv * (anim.shardLv ?? 3), anim);
    if (kind === 'chain') {
      // every chained target gets its own seal, stamped one after another so
      // the eye follows the jump order now that no arc is drawn between them
      const targets = o.targets || [];
      for (let i = 0; i < targets.length; i++) {
        const [tx, tz] = targets[i];
        this.strike(tx, tz, {
          delay: 0.05 + i * 0.06,
          radius: (0.62 + lv * 0.04) * tune.radiusMul,
          bright: rig.stage >= 2 ? 1.25 : rig.stage >= 1 ? 1.1 : 1,
        });
      }
    }
    rig.ringCount = Math.min(tune.rings, rig.rings.length);
    rig.circleCount = tune.circles;

    this.setPalette(rig);
    return rig;
  }

  /**
   * Swap in the circle art this skill level has earned. Rigs are pooled, so the
   * cast tells its mesh which rung of the ladder to show; the awakened cast
   * keeps the tier 4 seal underneath and adds the golden ring on top.
   */
  setCircleTier(rig, tier) {
    if (rig.tier === tier) return;
    rig.tier = tier;
    const base = tier >= 5 ? 4 : tier;
    rig.circleA.material.map = circleTexture(this.element, base);
    rig.circleB.material.map = circleTexture(this.element, Math.max(1, base - 1));
    rig.circleC.material.map = circleTexture(this.element, 0);
    for (const m of [rig.circleA, rig.circleB, rig.circleC]) m.material.needsUpdate = true;
  }

  setPalette(rig) {
    const { main, hot } = this.pal;
    const cool = rig.kind === 'blizzard';
    rig.glow.material.color.setHex(this.pal.ground);
    // frost keeps its saturated ice-blue instead of a near-white core: the
    // near-white tint (pal.hot) clipped to pure white the moment two layers met
    rig.core.material.color.setHex(cool ? main : hot);
    for (const r of rig.rings) r.material.color.setHex(main);
    rig.shards.material.color.setHex(0xffffff);
    rig.shardColor.setHex(cool ? main : hot);
    // the second sigil layer of an average cast is the same art, only cooler
    rig.circleB.material.color.setHex(cool ? 0x86d2ff : 0xe6eefc);
    rig.circleC.material.color.setHex(cool ? 0x9ad8ff : 0xffd9a8);
  }

  seedShards(rig, count, o) {
    const n = Math.min(rig.shardData.length, Math.round(count));
    rig.shardCount = n;
    const R = rig.radius;
    const spread = o.spread ?? 0.6;
    for (let i = 0; i < n; i++) {
      const s = rig.shardData[i];
      const a = (i / n) * TAU + this.rnd() * 0.6;
      const r = R * (0.25 + this.rnd() * spread);
      s.x = Math.cos(a) * r;
      s.z = Math.sin(a) * r;
      s.y = 0.35 + this.rnd() * 0.5;
      s.vx = Math.cos(a) * (o.speed || 3) * (0.6 + this.rnd() * 0.8);
      s.vz = Math.sin(a) * (o.speed || 3) * (0.6 + this.rnd() * 0.8);
      s.vy = (o.up || 3) * (0.5 + this.rnd() * 0.9);
      s.s = (o.scale || 1) * (0.75 + this.rnd() * 0.6);
      s.rot = this.rnd() * TAU;
      s.spin = (this.rnd() - 0.5) * 12;
      s.tilt = this.rnd() * TAU;
      s.grav = o.grav ?? -9;
    }
  }

  strike(x, z, o = {}) {
    const s = this.strikes.find((v) => v.t >= v.dur) || this.strikes[this.cursor++ % this.strikes.length];
    s.t = 0;
    s.delay = o.delay || 0;
    s.dur = o.dur || 0.55;
    s.radius = o.radius || 1.6;
    s.x = x;
    s.z = z;
    s.group.position.set(x, 0, z);
    s.group.visible = true;
    s.bright = o.bright || 1;
    s.spark.material.color.setHex(this.pal.hot);
    return s;
  }

  /** Lingering ground patch (scorch / frost / poison / holy / wind). */
  decal(kind, x, z, radius, life = 2) {
    // Lv.1 casts leave no floor art at all; growth leaves a small, short one.
    const st = this.stage ?? 2;
    if (st < 1) return null;
    // Frost keeps a single patch: a new cast refreshes the live frost decal
    // rather than leaving a 2.4s one behind every 0.5s cast (4~5 additive
    // sigils stacked to a solid white sheet).
    let d = null;
    if (kind === 'frost') {
      d = this.decals.find((v) => v.kind === 'frost' && v.t < v.life) || null;
    }
    d = d || this.decals.find((v) => v.t >= v.life) || this.decals[this.cursor++ % this.decals.length];
    d.kind = kind;
    d.t = 0;
    d.life = st >= 2 ? life : life * 0.6;
    d.dim = st >= 2 ? 1 : 0.55;
    // the lingering sigil is ground art, not a reach indicator: keep it near
    // the caster so a huge AoE cannot paint the whole field
    d.radius = Math.min(radius, 3.6) * (st >= 2 ? 1 : 0.8);
    d.spin = kind === 'poison' ? 0.35 : 0.14;
    d.mesh.position.set(x, 0.03, z);
    d.mesh.rotation.z = this.rnd() * TAU;
    d.mesh.scale.setScalar(d.radius * 2);
    d.mesh.visible = true;
    const tint =
      kind === 'poison' ? 0x9dff9a
        : kind === 'frost' ? 0x6fc8ff
          : kind === 'holy' ? 0xfff2dd
            : kind === 'shadow' ? 0xcfb0ff
              : kind === 'wind' ? 0xd8fff6
                : 0xffd2ad;
    d.mat.color.setHex(tint);
    return d;
  }

  /* -------------------------------------------------------------- update -- */

  resetRig(r) {
    r.group.visible = false;
    for (const m of [r.circleA, r.circleB, r.circleC, r.glow]) {
      m.material.opacity = 0;
      m.scale.setScalar(0.001);
      m.visible = true;
    }
    for (let i = 0; i < r.rings.length; i++) {
      const ring = r.rings[i];
      ring.material.opacity = 0;
      ring.scale.setScalar(0.001);
      ring.rotation.set(-Math.PI / 2, 0, 0);
      ring.position.set(0, 0.115 + i * 0.004, 0);
    }
    r.core.material.opacity = 0;
    r.core.scale.setScalar(0.001);
    r.shards.count = 0;
    r.shardCount = 0;
    r.ringCount = 0;
    r.circleCount = 0;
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
      (ANIM[r.kind] || ANIM.aura).fn(this, r, p, dt);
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
      s.sigil.material.opacity = 0.9 * (1 - k) * (s.bright || 1);
      s.sigil.scale.setScalar(s.radius * 2 * (0.55 + easeOut(k) * 0.7));
      s.sigil.rotation.z += dt * 2.2;
      s.spark.material.opacity = Math.exp(-t * 12);
      s.spark.scale.setScalar(s.radius * (1.1 + flash * 2.4));
      s.spark.position.y = 0.55 + 0.4 * (1 - k);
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
        0.34 * (d.dim ?? 1) * fade * (0.85 + Math.sin(this.time * (d.kind === 'poison' ? 6 : 3)) * 0.15) *
        (d.kind === 'frost' ? 0.5 : 1);
      d.mesh.rotation.z += dt * d.spin;
    }
  }

  /**
   * Trim a finished frame down to the layers this cast's stage has unlocked.
   * Runs after the element animation, which assigns every opacity absolutely,
   * so the dimming below never compounds.
   */
  applyStage(r, p, dt) {
    const t = STAGE_TUNE[r.stage];
    // the heart of the cast is a spark inside the seal, not a white egg
    // floating over the dragon
    if (r.core.scale.x > 1.8) r.core.scale.setScalar(1.8);
    r.circleA.visible = true;
    r.circleB.visible = r.circleCount >= 2;
    r.circleC.visible = r.circleCount >= 3;
    if (!r.circleB.visible) r.circleB.material.opacity = 0;
    if (!r.circleC.visible) r.circleC.material.opacity = 0;
    r.glow.visible = t.glow > 0;
    if (t.glow > 0) r.glow.material.opacity *= t.glow;
    else r.glow.material.opacity = 0;
    for (let i = 0; i < r.rings.length; i++) {
      r.rings[i].visible = i < r.ringCount;
      if (r.rings[i].visible) r.rings[i].material.opacity *= 0.5;
    }
  }

  /**
   * A layer faded to nothing still costs a full blended pass over its area.
   * Once a cast's layers are set, hide every layer this frame draws nothing for.
   */
  hideEmptyLayers(r) {
    for (const m of [r.circleA, r.circleB, r.circleC, r.glow, r.core]) {
      if (m.visible && !(m.material.opacity > 0.004)) m.visible = false;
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
        s.y = 0.4 + (i % 5) * 0.5 + p * 1.6;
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
      dummy.scale.setScalar(Math.max(0.0001, s.s * (0.55 + fade * 0.6)));
      dummy.updateMatrix();
      r.shards.setMatrixAt(n, dummy.matrix);
      // brightness fades with the cast: a near-white additive shard that keeps
      // full intensity until it vanishes reads as a white blob on a busy screen
      const b = Math.pow(1 - p, 1.3);
      this._shardColor.copy(r.shardColor).multiplyScalar(b);
      r.shards.setColorAt(n, this._shardColor);
      n++;
    }
    r.shards.count = n;
    r.shards.instanceMatrix.needsUpdate = true;
    if (r.shards.instanceColor) r.shards.instanceColor.needsUpdate = true;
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
        rune: r.circleCount >= 1,
        // which rung of the circle art this cast wears (1..4, 5 = awakened)
        tier: r.tier ?? 1,
        circles: r.circleCount,
        rings: r.rings.filter((x) => x.visible).length,
        glow: tune.glow,
        core: true,
        awaken: tune.awaken,
        // older names kept so existing callers keep working
        rays: false,
        disc: false,
        crack: false,
        dome: false,
        pillars: 0,
        spikes: 0,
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
      spikes: 0,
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
      for (const m of [r.circleA, r.circleB, r.circleC, r.glow, r.core]) m.material.dispose();
      for (const ring of r.rings) ring.material.dispose();
      r.shards.material.dispose();
    }
    for (const s of this.strikes) {
      s.group.removeFromParent();
      for (const m of [s.sigil, s.spark]) m.material.dispose();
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

/**
 * Draw one sigil plane for this frame.
 * `scale` is a radius in world units; the plane is 1×1, so the mesh scale is
 * the diameter.
 */
function paintCircle(mesh, radius, opacity, spin, dt, extra = 1) {
  mesh.material.opacity = opacity;
  mesh.scale.setScalar(radius * 2 * extra);
  mesh.rotation.z += spin * dt;
}

const ANIM = {
  /** Fire aura: a hot pulse that swells outward with a fast spin. */
  aura: {
    dur: 0.95,
    spinA: 1.5,
    spinB: -2.4,
    shards: 16,
    speed: 3.4,
    up: 5,
    spread: 0.9,
    scale: 1.15,
    fn(fx, r, p, dt) {
      const R = r.radius;
      const A = Math.min(R, 3.9);
      const rise = Math.min(1, p / 0.10);
      const fade = Math.pow(1 - p, 1.15);
      const pulse = 1 + 0.05 * Math.sin(r.seed + fx.time * 9);
      paintCircle(r.circleA, A * (0.62 + 0.42 * easeOut(p)) * pulse, 0.95 * rise * fade, r.spinA, dt);
      paintCircle(r.circleB, A * (0.40 + 0.30 * easeOut(p)) * pulse, 0.55 * rise * fade, r.spinB, dt);
      paintCircle(r.circleC, A * (0.70 + 0.50 * easeOut(p)), 0.5 * rise * fade, -1.2, dt);
      r.glow.material.opacity = 0.26 * rise * fade;
      r.glow.scale.setScalar(A * 2.4 * (1 + 0.12 * easeOut(p)));
      const k = clamp(p / 0.75, 0, 1);
      for (let i = 0; i < r.ringCount; i++) {
        const kk = clamp((p - i * 0.10) / 0.85, 0, 1);
        r.rings[i].material.opacity = 0.55 * Math.pow(1 - kk, 1.3);
        r.rings[i].scale.setScalar(R * (0.35 + 1.05 * easeOut(kk)));
        r.rings[i].position.y = 0.115 + kk * 0.25;
      }
      r.core.material.opacity = Math.exp(-p * 9);
      r.core.position.set(0, 0.7, 0);
      r.core.scale.setScalar(R * (0.22 + p * 0.5));
      void k;
    },
  },

  /** Frost nova: slow counter-rotation, cold calm, crystal sparks. */
  blizzard: {
    dur: 1.3,
    spinA: -0.45,
    spinB: 0.7,
    shards: 14,
    shardLv: 2,
    speed: 6.2,
    up: 2.6,
    spread: 0.35,
    scale: 0.95,
    fn(fx, r, p, dt) {
      const R = r.radius;
      const A = Math.min(R, 3.9);
      const rise = Math.min(1, p / 0.14);
      // gentler falloff than the linear default: the sealed ring stays legible
      // through its whole life without ever getting stacked
      const fade = Math.pow(1 - p, 0.85);
      const pulse = 1 + 0.03 * Math.sin(r.seed + fx.time * 4);
      // Additive budget for frost (keeps the seal legible instead of burning
      // to white when the cast overlaps itself or the screen-edge flash):
      //   seal 0.68 + echo 0.20 + ring overlay 0.16, wash 0.08
      paintCircle(r.circleA, A * (0.55 + 0.40 * easeOut(p)) * pulse, 0.68 * rise * fade, r.spinA, dt);
      paintCircle(r.circleB, A * (0.36 + 0.26 * easeOut(p)) * pulse, 0.2 * rise * fade, r.spinB, dt);
      paintCircle(r.circleC, A * (0.62 + 0.42 * easeOut(p)), 0.16 * rise * fade, 0.9, dt);
      r.glow.material.opacity = 0.08 * rise * fade;
      r.glow.scale.setScalar(A * 2.2);
      for (let i = 0; i < r.ringCount; i++) {
        const kk = clamp((p - i * 0.14) / 0.86, 0, 1);
        r.rings[i].material.opacity = 0.34 * Math.pow(1 - kk, 1.4);
        r.rings[i].scale.setScalar(R * (0.3 + 1.15 * easeOut(kk)));
        r.rings[i].position.y = 0.115 + kk * 0.1;
      }
      r.core.material.opacity = 0.45 * Math.exp(-p * 8);
      r.core.position.set(0, 0.5, 0);
      r.core.scale.setScalar(R * (0.18 + p * 0.28));
    },
  },

  /** Chain lightning: a flickering sigil under a sky strike. */
  chain: {
    dur: 0.62,
    spinA: 3.6,
    spinB: -4.4,
    shards: 12,
    speed: 4.2,
    up: 6.5,
    spread: 0.6,
    scale: 0.9,
    fn(fx, r, p, dt) {
      const R = r.radius;
      const A = Math.min(R, 3.9);
      const flicker = 0.72 + 0.28 * Math.sin(fx.time * 41 + r.seed * 3);
      const rise = Math.min(1, p / 0.06);
      const fade = Math.exp(-p * 3.2);
      paintCircle(r.circleA, A * (0.45 + 0.45 * easeOut(p)), 0.95 * rise * fade * flicker, r.spinA, dt);
      paintCircle(r.circleB, A * (0.3 + 0.3 * easeOut(p)), 0.6 * rise * fade * flicker, r.spinB, dt);
      paintCircle(r.circleC, A * (0.55 + 0.5 * easeOut(p)), 0.4 * rise * fade, -2.0, dt);
      r.glow.material.opacity = 0.3 * rise * fade;
      r.glow.scale.setScalar(A * 2.2);
      for (let i = 0; i < r.ringCount; i++) {
        const kk = clamp((p - i * 0.08) / 0.7, 0, 1);
        r.rings[i].material.opacity = 0.6 * Math.pow(1 - kk, 1.6);
        r.rings[i].scale.setScalar(R * (0.3 + 0.9 * easeOut(kk)));
      }
      r.core.material.opacity = Math.exp(-p * 10) * flicker;
      r.core.position.set(0, 1.0, 0);
      r.core.scale.setScalar(R * (0.2 + p * 0.5));
    },
  },

  /** Spore bloom: a slow, breathing grove circle. */
  spores: {
    dur: 1.6,
    spinA: 0.32,
    spinB: -0.45,
    shards: 14,
    speed: 1.7,
    up: 1.2,
    spread: 0.55,
    scale: 0.9,
    grav: -0.4,
    fn(fx, r, p, dt) {
      const R = r.radius;
      const A = Math.min(R, 3.9);
      const rise = Math.min(1, p / 0.2);
      const fade = Math.pow(1 - p, 0.85);
      const breathe = 1 + 0.05 * Math.sin(fx.time * 2.2 + r.seed);
      paintCircle(r.circleA, A * (0.6 + 0.36 * easeOut(p)) * breathe, 0.85 * rise * fade, r.spinA, dt);
      paintCircle(r.circleB, A * (0.38 + 0.24 * easeOut(p)), 0.45 * rise * fade, r.spinB, dt);
      paintCircle(r.circleC, A * (0.66 + 0.4 * easeOut(p)), 0.4 * rise * fade, -0.6, dt);
      r.glow.material.opacity = 0.2 * rise * fade;
      r.glow.scale.setScalar(A * 2.6);
      for (let i = 0; i < r.ringCount; i++) {
        const kk = clamp((p - i * 0.16) / 0.86, 0, 1);
        r.rings[i].material.opacity = 0.45 * Math.pow(1 - kk, 1.2);
        r.rings[i].scale.setScalar(R * (0.32 + 1.0 * easeOut(kk)));
      }
      r.core.material.opacity = 0.45 * Math.sin(Math.PI * Math.min(1, p * 1.4));
      r.core.position.set(0, 0.6, 0);
      r.core.scale.setScalar(R * (0.3 + p * 0.3));
    },
  },

  /** Golden shield: a steady, stately sigil with a rising halo. */
  shield: {
    dur: 1.1,
    spinA: 0.9,
    spinB: -1.3,
    shards: 14,
    speed: 5.2,
    up: 2.8,
    spread: 0.45,
    scale: 1.0,
    fn(fx, r, p, dt) {
      const R = r.radius;
      const A = Math.min(R, 3.9);
      const rise = Math.min(1, p / 0.12);
      const fade = Math.pow(1 - p, 1.1);
      paintCircle(r.circleA, A * (0.58 + 0.36 * easeOut(p)), 0.95 * rise * fade, r.spinA, dt);
      paintCircle(r.circleB, A * (0.4 + 0.24 * easeOut(p)), 0.55 * rise * fade, r.spinB, dt);
      paintCircle(r.circleC, A * (0.66 + 0.44 * easeOut(p)), 0.45 * rise * fade, -1.6, dt);
      r.glow.material.opacity = 0.24 * rise * fade;
      r.glow.scale.setScalar(A * 2.3);
      for (let i = 0; i < r.ringCount; i++) {
        const kk = clamp((p - i * 0.12) / 0.78, 0, 1);
        r.rings[i].material.opacity = 0.6 * Math.pow(1 - kk, 1.25);
        r.rings[i].scale.setScalar(R * (0.4 + 0.85 * easeOut(kk)));
        r.rings[i].position.y = 0.115 + kk * 0.4;
      }
      r.core.material.opacity = 0.85 * Math.exp(-p * 7);
      r.core.position.set(0, 0.8, 0);
      r.core.scale.setScalar(R * (0.22 + p * 0.35));
    },
  },

  /** Prism burst: a fast, sharp pop of the sigil with a hard flash. */
  starburst: {
    dur: 1.0,
    spinA: 3.0,
    spinB: -3.6,
    shards: 20,
    speed: 8.0,
    up: 2.0,
    spread: 0.25,
    scale: 1.5,
    fn(fx, r, p, dt) {
      const R = r.radius;
      const A = Math.min(R, 3.9);
      const rise = Math.min(1, p / 0.06);
      const fade = Math.pow(1 - p, 1.2);
      const pop = 1 + 0.08 * Math.exp(-p * 12);
      paintCircle(r.circleA, A * (0.72 + 0.34 * easeOut(p)) * pop, 0.98 * rise * fade, r.spinA, dt);
      paintCircle(r.circleB, A * (0.46 + 0.26 * easeOut(p)) * pop, 0.6 * rise * fade, r.spinB, dt);
      paintCircle(r.circleC, A * (0.8 + 0.4 * easeOut(p)), 0.5 * rise * fade, -2.4, dt);
      r.glow.material.opacity = 0.28 * rise * fade;
      r.glow.scale.setScalar(A * 2.2);
      for (let i = 0; i < r.ringCount; i++) {
        const kk = clamp((p - i * 0.09) / 0.78, 0, 1);
        r.rings[i].material.opacity = 0.65 * Math.pow(1 - kk, 1.3);
        r.rings[i].scale.setScalar(R * (0.3 + 1.0 * easeOut(kk)));
      }
      r.core.material.opacity = Math.exp(-p * 8);
      r.core.position.set(0, 0.9, 0);
      r.core.scale.setScalar(R * (0.22 + p * 0.5));
    },
  },

  /** Holy shockwave: a wide, calm sigil that keeps expanding. */
  shockwave: {
    dur: 1.35,
    spinA: 0.7,
    spinB: -1.0,
    shards: 14,
    speed: 3.6,
    up: 3.6,
    spread: 0.6,
    scale: 0.9,
    grav: -1.6,
    fn(fx, r, p, dt) {
      const R = r.radius;
      const A = Math.min(R, 3.9);
      const rise = Math.min(1, p / 0.12);
      const fade = Math.pow(1 - p, 1.05);
      paintCircle(r.circleA, A * (0.5 + 0.55 * easeOut(p)), 0.92 * rise * fade, r.spinA, dt);
      paintCircle(r.circleB, A * (0.34 + 0.34 * easeOut(p)), 0.5 * rise * fade, r.spinB, dt);
      paintCircle(r.circleC, A * (0.62 + 0.6 * easeOut(p)), 0.5 * rise * fade, -1.4, dt);
      r.glow.material.opacity = 0.26 * rise * fade;
      r.glow.scale.setScalar(A * 2.6 * (1 + 0.1 * easeOut(p)));
      for (let i = 0; i < r.ringCount; i++) {
        const kk = clamp((p - i * 0.13) / 0.84, 0, 1);
        r.rings[i].material.opacity = 0.55 * Math.pow(1 - kk, 1.4);
        r.rings[i].scale.setScalar(R * (0.35 + 1.25 * easeOut(kk)));
        r.rings[i].position.y = 0.115 + kk * 0.18;
      }
      r.core.material.opacity = Math.exp(-p * 7);
      r.core.position.set(0, 0.8, 0);
      r.core.scale.setScalar(R * (0.25 + p * 0.4));
    },
  },

  /** Wind burst: a fast, rising double circle with orbiting blades. */
  haste: {
    dur: 1.6,
    spinA: 4.2,
    spinB: -5.4,
    shards: 16,
    speed: 0.2,
    up: 0.1,
    spread: 0,
    scale: 0.95,
    fn(fx, r, p, dt) {
      const R = r.radius;
      const A = Math.min(R, 3.9);
      const rise = Math.min(1, p / 0.1);
      const fade = Math.pow(1 - p, 1.05);
      const lift = 1 + 0.18 * easeOut(p);
      paintCircle(r.circleA, A * (0.55 + 0.35 * easeOut(p)) * lift, 0.9 * rise * fade, r.spinA, dt);
      paintCircle(r.circleB, A * (0.38 + 0.22 * easeOut(p)) * lift, 0.5 * rise * fade, r.spinB, dt);
      paintCircle(r.circleC, A * (0.6 + 0.4 * easeOut(p)), 0.45 * rise * fade, -3.0, dt);
      r.glow.material.opacity = 0.18 * rise * fade;
      r.glow.scale.setScalar(A * 2.4);
      for (let i = 0; i < r.ringCount; i++) {
        const kk = clamp((p - i * 0.12) / 0.86, 0, 1);
        r.rings[i].material.opacity = 0.5 * Math.pow(1 - kk, 1.1);
        r.rings[i].scale.setScalar(R * (0.4 + 0.7 * easeOut(kk)));
        r.rings[i].position.y = 0.2 + i * 0.3 + p * 0.9;
      }
      r.core.material.opacity = 0.4 * Math.sin(Math.PI * Math.min(1, p * 2));
      r.core.position.set(0, 0.7, 0);
      r.core.scale.setScalar(R * (0.2 + p * 0.3));
    },
  },
};

export default SkillFX;
