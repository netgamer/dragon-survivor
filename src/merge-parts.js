/**
 * Bake static sibling meshes together.
 *
 * The hero dragon and every boss are assembled from dozens of little primitives
 * (scales, spikes, claws, wing bones, tail rings). None of them moves on its
 * own — they ride the group that animates (body, head, a wing, a leg, one tail
 * segment) — so they can be baked into one mesh per material inside that group
 * without changing a single pixel. That takes the hero from ~87 meshes to ~40
 * and a boss from ~40 to ~15, which is most of the draw-call budget of a phone
 * frame in a WebView.
 *
 * `skip` holds the leaves that really are animated or re-coloured on their own
 * (jaw, head, arms, aura rings, pools): they stay separate meshes.
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

export function mergeSiblingsByMaterial(root, skip = new Set()) {
  const parents = [];
  root.traverse((o) => {
    if (o.children.length) parents.push(o);
  });

  const count = () => {
    let meshes = 0;
    let tris = 0;
    root.traverse((o) => {
      if (!o.isMesh || !o.geometry) return;
      meshes++;
      const g = o.geometry;
      tris += g.index ? g.index.count / 3 : (g.attributes.position?.count || 0) / 3;
    });
    return { meshes, tris: Math.round(tris) };
  };
  const before = count();

  // deepest last in traverse order → walk backwards so a wing's own parts are
  // compacted before the body that holds the wing
  for (let i = parents.length - 1; i >= 0; i--) {
    const node = parents[i];
    const buckets = new Map();
    for (const c of node.children) {
      if (!c.isMesh || c.isInstancedMesh || c.children.length) continue;
      if (skip.has(c) || Array.isArray(c.material)) continue;
      if (!c.geometry?.attributes?.position) continue;
      let list = buckets.get(c.material);
      if (!list) buckets.set(c.material, (list = []));
      list.push(c);
    }
    for (const [material, list] of buckets) {
      if (list.length < 2) continue;
      const parts = [];
      for (const m of list) {
        m.updateMatrix();
        const g = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone();
        g.applyMatrix4(m.matrix);
        if (!g.attributes.normal) g.computeVertexNormals();
        if (!g.attributes.uv) {
          g.setAttribute(
            'uv',
            new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2)
          );
        }
        for (const name of Object.keys(g.attributes)) {
          if (name !== 'position' && name !== 'normal' && name !== 'uv') g.deleteAttribute(name);
        }
        parts.push(g);
      }
      const merged = mergeGeometries(parts, false);
      parts.forEach((p) => p.dispose());
      if (!merged) continue;
      merged.computeBoundingSphere();
      const mesh = new THREE.Mesh(merged, material);
      mesh.renderOrder = list[0].renderOrder;
      for (const m of list) node.remove(m);
      node.add(mesh);
    }
  }

  return { before, after: count() };
}

export default mergeSiblingsByMaterial;
