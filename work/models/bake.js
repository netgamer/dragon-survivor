/**
 * Offline asset bake for the dungeon upgrade.
 *
 * Two jobs, both run in a real browser so three.js itself does the loading:
 *
 *  - static(modelUrl, height): the bind pose of a skinned GLB merged into one
 *    vertex-coloured geometry, quantised to Int16 positions / Int8 normals /
 *    Uint8 colours and indexed. This is what the crowd InstancedMeshes draw
 *    (one draw call per monster type, no skinning, no texture upload).
 *  - boss(modelUrl, clips, size): the skinned GLB with only the three clips the
 *    fight uses, every texture re-encoded at `tex` px, rescaled so the model is
 *    `height` units tall with its feet on y=0.
 */
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js';

const loader = new GLTFLoader();
const log = (m) => {
  const el = document.getElementById('log');
  el.textContent += '\n' + m;
  console.log(m);
};

const texCache = new Map();
/** Readable pixel buffer for a texture image (once per image). */
function pixels(img) {
  if (texCache.has(img)) return texCache.get(img);
  const w = img.width || img.videoWidth;
  const h = img.height || img.videoHeight;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const x = c.getContext('2d', { willReadFrequently: true });
  x.drawImage(img, 0, 0);
  const data = x.getImageData(0, 0, w, h).data;
  const rec = { data, w, h };
  texCache.set(img, rec);
  return rec;
}

/** Vertex colours sampled from the material's atlas (flipY handled). */
function sampleColors(geo, mat, tint) {
  const n = geo.attributes.position.count;
  const arr = new Float32Array(n * 3);
  const uv = geo.attributes.uv;
  // packs baked with their own vertex colours keep them (Quaternius plants)
  const own = geo.attributes.color || null;
  const map = mat && mat.map;
  const rec = map && map.image ? pixels(map.image) : null;
  const base = new THREE.Color(mat && mat.color ? mat.color : 0xffffff);
  const t = tint ? new THREE.Color(tint) : null;
  if (rec && uv) {
    const { data, w, h } = rec;
    for (let i = 0; i < n; i++) {
      let u = uv.getX(i);
      let v = uv.getY(i);
      u = u - Math.floor(u);
      v = v - Math.floor(v);
      const px = Math.min(w - 1, Math.floor(u * w));
      const py = Math.min(h - 1, Math.floor((1 - v) * h));
      const o = (py * w + px) * 4;
      const ow = own ? [own.getX(i), own.getY(i), own.getZ(i)] : [1, 1, 1];
      let r = (data[o] / 255) * base.r * ow[0];
      let g = (data[o + 1] / 255) * base.g * ow[1];
      let b = (data[o + 2] / 255) * base.b * ow[2];
      if (t) {
        r *= t.r;
        g *= t.g;
        b *= t.b;
      }
      // sRGB → linear so the Lambert material lights it like the rest of the game
      arr[i * 3] = Math.pow(r, 2.2);
      arr[i * 3 + 1] = Math.pow(g, 2.2);
      arr[i * 3 + 2] = Math.pow(b, 2.2);
    }
  } else {
    for (let i = 0; i < n; i++) {
      const ow = own ? [own.getX(i), own.getY(i), own.getZ(i)] : [1, 1, 1];
      let r = base.r * ow[0], g = base.g * ow[1], b = base.b * ow[2];
      if (t) {
        r *= t.r;
        g *= t.g;
        b *= t.b;
      }
      arr[i * 3] = r;
      arr[i * 3 + 1] = g;
      arr[i * 3 + 2] = b;
    }
  }
  geo.setAttribute('color', new THREE.BufferAttribute(arr, 3));
}

/** KHR_mesh_quantization keeps ints in the buffer; widen them to floats. */
const ATTR_DIV = (arr) => (arr instanceof Int16Array ? 32767
  : arr instanceof Int8Array ? 127
  : arr instanceof Uint16Array ? 65535
  : arr instanceof Uint8Array ? 255
  : 1);

function floatAttr(attr) {
  if (!attr) return null;
  if (!attr.isInterleavedBufferAttribute && attr.array instanceof Float32Array && !attr.normalized) return attr;
  const n = attr.count;
  const size = attr.itemSize;
  const out = new Float32Array(n * size);
  for (let i = 0; i < n; i++) {
    for (let c = 0; c < size; c++) out[i * size + c] = attr.getComponent ? attr.getComponent(i, c) : attr.array[i * size + c];
  }
  return new THREE.BufferAttribute(out, size);
}

/** Sample colours, drop extra attributes and make one indexed part. */
function finishPart(g, o, tint) {
  // every part must carry the same attribute types or mergeAttributes refuses
  g.setAttribute('position', floatAttr(g.attributes.position));
  if (g.attributes.normal) g.setAttribute('normal', floatAttr(g.attributes.normal));
  const mats = Array.isArray(o.material) ? o.material : [o.material];
  sampleColors(g, mats[0], tint || (mats[0] && mats[0].userData && mats[0].userData.tint));
  for (const name of Object.keys(g.attributes)) {
    if (!['position', 'normal', 'color'].includes(name)) g.deleteAttribute(name);
  }
  g.morphAttributes = {};
  if (!g.index) {
    const n = g.attributes.position.count;
    const idx = n > 65535 ? new Uint32Array(n) : new Uint16Array(n);
    for (let i = 0; i < n; i++) idx[i] = i;
    g.setIndex(new THREE.BufferAttribute(idx, 1));
  }
  return g;
}

/** Merge every visible mesh of a loaded model into one bind-pose geometry. */
function staticGeometry(root, tint) {
  root.updateMatrixWorld(true);
  const parts = [];
  let tris = 0;
  const v = new THREE.Vector3();
  // a pack usually ships several weapon / armour options per model, all hidden
  let skinned = 0;
  root.traverse((o) => o.isSkinnedMesh && skinned++);
  root.traverse((o) => {
    if (!o.isMesh || !o.geometry || !o.visible) return;
    // meshes parented to bones (swords, shields) are posed by the animation
    // rig, not the bind matrices: in the bind pose they hang in mid-air, so a
    // rigged model keeps only its skinned body
    if (skinned > 0 && !o.isSkinnedMesh) return;
    let g;
    if (o.isSkinnedMesh) {
      // The skeleton carries the shape: the raw vertices are a unit-normalised
      // template (KHR_mesh_quantization) that only gains its proportions once
      // the bind matrices are applied, so read the skinned bind-pose position.
      o.skeleton.update();
      const src = o.geometry.attributes.position;
      const pos = new Float32Array(src.count * 3);
      let finite = true;
      for (let i = 0; i < src.count; i++) {
        o.getVertexPosition(i, v);
        v.applyMatrix4(o.matrixWorld);
        if (!Number.isFinite(v.x) || !Number.isFinite(v.y) || !Number.isFinite(v.z)) finite = false;
        pos[i * 3] = v.x;
        pos[i * 3 + 1] = v.y;
        pos[i * 3 + 2] = v.z;
      }
      if (!finite) {
        // some rigs (Quaternius) ship the bind pose in the vertices already and
        // their skin data does not survive a detached skeleton: use them as-is
        g = o.geometry.clone();
        g.setAttribute('position', floatAttr(g.attributes.position));
        if (g.attributes.color) g.setAttribute('color', floatAttr(g.attributes.color));
        if (g.attributes.uv) g.setAttribute('uv', g.attributes.uv.clone());
        g.computeVertexNormals();
        g.applyMatrix4(o.matrixWorld);
        parts.push(finishPart(g, o, tint));
        tris += (g.index ? g.index.count : g.attributes.position.count) / 3;
        return;
      }
      g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      if (o.geometry.index) g.setIndex(o.geometry.index.clone());
      if (o.geometry.attributes.uv) g.setAttribute('uv', o.geometry.attributes.uv.clone());
      if (o.geometry.attributes.color) g.setAttribute('color', floatAttr(o.geometry.attributes.color.clone()));
      g.computeVertexNormals();
    } else {
      g = o.geometry.clone();
      g.setAttribute('position', floatAttr(g.attributes.position));
      g.setAttribute('normal', floatAttr(g.attributes.normal));
      if (g.attributes.color) g.setAttribute('color', floatAttr(g.attributes.color));
      if (!g.attributes.normal) g.computeVertexNormals();
      g.applyMatrix4(o.matrixWorld);
    }
    parts.push(finishPart(g, o, tint));
    tris += (g.index ? g.index.count : g.attributes.position.count) / 3;
  });
  if (!parts.length) throw new Error('no meshes');
  const merged = mergeGeometries(parts, false);
  if (!merged) throw new Error('merge failed');
  merged.computeBoundingBox();
  return { geo: merged, tris: Math.round(tris) };
}

/**
 * Vertex-cluster decimation: weld every vertex that falls in the same grid
 * cell, average its normal/colour, then drop the triangles that collapsed.
 * At the arena's on-screen size this halves the triangle count with no visible
 * silhouette change, which keeps the baked crowd mesh small enough to ship.
 */
function decimate(geo, cell) {
  const pos = geo.attributes.position;
  const nrm = geo.attributes.normal;
  const col = geo.attributes.color;
  const index = geo.index;
  const map = new Map();
  const remap = new Int32Array(pos.count);
  const P = [];
  const N = [];
  const C = [];
  const cnt = [];
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
    const key = `${Math.round(x / cell)},${Math.round(y / cell)},${Math.round(z / cell)}`;
    let id = map.get(key);
    if (id === undefined) {
      id = P.length / 3;
      map.set(key, id);
      P.push(0, 0, 0);
      N.push(0, 0, 0);
      C.push(0, 0, 0);
      cnt.push(0);
    }
    remap[i] = id;
    P[id * 3] += x;
    P[id * 3 + 1] += y;
    P[id * 3 + 2] += z;
    N[id * 3] += nrm ? nrm.getX(i) : 0;
    N[id * 3 + 1] += nrm ? nrm.getY(i) : 1;
    N[id * 3 + 2] += nrm ? nrm.getZ(i) : 0;
    C[id * 3] += col ? col.getX(i) : 1;
    C[id * 3 + 1] += col ? col.getY(i) : 1;
    C[id * 3 + 2] += col ? col.getZ(i) : 1;
    cnt[id]++;
  }
  const out = new THREE.BufferGeometry();
  const op = new Float32Array(P.length);
  const on = new Float32Array(P.length);
  const oc = new Float32Array(P.length);
  for (let i = 0; i < cnt.length; i++) {
    const k = cnt[i];
    op[i * 3] = P[i * 3] / k;
    op[i * 3 + 1] = P[i * 3 + 1] / k;
    op[i * 3 + 2] = P[i * 3 + 2] / k;
    const nx = N[i * 3] / k, ny = N[i * 3 + 1] / k, nz = N[i * 3 + 2] / k;
    const len = Math.hypot(nx, ny, nz) || 1;
    on[i * 3] = nx / len;
    on[i * 3 + 1] = ny / len;
    on[i * 3 + 2] = nz / len;
    oc[i * 3] = C[i * 3] / k;
    oc[i * 3 + 1] = C[i * 3 + 1] / k;
    oc[i * 3 + 2] = C[i * 3 + 2] / k;
  }
  const src = index ? index.array : null;
  const n = src ? src.length : pos.count;
  const idx = [];
  for (let i = 0; i < n; i += 3) {
    const a = remap[src ? src[i] : i];
    const b = remap[src ? src[i + 1] : i + 1];
    const c = remap[src ? src[i + 2] : i + 2];
    if (a === b || b === c || a === c) continue;
    idx.push(a, b, c);
  }
  out.setAttribute('position', new THREE.BufferAttribute(op, 3));
  out.setAttribute('normal', new THREE.BufferAttribute(on, 3));
  out.setAttribute('color', new THREE.BufferAttribute(oc, 3));
  out.setIndex(cnt.length > 65535 ? new THREE.Uint32BufferAttribute(idx, 1) : new THREE.Uint16BufferAttribute(idx, 1));
  out.computeBoundingBox();
  return out;
}

/** Normalise to a target height, feet on the floor, centred on x/z. */
function normalise(geo, height, yawDeg = 0) {
  geo.computeBoundingBox();
  const bb = geo.boundingBox;
  const h = Math.max(1e-6, bb.max.y - bb.min.y);
  const k = height / h;
  const cx = (bb.min.x + bb.max.x) / 2;
  const cz = (bb.min.z + bb.max.z) / 2;
  const m = new THREE.Matrix4()
    .makeRotationY((yawDeg * Math.PI) / 180)
    .multiply(new THREE.Matrix4().makeTranslation(-cx, -bb.min.y, -cz))
    .premultiply(new THREE.Matrix4().makeScale(k, k, k));
  geo.applyMatrix4(m);
  geo.computeBoundingBox();
  geo.computeBoundingSphere();
  // uniform scale keeps the authored normals valid (flat stays flat)
  if (!geo.attributes.normal) geo.computeVertexNormals();
  return geo;
}

const B64 = (view) => {
  const bytes = new Uint8Array(view.buffer, view.byteOffset, view.byteLength);
  let s = '';
  const CH = 0x8000;
  for (let i = 0; i < bytes.length; i += CH) s += String.fromCharCode.apply(null, bytes.subarray(i, i + CH));
  return btoa(s);
};

/** Quantise a merged geometry into the compact runtime format. */
function packGeometry(geo) {
  const pos = geo.attributes.position;
  const nrm = geo.attributes.normal;
  const col = geo.attributes.color;
  const bb = geo.boundingBox;
  const size = new THREE.Vector3();
  bb.getSize(size);
  const arrPos = new Int16Array(pos.count * 3);
  const arrNrm = new Int8Array(pos.count * 3);
  const arrCol = new Uint8Array(pos.count * 3);
  const q = (v, min, span) => Math.max(-32767, Math.min(32767, Math.round(((v - min) / (span || 1)) * 2 * 32767 - 32767)));
  for (let i = 0; i < pos.count; i++) {
    arrPos[i * 3] = q(pos.getX(i), bb.min.x, size.x);
    arrPos[i * 3 + 1] = q(pos.getY(i), bb.min.y, size.y);
    arrPos[i * 3 + 2] = q(pos.getZ(i), bb.min.z, size.z);
    arrNrm[i * 3] = Math.round(nrm.getX(i) * 127);
    arrNrm[i * 3 + 1] = Math.round(nrm.getY(i) * 127);
    arrNrm[i * 3 + 2] = Math.round(nrm.getZ(i) * 127);
    const c = col ? [col.getX(i), col.getY(i), col.getZ(i)] : [1, 1, 1];
    arrCol[i * 3] = Math.max(0, Math.min(255, Math.round(c[0] * 255)));
    arrCol[i * 3 + 1] = Math.max(0, Math.min(255, Math.round(c[1] * 255)));
    arrCol[i * 3 + 2] = Math.max(0, Math.min(255, Math.round(c[2] * 255)));
  }
  let idx = null;
  const index = geo.index;
  if (index) {
    const src = index.array;
    const out = pos.count < 65535 ? new Uint16Array(src.length) : new Uint32Array(src.length);
    for (let i = 0; i < src.length; i++) out[i] = src[i];
    idx = B64(out);
  }
  return {
    count: pos.count,
    min: [bb.min.x, bb.min.y, bb.min.z],
    max: [bb.max.x, bb.max.y, bb.max.z],
    pos: B64(arrPos),
    nrm: B64(arrNrm),
    col: B64(arrCol),
    idx,
  };
}

/** One texture per material, redrawn at `px` so the GLB stays small. */
async function shrinkTextures(root, px) {
  const seen = new Set();
  for (const o of root.children) {
    /* placeholder so traversal below is uniform */
    void o;
  }
  const jobs = [];
  root.traverse((o) => {
    if (!o.isMesh || !o.material) return;
    const mats = Array.isArray(o.material) ? o.material : [o.material];
    for (const mat of mats) {
      for (const key of ['map', 'emissiveMap', 'normalMap', 'metalnessMap', 'roughnessMap', 'aoMap']) {
        const tex = mat[key];
        if (!tex || !tex.image || seen.has(tex)) continue;
        seen.add(tex);
        const img = tex.image;
        const w = img.width || 1;
        const h = img.height || 1;
        const k = Math.min(1, px / Math.max(w, h));
        const c = document.createElement('canvas');
        c.width = Math.max(1, Math.round(w * k));
        c.height = Math.max(1, Math.round(h * k));
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        tex.image = c;
        tex.needsUpdate = true;
        jobs.push(`${c.width}x${c.height}`);
      }
    }
  });
  return jobs;
}

window.debugBake = async (url, opts = {}) => {
  const gltf = await loader.loadAsync(url);
  gltf.scene.updateMatrixWorld(true);
  const info = [];
  gltf.scene.traverse((o) => {
    if (!o.isMesh) return;
    const p0 = o.geometry.attributes.position;
    const g = o.geometry.clone();
    g.setAttribute('position', floatAttr(g.attributes.position));
    g.applyMatrix4(o.matrixWorld);
    g.computeBoundingBox();
    const bb = g.boundingBox;
    info.push({
      name: o.name,
      norm: p0.normalized,
      bb: [bb.min.x, bb.min.y, bb.min.z, bb.max.x, bb.max.y, bb.max.z].map((v) => Math.round(v * 100) / 100),
    });
  });
  const { geo } = staticGeometry(gltf.scene, null);
  geo.computeBoundingBox();
  const bb = geo.boundingBox;
  const before = { min: [bb.min.x, bb.min.y, bb.min.z], max: [bb.max.x, bb.max.y, bb.max.z] };
  normalise(geo, opts.height || 1, opts.yaw || 0);
  geo.computeBoundingBox();
  const after = { min: [geo.boundingBox.min.x, geo.boundingBox.min.y, geo.boundingBox.min.z], max: [geo.boundingBox.max.x, geo.boundingBox.max.y, geo.boundingBox.max.z] };
  const small = decimate(geo, (opts.height || 1) * (opts.cell || 0.018));
  return { info: info.slice(0, 5), meshes: info.length, before, after, packed: small.attributes.position.count, tris: small.index ? small.index.count / 3 : 0 };
};

window.bakeStatic = async (url, opts = {}) => {
  const gltf = await loader.loadAsync(url);
  // Stand the figure in its own idle pose instead of the T-pose bind pose: the
  // crowd mesh has no animation at runtime, so the stance it is baked in is
  // the stance the horde runs around in.
  if (opts.pose !== false && gltf.animations && gltf.animations.length) {
    const clip = gltf.animations.find((a) => /idle/i.test(a.name)) || gltf.animations[0];
    if (clip) {
      const mixer = new THREE.AnimationMixer(gltf.scene);
      mixer.clipAction(clip).play();
      mixer.update(Math.min(0.4, clip.duration * 0.25));
      gltf.scene.updateMatrixWorld(true);
    }
  }
  const { geo, tris } = staticGeometry(gltf.scene, opts.tint);
  normalise(geo, opts.height || 1, opts.yaw || 0);
  const cell = (opts.height || 1) * (opts.cell || 0.018);
  const small = decimate(geo, cell);
  const pack = packGeometry(small);
  const bakedTris = (small.index.count / 3) | 0;
  log(`${url} → ${tris} tris, ${bakedTris} baked tris, ${pack.count} verts`);
  return { ...pack, tris, bakedTris, height: opts.height || 1 };
};

window.bakeBoss = async (url, opts = {}) => {
  const gltf = await loader.loadAsync(url);
  const root = gltf.scene;
  const texJobs = await shrinkTextures(root, opts.tex || 256);
  // drop anything that is not part of the visible body (empty nodes cost bytes)
  const clips = (opts.clips || [])
    .map((name) => gltf.animations.find((a) => a.name === name || a.name.endsWith('|' + name)))
    .filter(Boolean);
  // A 55-bone rig at 30 fps is ~400 KB of float keys per clip; almost all of it
  // is bones that never move. Drop constant tracks and redundant keys so the
  // three fight clips fit in a phone download.
  for (const clip of clips) {
    clip.tracks = clip.tracks.filter((tr) => {
      const v = tr.values;
      for (let i = 4; i < v.length; i++) if (Math.abs(v[i] - v[i % 4]) > 1e-4) return true;
      return v.length <= 4;
    });
    clip.optimize(0.01);
  }
  const exporter = new GLTFExporter();
  const buf = await exporter.parseAsync(root, {
    binary: true,
    animations: clips,
    onlyVisible: true,
    truncateDrawRange: true,
  });
  // measure the body so the game can scale it to a known height
  root.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(root);
  const size = new THREE.Vector3();
  box.getSize(size);
  log(`${url} → ${clips.length} clips, ${texJobs.join(',')}, h=${size.y.toFixed(2)}`);
  return {
    glb: B64(new Uint8Array(buf)),
    clips: clips.map((c) => c.name),
    height: size.y,
    minY: box.min.y,
    tris: 0,
  };
};

window.__bakeReady = true;
log('ready');
