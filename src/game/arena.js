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
import { SpriteField, RingField, TelegraphField } from './vfx.js';
import { SkillFX, skillFxStage } from './skillfx.js';
import { stageDef } from './stages.js';
import { movesFor } from './bossMoves.js';
import { flareTexture, softDotTexture } from './textures.js';
import { computeStats, ELEMENTS } from './stats.js';
import { rollCards, xpForLevel, UPGRADE_BY_ID, SKILL_LV_MAX } from './upgrades.js';

const SKILL_LV_CARD = { id: 'skillLv', max: SKILL_LV_MAX };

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

const MAX_ENEMIES = 340;

// per-frame scratch: the update loop used to build these objects on every
// frame (GC churn shows up as periodic hitches on a phone)
const _tmpObj = new THREE.Object3D();
const _ndc = new THREE.Vector3();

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
    /** false pins the resolution (benchmarks / a forced low-end mode). */
    this.adaptive = opts.adaptive !== false;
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
        stencil: false,
        depth: true,
        powerPreference: 'high-performance',
      });
      // Resolution: starts at a comfort ceiling of 1.5 (small units stay crisp
      // on a 2~3× phone without paying for every native pixel). The frame loop
      // walks it down to 1.0 when the device cannot hold its panel's rate, and
      // up to the screen's own ratio only while there is real headroom.
      this.dprHardMax = Math.min(window.devicePixelRatio || 1, 2);
      this.dprMax = Math.min(this.dprHardMax, 1.5);
      this.dpr = this.dprMax;
      this.renderer.setPixelRatio(this.dpr);
      this.renderer.setClearColor(0x12102a, 1);
      this.renderer.outputColorSpace = THREE.SRGBColorSpace;
      this.perfT = 0;
      this.perfFrames = 0;
      this.perfGood = 0;
      // the display's own rate, learned from the first clean frames so a 120Hz
      // panel is held to 120Hz instead of a hard-coded 60
      this.refresh = 60;
      this.refreshKnown = false;
      this._rawSamples = null;
      this._overlayDirty = false;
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
    /** >1 pulls the overhead camera back for the giant bosses of high levels. */
    this.camZoom = 1;
    this.camLook = new THREE.Vector3();
    this.camShake = 0;

    const hemi = new THREE.HemisphereLight(0xbfb0ff, 0x1a1530, 1.45);
    this.scene.add(hemi);
    this.hemi = hemi;
    const key = new THREE.DirectionalLight(0xfff0e0, 1.85);
    key.position.set(9, 18, 7);
    this.scene.add(key);
    this.keyLight = key;
    const rim = new THREE.DirectionalLight(0x7a5cff, 0.9);
    rim.position.set(-8, 10, -10);
    this.scene.add(rim);
    this.rimLight = rim;

    this.stage = opts.stage || stageDef(1);

    // Procedural battlefield: flagstone floor + engraved sigils + ruins +
    // ground mist. All decoration sits on the floor plane, never blocking the
    // view of the horde.
    this.terrain = buildTerrain({ renderer: this.renderer, scene: this.scene, rng: this.rng });
    this.ground = this.terrain.floor;
    this.applyTheme(this.stage.theme);

    this.buildHero();
    this.buildPools();
    this.resetState();

    this._boundResize = () => this.resize();
    window.addEventListener('resize', this._boundResize);
    this.resize();
    this.ready = true;
  }

  /* -------------------------------------------------------------- build -- */

  /** Paint sky, fog, lights and floor with a stage region's palette. */
  applyTheme(theme) {
    if (!theme) return;
    this.theme = theme;
    if (this.scene.background) this.scene.background.setHex(theme.sky);
    if (this.scene.fog) this.scene.fog.color.setHex(theme.fog);
    if (this.hemi) {
      this.hemi.color.setHex(theme.hemiSky);
      this.hemi.groundColor.setHex(theme.hemiGround);
    }
    if (this.keyLight) this.keyLight.color.setHex(theme.key);
    if (this.rimLight) this.rimLight.color.setHex(theme.rim);
    this.renderer?.setClearColor(theme.sky, 1);
    this.terrain?.tint?.(theme);
  }

  /** Switch to another stage (used from the home screen before a run). */
  setStage(stage) {
    this.stage = stage || this.stage || stageDef(1);
    this.applyTheme(this.stage.theme);
    // a 2~4× boss must not fill the whole screen: widen the view a little
    const scale = this.stage.bossScale || 1;
    this.camZoom = 1 + Math.min(0.45, (scale - 1) * 0.18);
    if (this.ok) this.resize();
    return this.stage;
  }

  /** First living boss — read-only convenience for older dev scripts. */
  get boss() {
    return this.bosses.find((b) => b.alive) || this.bosses[0] || null;
  }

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
      /** Crowd contact has its own rate limit; the 0.75s boss i-frame must not
       *  turn a dozen monsters chewing on the dragon into one weak nibble. */
      contactCd: 0,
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
    // typed once: the per-frame instance writer used to allocate Object.keys()
    // and Object.entries() arrays on every frame
    this._enemyEntries = Object.entries(this.enemyMeshes);
    this._typeKeys = Object.keys(this.enemyMeshes);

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
    this.shadowMesh = new THREE.InstancedMesh(new THREE.CircleGeometry(0.5, 12), shadowMat, MAX_ENEMIES + 8);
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
        color: 0xffffff,
        transparent: true,
        opacity: 0.95,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      }),
      180
    );
    this.bulletMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.bulletMesh.frustumCulled = false;
    this.bulletMesh.count = 0;
    this.bulletMesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(180 * 3).fill(1), 3);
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
    const boltCount = 360;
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
    for (let i = 0; i < 16; i++) {
      const beam = new THREE.Mesh(
        new THREE.BoxGeometry(0.075, 0.04, 1),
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

    // ground warning shapes for boss skills
    this.telegraph = new TelegraphField(this.scene, { slots: 10 });

    // per-type enemy buckets, reused by updateEnemies every frame
    this._typeLists = {};
    for (const type of Object.keys(this.enemyMeshes)) this._typeLists[type] = [];

    // bosses — more than one can be alive when a later one arrives
    this.bosses = [];
  }

  resetState() {
    this.stage = this.stage || stageDef(1);
    this.stats = computeStats(this.dragon, { perms: this.perms, run: { levels: {} } });
    // one spell rig set per element; the arena keeps its dragon for its life,
    // so this only ever rebuilds when the scene is handed a new element
    if (!this.skillfx || this.skillfx.element !== this.stats.element) {
      this.skillfx?.dispose();
      this.skillfx = new SkillFX(this.scene, this.stats.element);
    }
    this.skillfx.clear();
    this.skillCasts = 0;
    this.skillFlash = null;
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
    this.hero.contactCd = 0;
    this.attackCd = 0.35;
    this.skillCd = 1.2;
    this.spawnCd = 0.4;
    this.bossIndex = 0;
    this.bossSpawned = 0;
    this.bossesSpawned = 0;
    this.dmgDone = 0;
    // drop every boss from the previous run (a restart reuses this arena)
    for (const b of this.bosses || []) this.removeBossBody(b);
    this.bosses = [];
    this.strikes = [];
    this.chains = [];
    this.shockwaves = [];
    this.lasers = [];
    this.pulls = [];
    this.clearHazards();
    this.hero.slowT = 0;
    this.telegraph?.clear();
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
    const viewW = Math.max(VIEW_W, VIEW_H_MIN * this.camera.aspect) * (this.camZoom || 1);
    const D = viewW / (2 * Math.tan((FOV * Math.PI) / 360) * this.camera.aspect);
    const pitch = (CAM_PITCH * Math.PI) / 180;
    this.camOffset.set(0, Math.sin(pitch) * D, Math.cos(pitch) * D);
    this.camera.updateProjectionMatrix();
    // the 2D HUD canvas is drawn over every pixel of the screen too, so its
    // backing store is held to the same ceiling as the 3D buffer
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    this.overlay.width = Math.round(w * dpr);
    this.overlay.height = Math.round(h * dpr);
    this.overlay.style.width = `${w}px`;
    this.overlay.style.height = `${h}px`;
    this.vw = w;
    this.vh = h;
    this.odpr = dpr;
    // skill-cast screen bloom: the radial gradient is built once per viewport
    // and only its opacity changes per frame (creating it every frame was the
    // most expensive single call in the overlay)
    this._flashColor = this.stats?.elementMeta?.color || '#ffffff';
    this._flashGrad = null;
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
    const v = _ndc;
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
    this.perfT = 0;
    this.perfFrames = 0;
    this.perfGood = 0;
    const tick = (now) => {
      if (!this.running) return;
      this.raf = requestAnimationFrame(tick);
      const raw = (now - this.last) / 1000;
      this.last = now;
      this.learnRefresh(raw);
      // clamp: a tab switch or a GC pause must not teleport the whole horde
      const dt = Math.min(0.05, raw) * this.timeScale;
      if (!this.paused && !this.ended) this.update(dt);
      this.render(dt);
      this.tuneResolution(raw);
    };
    this.raf = requestAnimationFrame(tick);
  }

  /**
   * Learn the panel's frame interval from the first clean frames (the shader
   * compile and first-wave jank are skipped): a 120Hz phone then has its
   * resolution held to a 120Hz budget instead of a 60Hz one.
   */
  learnRefresh(raw) {
    if (this.refreshKnown) return;
    if (raw <= 0 || raw > 0.04) return;
    const s = this._rawSamples || (this._rawSamples = []);
    s.push(raw);
    if (s.length < 24) return;
    const sorted = s.slice().sort((a, b) => a - b);
    const hz = 1 / sorted[sorted.length >> 1];
    this.refresh = hz > 75 ? 120 : hz > 65 ? 90 : 60;
    this.refreshKnown = true;
    this._rawSamples = null;
  }

  /**
   * Adaptive render resolution, tuned to the display's own rate.
   *
   * A phone that cannot hold its panel rate at the current pixel ratio drops a
   * step (1.5 → 1.35 → … → 1.0); it climbs back only after three comfortable
   * windows, so a heavy wave never starts an oscillation. Once pinned at the
   * comfort ceiling with frames comfortably inside budget, the ceiling itself
   * rises toward the screen's native ratio, so a calm stretch turns sharp
   * instead of staying soft. Long frames (tab switch, level-up overlay) are
   * ignored.
   */
  tuneResolution(raw) {
    if (!this.ok || !this.running || !this.adaptive) return;
    if (raw <= 0 || raw > 0.4) return;
    this.perfT += raw;
    this.perfFrames++;
    if (this.perfT < 1.0) return;
    const avg = this.perfT / this.perfFrames;
    this.perfT = 0;
    this.perfFrames = 0;
    if (this.paused || this.ended) return;
    const native = 1 / (this.refresh || 60);
    // 120Hz panel: aim at ~9.4ms (≈106fps), slide below ~11.8ms (85fps).
    // 60Hz panel: aim at ~18ms, slide below ~23.6ms (42fps).
    const raise = native * 1.12;
    const drop = native * 1.42;
    const cur = this.dpr;
    let next = cur;
    if (avg > drop && cur > 1.001) {
      next = Math.max(1, cur - 0.15);
      this.perfGood = 0;
    } else if (cur < this.dprMax - 0.001) {
      if (avg < raise) {
        this.perfGood++;
        if (this.perfGood >= 2) next = Math.min(this.dprMax, cur + 0.15);
      } else {
        this.perfGood = 0;
      }
    } else if (this.dprMax < this.dprHardMax - 0.001 && avg < raise * 0.8) {
      // comfortably inside budget at the comfort ceiling: sharpen the ceiling
      this.perfGood++;
      if (this.perfGood >= 2) {
        this.dprMax = Math.min(this.dprHardMax, this.dprMax + 0.25);
        next = Math.min(this.dprMax, cur + 0.25);
      }
    } else {
      this.perfGood = 0;
    }
    if (Math.abs(next - cur) > 0.001) {
      this.dpr = next;
      this.perfGood = 0;
      this.renderer.setPixelRatio(next);
      this.resize();
      this.onEvent?.('resolution', { dpr: +next.toFixed(2) });
    }
  }

  stop() {
    this.running = false;
    cancelAnimationFrame(this.raf);
    this.unbindInput();
  }

  dispose() {
    this.stop();
    window.removeEventListener('resize', this._boundResize);
    for (const b of this.bosses || []) this.removeBossBody(b);
    this.bosses = [];
    this.clearHazards();
    this.telegraph?.dispose?.();
    this.skillfx?.dispose?.();
    this.skillfx = null;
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
    const st = this.stage || (this.stage = stageDef(1));
    const waveLen = st.duration / Math.max(1, st.waveCount);
    this.wave = Math.min(st.waveCount, Math.floor(this.time / waveLen) + 1);

    // ---- player movement
    if (this.hero.slowT > 0) this.hero.slowT = Math.max(0, this.hero.slowT - dt);
    const speed = this.stats.speed * (this.hasteT > 0 ? 1.55 : 1) * (this.hero.slowT > 0 ? 0.55 : 1);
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
    if (this.hero.contactCd > 0) this.hero.contactCd = Math.max(0, this.hero.contactCd - dt);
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
    // Waves stop at the stage clock, but a boss fight keeps the arena alive:
    // the horde keeps trickling in (slower) until the last boss falls.
    const bossFight = this.bosses.some((b) => b.alive);
    if (this.time < st.duration || bossFight) {
      this.spawnCd -= dt;
      const progress = Math.min(1, this.time / st.duration);
      let interval = clamp(st.spawnInterval * (1 - progress * 0.4), 0.12, 0.7);
      if (this.time > st.duration) interval *= 2.2;
      if (this.spawnCd <= 0) {
        this.spawnWave();
        this.spawnCd = interval;
      }
    }
    while (this.bossIndex < st.bossTimes.length && this.time >= st.bossTimes[this.bossIndex]) {
      this.spawnBoss(st.bossPlan[this.bossIndex].kind);
      this.bossIndex++;
    }

    // ---- entities
    this.updateEnemies(dt);
    this.updateProjectiles(dt);
    this.updateBullets(dt);
    this.updateGems(dt);
    this.updateParticles(dt);
    this.updateRings(dt);
    this.updateBosses(dt);
    this.updateStrikes(dt);
    this.updateChains(dt);
    this.updateZones(dt);
    this.updateShockwaves(dt);
    this.updateLasers(dt);
    this.updatePulls(dt);
    this.telegraph.update(dt);
    this.skillfx?.update(dt);
    if (this.skillFlash) {
      this.skillFlash.t += dt;
      if (this.skillFlash.t >= this.skillFlash.dur) this.skillFlash = null;
    }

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
      const key = `${Math.round(snap.hp)}|${snap.level}|${snap.kills}|${snap.gold}|${snap.gems}|${snap.wave}|${Math.floor(snap.time)}|${snap.skillLevel}|${snap.bosses.map((b) => `${b.kind}:${b.hpPct.toFixed(2)}`).join(',')}`;
      if (key !== this.lastHud) {
        this.lastHud = key;
        this.onHud(snap);
      }
    }

    if (this.hp <= 0 && !this.ended) this.finish(false, 'hp');
    this.checkStageClear();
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
    for (const b of this.bosses) {
      if (!b.alive) continue;
      const dd = dist2(x, z, b.x, b.z);
      if (dd > maxDist * maxDist) continue;
      // a boss that has closed in becomes the focus: it must not be shielded
      // by the trash around the dragon (2.5× the nearest mob, or within 3.5m)
      if (dd < bd * 6.25 || dd < 12.25) {
        bd = dd;
        best = b;
      }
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
    const lv = this.stats.skillLevel;
    // the whole cast is graded: Lv.1 is plain, growth/awakening add layers
    const fxStage = skillFxStage(lv, this.stats.evolved);
    const bloom = [0.18, 0.45, 0.8, 1][fxStage];
    const fxOpts = { radius, level: lv, evolved: this.stats.evolved, stage: fxStage };
    this.skillCasts = (this.skillCasts || 0) + 1;
    this.skillFlash = { t: 0, dur: fxStage === 0 ? 0.2 : 0.32, color, power: bloom }; // screen-edge bloom
    this.sfx?.skill?.(el);

    switch (s.kind) {
      case 'aura': {
        // fire: a burn ring pulses around the dragon, then flame pillars erupt
        this.spawnRing(hx, hz, color, 0.45, radius * 0.92, 0.3);
        const dmg = atk * s.mult * mult;
        this.damageArea(hx, hz, radius, dmg, { burn: 1.2 });
        this.burst(hx, hz, 0.6, color, 8 + lv * 2);
        this.skillfx?.cast('aura', hx, hz, fxOpts);
        this.skillfx?.decal('scorch', hx, hz, radius * 0.85, 1.5);
        this.camShake = Math.min(0.6, this.camShake + 0.05 * bloom);
        break;
      }
      case 'blizzard': {
        this.spawnRing(hx, hz, 0x8fe6ff, 0.6, radius * 0.96, 0.35);
        const dmg = atk * s.mult * mult;
        this.damageArea(hx, hz, radius, dmg, { slow: s.slow + 0.03 * (lv - 1) });
        this.burst(hx, hz, 1.0, 0x8fe6ff, 12 + lv * 2);
        this.skillfx?.cast('blizzard', hx, hz, fxOpts);
        this.skillfx?.decal('frost', hx, hz, radius * 1.02, 2.4);
        break;
      }
      case 'chain': {
        let from = { x: hx, z: hz };
        const hit = new Set();
        let cur = this.nearestEnemy(hx, hz, radius);
        const pts = [];
        const targets = [];
        const jumps = this.stats.skillJumps || s.jumps;
        for (let j = 0; j < jumps && cur; j++) {
          const dmg = atk * s.mult * mult * Math.pow(0.88, j);
          this.hitEnemy(cur, dmg, { crit: false, element: el });
          pts.push([from.x, 1.1, from.z], [cur.x, 1.0, cur.z]);
          targets.push([cur.x, cur.z]);
          hit.add(cur);
          from = { x: cur.x, z: cur.z };
          cur = this.nearestEnemyExcluding(cur.x, cur.z, radius, hit);
        }
        if (pts.length) this.drawBolts(pts, 0.3);
        this.skillfx?.cast('chain', hx, hz, { ...fxOpts, targets });
        this.skillfx?.decal('shadow', hx, hz, radius * 0.32, 1.1);
        this.camShake = Math.min(0.6, this.camShake + 0.08 * bloom);
        break;
      }
      case 'spores': {
        this.spawnRing(hx, hz, 0xa6d37e, 0.5, radius * 0.9, 0.26);
        const dmg = atk * s.mult * mult;
        this.damageArea(hx, hz, radius, dmg, { poison: 2.0 + lv * 0.25 });
        this.burst(hx, hz, 0.8, 0xa6d37e, 7 + lv * 2);
        this.skillfx?.cast('spores', hx, hz, fxOpts);
        this.skillfx?.decal('poison', hx, hz, radius * 0.95, 2.8);
        break;
      }
      case 'shield': {
        const gain = this.maxHp * (s.shield * (1 + 0.15 * (lv - 1)) * (this.stats.evolved ? 1.6 : 1));
        this.shield = Math.min(this.maxHp * 0.8, this.shield + gain);
        this.spawnRing(hx, hz, 0xffd35c, 0.5, radius * 0.9, 0.3);
        this.damageArea(hx, hz, radius, atk * s.mult * mult, { push: 2.5 });
        this.burst(hx, hz, 1.0, 0xffd35c, 10 + lv * 2);
        this.skillfx?.cast('shield', hx, hz, fxOpts);
        this.skillfx?.decal('holy', hx, hz, radius * 0.8, 1.2);
        break;
      }
      case 'starburst': {
        const rays = this.stats.skillRays || s.rays;
        for (let i = 0; i < rays; i++) {
          const a = (i / rays) * TAU + this.time;
          this.spawnBeam(hx, hz, a, radius, 0.5, 1.15);
          this.damageRay(hx, hz, a, radius, 0.55 + 0.03 * (lv - 1), atk * s.mult * mult);
        }
        this.sfx?.zap?.();
        this.skillfx?.cast('starburst', hx, hz, fxOpts);
        this.skillfx?.decal('holy', hx, hz, radius * 0.6, 0.9);
        this.camShake = Math.min(0.6, this.camShake + 0.05 * bloom);
        break;
      }
      case 'shockwave': {
        this.spawnRing(hx, hz, 0xffe6c2, 0.35, radius * 0.95, 0.36);
        this.damageArea(hx, hz, radius, atk * s.mult * mult, {
          push: s.push * (1 + 0.08 * (lv - 1)) * (this.stats.evolved ? 1.6 : 1),
        });
        this.burst(hx, hz, 0.5, 0xffe6c2, 14 + lv * 2);
        this.skillfx?.cast('shockwave', hx, hz, fxOpts);
        this.skillfx?.decal('holy', hx, hz, radius * 0.9, 1.4);
        break;
      }
      case 'haste': {
        this.hasteT = (2.5 + 0.4 * (lv - 1)) * (this.stats.evolved ? 1.6 : 1);
        this.spawnRing(hx, hz, 0x9ff5dc, 0.35, radius * 1.15, 0.3);
        this.damageArea(hx, hz, radius, atk * s.mult * mult, {});
        this.burst(hx, hz, 0.7, 0x9ff5dc, 10 + lv * 2);
        this.skillfx?.cast('haste', hx, hz, fxOpts);
        this.skillfx?.decal('wind', hx, hz, radius * 0.95, 1.3);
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
    for (const boss of this.bosses) {
      if (!boss.alive) continue;
      if (dist2(x, z, boss.x, boss.z) <= (radius + boss.radius) ** 2) {
        this.hitEnemy(boss, dmg, { element: this.stats.element });
        if (opts.slow) boss.slowT = Math.max(boss.slowT, 1.6);
        if (opts.burn) boss.burnT = Math.max(boss.burnT, opts.burn);
        if (opts.poison) boss.poisonT = Math.max(boss.poisonT, opts.poison);
      }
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
    for (const boss of this.bosses) {
      if (!boss.alive) continue;
      const px = boss.x - x;
      const pz = boss.z - z;
      const t = px * dx + pz * dz;
      if (t > 0 && t < len && Math.abs(px * dz - pz * dx) < width + boss.radius) {
        this.hitEnemy(boss, dmg, { element: this.stats.element });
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
    const armor = e.armor || 0;
    if (armor > 0) dmg *= 1 - armor;
    e.hp -= dmg;
    e.flash = 0.12;
    e.flashEl = opts.element || this.stats.element;
    this.dmgDone += dmg;
    const crit = !!opts.crit || dmg > this.stats.atk * 1.6;
    const hy = (e.fly ? 1.6 : 1.0) + (e.height || 0) * 0.5;
    this.addDamageNumber(e.x, hy, e.z, Math.round(dmg), crit, e.flashEl, e);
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
      this.onEvent('bossKilled', { name: e.name, kind: e.kind });
      this.removeBossBody(e);
      const at = this.bosses.indexOf(e);
      if (at >= 0) this.bosses.splice(at, 1);
      this.checkStageClear();
    }
    this.sfx?.kill?.();
  }

  /** Take a boss's group out of the scene and free its GPU resources. */
  removeBossBody(b) {
    if (!b || !b.group) return;
    this.scene.remove(b.group);
    b.group.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
      if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => m.dispose());
    });
    b.group = null;
  }

  /**
   * A stage is cleared once every scheduled boss has arrived and been killed.
   * Killing the last one while earlier ones still stand no longer ends the run
   * early — the leftover boss has to be finished too.
   */
  checkStageClear() {
    if (this.ended) return false;
    const st = this.stage;
    if (!st) return false;
    if (this.bossIndex < st.bossTimes.length) return false;
    if (this.bosses.some((b) => b.alive)) return false;
    this.finish(true, 'victory');
    return true;
  }

  /* ------------------------------------------------------------ enemies -- */

  spawnWave() {
    const st = this.stage;
    if (!st) return;
    const pool = st.pool;
    const total = pool.reduce((s, p) => s + p[1], 0);
    const count = st.batch + (this.rng() < 0.4 ? 1 : 0);
    for (let i = 0; i < count; i++) {
      let r = this.rng() * total;
      let type = pool[0][0];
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

  spawnEnemy(type, opts = {}) {
    const def = ENEMY_TYPES[type];
    if (!def) return null;
    const st = this.stage;
    const cap = st ? st.maxEnemies : MAX_ENEMIES;
    const active = this.enemies.reduce((n, e) => n + (e.active ? 1 : 0), 0) + this.bosses.length;
    if (opts.x === undefined && active >= cap) return null;
    const hpMul = st ? st.hpMul : 1;
    const dmgMul = st ? st.dmgMul : 1;
    const speedMul = st ? st.speedMul : 1;
    const runFrac = st ? Math.min(1, this.time / st.duration) : 0;
    // spawn on the ring just outside the camera's visible ground rectangle:
    // monsters walk in from beyond the screen edge, never pop in on it
    let spot;
    if (opts.x !== undefined) {
      spot = { x: opts.x, z: opts.z };
    } else {
      this.placeCamera();
      spot = this.offscreenPoint(0.9, 2.4);
    }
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
    e.hp = def.hp * hpMul * (1 + runFrac * 0.8) * (def.elite ? 1 + this.time / 120 : 1);
    e.maxHp = e.hp;
    e.speed = def.speed * speedMul;
    e.dmg = def.dmg * dmgMul;
    e.radius = def.radius * ENEMY_SCALE;
    e.armor = def.armor || 0;
    e.ranged = def.ranged ? { ...def.ranged, dmg: def.ranged.dmg * dmgMul } : null;
    e.fireCd = def.ranged ? 0.7 + this.rng() * def.ranged.cd : 0;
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

  spawnBoss(kind, opts = {}, z2) {
    const def = BOSSES[kind];
    if (!def) return null;
    // accept both spawnBoss(kind, {x,z}) and spawnBoss(kind, x, z)
    if (typeof opts === 'number') opts = { x: opts, z: z2 ?? 0 };
    const group = buildBoss(kind);
    // bosses also enter from beyond the screen edge, a little further out so
    // the arrival reads as an approach rather than a pop-in
    let spot;
    if (opts.x !== undefined) {
      spot = { x: opts.x, z: opts.z };
    } else {
      this.placeCamera();
      spot = this.offscreenPoint(2.5, 3.5);
    }
    const homeY = def.flyH || 0;
    const st = this.stage;
    // 1·11·21·31 levels summon the same boss at 1×, 1.5×, 2.25×, 3.375×…
    const scaleMul = Math.max(0.5, Number(opts.scaleMul) || (st ? st.bossScale : 1) || 1);
    group.scale.setScalar(BOSS_SCALE * scaleMul);
    group.position.set(spot.x, homeY, spot.z);
    this.scene.add(group);
    const runFrac = st ? Math.min(1, this.time / st.duration) : 0;
    // more bosses on the field means each one is a little lighter, so a stage
    // stays a 1~2 minute fight instead of a war of attrition
    const bossCount = st ? st.bossPlan.length : 1;
    const countFactor = 1 / (1 + 0.3 * Math.max(0, bossCount - 1));
    const hp = 48 * def.hpMul * (st ? st.bossHpMul : 1) * (1 + runFrac * 0.35) * countFactor;
    const b = {
      boss: true,
      kind,
      type: null,
      group,
      parts: group.userData.parts || {},
      x: spot.x,
      z: spot.z,
      homeY,
      hp,
      maxHp: hp,
      speed: (1.25 * (def.fly ? 1.15 : 1)) / (1 + (scaleMul - 1) * 0.22),
      dmg: def.dmg * (st ? st.bossDmgMul : 1),
      radius: def.radius * BOSS_SCALE * scaleMul,
      height: def.height * BOSS_SCALE * scaleMul,
      scaleMul,
      flash: 0,
      slowT: 0,
      burnT: 0,
      poisonT: 0,
      dotT: 0,
      kx: 0,
      kz: 0,
      alive: true,
      dead: false,
      name: def.name,
      fly: !!def.fly,
      facing: 0,
      state: 'walk',
      t: 0,
      animP: 0,
      pose: 0,
      atkCd: 1.5 + this.rng() * 1.2,
      cds: {},
      lastMoveId: null,
      move: null,
      tx: spot.x,
      tz: spot.z,
      dashing: null,
      spiraling: null,
      touchCd: 0,
      bob: this.rng() * TAU,
      telegraph: null,
      tag: null,
      key: `${kind}#${(this.bossesSpawned || 0) + 1}`,
    };
    this.bosses.push(b);
    this.bossesSpawned = (this.bossesSpawned || 0) + 1;
    this.onEvent('bossSpawn', { name: def.name, kind });
    this.sfx?.boss?.();
    return b;
  }

  updateEnemies(dt) {
    const hx = this.hero.x;
    const hz = this.hero.z;
    for (const e of this.enemies) {
      if (!e.active) continue;
      const dx = hx - e.x;
      const dz = hz - e.z;
      // sqrt instead of hypot: same distance, a fraction of the cost at 300 bodies
      const d = Math.sqrt(dx * dx + dz * dz) || 1;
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
      let hold = false;
      // ranged families stop at their firing band and shoot from there
      if (e.ranged) {
        e.fireCd -= dt;
        if (d <= e.ranged.range && d > reach) {
          hold = true;
          if (e.fireCd <= 0 && this.hp > 0 && this.hero.invuln <= 0) {
            e.fireCd = e.ranged.cd;
            this.fireEnemyBullet(e.x, e.z, Math.atan2(dx, dz), e.ranged.speed, e.ranged.dmg, e.ranged.color, e.ranged.r);
          }
        }
      }
      if (!hold) {
        if (d > reach) {
          e.x += (dx / d) * sp * dt;
          e.z += (dz / d) * sp * dt;
        } else if (this.hp > 0 && this.hero.contactCd <= 0) {
          // one bite per crowd beat: the whole horde leans on the dragon at
          // once instead of one monster politely waiting out a global i-frame
          this.hero.contactCd = 0.36 + this.rng() * 0.12;
          this.damageHero(e.dmg, 0.3);
          this.pushEnemy(e, hx, hz, 1.8);
        }
      } else if (this.hp > 0 && this.hero.contactCd <= 0 && d <= reach) {
        this.hero.contactCd = 0.36 + this.rng() * 0.12;
        this.damageHero(e.dmg, 0.3);
        this.pushEnemy(e, hx, hz, 1.8);
      }
      if (e.kx || e.kz) {
        e.x += e.kx * dt;
        e.z += e.kz * dt;
        e.kx *= 0.86;
        e.kz *= 0.86;
        if (Math.abs(e.kx) < 0.02) e.kx = 0;
        if (Math.abs(e.kz) < 0.02) e.kz = 0;
      }
      // a boss owns the ground around itself: lesser monsters are shoved clear
      // of its aura, which keeps the boss itself in the line of fire instead
      // of hiding behind a wall of trash
      for (const boss of this.bosses) {
        if (!boss.alive) continue;
        const br = boss.radius + e.radius + 0.9;
        const bx = e.x - boss.x;
        const bz = e.z - boss.z;
        const bd = Math.sqrt(bx * bx + bz * bz);
        if (bd > 0.001 && bd < br) {
          const push = (br - bd) * Math.min(0.6, dt * 14);
          e.x += (bx / bd) * push;
          e.z += (bz / bd) * push;
        }
      }
      e.bob += dt * (e.fly ? 9 : 4);
      e.height = e.fly ? Math.sin(e.bob) * 0.12 : 0;
      // facing is shared by the shell, core and face layers: compute the yaw
      // once per body here instead of once per instance in the write pass
      e.yaw = Math.atan2(hx - e.x, hz - e.z);
      if (e.flash > 0) e.flash -= dt;
    }

    // write instanced matrices (the per-type buckets are reused every frame:
    // a live wave used to allocate ten arrays plus a map here at 60fps)
    const dummy = _tmpObj;
    const byType = this._typeLists;
    const keys = this._typeKeys;
    for (let k = 0; k < keys.length; k++) byType[keys[k]].length = 0;
    for (const e of this.enemies) {
      if (!e.active) continue;
      const list = byType[e.type];
      if (list && list.length < ENEMY_TYPES[e.type].cap) list.push(e);
    }
    let shadowIdx = 0;
    const maxShadow = this.shadowMesh.instanceMatrix.count;
    const coreCap = this.slimeCoreMesh.instanceMatrix.count;
    const entries = this._enemyEntries;
    for (let k = 0; k < entries.length; k++) {
      const type = entries[k][0];
      const mesh = entries[k][1];
      const list = byType[type];
      const n = list.length;
      mesh.count = n;
      const isSlime = type === 'slime';
      if (isSlime) {
        this.slimeCoreMesh.count = n < coreCap ? n : coreCap;
        this.slimeFaceMesh.count = n < coreCap ? n : coreCap;
      }
      for (let i = 0; i < n; i++) {
        const e = list[i];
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
        dummy.rotation.set(0, e.yaw || 0, roll);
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
        if (isSlime && i < this.slimeCoreMesh.instanceMatrix.count) {
          dummy.position.set(e.x, hover + lift, e.z);
          dummy.rotation.set(0, e.yaw || 0, 0);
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
      }
      mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
      if (isSlime) {
        this.slimeCoreMesh.instanceMatrix.needsUpdate = true;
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
    // boss shadows (one per living boss)
    for (const b of this.bosses) {
      if (!b.alive || shadowIdx >= maxShadow) continue;
      dummy.position.set(b.x, 0.025, b.z);
      dummy.rotation.set(-Math.PI / 2, 0, 0);
      dummy.scale.setScalar(b.radius * 2.1);
      dummy.updateMatrix();
      this.shadowMesh.setMatrixAt(shadowIdx, dummy.matrix);
      shadowIdx++;
    }
    this.shadowMesh.count = shadowIdx;
    this.shadowMesh.instanceMatrix.needsUpdate = true;
  }

  damageHero(amount, iframe = 0.75) {
    if (this.hero.invuln > 0) return;
    let dmg = amount;
    if (this.shield > 0) {
      const absorbed = Math.min(this.shield, dmg);
      this.shield -= absorbed;
      dmg -= absorbed;
      this.burst(this.hero.x, this.hero.z, 0.8, 0xffd35c, 6);
    }
    if (dmg > 0) this.hp = Math.max(0, this.hp - dmg);
    this.hero.invuln = Math.max(this.hero.invuln, iframe);
    this.hero.hurtFlash = 0.4;
    this.camShake = Math.min(0.5, this.camShake + 0.28);
    this.sfx?.hurt?.();
  }

  /* --------------------------------------------------------- projectiles -- */

  updateProjectiles(dt) {
    // double-buffered list: the old array becomes next frame's scratch, so a
    // live round never allocates an array (and never clears the list it reads)
    const next = this._projNext || (this._projNext = []);
    const live = this.projectiles;
    next.length = 0;
    for (const p of live) {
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
      for (const boss of this.bosses) {
        if (!boss.alive || p.hits.has(boss)) continue;
        if (dist2(p.x, p.z, boss.x, boss.z) < (boss.radius + p.r) ** 2) {
          p.hits.add(boss);
          this.hitEnemy(boss, p.dmg, { crit: p.crit, element: p.kind });
          if (p.burn) boss.burnT = Math.max(boss.burnT, 2.2);
          if (p.slow) boss.slowT = Math.max(boss.slowT, 1.4);
          if (p.pierce > 0) p.pierce--;
          else {
            p.life = 0;
            break;
          }
        }
      }
      if (p.life > 0) next.push(p);
    }
    this.projectiles = next;
    this._projNext = live;

    // draw: white-hot elongated core + billboard glow shell
    const dummy = _tmpObj;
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

  /* ------------------------------------------------------------- bosses -- */

  /**
   * Every living boss is updated. A later boss arriving never freezes an
   * earlier one: they each own their position, attack state and animation.
   */
  updateBosses(dt) {
    // iterate a copy: a boss dying mid-frame splices itself out of the array
    for (const b of [...this.bosses]) {
      if (!b.alive) continue;
      this.updateBoss(b, dt);
    }
    this.separateBosses();
  }

  /**
   * Bosses never share the same ground either: without this three bosses stack
   * on the same spot and the rear ones' wind-up and motion are hidden.
   */
  separateBosses() {
    const list = this.bosses.filter((b) => b.alive);
    for (let i = 0; i < list.length; i++) {
      for (let j = i + 1; j < list.length; j++) {
        const a = list[i];
        const c = list[j];
        const minD = (a.radius + c.radius) * 0.95;
        let dx = c.x - a.x;
        let dz = c.z - a.z;
        let dd = Math.hypot(dx, dz);
        if (dd >= minD) continue;
        if (dd < 0.001) {
          dx = Math.sin(i * 2.1 + 0.7);
          dz = Math.cos(j * 1.7 + 0.4);
          dd = Math.hypot(dx, dz) || 1;
        }
        const push = (minD - dd) * 0.5;
        const ux = dx / dd;
        const uz = dz / dd;
        a.x -= ux * push;
        a.z -= uz * push;
        c.x += ux * push;
        c.z += uz * push;
      }
    }
  }

  updateBoss(b, dt) {
    b.flash = Math.max(0, b.flash - dt);
    if (b.slowT > 0) b.slowT -= dt;
    const hx = this.hero.x;
    const hz = this.hero.z;
    const dx = hx - b.x;
    const dz = hz - b.z;
    const d = Math.hypot(dx, dz) || 1;

    // damage over time from player elements
    if (b.burnT > 0 || b.poisonT > 0) {
      const el = b.burnT > 0 ? 'fire' : 'forest';
      b.burnT = Math.max(0, b.burnT - dt);
      b.poisonT = Math.max(0, b.poisonT - dt);
      b.dotT = (b.dotT || 0) + dt;
      if (b.dotT > 0.4) {
        b.dotT = 0;
        this.hitEnemy(b, this.stats.atk * 0.16, { element: el });
        if (!b.alive) return;
      }
    }

    if (b.state === 'walk') {
      const standoff = b.fly ? 3.0 : 0.2;
      const reach = b.radius + HERO_RADIUS + standoff;
      b.facing = Math.atan2(dx, dz);
      if (d > reach) {
        const sp = b.speed * (b.slowT > 0 ? 0.5 : 1);
        b.x += (dx / d) * sp * dt;
        b.z += (dz / d) * sp * dt;
      }
      b.touchCd = Math.max(0, (b.touchCd || 0) - dt);
      if (d < b.radius + HERO_RADIUS + 0.3 && b.touchCd <= 0 && this.hero.invuln <= 0 && this.hp > 0) {
        this.damageHero(b.dmg * 0.55);
        b.touchCd = 1.2;
      }
      b.pose = 0;
      b.atkCd -= dt;
      // only commit to an attack once the boss is close enough for its body
      // language and ground mark to be read on screen
      if (b.atkCd <= 0 && d <= 14) this.startBossMove(b, d);
    } else if (b.state === 'windup') {
      b.t -= dt;
      const k = b.move.windup > 0 ? clamp(1 - b.t / b.move.windup, 0, 1) : 1;
      b.pose = -k;
      if (b.t <= 0) {
        b.state = 'strike';
        b.t = b.move.active;
        b.pose = 1;
        this.strikeBossMove(b);
      }
    } else if (b.state === 'strike') {
      b.t -= dt;
      b.pose = 1;
      if (b.dashing) this.updateBossDash(b, dt);
      if (b.spiraling) this.updateBossSpiral(b, dt);
      if (b.t <= 0) {
        b.state = 'recover';
        b.t = b.move.recover;
      }
    } else if (b.state === 'recover') {
      b.t -= dt;
      b.pose = clamp(b.t / Math.max(0.001, b.move.recover), 0, 1);
      if (b.t <= 0) {
        b.state = 'walk';
        b.pose = 0;
        b.atkCd = 0.5 + this.rng() * 0.5;
      }
    }

    // knockback from player pushes
    if (b.kx || b.kz) {
      b.x += b.kx * dt;
      b.z += b.kz * dt;
      b.kx *= 0.85;
      b.kz *= 0.85;
      if (Math.abs(b.kx) < 0.02) b.kx = 0;
      if (Math.abs(b.kz) < 0.02) b.kz = 0;
    }

    // cooldowns tick down while the boss is not winding up a move
    for (const id of Object.keys(b.cds)) {
      if (b.cds[id] > 0) b.cds[id] = Math.max(0, b.cds[id] - dt);
    }

    // place and animate the body
    this.separateBossFromHero(b);
    if (b.group) {
      const bob = b.homeY + Math.sin(this.time * 2 + b.bob) * (b.fly ? 0.16 : 0.05);
      b.group.position.set(b.x, b.dashing && b.dashing.arc ? b.group.position.y : bob, b.z);
      b.group.rotation.y = b.facing;
    }
    this.applyBossPose(b);
  }

  /** Bosses never share the dragon's tile: keep a readable standoff gap. */
  separateBossFromHero(b) {
    const minD = b.radius + HERO_RADIUS + 0.2;
    const dx = b.x - this.hero.x;
    const dz = b.z - this.hero.z;
    const dd = Math.hypot(dx, dz);
    if (dd >= minD) return;
    const ax = dd > 0.001 ? dx / dd : Math.sin(b.facing || 0);
    const az = dd > 0.001 ? dz / dd : Math.cos(b.facing || 0);
    b.x = this.hero.x + ax * minD;
    b.z = this.hero.z + az * minD;
  }

  /** Pick a ready move that can reach the hero and start its wind-up. */
  startBossMove(b, dist, forceId = null) {
    const moves = movesFor(b.kind);
    const ready = forceId
      ? moves.filter((m) => m.id === forceId)
      : moves.filter((m) => (b.cds[m.id] || 0) <= 0 && dist <= m.range);
    if (!ready.length) {
      b.atkCd = 0.45;
      return;
    }
    const move = ready.find((m) => m.id !== b.lastMoveId) || ready[0];
    b.move = move;
    b.lastMoveId = move.id;
    b.state = 'windup';
    b.t = move.windup;
    b.pose = 0;
    b.facing = Math.atan2(this.hero.x - b.x, this.hero.z - b.z);
    b.tx = this.hero.x;
    b.tz = this.hero.z;
    const color = move.color ?? 0xff6a3c;
    if (move.shape === 'circle' || move.shape === 'cone' || move.shape === 'line' || move.shape === 'laser') {
      const fromBoss = move.shape === 'cone' || move.shape === 'line' || move.shape === 'laser';
      b.telegraph = this.telegraph.spawn({
        shape: move.shape,
        x: fromBoss ? b.x : b.tx,
        z: fromBoss ? b.z : b.tz,
        angle: b.facing,
        radius: move.radius || 2.5,
        arc: move.arc || TAU,
        length: move.length || 8,
        width: move.width || 1.6,
        dur: move.windup,
        color,
      });
    }
    this.onEvent('bossAttack', { name: b.name, move: move.name });
    this.sfx?.boss?.();
  }

  /** The strike frame: run the move's effect primitive and start its cooldown. */
  strikeBossMove(b) {
    const m = b.move;
    if (!m) return;
    const dmg = b.dmg * (m.dmgMul || 1);
    const color = m.color ?? 0xff6a3c;
    // the ground mark has done its job: fade it out as the blow lands
    if (b.telegraph && b.telegraph.life > 0) b.telegraph.life = Math.min(b.telegraph.life, 0.09);
    switch (m.effect) {
      case 'slam':
        this.bossStrikeCircle(b.tx, b.tz, m.radius, dmg, color);
        break;
      case 'dualslam':
        // both fists crash down: one crater in front of the boss, one on the
        // hero's marked spot
        this.bossStrikeCircle(
          b.x + Math.sin(b.facing) * 1.7,
          b.z + Math.cos(b.facing) * 1.7,
          m.radius * 0.8,
          dmg * 0.85,
          color
        );
        this.bossStrikeCircle(b.tx, b.tz, m.radius, dmg, color);
        break;
      case 'leap':
        b.dashing = {
          fromX: b.x,
          fromZ: b.z,
          toX: b.tx,
          toZ: b.tz,
          t: 0,
          dur: m.active,
          radius: m.radius,
          dmg,
          color,
          arc: true,
          hit: false,
        };
        // land beside the hero, never on top of them
        {
          const lx = b.tx - b.x;
          const lz = b.tz - b.z;
          const ld = Math.hypot(lx, lz);
          if (ld > 0.01) {
            const stop = b.radius + HERO_RADIUS + 0.5;
            b.dashing.toX = b.tx - (lx / ld) * stop;
            b.dashing.toZ = b.tz - (lz / ld) * stop;
          }
        }
        break;
      case 'summon': {
        const minions = m.minions || [['goblin', 3]];
        for (const [type, n] of minions) {
          for (let i = 0; i < n; i++) {
            const a = this.rng() * TAU;
            const r = 1.5 + this.rng() * 1.8;
            const e = this.spawnEnemy(type, { x: b.x + Math.cos(a) * r, z: b.z + Math.sin(a) * r });
            if (e) this.burst(e.x, e.z, 0.6, color, 6);
          }
        }
        this.spawnRing(b.x, b.z, color, 0.55, 3.0, 0.6);
        this.burst(b.x, b.z, 1.6, color, 18);
        break;
      }
      case 'sweep': {
        this.bossConeHit(b, m.arc, m.radius, dmg);
        this.spawnRing(b.x, b.z, color, 0.4, m.radius, 0.6);
        // sparks along the blade arc
        for (let i = 0; i < 10; i++) {
          const a = b.facing + (this.rng() - 0.5) * m.arc;
          const r = m.radius * (0.55 + this.rng() * 0.45);
          this.burst(b.x + Math.sin(a) * r, b.z + Math.cos(a) * r, 0.8, color, 3);
        }
        this.camShake = Math.min(0.7, this.camShake + 0.22);
        break;
      }
      case 'dash': {
        b.dashing = {
          fromX: b.x,
          fromZ: b.z,
          toX: b.x + Math.sin(b.facing) * m.length,
          toZ: b.z + Math.cos(b.facing) * m.length,
          t: 0,
          dur: m.active,
          width: m.width,
          dmg,
          color,
          line: true,
          hit: false,
        };
        this.trail.emit(b.x, 1.2, b.z, 2.4, color, 0.4);
        break;
      }
      case 'volley': {
        const n = m.shots || 5;
        const spread = m.spread || 0.5;
        for (let i = 0; i < n; i++) {
          const a = b.facing + (n > 1 ? (i - (n - 1) / 2) * (spread / (n - 1)) : 0);
          this.fireEnemyBullet(b.x + Math.sin(a) * 0.8, b.z + Math.cos(a) * 0.8, a, m.bulletSpeed || 6, dmg, color, 0.26);
        }
        this.spawnRing(b.x, b.z, color, 0.35, 2.0, 0.5);
        break;
      }
      case 'eruption': {
        const n = m.strikes || 4;
        for (let i = 0; i < n; i++) {
          const a = (i / n) * TAU + this.rng() * 0.6;
          const r = i === 0 ? 0 : 1.4 + this.rng() * 2.4;
          const x = this.hero.x + Math.sin(a) * r;
          const z = this.hero.z + Math.cos(a) * r;
          this.spawnStrike(x, z, m.radius, dmg, color, 0.45 + i * 0.16);
        }
        break;
      }
      case 'spiral':
        b.spiraling = {
          t: 0,
          dur: m.active,
          interval: m.active / Math.max(1, m.shots || 12),
          acc: 0,
          fired: 0,
          shots: m.shots || 12,
          dmg,
          speed: m.bulletSpeed || 5.2,
          color,
        };
        break;
      case 'nova': {
        this.bossStrikeCircle(b.x, b.z, m.radius, dmg, color);
        this.spawnRing(b.x, b.z, 0xffffff, 0.5, m.radius * 0.75, 0.5);
        break;
      }
      case 'spears': {
        const n = m.strikes || 3;
        for (let i = 0; i < n; i++) {
          const a = b.facing + (i - (n - 1) / 2) * 0.7;
          this.spawnStrike(this.hero.x + Math.sin(a) * 1.6, this.hero.z + Math.cos(a) * 1.6, m.radius, dmg, color, 0.4 + i * 0.18);
        }
        break;
      }
      case 'blink': {
        const oldX = b.x;
        const oldZ = b.z;
        const a = Math.atan2(this.hero.x - b.x, this.hero.z - b.z) + (this.rng() < 0.5 ? 1 : -1) * 1.9;
        b.x = clamp(this.hero.x + Math.sin(a) * 2.8, -55, 55);
        b.z = clamp(this.hero.z + Math.cos(a) * 2.8, -55, 55);
        b.facing = Math.atan2(this.hero.x - b.x, this.hero.z - b.z);
        this.spawnRing(oldX, oldZ, color, 0.4, 2.2, 0.5);
        this.spawnRing(b.x, b.z, color, 0.4, 2.2, 0.5);
        this.burst(b.x, b.z, 1.2, color, 12);
        this.bossConeHit(b, m.arc, m.radius, dmg);
        break;
      }
      case 'breath3': {
        // three throats, three streams: a centre bolt and two wide ones, each
        // repeated once so the cone keeps its shape while the player sidesteps
        const shots = Math.max(1, m.shots || 3);
        const spread = m.spread || 0.5;
        const speed = m.bulletSpeed || 6.4;
        for (let i = 0; i < shots; i++) {
          const a = b.facing + (i - (shots - 1) / 2) * spread * 0.62;
          this.fireEnemyBullet(b.x + Math.sin(a) * 0.9, b.z + Math.cos(a) * 0.9, a, speed, dmg, color, 0.32);
        }
        for (let i = 0; i < shots; i++) {
          const a = b.facing + (i - (shots - 1) / 2) * spread;
          this.fireEnemyBullet(b.x + Math.sin(a) * 1.4, b.z + Math.cos(a) * 1.4, a, speed * 0.82, dmg * 0.75, color, 0.3);
        }
        this.spawnRing(b.x, b.z, color, 0.55, 2.2, 0.45);
        break;
      }
      case 'zone': {
        // lingering poison / sand pools: damage over time and a movement slow
        const pools = Math.max(1, m.pools || 2);
        for (let i = 0; i < pools; i++) {
          const a = (i / pools) * TAU + this.rng() * 0.5;
          const r = i === 0 ? 0 : 1.8 + this.rng() * 2.2;
          this.spawnZone(
            this.hero.x + Math.sin(a) * r,
            this.hero.z + Math.cos(a) * r,
            m.radius || 2.2,
            dmg,
            color,
            m.life || 4,
            m.slow || 0,
            0.55 + i * 0.12
          );
        }
        this.spawnRing(b.x, b.z, color, 0.3, 2.0, 0.5);
        break;
      }
      case 'chain': {
        // ground spikes that chase the hero one after another
        this.chains.push({
          links: Math.max(1, m.links || 4),
          fired: 0,
          acc: 0,
          gap: m.gap || 0.3,
          radius: m.radius || 1.6,
          dmg,
          color,
        });
        break;
      }
      case 'ringstrikes': {
        const n = Math.max(3, m.strikes || 8);
        const ring = m.ring || 4.2;
        for (let i = 0; i < n; i++) {
          const a = (i / n) * TAU + this.rng() * 0.18;
          this.spawnStrike(
            b.x + Math.sin(a) * ring,
            b.z + Math.cos(a) * ring,
            m.radius || 1.6,
            dmg,
            color,
            0.4 + i * 0.055
          );
        }
        this.spawnRing(b.x, b.z, color, 0.5, ring, 0.6);
        break;
      }
      case 'shockwave': {
        const waves = Math.max(1, m.waves || 1);
        for (let i = 0; i < waves; i++) {
          this.spawnShockwave(b.x, b.z, m.radius * 1.9 + i * 2.4, dmg, color, 8.5, i * 0.42);
        }
        this.spawnRing(b.x, b.z, color, 0.4, m.radius, 0.5);
        this.camShake = Math.min(0.9, this.camShake + 0.25);
        break;
      }
      case 'laser': {
        this.spawnLaser(b, m, dmg, color);
        break;
      }
      case 'pull': {
        this.spawnPull(b, m, dmg, color);
        break;
      }
      case 'rift': {
        const n = Math.max(2, m.rifts || 5);
        this.spawnStrike(this.hero.x, this.hero.z, m.radius * 1.2, dmg, color, 0.5);
        for (let i = 0; i < n - 1; i++) {
          const a = (i / (n - 1)) * TAU + this.rng() * 0.4;
          const r = 2.0 + this.rng() * 3.6;
          this.spawnStrike(this.hero.x + Math.sin(a) * r, this.hero.z + Math.cos(a) * r, m.radius, dmg, color, 0.75 + i * 0.1);
        }
        this.spawnRing(b.x, b.z, color, 0.6, 2.4, 0.6);
        break;
      }
      default:
        break;
    }
    b.cds[m.id] = m.cd;
  }

  /** A moving hitbox: line dash, flying dive, or leap with an impact landing. */
  updateBossDash(b, dt) {
    const dsh = b.dashing;
    dsh.t += dt;
    const k = Math.min(1, dsh.t / dsh.dur);
    b.x = lerp(dsh.fromX, dsh.toX, k);
    b.z = lerp(dsh.fromZ, dsh.toZ, k);
    if (dsh.arc && b.group) b.group.position.y = b.homeY + Math.sin(k * Math.PI) * 1.5;

    if (!dsh.hit) {
      if (dsh.line) {
        if (this.pointNearSegment(this.hero.x, this.hero.z, dsh.fromX, dsh.fromZ, dsh.toX, dsh.toZ) < dsh.width + HERO_RADIUS) {
          dsh.hit = true;
          this.damageHero(dsh.dmg);
        }
      } else if (dist2(b.x, b.z, this.hero.x, this.hero.z) < (dsh.radius + HERO_RADIUS) ** 2) {
        dsh.hit = true;
        this.damageHero(dsh.dmg);
      }
    }
    if (k >= 1) {
      if (dsh.arc) {
        this.bossStrikeCircle(b.x, b.z, dsh.radius, dsh.dmg * 0.8, dsh.color);
      } else if (dsh.line) {
        this.burst(b.x, b.z, 1.4, dsh.color, 12);
      }
      b.dashing = null;
    }
  }

  /** Rotating fireball / feather volley spread over the strike window. */
  updateBossSpiral(b, dt) {
    const s = b.spiraling;
    s.t += dt;
    s.acc += dt;
    while (s.fired < s.shots && s.acc >= s.interval) {
      s.acc -= s.interval;
      const a = s.fired * 0.85 + this.rng() * 0.2;
      this.fireEnemyBullet(b.x + Math.sin(a) * 0.9, b.z + Math.cos(a) * 0.9, a, s.speed, s.dmg, s.color, 0.24);
      s.fired++;
    }
    if (s.t >= s.dur) b.spiraling = null;
  }

  /** Delayed ground strikes (lava geysers, lightning, ice spears). */
  spawnStrike(x, z, radius, dmg, color, delay) {
    this.strikes.push({
      x,
      z,
      radius,
      dmg,
      color,
      t: delay,
      telegraph: this.telegraph.spawn({ shape: 'circle', x, z, radius, dur: delay, color }),
    });
  }

  updateStrikes(dt) {
    if (!this.strikes.length) return;
    const keep = [];
    for (const s of this.strikes) {
      s.t -= dt;
      if (s.t <= 0) {
        this.bossStrikeCircle(s.x, s.z, s.radius, s.dmg, s.color);
      } else {
        keep.push(s);
      }
    }
    this.strikes = keep;
  }

  /* ------------------------------------------------ new boss primitives -- */

  /** Lingering hazard: poison, sand or void ground that ticks damage + slow. */
  spawnZone(x, z, radius, dmg, color, life = 4, slow = 0, delay = 0.5) {
    if (this.zones.length > 24) return null;
    this.telegraph.spawn({ shape: 'circle', x, z, radius, dur: delay, color });
    const mesh = new THREE.Mesh(
      new THREE.CircleGeometry(1, 28),
      new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      })
    );
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(x, 0.055, z);
    mesh.scale.setScalar(radius);
    this.scene.add(mesh);
    const zone = { x, z, radius, dmg, color, life, t: -delay, slow, mesh, tick: 0 };
    this.zones.push(zone);
    return zone;
  }

  updateZones(dt) {
    if (!this.zones.length) return;
    const keep = [];
    for (const z of this.zones) {
      z.t += dt;
      if (z.t < 0) {
        keep.push(z);
        continue;
      }
      if (z.t >= z.life) {
        this.scene.remove(z.mesh);
        z.mesh.geometry.dispose();
        z.mesh.material.dispose();
        continue;
      }
      z.mesh.material.opacity = 0.14 + Math.min(0.12, z.t * 0.1) + Math.sin(this.time * 3.4) * 0.04;
      z.mesh.rotation.z += dt * 0.35;
      const inside = dist2(z.x, z.z, this.hero.x, this.hero.z) < (z.radius + HERO_RADIUS) ** 2;
      if (inside && z.slow) this.hero.slowT = Math.max(this.hero.slowT, 0.2);
      z.tick -= dt;
      if (inside && z.tick <= 0 && this.hp > 0) {
        z.tick = 0.55;
        this.damageHero(z.dmg);
        this.flare.emit(this.hero.x, 0.5, this.hero.z, z.radius * 0.5, z.color, 0.2, 1);
      }
      keep.push(z);
    }
    this.zones = keep;
  }

  clearZones() {
    for (const z of this.zones || []) {
      this.scene?.remove(z.mesh);
      z.mesh.geometry.dispose();
      z.mesh.material.dispose();
    }
    this.zones = [];
  }

  /** Drop every persistent hazard body (new run or arena dispose). */
  clearHazards() {
    this.clearZones();
    for (const l of this.lasers || []) {
      this.scene?.remove(l.mesh);
      l.mesh.geometry.dispose();
      l.mesh.material.dispose();
    }
    for (const p of this.pulls || []) {
      this.scene?.remove(p.mesh);
      this.scene?.remove(p.core);
      p.mesh.geometry.dispose();
      p.mesh.material.dispose();
      p.core.geometry.dispose();
      p.core.material.dispose();
    }
    this.zones = [];
    this.lasers = [];
    this.pulls = [];
    this.shockwaves = [];
    this.chains = [];
  }

  /** Expanding ground ring: hits once when its growing edge passes the hero. */
  spawnShockwave(x, z, maxR, dmg, color, speed = 8.5, delay = 0) {
    this.shockwaves.push({ x, z, r: 0, maxR, dmg, color, speed, delay, hit: false, emit: 0 });
    this.spawnRing(x, z, color, 0.35, Math.max(1.2, maxR * 0.35), 0.4);
  }

  updateShockwaves(dt) {
    if (!this.shockwaves.length) return;
    const keep = [];
    for (const w of this.shockwaves) {
      if (w.delay > 0) {
        w.delay -= dt;
        keep.push(w);
        continue;
      }
      w.r += w.speed * dt;
      w.emit -= dt;
      if (w.emit <= 0) {
        w.emit = 0.07;
        this.spawnRing(w.x, w.z, w.color, 0.28, w.r, 0.22);
      }
      const d = Math.hypot(this.hero.x - w.x, this.hero.z - w.z);
      if (!w.hit && Math.abs(d - w.r) < 0.55 + HERO_RADIUS) {
        w.hit = true;
        this.damageHero(w.dmg);
        this.camShake = Math.min(0.9, this.camShake + 0.18);
      }
      if (w.r < w.maxR) keep.push(w);
    }
    this.shockwaves = keep;
  }

  /** A ground spike chain that keeps tracking the hero as it fires. */
  updateChains(dt) {
    if (!this.chains.length) return;
    const keep = [];
    for (const c of this.chains) {
      c.acc += dt;
      while (c.fired < c.links && c.acc >= c.fired * c.gap) {
        this.spawnStrike(this.hero.x, this.hero.z, c.radius, c.dmg, c.color, 0.4);
        this.spawnRing(this.hero.x, this.hero.z, c.color, 0.25, c.radius * 0.7, 0.4);
        c.fired++;
      }
      if (c.fired < c.links) keep.push(c);
    }
    this.chains = keep;
  }

  /** Rotating beam on the ground: the boss turns while the beam keeps hurting. */
  spawnLaser(b, m, dmg, color) {
    const length = m.length || 14;
    const width = m.width || 0.9;
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(1, 1, 1),
      new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.7,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      })
    );
    mesh.scale.set(width * 1.5, 0.045, length);
    mesh.position.y = 0.12;
    this.scene.add(mesh);
    this.lasers.push({
      boss: b,
      mesh,
      angle: b.facing,
      rate: m.turnRate || 1.2,
      t: 0,
      dur: m.active || 2,
      length,
      width,
      dmg,
      color,
      hitCd: 0,
    });
    this.onEvent?.('bossAttack', { name: b.name, move: m.name });
  }

  updateLasers(dt) {
    if (!this.lasers.length) return;
    const keep = [];
    for (const l of this.lasers) {
      const b = l.boss;
      if (!b || !b.alive) {
        this.scene.remove(l.mesh);
        l.mesh.geometry.dispose();
        l.mesh.material.dispose();
        continue;
      }
      l.t += dt;
      l.angle += l.rate * dt;
      l.mesh.position.set(b.x + Math.sin(l.angle) * l.length * 0.5, 0.12, b.z + Math.cos(l.angle) * l.length * 0.5);
      l.mesh.rotation.y = l.angle;
      l.mesh.material.opacity = 0.45 + Math.sin(l.t * 18) * 0.2;
      l.hitCd -= dt;
      if (l.hitCd <= 0) {
        const d = this.pointNearSegment(
          this.hero.x,
          this.hero.z,
          b.x,
          b.z,
          b.x + Math.sin(l.angle) * l.length,
          b.z + Math.cos(l.angle) * l.length
        );
        if (d < l.width + HERO_RADIUS) {
          l.hitCd = 0.34;
          this.damageHero(l.dmg);
          this.burst(this.hero.x, this.hero.z, 0.5, l.color, 4);
        }
      }
      if (l.t < l.dur) keep.push(l);
      else {
        this.scene.remove(l.mesh);
        l.mesh.geometry.dispose();
        l.mesh.material.dispose();
      }
    }
    this.lasers = keep;
  }

  /** Void singularity: drags the dragon toward the centre, then implodes. */
  spawnPull(b, m, dmg, color) {
    const mesh = new THREE.Mesh(
      new THREE.TorusGeometry(1, 0.08, 6, 30),
      new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.7, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })
    );
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(b.x, 0.1, b.z);
    mesh.scale.setScalar(m.radius || 4);
    this.scene.add(mesh);
    const core = new THREE.Mesh(
      new THREE.SphereGeometry(0.5, 12, 10),
      new THREE.MeshBasicMaterial({ color: 0x05020c, toneMapped: false })
    );
    core.position.set(b.x, 1.0, b.z);
    this.scene.add(core);
    this.pulls.push({
      x: b.x,
      z: b.z,
      radius: m.radius || 4,
      strength: m.pull || 5,
      t: 0,
      dur: m.active || 1.2,
      dmg,
      color,
      mesh,
      core,
    });
  }

  updatePulls(dt) {
    if (!this.pulls.length) return;
    const keep = [];
    for (const p of this.pulls) {
      p.t += dt;
      const dx = p.x - this.hero.x;
      const dz = p.z - this.hero.z;
      const d = Math.hypot(dx, dz);
      if (d > 0.4 && d < p.radius * 2.6) {
        const k = (p.strength * 0.6 * dt) / d;
        this.hero.x += dx * k;
        this.hero.z += dz * k;
      }
      p.mesh.rotation.z += dt * 2.4;
      p.mesh.scale.setScalar(p.radius * (0.7 + Math.sin(p.t * 5) * 0.1 + p.t * 0.12));
      p.core.scale.setScalar(1 + Math.sin(p.t * 9) * 0.18);
      if (p.t >= p.dur) {
        this.bossStrikeCircle(p.x, p.z, p.radius, p.dmg, p.color);
        this.scene.remove(p.mesh);
        this.scene.remove(p.core);
        p.mesh.geometry.dispose();
        p.mesh.material.dispose();
        p.core.geometry.dispose();
        p.core.material.dispose();
      } else {
        keep.push(p);
      }
    }
    this.pulls = keep;
  }

  /** Damage the hero if standing in a boss's circular strike, plus its VFX. */
  bossStrikeCircle(x, z, radius, dmg, color) {
    if (this.hp > 0 && dist2(x, z, this.hero.x, this.hero.z) < (radius + HERO_RADIUS) ** 2) {
      this.damageHero(dmg);
    }
    this.flare.emit(x, 0.9, z, radius * 1.7, 0xffffff, 0.2, 1);
    this.spawnRing(x, z, 0xffffff, 0.24, radius * 1.02, 0.9);
    this.spawnRing(x, z, color, 0.5, radius, 0.7);
    this.flare.emit(x, 0.7, z, radius * 0.85, color, 0.3, 1);
    this.burst(x, z, Math.min(2.2, 0.5 + radius * 0.4), color, Math.round(8 + radius * 3));
    this.camShake = Math.min(0.9, this.camShake + 0.2 + radius * 0.03);
    this.sfx?.zap?.();
  }

  /** Damage the hero if inside the boss's forward cone. */
  bossConeHit(b, arc, radius, dmg) {
    const dx = this.hero.x - b.x;
    const dz = this.hero.z - b.z;
    const d = Math.hypot(dx, dz);
    if (d > radius + HERO_RADIUS) return false;
    let diff = Math.atan2(dx, dz) - b.facing;
    while (diff > Math.PI) diff -= TAU;
    while (diff < -Math.PI) diff += TAU;
    if (Math.abs(diff) > arc / 2 + 0.1) return false;
    this.damageHero(dmg);
    return true;
  }

  /** Closest distance from a point to a line segment (dash hit test). */
  pointNearSegment(px, pz, ax, az, bx, bz) {
    const vx = bx - ax;
    const vz = bz - az;
    const len2 = vx * vx + vz * vz || 1;
    const t = clamp(((px - ax) * vx + (pz - az) * vz) / len2, 0, 1);
    const cx = ax + vx * t;
    const cz = az + vz * t;
    return Math.hypot(px - cx, pz - cz);
  }

  /**
   * Readable body language: wind-up lifts the weapon/torso back, the strike
   * throws it forward, recovery eases home. Idle parts keep breathing so a
   * standing boss never looks like a frozen prop.
   */
  applyBossPose(b) {
    const p = b.parts || {};
    if (!b.group) return;
    const BODY = BOSS_SCALE * (b.scaleMul || 1);
    const t = this.time;
    const pose = b.pose || 0;
    const lift = Math.max(0, -pose);
    const swing = Math.max(0, pose);
    // squash-and-stretch reads from the overhead camera far better than a
    // pure vertical swing, whose motion is foreshortened almost to nothing
    const squash = b.fly ? swing * 0.05 : swing * 0.12;
    b.group.scale.set(
      BODY * (1 + swing * 0.06),
      BODY * (1 - squash + lift * 0.03),
      BODY * (1 + swing * 0.06)
    );

    switch (b.kind) {
      case 'goblin-king':
        if (p.clubArm) {
          // horizontal club sweep: back on the wind-up, across the front on the
          // strike, so the swing stays readable from above
          p.clubArm.rotation.y = -1.3 * lift + 1.25 * swing;
          p.clubArm.rotation.x = -0.2 - lift * 0.45 + swing * 0.35;
        }
        if (p.headClub) p.headClub.rotation.y = t * 1.2;
        b.group.rotation.x = swing * 0.16;
        b.group.position.y += swing * 0.02;
        break;
      case 'bone-knight':
        if (p.swordArm) {
          p.swordArm.rotation.y = -1.1 * lift + 1.25 * swing;
          p.swordArm.rotation.x = lift * 0.55 + swing * 0.25;
        }
        b.group.rotation.x = swing * 0.14;
        break;
      case 'magma-golem':
        if (p.armL) p.armL.rotation.x = -0.1 - lift * 1.2 + swing * 1.05;
        if (p.armR) p.armR.rotation.x = -0.1 - lift * 1.2 + swing * 1.05;
        b.group.rotation.x = swing * 0.1;
        break;
      case 'storm-wyvern':
        if (p.wingL) {
          p.wingL.rotation.z = 0.15 + Math.sin(t * 5.5) * 0.35 - lift * 0.5 + swing * 0.7;
          p.wingL.rotation.x = -lift * 0.3;
        }
        if (p.wingR) {
          p.wingR.rotation.z = -0.15 - Math.sin(t * 5.5) * 0.35 + lift * 0.5 - swing * 0.7;
          p.wingR.rotation.x = -lift * 0.3;
        }
        if (p.tail) p.tail.rotation.y = Math.sin(t * 1.6) * 0.3;
        b.group.rotation.x = lift * 0.35 - swing * 0.3;
        break;
      case 'frost-lich':
        if (p.staffArm) {
          p.staffArm.rotation.x = -0.1 - lift * 1.0 + swing * 0.85;
          p.staffArm.rotation.z = -lift * 0.12;
        }
        if (p.crown) p.crown.rotation.y = t * 2.2;
        b.group.rotation.x = swing * 0.08;
        break;
      case 'abyss-hydra':
        // each neck rears back then lashes forward, a beat apart
        if (p.neckC) p.neckC.rotation.x = -lift * 0.55 - swing * 0.35;
        if (p.neckL) {
          p.neckL.rotation.x = -lift * 0.4 + swing * 0.3;
          p.neckL.rotation.y = Math.sin(t * 1.8) * 0.12;
        }
        if (p.neckR) {
          p.neckR.rotation.x = -lift * 0.4 + swing * 0.3;
          p.neckR.rotation.y = -Math.sin(t * 1.8) * 0.12;
        }
        if (p.tail) p.tail.rotation.y = Math.sin(t * 1.4) * 0.28;
        b.group.rotation.x = swing * 0.08;
        break;
      case 'dune-scorpion':
        if (p.clawL) p.clawL.rotation.y = -lift * 0.7 + swing * 0.9;
        if (p.clawR) p.clawR.rotation.y = lift * 0.7 - swing * 0.9;
        if (p.tail) {
          p.tail.rotation.x = -lift * 0.45 + swing * 0.55;
          p.tail.rotation.y = Math.sin(t * 1.5) * 0.2;
        }
        b.group.rotation.x = swing * 0.1;
        break;
      case 'thunder-griffin':
        if (p.wingL) {
          p.wingL.rotation.z = 0.12 + Math.sin(t * 6) * 0.3 - lift * 0.55 + swing * 0.75;
          p.wingL.rotation.x = -lift * 0.25;
        }
        if (p.wingR) {
          p.wingR.rotation.z = -0.12 - Math.sin(t * 6) * 0.3 + lift * 0.55 - swing * 0.75;
          p.wingR.rotation.x = -lift * 0.25;
        }
        if (p.head) p.head.rotation.x = -lift * 0.35 + swing * 0.45;
        b.group.rotation.x = lift * 0.25 - swing * 0.22;
        break;
      case 'iron-titan':
        if (p.armL) p.armL.rotation.x = -lift * 0.5 + swing * 0.9;
        if (p.armR) p.armR.rotation.x = -lift * 0.5 + swing * 0.9;
        if (p.head) p.head.rotation.y = Math.sin(t * 0.9) * 0.15;
        b.group.rotation.x = swing * 0.09;
        break;
      case 'void-dragon':
        if (p.wingL) {
          p.wingL.rotation.z = 0.1 + Math.sin(t * 5) * 0.28 - lift * 0.5 + swing * 0.65;
          p.wingL.rotation.x = -lift * 0.28;
        }
        if (p.wingR) {
          p.wingR.rotation.z = -0.1 - Math.sin(t * 5) * 0.28 + lift * 0.5 - swing * 0.65;
          p.wingR.rotation.x = -lift * 0.28;
        }
        if (p.head) p.head.rotation.x = -lift * 0.3 + swing * 0.4;
        if (p.tail) p.tail.rotation.y = Math.sin(t * 1.5) * 0.25;
        b.group.rotation.x = lift * 0.18 - swing * 0.2;
        break;
      default:
        break;
    }

    // shared idle life
    if (p.aura) {
      p.aura.rotation.z = t * 0.8;
      p.aura.scale.setScalar(1 + Math.sin(t * 3) * 0.07 + swing * 0.12);
    }
    if (p.ring) p.ring.rotation.z = t * 0.6;
    if (p.heart) p.heart.scale.setScalar(1 + Math.sin(t * 4) * 0.08 + swing * 0.15);
    if (p.shards) {
      p.shards.forEach((s, i) => {
        s.rotation.y = t * 0.7 + i;
        s.rotation.x = Math.sin(t * 0.9 + i) * 0.4;
        s.position.y = s.position.y || 0;
      });
    }
    if (p.pool) p.pool.material.opacity = 0.16 + Math.sin(t * 2.4) * 0.06 + swing * 0.1;
    if (b.telegraph && b.state === 'windup' && b.telegraph.root.visible) {
      b.telegraph.root.rotation.y = b.facing;
    }
  }

  /** One enemy projectile with its own colour (imps, wisps, boss volleys). */
  fireEnemyBullet(x, z, angle, speed, dmg, color, r = 0.22) {
    if (this.bullets.length > 170) return null;
    const b = {
      x,
      z,
      vx: Math.sin(angle) * speed,
      vz: Math.cos(angle) * speed,
      life: 2.9,
      dmg,
      r,
      color: color ?? 0xff4d6d,
      t: 0,
    };
    this.bullets.push(b);
    this.flare.emit(x, 0.8, z, 0.45, b.color, 0.16, 1);
    return b;
  }

  updateBullets(dt) {
    const next = this._bulletNext || (this._bulletNext = []);
    const live = this.bullets;
    next.length = 0;
    for (const b of live) {
      b.life -= dt;
      b.x += b.vx * dt;
      b.z += b.vz * dt;
      b.t = (b.t || 0) + dt;
      if (b.t > 0.05) {
        b.t = 0;
        this.trail.emit(b.x, 0.7, b.z, 0.7, b.color ?? 0xff4d6d, 0.22);
      }
      if (dist2(b.x, b.z, this.hero.x, this.hero.z) < (b.r + HERO_RADIUS) ** 2) {
        this.damageHero(b.dmg);
        this.flare.emit(b.x, 0.6, b.z, 0.7, b.color ?? 0xff5a7a, 0.24, 1);
        b.life = 0;
      }
      if (b.life > 0) next.push(b);
    }
    this.bullets = next;
    this._bulletNext = live;
    const dummy = _tmpObj;
    const n = Math.min(this.bullets.length, 180);
    this.bulletMesh.count = n;
    for (let i = 0; i < n; i++) {
      const b = this.bullets[i];
      dummy.position.set(b.x, 0.72, b.z);
      const pulse = 1 + Math.sin(this.time * 18 + i) * 0.14;
      dummy.scale.setScalar(b.r * 1.7 * pulse);
      dummy.rotation.set(0, this.time * 8 + i, 0);
      dummy.updateMatrix();
      this.bulletMesh.setMatrixAt(i, dummy.matrix);
      const c = COLOR_CACHE(b.color ?? 0xff4d6d);
      this.bulletMesh.instanceColor.setXYZ(i, c.r * 1.6, c.g * 1.6, c.b * 1.6);
    }
    this.bulletMesh.instanceMatrix.needsUpdate = true;
    this.bulletMesh.instanceColor.needsUpdate = true;
  }

  /* --------------------------------------------------------------- gems -- */  /* --------------------------------------------------------------- gems -- */

  updateGems(dt) {
    const magnet = this.stats.magnet;
    const next = this._gemNext || (this._gemNext = []);
    const live = this.gems;
    next.length = 0;
    const dummy = _tmpObj;
    let n = 0;
    for (const g of live) {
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
    this._gemNext = live;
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
    const cards = rollCards(this.levels, this.level, this.rng, 3, {
      elementMeta: this.stats.elementMeta,
    });
    this.onLevelUp(cards, this.level);
  }

  takeUpgrade(id) {
    // `skillLv` is the live element-skill card, not one of the static run cards
    const def = id === 'skillLv' ? SKILL_LV_CARD : UPGRADE_BY_ID[id];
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

  /**
   * Test/screenshot hook: pause the run and step only the spell FX by `sec`,
   * so a capture always lands on the same frame of the animation.
   */
  stepSkillFx(sec = 0.2) {
    const n = Math.max(0, Math.round(sec * 60));
    for (let i = 0; i < n; i++) this.skillfx?.update(1 / 60);
    this.paused = true;
    return true;
  }

  /** Test/screenshot hook: set the element-skill level directly (1..5). */
  setSkillLevel(n) {
    this.levels.skillLv = clamp(Math.round(Number(n) || 1) - 1, 0, SKILL_LV_MAX - 1);
    this.stats = computeStats(this.dragon, { perms: this.perms, run: { levels: this.levels } });
    this.maxHp = this.stats.maxHp;
    return this.stats.skillLevel;
  }

  /** Test/screenshot hook: awaken (or un-awaken) the run's skill. */
  setEvolved(on = true) {
    this.levels.evolve = on ? 1 : 0;
    this.stats = computeStats(this.dragon, { perms: this.perms, run: { levels: this.levels } });
    this.maxHp = this.stats.maxHp;
    return this.stats.evolved;
  }

  /* ------------------------------------------------------- 3d fx helpers -- */

  spark(x, y, z, element, count = 1) {
    const color =
      typeof element === 'string' ? ELEMENTS[element]?.color || '#ffffff' : '#ffffff';
    const c = COLOR_CACHE(typeof color === 'string' ? parseInt(color.slice(1), 16) : color);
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
    const c = COLOR_CACHE(typeof color === 'string' ? parseInt(color.slice(1), 16) : color);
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
      b.material.opacity = k * 0.62;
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
        const jitter = k === segs ? 0 : 0.45;
        const nx = lerp(a[0], b[0], t) + (this.rng() - 0.5) * jitter;
        const ny = lerp(a[1], b[1], t) + (this.rng() - 0.5) * jitter;
        const nz = lerp(a[2], b[2], t) + (this.rng() - 0.5) * jitter;
        // three offset strokes make the bolt read as a thick arc from above
        for (let w = -1; w <= 1; w++) {
          const ox = w * 0.09;
          const oz = w * 0.05;
          if (i + 5 < this.boltPos.length) {
            this.boltPos[i++] = px + ox;
            this.boltPos[i++] = py + w * 0.05;
            this.boltPos[i++] = pz + oz;
            this.boltPos[i++] = nx + ox;
            this.boltPos[i++] = ny + w * 0.05;
            this.boltPos[i++] = nz + oz;
          }
        }
        px = nx;
        py = ny;
        pz = nz;
      }
    }
    for (; i < this.boltPos.length; i++) this.boltPos[i] = 0;
    this.boltGeo.attributes.position.needsUpdate = true;
    this.bolts.visible = true;
    this.bolts.material.color.setHex(parseInt(this.stats.elementMeta.color.slice(1), 16));
    this.bolts.material.opacity = 0.95;
    this.boltLife = dur;
    // glow beads along the arcs so the lightning reads as energy, not a line
    for (let s = 0; s < pts.length; s += 2) {
      const a = pts[s];
      const b = pts[s + 1];
      for (let k = 1; k < 4; k++) {
        const t = k / 4;
        this.flare.emit(
          lerp(a[0], b[0], t),
          lerp(a[1], b[1], t),
          lerp(a[2], b[2], t),
          1.15,
          parseInt(this.stats.elementMeta.color.slice(1), 16),
          0.26,
          1
        );
      }
    }
  }

  spawnBeam(x, z, angle, len, dur, width = 1) {
    const beam = this.beams.children.find((b) => !b.visible) || this.beams.children[0];
    beam.visible = true;
    beam.position.set(x + Math.sin(angle) * len * 0.5, 1.0, z + Math.cos(angle) * len * 0.5);
    beam.rotation.set(0, angle, 0);
    beam.scale.set(width, width * 0.9, len);
    beam.userData = { life: dur, max: dur, len };
    beam.material.color.setHex(parseInt(this.stats.elementMeta.color.slice(1), 16));
    beam.material.opacity = 0.62;
  }

  /* --------------------------------------------------------------- end -- */

  addDamageNumber(x, y, z, value, crit, element, src = null) {
    // A body hit several times inside 0.2s shows one summed number instead of
    // a stack that hides the enemy it is about.
    if (src && this.damageNumbers.length) {
      for (let i = this.damageNumbers.length - 1; i >= 0; i--) {
        const d = this.damageNumbers[i];
        if (d.src === src && d.t < 0.2) {
          d.value += value;
          d.crit = d.crit || !!crit;
          d.t = 0;
          d.x = x;
          d.y = y;
          d.z = z;
          return;
        }
      }
    }
    // 12 small numbers is all a phone screen can read at once; more only
    // costs text draws (stroke + fill each) in the 2D overlay and covers the
    // dragon and the horde
    if (this.damageNumbers.length >= 12) this.damageNumbers.shift();
    // small scatter so simultaneous hits on the same body stay legible
    this.damageNumbers.push({
      x: x + (this.rng() - 0.5) * 0.55,
      z: z + (this.rng() - 0.5) * 0.42,
      y,
      value,
      crit,
      el: element || this.stats.element,
      src,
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
    for (const b of this.bosses) {
      if (b.alive) this.pushEnemy(b, this.hero.x, this.hero.z, 5);
    }
    for (const b of this.bullets) b.life = 0;
    this.strikes = [];
    this.telegraph.clear();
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
    this.telegraph.clear();
    const result = {
      win,
      time: this.time,
      wave: this.wave,
      stage: this.stage ? this.stage.n : 1,
      stageName: this.stage ? this.stage.name : '',
      waveCount: this.stage ? this.stage.waveCount : 1,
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
    // Spawn order, not distance: the bars keep their place when bosses cross
    // each other, so the HUD is never rewritten mid-fight.
    const bosses = this.bosses
      .filter((b) => b.alive)
      .map((b) => ({
        key: b.key || b.kind,
        kind: b.kind,
        name: b.name,
        hp: Math.max(0, b.hp),
        maxHp: b.maxHp,
        hpPct: Math.max(0, b.hp / b.maxHp),
        dist: Math.hypot(b.x - this.hero.x, b.z - this.hero.z),
        state: b.state,
      }));
    return {
      hp: this.hp,
      maxHp: this.maxHp,
      shield: this.shield,
      xp: this.xp,
      xpNeed: this.xpNeed,
      level: this.level,
      time: this.time,
      wave: this.wave,
      stage: this.stage ? this.stage.n : 1,
      stageName: this.stage ? this.stage.name : '',
      stageDuration: this.stage ? this.stage.duration : 0,
      kills: this.kills,
      gold: this.goldEarned,
      gems: this.gemsEarned,
      enemies: this.enemies.filter((e) => e.active).length,
      projectiles: this.projectiles.length,
      gemsOnGround: this.gems.length,
      bosses,
      bossName: bosses[0] ? bosses[0].name : null,
      bossHpPct: bosses[0] ? bosses[0].hpPct : 0,
      haste: this.hasteT > 0 ? this.hasteT : 0,
      paused: this.paused,
      // element-skill readout (HUD chip + tests)
      skillName: this.stats.skillName,
      skillIcon: this.stats.elementMeta.icon,
      skillLevel: this.stats.skillLevel,
      skillCasts: this.skillCasts || 0,
      skillKind: this.stats.skill.kind,
      skillColor: this.stats.elementMeta.color,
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
    // Idle frames (walking with no numbers, no flash, no stick) skip the
    // full-screen clear + redraw; the first frame after content ends still
    // clears it, so nothing is left on the glass.
    const busy =
      this.damageNumbers.length > 0 ||
      !!this.skillFlash ||
      (this.pointer && this.pointer.active && !this.ended) ||
      (this.hero && this.hero.hurtFlash > 0);
    if (!busy && !this._overlayDirty) return;
    this._overlayDirty = busy;
    const dpr = this.odpr || 1;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, this.vw, this.vh);

    // damage numbers — outlined, punch-scaled, element coloured
    const cam = this.camera;
    const v = _ndc;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round';
    if (this.hero && this.hero.hurtFlash > 0) {
      const f = Math.min(1, this.hero.hurtFlash / 0.4);
      ctx.fillStyle = `rgba(255,40,70,${0.2 * f})`;
      ctx.fillRect(0, 0, this.vw, this.vh);
    }
    // element-coloured bloom on every skill cast: the room flashes with the
    // spell before the 3D layers take over
    if (this.skillFlash) {
      const f = Math.max(0, 1 - this.skillFlash.t / this.skillFlash.dur);
      const pw = this.skillFlash.power ?? 1;
      const g = this.flashGradient();
      if (g) {
        ctx.globalAlpha = Math.min(1, f * pw);
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, this.vw, this.vh);
        ctx.globalAlpha = 1;
      }
    }
    let live = 0;
    for (let di = 0; di < this.damageNumbers.length; di++) {
      const d = this.damageNumbers[di];
      d.t += dt;
      const k = d.t / d.life;
      if (k >= 1) continue;
      this.damageNumbers[live++] = d;
      const rise = Math.pow(k, 0.62) * 1.35;
      v.set(d.x + d.vx * k, d.y + rise, d.z).project(cam);
      if (v.z > 1) continue;
      const sx = (v.x * 0.5 + 0.5) * this.vw;
      const sy = (-v.y * 0.5 + 0.5) * this.vh;
      // a point exactly on the camera plane projects to non-finite values
      if (!Number.isFinite(sx) || !Number.isFinite(sy)) continue;
      const alpha = k < 0.62 ? 1 : 1 - (k - 0.62) / 0.38;
      const punch = d.crit ? 1 + 0.55 * Math.exp(-d.t * 18) : 1 + 0.3 * Math.exp(-d.t * 22);
      const rawSize = (d.crit ? 18 : 12) * punch * (1 - k * 0.2);
      const size = Number.isFinite(rawSize) && rawSize > 4 ? rawSize : 12;
      const el = ELEMENTS[d.el] || ELEMENTS.white;
      const base = d.crit ? '#ffd35c' : el?.color || '#ffffff';
      const text = `${d.value}`;
      ctx.globalAlpha = alpha;
      ctx.font = damageFont(size);
      // dark outline keeps the number readable over any floor or horde
      ctx.lineWidth = Math.max(2.2, size * 0.18);
      ctx.strokeStyle = 'rgba(8,4,18,0.95)';
      ctx.strokeText(text, sx, sy);
      if (d.crit) {
        ctx.lineWidth = Math.max(1.5, size * 0.11);
        ctx.strokeStyle = 'rgba(255,190,80,0.55)';
        ctx.strokeText(text, sx, sy);
      }
      // the gradient is cached per (colour, rounded size) in local space and
      // translated into place, so a rising number allocates nothing
      const g = numberGradient(ctx, base, d.crit, size);
      ctx.save();
      ctx.translate(sx, sy);
      ctx.fillStyle = g;
      ctx.fillText(text, 0, 0);
      ctx.restore();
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
    this.damageNumbers.length = live;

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
      // knob gradient lives in the knob's own space: one creation per element
      // colour instead of one per frame during a drag
      const g = knobGradient(ctx, accent);
      ctx.save();
      ctx.translate(kx, ky);
      ctx.fillStyle = g;
      ctx.shadowColor = accent;
      ctx.shadowBlur = 18;
      ctx.fill();
      ctx.restore();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = 'rgba(255,255,255,0.75)';
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  }

  /**
   * Full-screen bloom shown for the first frames of a skill cast. The gradient
   * itself never changes while the viewport and the element do, so it is built
   * once and only its globalAlpha is animated.
   */
  flashGradient() {
    const ctx = this.octx;
    if (!ctx || !this.vw || !this.vh) return null;
    const css = this.stats?.elementMeta?.color || '#ffffff';
    if (this._flashGrad && this._flashColor === css && this._flashW === this.vw && this._flashH === this.vh) {
      return this._flashGrad;
    }
    const n = parseInt(css.slice(1), 16);
    const r = (n >> 16) & 255;
    const g = (n >> 8) & 255;
    const b = n & 255;
    const cx = this.vw * 0.5;
    const cy = this.vh * 0.52;
    const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(this.vw, this.vh) * 0.62);
    grad.addColorStop(0, `rgba(${r},${g},${b},0)`);
    grad.addColorStop(0.62, `rgba(${r},${g},${b},0.05)`);
    grad.addColorStop(1, `rgba(${r},${g},${b},0.26)`);
    this._flashGrad = grad;
    this._flashColor = css;
    this._flashW = this.vw;
    this._flashH = this.vh;
    return grad;
  }
}

/* HUD text gradients, cached in local (0,0) space so a rising number draws
 * without allocating one CanvasGradient per frame. */
const _numGradCache = new Map();
function numberGradient(ctx, base, crit, size) {
  const key = `${crit ? 1 : 0}|${base}|${Math.round(size)}`;
  let g = _numGradCache.get(key);
  if (g) return g;
  g = ctx.createLinearGradient(0, -size * 0.7, 0, size * 0.45);
  g.addColorStop(0, '#ffffff');
  g.addColorStop(0.45, crit ? '#ffeaa6' : lighten(base, 0.6));
  g.addColorStop(1, base);
  if (_numGradCache.size > 120) _numGradCache.clear();
  _numGradCache.set(key, g);
  return g;
}

const _knobCache = new Map();
function knobGradient(ctx, accent) {
  let g = _knobCache.get(accent);
  if (g) return g;
  g = ctx.createRadialGradient(-6, -8, 2, 0, 0, 27);
  g.addColorStop(0, 'rgba(255,255,255,0.98)');
  g.addColorStop(0.45, 'rgba(215,195,255,0.9)');
  g.addColorStop(1, accent);
  _knobCache.set(accent, g);
  return g;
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

/* Damage-number font strings, cached per rounded pixel size: building the
 * string for every number on every frame was pure garbage. */
const _fontCache = new Map();
function damageFont(size) {
  const key = Math.max(6, Math.round(size));
  let f = _fontCache.get(key);
  if (!f) {
    f = `900 ${key}px 'Pretendard', system-ui, sans-serif`;
    _fontCache.set(key, f);
  }
  return f;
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
