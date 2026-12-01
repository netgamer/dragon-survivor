/**
 * 3D quarter-view survival arena.
 *
 * The dragon is a procedural Three.js character (dragon3d.js) built from the
 * hatched record, monsters and pickups are instanced meshes, and the HUD /
 * damage numbers / joystick draw on a 2D overlay canvas on top.
 */
import * as THREE from 'three';
import { buildDragon3D, radialTexture } from '../dragon3d.js';
import { ENEMY_TYPES, BOSSES, buildBoss, enemyMaterial, enemyGeometry } from './enemies3d.js';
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

function groundTexture(aniso = 4) {
  const s = 512;
  const c = document.createElement('canvas');
  c.width = c.height = s;
  const x = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, s, s);
  g.addColorStop(0, '#232043');
  g.addColorStop(0.5, '#2a2650');
  g.addColorStop(1, '#211d3e');
  x.fillStyle = g;
  x.fillRect(0, 0, s, s);

  // flagstone grid, like the tiled street in 탕탕특공대: it gives the overhead
  // camera a sense of scale and makes movement readable at the small unit size
  const cells = 8;
  const step = s / cells;
  x.strokeStyle = 'rgba(150,140,215,0.16)';
  x.lineWidth = 2;
  for (let i = 0; i <= cells; i++) {
    x.beginPath();
    x.moveTo(i * step, 0);
    x.lineTo(i * step, s);
    x.stroke();
    x.beginPath();
    x.moveTo(0, i * step);
    x.lineTo(s, i * step);
    x.stroke();
  }

  // draw at the 3x3 wrapped offsets so nothing is clipped at a tile edge
  const wrap = (fx, fy, draw) => {
    for (let dx = -1; dx <= 1; dx++) {
      for (let dy = -1; dy <= 1; dy++) {
        const px = fx + dx * s;
        const py = fy + dy * s;
        if (px < -120 || px > s + 120 || py < -120 || py > s + 120) continue;
        draw(px, py);
      }
    }
  };

  // soft moss / mana patches
  for (let i = 0; i < 46; i++) {
    const r = 18 + Math.random() * 46;
    const px = Math.random() * s;
    const py = Math.random() * s;
    const tint = Math.random() > 0.45 ? '70,110,80' : '80,66,150';
    wrap(px, py, (qx, qy) => {
      const rad = x.createRadialGradient(qx, qy, 0, qx, qy, r);
      rad.addColorStop(0, `rgba(${tint},0.055)`);
      rad.addColorStop(1, `rgba(${tint},0)`);
      x.fillStyle = rad;
      x.beginPath();
      x.arc(qx, qy, r, 0, TAU);
      x.fill();
    });
  }

  // small flagstones
  for (let i = 0; i < 40; i++) {
    const w = 10 + Math.random() * 22;
    const h = 7 + Math.random() * 16;
    const px = Math.random() * s;
    const py = Math.random() * s;
    const rot = Math.random() * 0.8;
    const alpha = 0.12 + Math.random() * 0.14;
    wrap(px, py, (qx, qy) => {
      x.save();
      x.translate(qx, qy);
      x.rotate(rot);
      x.fillStyle = `rgba(46,42,72,${alpha})`;
      x.beginPath();
      x.roundRect(-w / 2, -h / 2, w, h, 3);
      x.fill();
      x.strokeStyle = 'rgba(130,120,190,0.07)';
      x.lineWidth = 1;
      x.stroke();
      x.restore();
    });
  }

  // pebbles + grass blades
  for (let i = 0; i < 460; i++) {
    const px = Math.random() * s;
    const py = Math.random() * s;
    const isDot = Math.random() > 0.55;
    const rr = 0.8 + Math.random() * 1.6;
    const a1 = 0.05 + Math.random() * 0.08;
    const dx = (Math.random() - 0.5) * 5;
    const dy = -3 - Math.random() * 6;
    wrap(px, py, (qx, qy) => {
      if (isDot) {
        x.fillStyle = `rgba(160,150,215,${a1})`;
        x.beginPath();
        x.arc(qx, qy, rr, 0, TAU);
        x.fill();
      } else {
        x.strokeStyle = `rgba(96,160,120,${a1 + 0.05})`;
        x.lineWidth = 1;
        x.beginPath();
        x.moveTo(qx, qy);
        x.lineTo(qx + dx, qy + dy);
        x.stroke();
      }
    });
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(11, 11);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = aniso;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  return tex;
}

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

    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(150, 150),
      new THREE.MeshLambertMaterial({ map: groundTexture(Math.min(8, this.renderer.capabilities.getMaxAnisotropy())) })
    );
    ground.rotation.x = -Math.PI / 2;
    this.scene.add(ground);
    this.ground = ground;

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
    // enemies: one instanced mesh per type
    this.enemyMeshes = {};
    this.enemyMat = enemyMaterial();
    for (const [type, def] of Object.entries(ENEMY_TYPES)) {
      const mesh = new THREE.InstancedMesh(enemyGeometry(type), this.enemyMat, def.cap);
      mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      mesh.frustumCulled = false;
      mesh.count = 0;
      // per-instance tint lets a hit flash white without touching vertex colours
      const colors = new Float32Array(def.cap * 3).fill(1);
      mesh.instanceColor = new THREE.InstancedBufferAttribute(colors, 3);
      mesh.instanceColor.setUsage(THREE.DynamicDrawUsage);
      this.scene.add(mesh);
      this.enemyMeshes[type] = mesh;
    }

    // blob shadows for all enemies
    const shadowMat = new THREE.MeshBasicMaterial({
      color: 0x000000,
      transparent: true,
      opacity: 0.3,
      depthWrite: false,
    });
    this.shadowMesh = new THREE.InstancedMesh(new THREE.CircleGeometry(0.5, 12), shadowMat, MAX_ENEMIES + 2);
    this.shadowMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.shadowMesh.frustumCulled = false;
    this.shadowMesh.count = 0;
    this.scene.add(this.shadowMesh);

    // projectiles
    const projGeo = new THREE.IcosahedronGeometry(1, 0);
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
      new THREE.OctahedronGeometry(1, 0),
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

    // ground ring effects
    this.rings = [];
    const ringGeo = new THREE.RingGeometry(0.93, 1.0, 64);
    for (let i = 0; i < 10; i++) {
      const m = new THREE.Mesh(
        ringGeo,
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
      m.rotation.x = -Math.PI / 2;
      m.visible = false;
      this.scene.add(m);
      this.rings.push({ mesh: m, life: 0, max: 1, from: 1, to: 2 });
    }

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
    this.scene?.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
      if (o.material) {
        const mats = Array.isArray(o.material) ? o.material : [o.material];
        mats.forEach((m) => m.dispose());
      }
    });
    if (this.renderer) this.renderer.dispose();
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
    this.dmgDone += dmg;
    const crit = !!opts.crit || dmg > this.stats.atk * 1.6;
    this.addDamageNumber(e.x, (e.fly ? 1.6 : 1.0) + (e.height || 0) * 0.5, e.z, Math.round(dmg), crit);
    if (this.rng() < 0.5) this.spark(e.x, e.fly ? 1.6 : 1.0, e.z, opts.element, crit ? 6 : 3);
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
    this.burst(e.x, e.z, e.boss ? 2.2 : 0.9, e.boss ? 0xff8a2e : 0xbba8ff, e.boss ? 40 : 8);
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
      list.forEach((e, i) => {
        const hover = e.fly ? (0.9 + Math.sin(e.bob) * 0.12) * ENEMY_SCALE : 0;
        dummy.position.set(e.x, hover + ENEMY_TYPES[type].y * 0, e.z);
        dummy.rotation.set(0, Math.atan2(this.hero.x - e.x, this.hero.z - e.z), 0);
        const sq = e.flash > 0 ? 1.12 : 1;
        const s = e.scale * ENEMY_SCALE;
        dummy.scale.set(s * sq, s / sq, s * sq);
        dummy.updateMatrix();
        mesh.setMatrixAt(i, dummy.matrix);
        const c = e.flash > 0 ? 2.4 : 1;
        mesh.instanceColor.setXYZ(i, c, c, c);
        // shadow
        if (shadowIdx < maxShadow) {
          dummy.position.set(e.x, 0.02, e.z);
          dummy.rotation.set(-Math.PI / 2, 0, 0);
          dummy.scale.setScalar(e.radius * 1.8 * (e.fly ? 0.7 : 1));
          dummy.updateMatrix();
          this.shadowMesh.setMatrixAt(shadowIdx, dummy.matrix);
          shadowIdx++;
        }
      });
      mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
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
      if (p.trailT > 0.04) {
        p.trailT = 0;
        this.spark(p.x, p.y, p.z, p.kind, 1);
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

    // draw
    const dummy = new THREE.Object3D();
    const n = Math.min(this.projectiles.length, 180);
    this.projMesh.count = n;
    for (let i = 0; i < n; i++) {
      const p = this.projectiles[i];
      dummy.position.set(p.x, p.y, p.z);
      const pulse = 1 + Math.sin(this.time * 20 + i) * 0.12;
      dummy.scale.setScalar(p.r * 1.0 * pulse);
      dummy.rotation.set(0, this.time * 6 + i, 0);
      dummy.updateMatrix();
      this.projMesh.setMatrixAt(i, dummy.matrix);
      const c = new THREE.Color(p.color);
      this.projMesh.instanceColor.setXYZ(i, c.r, c.g, c.b);
    }
    this.projMesh.instanceMatrix.needsUpdate = true;
    if (this.projMesh.instanceColor) this.projMesh.instanceColor.needsUpdate = true;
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
      if (dist2(b.x, b.z, this.hero.x, this.hero.z) < (b.r + HERO_RADIUS) ** 2) {
        this.damageHero(b.dmg);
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
      dummy.scale.setScalar(b.r * 1.6);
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
        n++;
      }
      if (g.t < 90) next.push(g);
    }
    this.gems = next;
    this.gemMesh.count = n;
    this.gemMesh.instanceMatrix.needsUpdate = true;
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
    const slot = this.rings.find((r) => r.life <= 0) || this.rings[0];
    slot.life = dur;
    slot.max = dur;
    slot.from = 0.2;
    slot.to = radius;
    slot.mesh.position.set(x, 0.05, z);
    slot.mesh.material.color.setHex(color);
    slot.mesh.material.opacity = 0.85;
    slot.mesh.visible = true;
    slot.mesh.scale.setScalar(0.2);
    slot.width = width;
  }

  updateRings(dt) {
    for (const r of this.rings) {
      if (r.life <= 0) continue;
      r.life -= dt;
      const k = 1 - r.life / r.max;
      r.mesh.scale.setScalar(lerp(r.from, r.to, Math.pow(k, 0.6)));
      r.mesh.material.opacity = Math.max(0, 0.8 * (1 - k));
      if (r.life <= 0) r.mesh.visible = false;
    }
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

  addDamageNumber(x, y, z, value, crit) {
    if (this.damageNumbers.length > 40) this.damageNumbers.shift();
    this.damageNumbers.push({
      x,
      y,
      z,
      value,
      crit,
      t: 0,
      life: crit ? 0.95 : 0.75,
      vx: (this.rng() - 0.5) * 0.5,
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
    this.renderer.render(this.scene, this.camera);
    this.renderOverlay(dt);
  }

  renderOverlay(dt) {
    const ctx = this.octx;
    if (!ctx) return;
    const dpr = this.odpr || 1;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, this.vw, this.vh);

    // damage numbers
    const cam = this.camera;
    const v = new THREE.Vector3();
    for (const d of this.damageNumbers) {
      d.t += dt;
      const k = d.t / d.life;
      if (k >= 1) continue;
      v.set(d.x, d.y + k * 1.1, d.z).project(cam);
      if (v.z > 1) continue;
      const sx = (v.x * 0.5 + 0.5) * this.vw;
      const sy = (-v.y * 0.5 + 0.5) * this.vh;
      const alpha = 1 - Math.pow(k, 2);
      const size = d.crit ? 22 : 15;
      ctx.font = `900 ${size}px 'Pretendard', system-ui, sans-serif`;
      ctx.textAlign = 'center';
      ctx.lineWidth = 3;
      ctx.strokeStyle = `rgba(12,6,24,${alpha * 0.85})`;
      ctx.strokeText(d.crit ? `${d.value}!` : `${d.value}`, sx, sy);
      ctx.fillStyle = d.crit ? `rgba(255,214,92,${alpha})` : `rgba(255,255,255,${alpha})`;
      ctx.fillText(d.crit ? `${d.value}!` : `${d.value}`, sx, sy);
    }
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

function mulberry32(a) {
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
