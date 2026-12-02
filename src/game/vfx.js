/**
 * Lightweight GPU-friendly FX pools.
 *
 *  - SpriteField : instanced camera-facing glow sprites (projectile trails,
 *                  muzzle flashes, impact pops) in one draw call.
 *  - RingField   : layered shockwaves — soft wake + hard energy rim + inner
 *                  pulse — built from two textured quads per slot.
 *
 * Both are fixed-size pools: no allocation during combat, no per-frame material
 * changes, and every visual difference is carried by per-instance colour.
 */
import * as THREE from 'three';
import { shockRingTexture, glowDiscTexture, softDotTexture, flareTexture } from './textures.js';

const TAU = Math.PI * 2;

export class SpriteField {
  constructor(scene, { count = 240, texture = null, size = 1 } = {}) {
    const geo = new THREE.PlaneGeometry(size, size);
    const mat = new THREE.MeshBasicMaterial({
      map: texture || softDotTexture(),
      transparent: true,
      opacity: 1,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      depthTest: true,
      toneMapped: false,
      side: THREE.DoubleSide,
    });
    this.mesh = new THREE.InstancedMesh(geo, mat, count);
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.mesh.frustumCulled = false;
    this.mesh.count = 0;
    this.mesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(count * 3), 3);
    this.mesh.instanceColor.setUsage(THREE.DynamicDrawUsage);
    this.mesh.renderOrder = 3;
    scene.add(this.mesh);
    this.count = count;
    this.nodes = Array.from({ length: count }, () => ({
      life: 0,
      max: 1,
      x: 0,
      y: 0,
      z: 0,
      size: 1,
      r: 1,
      g: 1,
      b: 1,
      spin: 0,
      rot: 0,
    }));
    this.cursor = 0;
    this._dummy = new THREE.Object3D();
  }

  emit(x, y, z, size, colorHex, life = 0.25, spin = 0) {
    const n = this.nodes[this.cursor];
    this.cursor = (this.cursor + 1) % this.count;
    const c = _color(colorHex);
    n.life = life;
    n.max = life;
    n.x = x;
    n.y = y;
    n.z = z;
    n.size = size;
    n.r = c.r;
    n.g = c.g;
    n.b = c.b;
    n.spin = spin;
    n.rot = Math.random() * TAU;
    return n;
  }

  update(dt, camera) {
    const dummy = this._dummy;
    let i = 0;
    const q = camera.quaternion;
    for (let k = 0; k < this.count; k++) {
      const n = this.nodes[k];
      if (n.life <= 0) continue;
      n.life -= dt;
      if (n.life <= 0) continue;
      const t = n.life / n.max;
      const grow = n.spin ? 1 + (1 - t) * 1.2 : t;
      const s = n.size * (0.35 + 0.65 * (n.spin ? 1 : Math.pow(t, 0.55)));
      dummy.position.set(n.x, n.y, n.z);
      dummy.quaternion.copy(q);
      if (n.spin) dummy.rotateZ(n.rot + (1 - t) * 1.6);
      dummy.scale.setScalar(Math.max(0.0001, s * (n.spin ? grow : 1)));
      dummy.updateMatrix();
      this.mesh.setMatrixAt(i, dummy.matrix);
      const f = n.spin ? t : Math.pow(t, 1.35);
      this.mesh.instanceColor.setXYZ(i, n.r * f, n.g * f, n.b * f);
      i++;
    }
    this.mesh.count = i;
    this.mesh.instanceMatrix.needsUpdate = true;
    this.mesh.instanceColor.needsUpdate = true;
  }

  clear() {
    this.nodes.forEach((n) => (n.life = 0));
    this.mesh.count = 0;
  }
}

/* --------------------------------------------------------------- rings -- */

export class RingField {
  constructor(scene, { slots = 10 } = {}) {
    const ringGeo = new THREE.PlaneGeometry(1, 1);
    const ringTex = shockRingTexture();
    const discTex = glowDiscTexture();
    this.slots = [];
    for (let i = 0; i < slots; i++) {
      const group = new THREE.Group();
      group.rotation.x = -Math.PI / 2;
      group.visible = false;
      group.renderOrder = 2;
      const mk = (map, opacity) => {
        const m = new THREE.Mesh(
          ringGeo,
          new THREE.MeshBasicMaterial({
            map,
            transparent: true,
            opacity,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
            depthTest: true,
            toneMapped: false,
            side: THREE.DoubleSide,
          })
        );
        group.add(m);
        return m;
      };
      const wake = mk(discTex, 0);
      const rim = mk(ringTex, 0);
      const echo = mk(ringTex, 0);
      scene.add(group);
      this.slots.push({
        group,
        wake,
        rim,
        echo,
        life: 0,
        max: 1,
        from: 0.3,
        to: 1,
        radius: 1,
        width: 0.4,
      });
    }
    this.ringGeo = ringGeo;
    this.ringTex = ringTex;
    this.discTex = discTex;
  }

  /** Spawn a shockwave; returns the slot so callers can retune it. */
  spawn(x, z, colorHex, dur, radius, width = 0.4) {
    const s = this.slots.find((r) => r.life <= 0) || this.slots[0];
    s.life = dur;
    s.max = dur;
    s.radius = radius;
    s.width = width;
    s.group.visible = true;
    s.group.position.set(x, 0.05, z);
    s.group.rotation.z = Math.random() * TAU;
    const c = _color(colorHex);
    s.rim.material.color.copy(c);
    s.echo.material.color.copy(c).multiplyScalar(0.72);
    s.wake.material.color.copy(c).multiplyScalar(0.5);
    s.rim.material.opacity = 0.9;
    s.echo.material.opacity = 0.6;
    s.wake.material.opacity = 0.35;
    s.group.scale.setScalar(0.001);
    return s;
  }

  update(dt) {
    for (const s of this.slots) {
      if (s.life <= 0) continue;
      s.life -= dt;
      if (s.life <= 0) {
        s.group.visible = false;
        continue;
      }
      const t = 1 - s.life / s.max;
      // fast burst that eases out
      const e = Math.pow(t, 0.58);
      const r = s.from + (s.radius - s.from) * e;
      s.group.scale.setScalar(r);
      s.group.rotation.z += dt * 0.35;
      const fade = Math.pow(1 - t, 1.35);
      // the rim is a thin band around the quad edge; widening the quad past
      // `radius` keeps the visible ring at the wavefront
      s.rim.material.opacity = 0.95 * fade;
      s.echo.material.opacity = 0.55 * Math.pow(1 - Math.min(1, t * 1.6), 1.2);
      s.echo.scale.setScalar(0.72 + t * 0.1);
      s.wake.material.opacity = 0.32 * Math.pow(1 - t, 2.2);
    }
  }

  dispose() {
    for (const s of this.slots) {
      s.rim.material.dispose();
      s.echo.material.dispose();
      s.wake.material.dispose();
    }
    this.ringGeo.dispose();
    this.ringTex.dispose();
    this.discTex.dispose();
  }
}

/* --------------------------------------------------------------- utils -- */

const _cache = new Map();
function _color(hex) {
  if (typeof hex !== 'number') hex = 0xffffff;
  let c = _cache.get(hex);
  if (!c) {
    c = new THREE.Color(hex);
    _cache.set(hex, c);
  }
  return c;
}

export { flareTexture, softDotTexture };
