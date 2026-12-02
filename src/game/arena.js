/**
 * 3D quarter-view survival arena.
 *
 * The dragon is a procedural Three.js character (dragon3d.js) built from the
 * hatched record, monsters and pickups are instanced meshes, and the HUD /
 * damage numbers / joystick draw on a 2D overlay canvas on top.
 */
import * as THREE from 'three';
import { buildDragon3D, radialTexture } from '../dragon3d.js';
import {
  ENEMY_TYPES,
  BOSSES,
  buildBoss,
  enemyMaterial,
  enemyGeometry,
  slimeCore,
  slimeFace,
  disposeEnemyAssets,
} from './enemies3d.js';
import { buildTerrain } from './terrain.js';
import { SpriteField, RingField } from './vfx.js';
import { flareTexture, softDotTexture } from './textures.js';
import { computeStats, ELEMENTS } from './stats.js';
import { rollCards, xpForLevel, UPGRADE_BY_ID } from './upgrades.js';

const FOV = 45;
// Survivor.io-style overhead camera: 76° above the ground plane (14° off
// straight down) so the battlefield reads as a wide map seen from above while
// the 3D dragons and monsters keep their depth, shadows and front details.
const CAM_PITCH = 76;
// Minimum ground area kept on screen: a wide battlefield with tiny units.
const VIEW_W = 9.2;
const VIEW_H_MIN = 15;
const PLAYER_SCALE = 0.62;
const ENEMY_SCALE = 0.55;
const BOSS_SCALE = 0.62;
const HERO_RADIUS = 0.5;
const TAU = Math.PI * 2;
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const lerp = (a, b, t) => a + (b - a) * t;
const dist2 = (ax, az, bx, bz) => {
  const dx = ax - bx;
  const dz = az - bz;
  return dx * dx + dz * dz;
};

const RUN_TIME = 165; // final boss spawns here; killing it wins
const BOSS_TIMES = [55, 110, 165];
const BOSS_KINDS = ['goblin-king', 'bone-knight', 'magma-golem'];
const MAX_ENEMIES = 190;

/** Basic attack behaviour per element. */
const BASIC = {
  fire: { speed: 13, radius: 0.34, color: 0xff7a2e, pierce: 1, dmg: 1.0, burn: 1 },
  ice: { speed: 15, radius: 0.28, color: 0x8fe6ff, pierce: 0, dmg: 0.72, spread: 3, slow: 0.45 },
  thunder: { speed: 24, radius: 0.22, color: 0xc9a6ff, pierce: 0, dmg: 0.85 },
  forest: { speed: 14, radius: 0.26, color: 0xa6d37e, pierce: 1, dmg: 0.9, homing: 6 },
  gold: { speed: 9, radius: 0.5, color: 0xffd35c, pierce: 2, dmg: 1.5 },
  diamond: { speed: 27, radius: 0.2, color: 0xdff3ff, pierce: 2, dmg: 1.05, crit: 0.15 },
  white: { speed: 19, radius: 0.26, color: 0xffe6c2, pierce: 0, dmg: 0.9, push: 2.2 },
  spotted: { speed: 16, radius: 0.3, color: 0x9ff5dc, pierce: 0, dmg: 0.9, bounces: 3 },
};

export class Arena {
  constructor(canvas, overlay, opts = {}) {
    this.canvas = canvas;
    this.overlay = overlay;
    this.octx = overlay.getContext('2d');
    this.dragon = opts.dragon;
    this.meta = opts.meta;
    this.sfx = opts.sfx;
    this.perms = opts.perms || (this.meta ? this.meta.perms : {});
    this.onLevelUp = opts.onLevelUp || (() => {});
    this.onEnd = opts.onEnd || (() => {});
    this.onHud = opts.onHud || (() => {});
    this.onEvent = opts.onEvent || (() => {});
    this.timeScale = 1;
    this.ok = false;
    this.raf = 0;
    this.last = 0;
    this.hudT = 0;
    this.paused = false;
    this.ended = false;
    this.levelupOpen = false;
    this.ready = false;
    this.damageNumbers = [];
    this.pendingLevels = 0;
    this.rng = mulberry32(0x9e3779b9);

    try {
      this.renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: false,
        alpha: false,
        powerPreference: 'high-performance',
      });
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      this.renderer.setClearColor(0x12102a, 1);
      this.renderer.outputColorSpace = THREE.SRGBColorSpace;
      this.ok = true;
    } catch (e) {
      this.ok = false;
      this.glError = e;
      return;
    }

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x12102a);
    // the overhead camera sits ~24 units up, so fog only softens the far edge
    this.scene.fog = new THREE.Fog(0x12102a, 60, 140);
    this.camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 200);
    this.camOffset = new THREE.Vector3(0, 13, 10);
    this.camLook = new THREE.Vector3();
    this.camShake = 0;

    const hemi = new THREE.HemisphereLight(0xbfb0ff, 0x1a1530, 1.45);
    this.scene.add(hemi);
    const key = new THREE.DirectionalLight(0xfff0e0, 1.85);
    key.position.set(9, 18, 7);
    this.scene.add(key);
    const rim = new THREE.DirectionalLight(0x7a5cff, 0.9);
    rim.position.set(-8, 10, -10);
    this.scene.add(rim);

    // Procedural battlefield: flagstone floor + engraved sigils + ruins +
    // ground mist. All decoration sits on the floor plane, never blocking the
    // view of the horde.
    this.terrain = buildTerrain({ renderer: this.renderer, scene: this.scene, rng: this.rng });
    this.ground = this.terrain.floor;

    this.buildHero();
    this.buildPools();
    this.resetState();

    this._boundResize = () => this.resize();
    window.addEventListener('resize', this._boundResize);
    this.resize();
    this.ready = true;
  }

  /* -------------------------------------------------------------- build -- */

  buildHero() {
    this.hero3d = buildDragon3D(this.dragon, { scale: 1.12 * PLAYER_SCALE });
    this.scene.add(this.hero3d.group);
    this.hero = {
      x: 0,
      z: 0,
      vx: 0,
      vz: 0,
      aim: 0,
      invuln: 0,
      hurtFlash: 0,
    };
    // blob shadow (kept proportional to the shrunken dragon)
    const shadow = new THREE.Mesh(
      new THREE.CircleGeometry(0.62, 20),
      new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.38, depthWrite: false })
    );
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = 0.02;
    shadow.scale.setScalar(PLAYER_SCALE);
    this.heroShadow = shadow;
    this.scene.add(shadow);

    // soft element-coloured glow under the dragon: at the small overhead scale
    // it keeps the player readable inside a swarm of monsters
    const glow = new THREE.Mesh(
      new THREE.PlaneGeometry(2.6, 2.6),
      new THREE.MeshBasicMaterial({
        map: radialTexture(),
        color: 0xffffff,
        transparent: true,
        opacity: 0.28,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      })
    );
    glow.rotation.x = -Math.PI / 2;
    glow.position.y = 0.03;
    this.heroGlow = glow;
    this.scene.add(glow);

    // persistent fire-style aura ring (shown only for aura skills)
    const auraRing = new THREE.Mesh(
      new THREE.RingGeometry(0.86, 1.0, 56),
      new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
        depthWrite: false,
        toneMapped: false,
      })
    );
    auraRing.rotation.x = -Math.PI / 2;
    auraRing.position.y = 0.04;
    this.auraRing = auraRing;
    this.scene.add(auraRing);

    // shield bubble
    this.shieldMesh = new THREE.Mesh(
      new THREE.SphereGeometry(1.15, 16, 12),
      new THREE.MeshBasicMaterial({
        color: 0xffd35c,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
        side: THREE.DoubleSide,
      })
    );
    this.shieldMesh.position.y = 1.0 * PLAYER_SCALE;
    this.shieldMesh.scale.setScalar(PLAYER_SCALE);
    this.scene.add(this.shieldMesh);
  }

  buildPools() {
    // enemies: one instanced mesh per type, each with its own surface material
    // (jelly shell, wet hide, dry bone, volcanic rock)
    this.enemyMeshes = {};
    for (const [type, def] of Object.entries(ENEMY_TYPES)) {
      const mesh = new THREE.InstancedMesh(enemyGeometry(type), enemyMaterial(type), def.cap);
      mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      mesh.frustumCulled = false;
      mesh.count = 0;
      // per-instance tint lets a hit flash bright without touching vertex colours
      const colors = new Float32Array(def.cap * 3).fill(1);
      mesh.instanceColor = new THREE.InstancedBufferAttribute(colors, 3);
      mesh.instanceColor.setUsage(THREE.DynamicDrawUsage);
      this.scene.add(mesh);
      this.enemyMeshes[type] = mesh;
    }

    // glowing core inside the translucent slime shell (own draw call, opaque)
    const core = slimeCore();
    this.slimeCoreMesh = new THREE.InstancedMesh(core.geometry, core.material, ENEMY_TYPES.slime.cap);
    this.slimeCoreMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.slimeCoreMesh.frustumCulled = false;
    this.slimeCoreMesh.count = 0;
    this.scene.add(this.slimeCoreMesh);

    // opaque face layer drawn after the jelly so eyes and highlight stay crisp
    const face = slimeFace();
    this.slimeFaceMesh = new THREE.InstancedMesh(face.geometry, face.material, ENEMY_TYPES.slime.cap);
    this.slimeFaceMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.slimeFaceMesh.frustumCulled = false;
    this.slimeFaceMesh.count = 0;
    this.slimeFaceMesh.renderOrder = 5;
    this.scene.add(this.slimeFaceMesh);

    // blob shadows for all enemies
    const shadowMat = new THREE.MeshBasicMaterial({
      color: 0x000000,
      transparent: true,
      opacity: 0.24,
      depthWrite: false,
    });
    this.shadowMesh = new THREE.InstancedMesh(new THREE.CircleGeometry(0.5, 12), shadowMat, MAX_ENEMIES + 2);
    this.shadowMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.shadowMesh.frustumCulled = false;
    this.shadowMesh.count = 0;
    this.scene.add(this.shadowMesh);

    // projectiles: hot white core + additive halo around it
    const projGeo = new THREE.IcosahedronGeometry(1, 1);
    const projMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      toneMapped: false,
    });
    this.projMesh = new THREE.InstancedMesh(projGeo, projMat, 180);
    this.projMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.projMesh.frustumCulled = false;
    this.projMesh.count = 0;
    this.projMesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(180 * 3).fill(1), 3);
    this.scene.add(this.projMesh);

    // soft glow shell: same matrices, larger, dimmer — reads as a light bloom
    // around each missile without a post-process pass
    const glowMat = new THREE.MeshBasicMaterial({
      map: softDotTexture(),
      color: 0xffffff,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      toneMapped: false,
      side: THREE.DoubleSide,
    });
    this.projGlow = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), glowMat, 180);
    this.projGlow.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.projGlow.frustumCulled = false;
    this.projGlow.count = 0;
    this.projGlow.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(180 * 3).fill(1), 3);
    this.projGlow.renderOrder = 2;
    this.scene.add(this.projGlow);

    // enemy bullets
    this.bulletMesh = new THREE.InstancedMesh(
      new THREE.IcosahedronGeometry(1, 0),
      new THREE.MeshBasicMaterial({
        color: 0xff4d6d,
        transparent: true,
        opacity: 0.95,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      }),
      80
    );
    this.bulletMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.bulletMesh.frustumCulled = false;
    this.bulletMesh.count = 0;
    this.scene.add(this.bulletMesh);

    // xp gems
    this.gemMesh = new THREE.InstancedMesh(
      new THREE.OctahedronGeometry(1, 1),
      new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.95,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      }),
      320
    );
    this.gemMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.gemMesh.frustumCulled = false;
    this.gemMesh.count = 0;
    this.gemMesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(320 * 3).fill(1), 3);
    this.scene.add(this.gemMesh);

    // light bloom around xp gems so pickups pop against the floor
    this.gemGlow = new THREE.InstancedMesh(
      new THREE.PlaneGeometry(1, 1),
      new THREE.MeshBasicMaterial({
        map: softDotTexture(),
        color: 0xffffff,
        transparent: true,
        opacity: 0.4,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
        side: THREE.DoubleSide,
      }),
      320
    );
    this.gemGlow.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.gemGlow.frustumCulled = false;
    this.gemGlow.count = 0;
    this.gemGlow.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(320 * 3).fill(1), 3);
    this.gemGlow.renderOrder = 2;
    this.scene.add(this.gemGlow);

    // projectile trails + muzzle flashes + impact pops (instanced sprites)
    this.trail = new SpriteField(this.scene, { count: 380, texture: softDotTexture(), size: 1 });
    this.flare = new SpriteField(this.scene, { count: 90, texture: flareTexture(), size: 1 });

    // particles (sparks, hit bursts, pickups)
    const COUNT = 420;
    const pos = new Float32Array(COUNT * 3);
    const col = new Float32Array(COUNT * 3);
    for (let i = 0; i < COUNT; i++) pos[i * 3 + 1] = -999;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const mat = new THREE.PointsMaterial({
      size: 0.22,
      map: radialTexture(),
      vertexColors: true,
      transparent: true,
      opacity: 1,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true,
      toneMapped: false,
    });
    this.points = new THREE.Points(geo, mat);
    this.points.frustumCulled = false;
    this.scene.add(this.points);
    this.particleGeo = geo;
    this.particleMat = mat;
    this.particles = Array.from({ length: COUNT }, () => ({
      life: 0,
      max: 1,
      x: 0,
      y: -999,
      z: 0,
      vx: 0,
      vy: 0,
      vz: 0,
      r: 1,
      g: 1,
      b: 1,
      grav: 0,
    }));
    this.particleCursor = 0;

    // ground ring effects: layered energy shockwaves
    this.rings = new RingField(this.scene, { slots: 10 });

    // lightning arcs (chain lightning)
    this.boltGeo = new THREE.BufferGeometry();
    const boltCount = 64;
    this.boltPos = new Float32Array(boltCount * 3);
    this.boltGeo.setAttribute('position', new THREE.BufferAttribute(this.boltPos, 3));
    this.bolts = new THREE.LineSegments(
      this.boltGeo,
      new THREE.LineBasicMaterial({
        color: 0xd8c2ff,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      })
    );
    this.bolts.frustumCulled = false;
    this.bolts.visible = false;
    this.boltLife = 0;
    this.scene.add(this.bolts);

    // starburst beams
    this.beams = new THREE.Group();
    this.scene.add(this.beams);
    for (let i = 0; i < 10; i++) {
      const beam = new THREE.Mesh(
        new THREE.BoxGeometry(0.12, 0.06, 1),
        new THREE.MeshBasicMaterial({
          color: 0xdff3ff,
          transparent: true,
          opacity: 0,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          toneMapped: false,
        })
      );
      beam.visible = false;
      this.beams.add(beam);
    }

    // boss
    this.boss = null;
  }

  resetState() {
    this.stats = computeStats(this.dragon, { perms: this.perms, run: { levels: {} } });
    this.levels = {};
    this.time = 0;
    this.wave = 1;
    this.kills = 0;
    this.goldEarned = 0;
    this.gemsEarned = 0;
    this.level = 1;
    this.xp = 0;
    this.xpNeed = xpForLevel(1);
    this.hp = this.stats.maxHp;
    this.maxHp = this.stats.maxHp;
    this.shield = 0;
    this.hasteT = 0;
    this.hero.invuln = 0;
    this.hero.hurtFlash = 0;
    this.attackCd = 0.35;
    this.skillCd = 1.2;
    this.spawnCd = 0.4;
    this.bossIndex = 0;
    this.bossSpawned = 0;
    this.dmgDone = 0;
    this.enemies = [];
    this.projectiles = [];
    this.bullets = [];
    this.gems = [];
    this.damageNumbers.length = 0;
    this.pendingLevels = 0;
    this.ended = false;
    this.paused = false;
    this.levelupOpen = false;
    this.moveX = 0;
    this.moveZ = 0;
    this.attackPulse = 0;
    this.keys = new Set();
    this.gameOverReason = null;
    this.startedAt = performance.now();
    this.auraRing.material.color.setHex(parseInt(this.stats.elementMeta.color.slice(1), 16));
    this.lastHud = null;
  }

  /* ------------------------------------------------------------ controls -- */

  resize() {
    if (!this.ok) return;
    const rect = this.canvas.getBoundingClientRect();
    const w = Math.max(1, Math.round(rect.width || window.innerWidth));
    const h = Math.max(1, Math.round(rect.height || window.innerHeight));
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    // keep a wide (portrait) / tall (landscape) patch of ground on screen:
    // the units stay small but the battlefield overview stays generous
    const viewW = Math.max(VIEW_W, VIEW_H_MIN * this.camera.aspect);
    const D = viewW / (2 * Math.tan((FOV * Math.PI) / 360) * this.camera.aspect);
    const pitch = (CAM_PITCH * Math.PI) / 180;
    this.camOffset.set(0, Math.sin(pitch) * D, Math.cos(pitch) * D);
    this.camera.updateProjectionMatrix();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.overlay.width = Math.round(w * dpr);
    this.overlay.height = Math.round(h * dpr);
    this.overlay.style.width = `${w}px`;
    this.overlay.style.height = `${h}px`;
    this.vw = w;
    this.vh = h;
    this.odpr = dpr;
    // screen vignette (cached here, painted every frame in renderOverlay)
    const oc = this.octx;
    if (oc) {
      const vg = oc.createRadialGradient(w / 2, h * 0.46, Math.min(w, h) * 0.34, w / 2, h * 0.5, Math.max(w, h) * 0.74);
      vg.addColorStop(0, 'rgba(4,2,12,0)');
      vg.addColorStop(0.68, 'rgba(4,2,12,0.18)');
      vg.addColorStop(1, 'rgba(3,1,10,0.72)');
      this._vignette = vg;
    }
    this.placeCamera();
  }

  /** Put the camera on its fixed overhead orbit over the hero (no shake). */
  placeCamera() {
    if (!this.ok) return;
    const t = this.hero || { x: 0, z: 0 };
    this.camera.position.set(t.x + this.camOffset.x, this.camOffset.y, t.z + this.camOffset.z);
    this.camLook.set(t.x, 0, t.z);
    this.camera.lookAt(this.camLook);
    this.camera.updateMatrixWorld();
  }

  /**
   * Visible ground rectangle for the current camera and viewport: the frustum
   * corners projected onto y = 0. Everything outside it is off-screen, so
   * enemies spawned beyond it walk in from the edge of the screen.
   */
  viewBounds(pad = 0) {
    const cam = this.camera;
    const p = cam.position;
    let minX = Infinity;
    let maxX = -Infinity;
    let minZ = Infinity;
    let maxZ = -Infinity;
    const v = new THREE.Vector3();
    for (let i = 0; i < 9; i++) {
      v.set((i % 3) - 1, Math.floor(i / 3) - 1, 0.5).unproject(cam);
      const dy = v.y - p.y;
      if (dy > -1e-4) continue;
      const t = -p.y / dy;
      const gx = p.x + (v.x - p.x) * t;
      const gz = p.z + (v.z - p.z) * t;
      if (gx < minX) minX = gx;
      if (gx > maxX) maxX = gx;
      if (gz < minZ) minZ = gz;
      if (gz > maxZ) maxZ = gz;
    }
    return {
      minX: minX - pad,
      maxX: maxX + pad,
      minZ: minZ - pad,
      maxZ: maxZ + pad,
      cx: (minX + maxX) / 2,
      cz: (minZ + maxZ) / 2,
      w: maxX - minX,
      h: maxZ - minZ,
    };
  }

  /** Screen position (NDC, -1..1) of a world point — used by the tests. */
  ndcOf(x, y, z) {
    return new THREE.Vector3(x, y, z).project(this.camera);
  }

  /** A point just outside the visible ground rectangle (spawn ring). */
  offscreenPoint(margin = 0.8, spread = 2.2) {
    const b = this.viewBounds();
    const spanX = Math.max(0.001, b.maxX - b.minX);
    const spanZ = Math.max(0.001, b.maxZ - b.minZ);
    let r = this.rng() * 2 * (spanX + spanZ);
    const out = margin + this.rng() * spread;
    if (r < spanX) return { x: b.minX + r, z: b.minZ - out };
    r -= spanX;
    if (r < spanX) return { x: b.minX + r, z: b.maxZ + out };
    r -= spanX;
    if (r < spanZ) return { x: b.maxX + out, z: b.minZ + r };
    r -= spanZ;
    return { x: b.minX - out, z: b.minZ + Math.min(r, spanZ) };
  }

  bindInput() {
    const el = this.canvas.parentElement || this.canvas;
    this.pointer = { active: false, id: null, ox: 0, oy: 0, x: 0, y: 0 };
    const local = (e) => {
      const r = this.canvas.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    this._onDown = (e) => {
      if (this.paused || this.ended) return;
      const p = local(e);
      this.pointer.active = true;
      this.pointer.id = e.pointerId;
      this.pointer.ox = p.x;
      this.pointer.oy = p.y;
      this.pointer.x = p.x;
      this.pointer.y = p.y;
      if (el.setPointerCapture) {
        try {
          el.setPointerCapture(e.pointerId);
        } catch (_) {
          /* ignore */
        }
      }
      if (this.onEvent) this.onEvent('joystick');
    };
    this._onMove = (e) => {
      if (!this.pointer.active) return;
      const p = local(e);
      this.pointer.x = p.x;
      this.pointer.y = p.y;
      const dx = p.x - this.pointer.ox;
      const dy = p.y - this.pointer.oy;
      const len = Math.hypot(dx, dy);
      const dead = 8;
      const maxR = 62;
      if (len > dead) {
        const k = Math.min(1, (len - dead) / (maxR - dead));
        this.moveX = (dx / len) * k;
        this.moveZ = (dy / len) * k;
      } else {
        this.moveX = 0;
        this.moveZ = 0;
      }
    };
    this._onUp = (e) => {
      if (this.pointer && e.pointerId !== this.pointer.id) return;
      this.pointer.active = false;
      this.moveX = 0;
      this.moveZ = 0;
    };
    this._onKey = (e) => {
      const k = e.key.toLowerCase();
      if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'w', 'a', 's', 'd'].includes(k)) {
        this.keys.add(k);
        e.preventDefault();
        this.syncKeys();
      }
    };
    this._onKeyUp = (e) => {
      const k = e.key.toLowerCase();
      if (this.keys.delete(k)) this.syncKeys();
    };
    el.addEventListener('pointerdown', this._onDown);
    el.addEventListener('pointermove', this._onMove);
    el.addEventListener('pointerup', this._onUp);
    el.addEventListener('pointercancel', this._onUp);
    window.addEventListener('keydown', this._onKey);
    window.addEventListener('keyup', this._onKeyUp);
    this._el = el;
  }

  syncKeys() {
    const k = this.keys;
    let x = 0;
    let z = 0;
    if (k.has('a') || k.has('arrowleft')) x -= 1;
    if (k.has('d') || k.has('arrowright')) x += 1;
    if (k.has('w') || k.has('arrowup')) z -= 1;
    if (k.has('s') || k.has('arrowdown')) z += 1;
    const l = Math.hypot(x, z) || 1;
    if (x || z) {
      this.moveX = x / l;
      this.moveZ = z / l;
      this.keyboardActive = true;
    } else if (this.keyboardActive) {
      this.keyboardActive = false;
      this.moveX = 0;
      this.moveZ = 0;
    }
  }

  unbindInput() {
    const el = this._el;
    if (!el) return;
    el.removeEventListener('pointerdown', this._onDown);
    el.removeEventListener('pointermove', this._onMove);
    el.removeEventListener('pointerup', this._onUp);
    el.removeEventListener('pointercancel', this._onUp);
    window.removeEventListener('keydown', this._onKey);
    window.removeEventListener('keyup', this._onKeyUp);
  }

  /* --------------------------------------------------------------- loop -- */

  start() {
    if (!this.ok) return;
    // a restart ("다시 출격") reuses this arena: drop the old loop and input
    // listeners first so events never double up
    this.stop();
    this.resetState();
    this.bindInput();
    this.renderer.compile?.(this.scene, this.camera);
    this.last = performance.now();
    this.running = true;
    const tick = (now) => {
      if (!this.running) return;
      this.raf = requestAnimationFrame(tick);
      const raw = (now - this.last) / 1000;
      this.last = now;
      const dt = Math.min(0.05, raw) * this.timeScale;
      if (!this.paused && !this.ended) this.update(dt);
      this.render(dt);
    };
    this.raf = requestAnimationFrame(tick);
  }

  stop() {
    this.running = false;
    cancelAnimationFrame(this.raf);
    this.unbindInput();
  }

  dispose() {
    this.stop();
    window.removeEventListener('resize', this._boundResize);
    if (this.hero3d) this.hero3d.dispose();
    this.terrain?.dispose();
    this.rings?.dispose?.();
    this.scene?.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
      if (o.material) {
        const mats = Array.isArray(o.material) ? o.material : [o.material];
        mats.forEach((m) => m.dispose());
      }
    });
    if (this.renderer) this.renderer.dispose();
    // shared monster assets are cached at module level: release them together
    // with the context that uploaded them
    disposeEnemyAssets();
  }

  /* ------------------------------------------------------------- update -- */

  update(dt) {
    this.time += dt;
    this.wave = Math.min(9, Math.floor(this.time / 20) + 1);

    // ---- player movement
    const speed = this.stats.speed * (this.hasteT > 0 ? 1.55 : 1);
    const moveLen = Math.hypot(this.moveX, this.moveZ);
    if (moveLen > 0.02) {
      const nx = this.moveX / Math.max(1, moveLen);
      const nz = this.moveZ / Math.max(1, moveLen);
      this.hero.x += nx * speed * dt * Math.min(1, moveLen);
      this.hero.z += nz * speed * dt * Math.min(1, moveLen);
      this.hero.aim = Math.atan2(nx, nz);
    }
    const R = 55;
    this.hero.x = clamp(this.hero.x, -R, R);
    this.hero.z = clamp(this.hero.z, -R, R);

    if (this.hasteT > 0) this.hasteT -= dt;
    if (this.hero.invuln > 0) this.hero.invuln -= dt;
    if (this.hero.hurtFlash > 0) this.hero.hurtFlash -= dt;

    // ---- regen
    const regen = this.stats.regen + (this.stats.element === 'forest' ? this.stats.skill.regen : 0);
    if (regen > 0 && this.hp > 0) this.hp = Math.min(this.maxHp, this.hp + this.maxHp * regen * dt);

    // ---- targeting
    const target = this.nearestEnemy(this.hero.x, this.hero.z, 13);
    if (target) {
      this.hero.aim = Math.atan2(target.x - this.hero.x, target.z - this.hero.z);
    }

    // ---- attacks
    this.attackCd -= dt;
    const aspd = this.stats.aspd * (this.hasteT > 0 ? 1.35 : 1);
    if (this.attackCd <= 0 && target) {
      this.fireBasic(target);
      this.attackCd = 1 / Math.max(0.15, aspd);
    }
    this.skillCd -= dt;
    if (this.skillCd <= 0) {
      this.castSkill();
      this.skillCd = Math.max(0.5, this.stats.skill.cd * this.stats.skillCd);
    }

    // ---- spawns
    if (this.time < RUN_TIME) {
      this.spawnCd -= dt;
      const interval = clamp(0.6 - this.time * 0.004, 0.13, 0.6);
      if (this.spawnCd <= 0) {
        this.spawnWave();
        this.spawnCd = interval;
      }
    }
    if (this.bossIndex < BOSS_TIMES.length && this.time >= BOSS_TIMES[this.bossIndex]) {
      this.spawnBoss(BOSS_KINDS[this.bossIndex]);
      this.bossIndex++;
    }

    // ---- entities
    this.updateEnemies(dt);
    this.updateProjectiles(dt);
    this.updateBullets(dt);
    this.updateGems(dt);
    this.updateParticles(dt);
    this.updateRings(dt);
    this.updateBoss(dt);

    // ---- hero visual
    this.hero3d.group.position.set(this.hero.x, 0, this.hero.z);
    this.heroShadow.position.set(this.hero.x, 0.02, this.hero.z);
    this.heroGlow.position.set(this.hero.x, 0.03, this.hero.z);
    this.heroGlow.material.color.setHex(parseInt(this.stats.elementMeta.color.slice(1), 16));
    const moving = Math.min(1, Math.hypot(this.moveX, this.moveZ));
    this.hero3d.update(dt, {
      moving,
      aim: this.hero.aim,
      attack: this.attackPulse > 0,
      hurt: this.hero.hurtFlash > 0 ? 1 : 0,
      haste: this.hasteT > 0 ? 1 : 0,
    });
    if (this.attackPulse > 0) this.attackPulse -= dt * 4;

    // skill aura ring under the dragon
    const ringCfg = this.stats.element === 'gold' ? 0.5 : 1;
    const auraOn = ['aura', 'blizzard', 'spores'].includes(this.stats.skill.kind);
    if (auraOn) {
      const r = Math.max(1.2, this.stats.skill.radius * this.stats.skillRadius);
      this.auraRing.position.set(this.hero.x, 0.04, this.hero.z);
      this.auraRing.scale.setScalar(r);
      this.auraRing.material.opacity = 0.16 + Math.sin(this.time * 4) * 0.05;
    } else {
      this.auraRing.material.opacity = 0;
    }
    this.shieldMesh.position.set(this.hero.x, 1.0 * PLAYER_SCALE, this.hero.z);
    this.shieldMesh.material.opacity = this.shield > 0 ? 0.16 + Math.sin(this.time * 6) * 0.05 : 0;
    this.shieldMesh.material.color.setHex(parseInt(this.stats.elementMeta.color.slice(1), 16));

    // ---- hud
    this.hudT += dt;
    if (this.hudT > 0.08) {
      this.hudT = 0;
      const snap = this.hudState();
      const key = `${Math.round(snap.hp)}|${snap.level}|${snap.kills}|${snap.gold}|${snap.gems}|${snap.wave}|${Math.floor(snap.time)}|${snap.bossHpPct.toFixed(2)}`;
      if (key !== this.lastHud) {
        this.lastHud = key;
        this.onHud(snap);
      }
    }

    if (this.hp <= 0 && !this.ended) this.finish(false, 'hp');
  }

  nearestEnemy(x, z, maxDist = 999) {
    let best = null;
    let bd = maxDist * maxDist;
    for (const e of this.enemies) {
      if (!e.active) continue;
      const d = dist2(x, z, e.x, e.z);
      if (d < bd) {
        bd = d;
        best = e;
      }
    }
    if (this.boss && this.boss.alive) {
      const d = dist2(x, z, this.boss.x, this.boss.z);
      if (d < bd) best = this.boss;
    }
    return best;
  }

  /* ------------------------------------------------------------- combat -- */

  fireBasic(target) {
    const el = this.stats.element;
    const cfg = BASIC[el] || BASIC.white;
    const n = (cfg.spread || 1) + Math.max(0, this.stats.projectiles - 1);
    const baseAngle = Math.atan2(target.x - this.hero.x, target.z - this.hero.z);
    const critChance = this.stats.crit + (cfg.crit || 0);
    for (let i = 0; i < n; i++) {
      const spread = n > 1 ? (i - (n - 1) / 2) * 0.14 : 0;
      const a = baseAngle + spread;
      const crit = this.rng() < critChance;
      let dmg = this.stats.atk * (cfg.dmg || 1) * (0.9 + this.rng() * 0.2);
      if (crit) dmg *= this.stats.critMul;
      this.projectiles.push({
        x: this.hero.x + Math.sin(a) * 0.6,
        z: this.hero.z + Math.cos(a) * 0.6,
        y: 1.15,
        vx: Math.sin(a) * cfg.speed,
        vz: Math.cos(a) * cfg.speed,
        life: 1.35,
        r: cfg.radius,
        dmg,
        crit,
        pierce: (cfg.pierce || 0) + this.stats.pierce,
        hits: new Set(),
        kind: el,
        color: cfg.color,
        burn: cfg.burn,
        slow: cfg.slow,
        push: cfg.push,
        homing: cfg.homing,
        bounces: cfg.bounces,
        trailT: 0,
      });
    }
    this.attackPulse = 1;
    const mx = this.hero.x + Math.sin(baseAngle) * 0.55;
    const mz = this.hero.z + Math.cos(baseAngle) * 0.55;
    this.flare.emit(mx, 1.1, mz, 0.55, cfg.color, 0.15, 1);
    this.trail.emit(mx, 1.1, mz, 0.5, cfg.color, 0.18);
    this.sfx?.shoot?.(el);
  }

  castSkill() {
    const s = this.stats.skill;
    const mult = this.stats.skillMult * (this.stats.evolved ? 1.8 : 1);
    const radius = s.radius * this.stats.skillRadius * (this.stats.evolved ? 1.25 : 1);
    const atk = this.stats.atk;
    const el = this.stats.element;
    const color = parseInt(this.stats.elementMeta.color.slice(1), 16);
    const hx = this.hero.x;
    const hz = this.hero.z;
    this.sfx?.skill?.(el);

    switch (s.kind) {
      case 'aura': {
        // fire: a burn ring pulses around the dragon
        this.spawnRing(hx, hz, color, 0.4, radius, 0.45);
        const dmg = atk * s.mult * mult;
        this.damageArea(hx, hz, radius, dmg, { burn: 1.2 });
        this.burst(hx, hz, 0.6, color, 8);
        break;
      }
      case 'blizzard': {
        this.spawnRing(hx, hz, 0x8fe6ff, 0.6, radius, 1.6);
        const dmg = atk * s.mult * mult;
        this.damageArea(hx, hz, radius, dmg, { slow: s.slow });
        this.burst(hx, hz, 1.0, 0x8fe6ff, 12);
        break;
      }
      case 'chain': {
        let from = { x: hx, z: hz };
        const hit = new Set();
        let cur = this.nearestEnemy(hx, hz, radius);
        const pts = [];
        for (let j = 0; j < s.jumps && cur; j++) {
          const dmg = atk * s.mult * mult * Math.pow(0.85, j);
          this.hitEnemy(cur, dmg, { crit: false, element: el });
          pts.push([from.x, 1.1, from.z], [cur.x, 1.0, cur.z]);
          hit.add(cur);
          from = { x: cur.x, z: cur.z };
          cur = this.nearestEnemyExcluding(cur.x, cur.z, radius, hit);
        }
        if (pts.length) this.drawBolts(pts, 0.28);
        break;
      }
      case 'spores': {
        this.spawnRing(hx, hz, 0xa6d37e, 0.5, radius, 0.9);
        const dmg = atk * s.mult * mult;
        this.damageArea(hx, hz, radius, dmg, { poison: 2.0 });
        this.burst(hx, hz, 0.8, 0xa6d37e, 7);
        break;
      }
      case 'shield': {
        const gain = this.maxHp * (s.shield * (this.stats.evolved ? 1.6 : 1));
        this.shield = Math.min(this.maxHp * 0.8, this.shield + gain);
        this.spawnRing(hx, hz, 0xffd35c, 0.5, radius, 0.8);
        this.damageArea(hx, hz, radius, atk * s.mult * mult, { push: 2.5 });
        this.burst(hx, hz, 1.0, 0xffd35c, 10);
        break;
      }
      case 'starburst': {
        const rays = s.rays;
        for (let i = 0; i < rays; i++) {
          const a = (i / rays) * TAU + this.time;
          this.spawnBeam(hx, hz, a, radius, 0.45);
          this.damageRay(hx, hz, a, radius, 0.55, atk * s.mult * mult);
        }
        this.sfx?.zap?.();
        break;
      }
      case 'shockwave': {
        this.spawnRing(hx, hz, 0xffe6c2, 0.3, radius, 0.6);
        this.damageArea(hx, hz, radius, atk * s.mult * mult, { push: s.push * (this.stats.evolved ? 1.6 : 1) });
        this.burst(hx, hz, 0.5, 0xffe6c2, 14);
        break;
      }
      case 'haste': {
        this.hasteT = 2.5 * (this.stats.evolved ? 1.6 : 1);
        this.spawnRing(hx, hz, 0x9ff5dc, 0.3, radius * 1.3, 0.5);
        this.damageArea(hx, hz, radius, atk * s.mult * mult, {});
        this.burst(hx, hz, 0.7, 0x9ff5dc, 10);
        break;
      }
      default:
        break;
    }
  }

  damageArea(x, z, radius, dmg, opts = {}) {
    const r2 = radius * radius;
    for (const e of this.enemies) {
      if (!e.active) continue;
      if (dist2(x, z, e.x, e.z) <= r2) {
        this.hitEnemy(e, dmg, { element: this.stats.element });
        if (opts.slow) e.slowT = Math.max(e.slowT, 1.6);
        if (opts.burn) e.burnT = Math.max(e.burnT, opts.burn);
        if (opts.poison) e.poisonT = Math.max(e.poisonT, opts.poison);
        if (opts.push) this.pushEnemy(e, x, z, opts.push);
      }
    }
    if (this.boss && this.boss.alive && dist2(x, z, this.boss.x, this.boss.z) <= (radius + this.boss.radius) ** 2) {
      this.hitEnemy(this.boss, dmg, { element: this.stats.element });
    }
  }

  damageRay(x, z, angle, len, width, dmg) {
    const dx = Math.sin(angle);
    const dz = Math.cos(angle);
    for (const e of this.enemies) {
      if (!e.active) continue;
      const px = e.x - x;
      const pz = e.z - z;
      const t = px * dx + pz * dz;
      if (t < 0 || t > len) continue;
      const perp = Math.abs(px * dz - pz * dx);
      if (perp < width + e.radius) this.hitEnemy(e, dmg, { element: this.stats.element });
    }
    if (this.boss && this.boss.alive) {
      const px = this.boss.x - x;
      const pz = this.boss.z - z;
      const t = px * dx + pz * dz;
      if (t > 0 && t < len && Math.abs(px * dz - pz * dx) < width + this.boss.radius) {
        this.hitEnemy(this.boss, dmg, { element: this.stats.element });
      }
    }
  }

  pushEnemy(e, fx, fz, power) {
    const dx = e.x - fx;
    const dz = e.z - fz;
    const l = Math.hypot(dx, dz) || 1;
    e.kx = (dx / l) * power;
    e.kz = (dz / l) * power;
  }

  hitEnemy(e, dmg, opts = {}) {
    if (!e || e.dead) return;
    e.hp -= dmg;
    e.flash = 0.12;
    e.flashEl = opts.element || this.stats.element;
    this.dmgDone += dmg;
    const crit = !!opts.crit || dmg > this.stats.atk * 1.6;
    const hy = (e.fly ? 1.6 : 1.0) + (e.height || 0) * 0.5;
    this.addDamageNumber(e.x, hy, e.z, Math.round(dmg), crit, e.flashEl);
    if (this.rng() < 0.5) this.spark(e.x, hy, e.z, opts.element, crit ? 6 : 3);
    // impact pop: a quick element-coloured flare on the struck body
    const col = ELEMENTS[e.flashEl]?.color || '#ffffff';
    if (crit) {
      this.flare.emit(e.x, hy, e.z, 0.8, col, 0.3, 1);
      this.flare.emit(e.x, hy, e.z, 0.5, 0xffffff, 0.16, 1);
    } else if (this.rng() < 0.35) {
      this.flare.emit(e.x, hy, e.z, 0.42, col, 0.18, 1);
    }
    if (e.hp <= 0) this.killEnemy(e);
  }

  killEnemy(e) {
    if (e.dead) return;
    e.dead = true;
    e.active = false;
    this.kills++;
    const def = e.type ? ENEMY_TYPES[e.type] : BOSSES[e.kind];
    const goldGain = Math.round((def.gold || 0) * this.stats.goldMul);
    this.goldEarned += goldGain;
    const deathColor = e.boss ? 0xff8a2e : e.elite ? 0x8fd0ff : 0xbba8ff;
    this.burst(e.x, e.z, e.boss ? 2.4 : e.elite ? 1.4 : 0.9, deathColor, e.boss ? 46 : e.elite ? 16 : 8);
    this.flare.emit(e.x, e.fly ? 1.5 : 0.9, e.z, e.boss ? 2.6 : 0.8, deathColor, e.boss ? 0.6 : 0.26, 1);
    if (e.boss || e.elite) {
      this.spawnRing(e.x, e.z, deathColor, e.boss ? 0.7 : 0.45, e.boss ? 6 : 2.2, 0.5);
      this.trail.emit(e.x, 0.6, e.z, e.boss ? 3.4 : 1.4, deathColor, 0.5);
    }
    // xp gems
    const xpVal = def.xp || 1;
    const drops = e.boss ? 8 : e.elite ? 2 : 1;
    for (let i = 0; i < drops; i++) {
      const a = this.rng() * TAU;
      const r = e.boss ? 1.8 + this.rng() * 2 : 0.2 + this.rng() * 0.5;
      this.gems.push({
        x: e.x + Math.cos(a) * r,
        z: e.z + Math.sin(a) * r,
        y: 0.4,
        vx: 0,
        vz: 0,
        value: Math.max(1, Math.round(xpVal / drops)),
        t: this.rng() * 6,
      });
    }
    // egg shards (gems) from elites/bosses
    if (e.boss) this.gemsEarned += 12;
    else if (e.elite) this.gemsEarned += 2;
    else if (this.rng() < 0.03) this.gemsEarned += 1;

    if (e.boss) {
      this.onEvent('bossKilled');
      if (e.group) {
        this.scene.remove(e.group);
        e.group.traverse((o) => {
          if (o.geometry) o.geometry.dispose();
          if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => m.dispose());
        });
      }
      if (this.boss === e) this.boss = null;
      if (this.bossIndex >= BOSS_TIMES.length) {
        this.finish(true, 'victory');
      }
    }
    this.sfx?.kill?.();
  }

  /* ------------------------------------------------------------ enemies -- */

  spawnWave() {
    const t = this.time;
    const pool = [['slime', 1]];
    if (t > 12) pool.push(['bat', 0.7]);
    if (t > 28) pool.push(['goblin', 1]);
    if (t > 50) pool.push(['skeleton', 0.8]);
    if (t > 85) pool.push(['golem', 0.18]);
    if (t > 120) pool.push(['golem', 0.3], ['skeleton', 1]);
    const count = t > 100 ? 5 : t > 30 ? 4 : 3;
    for (let i = 0; i < count; i++) {
      const total = pool.reduce((s, p) => s + p[1], 0);
      let r = this.rng() * total;
      let type = 'slime';
      for (const [k, w] of pool) {
        r -= w;
        if (r < 0) {
          type = k;
          break;
        }
      }
      this.spawnEnemy(type);
    }
  }

  spawnEnemy(type) {
    if (this.enemies.filter((e) => e.active).length >= MAX_ENEMIES) return null;
    const def = ENEMY_TYPES[type];
    if (!def) return null;
    const scale = 1 + this.time / 70;
    // spawn on the ring just outside the camera's visible ground rectangle:
    // monsters walk in from beyond the screen edge, never pop in on it
    this.placeCamera();
    const spot = this.offscreenPoint(0.9, 2.4);
    const slot = this.enemies.find((e) => !e.active);
    const e = slot || {};
    e.active = true;
    e.dead = false;
    e.type = type;
    e.elite = !!def.elite;
    e.boss = false;
    e.fly = !!def.fly;
    e.x = spot.x;
    e.z = spot.z;
    // flyers come over the top instead of through the ground
    e.y = def.y || 0;
    e.hp = def.hp * scopeHp(this.time) * (def.elite ? 1 + this.time / 120 : 1);
    e.maxHp = e.hp;
    e.speed = def.speed * (1 + Math.min(0.35, this.time / 400));
    e.dmg = def.dmg * (1 + this.time / 200);
    e.radius = def.radius * ENEMY_SCALE;
    e.flash = 0;
    e.slowT = 0;
    e.burnT = 0;
    e.poisonT = 0;
    e.kx = 0;
    e.kz = 0;
    e.bob = this.rng() * TAU;
    e.height = 0;
    e.scale = (def.elite ? 1.25 : 0.92) + this.rng() * 0.12;
    if (!slot) this.enemies.push(e);
    return e;
  }

  spawnBoss(kind) {
    const def = BOSSES[kind];
    const group = buildBoss(kind);
    // bosses also enter from beyond the screen edge, a little further out so
    // the arrival reads as an approach rather than a pop-in
    this.placeCamera();
    const spot = this.offscreenPoint(2.5, 3.5);
    group.scale.setScalar(BOSS_SCALE);
    group.position.set(spot.x, 0, spot.z);
    this.scene.add(group);
    this.boss = {
      boss: true,
      kind,
      type: null,
      group,
      x: spot.x,
      z: spot.z,
      hp: 180 * def.hpMul * (1 + this.time / 150),
      maxHp: 0,
      speed: 1.25,
      dmg: def.dmg,
      radius: def.radius * BOSS_SCALE,
      height: def.height * BOSS_SCALE,
      flash: 0,
      slowT: 0,
      burnT: 0,
      poisonT: 0,
      kx: 0,
      kz: 0,
      alive: true,
      dead: false,
      cdb: 2.2,
      name: def.name,
      bob: 0,
    };
    this.boss.maxHp = this.boss.hp;
    this.onEvent('bossSpawn', { name: def.name });
    this.sfx?.boss?.();
  }

  updateEnemies(dt) {
    const hx = this.hero.x;
    const hz = this.hero.z;
    const counts = {};
    for (const e of this.enemies) {
      if (!e.active) continue;
      counts[e.type] = (counts[e.type] || 0) + 1;
      const dx = hx - e.x;
      const dz = hz - e.z;
      const d = Math.hypot(dx, dz) || 1;
      let sp = e.speed;
      if (e.slowT > 0) {
        e.slowT -= dt;
        sp *= 0.5;
      }
      if (e.poisonT > 0 || e.burnT > 0) {
        const dotEl = e.burnT > 0 ? 'fire' : 'forest';
        e.poisonT = Math.max(0, e.poisonT - dt);
        e.burnT = Math.max(0, e.burnT - dt);
        e.dotT = (e.dotT || 0) + dt;
        if (e.dotT > 0.4) {
          e.dotT = 0;
          this.hitEnemy(e, this.stats.atk * 0.16, { element: dotEl });
          if (e.dead) continue;
        }
      }
      // contact with player handled by distance below
      const reach = e.radius + HERO_RADIUS;
      if (d > reach) {
        e.x += (dx / d) * sp * dt;
        e.z += (dz / d) * sp * dt;
      } else if (this.hero.invuln <= 0 && this.hp > 0) {
        this.damageHero(e.dmg);
        this.pushEnemy(e, hx, hz, 4);
      }
      if (e.kx || e.kz) {
        e.x += e.kx * dt;
        e.z += e.kz * dt;
        e.kx *= 0.86;
        e.kz *= 0.86;
        if (Math.abs(e.kx) < 0.02) e.kx = 0;
        if (Math.abs(e.kz) < 0.02) e.kz = 0;
      }
      e.bob += dt * (e.fly ? 9 : 4);
      e.height = e.fly ? Math.sin(e.bob) * 0.12 : 0;
      if (e.flash > 0) e.flash -= dt;
    }

    // write instanced matrices
    const dummy = new THREE.Object3D();
    const byType = {};
    for (const type of Object.keys(this.enemyMeshes)) byType[type] = [];
    for (const e of this.enemies) {
      if (!e.active || !byType[e.type]) continue;
      byType[e.type].push(e);
    }
    let shadowIdx = 0;
    const maxShadow = this.shadowMesh.instanceMatrix.count;
    for (const [type, mesh] of Object.entries(this.enemyMeshes)) {
      const list = byType[type].slice(0, ENEMY_TYPES[type].cap);
      mesh.count = list.length;
      if (type === 'slime') {
        this.slimeCoreMesh.count = Math.min(list.length, this.slimeCoreMesh.instanceMatrix.count);
        this.slimeFaceMesh.count = Math.min(list.length, this.slimeFaceMesh.instanceMatrix.count);
      }
      list.forEach((e, i) => {
        // --- pose: every family gets its own bounce so the horde never looks
        // like a single rigid object sliding around
        const b = e.bob;
        let sy = 1;
        let sxz = 1;
        let lift = 0;
        let roll = 0;
        if (type === 'slime') {
          const hop = Math.sin(b * 2);
          sy = 1 + hop * 0.15;
          sxz = 1 - hop * 0.11;
          lift = Math.max(0, hop) * 0.06;
        } else if (type === 'bat') {
          const flap = Math.sin(b);
          roll = flap * 0.3;
          sy = 1 + Math.sin(b * 2) * 0.05;
          lift = flap * 0.05;
        } else if (type === 'goblin') {
          const step = Math.sin(b);
          sy = 1 + Math.abs(step) * 0.05;
          lift = Math.abs(step) * 0.035;
          roll = step * 0.07;
        } else if (type === 'skeleton') {
          const step = Math.sin(b);
          sy = 1 + Math.abs(step) * 0.035;
          lift = Math.abs(step) * 0.02;
          roll = step * 0.05;
        } else {
          const sway = Math.sin(b * 0.5);
          sy = 1 + sway * 0.03;
          sxz = 1 - sway * 0.02;
          roll = sway * 0.03;
        }
        const hover = e.fly ? (0.9 + Math.sin(b) * 0.12) * ENEMY_SCALE : 0;
        dummy.position.set(e.x, hover + lift, e.z);
        dummy.rotation.set(0, Math.atan2(this.hero.x - e.x, this.hero.z - e.z), roll);
        const sq = e.flash > 0 ? 1.1 : 1;
        const s = e.scale * ENEMY_SCALE;
        dummy.scale.set(s * sq * sxz, (s / sq) * sy, s * sq * sxz);
        dummy.updateMatrix();
        mesh.setMatrixAt(i, dummy.matrix);

        // hit flash: white-hot core tinted by the element that struck it
        if (e.flash > 0) {
          const f = Math.min(1, e.flash / 0.12);
          const t = tintFor(e.flashEl);
          mesh.instanceColor.setXYZ(i, 1 + (t.r * 2.6 - 1) * f, 1 + (t.g * 2.6 - 1) * f, 1 + (t.b * 2.6 - 1) * f);
        } else {
          const v = e.elite ? 1.06 : 1;
          mesh.instanceColor.setXYZ(i, v, v, v);
        }

        // slime core follows the same bounce so the jelly stays coherent
        if (type === 'slime' && i < this.slimeCoreMesh.count) {
          dummy.position.set(e.x, hover + lift, e.z);
          dummy.rotation.set(0, Math.atan2(this.hero.x - e.x, this.hero.z - e.z), 0);
          dummy.scale.set(s * 0.92 * sxz, s * 0.92 * sy, s * 0.92 * sxz);
          dummy.updateMatrix();
          this.slimeCoreMesh.setMatrixAt(i, dummy.matrix);
          this.slimeFaceMesh.setMatrixAt(i, dummy.matrix);
        }

        // shadow
        if (shadowIdx < maxShadow) {
          dummy.position.set(e.x, 0.02, e.z);
          dummy.rotation.set(-Math.PI / 2, 0, 0);
          dummy.scale.setScalar(e.radius * 1.55 * (e.fly ? 0.65 : 1));
          dummy.updateMatrix();
          this.shadowMesh.setMatrixAt(shadowIdx, dummy.matrix);
          shadowIdx++;
        }
      });
      mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
      if (type === 'slime') {
        this.slimeCoreMesh.count = list.length;
        this.slimeCoreMesh.instanceMatrix.needsUpdate = true;
        this.slimeFaceMesh.count = list.length;
        this.slimeFaceMesh.instanceMatrix.needsUpdate = true;
      }
    }
    // hero shadow
    if (shadowIdx < maxShadow) {
      dummy.position.set(this.hero.x, 0.02, this.hero.z);
      dummy.rotation.set(-Math.PI / 2, 0, 0);
      dummy.scale.setScalar(1.1 * PLAYER_SCALE);
      dummy.updateMatrix();
      this.shadowMesh.setMatrixAt(shadowIdx, dummy.matrix);
      shadowIdx++;
    }
    // boss shadow (soft, wide)
    if (this.boss && this.boss.alive && shadowIdx < maxShadow) {
      dummy.position.set(this.boss.x, 0.025, this.boss.z);
      dummy.rotation.set(-Math.PI / 2, 0, 0);
      dummy.scale.setScalar(this.boss.radius * 2.1);
      dummy.updateMatrix();
      this.shadowMesh.setMatrixAt(shadowIdx, dummy.matrix);
      shadowIdx++;
    }
    this.shadowMesh.count = shadowIdx;
    this.shadowMesh.instanceMatrix.needsUpdate = true;
  }

  damageHero(amount) {
    if (this.hero.invuln > 0) return;
    let dmg = amount;
    if (this.shield > 0) {
      const absorbed = Math.min(this.shield, dmg);
      this.shield -= absorbed;
      dmg -= absorbed;
      this.burst(this.hero.x, this.hero.z, 0.8, 0xffd35c, 6);
    }
    if (dmg > 0) this.hp = Math.max(0, this.hp - dmg);
    this.hero.invuln = 0.75;
    this.hero.hurtFlash = 0.4;
    this.camShake = Math.min(0.5, this.camShake + 0.28);
    this.sfx?.hurt?.();
  }

  /* --------------------------------------------------------- projectiles -- */

  updateProjectiles(dt) {
    const next = [];
    for (const p of this.projectiles) {
      p.life -= dt;
      if (p.life <= 0) continue;
      if (p.homing) {
        const t = this.nearestEnemy(p.x, p.z, 9);
        if (t) {
          const a = Math.atan2(t.x - p.x, t.z - p.z);
          const sp = Math.hypot(p.vx, p.vz);
          const cur = Math.atan2(p.vx, p.vz);
          let diff = a - cur;
          while (diff > Math.PI) diff -= TAU;
          while (diff < -Math.PI) diff += TAU;
          const turn = clamp(diff, -p.homing * dt, p.homing * dt);
          const na = cur + turn;
          p.vx = Math.sin(na) * sp;
          p.vz = Math.cos(na) * sp;
        }
      }
      p.x += p.vx * dt;
      p.z += p.vz * dt;
      p.trailT = (p.trailT || 0) + dt;
      if (p.trailT > 0.03) {
        p.trailT = 0;
        // glowing comet tail: soft sprites that shrink and fade behind the shot
        this.trail.emit(p.x, p.y, p.z, p.r * 3.4, p.color, 0.2);
        if (this.rng() < 0.35) this.spark(p.x, p.y, p.z, p.kind, 1);
      }
      // collision
      let hitSomething = false;
      for (const e of this.enemies) {
        if (!e.active || p.hits.has(e)) continue;
        const rr = (e.radius + p.r) ** 2;
        if (dist2(p.x, p.z, e.x, e.z) < rr) {
          p.hits.add(e);
          this.hitEnemy(e, p.dmg, { crit: p.crit, element: p.kind });
          if (p.burn) e.burnT = Math.max(e.burnT, 2.2);
          if (p.slow) e.slowT = Math.max(e.slowT, 1.4);
          if (p.push) this.pushEnemy(e, p.x, p.z, p.push);
          hitSomething = true;
          if (p.bounces && p.bounces > 0) {
            const t = this.nearestEnemyExcluding(p.x, p.z, 8, p.hits);
            if (t) {
              const a = Math.atan2(t.x - p.x, t.z - p.z);
              const sp = Math.hypot(p.vx, p.vz);
              p.vx = Math.sin(a) * sp;
              p.vz = Math.cos(a) * sp;
              p.bounces--;
              p.life = Math.max(p.life, 0.6);
              p.hits = new Set(p.hits);
              continue;
            }
          }
          if (p.pierce > 0) {
            p.pierce--;
          } else {
            p.life = 0;
            break;
          }
        }
      }
      if (p.life <= 0) continue;
      if (this.boss && this.boss.alive && !p.hits.has(this.boss)) {
        if (dist2(p.x, p.z, this.boss.x, this.boss.z) < (this.boss.radius + p.r) ** 2) {
          p.hits.add(this.boss);
          this.hitEnemy(this.boss, p.dmg, { crit: p.crit, element: p.kind });
          if (p.pierce > 0) p.pierce--;
          else p.life = 0;
        }
      }
      if (p.life > 0) next.push(p);
    }
    this.projectiles = next;

    // draw: white-hot elongated core + billboard glow shell
    const dummy = new THREE.Object3D();
    const q = this.camera.quaternion;
    const n = Math.min(this.projectiles.length, 180);
    this.projMesh.count = n;
    this.projGlow.count = n;
    for (let i = 0; i < n; i++) {
      const p = this.projectiles[i];
      const pulse = 1 + Math.sin(this.time * 22 + i) * 0.12;
      const c = COLOR_CACHE(p.color);
      dummy.position.set(p.x, p.y, p.z);
      dummy.rotation.set(0, Math.atan2(p.vx, p.vz), 0);
      dummy.scale.set(p.r * 0.85 * pulse, p.r * 0.85 * pulse, p.r * 2.2 * pulse);
      dummy.updateMatrix();
      this.projMesh.setMatrixAt(i, dummy.matrix);
      // core stays near-white so it reads as energy, colour lives in the halo
      this.projMesh.instanceColor.setXYZ(i, 0.85 + c.r * 0.5, 0.85 + c.g * 0.5, 0.85 + c.b * 0.5);

      dummy.position.set(p.x, p.y, p.z);
      dummy.quaternion.copy(q);
      dummy.scale.setScalar(p.r * 4.2 * pulse);
      dummy.updateMatrix();
      this.projGlow.setMatrixAt(i, dummy.matrix);
      this.projGlow.instanceColor.setXYZ(i, c.r, c.g, c.b);
    }
    this.projMesh.instanceMatrix.needsUpdate = true;
    this.projMesh.instanceColor.needsUpdate = true;
    this.projGlow.instanceMatrix.needsUpdate = true;
    this.projGlow.instanceColor.needsUpdate = true;
  }

  nearestEnemyExcluding(x, z, maxDist, exclude) {
    let best = null;
    let bd = maxDist * maxDist;
    for (const e of this.enemies) {
      if (!e.active || exclude.has(e)) continue;
      const d = dist2(x, z, e.x, e.z);
      if (d < bd) {
        bd = d;
        best = e;
      }
    }
    return best;
  }

  /* -------------------------------------------------------------- boss -- */

  updateBoss(dt) {
    const b = this.boss;
    if (!b) return;
    b.flash = Math.max(0, b.flash - dt);
    const dx = this.hero.x - b.x;
    const dz = this.hero.z - b.z;
    const d = Math.hypot(dx, dz) || 1;
    const sp = b.speed * (b.slowT > 0 ? 0.5 : 1);
    if (b.slowT > 0) b.slowT -= dt;
    if (d > b.radius + HERO_RADIUS) {
      b.x += (dx / d) * sp * dt;
      b.z += (dz / d) * sp * dt;
    } else if (this.hero.invuln <= 0) {
      this.damageHero(b.dmg);
    }
    b.group.position.set(b.x, Math.sin(this.time * 2) * 0.05, b.z);
    b.group.rotation.y = Math.atan2(dx, dz);
    // boss idle animation: club sway, orbiting shards, pulsing aura
    const parts = b.group.userData.parts;
    if (parts) {
      if (parts.club) parts.club.rotation.z = 0.55 + Math.sin(this.time * 1.8) * 0.14;
      if (parts.headClub) parts.headClub.position.y = 1.78 + Math.sin(this.time * 1.8) * 0.05;
      if (parts.shards) {
        parts.shards.forEach((s, i) => {
          s.rotation.y = this.time * 0.7 + i;
          s.rotation.x = Math.sin(this.time * 0.9 + i) * 0.4;
        });
      }
      if (parts.aura) {
        parts.aura.rotation.z = this.time * 0.9;
        parts.aura.scale.setScalar(1 + Math.sin(this.time * 3) * 0.06);
      }
      if (parts.ring) parts.ring.rotation.z = this.time * 0.6;
      if (parts.heart) parts.heart.scale.setScalar(1 + Math.sin(this.time * 4) * 0.08);
    }
    // stomp / radial burst
    b.cdb -= dt;
    if (b.cdb <= 0) {
      b.cdb = 3.6;
      const n = 10;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * TAU + this.time;
        this.bullets.push({
          x: b.x,
          z: b.z,
          vx: Math.sin(a) * 5.2,
          vz: Math.cos(a) * 5.2,
          life: 3.2,
          dmg: b.dmg * 0.5,
          r: 0.28,
        });
      }
      this.spawnRing(b.x, b.z, 0xff6a3c, 0.4, 2.6, 0.6);
      this.sfx?.boss?.();
    }
    // burn/poison dots
    if (b.burnT > 0 || b.poisonT > 0) {
      b.burnT = Math.max(0, b.burnT - dt);
      b.poisonT = Math.max(0, b.poisonT - dt);
      b.dotT = (b.dotT || 0) + dt;
      if (b.dotT > 0.4) {
        b.dotT = 0;
        this.hitEnemy(b, this.stats.atk * 0.16, { element: 'fire' });
      }
    }
  }

  updateBullets(dt) {
    const next = [];
    for (const b of this.bullets) {
      b.life -= dt;
      b.x += b.vx * dt;
      b.z += b.vz * dt;
      b.t = (b.t || 0) + dt;
      if (b.t > 0.05) {
        b.t = 0;
        this.trail.emit(b.x, 0.9 * ENEMY_SCALE + 0.1, b.z, 0.7, 0xff4d6d, 0.22);
      }
      if (dist2(b.x, b.z, this.hero.x, this.hero.z) < (b.r + HERO_RADIUS) ** 2) {
        this.damageHero(b.dmg);
        this.flare.emit(b.x, 0.6, b.z, 0.7, 0xff5a7a, 0.24, 1);
        b.life = 0;
      }
      if (b.life > 0) next.push(b);
    }
    this.bullets = next;
    const dummy = new THREE.Object3D();
    const n = Math.min(this.bullets.length, 80);
    this.bulletMesh.count = n;
    for (let i = 0; i < n; i++) {
      const b = this.bullets[i];
      dummy.position.set(b.x, 0.9 * ENEMY_SCALE, b.z);
      const pulse = 1 + Math.sin(this.time * 18 + i) * 0.14;
      dummy.scale.setScalar(b.r * 1.6 * pulse);
      dummy.rotation.set(0, this.time * 8 + i, 0);
      dummy.updateMatrix();
      this.bulletMesh.setMatrixAt(i, dummy.matrix);
    }
    this.bulletMesh.instanceMatrix.needsUpdate = true;
  }

  /* --------------------------------------------------------------- gems -- */

  updateGems(dt) {
    const magnet = this.stats.magnet;
    const next = [];
    const dummy = new THREE.Object3D();
    let n = 0;
    for (const g of this.gems) {
      g.t += dt;
      const dx = this.hero.x - g.x;
      const dz = this.hero.z - g.z;
      const d = Math.hypot(dx, dz) || 1;
      if (d < magnet) {
        const pull = 6 + (1 - d / magnet) * 26;
        g.x += (dx / d) * pull * dt;
        g.z += (dz / d) * pull * dt;
      }
      if (d < 0.45) {
        this.addXp(g.value);
        this.spark(g.x, 0.8, g.z, this.stats.element, 2);
        this.sfx?.pickup?.();
        continue;
      }
      if (n < 320) {
        dummy.position.set(g.x, 0.34 + Math.sin(g.t * 4 + g.x) * 0.06, g.z);
        dummy.rotation.set(0, g.t * 2.4, 0);
        dummy.scale.setScalar(g.value >= 5 ? 0.17 : g.value >= 2 ? 0.13 : 0.1);
        dummy.updateMatrix();
        this.gemMesh.setMatrixAt(n, dummy.matrix);
        const c = g.value >= 5 ? 0xffd35c : g.value >= 2 ? 0x8fe6ff : 0x9ff5dc;
        const col = COLOR_CACHE(c);
        this.gemMesh.instanceColor.setXYZ(n, col.r, col.g, col.b);
        // soft halo underneath so a dropped gem is visible in a crowd
        dummy.position.set(g.x, 0.18, g.z);
        dummy.quaternion.copy(this.camera.quaternion);
        dummy.scale.setScalar(g.value >= 5 ? 1.0 : 0.7);
        dummy.updateMatrix();
        this.gemGlow.setMatrixAt(n, dummy.matrix);
        this.gemGlow.instanceColor.setXYZ(n, col.r, col.g, col.b);
        n++;
      }
      if (g.t < 90) next.push(g);
    }
    this.gems = next;
    this.gemMesh.count = n;
    this.gemGlow.count = n;
    this.gemMesh.instanceMatrix.needsUpdate = true;
    this.gemGlow.instanceMatrix.needsUpdate = true;
    this.gemGlow.instanceColor.needsUpdate = true;
    if (this.gemMesh.instanceColor) this.gemMesh.instanceColor.needsUpdate = true;
  }

  addXp(v) {
    this.xp += v * this.stats.xpMul;
    while (this.xp >= this.xpNeed) {
      this.xp -= this.xpNeed;
      this.level++;
      this.xpNeed = xpForLevel(this.level);
      this.pendingLevels++;
    }
    if (this.pendingLevels > 0 && !this.levelupOpen) this.openLevelUp();
  }

  openLevelUp() {
    this.levelupOpen = true;
    this.paused = true;
    this.sfx?.levelup?.();
    const cards = rollCards(this.levels, this.level, this.rng, 3);
    this.onLevelUp(cards, this.level);
  }

  takeUpgrade(id) {
    const def = UPGRADE_BY_ID[id];
    if (!def) return;
    this.levels[id] = (this.levels[id] || 0) + 1;
    if (id === 'maxhp') {
      const before = this.maxHp;
      this.stats = computeStats(this.dragon, { perms: this.perms, run: { levels: this.levels } });
      this.maxHp = this.stats.maxHp;
      this.hp = Math.min(this.maxHp, this.hp + (this.maxHp - before) + this.maxHp * 0.1);
    } else {
      this.stats = computeStats(this.dragon, { perms: this.perms, run: { levels: this.levels } });
      this.maxHp = this.stats.maxHp;
    }
    this.pendingLevels = Math.max(0, this.pendingLevels - 1);
    this.levelupOpen = false;
    if (this.pendingLevels > 0) {
      // another level is queued: reopen with fresh cards
      setTimeout(() => {
        if (!this.levelupOpen && !this.ended) this.openLevelUp();
      }, 260);
    } else {
      this.paused = false;
      this.last = performance.now();
    }
  }

  /* ------------------------------------------------------- 3d fx helpers -- */

  spark(x, y, z, element, count = 1) {
    const color =
      typeof element === 'string' ? ELEMENTS[element]?.color || '#ffffff' : '#ffffff';
    const c = new THREE.Color(color);
    for (let i = 0; i < count; i++) {
      const p = this.particles[this.particleCursor];
      this.particleCursor = (this.particleCursor + 1) % this.particles.length;
      p.x = x + (this.rng() - 0.5) * 0.3;
      p.y = y + (this.rng() - 0.5) * 0.3;
      p.z = z + (this.rng() - 0.5) * 0.3;
      p.vx = (this.rng() - 0.5) * 3.2;
      p.vy = this.rng() * 2.4 + 0.4;
      p.vz = (this.rng() - 0.5) * 3.2;
      p.life = 0.35 + this.rng() * 0.3;
      p.max = p.life;
      p.r = c.r;
      p.g = c.g;
      p.b = c.b;
      p.grav = -5;
    }
  }

  burst(x, z, scale, color, count = 10) {
    const c = new THREE.Color(color);
    for (let i = 0; i < count; i++) {
      const p = this.particles[this.particleCursor];
      this.particleCursor = (this.particleCursor + 1) % this.particles.length;
      const a = this.rng() * TAU;
      const sp = (1.5 + this.rng() * 5) * scale;
      p.x = x;
      p.y = 0.5 + this.rng() * 0.7;
      p.z = z;
      p.vx = Math.cos(a) * sp;
      p.vy = 1 + this.rng() * 3.5 * scale;
      p.vz = Math.sin(a) * sp;
      p.life = 0.3 + this.rng() * 0.45;
      p.max = p.life;
      p.r = c.r;
      p.g = c.g;
      p.b = c.b;
      p.grav = -7;
    }
  }

  updateParticles(dt) {
    const pos = this.particleGeo.attributes.position.array;
    const col = this.particleGeo.attributes.color.array;
    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];
      if (p.life > 0) {
        p.life -= dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.z += p.vz * dt;
        p.vy += p.grav * dt;
        const k = Math.max(0, p.life / p.max);
        pos[i * 3] = p.x;
        pos[i * 3 + 1] = p.y;
        pos[i * 3 + 2] = p.z;
        col[i * 3] = p.r * k;
        col[i * 3 + 1] = p.g * k;
        col[i * 3 + 2] = p.b * k;
        if (p.life <= 0) {
          pos[i * 3 + 1] = -999;
          col[i * 3] = col[i * 3 + 1] = col[i * 3 + 2] = 0;
        }
      }
    }
    this.particleGeo.attributes.position.needsUpdate = true;
    this.particleGeo.attributes.color.needsUpdate = true;
  }

  spawnRing(x, z, color, dur, radius, width = 0.4) {
    this.rings.spawn(x, z, color, dur, radius, width);
  }

  updateRings(dt) {
    this.rings.update(dt);
    if (this.boltLife > 0) {
      this.boltLife -= dt;
      this.bolts.material.opacity = Math.max(0, this.boltLife / 0.28) * 0.9;
      if (this.boltLife <= 0) this.bolts.visible = false;
    }
    for (const b of this.beams.children) {
      if (!b.visible) continue;
      b.userData.life -= dt;
      const k = Math.max(0, b.userData.life / b.userData.max);
      b.material.opacity = k * 0.9;
      b.scale.z = b.userData.len * (1 - k * 0.3);
      if (b.userData.life <= 0) b.visible = false;
    }
  }

  drawBolts(pts, dur) {
    let i = 0;
    for (let s = 0; s < pts.length; s += 2) {
      const a = pts[s];
      const b = pts[s + 1];
      const segs = 4;
      let px = a[0];
      let py = a[1];
      let pz = a[2];
      for (let k = 1; k <= segs; k++) {
        const t = k / segs;
        const jitter = k === segs ? 0 : 0.35;
        const nx = lerp(a[0], b[0], t) + (this.rng() - 0.5) * jitter;
        const ny = lerp(a[1], b[1], t) + (this.rng() - 0.5) * jitter;
        const nz = lerp(a[2], b[2], t) + (this.rng() - 0.5) * jitter;
        if (i + 5 < this.boltPos.length) {
          this.boltPos[i++] = px;
          this.boltPos[i++] = py;
          this.boltPos[i++] = pz;
          this.boltPos[i++] = nx;
          this.boltPos[i++] = ny;
          this.boltPos[i++] = nz;
        }
        px = nx;
        py = ny;
        pz = nz;
      }
    }
    for (; i < this.boltPos.length; i++) this.boltPos[i] = 0;
    this.boltGeo.attributes.position.needsUpdate = true;
    this.bolts.visible = true;
    this.bolts.material.opacity = 0.9;
    this.boltLife = dur;
  }

  spawnBeam(x, z, angle, len, dur) {
    const beam = this.beams.children.find((b) => !b.visible) || this.beams.children[0];
    beam.visible = true;
    beam.position.set(x + Math.sin(angle) * len * 0.5, 1.0, z + Math.cos(angle) * len * 0.5);
    beam.rotation.set(0, angle, 0);
    beam.scale.set(1, 1, len);
    beam.userData = { life: dur, max: dur, len };
    beam.material.color.setHex(parseInt(this.stats.elementMeta.color.slice(1), 16));
    beam.material.opacity = 0.9;
  }

  /* --------------------------------------------------------------- end -- */

  addDamageNumber(x, y, z, value, crit, element) {
    if (this.damageNumbers.length > 40) this.damageNumbers.shift();
    // small scatter so simultaneous hits on the same body stay legible
    this.damageNumbers.push({
      x: x + (this.rng() - 0.5) * 0.55,
      z: z + (this.rng() - 0.5) * 0.42,
      y,
      value,
      crit,
      el: element || this.stats.element,
      t: 0,
      life: crit ? 0.95 : 0.78,
      vx: (this.rng() - 0.5) * 0.7,
      vz: (this.rng() - 0.5) * 0.3,
    });
  }

  /**
   * Bring the dragon back after a defeat (rewarded ad revive).
   * Full HP, a few seconds of invulnerability, and enemies pushed away so the
   * run does not end again the same frame.
   */
  revive(invulnSec = 3) {
    if (!this.ok) return false;
    this.ended = false;
    this.paused = false;
    this.levelupOpen = false;
    this.gameOverReason = null;
    this.hp = this.maxHp;
    this.shield = 0;
    this.hero.invuln = Math.max(this.hero.invuln || 0, invulnSec);
    this.hero.hurtFlash = 0;
    this.camShake = 0;
    this.hasteT = Math.max(this.hasteT || 0, 1.2);
    for (const e of this.enemies) {
      if (e.active) this.pushEnemy(e, this.hero.x, this.hero.z, 7);
    }
    for (const b of this.bullets) b.life = 0;
    this.burst(this.hero.x, this.hero.z, 2.4, 0xffd35c, 22);
    this.burst(this.hero.x, this.hero.z, 1.2, 0x9cf6ff, 14);
    this.last = performance.now();
    this.sfx?.levelup?.();
    this.onHud?.(this.hudState());
    return true;
  }

  finish(win, reason) {
    if (this.ended) return;
    this.ended = true;
    this.paused = true;
    this.gameOverReason = reason;
    const result = {
      win,
      time: this.time,
      wave: this.wave,
      kills: this.kills,
      level: this.level,
      gold: this.goldEarned,
      gems: this.gemsEarned,
      dragon: this.dragon,
      element: this.stats.element,
      reason,
    };
    if (win) this.sfx?.victory?.();
    else this.sfx?.defeat?.();
    this.onEnd(result);
  }

  hudState() {
    const boss = this.boss;
    return {
      hp: this.hp,
      maxHp: this.maxHp,
      shield: this.shield,
      xp: this.xp,
      xpNeed: this.xpNeed,
      level: this.level,
      time: this.time,
      wave: this.wave,
      kills: this.kills,
      gold: this.goldEarned,
      gems: this.gemsEarned,
      enemies: this.enemies.filter((e) => e.active).length,
      projectiles: this.projectiles.length,
      gemsOnGround: this.gems.length,
      bossName: boss ? boss.name : null,
      bossHpPct: boss ? boss.hp / boss.maxHp : 0,
      haste: this.hasteT > 0 ? this.hasteT : 0,
      paused: this.paused,
    };
  }

  /* ------------------------------------------------------------ render -- */

  render(dt = 0.016) {
    if (!this.ok) return;
    const shake = this.camShake;
    if (shake > 0) this.camShake = Math.max(0, shake - dt * 1.6);
    this.placeCamera();
    if (shake > 0) {
      const sx = (this.rng() - 0.5) * shake * 1.0;
      const sz = (this.rng() - 0.5) * shake * 1.0;
      this.camera.position.x += sx;
      this.camera.position.z += sz;
    }
    // billboard FX and ambient terrain keep breathing even while paused
    this.trail.update(Math.min(dt, 0.05), this.camera);
    this.flare.update(Math.min(dt, 0.05), this.camera);
    this.terrain.update(Math.min(dt, 0.05), this.camera);
    this.renderer.render(this.scene, this.camera);
    this.renderOverlay(dt);
  }

  renderOverlay(dt) {
    const ctx = this.octx;
    if (!ctx) return;
    const dpr = this.odpr || 1;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, this.vw, this.vh);

    // damage numbers — outlined, punch-scaled, element coloured
    const cam = this.camera;
    const v = new THREE.Vector3();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round';
    if (this._vignette) {
      ctx.fillStyle = this._vignette;
      ctx.fillRect(0, 0, this.vw, this.vh);
    }
    if (this.hero && this.hero.hurtFlash > 0) {
      const f = Math.min(1, this.hero.hurtFlash / 0.4);
      ctx.fillStyle = `rgba(255,40,70,${0.2 * f})`;
      ctx.fillRect(0, 0, this.vw, this.vh);
    }
    for (const d of this.damageNumbers) {
      d.t += dt;
      const k = d.t / d.life;
      if (k >= 1) continue;
      const rise = Math.pow(k, 0.62) * 1.35;
      v.set(d.x + d.vx * k, d.y + rise, d.z).project(cam);
      if (v.z > 1) continue;
      const sx = (v.x * 0.5 + 0.5) * this.vw;
      const sy = (-v.y * 0.5 + 0.5) * this.vh;
      // a point exactly on the camera plane projects to non-finite values
      if (!Number.isFinite(sx) || !Number.isFinite(sy)) continue;
      const alpha = k < 0.62 ? 1 : 1 - (k - 0.62) / 0.38;
      const punch = d.crit ? 1 + 0.9 * Math.exp(-d.t * 18) : 1 + 0.45 * Math.exp(-d.t * 22);
      const rawSize = (d.crit ? 26 : 17) * punch * (1 - k * 0.2);
      const size = Number.isFinite(rawSize) && rawSize > 4 ? rawSize : 16;
      const el = ELEMENTS[d.el] || ELEMENTS.white;
      const base = d.crit ? '#ffd35c' : el?.color || '#ffffff';
      const text = `${d.value}`;
      ctx.globalAlpha = alpha;
      ctx.font = `900 ${size.toFixed(1)}px 'Pretendard', system-ui, sans-serif`;
      // dark outline keeps the number readable over any floor or horde
      ctx.lineWidth = Math.max(2.2, size * 0.18);
      ctx.strokeStyle = 'rgba(8,4,18,0.95)';
      ctx.strokeText(text, sx, sy);
      if (d.crit) {
        ctx.lineWidth = Math.max(1.5, size * 0.11);
        ctx.strokeStyle = 'rgba(255,190,80,0.55)';
        ctx.strokeText(text, sx, sy);
      }
      const g = ctx.createLinearGradient(sx, sy - size * 0.7, sx, sy + size * 0.45);
      g.addColorStop(0, '#ffffff');
      g.addColorStop(0.45, d.crit ? '#ffeaa6' : lighten(base, 0.6));
      g.addColorStop(1, base);
      ctx.fillStyle = g;
      ctx.fillText(text, sx, sy);
      // critical hit: little rotating sparkle burst around the number
      if (d.crit && k < 0.42) {
        const a0 = 0.85 * (1 - k / 0.42);
        const r0 = size * 0.72 * punch;
        ctx.strokeStyle = `rgba(255,214,92,${a0})`;
        ctx.lineWidth = 2.2;
        for (let s = 0; s < 4; s++) {
          const a = (s * Math.PI) / 2 + d.t * 3.2;
          ctx.beginPath();
          ctx.moveTo(sx + Math.cos(a) * r0 * 0.55, sy + Math.sin(a) * r0 * 0.45);
          ctx.lineTo(sx + Math.cos(a) * r0, sy + Math.sin(a) * r0 * 0.85);
          ctx.stroke();
        }
      }
    }
    ctx.globalAlpha = 1;
    this.damageNumbers = this.damageNumbers.filter((d) => d.t < d.life);

    // joystick
    if (this.pointer && this.pointer.active && !this.ended) {
      const { ox, oy, x, y } = this.pointer;
      const dx = x - ox;
      const dy = y - oy;
      const len = Math.hypot(dx, dy);
      const maxR = 62;
      const k = Math.min(1, len / maxR);
      const travel = maxR - 34;
      const kx = len ? ox + (dx / len) * travel * k : ox;
      const ky = len ? oy + (dy / len) * travel * k : oy;
      const accent = this.stats.elementMeta.color;
      ctx.beginPath();
      ctx.arc(ox, oy, maxR + 6, 0, TAU);
      ctx.fillStyle = 'rgba(10,5,22,0.42)';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(ox, oy, maxR, 0, TAU);
      ctx.strokeStyle = 'rgba(190,170,255,0.55)';
      ctx.lineWidth = 2.5;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(ox, oy, maxR - 10, 0, TAU);
      ctx.strokeStyle = 'rgba(150,120,255,0.16)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      // direction wedge toward the knob
      if (k > 0.05) {
        const a = Math.atan2(ky - oy, kx - ox);
        ctx.beginPath();
        ctx.moveTo(ox, oy);
        ctx.arc(ox, oy, maxR - 4, a - 0.28, a + 0.28);
        ctx.closePath();
        ctx.fillStyle = 'rgba(190,160,255,0.16)';
        ctx.fill();
      }
      ctx.beginPath();
      ctx.arc(kx, ky, 27, 0, TAU);
      const g = ctx.createRadialGradient(kx - 6, ky - 8, 2, kx, ky, 27);
      g.addColorStop(0, 'rgba(255,255,255,0.98)');
      g.addColorStop(0.45, 'rgba(215,195,255,0.9)');
      g.addColorStop(1, accent);
      ctx.fillStyle = g;
      ctx.shadowColor = accent;
      ctx.shadowBlur = 18;
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = 'rgba(255,255,255,0.75)';
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  }
}

function scopeHp(t) {
  return 1 + t / 55;
}

const _colorCache = new Map();
function COLOR_CACHE(hex) {
  let c = _colorCache.get(hex);
  if (!c) {
    c = new THREE.Color(hex);
    _colorCache.set(hex, c);
  }
  return c;
}

/** Hit-flash tint for an element (white-hot but coloured). */
function tintFor(element) {
  const hex = ELEMENTS[element]?.color || '#ffffff';
  let c = _colorCache.get(hex);
  if (!c) {
    c = new THREE.Color(hex);
    _colorCache.set(hex, c);
  }
  return c;
}

/** Lighten a css colour for the top half of the damage-number gradient. */
const _lightCache = new Map();
function lighten(hex, amount) {
  const key = `${hex}|${amount}`;
  let out = _lightCache.get(key);
  if (out) return out;
  const c = new THREE.Color(hex).lerp(new THREE.Color(0xffffff), amount);
  out = `#${c.getHexString()}`;
  _lightCache.set(key, out);
  return out;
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
