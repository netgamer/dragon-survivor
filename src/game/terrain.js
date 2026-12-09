/**
 * Battlefield dressing: procedural stone floor, engraved ritual circles,
 * scattered ruins (rocks, crystals, broken columns, glowing mushrooms), ground
 * mist and floating dust.
 *
 * Everything is either a single textured plane or one InstancedMesh per prop
 * family, so the whole set costs roughly a dozen draw calls. Props are pure
 * decoration — they never block movement, projectiles or sight lines.
 */
import * as THREE from 'three';
import { groundTextures, runeCircleTexture, softDotTexture } from './textures.js';
import { buildDressing } from './dressing.js';
import { BIOMES } from './stages.js';

const TAU = Math.PI * 2;

/** Bake a vertical light-to-dark gradient into a prop's vertex colours. */
function shadeGeo(geo, topHex, bottomHex) {
  geo.computeBoundingBox();
  const bb = geo.boundingBox;
  const span = Math.max(1e-4, bb.max.y - bb.min.y);
  const top = new THREE.Color(topHex);
  const bottom = new THREE.Color(bottomHex);
  const c = new THREE.Color();
  const pos = geo.attributes.position;
  const arr = new Float32Array(pos.count * 3);
  for (let i = 0; i < pos.count; i++) {
    const k = Math.min(1, Math.max(0, (pos.getY(i) - bb.min.y) / span));
    c.copy(bottom).lerp(top, Math.pow(k, 0.9));
    arr[i * 3] = c.r;
    arr[i * 3 + 1] = c.g;
    arr[i * 3 + 2] = c.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(arr, 3));
  return geo;
}

export function buildTerrain({ renderer, scene, rng = Math.random }) {
  const group = new THREE.Group();
  group.name = 'terrain';
  scene.add(group);
  const aniso = Math.min(8, renderer?.capabilities?.getMaxAnisotropy?.() || 4);
  const disposables = [];

  /* ------------------------------------------------------------- floor -- */

  const floorGeo = new THREE.PlaneGeometry(160, 160);
  const floorTex = groundTextures(aniso);
  // normal-mapped stone: the key light sculpts the plates and joints instead of
  // relying on painted-on shadows alone. (A cheaper Lambert floor was measured
  // too: it saves little on a real GPU — the floor is one lit pass, not
  // overdraw — and flattens the stage mood, so the Phong look stays.)
  const floorMat = new THREE.MeshPhongMaterial({
    map: floorTex.map,
    normalMap: floorTex.normalMap,
    normalScale: new THREE.Vector2(1.5, 1.5),
    color: 0xffffff,
    specular: 0x1c1730,
    shininess: 7,
    emissive: 0x08061a,
  });
  const floor = new THREE.Mesh(floorGeo, floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = false;
  group.add(floor);
  disposables.push(floorGeo, floorMat, floorTex.normalMap);

  /* ------------------------------------------------- engraved sigils -- */

  const sigilTex = runeCircleTexture();
  const sigilMat = new THREE.MeshBasicMaterial({
    map: sigilTex,
    transparent: true,
    opacity: 0.12,
    color: 0x8b6cff,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    toneMapped: false,
    side: THREE.DoubleSide,
  });
  const sigilGeo = new THREE.PlaneGeometry(1, 1);
  const SIGILS = 9;
  const sigils = new THREE.InstancedMesh(sigilGeo, sigilMat, SIGILS);
  sigils.frustumCulled = false;
  const sigilColors = [
    0x8b6cff, 0x6f5ae0, 0x9a7bff, 0x5f7ee0, 0x8b6cff, 0x7a5ccc,
    0x9f7ae6, 0x6a58c8, 0x8f74f0,
  ];
  const dummy = new THREE.Object3D();
  const sigilSpots = [
    [0, 0, 17, 0x0000],
    [18, -24, 8, 0.6],
    [-26, 14, 7, 1.9],
    [34, 28, 6, 3.1],
    [-38, -30, 7.5, 0.9],
    [6, -46, 6.5, 2.4],
    [-10, 44, 7, 4.2],
    [46, -8, 5.5, 5.1],
    [-50, 34, 6, 2.9],
  ];
  for (let i = 0; i < SIGILS; i++) {
    const [sx, sz, size, rot] = sigilSpots[i];
    dummy.position.set(sx, 0.045, sz);
    dummy.rotation.set(-Math.PI / 2, 0, rot);
    dummy.scale.setScalar(size);
    dummy.updateMatrix();
    sigils.setMatrixAt(i, dummy.matrix);
    const c = new THREE.Color(sigilColors[i % sigilColors.length]);
    sigils.setColorAt ? sigils.setColorAt(i, c) : null;
  }
  sigils.instanceMatrix.needsUpdate = true;
  if (sigils.instanceColor) sigils.instanceColor.needsUpdate = true;
  group.add(sigils);
  disposables.push(sigilGeo, sigilMat);

  /* ------------------------------------------------------------- props -- */

  const rand = (a, b) => a + rng() * (b - a);
  const spot = (minR, maxR) => {
    const a = rng() * TAU;
    const r = rand(minR, maxR);
    return [Math.cos(a) * r, Math.sin(a) * r];
  };

  // --- rocks / rubble: low, small and half-sunk into the floor so they read
  // as floor litter instead of floating boulders that hide the horde
  const rockGeo = new THREE.DodecahedronGeometry(1, 0);
  shadeGeo(rockGeo, 0x8a83b4, 0x2a2444);
  const rockMat = new THREE.MeshPhongMaterial({
    color: 0xffffff,
    vertexColors: true,
    specular: 0x2a2440,
    shininess: 8,
    flatShading: true,
  });
  const ROCKS = 230;
  const rocks = new THREE.InstancedMesh(rockGeo, rockMat, ROCKS);
  rocks.frustumCulled = false;
  const rockColors = [0xd8d2f2, 0xbfb6e4, 0xe8dcf0, 0xa9a0cc, 0xf0e6ff];
  for (let i = 0; i < ROCKS; i++) {
    const [px, pz] = spot(2.4, 74);
    // a few slightly bigger stones, the rest is pebble-sized
    const s = i % 17 === 0 ? rand(0.24, 0.38) : rand(0.05, 0.18);
    dummy.position.set(px, s * rand(0.05, 0.16), pz);
    dummy.rotation.set(rng() * 0.4, rng() * TAU, rng() * 0.4);
    dummy.scale.set(s * rand(1.0, 1.5), s * rand(0.45, 0.8), s * rand(1.0, 1.5));
    dummy.updateMatrix();
    rocks.setMatrixAt(i, dummy.matrix);
    const c = new THREE.Color(rockColors[i % rockColors.length]);
    c.offsetHSL(rand(-0.03, 0.03), 0, rand(-0.05, 0.05));
    if (rocks.setColorAt) rocks.setColorAt(i, c);
  }
  rocks.instanceMatrix.needsUpdate = true;
  if (rocks.instanceColor) rocks.instanceColor.needsUpdate = true;
  group.add(rocks);
  disposables.push(rockGeo, rockMat);

  // soft contact shadows so the stones sit on the floor instead of floating
  const rockShadowGeo = new THREE.CircleGeometry(1, 10);
  const rockShadowMat = new THREE.MeshBasicMaterial({
    color: 0x05030c,
    transparent: true,
    opacity: 0.22,
    depthWrite: false,
  });
  const rockShadows = new THREE.InstancedMesh(rockShadowGeo, rockShadowMat, ROCKS);
  rockShadows.frustumCulled = false;
  for (let i = 0; i < ROCKS; i++) {
    rocks.getMatrixAt(i, dummy.matrix);
    dummy.matrix.decompose(dummy.position, dummy.quaternion, dummy.scale);
    const w = Math.max(dummy.scale.x, dummy.scale.z) || 0.1;
    dummy.position.y = 0.025;
    dummy.rotation.set(-Math.PI / 2, 0, 0);
    dummy.scale.setScalar(w * 0.95);
    dummy.updateMatrix();
    rockShadows.setMatrixAt(i, dummy.matrix);
  }
  rockShadows.instanceMatrix.needsUpdate = true;
  group.add(rockShadows);
  disposables.push(rockShadowGeo, rockShadowMat);

  // --- crystal clusters (violet / cyan glow, the arena's magic accents)
  const crystalGeo = new THREE.OctahedronGeometry(1, 0);
  const makeCrystals = (count, hex, emissive) => {
    const mat = new THREE.MeshPhongMaterial({
      color: hex,
      specular: 0xffffff,
      shininess: 90,
      emissive,
      transparent: true,
      opacity: 0.92,
      flatShading: true,
    });
    const mesh = new THREE.InstancedMesh(crystalGeo, mat, count);
    mesh.frustumCulled = false;
    for (let i = 0; i < count; i++) {
      const [px, pz] = spot(4, 68);
      const h = rand(0.4, 1.1);
      dummy.position.set(px, h * 0.32, pz);
      dummy.rotation.set(rand(-0.25, 0.25), rng() * TAU, rand(-0.25, 0.25));
      dummy.scale.set(rand(0.13, 0.26), h, rand(0.13, 0.26));
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
    group.add(mesh);
    disposables.push(mat);
    return mesh;
  };
  const crystalsA = makeCrystals(26, 0x7a5ad6, 0x2f1668);
  const crystalsB = makeCrystals(14, 0x4fb6d8, 0x14425e);

  // --- broken columns (thin, sparse; silhouettes that frame the arena)
  const pillarGeo = new THREE.CylinderGeometry(0.17, 0.26, 1, 6, 1, false);
  shadeGeo(pillarGeo, 0x7a7296, 0x120e22);
  const pillarMat = new THREE.MeshPhongMaterial({
    color: 0xffffff,
    vertexColors: true,
    specular: 0x1a1628,
    shininess: 6,
    flatShading: true,
  });
  const PILLARS = 18;
  const pillars = new THREE.InstancedMesh(pillarGeo, pillarMat, PILLARS);
  pillars.frustumCulled = false;
  for (let i = 0; i < PILLARS; i++) {
    const [px, pz] = spot(16, 72);
    const h = rand(0.5, 1.5);
    dummy.position.set(px, h * 0.5 - 0.06, pz);
    dummy.rotation.set(rand(-0.06, 0.06), rng() * TAU, rand(-0.06, 0.06));
    dummy.scale.set(rand(0.85, 1.2), h, rand(0.85, 1.2));
    dummy.updateMatrix();
    pillars.setMatrixAt(i, dummy.matrix);
  }
  pillars.instanceMatrix.needsUpdate = true;
  group.add(pillars);
  disposables.push(pillarGeo, pillarMat);

  // --- glowing mushrooms / mana motes growing out of the joints
  const sporeGeo = new THREE.SphereGeometry(1, 6, 5);
  const sporeMat = new THREE.MeshBasicMaterial({
    color: 0x7af0d0,
    transparent: true,
    opacity: 0.5,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    toneMapped: false,
  });
  const SPORES = 26;
  const spores = new THREE.InstancedMesh(sporeGeo, sporeMat, SPORES);
  spores.frustumCulled = false;
  for (let i = 0; i < SPORES; i++) {
    const [px, pz] = spot(3, 62);
    const s = rand(0.09, 0.2);
    dummy.position.set(px, rand(0.04, 0.2), pz);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.set(s * rand(1, 1.8), s * rand(0.6, 1.2), s * rand(1, 1.8));
    dummy.updateMatrix();
    spores.setMatrixAt(i, dummy.matrix);
  }
  spores.instanceMatrix.needsUpdate = true;
  group.add(spores);
  disposables.push(sporeGeo, sporeMat);

  /* -------------------------------------------------- biome dressing -- */

  // Dungeon-specific props (trees, mushrooms, columns, gears, rails, obsidian…)
  // live in dressing.js: one InstancedMesh per family, shown by count.
  const dressing = buildDressing({ group, rng, dummy, spot, rand });

  const dotTex = softDotTexture();

  // ground fog: flat, camera-facing quads that hug the floor and drift. Flat
  // (not billboarded) so the overhead camera sees a soft sheet of haze instead
  // of glowing dots. Twelve large additive quads already read as a sheet; more
  // only stacked overdraw on the whole screen.
  const MIST = 12;
  const mistGeo = new THREE.PlaneGeometry(1, 1);
  const mistMat = new THREE.MeshBasicMaterial({
    map: dotTex,
    color: 0xffffff,
    transparent: true,
    opacity: 0.16,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    toneMapped: false,
    side: THREE.DoubleSide,
  });
  const mist = new THREE.InstancedMesh(mistGeo, mistMat, MIST);
  mist.frustumCulled = false;
  mist.renderOrder = 1;
  const mistSeeds = [];
  for (let i = 0; i < MIST; i++) {
    const [px, pz] = spot(0, 52);
    const size = rand(2.2, 5.5);
    const c = new THREE.Color(rng() > 0.55 ? 0x8f7bff : 0x6fa8ff);
    c.multiplyScalar(rand(0.25, 0.6));
    mist.setColorAt(i, c);
    mistSeeds.push({ x: px, z: pz, size, phase: rng() * TAU, speed: rand(0.04, 0.12), rot: rng() * TAU });
    dummy.position.set(px, 0.16, pz);
    dummy.rotation.set(-Math.PI / 2, 0, rng() * TAU);
    dummy.scale.setScalar(size);
    dummy.updateMatrix();
    mist.setMatrixAt(i, dummy.matrix);
  }
  mist.instanceMatrix.needsUpdate = true;
  if (mist.instanceColor) mist.instanceColor.needsUpdate = true;
  group.add(mist);
  disposables.push(mistGeo, mistMat);

  /* -------------------------------------------------------------- dust -- */

  const dustCount = 110;
  const dustPos = new Float32Array(dustCount * 3);
  const dustCol = new Float32Array(dustCount * 3);
  const dustVel = new Float32Array(dustCount * 3);
  for (let i = 0; i < dustCount; i++) {
    const [px, pz] = spot(0, 34);
    dustPos[i * 3] = px;
    dustPos[i * 3 + 1] = rand(0.1, 3.2);
    dustPos[i * 3 + 2] = pz;
    dustVel[i * 3] = rand(-0.06, 0.06);
    dustVel[i * 3 + 1] = rand(0.03, 0.14);
    dustVel[i * 3 + 2] = rand(-0.06, 0.06);
    const c = new THREE.Color(rng() > 0.5 ? 0xd8ccff : 0xa8e8ff);
    c.multiplyScalar(rand(0.3, 0.8));
    dustCol[i * 3] = c.r;
    dustCol[i * 3 + 1] = c.g;
    dustCol[i * 3 + 2] = c.b;
  }
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
  dustGeo.setAttribute('color', new THREE.BufferAttribute(dustCol, 3));
  const dustMat = new THREE.PointsMaterial({
    size: 0.11,
    map: dotTex,
    vertexColors: true,
    transparent: true,
    opacity: 0.75,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    sizeAttenuation: true,
    toneMapped: false,
  });
  const dust = new THREE.Points(dustGeo, dustMat);
  dust.frustumCulled = false;
  group.add(dust);
  disposables.push(dustGeo, dustMat);

  /* ------------------------------------------------------------ update -- */

  let t = 0;

  function update(dt, camera) {
    t += dt;
    dressing.update(dt, camera);
    // ground fog drifts in slow loops just above the flagstones
    for (let i = 0; i < MIST; i++) {
      const b = mistSeeds[i];
      const px = b.x + Math.sin(t * b.speed + b.phase) * 3.2;
      const pz = b.z + Math.cos(t * b.speed * 0.8 + b.phase) * 2.6;
      dummy.position.set(px, 0.16 + Math.sin(t * b.speed * 1.6 + b.phase) * 0.05, pz);
      dummy.rotation.set(-Math.PI / 2, 0, b.rot + t * b.speed * 0.4);
      const pulse = 1 + Math.sin(t * b.speed * 2.2 + b.phase) * 0.12;
      dummy.scale.setScalar(b.size * pulse);
      dummy.updateMatrix();
      mist.setMatrixAt(i, dummy.matrix);
    }
    mist.instanceMatrix.needsUpdate = true;

    // dust motes rise and recycle around the hero so something always moves
    const hx = camera ? camera.position.x : 0;
    const hz = camera ? camera.position.z : 0;
    for (let i = 0; i < dustCount; i++) {
      dustPos[i * 3] += dustVel[i * 3] * dt;
      dustPos[i * 3 + 1] += dustVel[i * 3 + 1] * dt;
      dustPos[i * 3 + 2] += dustVel[i * 3 + 2] * dt;
      if (dustPos[i * 3 + 1] > 3.4) {
        dustPos[i * 3] = hx + (rng() - 0.5) * 26;
        dustPos[i * 3 + 1] = 0.06;
        dustPos[i * 3 + 2] = hz + (rng() - 0.5) * 26;
      }
    }
    dustGeo.attributes.position.needsUpdate = true;
  }

  function dispose() {
    dressing.dispose();
    disposables.forEach((d) => d.dispose?.());
    mistGeo.dispose();
    mistMat.dispose();
    dustGeo.dispose();
    dustMat.dispose();
    group.removeFromParent();
  }

  /** Recolour the floor and the sigils for the current stage region. */
  function tint(theme) {
    if (!theme) return;
    floorMat.color.setHex(theme.floor ?? 0xffffff);
    if (theme.floorEmissive !== undefined) floorMat.emissive.setHex(theme.floorEmissive);
    sigilMat.color.setHex(theme.sigil ?? 0x8b6cff);
    if (theme.mist) {
      // the haze keeps the biome's hue at a whisper: a bright palette otherwise
      // washes the entire floor out
      mistMat.color.setHex(theme.mist).multiplyScalar(0.22);
    }
  }

  /**
   * Swap the whole battlefield dressing for a dungeon: how many rubble stones,
   * crystals, broken columns and glowing spores the base layers show, plus the
   * biome prop families and ground patches from dressing.js.
   */
  function setBiome(dungeon, theme) {
    const id = dungeon ? dungeon.id : 'forest';
    const biome = BIOMES.find((b) => b.id === id) || BIOMES[0];
    const p = biome.props;
    const rocksN = Math.min(ROCKS, Math.max(60, Math.round(p.rocks + 50)));
    rocks.count = rocksN;
    rockShadows.count = rocksN;
    crystalsA.count = Math.min(crystalsA.instanceMatrix.count, Math.round(p.crystals * 0.6));
    crystalsB.count = Math.min(crystalsB.instanceMatrix.count, Math.round(p.crystals * 0.4));
    crystalsA.visible = crystalsA.count > 0;
    crystalsB.visible = crystalsB.count > 0;
    pillars.count = Math.min(PILLARS, Math.round(p.columns * 0.45));
    pillars.visible = pillars.count > 0;
    spores.count = id === 'forest' ? 26 : id === 'ice' ? 10 : 0;
    spores.visible = spores.count > 0;
    dressing.setBiome(dungeon, theme || biome.palette);
    tint(theme || biome.palette);
  }

  return { group, floor, update, dispose, tint, setBiome };
}
