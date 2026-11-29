/**
 * Low-poly monster meshes for the 3D arena.
 *
 * Every type is a single merged, vertex-coloured geometry so the whole horde
 * renders from one InstancedMesh per type (a handful of draw calls on a phone).
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

function paint(geo, hex) {
  const c = new THREE.Color(hex);
  const n = geo.attributes.position.count;
  const arr = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    arr[i * 3] = c.r;
    arr[i * 3 + 1] = c.g;
    arr[i * 3 + 2] = c.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(arr, 3));
  return geo;
}

/** Merge parts, normalising indexed/non-indexed geometry first. */
function mergeParts(parts) {
  const flat = parts.map((g) => {
    if (!g.attributes.normal) g.computeVertexNormals();
    // the merged material has no texture: drop uvs so hand-built wings and
    // primitives can share one attribute set
    g.deleteAttribute('uv');
    return g.index ? g.toNonIndexed() : g;
  });
  const merged = mergeGeometries(flat, false);
  if (!merged) console.error('[enemies3d] merge failed');
  return merged;
}

function place(geo, { pos = [0, 0, 0], rot = [0, 0, 0], scale = [1, 1, 1] } = {}) {
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(rot[0], rot[1], rot[2]));
  m.compose(
    new THREE.Vector3(pos[0], pos[1], pos[2]),
    q,
    new THREE.Vector3(scale[0], scale[1], scale[2])
  );
  geo.applyMatrix4(m);
  return geo;
}

const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const sph = (r, w = 8, h = 6) => new THREE.SphereGeometry(r, w, h);
const cone = (r, h, s = 5) => new THREE.ConeGeometry(r, h, s);

/* ---------------------------------------------------------------- slime -- */

function slimeGeo() {
  const parts = [];
  const body = new THREE.SphereGeometry(0.42, 10, 7);
  body.applyMatrix4(new THREE.Matrix4().makeScale(1, 0.78, 1));
  parts.push(paint(place(body, { pos: [0, 0.32, 0] }), 0x5ec46b));
  // inner glow core
  parts.push(paint(place(sph(0.22, 8, 6), { pos: [0, 0.3, 0] }), 0x2f7d3f));
  for (const s of [-1, 1]) {
    parts.push(paint(place(sph(0.075, 6, 5), { pos: [s * 0.14, 0.42, 0.32] }), 0x0a1a10));
    parts.push(paint(place(sph(0.032, 5, 4), { pos: [s * 0.15, 0.44, 0.38] }), 0xd8ffe0));
  }
  // drips
  for (let i = 0; i < 3; i++) {
    parts.push(paint(place(sph(0.1 - i * 0.02, 6, 4), { pos: [(i - 1) * 0.25, 0.16, 0.12] }), 0x74d684));
  }
  return mergeParts(parts);
}

/* --------------------------------------------------------------- goblin -- */

function goblinGeo() {
  const parts = [];
  parts.push(paint(place(sph(0.26, 8, 6), { pos: [0, 0.52, 0], scale: [1, 1.15, 0.9] }), 0x6f9a3e));
  parts.push(paint(place(sph(0.22, 9, 7), { pos: [0, 0.86, 0.02] }), 0x8ab84f));
  // ears
  for (const s of [-1, 1]) {
    parts.push(paint(place(cone(0.07, 0.3, 4), { pos: [s * 0.24, 0.9, 0], rot: [0, 0, s * 1.1] }), 0x7fa94a));
  }
  // nose
  parts.push(paint(place(cone(0.05, 0.16, 4), { pos: [0, 0.84, 0.2], rot: [Math.PI / 2, 0, 0] }), 0x93c160));
  // eyes
  for (const s of [-1, 1]) {
    parts.push(paint(place(sph(0.045, 6, 5), { pos: [s * 0.09, 0.9, 0.18] }), 0xffe14d));
    parts.push(paint(place(sph(0.02, 4, 4), { pos: [s * 0.09, 0.9, 0.21] }), 0x2a0a0a));
  }
  // arms
  for (const s of [-1, 1]) {
    parts.push(paint(place(new THREE.CapsuleGeometry(0.055, 0.2, 3, 6), { pos: [s * 0.24, 0.55, 0.02], rot: [0, 0, s * 0.5] }), 0x6f9a3e));
  }
  // legs
  for (const s of [-1, 1]) {
    parts.push(paint(place(new THREE.CapsuleGeometry(0.06, 0.16, 3, 6), { pos: [s * 0.11, 0.22, 0] }), 0x5f8834));
  }
  // loincloth
  parts.push(paint(place(box(0.26, 0.12, 0.22), { pos: [0, 0.36, 0] }), 0x8a5a2b));
  // dagger
  parts.push(paint(place(box(0.04, 0.28, 0.04), { pos: [0.32, 0.62, 0.1], rot: [0, 0, -0.4] }), 0xd8dde8));
  return mergeParts(parts);
}

/* ------------------------------------------------------------------ bat -- */

function batGeo() {
  const parts = [];
  parts.push(paint(place(sph(0.19, 8, 6), { pos: [0, 0.5, 0] }), 0x6b3f9a));
  // ears
  for (const s of [-1, 1]) {
    parts.push(paint(place(cone(0.05, 0.16, 4), { pos: [s * 0.1, 0.66, -0.02], rot: [0, 0, s * 0.3] }), 0x5a3385));
  }
  // eyes
  for (const s of [-1, 1]) {
    parts.push(paint(place(sph(0.035, 5, 4), { pos: [s * 0.07, 0.52, 0.16] }), 0xff5a8a));
  }
  // wings (flat triangles)
  for (const s of [-1, 1]) {
    const wing = new THREE.BufferGeometry();
    wing.setAttribute(
      'position',
      new THREE.Float32BufferAttribute(
        [0, 0, 0, s * 0.55, 0.1, -0.05, s * 0.35, -0.18, 0.05, 0, 0, 0, s * 0.35, -0.18, 0.05, s * 0.12, -0.3, 0.04],
        3
      )
    );
    wing.computeVertexNormals();
    parts.push(paint(place(wing, { pos: [s * 0.12, 0.56, 0] }), 0x8d5fc4));
  }
  return mergeParts(parts);
}

/* ------------------------------------------------------------- skeleton -- */

function skeletonGeo() {
  const parts = [];
  parts.push(paint(place(box(0.3, 0.34, 0.2), { pos: [0, 0.5, 0] }), 0xe8e4d6));
  // ribs
  for (let i = 0; i < 3; i++) {
    parts.push(paint(place(box(0.26, 0.04, 0.22), { pos: [0, 0.4 + i * 0.09, 0.01] }), 0xcac3b0));
  }
  // spine
  parts.push(paint(place(box(0.06, 0.4, 0.06), { pos: [0, 0.5, -0.11] }), 0xb9b2a0));
  // skull
  parts.push(paint(place(sph(0.18, 9, 7), { pos: [0, 0.86, 0.02], scale: [0.9, 1, 1.05] }), 0xf2eee2));
  parts.push(paint(place(box(0.16, 0.08, 0.1), { pos: [0, 0.76, 0.14] }), 0xe4dfd0));
  for (const s of [-1, 1]) {
    parts.push(paint(place(sph(0.045, 5, 4), { pos: [s * 0.07, 0.88, 0.14] }), 0x1a1420));
    parts.push(paint(place(sph(0.04, 5, 4), { pos: [s * 0.07, 0.89, 0.16] }), 0x66e0ff));
  }
  // arms + legs
  for (const s of [-1, 1]) {
    parts.push(paint(place(new THREE.CapsuleGeometry(0.04, 0.2, 3, 5), { pos: [s * 0.2, 0.5, 0.02], rot: [0, 0, s * 0.3] }), 0xdfd9c9));
    parts.push(paint(place(new THREE.CapsuleGeometry(0.045, 0.18, 3, 5), { pos: [s * 0.1, 0.2, 0] }), 0xdfd9c9));
  }
  // sword
  parts.push(paint(place(box(0.05, 0.34, 0.03), { pos: [0.3, 0.46, 0.08], rot: [0, 0, -0.35] }), 0x9aa3b4));
  parts.push(paint(place(box(0.14, 0.03, 0.05), { pos: [0.26, 0.32, 0.08], rot: [0, 0, -0.35] }), 0x6b4a2a));
  return mergeParts(parts);
}

/* ---------------------------------------------------------------- golem -- */

function golemGeo() {
  const parts = [];
  parts.push(paint(place(box(0.5, 0.55, 0.42), { pos: [0, 0.55, 0] }), 0x5a5f70));
  parts.push(paint(place(box(0.7, 0.22, 0.46), { pos: [0, 0.82, 0] }), 0x6a7183));
  parts.push(paint(place(sph(0.2, 7, 6), { pos: [0, 0.95, 0.05] }), 0x7c8496));
  // glowing core
  parts.push(paint(place(sph(0.11, 6, 5), { pos: [0, 0.56, 0.22] }), 0xff8a2e));
  parts.push(paint(place(box(0.05, 0.3, 0.03), { pos: [0, 0.56, 0.24] }), 0xffc46a));
  // shoulder rocks
  for (const s of [-1, 1]) {
    parts.push(paint(place(box(0.2, 0.2, 0.24), { pos: [s * 0.36, 0.86, 0] }), 0x767d8f));
    parts.push(paint(place(new THREE.CapsuleGeometry(0.1, 0.2, 3, 6), { pos: [s * 0.4, 0.55, 0], rot: [0, 0, s * 0.12] }), 0x656b7c));
    parts.push(paint(place(box(0.16, 0.12, 0.18), { pos: [s * 0.42, 0.34, 0.02] }), 0x767d8f));
    parts.push(paint(place(box(0.18, 0.22, 0.2), { pos: [s * 0.16, 0.18, 0] }), 0x545a6a));
    // eyes
    parts.push(paint(place(sph(0.04, 5, 4), { pos: [s * 0.08, 0.97, 0.17] }), 0xffd35c));
  }
  return mergeParts(parts);
}

/* ----------------------------------------------------------------- boss -- */

/** Bosses are individual groups so they can glow and animate individually. */
export function buildBoss(kind) {
  const g = new THREE.Group();
  const glowMat = new THREE.MeshStandardMaterial({
    color: 0xff8a2e,
    emissive: 0xff5a12,
    emissiveIntensity: 1.6,
    roughness: 0.4,
    metalness: 0.2,
    toneMapped: false,
  });
  const dark = new THREE.MeshStandardMaterial({ color: 0x2c2438, roughness: 0.7, metalness: 0.3, flatShading: true });
  const rock = new THREE.MeshStandardMaterial({ color: 0x4a4558, roughness: 0.85, metalness: 0.15, flatShading: true });

  if (kind === 'goblin-king') {
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.7, 12, 9), new THREE.MeshStandardMaterial({ color: 0x6f9a3e, roughness: 0.6, flatShading: true }));
    body.scale.set(1, 1.2, 0.9);
    body.position.y = 1.2;
    g.add(body);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.5, 12, 9), new THREE.MeshStandardMaterial({ color: 0x8ab84f, roughness: 0.55, flatShading: true }));
    head.position.y = 2.0;
    g.add(head);
    for (const s of [-1, 1]) {
      const ear = new THREE.Mesh(cone(0.16, 0.7, 4), new THREE.MeshStandardMaterial({ color: 0x7fa94a, flatShading: true }));
      ear.position.set(s * 0.55, 2.1, 0);
      ear.rotation.z = s * 1.1;
      g.add(ear);
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.09, 6, 5), glowMat);
      eye.position.set(s * 0.2, 2.05, 0.42);
      g.add(eye);
      const tusk = new THREE.Mesh(cone(0.05, 0.22, 4), new THREE.MeshStandardMaterial({ color: 0xf0ead6, flatShading: true }));
      tusk.position.set(s * 0.13, 1.85, 0.45);
      tusk.rotation.x = Math.PI;
      g.add(tusk);
    }
    // crown
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * Math.PI * 2;
      const spike = new THREE.Mesh(cone(0.07, 0.32, 4), new THREE.MeshStandardMaterial({ color: 0xffd35c, metalness: 0.9, roughness: 0.25 }));
      spike.position.set(Math.cos(a) * 0.34, 2.48, Math.sin(a) * 0.34);
      g.add(spike);
    }
    // club
    const club = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.16, 1.4, 6), new THREE.MeshStandardMaterial({ color: 0x6b4a2a, flatShading: true }));
    club.position.set(0.95, 1.1, 0.1);
    club.rotation.z = 0.5;
    g.add(club);
  } else if (kind === 'bone-knight') {
    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.0, 0.6), dark);
    torso.position.y = 1.5;
    g.add(torso);
    const skull = new THREE.Mesh(new THREE.SphereGeometry(0.42, 12, 9), new THREE.MeshStandardMaterial({ color: 0xf2eee2, roughness: 0.5, flatShading: true }));
    skull.position.y = 2.3;
    g.add(skull);
    for (const s of [-1, 1]) {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.1, 6, 5), new THREE.MeshStandardMaterial({ color: 0x66e0ff, emissive: 0x33ccff, emissiveIntensity: 2, toneMapped: false }));
      eye.position.set(s * 0.16, 2.34, 0.34);
      g.add(eye);
      const horn = new THREE.Mesh(cone(0.09, 0.5, 4), dark);
      horn.position.set(s * 0.32, 2.62, 0);
      horn.rotation.z = s * 0.5;
      g.add(horn);
      const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.12, 0.5, 4, 6), dark);
      arm.position.set(s * 0.62, 1.5, 0);
      g.add(arm);
    }
    const sword = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.5, 0.06), new THREE.MeshStandardMaterial({ color: 0xc8d4e8, metalness: 0.9, roughness: 0.2 }));
    sword.position.set(0.72, 1.35, 0.15);
    sword.rotation.z = -0.25;
    g.add(sword);
    const aura = new THREE.Mesh(new THREE.TorusGeometry(0.75, 0.05, 6, 24), new THREE.MeshBasicMaterial({ color: 0x66e0ff, transparent: true, opacity: 0.6, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
    aura.rotation.x = Math.PI / 2;
    aura.position.y = 0.9;
    g.add(aura);
  } else {
    // magma golem
    const core = new THREE.Mesh(new THREE.IcosahedronGeometry(1.05, 0), rock);
    core.position.y = 1.5;
    g.add(core);
    const heart = new THREE.Mesh(new THREE.SphereGeometry(0.35, 8, 6), glowMat);
    heart.position.set(0, 1.5, 0.75);
    g.add(heart);
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const shard = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.7, 4), rock);
      shard.position.set(Math.cos(a) * 0.95, 1.5 + Math.sin(i * 2) * 0.4, Math.sin(a) * 0.95);
      shard.rotation.set(Math.sin(a) * 0.6, a, Math.cos(a) * 0.6);
      g.add(shard);
    }
    for (const s of [-1, 1]) {
      const fist = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.6, 0.7), rock);
      fist.position.set(s * 1.25, 0.9, 0.2);
      g.add(fist);
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.09, 6, 5), glowMat);
      eye.position.set(s * 0.3, 1.85, 0.92);
      g.add(eye);
    }
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.4, 0.06, 6, 30), new THREE.MeshBasicMaterial({ color: 0xff6a1e, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.12;
    g.add(ring);
  }
  return g;
}

/* ---------------------------------------------------------------- table -- */

export const ENEMY_TYPES = {
  slime: { name: '슬라임', geo: slimeGeo, hp: 18, speed: 1.5, dmg: 7, xp: 1, gold: 1, radius: 0.42, cap: 54, y: 0.0 },
  goblin: { name: '고블린', geo: goblinGeo, hp: 30, speed: 2.2, dmg: 9, xp: 2, gold: 2, radius: 0.38, cap: 46, y: 0.0 },
  bat: { name: '박쥐', geo: batGeo, hp: 16, speed: 3.1, dmg: 6, xp: 1, gold: 1, radius: 0.3, cap: 38, y: 1.1, fly: true },
  skeleton: { name: '해골 병사', geo: skeletonGeo, hp: 46, speed: 1.9, dmg: 11, xp: 3, gold: 3, radius: 0.36, cap: 34, y: 0.0 },
  golem: { name: '엘리트 골렘', geo: golemGeo, hp: 190, speed: 1.15, dmg: 17, xp: 9, gold: 9, radius: 0.62, cap: 14, y: 0.0, elite: true },
};

export const BOSSES = {
  'goblin-king': { name: '고블린 대왕', hpMul: 9, dmg: 18, radius: 1.15, xp: 60, gold: 60, height: 2.6 },
  'bone-knight': { name: '해골 기사', hpMul: 13, dmg: 22, radius: 1.2, xp: 90, gold: 90, height: 2.8 },
  'magma-golem': { name: '용암 골렘', hpMul: 18, dmg: 26, radius: 1.5, xp: 140, gold: 140, height: 3.0 },
};

let _sharedMat = null;
export function enemyMaterial() {
  if (!_sharedMat) {
    _sharedMat = new THREE.MeshLambertMaterial({ vertexColors: true });
  }
  return _sharedMat;
}

/** Cached geometry per type (built once). */
const geoCache = new Map();
export function enemyGeometry(type) {
  if (!geoCache.has(type)) geoCache.set(type, ENEMY_TYPES[type].geo());
  return geoCache.get(type);
}
