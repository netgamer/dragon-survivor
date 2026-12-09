/**
 * Low-poly monster meshes for the 3D arena.
 *
 * Every type is a single merged, vertex-coloured geometry so the whole horde
 * renders from one InstancedMesh per type (a handful of draw calls on a phone).
 * Silhouettes carry the read at the arena's small unit scale: hunched goblins,
 * wide bat wings, plated skeletons, cracked magma golems — and the slime is a
 * translucent jelly shell (one extra draw call) around a glowing core.
 *
 * Shading is painted into the vertices (bright crown → dark underside) so a
 * flat Lambert/Phong material still shows volume without any texture or normal
 * map, and the per-instance colour stays free for the white hit flash.
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { mergeSiblingsByMaterial } from '../merge-parts.js';
import { clone as cloneSkinned } from 'three/addons/utils/SkeletonUtils.js';
import { MOB_GEO } from './models/mob-geo.js';
import { BOSS_MODEL } from './models/boss/index.js';

/* --------------------------------------------------- baked CC0 models -- */

/**
 * The crowd monsters are CC0 models (Quaternius / KayKit) flattened offline:
 * bind pose merged, vertex colours sampled from the atlas, quantised. Decoding
 * one is a few typed-array views, and the geometry is then drawn from one
 * InstancedMesh per monster type exactly like the hand-built shapes were — so
 * the poly-count went up but the draw-call bill did not.
 */
const modelGeo = new Map();
const b64 = (s) => {
  const bin = atob(s);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
};

function decodeModel(name) {
  const rec = MOB_GEO.enemies[name] || MOB_GEO.props[name];
  if (!rec) return null;
  if (modelGeo.has(name)) return modelGeo.get(name);
  const [sx, sy, sz] = [rec.max[0] - rec.min[0], rec.max[1] - rec.min[1], rec.max[2] - rec.min[2]];
  const p = b64(rec.pos);
  const pos = new Float32Array(rec.count * 3);
  const view = new Int16Array(p.buffer, p.byteOffset, rec.count * 3);
  for (let i = 0; i < rec.count; i++) {
    pos[i * 3] = rec.min[0] + ((view[i * 3] + 32767) / 65534) * sx;
    pos[i * 3 + 1] = rec.min[1] + ((view[i * 3 + 1] + 32767) / 65534) * sy;
    pos[i * 3 + 2] = rec.min[2] + ((view[i * 3 + 2] + 32767) / 65534) * sz;
  }
  const nraw = b64(rec.nrm);
  const nrm = new Float32Array(rec.count * 3);
  const nview = new Int8Array(nraw.buffer, nraw.byteOffset, rec.count * 3);
  for (let i = 0; i < nrm.length; i++) nrm[i] = nview[i] / 127;
  const craw = b64(rec.col);
  const col = new Float32Array(rec.count * 3);
  for (let i = 0; i < col.length; i++) col[i] = craw[i] / 255;
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('normal', new THREE.BufferAttribute(nrm, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  if (rec.idx) {
    const iraw = b64(rec.idx);
    const idx = rec.count > 65535 ? new Uint32Array(iraw.buffer.slice(iraw.byteOffset, iraw.byteOffset + iraw.length)) : new Uint16Array(iraw.buffer.slice(iraw.byteOffset, iraw.byteOffset + iraw.length));
    geo.setIndex(new THREE.BufferAttribute(idx, 1));
  }
  geo.computeBoundingSphere();
  geo.computeBoundingBox();
  modelGeo.set(name, geo);
  return geo;
}

/** Geometry of a baked prop (used by the battlefield dressing). */
export function propGeometry(name) {
  return decodeModel(name);
}

/** Geometry of a baked crowd monster by model name (viewers / tools). */
export function mobModelGeometry(name) {
  return decodeModel(name);
}

/* -------------------------------------------------------------- helpers -- */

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

/** Vertical gradient over the part's own bounding box (crown → underside). */
function shade(geo, topHex, bottomHex, gamma = 0.85) {
  geo.computeBoundingBox();
  const bb = geo.boundingBox;
  const minY = bb.min.y;
  const span = Math.max(1e-4, bb.max.y - minY);
  const top = new THREE.Color(topHex);
  const bottom = new THREE.Color(bottomHex);
  const c = new THREE.Color();
  const pos = geo.attributes.position;
  const n = pos.count;
  const arr = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const k = Math.pow(Math.min(1, Math.max(0, (pos.getY(i) - minY) / span)), gamma);
    c.copy(bottom).lerp(top, k);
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

/* --------------------------------------------------------- detail budget -- */

/**
 * Segment scaling for the whole monster catalogue.
 *
 * The horde is drawn at 0.55 scale — a few pixels per monster on a phone — and
 * every family is merged into one instanced mesh, so the authored segment
 * counts were paying for curvature nobody can see. 70% of them is
 * indistinguishable at this size and removes roughly a third of the vertex
 * work of a full wave, which is the first thing a low-end phone drops.
 */
const DETAIL = 0.7;
const seg = (n, floor = 4) => Math.max(floor, Math.round(n * DETAIL));

const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const sph = (r, w = 10, h = 8) => new THREE.SphereGeometry(r, seg(w, 6), seg(h, 5));
const cone = (r, h, s = 5) => new THREE.ConeGeometry(r, h, seg(s, 4));
const cap = (r, len, s = 4, rs = 6) => new THREE.CapsuleGeometry(r, len, seg(s, 3), seg(rs, 5));
const ico = (r, d = 0) => new THREE.IcosahedronGeometry(r, d);
const cyl = (rt, rb, h, s = 8, hs = 1, open = false) =>
  new THREE.CylinderGeometry(rt, rb, h, seg(s, 5), hs, open);
const torus = (r, t, s1 = 4, s2 = 10, arc = Math.PI * 2) =>
  new THREE.TorusGeometry(r, t, seg(s1, 3), seg(s2, 6), arc);

/* ---------------------------------------------------------------- slime -- */

/**
 * Jelly shell. Rendered translucent so the separate glowing core shows
 * through; every part is painted bright-on-top / deep-on-bottom for volume,
 * with a wet highlight and a couple of surface bubbles.
 */
function slimeGeo() {
  // translucent jelly shell only — the face, highlight and inner core live in
  // a second, opaque mesh (slimeCoreGeo) so they stay crisp through the jelly
  const parts = [];

  const dome = sph(0.42, 14, 10);
  dome.applyMatrix4(new THREE.Matrix4().makeScale(1, 0.82, 1));
  parts.push(shade(place(dome, { pos: [0, 0.31, 0] }), 0xa9ff92, 0x2a7a3c));

  const skirt = sph(0.45, 14, 6);
  skirt.applyMatrix4(new THREE.Matrix4().makeScale(1, 0.3, 1));
  parts.push(shade(place(skirt, { pos: [0, 0.13, 0] }), 0x74e07c, 0x1f612e));

  return mergeParts(parts);
}

/** The glowing inner core of the slime (opaque, seen through the jelly). */
function slimeCoreGeo() {
  const parts = [];
  parts.push(shade(place(sph(0.18, 10, 8), { pos: [0, 0.27, 0] }), 0x9dff86, 0x2f8f45, 1.5));
  for (let i = 0; i < 3; i++) {
    const a = i * 2.1;
    parts.push(paint(place(sph(0.045, 6, 5), { pos: [Math.sin(a) * 0.09, 0.21 + i * 0.06, Math.cos(a) * 0.09] }), 0xf0ffdc));
  }
  return mergeParts(parts);
}

/**
 * Face shell: eyes, smile, wet highlight and drips. Drawn in the transparent
 * pass *after* the jelly so it stays crisp and bright instead of being tinted
 * olive by the translucent body.
 */
function slimeFaceGeo() {
  const parts = [];

  const hl = sph(0.075, 8, 6);
  hl.applyMatrix4(new THREE.Matrix4().makeScale(1.5, 0.55, 0.9));
  parts.push(paint(place(hl, { pos: [-0.15, 0.45, 0.32], rot: [0.35, 0, 0.3] }), 0xf4fff0));

  for (let i = 0; i < 3; i++) {
    const a = -0.6 + i * 0.6;
    parts.push(
      paint(place(sph(0.045 - i * 0.006, 6, 5), { pos: [Math.sin(a) * 0.31, 0.2 + i * 0.08, Math.cos(a) * 0.31] }), 0xe4ffd6)
    );
  }

  // eyes: pale sclera, dark pupil, catchlight
  for (const s of [-1, 1]) {
    parts.push(paint(place(sph(0.095, 8, 6), { pos: [s * 0.145, 0.35, 0.345] }), 0xfdfffd));
    parts.push(paint(place(sph(0.058, 7, 6), { pos: [s * 0.148, 0.345, 0.405] }), 0x06110a));
    parts.push(paint(place(sph(0.024, 5, 4), { pos: [s * 0.122, 0.382, 0.442] }), 0xffffff));
  }
  // tiny smile
  const mouth = sph(0.055, 8, 6);
  mouth.applyMatrix4(new THREE.Matrix4().makeScale(1.3, 0.42, 0.32));
  parts.push(paint(place(mouth, { pos: [0, 0.235, 0.395] }), 0x0f3a1a));

  // drips hanging off the skirt
  for (let i = 0; i < 4; i++) {
    const a = -1.1 + i * 0.72;
    parts.push(
      paint(place(sph(0.07 - i * 0.008, 6, 5), { pos: [Math.sin(a) * 0.36, 0.08, Math.cos(a) * 0.34] }), 0x59c268)
    );
  }

  return mergeParts(parts);
}

/* --------------------------------------------------------------- goblin -- */

function goblinGeo() {
  const parts = [];

  // hunched torso with a hump on the back
  parts.push(shade(place(sph(0.26, 10, 8), { pos: [0, 0.5, 0], scale: [1, 1.12, 0.86] }), 0x8ec255, 0x3d6527));
  parts.push(shade(place(sph(0.17, 8, 6), { pos: [0, 0.63, -0.12] }), 0x7fb247, 0x3d6527));

  // head, brow, hooked nose
  parts.push(shade(place(sph(0.24, 11, 9), { pos: [0, 0.86, 0.01], scale: [1, 1.02, 1] }), 0xa8d96a, 0x54902f));
  parts.push(paint(place(box(0.3, 0.055, 0.14), { pos: [0, 0.95, 0.13], rot: [0.18, 0, 0] }), 0x63a03a));
  parts.push(paint(place(cone(0.055, 0.14, 5), { pos: [0, 0.86, 0.22], rot: [Math.PI / 2.4, 0, 0] }), 0xa6c96e));

  // long pointed ears
  for (const s of [-1, 1]) {
    parts.push(paint(place(cone(0.075, 0.36, 4), { pos: [s * 0.26, 0.92, -0.01], rot: [0, 0, s * 1.18] }), 0x83ad4c));
    parts.push(paint(place(cone(0.035, 0.22, 4), { pos: [s * 0.27, 0.92, 0.03], rot: [0, 0, s * 1.18] }), 0x4e7a2e));
  }

  // glowing amber eyes + pupils + tiny fangs
  for (const s of [-1, 1]) {
    parts.push(paint(place(sph(0.052, 7, 6), { pos: [s * 0.095, 0.9, 0.2] }), 0xffe14d));
    parts.push(paint(place(sph(0.026, 6, 5), { pos: [s * 0.095, 0.9, 0.235] }), 0x2a0a0a));
    parts.push(paint(place(cone(0.016, 0.06, 4), { pos: [s * 0.05, 0.79, 0.21], rot: [Math.PI, 0, 0] }), 0xfff6e0));
  }

  // shoulder pad, belt, loincloth
  parts.push(paint(place(sph(0.12, 8, 6), { pos: [0.22, 0.64, 0.02], scale: [1, 0.8, 1] }), 0x8a5a2b));
  parts.push(paint(place(box(0.32, 0.075, 0.25), { pos: [0, 0.37, 0] }), 0x5a3a1a));
  parts.push(paint(place(box(0.07, 0.07, 0.02), { pos: [0, 0.37, 0.13] }), 0xffd35c));
  parts.push(paint(place(box(0.2, 0.17, 0.025), { pos: [0, 0.27, 0.13] }), 0x8a5a2b));

  // arms + legs
  for (const s of [-1, 1]) {
    parts.push(paint(place(cap(0.055, 0.19, 3, 6), { pos: [s * 0.25, 0.53, 0.02], rot: [0, 0, s * 0.42] }), 0x78a846));
    parts.push(paint(place(cap(0.06, 0.15, 3, 6), { pos: [s * 0.11, 0.19, 0] }), 0x54802f));
    parts.push(paint(place(sph(0.06, 6, 5), { pos: [s * 0.11, 0.09, 0.03], scale: [1.1, 0.7, 1.3] }), 0x3f6526));
  }

  // dagger with a glowing rune notch
  parts.push(paint(place(box(0.035, 0.3, 0.014), { pos: [0.33, 0.62, 0.11], rot: [0, 0, -0.38] }), 0xdae5f2));
  parts.push(paint(place(box(0.11, 0.024, 0.026), { pos: [0.27, 0.48, 0.11], rot: [0, 0, -0.38] }), 0x6b4a2a));
  parts.push(paint(place(box(0.03, 0.09, 0.03), { pos: [0.25, 0.44, 0.11], rot: [0, 0, -0.38] }), 0x4a3018));
  parts.push(paint(place(box(0.012, 0.13, 0.02), { pos: [0.355, 0.64, 0.12], rot: [0, 0, -0.38] }), 0x9ff5dc));

  return mergeParts(parts);
}

/* ------------------------------------------------------------------ bat -- */

function batGeo() {
  const parts = [];

  // body + head
  parts.push(shade(place(sph(0.18, 10, 8), { pos: [0, 0.5, 0], scale: [1, 1.05, 0.95] }), 0x9260d0, 0x3a1f5c));
  parts.push(shade(place(sph(0.135, 9, 7), { pos: [0, 0.66, 0.02] }), 0xa878e0, 0x4a2a70));

  // tall ears + inner ear
  for (const s of [-1, 1]) {
    parts.push(paint(place(cone(0.055, 0.22, 4), { pos: [s * 0.09, 0.79, -0.01], rot: [0, 0, s * 0.24] }), 0x7a4cb4));
    parts.push(paint(place(cone(0.028, 0.13, 4), { pos: [s * 0.09, 0.78, 0.01], rot: [0, 0, s * 0.24] }), 0x3a1b52));
  }

  // eyes + fangs
  for (const s of [-1, 1]) {
    parts.push(paint(place(sph(0.038, 6, 5), { pos: [s * 0.058, 0.67, 0.115] }), 0xff8fc0));
    parts.push(paint(place(sph(0.018, 5, 4), { pos: [s * 0.058, 0.67, 0.14] }), 0x35000f));
    parts.push(paint(place(cone(0.012, 0.05, 4), { pos: [s * 0.03, 0.585, 0.13], rot: [Math.PI, 0, 0] }), 0xfff4e8));
  }

  // wings: membrane + three finger bones so the edge reads at a distance
  for (const s of [-1, 1]) {
    const wing = new THREE.BufferGeometry();
    wing.setAttribute(
      'position',
      new THREE.Float32BufferAttribute(
        [
          0, 0, 0,
          s * 0.58, 0.12, -0.06,
          s * 0.4, -0.16, 0.06,
          0, 0, 0,
          s * 0.4, -0.16, 0.06,
          s * 0.14, -0.3, 0.05,
          0, 0, 0,
          s * 0.3, 0.22, 0.03,
          s * 0.58, 0.12, -0.06,
        ],
        3
      )
    );
    wing.computeVertexNormals();
    parts.push(shade(place(wing, { pos: [s * 0.11, 0.55, -0.01] }), 0xa06ee0, 0x4b2470));

  }

  // little clawed feet
  for (const s of [-1, 1]) {
    parts.push(paint(place(sph(0.035, 5, 4), { pos: [s * 0.06, 0.36, 0.05] }), 0x4a2a70));
  }

  return mergeParts(parts);
}

/* ------------------------------------------------------------- skeleton -- */

function skeletonGeo() {
  const parts = [];

  // pelvis, spine, ribs
  parts.push(paint(place(box(0.24, 0.1, 0.16), { pos: [0, 0.42, 0] }), 0xd8d2c2));
  for (let i = 0; i < 3; i++) {
    parts.push(paint(place(box(0.055, 0.07, 0.05), { pos: [0, 0.47 + i * 0.075, -0.03] }), 0xbfb8a6));
    const rib = torus(0.135 - i * 0.008, 0.021, 4, 10, Math.PI * 1.15);
    parts.push(
      paint(place(rib, { pos: [0, 0.5 + i * 0.075, 0.01], rot: [Math.PI / 2, 0, -Math.PI * 0.075] }), 0xe6e0d0)
    );
  }
  // shoulder girdle
  parts.push(paint(place(box(0.38, 0.06, 0.14), { pos: [0, 0.74, 0] }), 0xdcd6c6));

  // skull, jaw, sockets + ember glow, rusted helm
  parts.push(shade(place(sph(0.17, 11, 9), { pos: [0, 0.88, 0.02], scale: [0.92, 1, 1.04] }), 0xf6f2e6, 0xbdb6a4));
  parts.push(paint(place(box(0.13, 0.06, 0.1), { pos: [0, 0.79, 0.11] }), 0xe4dfd0));
  for (const s of [-1, 1]) {
    parts.push(paint(place(sph(0.05, 6, 5), { pos: [s * 0.07, 0.885, 0.135] }), 0x120c18));
    parts.push(paint(place(sph(0.03, 5, 4), { pos: [s * 0.07, 0.885, 0.16] }), 0x66e0ff));
    // teeth
    parts.push(paint(place(box(0.03, 0.04, 0.02), { pos: [s * 0.035, 0.775, 0.155] }), 0xfffaf0));
  }
  const helm = cyl(0.185, 0.19, 0.06, 10);
  parts.push(paint(place(helm, { pos: [0, 0.945, 0.01] }), 0x6a6478));
  parts.push(paint(place(box(0.05, 0.12, 0.04), { pos: [0, 0.89, 0.19] }), 0x5c5668));
  parts.push(paint(place(cone(0.045, 0.1, 4), { pos: [0, 1.0, 0.01] }), 0x7a7490));

  // arms, sword arm grip
  for (const s of [-1, 1]) {
    parts.push(paint(place(cap(0.036, 0.2, 3, 5), { pos: [s * 0.21, 0.55, 0.02], rot: [0, 0, s * 0.28] }), 0xe0dac9));
    parts.push(paint(place(cap(0.042, 0.18, 3, 5), { pos: [s * 0.11, 0.22, 0] }), 0xe0dac9));
    parts.push(paint(place(box(0.09, 0.05, 0.09), { pos: [s * 0.11, 0.09, 0.02] }), 0x6b6455));
  }

  // round shield on the left arm
  const shield = cyl(0.17, 0.17, 0.035, 10);
  parts.push(paint(place(shield, { pos: [-0.31, 0.55, 0.1], rot: [Math.PI / 2, 0, 0.1] }), 0x6b4a2a));
  parts.push(paint(place(sph(0.055, 6, 5), { pos: [-0.31, 0.55, 0.135], scale: [1, 1, 0.6] }), 0x9aa3b4));

  // sword
  parts.push(paint(place(box(0.045, 0.34, 0.016), { pos: [0.33, 0.5, 0.1], rot: [0, 0, -0.34] }), 0xa9b4c6));
  parts.push(paint(place(box(0.13, 0.026, 0.03), { pos: [0.28, 0.37, 0.1], rot: [0, 0, -0.34] }), 0x6b4a2a));
  parts.push(paint(place(box(0.03, 0.08, 0.03), { pos: [0.27, 0.33, 0.1], rot: [0, 0, -0.34] }), 0x40301c));
  parts.push(paint(place(box(0.012, 0.2, 0.018), { pos: [0.35, 0.52, 0.108], rot: [0, 0, -0.34] }), 0x9fe4ff));

  // tattered cape
  for (const s of [-1, 1]) {
    const cape = new THREE.BufferGeometry();
    cape.setAttribute(
      'position',
      new THREE.Float32BufferAttribute([0, 0, 0, s * 0.16, -0.44, -0.08, 0, -0.5, -0.02], 3)
    );
    cape.computeVertexNormals();
    parts.push(paint(place(cape, { pos: [0, 0.72, -0.09] }), 0x3a2a4a));
  }

  return mergeParts(parts);
}

/* ---------------------------------------------------------------- golem -- */

function golemGeo() {
  const parts = [];

  // blocky torso + head
  parts.push(shade(place(ico(0.44, 0), { pos: [0, 0.56, 0], scale: [1.05, 1.15, 0.9] }), 0x76809a, 0x2f3442));
  parts.push(shade(place(ico(0.19, 0), { pos: [0, 1.0, 0.04] }), 0x8a93ac, 0x3b4050));

  // shoulder boulders + arms + fists
  for (const s of [-1, 1]) {
    parts.push(shade(place(sph(0.2, 8, 6), { pos: [s * 0.4, 0.83, 0], scale: [1, 0.9, 1] }), 0x8b95ae, 0x3b4050));
    parts.push(
      shade(place(cyl(0.1, 0.13, 0.42, 6), { pos: [s * 0.46, 0.55, 0.02], rot: [0.08, 0, s * 0.14] }), 0x78829a, 0x333846)
    );
    parts.push(shade(place(ico(0.16, 0), { pos: [s * 0.5, 0.28, 0.04], scale: [1.1, 0.95, 1.1] }), 0x828ca4, 0x2f3442));
    // legs
    parts.push(shade(place(box(0.2, 0.24, 0.22), { pos: [s * 0.17, 0.14, 0] }), 0x6d768c, 0x2a2e3a));
    // eyes
    parts.push(paint(place(sph(0.045, 5, 4), { pos: [s * 0.08, 1.01, 0.17] }), 0xffd35c));
  }

  // magma core + glowing cracks in the chest and molten seams
  parts.push(paint(place(sph(0.14, 8, 6), { pos: [0, 0.58, 0.32], scale: [1.1, 1, 0.6] }), 0xff9a3c));
  parts.push(paint(place(sph(0.075, 6, 5), { pos: [0, 0.58, 0.37], scale: [1, 0.8, 0.5] }), 0xffe0a0));
  const cracks = [
    [0.02, 0.62, 0.33, 0.03, 0.26, Math.PI * 0.06],
    [-0.14, 0.5, 0.3, 0.03, 0.22, Math.PI * 0.22],
    [0.17, 0.46, 0.28, 0.028, 0.2, -Math.PI * 0.18],
    [0.0, 0.36, 0.26, 0.026, 0.2, Math.PI * 0.1],
  ];
  for (const [cx, cy, cz, w, h, rot] of cracks) {
    parts.push(paint(place(box(w, h, 0.03), { pos: [cx, cy, cz], rot: [0, 0, rot] }), 0xff7a2e));
  }
  // molten seams on the shoulders and legs
  parts.push(paint(place(box(0.02, 0.14, 0.03), { pos: [0.42, 0.86, 0.1], rot: [0, 0, 0.5] }), 0xff8a2e));
  parts.push(paint(place(box(0.02, 0.12, 0.03), { pos: [-0.44, 0.82, 0.08], rot: [0, 0, -0.4] }), 0xff8a2e));

  // moss patches and floating shards
  parts.push(paint(place(sph(0.09, 6, 5), { pos: [0.18, 0.92, 0.16], scale: [1.6, 0.4, 1.2] }), 0x3f6b3a));
  parts.push(paint(place(sph(0.07, 6, 5), { pos: [-0.2, 0.72, 0.24], scale: [1.3, 0.4, 1] }), 0x35592f));
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + 0.4;
    parts.push(
      paint(place(cone(0.07, 0.2, 3), { pos: [Math.cos(a) * 0.55, 1.1 + Math.sin(i) * 0.08, Math.sin(a) * 0.35], rot: [Math.sin(a) * 0.6, a, Math.cos(a) * 0.5] }), 0x8a93ac)
    );
  }

  return mergeParts(parts);
}

/* ------------------------------------------------------------------ imp -- */

function impGeo() {
  const parts = [];

  // hunched ember-red body with a molten belly
  parts.push(shade(place(sph(0.2, 10, 8), { pos: [0, 0.4, 0], scale: [1, 1.06, 0.9] }), 0xff7a4a, 0x7a1c18));
  parts.push(paint(place(sph(0.11, 8, 6), { pos: [0, 0.36, 0.14], scale: [1, 1.1, 0.6] }), 0xffc46a));

  // head, horns, long ears
  parts.push(shade(place(sph(0.19, 11, 9), { pos: [0, 0.66, 0.02], scale: [1, 0.95, 1] }), 0xff8a5c, 0x8a2418));
  for (const s of [-1, 1]) {
    parts.push(paint(place(cone(0.05, 0.22, 5), { pos: [s * 0.12, 0.82, -0.02], rot: [0.3, 0, s * 0.35] }), 0x2a1a24));
    parts.push(paint(place(cone(0.04, 0.14, 4), { pos: [s * 0.19, 0.66, 0], rot: [0, 0, s * 1.3] }), 0xd85a34));
    parts.push(paint(place(sph(0.045, 7, 6), { pos: [s * 0.075, 0.68, 0.16] }), 0xffe14d));
    parts.push(paint(place(sph(0.022, 5, 4), { pos: [s * 0.075, 0.68, 0.19] }), 0x2a0602));
    parts.push(paint(place(cone(0.012, 0.045, 4), { pos: [s * 0.035, 0.58, 0.16], rot: [Math.PI, 0, 0] }), 0xfff2e2));
  }

  // small bat wings
  for (const s of [-1, 1]) {
    const wing = new THREE.BufferGeometry();
    wing.setAttribute(
      'position',
      new THREE.Float32BufferAttribute(
        [0, 0, 0, s * 0.38, 0.16, -0.04, s * 0.25, -0.07, 0.04, 0, 0, 0, s * 0.25, -0.07, 0.04, s * 0.08, -0.15, 0.03],
        3
      )
    );
    wing.computeVertexNormals();
    parts.push(shade(place(wing, { pos: [s * 0.14, 0.5, -0.06] }), 0xd85a44, 0x5c1414));
  }

  // arms, claws, ember in the right hand
  for (const s of [-1, 1]) {
    parts.push(paint(place(cap(0.035, 0.16, 3, 5), { pos: [s * 0.2, 0.42, 0.03], rot: [0, 0, s * 0.5] }), 0xe0603c));
    parts.push(paint(place(sph(0.05, 6, 5), { pos: [s * 0.26, 0.3, 0.08] }), 0xb03a24));
    parts.push(paint(place(cap(0.04, 0.1, 3, 5), { pos: [s * 0.09, 0.12, 0] }), 0x8a2a1c));
  }
  parts.push(paint(place(sph(0.075, 8, 6), { pos: [0.27, 0.34, 0.12] }), 0xffa63c));
  parts.push(paint(place(sph(0.04, 6, 5), { pos: [0.27, 0.36, 0.16] }), 0xffe8a0));
  parts.push(paint(place(cone(0.04, 0.28, 4), { pos: [0, 0.34, -0.2], rot: [-1.1, 0, 0] }), 0xb8422c));

  return mergeParts(parts);
}

/* ------------------------------------------------------------------ orc -- */

function orcGeo() {
  const parts = [];

  // broad torso and heavy head
  parts.push(shade(place(sph(0.3, 10, 8), { pos: [0, 0.62, 0], scale: [1.12, 1, 0.86] }), 0x7d8a5a, 0x2f3a24));
  parts.push(shade(place(sph(0.22, 10, 8), { pos: [0, 0.98, 0.03], scale: [1, 0.95, 1] }), 0x94a06a, 0x3a4628));
  parts.push(paint(place(box(0.34, 0.08, 0.1), { pos: [0, 1.04, 0.15], rot: [0.15, 0, 0] }), 0x5c6a3a));
  parts.push(paint(place(box(0.26, 0.1, 0.16), { pos: [0, 0.86, 0.13] }), 0x6f7a4a));
  for (const s of [-1, 1]) {
    parts.push(paint(place(cone(0.03, 0.12, 4), { pos: [s * 0.09, 0.92, 0.16] }), 0xfff4de));
    parts.push(paint(place(sph(0.04, 6, 5), { pos: [s * 0.08, 0.99, 0.18] }), 0xff5a3c));
    parts.push(paint(place(sph(0.018, 5, 4), { pos: [s * 0.08, 0.99, 0.2] }), 0x1a0402));
    parts.push(paint(place(cone(0.05, 0.2, 4), { pos: [s * 0.21, 1.0, 0], rot: [0, 0, s * 1.25] }), 0x7d8a5a));
  }
  parts.push(paint(place(cone(0.05, 0.18, 5), { pos: [0, 1.2, 0] }), 0x1c1a14));

  // bone shoulder plates over thick arms
  for (const s of [-1, 1]) {
    parts.push(paint(place(sph(0.13, 8, 6), { pos: [s * 0.3, 0.82, 0], scale: [1.1, 0.8, 1] }), 0x8a7a5a));
    parts.push(paint(place(cap(0.07, 0.24, 3, 6), { pos: [s * 0.34, 0.62, 0.02], rot: [0, 0, s * 0.25] }), 0x6f7a4a));
    parts.push(paint(place(sph(0.09, 6, 5), { pos: [s * 0.38, 0.4, 0.05], scale: [1.1, 0.9, 1.1] }), 0x5c6a3a));
    parts.push(paint(place(cap(0.07, 0.2, 3, 6), { pos: [s * 0.12, 0.2, 0] }), 0x5c6a3a));
    parts.push(paint(place(sph(0.07, 6, 5), { pos: [s * 0.12, 0.08, 0.04], scale: [1.1, 0.7, 1.4] }), 0x3a4428));
  }
  parts.push(paint(place(box(0.4, 0.08, 0.3), { pos: [0, 0.42, 0] }), 0x4a3018));
  parts.push(paint(place(box(0.22, 0.2, 0.03), { pos: [0, 0.32, 0.15] }), 0x6b4a2a));

  // double-bladed axe
  parts.push(paint(place(box(0.05, 0.66, 0.05), { pos: [0.46, 0.72, 0.12], rot: [0, 0, -0.2] }), 0x6b4a2a));
  parts.push(paint(place(box(0.26, 0.2, 0.05), { pos: [0.56, 1.02, 0.12], rot: [0, 0, -0.2] }), 0xb8c2d0));
  parts.push(paint(place(box(0.2, 0.16, 0.04), { pos: [0.37, 1.0, 0.12], rot: [0, 0, -0.2] }), 0x8f99a9));

  return mergeParts(parts);
}

/* ------------------------------------------------------------ frost wisp -- */

function wispGeo() {
  const parts = [];

  // tapering frost shroud over a glowing core
  parts.push(shade(place(cone(0.24, 0.62, 8), { pos: [0, 0.46, 0], rot: [Math.PI, 0, 0] }), 0xe8fbff, 0x3f8fc4));
  parts.push(paint(place(sph(0.15, 9, 7), { pos: [0, 0.52, 0] }), 0x9fe8ff));
  parts.push(paint(place(sph(0.08, 7, 6), { pos: [0, 0.52, 0.02] }), 0xffffff));

  // hood and frozen face
  parts.push(shade(place(sph(0.17, 10, 8), { pos: [0, 0.74, 0.01] }), 0xf2fdff, 0x6fb8d8));
  parts.push(paint(place(sph(0.13, 8, 6), { pos: [0, 0.72, 0.06], scale: [1, 1.05, 0.6] }), 0x0c1c30));
  for (const s of [-1, 1]) {
    parts.push(paint(place(sph(0.028, 6, 5), { pos: [s * 0.05, 0.74, 0.14] }), 0xb6f4ff));
    // icicle horns
    parts.push(paint(place(cone(0.035, 0.18, 4), { pos: [s * 0.1, 0.86, -0.01], rot: [0.2, 0, s * 0.4] }), 0xdff8ff));
    // arm spikes
    parts.push(paint(place(cone(0.04, 0.2, 4), { pos: [s * 0.18, 0.5, 0.03], rot: [0, 0, s * 1.4] }), 0xbfeeff));
  }

  // orbiting ice shards
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2;
    parts.push(
      paint(place(ico(0.06, 0), { pos: [Math.cos(a) * 0.26, 0.42 + Math.sin(i * 2) * 0.12, Math.sin(a) * 0.26] }), 0xd8f8ff)
    );
  }

  return mergeParts(parts);
}

/* -------------------------------------------------------------- gargoyle -- */

function gargoyleGeo() {
  const parts = [];

  // crouched stone body
  parts.push(shade(place(sph(0.26, 10, 8), { pos: [0, 0.44, 0], scale: [1, 0.9, 1.1] }), 0x9a94b0, 0x2e2a44));
  parts.push(shade(place(sph(0.18, 10, 8), { pos: [0, 0.66, 0.12] }), 0xaba4c2, 0x35304c));
  parts.push(paint(place(cone(0.05, 0.16, 4), { pos: [0, 0.64, 0.28], rot: [Math.PI / 2.2, 0, 0] }), 0x6f6888));

  // horns, brow, ember eyes, fangs
  for (const s of [-1, 1]) {
    parts.push(paint(place(cone(0.05, 0.24, 4), { pos: [s * 0.1, 0.8, 0.04], rot: [-0.2, 0, s * 0.5] }), 0x7a7392));
    parts.push(paint(place(box(0.12, 0.05, 0.08), { pos: [s * 0.07, 0.72, 0.24], rot: [0, 0, s * -0.2] }), 0x6f6888));
    parts.push(paint(place(sph(0.035, 6, 5), { pos: [s * 0.06, 0.69, 0.25] }), 0xffb04d));
    parts.push(paint(place(cone(0.012, 0.05, 4), { pos: [s * 0.035, 0.6, 0.24], rot: [Math.PI, 0, 0] }), 0xfff2e2));
    // forelegs and claws
    parts.push(paint(place(cap(0.05, 0.2, 3, 5), { pos: [s * 0.17, 0.24, 0.1] }), 0x847d9c));
    parts.push(paint(place(sph(0.06, 6, 5), { pos: [s * 0.18, 0.1, 0.16], scale: [1, 0.7, 1.3] }), 0x5c5674));
  }

  // stone wings with jagged membrane
  for (const s of [-1, 1]) {
    const wing = new THREE.BufferGeometry();
    wing.setAttribute(
      'position',
      new THREE.Float32BufferAttribute(
        [0, 0, 0, s * 0.58, 0.22, -0.08, s * 0.42, -0.12, 0.04, 0, 0, 0, s * 0.42, -0.12, 0.04, s * 0.2, -0.28, 0.02, 0, 0, 0, s * 0.3, 0.26, -0.02, s * 0.58, 0.22, -0.08],
        3
      )
    );
    wing.computeVertexNormals();
    parts.push(shade(place(wing, { pos: [s * 0.18, 0.55, -0.08] }), 0x9a94b0, 0x35304c));
  }

  // tail
  parts.push(paint(place(cone(0.05, 0.4, 4), { pos: [0, 0.34, -0.28], rot: [-1.2, 0, 0] }), 0x6f6888));

  return mergeParts(parts);
}

/* ---------------------------------------------------------- armored knight -- */

function knightGeo() {
  const parts = [];
  const plate = 0x8f96ad;
  const plateDark = 0x555c72;
  const trim = 0xffd35c;

  // cuirass + fauld
  parts.push(shade(place(box(0.34, 0.34, 0.24), { pos: [0, 0.66, 0] }), 0xb4bbd0, 0x4a5066));
  parts.push(paint(place(box(0.38, 0.08, 0.26), { pos: [0, 0.5, 0] }), plateDark));
  parts.push(paint(place(box(0.2, 0.12, 0.03), { pos: [0, 0.7, 0.13] }), trim));

  // helmet with a glowing visor slit
  parts.push(shade(place(sph(0.17, 10, 8), { pos: [0, 0.96, 0.01], scale: [1, 1.05, 1] }), 0xc8cfe2, 0x4a5066));
  parts.push(paint(place(box(0.26, 0.05, 0.08), { pos: [0, 0.94, 0.13] }), 0x14161e));
  parts.push(paint(place(box(0.2, 0.018, 0.02), { pos: [0, 0.95, 0.17] }), 0xff6a4a));
  parts.push(paint(place(box(0.05, 0.2, 0.05), { pos: [0, 1.06, 0.0], rot: [0, 0, 0] }), 0xd85a3c));

  // pauldrons, arms, gauntlets
  for (const s of [-1, 1]) {
    parts.push(shade(place(sph(0.11, 8, 6), { pos: [s * 0.24, 0.82, 0], scale: [1.1, 0.8, 1] }), 0xc8cfe2, 0x4a5066));
    parts.push(paint(place(cap(0.055, 0.2, 3, 6), { pos: [s * 0.26, 0.62, 0.02] }), plate));
    parts.push(paint(place(box(0.1, 0.09, 0.11), { pos: [s * 0.27, 0.46, 0.03] }), plateDark));
    parts.push(paint(place(box(0.14, 0.3, 0.16), { pos: [s * 0.1, 0.22, 0] }), plate));
    parts.push(paint(place(box(0.15, 0.09, 0.22), { pos: [s * 0.1, 0.06, 0.03] }), plateDark));
  }

  // kite shield on the left arm
  parts.push(paint(place(box(0.06, 0.42, 0.3), { pos: [-0.38, 0.55, 0.06] }), 0x3f5a8a));
  parts.push(paint(place(box(0.02, 0.3, 0.2), { pos: [-0.42, 0.55, 0.06] }), trim));

  // heavy mace on the right
  parts.push(paint(place(box(0.05, 0.5, 0.05), { pos: [0.4, 0.62, 0.12], rot: [0, 0, -0.12] }), 0x5a4630));
  parts.push(paint(place(ico(0.14, 0), { pos: [0.42, 0.94, 0.12] }), 0x8f96ad));
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2;
    parts.push(paint(place(cone(0.04, 0.12, 4), { pos: [0.42 + Math.cos(a) * 0.13, 0.94 + Math.sin(a) * 0.13, 0.12], rot: [0, 0, -a] }), 0x6b7288));
  }

  return mergeParts(parts);
}

/* ----------------------------------------------------------------- boss -- */

/** Bosses are individual groups so they can glow and animate individually. */
export function buildBoss(kind) {
  // model-only lords fall back to the body they are closest to when their
  // skinned GLB has not arrived (first frame of a stage, or a failed fetch)
  if (kind === 'glacier-dragon') kind = 'storm-wyvern';
  const g = new THREE.Group();
  const glowMat = new THREE.MeshStandardMaterial({
    color: 0xffb066,
    emissive: 0xff6a12,
    emissiveIntensity: 2.1,
    roughness: 0.35,
    metalness: 0.1,
    toneMapped: false,
  });
  const dark = new THREE.MeshStandardMaterial({ color: 0x2c2438, roughness: 0.7, metalness: 0.3, flatShading: true });
  const rock = new THREE.MeshStandardMaterial({ color: 0x6b6478, roughness: 0.8, metalness: 0.15, flatShading: true, emissive: 0x150a14, emissiveIntensity: 1 });
  const plate = new THREE.MeshStandardMaterial({ color: 0x5b5570, roughness: 0.42, metalness: 0.6, flatShading: true });
  const gold = new THREE.MeshStandardMaterial({ color: 0xffd35c, roughness: 0.22, metalness: 0.95 });

  if (kind === 'goblin-king') {
    const skin = new THREE.MeshStandardMaterial({ color: 0x8ab84f, roughness: 0.62, metalness: 0.05, flatShading: true });
    const skinDark = new THREE.MeshStandardMaterial({ color: 0x6f9a3e, roughness: 0.66, flatShading: true });

    const body = new THREE.Mesh(sph(0.7, 14, 10), skin);
    body.scale.set(1, 1.2, 0.9);
    body.position.y = 1.2;
    g.add(body);
    const belly = new THREE.Mesh(sph(0.45, 12, 9), new THREE.MeshStandardMaterial({ color: 0xa8c96a, roughness: 0.7, flatShading: true }));
    belly.scale.set(1, 1.05, 0.55);
    belly.position.set(0, 1.05, 0.42);
    g.add(belly);

    const head = new THREE.Mesh(sph(0.5, 14, 10), new THREE.MeshStandardMaterial({ color: 0x9ec95c, roughness: 0.58, flatShading: true }));
    head.position.y = 2.0;
    g.add(head);
    const jaw = new THREE.Mesh(sph(0.34, 10, 8), skinDark);
    jaw.scale.set(1.1, 0.7, 0.9);
    jaw.position.set(0, 1.74, 0.16);
    g.add(jaw);

    for (const s of [-1, 1]) {
      const ear = new THREE.Mesh(cone(0.16, 0.75, 4), new THREE.MeshStandardMaterial({ color: 0x7fa94a, flatShading: true }));
      ear.position.set(s * 0.55, 2.08, -0.02);
      ear.rotation.z = s * 1.05;
      ear.rotation.x = -0.2;
      g.add(ear);
      const eye = new THREE.Mesh(sph(0.095, 8, 6), glowMat);
      eye.position.set(s * 0.2, 2.06, 0.4);
      g.add(eye);
      const brow = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.07, 0.1), skinDark);
      brow.position.set(s * 0.2, 2.18, 0.36);
      brow.rotation.z = s * -0.22;
      g.add(brow);
      const tusk = new THREE.Mesh(cone(0.055, 0.24, 4), new THREE.MeshStandardMaterial({ color: 0xfff4e0, roughness: 0.4, flatShading: true }));
      tusk.position.set(s * 0.14, 1.66, 0.44);
      tusk.rotation.x = Math.PI;
      g.add(tusk);
      const pad = new THREE.Mesh(sph(0.3, 10, 8), plate);
      pad.scale.set(1.1, 0.7, 1.1);
      pad.position.set(s * 0.72, 1.62, 0);
      g.add(pad);
      const spike = new THREE.Mesh(cone(0.09, 0.34, 4), rock);
      spike.position.set(s * 0.82, 1.85, 0);
      spike.rotation.z = s * 0.35;
      g.add(spike);
      const arm = new THREE.Mesh(cap(0.17, 0.55, 4, 6), skin);
      arm.position.set(s * 0.78, 1.14, 0.05);
      arm.rotation.z = s * 0.18;
      g.add(arm);
      const leg = new THREE.Mesh(cap(0.2, 0.4, 4, 6), skinDark);
      leg.position.set(s * 0.28, 0.42, 0);
      g.add(leg);
    }
    const band = new THREE.Mesh(cyl(0.42, 0.44, 0.14, 12, 1, true), gold);
    band.position.y = 2.42;
    g.add(band);
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const spike = new THREE.Mesh(cone(0.075, 0.36, 4), gold);
      spike.position.set(Math.cos(a) * 0.4, 2.6, Math.sin(a) * 0.4);
      g.add(spike);
      if (i % 2 === 0) {
        const gem = new THREE.Mesh(sph(0.045, 6, 5), new THREE.MeshStandardMaterial({ color: 0xff4d94, emissive: 0xd01a5e, emissiveIntensity: 1.6, toneMapped: false }));
        gem.position.set(Math.cos(a) * 0.43, 2.44, Math.sin(a) * 0.43);
        g.add(gem);
      }
    }
    // club arm on a shoulder pivot so the wind-up and slam read as motion
    const clubArm = new THREE.Group();
    clubArm.position.set(0.82, 1.55, 0.05);
    g.add(clubArm);
    const club = new THREE.Mesh(cyl(0.1, 0.17, 1.6, 6), new THREE.MeshStandardMaterial({ color: 0x6b4a2a, roughness: 0.8, flatShading: true }));
    club.position.set(0.23, -0.33, 0.05);
    club.rotation.z = 0.55;
    clubArm.add(club);
    const headClub = new THREE.Mesh(new THREE.DodecahedronGeometry(0.28, 0), rock);
    headClub.position.set(0.6, 0.23, 0.05);
    clubArm.add(headClub);
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      const sp = new THREE.Mesh(cone(0.06, 0.2, 4), plate);
      sp.position.set(0.6 + Math.cos(a) * 0.22, 0.23 + Math.sin(a) * 0.22, 0.05);
      sp.rotation.z = -a;
      clubArm.add(sp);
    }
    const cape = new THREE.Mesh(new THREE.PlaneGeometry(1.25, 1.5, 1, 3), new THREE.MeshStandardMaterial({ color: 0x4a1f3a, roughness: 0.9, side: THREE.DoubleSide, flatShading: true }));
    cape.position.set(0, 1.15, -0.42);
    cape.rotation.x = 0.1;
    g.add(cape);
    const aura = new THREE.Mesh(torus(0.95, 0.055, 6, 28), new THREE.MeshBasicMaterial({ color: 0xffb04d, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
    aura.rotation.x = Math.PI / 2;
    aura.position.y = 0.1;
    g.add(aura);
    g.userData.parts = { clubArm, headClub, aura, head, body };
  } else if (kind === 'bone-knight') {
    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.95, 1.0, 0.62), dark);
    torso.position.y = 1.5;
    g.add(torso);
    const chest = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.5, 0.2), plate);
    chest.position.set(0, 1.62, 0.32);
    g.add(chest);
    for (let i = 0; i < 3; i++) {
      const rune = new THREE.Mesh(new THREE.BoxGeometry(0.32 - i * 0.06, 0.05, 0.03), new THREE.MeshStandardMaterial({ color: 0x66e0ff, emissive: 0x33ccff, emissiveIntensity: 1.8, toneMapped: false }));
      rune.position.set(0, 1.78 - i * 0.14, 0.43);
      g.add(rune);
    }
    const skull = new THREE.Mesh(sph(0.42, 14, 10), new THREE.MeshStandardMaterial({ color: 0xf6f2e6, roughness: 0.45, flatShading: true }));
    skull.position.y = 2.3;
    g.add(skull);
    const jaw = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.16, 0.3), new THREE.MeshStandardMaterial({ color: 0xe4dfd0, roughness: 0.5, flatShading: true }));
    jaw.position.set(0, 2.0, 0.16);
    g.add(jaw);
    for (const s of [-1, 1]) {
      const eye = new THREE.Mesh(sph(0.1, 8, 6), new THREE.MeshStandardMaterial({ color: 0x9ff5ff, emissive: 0x33ccff, emissiveIntensity: 2.4, toneMapped: false }));
      eye.position.set(s * 0.16, 2.34, 0.34);
      g.add(eye);
      const socket = new THREE.Mesh(sph(0.145, 8, 6), new THREE.MeshStandardMaterial({ color: 0x0a0612, roughness: 0.9 }));
      socket.position.set(s * 0.16, 2.34, 0.3);
      g.add(socket);
      const horn = new THREE.Mesh(cone(0.1, 0.6, 5), dark);
      horn.position.set(s * 0.33, 2.6, -0.02);
      horn.rotation.z = s * 0.55;
      g.add(horn);
      const pauldron = new THREE.Mesh(sph(0.26, 10, 8), plate);
      pauldron.scale.set(1, 0.8, 1.1);
      pauldron.position.set(s * 0.66, 1.92, 0);
      g.add(pauldron);
      const arm = new THREE.Mesh(cap(0.12, 0.5, 4, 6), dark);
      arm.position.set(s * 0.7, 1.5, 0);
      g.add(arm);
      const leg = new THREE.Mesh(cap(0.15, 0.5, 4, 6), dark);
      leg.position.set(s * 0.24, 0.6, 0);
      g.add(leg);
      const foot = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.16, 0.45), plate);
      foot.position.set(s * 0.24, 0.2, 0.06);
      g.add(foot);
    }
    // great sword on a shoulder pivot: sweeps sideways, dashes forward
    const swordArm = new THREE.Group();
    swordArm.position.set(0.68, 1.62, 0.08);
    g.add(swordArm);
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.9, 0.07), new THREE.MeshStandardMaterial({ color: 0xc8d4e8, metalness: 0.9, roughness: 0.18 }));
    blade.position.set(0.2, -0.12, 0.1);
    blade.rotation.z = -0.22;
    swordArm.add(blade);
    const edge = new THREE.Mesh(new THREE.BoxGeometry(0.03, 1.8, 0.02), new THREE.MeshStandardMaterial({ color: 0x9fe4ff, emissive: 0x33ccff, emissiveIntensity: 1.2, toneMapped: false }));
    edge.position.set(0.26, -0.12, 0.14);
    edge.rotation.z = -0.22;
    swordArm.add(edge);
    const guard = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.1, 0.14), plate);
    guard.position.set(0.02, -1.0, 0.06);
    guard.rotation.z = -0.22;
    swordArm.add(guard);
    const aura = new THREE.Mesh(torus(0.85, 0.05, 6, 28), new THREE.MeshBasicMaterial({ color: 0x66e0ff, transparent: true, opacity: 0.6, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
    aura.rotation.x = Math.PI / 2;
    aura.position.y = 0.9;
    g.add(aura);
    const cape = new THREE.Mesh(new THREE.PlaneGeometry(1.45, 1.7, 1, 3), new THREE.MeshStandardMaterial({ color: 0x1d2b46, roughness: 0.95, side: THREE.DoubleSide, flatShading: true }));
    cape.position.set(0, 1.3, -0.44);
    cape.rotation.x = 0.1;
    g.add(cape);
    g.userData.parts = { aura, blade, swordArm, skull };
  } else if (kind === 'storm-wyvern') {
    const hide = new THREE.MeshStandardMaterial({ color: 0x5b4a86, roughness: 0.55, metalness: 0.25, flatShading: true });
    const hideDark = new THREE.MeshStandardMaterial({ color: 0x362a58, roughness: 0.7, flatShading: true });
    const spark = new THREE.MeshStandardMaterial({ color: 0xbfe0ff, emissive: 0x7a5cff, emissiveIntensity: 2.2, toneMapped: false });

    // long serpentine body
    const body = new THREE.Mesh(sph(0.62, 12, 10), hide);
    body.scale.set(0.9, 0.85, 1.7);
    body.position.y = 1.7;
    g.add(body);
    for (let i = 0; i < 3; i++) {
      const seg = new THREE.Mesh(sph(0.42 - i * 0.08, 10, 8), hide);
      seg.position.set(0, 1.72 + i * 0.12, 0.7 + i * 0.34);
      g.add(seg);
    }
    // head with swept horns
    const head = new THREE.Group();
    head.position.set(0, 2.15, 1.75);
    g.add(head);
    const skull = new THREE.Mesh(sph(0.4, 12, 10), hide);
    skull.scale.set(0.95, 0.85, 1.25);
    head.add(skull);
    const snout = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.24, 0.5), hideDark);
    snout.position.set(0, -0.06, 0.42);
    head.add(snout);
    for (const s of [-1, 1]) {
      const horn = new THREE.Mesh(cone(0.1, 0.8, 5), hideDark);
      horn.position.set(s * 0.26, 0.22, -0.18);
      horn.rotation.set(-0.9, 0, s * 0.4);
      head.add(horn);
      const eye = new THREE.Mesh(sph(0.075, 7, 6), spark);
      eye.position.set(s * 0.22, 0.08, 0.34);
      head.add(eye);
      const fang = new THREE.Mesh(cone(0.035, 0.16, 4), new THREE.MeshStandardMaterial({ color: 0xfff4e6, flatShading: true }));
      fang.position.set(s * 0.13, -0.2, 0.56);
      fang.rotation.x = Math.PI;
      head.add(fang);
    }
    // wings on shoulder pivots
    const makeWing = (s) => {
      const pivot = new THREE.Group();
      pivot.position.set(s * 0.5, 1.95, 0.2);
      g.add(pivot);
      const bone = new THREE.Mesh(cyl(0.05, 0.07, 1.5, 4), hideDark);
      bone.rotation.z = s * Math.PI * 0.42;
      bone.position.set(s * 0.62, 0.1, 0);
      pivot.add(bone);
      const wing = new THREE.BufferGeometry();
      wing.setAttribute(
        'position',
        new THREE.Float32BufferAttribute(
          [
            0, 0, 0, s * 1.35, 0.35, -0.2, s * 1.0, -0.35, 0.15,
            0, 0, 0, s * 1.0, -0.35, 0.15, s * 0.55, -0.55, 0.1,
            0, 0, 0, s * 0.55, -0.55, 0.1, s * 0.2, -0.3, 0.05,
          ],
          3
        )
      );
      wing.computeVertexNormals();
      const membrane = new THREE.Mesh(
        wing,
        new THREE.MeshStandardMaterial({ color: 0x6a58a0, roughness: 0.6, side: THREE.DoubleSide, flatShading: true, transparent: true, opacity: 0.92 })
      );
      pivot.add(membrane);
      const claw = new THREE.Mesh(cone(0.06, 0.24, 4), spark);
      claw.position.set(s * 1.36, 0.4, -0.2);
      claw.rotation.z = s * -0.5;
      pivot.add(claw);
      return pivot;
    };
    const wingL = makeWing(-1);
    const wingR = makeWing(1);
    // tail with lightning tip
    const tail = new THREE.Group();
    tail.position.set(0, 1.6, -1.0);
    g.add(tail);
    for (let i = 0; i < 4; i++) {
      const seg = new THREE.Mesh(cone(0.2 - i * 0.035, 0.55, 5), hide);
      seg.position.set(0, -i * 0.06, -i * 0.42);
      seg.rotation.x = Math.PI / 2;
      tail.add(seg);
    }
    const tailTip = new THREE.Mesh(cone(0.11, 0.5, 4), spark);
    tailTip.position.set(0, 0, -1.75);
    tailTip.rotation.x = -Math.PI / 2;
    tail.add(tailTip);
    // lightning crest
    for (let i = 0; i < 3; i++) {
      const crest = new THREE.Mesh(cone(0.07, 0.3, 4), spark);
      crest.position.set(0, 2.25 - i * 0.05, 0.5 - i * 0.4);
      crest.rotation.x = -0.3;
      g.add(crest);
    }
    const aura = new THREE.Mesh(torus(1.15, 0.05, 6, 30), new THREE.MeshBasicMaterial({ color: 0xb08cff, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
    aura.rotation.x = Math.PI / 2;
    aura.position.y = 0.4;
    g.add(aura);
    g.userData.parts = { wingL, wingR, tail, head, aura };
  } else if (kind === 'frost-lich') {
    const robe = new THREE.MeshStandardMaterial({ color: 0x24406a, roughness: 0.75, metalness: 0.1, flatShading: true });
    const robeDark = new THREE.MeshStandardMaterial({ color: 0x142238, roughness: 0.85, flatShading: true });
    const ice = new THREE.MeshStandardMaterial({ color: 0x9fe4ff, emissive: 0x2f9ad0, emissiveIntensity: 1.4, roughness: 0.2, metalness: 0.3, toneMapped: false });

    // long robe with a ragged hem
    const robeMesh = new THREE.Mesh(cone(0.95, 1.7, 9), robe);
    robeMesh.position.y = 0.85;
    g.add(robeMesh);
    const hem = new THREE.Mesh(cyl(0.98, 1.05, 0.16, 9), robeDark);
    hem.position.y = 0.08;
    g.add(hem);
    const sash = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.12, 0.16), ice);
    sash.position.set(0, 1.2, 0.42);
    g.add(sash);
    // shoulders and hood
    const shoulders = new THREE.Mesh(sph(0.42, 12, 8), robeDark);
    shoulders.scale.set(1.35, 0.5, 0.9);
    shoulders.position.y = 1.55;
    g.add(shoulders);
    const hood = new THREE.Mesh(cone(0.4, 0.7, 8), robe);
    hood.position.y = 2.0;
    g.add(hood);
    const face = new THREE.Mesh(sph(0.24, 12, 9), new THREE.MeshStandardMaterial({ color: 0xf0fbff, roughness: 0.35, flatShading: true }));
    face.position.set(0, 1.93, 0.16);
    g.add(face);
    const jaw = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.1, 0.14), new THREE.MeshStandardMaterial({ color: 0xc8e8f4, flatShading: true }));
    jaw.position.set(0, 1.79, 0.24);
    g.add(jaw);
    for (const s of [-1, 1]) {
      const eye = new THREE.Mesh(sph(0.06, 7, 6), ice);
      eye.position.set(s * 0.09, 1.95, 0.33);
      g.add(eye);
      const brow = new THREE.Mesh(cone(0.035, 0.22, 4), ice);
      brow.position.set(s * 0.3, 2.3, 0);
      brow.rotation.z = s * 0.5;
      g.add(brow);
      // sleeve arms
      const arm = new THREE.Mesh(cap(0.11, 0.5, 4, 6), robe);
      arm.position.set(s * 0.42, 1.28, 0.05);
      arm.rotation.z = s * 0.3;
      g.add(arm);
      const hand = new THREE.Mesh(sph(0.1, 7, 6), new THREE.MeshStandardMaterial({ color: 0xdff4ff, flatShading: true }));
      hand.position.set(s * 0.5, 0.98, 0.16);
      g.add(hand);
    }
    // staff on a pivot: raises for casts, slams for novas
    const staffArm = new THREE.Group();
    staffArm.position.set(0.52, 1.5, 0.1);
    g.add(staffArm);
    const shaft = new THREE.Mesh(cyl(0.045, 0.055, 2.1, 6), robeDark);
    shaft.position.set(0.12, -0.5, 0.1);
    shaft.rotation.z = -0.14;
    staffArm.add(shaft);
    const crown = new THREE.Mesh(new THREE.OctahedronGeometry(0.26, 0), ice);
    crown.position.set(0.28, 0.6, 0.12);
    staffArm.add(crown);
    const crownCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.12, 0), new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }));
    crownCore.position.set(0.28, 0.6, 0.12);
    staffArm.add(crownCore);
    // orbiting ice shards
    const shards = [];
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      const shard = new THREE.Mesh(new THREE.OctahedronGeometry(0.16, 0), ice);
      shard.position.set(Math.cos(a) * 1.05, 1.4 + Math.sin(i * 2) * 0.35, Math.sin(a) * 1.05);
      g.add(shard);
      shards.push(shard);
    }
    const aura = new THREE.Mesh(torus(1.25, 0.05, 6, 32), new THREE.MeshBasicMaterial({ color: 0x8fe6ff, transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
    aura.rotation.x = Math.PI / 2;
    aura.position.y = 0.1;
    g.add(aura);
    const pool = new THREE.Mesh(new THREE.CircleGeometry(1.6, 24), new THREE.MeshBasicMaterial({ color: 0x4fb6d8, transparent: true, opacity: 0.18, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
    pool.rotation.x = -Math.PI / 2;
    pool.position.y = 0.05;
    g.add(pool);
    g.userData.parts = { staffArm, crown, crownCore, shards, aura, pool };
  } else if (kind === 'abyss-hydra') {
    const hide = new THREE.MeshStandardMaterial({ color: 0x1f7a68, roughness: 0.58, metalness: 0.15, flatShading: true });
    const hideDark = new THREE.MeshStandardMaterial({ color: 0x0f4a40, roughness: 0.74, flatShading: true });
    const glow = new THREE.MeshStandardMaterial({ color: 0x7cffe0, emissive: 0x1ac89a, emissiveIntensity: 2.4, toneMapped: false });

    // wide, low body so the three necks own the silhouette from above
    const body = new THREE.Mesh(sph(0.9, 14, 11), hide);
    body.scale.set(1.08, 0.66, 1.24);
    body.position.y = 0.8;
    g.add(body);
    const belly = new THREE.Mesh(sph(0.72, 12, 9), new THREE.MeshStandardMaterial({ color: 0x36a890, roughness: 0.7, flatShading: true }));
    belly.scale.set(1.1, 0.6, 0.8);
    belly.position.set(0, 0.6, 0.5);
    g.add(belly);

    // three necks on their own pivots — splayed wide, heads clearly readable
    const makeNeck = (s, lift, spread) => {
      const pivot = new THREE.Group();
      pivot.position.set(s * spread, 0.95, -0.05);
      g.add(pivot);
      const neck = new THREE.Mesh(cyl(0.2, 0.32, 1.75, 7), hide);
      neck.position.set(s * 0.26, 0.78, 0.06);
      neck.rotation.z = -s * 0.52;
      pivot.add(neck);
      // dorsal frill along the neck
      for (let i = 0; i < 3; i++) {
        const fin = new THREE.Mesh(cone(0.09, 0.3, 4), hideDark);
        fin.position.set(s * (0.1 + i * 0.06), 0.35 + i * 0.34, -0.06);
        fin.rotation.x = -0.35;
        pivot.add(fin);
      }
      const head = new THREE.Group();
      head.position.set(s * 0.66, 1.6 + lift, 0.18);
      pivot.add(head);
      const skull = new THREE.Mesh(sph(0.34, 12, 9), hide);
      skull.scale.set(0.92, 0.88, 1.3);
      head.add(skull);
      const snout = new THREE.Mesh(box(0.32, 0.2, 0.5), hideDark);
      snout.position.set(0, -0.06, 0.4);
      head.add(snout);
      // pale under-jaw and two fangs
      const jaw = new THREE.Mesh(box(0.24, 0.1, 0.4), new THREE.MeshStandardMaterial({ color: 0xd8fff2, roughness: 0.45, flatShading: true }));
      jaw.position.set(0, -0.2, 0.36);
      head.add(jaw);
      for (const e of [-1, 1]) {
        const eye = new THREE.Mesh(sph(0.075, 7, 6), glow);
        eye.position.set(e * 0.18, 0.1, 0.26);
        head.add(eye);
        const horn = new THREE.Mesh(cone(0.075, 0.42, 5), hideDark);
        horn.position.set(e * 0.22, 0.3, -0.16);
        horn.rotation.set(-0.9, 0, e * 0.35);
        head.add(horn);
      }
      // hood frill fans out behind the head
      for (let i = -1; i <= 1; i++) {
        const frill = new THREE.Mesh(cone(0.06, 0.42, 4), glow);
        frill.position.set(i * 0.2, 0.2, -0.24);
        frill.rotation.set(-0.55, 0, i * 0.4);
        head.add(frill);
      }
      return pivot;
    };
    const neckL = makeNeck(-1, 0.02, 0.78);
    const neckR = makeNeck(1, 0.02, 0.78);
    const neckC = makeNeck(0, 0.5, 0.0);

    // back fin ridge, tall enough to break the outline
    for (let i = 0; i < 5; i++) {
      const fin = new THREE.Mesh(cone(0.13, 0.5 - i * 0.04, 4), glow);
      fin.position.set(0, 1.42 - i * 0.04, 0.3 - i * 0.42);
      fin.rotation.x = -0.3;
      g.add(fin);
    }
    // tail
    const tail = new THREE.Group();
    tail.position.set(0, 0.8, -1.05);
    g.add(tail);
    for (let i = 0; i < 4; i++) {
      const seg = new THREE.Mesh(cone(0.22 - i * 0.04, 0.62, 5), hide);
      seg.position.set(0, -0.02 - i * 0.05, -i * 0.44);
      seg.rotation.x = -Math.PI / 2.3;
      tail.add(seg);
    }
    const tentacles = [];
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const t = new THREE.Mesh(cyl(0.08, 0.16, 1.0, 5), hideDark);
      t.position.set(Math.cos(a) * 0.95, 0.38, Math.sin(a) * 0.95);
      t.rotation.z = Math.cos(a) * 0.6;
      t.rotation.x = Math.sin(a) * 0.6;
      g.add(t);
      tentacles.push(t);
    }
    const aura = new THREE.Mesh(torus(1.35, 0.07, 6, 30), new THREE.MeshBasicMaterial({ color: 0x4fd8a0, transparent: true, opacity: 0.6, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
    aura.rotation.x = Math.PI / 2;
    aura.position.y = 0.08;
    g.add(aura);
    const pool = new THREE.Mesh(new THREE.CircleGeometry(2.0, 24), new THREE.MeshBasicMaterial({ color: 0x2fa88f, transparent: true, opacity: 0.2, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
    pool.rotation.x = -Math.PI / 2;
    pool.position.y = 0.05;
    g.add(pool);
    g.userData.parts = { neckL, neckR, neckC, tail, tentacles, aura, pool };
  } else if (kind === 'dune-scorpion') {
    const shell = new THREE.MeshStandardMaterial({ color: 0xd09545, roughness: 0.5, metalness: 0.3, flatShading: true });
    const shellDark = new THREE.MeshStandardMaterial({ color: 0x8a5a22, roughness: 0.68, flatShading: true });
    const venom = new THREE.MeshStandardMaterial({ color: 0xfff0a0, emissive: 0xd08a1a, emissiveIntensity: 2.2, toneMapped: false });

    const body = new THREE.Mesh(sph(0.85, 14, 10), shell);
    body.scale.set(1.3, 0.6, 1.4);
    body.position.y = 0.8;
    g.add(body);
    for (let i = 0; i < 3; i++) {
      const plate = new THREE.Mesh(box(1.25 - i * 0.2, 0.18, 0.46), shellDark);
      plate.position.set(0, 1.12 + i * 0.03, 0.4 - i * 0.36);
      plate.rotation.x = 0.12;
      g.add(plate);
    }
    // bright ridge down the carapace
    const ridge = new THREE.Mesh(box(0.16, 0.1, 1.5), venom);
    ridge.position.set(0, 1.18, -0.1);
    g.add(ridge);
    // eyes on the brow
    for (const s of [-1, 1]) {
      const eye = new THREE.Mesh(sph(0.085, 7, 6), venom);
      eye.position.set(s * 0.24, 0.96, 0.8);
      g.add(eye);
    }
    // big pincer arms
    const makeClaw = (s) => {
      const pivot = new THREE.Group();
      pivot.position.set(s * 0.78, 0.85, 0.5);
      g.add(pivot);
      const upper = new THREE.Mesh(cap(0.15, 0.62, 3, 6), shell);
      upper.position.set(s * 0.38, 0.02, 0.28);
      upper.rotation.z = s * 1.0;
      pivot.add(upper);
      const hand = new THREE.Group();
      hand.position.set(s * 0.74, -0.02, 0.62);
      pivot.add(hand);
      const palm = new THREE.Mesh(sph(0.34, 10, 8), shellDark);
      palm.scale.set(1.2, 0.7, 1.2);
      hand.add(palm);
      for (const c of [-1, 1]) {
        const finger = new THREE.Mesh(cone(0.11, 0.62, 4), shell);
        finger.position.set(c * 0.2, 0.06, 0.38);
        finger.rotation.set(Math.PI / 2.1, 0, c * 0.3);
        hand.add(finger);
        const tip = new THREE.Mesh(cone(0.05, 0.2, 4), venom);
        tip.position.set(c * 0.24, 0.06, 0.66);
        tip.rotation.set(Math.PI / 2.1, 0, c * 0.3);
        hand.add(tip);
      }
      return pivot;
    };
    const clawL = makeClaw(-1);
    const clawR = makeClaw(1);
    // segmented tail arching over the back, ending in a raised stinger
    const tail = new THREE.Group();
    tail.position.set(0, 0.98, -0.85);
    g.add(tail);
    let py = 0;
    let pz = 0;
    for (let i = 0; i < 6; i++) {
      const seg = new THREE.Mesh(sph(0.3 - i * 0.03, 9, 7), i % 2 ? shellDark : shell);
      py += 0.34 - i * 0.03;
      pz -= 0.14 - i * 0.02;
      seg.position.set(0, py, pz);
      tail.add(seg);
    }
    const stinger = new THREE.Mesh(cone(0.2, 0.8, 5), venom);
    stinger.position.set(0, 1.92, -0.5);
    stinger.rotation.x = Math.PI * 0.66;
    tail.add(stinger);
    // legs, three per side
    for (const s of [-1, 1]) {
      for (let i = 0; i < 3; i++) {
        const leg = new THREE.Mesh(cap(0.08, 0.7, 3, 5), shellDark);
        leg.position.set(s * 0.85, 0.5, 0.55 - i * 0.5);
        leg.rotation.z = s * 1.0;
        leg.rotation.x = -0.2 + i * 0.18;
        g.add(leg);
      }
    }
    const aura = new THREE.Mesh(torus(1.3, 0.06, 6, 28), new THREE.MeshBasicMaterial({ color: 0xffc46a, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
    aura.rotation.x = Math.PI / 2;
    aura.position.y = 0.07;
    g.add(aura);
    const pool = new THREE.Mesh(new THREE.CircleGeometry(1.9, 24), new THREE.MeshBasicMaterial({ color: 0xd8a860, transparent: true, opacity: 0.22, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
    pool.rotation.x = -Math.PI / 2;
    pool.position.y = 0.05;
    g.add(pool);
    g.userData.parts = { clawL, clawR, tail, aura, pool };
  } else if (kind === 'thunder-griffin') {
    const fur = new THREE.MeshStandardMaterial({ color: 0x8a7fb0, roughness: 0.6, metalness: 0.15, flatShading: true });
    const furDark = new THREE.MeshStandardMaterial({ color: 0x5a5080, roughness: 0.72, flatShading: true });
    const feather = new THREE.MeshStandardMaterial({ color: 0xd8d0f0, roughness: 0.45, flatShading: true, side: THREE.DoubleSide });
    const spark = new THREE.MeshStandardMaterial({ color: 0xd8ecff, emissive: 0x6a9aff, emissiveIntensity: 2.3, toneMapped: false });

    const body = new THREE.Mesh(sph(0.86, 14, 10), fur);
    body.scale.set(1.0, 0.9, 1.45);
    body.position.y = 1.45;
    g.add(body);
    const chest = new THREE.Mesh(sph(0.5, 12, 9), feather);
    chest.scale.set(1.0, 0.85, 0.7);
    chest.position.set(0, 1.35, 0.65);
    g.add(chest);
    // head
    const head = new THREE.Group();
    head.position.set(0, 2.15, 1.0);
    g.add(head);
    const skull = new THREE.Mesh(sph(0.36, 12, 9), feather);
    skull.scale.set(0.95, 0.95, 1.1);
    head.add(skull);
    const beak = new THREE.Mesh(cone(0.15, 0.44, 5), new THREE.MeshStandardMaterial({ color: 0xffc84d, roughness: 0.35, metalness: 0.4, flatShading: true }));
    beak.position.set(0, -0.05, 0.5);
    beak.rotation.x = Math.PI / 2;
    head.add(beak);
    for (const s of [-1, 1]) {
      const eye = new THREE.Mesh(sph(0.07, 7, 6), spark);
      eye.position.set(s * 0.17, 0.1, 0.28);
      head.add(eye);
      const tuft = new THREE.Mesh(cone(0.07, 0.42, 4), spark);
      tuft.position.set(s * 0.2, 0.32, -0.08);
      tuft.rotation.z = -s * 0.5;
      head.add(tuft);
    }
    // wings
    const makeWing = (s) => {
      const pivot = new THREE.Group();
      pivot.position.set(s * 0.5, 1.9, 0.2);
      g.add(pivot);
      const bone = new THREE.Mesh(cyl(0.06, 0.09, 1.5, 4), furDark);
      bone.position.set(s * 0.72, 0.1, 0.08);
      bone.rotation.z = s * 1.45;
      pivot.add(bone);
      // a broad wing laid flat in the ground plane, so it reads from above
      const wing = new THREE.BufferGeometry();
      wing.setAttribute('position', new THREE.Float32BufferAttribute([
        0, 0, 0, s * 1.5, 0.16, 0.28, s * 1.15, -0.02, 0.95,
        0, 0, 0, s * 1.15, -0.02, 0.95, s * 0.6, -0.02, 1.0,
        0, 0, 0, s * 0.6, -0.02, 1.0, s * 0.18, 0, 0.55,
      ], 3));
      wing.computeVertexNormals();
      pivot.add(new THREE.Mesh(wing, feather));
      for (let i = 0; i < 4; i++) {
        const tip = new THREE.Mesh(cone(0.05, 0.4, 4), i === 0 ? spark : feather);
        tip.position.set(s * (1.28 - i * 0.3), 0.06, 0.55 + i * 0.16);
        tip.rotation.set(Math.PI / 2.1, 0, s * -0.5);
        pivot.add(tip);
      }
      return pivot;
    };
    const wingL = makeWing(-1);
    const wingR = makeWing(1);
    // forelegs with talons, hindquarters
    for (const s of [-1, 1]) {
      const fore = new THREE.Mesh(cap(0.11, 0.5, 3, 6), feather);
      fore.position.set(s * 0.38, 0.72, 0.85);
      g.add(fore);
      for (let i = 0; i < 3; i++) {
        const talon = new THREE.Mesh(cone(0.04, 0.2, 4), new THREE.MeshStandardMaterial({ color: 0x2e2740, flatShading: true }));
        talon.position.set(s * 0.38 + (i - 1) * 0.11, 0.42, 1.02);
        talon.rotation.x = Math.PI;
        g.add(talon);
      }
      const hind = new THREE.Mesh(cap(0.14, 0.55, 3, 6), furDark);
      hind.position.set(s * 0.42, 0.7, -0.55);
      g.add(hind);
    }
    // tail feathers and a lightning crest
    const tail = new THREE.Group();
    tail.position.set(0, 1.55, -1.2);
    g.add(tail);
    for (let i = 0; i < 5; i++) {
      const f = new THREE.Mesh(cone(0.09, 0.7, 4), spark);
      f.position.set((i - 2) * 0.12, -0.1 - Math.abs(i - 2) * 0.05, -0.3);
      f.rotation.x = -Math.PI / 2.4;
      f.rotation.z = (i - 2) * 0.12;
      tail.add(f);
    }
    const aura = new THREE.Mesh(torus(1.15, 0.06, 6, 30), new THREE.MeshBasicMaterial({ color: 0xa6c8ff, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
    aura.rotation.x = Math.PI / 2;
    aura.position.y = 0.08;
    g.add(aura);
    g.userData.parts = { wingL, wingR, head, tail, aura };
  } else if (kind === 'iron-titan') {
    const steel = new THREE.MeshStandardMaterial({ color: 0x6a7488, roughness: 0.35, metalness: 0.85, flatShading: true });
    const steelDark = new THREE.MeshStandardMaterial({ color: 0x3a4050, roughness: 0.5, metalness: 0.7, flatShading: true });
    const lava = new THREE.MeshStandardMaterial({ color: 0xffb04d, emissive: 0xff4a1a, emissiveIntensity: 2.2, toneMapped: false });

    const torso = new THREE.Mesh(box(1.35, 1.3, 0.95), steel);
    torso.position.y = 1.9;
    g.add(torso);
    const chestPlate = new THREE.Mesh(box(0.9, 0.7, 0.14), steelDark);
    chestPlate.position.set(0, 1.98, 0.52);
    g.add(chestPlate);
    const core = new THREE.Mesh(sph(0.22, 10, 8), lava);
    core.position.set(0, 1.95, 0.6);
    g.add(core);
    const coreShell = new THREE.Mesh(torus(0.36, 0.06, 6, 20), steelDark);
    coreShell.position.set(0, 1.95, 0.6);
    g.add(coreShell);
    // head with a glowing visor
    const head = new THREE.Mesh(box(0.62, 0.5, 0.58), steel);
    head.position.y = 2.86;
    g.add(head);
    const visor = new THREE.Mesh(box(0.46, 0.1, 0.06), lava);
    visor.position.set(0, 2.9, 0.31);
    g.add(visor);
    const crest = new THREE.Mesh(box(0.1, 0.46, 0.5), steelDark);
    crest.position.set(0, 3.2, -0.05);
    g.add(crest);
    // shoulder cannons on pivots
    const makeArm = (s) => {
      const pivot = new THREE.Group();
      pivot.position.set(s * 0.95, 2.28, 0.02);
      g.add(pivot);
      const shoulder = new THREE.Mesh(box(0.5, 0.5, 0.66), steelDark);
      shoulder.position.set(s * 0.08, 0.02, 0);
      pivot.add(shoulder);
      const upper = new THREE.Mesh(box(0.26, 0.66, 0.3), steel);
      upper.position.set(s * 0.14, -0.5, 0.06);
      pivot.add(upper);
      const cannon = new THREE.Mesh(cyl(0.13, 0.16, 0.9, 8), steelDark);
      cannon.position.set(s * 0.14, -0.95, 0.34);
      cannon.rotation.x = Math.PI / 2;
      pivot.add(cannon);
      const muzzle = new THREE.Mesh(torus(0.1, 0.035, 5, 12), lava);
      muzzle.position.set(s * 0.14, -0.95, 0.8);
      pivot.add(muzzle);
      return pivot;
    };
    const armL = makeArm(-1);
    const armR = makeArm(1);
    // legs
    for (const s of [-1, 1]) {
      const hip = new THREE.Mesh(box(0.4, 0.4, 0.5), steelDark);
      hip.position.set(s * 0.4, 1.2, 0);
      g.add(hip);
      const leg = new THREE.Mesh(box(0.44, 1.0, 0.52), steel);
      leg.position.set(s * 0.4, 0.62, 0);
      g.add(leg);
      const foot = new THREE.Mesh(box(0.52, 0.2, 0.72), steelDark);
      foot.position.set(s * 0.4, 0.1, 0.06);
      g.add(foot);
    }
    const ring = new THREE.Mesh(torus(1.5, 0.07, 6, 30), new THREE.MeshBasicMaterial({ color: 0xff6a3c, transparent: true, opacity: 0.6, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.1;
    g.add(ring);
    const pool = new THREE.Mesh(new THREE.CircleGeometry(2.0, 24), new THREE.MeshBasicMaterial({ color: 0xff5a2a, transparent: true, opacity: 0.16, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
    pool.rotation.x = -Math.PI / 2;
    pool.position.y = 0.05;
    g.add(pool);
    g.userData.parts = { armL, armR, head, core, ring, pool };
  } else if (kind === 'void-dragon') {
    const scale = new THREE.MeshStandardMaterial({ color: 0x3a2458, roughness: 0.5, metalness: 0.35, flatShading: true });
    const scaleDark = new THREE.MeshStandardMaterial({ color: 0x1e1234, roughness: 0.7, flatShading: true });
    const voidGlow = new THREE.MeshStandardMaterial({ color: 0xd08cff, emissive: 0x8a2aff, emissiveIntensity: 2.4, toneMapped: false });

    const body = new THREE.Mesh(sph(0.9, 14, 11), scale);
    body.scale.set(1.0, 0.88, 1.7);
    body.position.y = 1.75;
    g.add(body);
    // neck and head
    const neck = new THREE.Mesh(cyl(0.3, 0.44, 1.1, 7), scale);
    neck.position.set(0, 2.25, 1.0);
    neck.rotation.x = -0.6;
    g.add(neck);
    const head = new THREE.Group();
    head.position.set(0, 2.62, 1.55);
    g.add(head);
    const skull = new THREE.Mesh(sph(0.34, 12, 9), scale);
    skull.scale.set(1, 0.9, 1.35);
    head.add(skull);
    const snout = new THREE.Mesh(box(0.3, 0.2, 0.5), scaleDark);
    snout.position.set(0, -0.04, 0.4);
    head.add(snout);
    for (const s of [-1, 1]) {
      const horn = new THREE.Mesh(cone(0.09, 0.7, 5), scaleDark);
      horn.position.set(s * 0.22, 0.3, -0.1);
      horn.rotation.set(-0.8, 0, s * 0.35);
      head.add(horn);
      const eye = new THREE.Mesh(sph(0.07, 7, 6), voidGlow);
      eye.position.set(s * 0.18, 0.08, 0.3);
      head.add(eye);
    }
    // wings
    const makeWing = (s) => {
      const pivot = new THREE.Group();
      pivot.position.set(s * 0.45, 1.98, 0.2);
      g.add(pivot);
      const bone = new THREE.Mesh(cyl(0.07, 0.1, 1.75, 4), scaleDark);
      bone.position.set(s * 0.82, 0.12, 0.02);
      bone.rotation.z = s * 1.45;
      pivot.add(bone);
      const wing = new THREE.BufferGeometry();
      wing.setAttribute('position', new THREE.Float32BufferAttribute([
        0, 0, 0, s * 1.75, 0.2, 0.3, s * 1.35, -0.02, 1.1,
        0, 0, 0, s * 1.35, -0.02, 1.1, s * 0.72, -0.02, 1.2,
        0, 0, 0, s * 0.72, -0.02, 1.2, s * 0.22, 0, 0.65,
      ], 3));
      wing.computeVertexNormals();
      pivot.add(new THREE.Mesh(wing, new THREE.MeshStandardMaterial({ color: 0x6a3aa0, roughness: 0.55, side: THREE.DoubleSide, flatShading: true, transparent: true, opacity: 0.95, emissive: 0x2a0a44, emissiveIntensity: 0.8 })));
      // glowing claw at the wing elbow and along the leading edge
      for (let i = 0; i < 3; i++) {
        const claw = new THREE.Mesh(cone(0.06, 0.5, 4), voidGlow);
        claw.position.set(s * (1.6 - i * 0.42), 0.12, 0.35 + i * 0.3);
        claw.rotation.set(Math.PI / 2.1, 0, s * -0.5);
        pivot.add(claw);
      }
      return pivot;
    };
    const wingL = makeWing(-1);
    const wingR = makeWing(1);
    // tail
    const tail = new THREE.Group();
    tail.position.set(0, 1.55, -1.35);
    g.add(tail);
    for (let i = 0; i < 5; i++) {
      const seg = new THREE.Mesh(sph(0.24 - i * 0.035, 8, 6), scale);
      seg.position.set(0, -i * 0.06, -i * 0.42);
      tail.add(seg);
    }
    const tip = new THREE.Mesh(new THREE.OctahedronGeometry(0.18, 0), voidGlow);
    tip.position.set(0, -0.32, -2.25);
    tail.add(tip);
    // chest singularity
    const coreShell = new THREE.Mesh(sph(0.3, 12, 9), new THREE.MeshStandardMaterial({ color: 0x0a0416, roughness: 0.3, metalness: 0.6 }));
    coreShell.position.set(0, 1.85, 0.72);
    g.add(coreShell);
    const core = new THREE.Mesh(torus(0.4, 0.04, 6, 24), voidGlow);
    core.position.set(0, 1.85, 0.72);
    g.add(core);
    const shards = [];
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      const shard = new THREE.Mesh(new THREE.OctahedronGeometry(0.14, 0), voidGlow);
      shard.position.set(Math.cos(a) * 1.2, 1.6 + Math.sin(i * 2) * 0.4, Math.sin(a) * 1.2);
      g.add(shard);
      shards.push(shard);
    }
    const aura = new THREE.Mesh(torus(1.35, 0.06, 6, 32), new THREE.MeshBasicMaterial({ color: 0xc86bff, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
    aura.rotation.x = Math.PI / 2;
    aura.position.y = 0.08;
    g.add(aura);
    const pool = new THREE.Mesh(new THREE.CircleGeometry(1.9, 24), new THREE.MeshBasicMaterial({ color: 0x8a2aff, transparent: true, opacity: 0.2, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
    pool.rotation.x = -Math.PI / 2;
    pool.position.y = 0.05;
    g.add(pool);
    g.userData.parts = { wingL, wingR, head, tail, core, shards, aura, pool };
  } else if (kind === 'forest-spider') {
    // static fallback: the crowd spider blown up to boss size (the skinned
    // queen replaces it as soon as her GLB is loaded)
    const geo = enemyGeometry('spider');
    const body = new THREE.Mesh(
      geo,
      new THREE.MeshPhongMaterial({ vertexColors: true, color: 0xd8b0a0, shininess: 50, specular: 0xc8a070, emissive: 0x1a0f06 })
    );
    const h = 0.45;
    body.scale.setScalar(BOSSES['forest-spider'].height / h);
    g.add(body);
    const aura = new THREE.Mesh(
      torus(0.95, 0.055, 6, 28),
      new THREE.MeshBasicMaterial({ color: 0xffb04d, transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })
    );
    aura.rotation.x = Math.PI / 2;
    aura.position.y = 0.1;
    g.add(aura);
    const pool = new THREE.Mesh(
      new THREE.CircleGeometry(1.8, 24),
      new THREE.MeshBasicMaterial({ color: 0xff9a3c, transparent: true, opacity: 0.16, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })
    );
    pool.rotation.x = -Math.PI / 2;
    pool.position.y = 0.05;
    g.add(pool);
    g.userData.parts = { body, aura, pool };
  } else if (kind === 'rock-titan' || kind === 'gold-golem') {
    // A walking mountain: the elite golem's silhouette at boss scale, banded
    // with glowing seams so it reads as a boss and not a big mob.
    const gold = kind === 'gold-golem';
    const skin = new THREE.MeshStandardMaterial({
      color: gold ? 0xffc35c : 0x8b83a8,
      roughness: gold ? 0.28 : 0.9,
      metalness: gold ? 0.85 : 0.12,
      flatShading: true,
      emissive: gold ? 0x3a2404 : 0x181228,
      emissiveIntensity: 1.1,
    });
    const seam = new THREE.MeshBasicMaterial({ color: gold ? 0xffe090 : 0x8f7bff, toneMapped: false });
    const body = new THREE.Mesh(new THREE.IcosahedronGeometry(1.0, 1), skin);
    body.scale.set(1.0, 1.25, 0.9);
    body.position.y = 1.55;
    g.add(body);
    const crown = new THREE.Mesh(new THREE.DodecahedronGeometry(0.62, 0), skin);
    crown.position.y = 2.72;
    g.add(crown);
    for (const s of [-1, 1]) {
      const eye = new THREE.Mesh(sph(0.13, 8, 6), seam);
      eye.position.set(s * 0.3, 2.78, 0.5);
      g.add(eye);
      const arm = new THREE.Group();
      arm.position.set(s * 1.05, 1.9, 0.05);
      g.add(arm);
      const upper = new THREE.Mesh(cyl(0.3, 0.36, 1.0, 6), skin);
      upper.position.y = -0.45;
      arm.add(upper);
      const fist = new THREE.Mesh(new THREE.DodecahedronGeometry(0.44, 0), skin);
      fist.position.set(0, -1.05, 0.12);
      arm.add(fist);
    }
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      const vein = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.5, 0.07), seam);
      vein.position.set(Math.cos(a) * 0.55, 1.5 + Math.sin(i * 2) * 0.35, Math.sin(a) * 0.5);
      vein.rotation.set(Math.sin(a) * 0.4, a, Math.cos(a) * 0.4);
      g.add(vein);
    }
    // A spiked crown of boulders around the shoulders. From the 76° camera the
    // round body would otherwise read as a plain ball, with no silhouette of
    // its own to say "boss".
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * Math.PI * 2;
      const spike = new THREE.Mesh(new THREE.ConeGeometry(0.24, 1.05, 5), skin);
      spike.position.set(Math.cos(a) * 1.02, 2.25, Math.sin(a) * 0.92);
      spike.rotation.set(Math.sin(a) * 0.72, -a, Math.cos(a) * -0.72);
      g.add(spike);
      const tip = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.4, 4), seam);
      tip.position.set(Math.cos(a) * 1.36, 2.56, Math.sin(a) * 1.22);
      tip.rotation.copy(spike.rotation);
      g.add(tip);
    }
    for (const s of [-1, 1]) {
      const leg = new THREE.Mesh(cyl(0.26, 0.32, 0.9, 6), skin);
      leg.position.set(s * 0.42, 0.55, 0);
      g.add(leg);
    }
    const aura = new THREE.Mesh(
      torus(1.15, 0.06, 6, 30),
      new THREE.MeshBasicMaterial({ color: gold ? 0xffd35c : 0xb09cff, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })
    );
    aura.rotation.x = Math.PI / 2;
    aura.position.y = 0.1;
    g.add(aura);
    const pool = new THREE.Mesh(
      new THREE.CircleGeometry(2.1, 26),
      new THREE.MeshBasicMaterial({ color: gold ? 0xffb030 : 0x6a4dff, transparent: true, opacity: 0.18, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })
    );
    pool.rotation.x = -Math.PI / 2;
    pool.position.y = 0.05;
    g.add(pool);
    g.userData.parts = { body, crown, aura, pool };
  } else {
    // magma golem
    const core = new THREE.Mesh(new THREE.IcosahedronGeometry(1.1, 1), rock);
    core.position.y = 1.5;
    g.add(core);
    const heart = new THREE.Mesh(sph(0.42, 10, 8), glowMat);
    heart.position.set(0, 1.95, 0.7);
    g.add(heart);
    const inner = new THREE.Mesh(sph(0.2, 8, 6), new THREE.MeshBasicMaterial({ color: 0xfff0c0, toneMapped: false }));
    inner.position.set(0, 1.98, 0.85);
    g.add(inner);
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2 + 0.5;
      const crack = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.06, 0.6), new THREE.MeshBasicMaterial({ color: 0xffa040, toneMapped: false }));
      crack.position.set(Math.cos(a) * 0.45, 2.25, Math.sin(a) * 0.35 + 0.15);
      crack.rotation.y = a;
      g.add(crack);
    }
    const shards = [];
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * Math.PI * 2;
      const shard = new THREE.Mesh(cone(0.19, 0.8, 4), rock);
      shard.position.set(Math.cos(a) * 1.0, 1.5 + Math.sin(i * 2) * 0.45, Math.sin(a) * 1.0);
      shard.rotation.set(Math.sin(a) * 0.6, a, Math.cos(a) * 0.6);
      g.add(shard);
      shards.push(shard);
    }
    // both arms on pivots so they can rise and crash down
    const makeArm = (s) => {
      const arm = new THREE.Group();
      arm.position.set(s * 1.3, 1.62, 0.05);
      g.add(arm);
      const upper = new THREE.Mesh(cyl(0.26, 0.3, 0.75, 6), rock);
      upper.position.set(0, -0.3, 0.06);
      arm.add(upper);
      const fist = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.68, 0.78), rock);
      fist.position.set(0, -0.7, 0.2);
      arm.add(fist);
      const knuckle = new THREE.Mesh(sph(0.12, 6, 5), glowMat);
      knuckle.position.set(0, -0.45, 0.56);
      arm.add(knuckle);
      const armCrack = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.4, 0.05), new THREE.MeshBasicMaterial({ color: 0xffa040, toneMapped: false }));
      armCrack.position.set(0, -0.5, 0.62);
      armCrack.rotation.z = s * 0.3;
      arm.add(armCrack);
      return arm;
    };
    const armL = makeArm(-1);
    const armR = makeArm(1);
    for (const s of [-1, 1]) {
      const eye = new THREE.Mesh(sph(0.12, 6, 5), glowMat);
      eye.position.set(s * 0.34, 2.1, 0.8);
      g.add(eye);
    }
    const ring = new THREE.Mesh(torus(1.45, 0.07, 6, 32), new THREE.MeshBasicMaterial({ color: 0xff6a1e, transparent: true, opacity: 0.6, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.12;
    g.add(ring);
    const pool = new THREE.Mesh(new THREE.CircleGeometry(1.9, 24), new THREE.MeshBasicMaterial({ color: 0xff5a12, transparent: true, opacity: 0.2, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
    pool.rotation.x = -Math.PI / 2;
    pool.position.y = 0.06;
    g.add(pool);
    g.userData.parts = { shards, heart, ring, pool, armL, armR };
  }

  // Bake the still parts together per material. Everything the boss animation
  // reaches into lives in userData.parts and stays a separate mesh; what is
  // left rides one group and can share a draw call (~40 meshes → ~15), which
  // matters most in exactly the fight that already has a horde on screen.
  const skip = new Set();
  for (const v of Object.values(g.userData.parts || {})) {
    for (const o of Array.isArray(v) ? v : [v]) if (o) skip.add(o);
  }
  mergeSiblingsByMaterial(g, skip);

  return g;
}

/* ---------------------------------------------------------------- table -- */

export const ENEMY_TYPES = {
  /* ---------------------------------------------- forest / general -- */
  slime: { name: '슬라임', geo: slimeGeo, hp: 18, speed: 1.5, dmg: 7, xp: 1, gold: 1, radius: 0.42, cap: 70, y: 0.0 },
  goblin: { name: '고블린', geo: goblinGeo, hp: 30, speed: 2.2, dmg: 9, xp: 2, gold: 2, radius: 0.38, cap: 64, y: 0.0 },
  bat: { name: '박쥐', geo: batGeo, hp: 16, speed: 3.1, dmg: 6, xp: 1, gold: 1, radius: 0.3, cap: 56, y: 1.1, fly: true },
  wasp: {
    name: '말벌',
    model: 'wasp',
    hp: 15,
    speed: 3.25,
    dmg: 5,
    xp: 1,
    gold: 1,
    radius: 0.3,
    cap: 56,
    y: 0.0,
    fly: true,
    mat: { shininess: 70, specular: 0xffe8a0, emissive: 0x2a1c04 },
  },
  spider: {
    name: '숲 거미',
    model: 'spider',
    hp: 24,
    speed: 2.7,
    dmg: 8,
    xp: 2,
    gold: 2,
    radius: 0.34,
    cap: 50,
    y: 0.0,
    mat: { shininess: 40, specular: 0x8f7a70, emissive: 0x140a08 },
  },

  /* --------------------------------------------------------- stone -- */
  crab: {
    name: '바위 크랩',
    model: 'crab',
    hp: 58,
    speed: 1.7,
    dmg: 12,
    xp: 3,
    gold: 3,
    radius: 0.42,
    cap: 40,
    y: 0.0,
    armor: 0.18,
    mat: { shininess: 55, specular: 0xd8d0e8, emissive: 0x120e1c, flatShading: true },
  },
  boneminion: {
    name: '해골 병사',
    model: 'boneminion',
    hp: 38,
    speed: 2.0,
    dmg: 9,
    xp: 2,
    gold: 2,
    radius: 0.34,
    cap: 52,
    y: 0.0,
    mat: { shininess: 55, specular: 0xffffff, emissive: 0x0a0c14 },
  },
  skeleton: {
    name: '해골 전사',
    model: 'skeleton',
    hp: 88,
    speed: 1.85,
    dmg: 14,
    xp: 4,
    gold: 4,
    radius: 0.4,
    cap: 40,
    y: 0.0,
    armor: 0.22,
    mat: { shininess: 60, specular: 0xffffff, emissive: 0x0a0c14 },
  },
  gargoyle: { name: '가고일', geo: gargoyleGeo, hp: 70, speed: 2.9, dmg: 13, xp: 4, gold: 4, radius: 0.38, cap: 40, y: 1.0, fly: true },
  golem: { name: '돌 골렘', geo: golemGeo, hp: 190, speed: 1.15, dmg: 17, xp: 9, gold: 9, radius: 0.62, cap: 22, y: 0.0, elite: true },

  /* --------------------------------------------------------- steel -- */
  knight: {
    name: '갑옷 기사',
    model: 'knight',
    hp: 160,
    speed: 1.6,
    dmg: 18,
    xp: 6,
    gold: 6,
    radius: 0.46,
    cap: 30,
    y: 0.0,
    armor: 0.25,
    mat: { shininess: 110, specular: 0xdfe6f6, emissive: 0x14161e },
  },
  mech: {
    name: '경비 메크',
    model: 'mech',
    hp: 120,
    speed: 2.0,
    dmg: 15,
    xp: 5,
    gold: 5,
    radius: 0.4,
    cap: 34,
    y: 0.0,
    armor: 0.3,
    mat: { shininess: 130, specular: 0xcfe0f0, emissive: 0x0c141c },
  },
  steelskull: {
    name: '강철 해골',
    model: 'skeleton',
    tint: 0x9fb6c8,
    hp: 110,
    speed: 1.8,
    dmg: 15,
    xp: 5,
    gold: 5,
    radius: 0.4,
    cap: 36,
    y: 0.0,
    armor: 0.3,
    mat: { shininess: 110, specular: 0xe8f2ff, emissive: 0x0c141c },
  },
  forgeimp: {
    name: '용광로 임프',
    model: 'demon',
    tint: 0xffb060,
    hp: 34,
    speed: 2.45,
    dmg: 9,
    xp: 3,
    gold: 3,
    radius: 0.32,
    cap: 38,
    y: 0.0,
    mat: { shininess: 60, specular: 0xffc890, emissive: 0x2a0e04 },
    ranged: { range: 5.4, cd: 1.9, speed: 7.4, dmg: 10, color: 0xffa050, r: 0.2 },
  },

  /* ----------------------------------------------------------- ice -- */
  wisp: {
    name: '서리 정령',
    geo: wispGeo,
    hp: 34,
    speed: 1.7,
    dmg: 9,
    xp: 3,
    gold: 3,
    radius: 0.3,
    cap: 40,
    y: 0.8,
    fly: true,
    ranged: { range: 5.8, cd: 2.3, speed: 6.4, dmg: 11, color: 0x8fe6ff, r: 0.22 },
  },
  icegolem: {
    name: '서리 골렘',
    geoKey: 'golem',
    tint: 0xa8e0ff,
    hp: 175,
    speed: 1.15,
    dmg: 17,
    xp: 9,
    gold: 9,
    radius: 0.6,
    cap: 20,
    y: 0.0,
    elite: true,
    mat: { emissive: 0x0e2a3a, shininess: 90, specular: 0xdff4ff },
  },
  hedgehog: {
    name: '서리 고슴도치',
    model: 'hedgehog',
    hp: 26,
    speed: 2.9,
    dmg: 9,
    xp: 2,
    gold: 2,
    radius: 0.3,
    cap: 44,
    y: 0.0,
    mat: { shininess: 80, specular: 0xe8f8ff, emissive: 0x102836 },
  },
  frostbone: {
    name: '빙하 해골',
    model: 'boneminion',
    tint: 0xbfe8ff,
    hp: 62,
    speed: 1.9,
    dmg: 12,
    xp: 3,
    gold: 3,
    radius: 0.34,
    cap: 40,
    y: 0.0,
    mat: { shininess: 90, specular: 0xe8f8ff, emissive: 0x0e2432 },
  },

  /* ---------------------------------------------------------- gold -- */
  rat: {
    name: '갱도 쥐',
    model: 'rat',
    hp: 18,
    speed: 3.2,
    dmg: 6,
    xp: 1,
    gold: 2,
    radius: 0.26,
    cap: 60,
    y: 0.0,
    mat: { shininess: 30, specular: 0x9a8060, emissive: 0x14100a },
  },
  goldimp: {
    name: '금광 임프',
    model: 'demon',
    tint: 0xffd070,
    hp: 32,
    speed: 2.5,
    dmg: 9,
    xp: 3,
    gold: 4,
    radius: 0.32,
    cap: 38,
    y: 0.0,
    mat: { shininess: 90, specular: 0xffe8a0, emissive: 0x2a1e04 },
    ranged: { range: 5.4, cd: 1.9, speed: 7.0, dmg: 10, color: 0xffd35c, r: 0.2 },
  },
  gemgolem: {
    name: '보석 골렘',
    geoKey: 'golem',
    tint: 0xffc860,
    hp: 185,
    speed: 1.1,
    dmg: 18,
    xp: 9,
    gold: 12,
    radius: 0.6,
    cap: 18,
    y: 0.0,
    elite: true,
    mat: { emissive: 0x2a1a04, shininess: 110, specular: 0xfff0c0 },
  },
  cavespider: {
    name: '동굴 전갈',
    model: 'spider',
    tint: 0x9a7a60,
    hp: 72,
    speed: 2.75,
    dmg: 14,
    xp: 4,
    gold: 4,
    radius: 0.38,
    cap: 30,
    y: 0.0,
    mat: { shininess: 50, specular: 0xc8a070, emissive: 0x1a0f06 },
  },

  /* ---------------------------------------------------------- fire -- */
  magmaslime: {
    name: '마그마 슬라임',
    geoKey: 'slime',
    tint: 0xff8a44,
    hp: 40,
    speed: 1.55,
    dmg: 9,
    xp: 2,
    gold: 2,
    radius: 0.42,
    cap: 50,
    y: 0.0,
    mat: { transparent: true, opacity: 0.86, shininess: 110, specular: 0xffd0a0, emissive: 0x5a1a04, depthWrite: false },
  },
  fireimp: {
    name: '화염 임프',
    model: 'demon',
    tint: 0xff6a48,
    hp: 36,
    speed: 2.5,
    dmg: 10,
    xp: 3,
    gold: 3,
    radius: 0.32,
    cap: 40,
    y: 0.0,
    mat: { shininess: 60, specular: 0xffb090, emissive: 0x3a0a06 },
    ranged: { range: 5.4, cd: 1.9, speed: 7.2, dmg: 11, color: 0xff8a3c, r: 0.2 },
  },
  orc: {
    name: '화산 오크',
    model: 'orc',
    hp: 100,
    speed: 2.15,
    dmg: 16,
    xp: 4,
    gold: 4,
    radius: 0.44,
    cap: 36,
    y: 0.0,
    mat: { shininess: 22, specular: 0x8a7a5a, emissive: 0x140a06 },
  },
  balrog: {
    name: '발록',
    model: 'balrog',
    tint: 0xff7a5a,
    hp: 190,
    speed: 1.95,
    dmg: 22,
    xp: 10,
    gold: 10,
    radius: 0.5,
    cap: 20,
    y: 0.0,
    elite: true,
    mat: { shininess: 70, specular: 0xffc0a0, emissive: 0x4a0e04 },
  },
  imp: {
    name: '화염 임프',
    geo: impGeo,
    hp: 30,
    speed: 2.5,
    dmg: 8,
    xp: 2,
    gold: 2,
    radius: 0.3,
    cap: 40,
    y: 0.0,
    ranged: { range: 5.4, cd: 1.9, speed: 7.2, dmg: 9, color: 0xff8a3c, r: 0.2 },
  },
  orc: { name: '오크 광전사', geo: orcGeo, hp: 82, speed: 2.35, dmg: 14, xp: 4, gold: 4, radius: 0.44, cap: 44, y: 0.0 },
  wisp: {
    name: '서리 정령',
    geo: wispGeo,
    hp: 34,
    speed: 1.7,
    dmg: 9,
    xp: 3,
    gold: 3,
    radius: 0.3,
    cap: 40,
    y: 0.8,
    fly: true,
    ranged: { range: 5.8, cd: 2.3, speed: 6.4, dmg: 11, color: 0x8fe6ff, r: 0.22 },
  },
  gargoyle: { name: '가고일', geo: gargoyleGeo, hp: 70, speed: 2.9, dmg: 13, xp: 4, gold: 4, radius: 0.38, cap: 40, y: 1.0, fly: true },
  knight: { name: '갑옷 기사', geo: knightGeo, hp: 160, speed: 1.6, dmg: 18, xp: 7, gold: 7, radius: 0.5, cap: 32, y: 0.0, armor: 0.25 },
  golem: { name: '엘리트 골렘', geo: golemGeo, hp: 190, speed: 1.15, dmg: 17, xp: 9, gold: 9, radius: 0.62, cap: 22, y: 0.0, elite: true },
};

export const BOSSES = {
  'goblin-king': { name: '고블린 대왕', hpMul: 9, dmg: 18, radius: 1.15, xp: 60, gold: 60, height: 3.4, flyH: 0, rig: 'goblin-king' },
  'bone-knight': { name: '해골 기사', hpMul: 13, dmg: 22, radius: 1.2, xp: 90, gold: 90, height: 3.6, flyH: 0, rig: 'bone-knight' },
  'magma-golem': { name: '용암 군주', hpMul: 18, dmg: 26, radius: 1.5, xp: 140, gold: 140, height: 3.0, flyH: 0 },
  'storm-wyvern': { name: '폭풍 와이번', hpMul: 16, dmg: 24, radius: 1.3, xp: 130, gold: 130, height: 3.2, flyH: 0.9, fly: true, rig: 'storm-wyvern' },
  'frost-lich': { name: '서리 리치', hpMul: 20, dmg: 28, radius: 1.25, xp: 170, gold: 170, height: 3.4, flyH: 0.4, fly: true, rig: 'frost-lich' },
  'abyss-hydra': { name: '심연의 히드라', hpMul: 24, dmg: 30, radius: 1.45, xp: 210, gold: 210, height: 3.0, flyH: 0 },
  'dune-scorpion': { name: '스콜피온 킹', hpMul: 26, dmg: 32, radius: 1.4, xp: 240, gold: 240, height: 2.8, flyH: 0 },
  'thunder-griffin': { name: '천둥 그리핀', hpMul: 28, dmg: 34, radius: 1.35, xp: 270, gold: 270, height: 2.9, flyH: 0.9, fly: true },
  'iron-titan': { name: '강철 타이탄', hpMul: 34, dmg: 36, radius: 1.6, xp: 320, gold: 320, height: 4.4, flyH: 0, rig: 'iron-titan' },
  'void-dragon': { name: '공허 드래곤 로드', hpMul: 40, dmg: 40, radius: 1.55, xp: 380, gold: 380, height: 3.8, flyH: 0.4, fly: true, rig: 'dragon-evo', tint: 0xa96bff },
  'forest-spider': { name: '숲 거미 여왕', hpMul: 12, dmg: 20, radius: 1.3, xp: 80, gold: 80, height: 2.6, flyH: 0, rig: 'forest-spider' },
  'rock-titan': { name: '바위 거신', hpMul: 30, dmg: 34, radius: 1.6, xp: 260, gold: 260, height: 3.2, flyH: 0 },
  'glacier-dragon': { name: '빙하 드래곤', hpMul: 26, dmg: 30, radius: 1.45, xp: 230, gold: 230, height: 3.6, flyH: 0.5, fly: true, rig: 'dragon-evo', tint: 0xbfe8ff },
  'gold-golem': { name: '황금 골렘 킹', hpMul: 32, dmg: 32, radius: 1.55, xp: 280, gold: 420, height: 3.1, flyH: 0 },
};

/* --------------------------------------------------------- boss rigs -- */

/**
 * Skinned bosses: one or two on screen at a time, so a real GLB with three
 * clips (idle / walk / attack) is affordable where the crowd would not be.
 * The models are the CC0 originals with only the fight's clips kept and the
 * atlas re-encoded at 256 px (work/models/bake_run.py).
 */
const rigAssets = new Map();
const rigLoaded = new Map();

export function bossRigInfo(kind) {
  const def = BOSSES[kind];
  if (!def || !def.rig) return null;
  return def;
}

/** Load (once) the skinned model for a boss kind. Resolves to null on failure. */
export function loadBossAsset(kind) {
  const def = BOSSES[kind];
  if (!def || !def.rig) return Promise.resolve(null);
  const id = def.rig;
  if (rigAssets.has(id)) return rigAssets.get(id);
  const url = BOSS_MODEL[id];
  if (!url) return Promise.resolve(null);
  const p = new Promise((resolve) => {
    const loader = new GLTFLoader();
    loader.setMeshoptDecoder(MeshoptDecoder);
    loader.load(
      url,
      (gltf) => {
        rigLoaded.set(id, gltf);
        resolve(gltf);
      },
      undefined,
      (err) => {
        console.warn('[enemies3d] boss model failed', id, err);
        resolve(null);
      }
    );
  });
  rigAssets.set(id, p);
  return p;
}

/** Synchronous peek: the loaded gltf, or null while it is still coming. */
export function bossAsset(kind) {
  const def = BOSSES[kind];
  if (!def || !def.rig) return null;
  return rigLoaded.get(def.rig) || null;
}

/**
 * Wrap a loaded boss GLB in the group the arena animates: model scaled to the
 * boss's declared height with its feet on the ground, three actions wired to a
 * mixer, plus the ground ring and pool every boss uses for presence.
 */
export function buildBossRig(kind, gltf) {
  const def = BOSSES[kind];
  const g = new THREE.Group();
  const root = cloneSkinned(gltf.scene);
  root.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(root);
  const size = new THREE.Vector3();
  box.getSize(size);
  const k = def.height / Math.max(0.001, size.y);
  root.scale.setScalar(k);
  root.position.y = -box.min.y * k;
  if (def.yaw) root.rotation.y = def.yaw;
  // the 76° camera looks almost straight down: a small forward lean shows the
  // boss's chest, head and weapon instead of only its shoulders
  root.rotation.x = -0.28;
  if (def.tint) {
    const tint = new THREE.Color(def.tint);
    root.traverse((o) => {
      if (!o.isMesh || !o.material) return;
      const mats = Array.isArray(o.material) ? o.material : [o.material];
      const next = mats.map((m) => {
        const c = m.clone();
        c.color.multiply(tint);
        if (c.emissive) c.emissive.multiplyScalar(1.6);
        return c;
      });
      o.material = Array.isArray(o.material) ? next : next[0];
    });
  }
  g.add(root);

  const mixer = new THREE.AnimationMixer(root);
  const actions = {};
  for (const clip of gltf.animations) {
    const a = mixer.clipAction(clip);
    a.enabled = true;
    const n = clip.name.toLowerCase();
    if (n.includes('idle')) actions.idle = a;
    else if (n.includes('flying')) actions.walk = a;
    else if (n.includes('walk') || n.includes('run')) actions.walk = a;
    else if (n.includes('attack') || n.includes('punch') || n.includes('slash') || n.includes('headbutt') || n.includes('spellcast') || n.includes('chop') || n.includes('shoot')) actions.attack = a;
  }
  actions.idle = actions.idle || Object.values(actions)[0];
  actions.walk = actions.walk || actions.idle;
  actions.attack = actions.attack || actions.walk;
  if (actions.idle) {
    actions.idle.reset().play();
  }
  if (actions.walk && actions.walk !== actions.idle) {
    actions.walk.reset().play();
    actions.walk.setEffectiveWeight(0);
  }
  if (actions.attack && actions.attack !== actions.idle && actions.attack !== actions.walk) {
    actions.attack.setLoop(THREE.LoopOnce, 1);
    actions.attack.clampWhenFinished = true;
    actions.attack.reset();
    actions.attack.play();
    actions.attack.setEffectiveWeight(0);
  }

  const color = def.tint || 0xffb04d;
  const aura = new THREE.Mesh(
    torus(0.95, 0.055, 6, 28),
    new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })
  );
  aura.rotation.x = Math.PI / 2;
  aura.position.y = 0.08;
  g.add(aura);
  const pool = new THREE.Mesh(
    new THREE.CircleGeometry(1.8, 24),
    new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.16, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })
  );
  pool.rotation.x = -Math.PI / 2;
  pool.position.y = 0.05;
  g.add(pool);

  g.userData.parts = { root, aura, pool, mixer };
  g.userData.rig = { mixer, actions, mode: 'idle', blend: 0 };
  return g;
}

/** Cross-fade a rig between idle / walk / attack without restarting loops. */
export function setBossRigMode(rig, mode) {
  if (!rig || rig.mode === mode) return;
  const from = rig.actions[rig.mode];
  const to = rig.actions[mode] || rig.actions.idle;
  rig.mode = mode;
  if (!to) return;
  if (mode === 'attack') to.reset();
  to.enabled = true;
  to.setEffectiveWeight(1);
  to.play();
  if (from && from !== to) from.crossFadeTo(to, mode === 'attack' ? 0.08 : 0.22, false);
}

/** SkeletonUtils.clone keeps the bone graph wired to the new skeleton. */


/* ------------------------------------------------------------ materials -- */

/**
 * One material per type so each creature family can carry its own surface:
 * glassy jelly for the slime, wet hide for the goblin, dust-dry bone, matte
 * volcanic rock. Vertex colours carry the painted gradients, instance colour
 * carries the hit flash.
 */
const matCache = new Map();

export function enemyMaterial(type = 'slime') {
  let mat = matCache.get(type);
  if (mat) return mat;
  // baked models and their tinted variants declare their own surface; the
  // colour multiplies the vertex colours sampled from the CC0 atlas
  const def = ENEMY_TYPES[type];
  if (def && def.mat) {
    mat = new THREE.MeshPhongMaterial({
      vertexColors: true,
      color: def.tint || 0xffffff,
      flatShading: false,
      ...def.mat,
    });
    // a hair of self-light keeps the CC0 creatures separated from the dark
    // dungeon floor at the 76° camera, where their shadows sit on top of them
    mat.emissive.multiplyScalar(1.6);
    matCache.set(type, mat);
    return mat;
  }
  switch (type) {
    case 'slime':
      mat = new THREE.MeshPhongMaterial({
        vertexColors: true,
        transparent: true,
        opacity: 0.72,
        // the shell must not write depth or it clips the face layer behind it
        depthWrite: false,
        shininess: 95,
        specular: 0xd8ffe4,
        emissive: 0x1d4a24,
        side: THREE.FrontSide,
      });
      break;
    case 'goblin':
      mat = new THREE.MeshPhongMaterial({
        vertexColors: true,
        shininess: 26,
        specular: 0x6a5a3a,
        emissive: 0x0a1206,
      });
      break;
    case 'bat':
      mat = new THREE.MeshPhongMaterial({
        vertexColors: true,
        shininess: 40,
        specular: 0xb090e0,
        emissive: 0x180a24,
        side: THREE.DoubleSide,
      });
      break;
    case 'skeleton':
      mat = new THREE.MeshPhongMaterial({
        vertexColors: true,
        shininess: 55,
        specular: 0xffffff,
        emissive: 0x0a0c14,
      });
      break;
    case 'imp':
      mat = new THREE.MeshPhongMaterial({
        vertexColors: true,
        shininess: 42,
        specular: 0xffb090,
        emissive: 0x3a0a06,
        flatShading: true,
      });
      break;
    case 'orc':
      mat = new THREE.MeshPhongMaterial({
        vertexColors: true,
        shininess: 18,
        specular: 0x6a6a4a,
        emissive: 0x0a0e08,
      });
      break;
    case 'wisp':
      mat = new THREE.MeshPhongMaterial({
        vertexColors: true,
        shininess: 120,
        specular: 0xffffff,
        emissive: 0x2a6a90,
        transparent: true,
        opacity: 0.9,
      });
      break;
    case 'gargoyle':
      mat = new THREE.MeshPhongMaterial({
        vertexColors: true,
        flatShading: true,
        shininess: 12,
        specular: 0x3a3654,
        emissive: 0x0c0a18,
      });
      break;
    case 'knight':
      mat = new THREE.MeshPhongMaterial({
        vertexColors: true,
        shininess: 90,
        specular: 0xdfe6f6,
        emissive: 0x14161e,
      });
      break;
    default:
      mat = new THREE.MeshPhongMaterial({
        vertexColors: true,
        flatShading: true,
        shininess: 8,
        specular: 0x2a2030,
        emissive: 0x1a0804,
      });
      break;
  }
  matCache.set(type, mat);
  return mat;
}

/** Opaque glowing core that sits inside the translucent slime shell. */
let _coreGeo = null;
let _coreMat = null;
export function slimeCore() {
  if (!_coreGeo) _coreGeo = slimeCoreGeo();
  if (!_coreMat) {
    _coreMat = new THREE.MeshBasicMaterial({
      vertexColors: true,
      transparent: false,
      toneMapped: false,
      side: THREE.FrontSide,
    });
  }
  return { geometry: _coreGeo, material: _coreMat };
}

/** Self-lit face layer drawn over the jelly (crisp eyes at tiny scale). */
let _faceGeo = null;
let _faceMat = null;
export function slimeFace() {
  if (!_faceGeo) _faceGeo = slimeFaceGeo();
  if (!_faceMat) {
    _faceMat = new THREE.MeshBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 1,
      depthWrite: true,
      toneMapped: false,
      side: THREE.FrontSide,
    });
  }
  return { geometry: _faceGeo, material: _faceMat };
}

/** Cached geometry per type (built once). */
const geoCache = new Map();
export function enemyGeometry(type) {
  const def = ENEMY_TYPES[type];
  const key = def?.model || def?.geoKey || type;
  const model = def?.model ? decodeModel(def.model) : null;
  if (model) return model;
  if (!geoCache.has(key)) geoCache.set(key, ENEMY_TYPES[key].geo());
  return geoCache.get(key);
}

/**
 * Drop every cached monster asset. Called when an arena is disposed: the
 * materials and geometries above are shared between arenas, so they must not
 * outlive the WebGL context that owns them.
 */
export function disposeEnemyAssets() {
  matCache.forEach((m) => m.dispose());
  matCache.clear();
  geoCache.forEach((g) => g.dispose());
  geoCache.clear();
  modelGeo.forEach((g) => g.dispose());
  modelGeo.clear();
  _coreGeo?.dispose();
  _coreGeo = null;
  _coreMat?.dispose();
  _coreMat = null;
  _faceGeo?.dispose();
  _faceGeo = null;
  _faceMat?.dispose();
  _faceMat = null;
}
