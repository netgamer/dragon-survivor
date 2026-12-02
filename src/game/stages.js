/**
 * Endless stage progression.
 *
 * There is no final stage any more: `getStageConfig(level)` builds a level from
 * the number alone, for any level the player can reach. Ten bosses rotate on a
 * ten-level wheel, and every ten levels the wheel turns one notch and the boss
 * of that level is 1.5× bigger (and beefier) than the last time it appeared:
 *
 *   level  1 = goblin king        (cycle 0, ×1)
 *   level 11 = goblin king again  (cycle 1, ×1.5)
 *   level 21 = goblin king again  (cycle 2, ×2.25)
 *   level 31 = goblin king again  (cycle 3, ×3.375)
 *
 * HP climbs by a constant step every level for normal monsters, and by a
 * constant step plus the size bonus for bosses, so the ladder never flattens.
 */

export const STAGE_COUNT = 30; // legacy save width; levels go far beyond this
export const LEVEL_CAP = 9999; // sanity bound for the number field / storage
export const BOSS_CYCLE = 10;
export const CYCLE_SCALE = 1.5;
/** Visual/collision cap: past this the body would cover the whole screen. */
export const MAX_BOSS_SCALE = 4;
export const HP_PER_LEVEL = 0.22;
export const DMG_PER_LEVEL = 0.12;
export const BOSS_DMG_PER_LEVEL = 0.1;

export const BOSS_KINDS = [
  'goblin-king',
  'bone-knight',
  'magma-golem',
  'storm-wyvern',
  'frost-lich',
  'abyss-hydra',
  'dune-scorpion',
  'thunder-griffin',
  'iron-titan',
  'void-dragon',
];

export const BOSS_LABEL = {
  'goblin-king': '고블린 대왕',
  'bone-knight': '해골 기사',
  'magma-golem': '용암 골렘',
  'storm-wyvern': '폭풍 와이번',
  'frost-lich': '서리 리치',
  'abyss-hydra': '심연의 히드라',
  'dune-scorpion': '사막 스콜피온 킹',
  'thunder-griffin': '천둥 그리핀',
  'iron-titan': '강철 타이탄',
  'void-dragon': '공허 드래곤 로드',
};

/** Six regions, five levels each; the last one keeps tinting levels past 30. */
export const THEMES = [
  {
    id: 'ruins',
    ko: '고대 폐허',
    sky: 0x12102a,
    fog: 0x12102a,
    hemiSky: 0xbfb0ff,
    hemiGround: 0x1a1530,
    key: 0xfff0e0,
    rim: 0x7a5cff,
    floor: 0xffffff,
    sigil: 0x8b6cff,
    accent: '#8b6cff',
    accentHex: 0x8b6cff,
  },
  {
    id: 'ember',
    ko: '불의 협곡',
    sky: 0x1b0c12,
    fog: 0x1b0c12,
    hemiSky: 0xffc090,
    hemiGround: 0x2a0e0c,
    key: 0xffd9b0,
    rim: 0xff6a3c,
    floor: 0xffd9c8,
    sigil: 0xff7a3c,
    accent: '#ff8a4c',
    accentHex: 0xff7a3c,
  },
  {
    id: 'frost',
    ko: '서리 왕국',
    sky: 0x0d1728,
    fog: 0x0d1728,
    hemiSky: 0xd6ecff,
    hemiGround: 0x101c2e,
    key: 0xeaf6ff,
    rim: 0x4fb6d8,
    floor: 0xdcf0ff,
    sigil: 0x7ad8ff,
    accent: '#7ad8ff',
    accentHex: 0x7ad8ff,
  },
  {
    id: 'storm',
    ko: '뇌운 고원',
    sky: 0x141026,
    fog: 0x141026,
    hemiSky: 0xd0c4ff,
    hemiGround: 0x14102a,
    key: 0xf0e8ff,
    rim: 0x9a6aff,
    floor: 0xe6dcff,
    sigil: 0xb08cff,
    accent: '#b08cff',
    accentHex: 0xb08cff,
  },
  {
    id: 'abyss',
    ko: '심연 회랑',
    sky: 0x081018,
    fog: 0x081018,
    hemiSky: 0x9fc8d8,
    hemiGround: 0x06101a,
    key: 0xc8e8ff,
    rim: 0x2f8f8f,
    floor: 0xc8e0e8,
    sigil: 0x4fd8c0,
    accent: '#4fd8c0',
    accentHex: 0x4fd8c0,
  },
  {
    id: 'void',
    ko: '공허의 왕좌',
    sky: 0x0a0412,
    fog: 0x0a0412,
    hemiSky: 0xffa8d0,
    hemiGround: 0x14040f,
    key: 0xffd8ec,
    rim: 0xff3c8f,
    floor: 0xffd8ea,
    sigil: 0xff4d94,
    accent: '#ff4d94',
    accentHex: 0xff4d94,
  },
];

const STAGE_NAMES = [
  '고대의 문',
  '무너진 광장',
  '이끼 낀 회랑',
  '폐허의 제단',
  '폐허의 군주',
  '불씨 협곡',
  '용암 굽이',
  '재의 계단',
  '화염 성채',
  '불의 왕좌',
  '서리 관문',
  '얼어붙은 호수',
  '빙결의 탑',
  '눈보라 성채',
  '서리의 여왕',
  '뇌운 고원',
  '번개 협로',
  '폭풍의 첨탑',
  '천둥 신전',
  '폭풍의 군주',
  '심연 회랑',
  '가라앉은 성',
  '그림자 미궁',
  '심연의 제단',
  '심해의 왕좌',
  '공허의 입구',
  '부서진 차원',
  '종말의 계단',
  '공허의 성좌',
  '드래곤의 왕좌',
];

/**
 * How likely each monster is on a given level. A type only joins the pool once
 * its unlock level arrives, then its weight keeps climbing so late levels are
 * dominated by the newer, meaner families while slimes thin out.
 */
const WEIGHTS = {
  slime: (n) => Math.max(2.2, 7 - n * 0.16),
  bat: (n) => (n >= 1 ? 2.0 + Math.min(2.0, n * 0.07) : 0),
  goblin: (n) => (n >= 2 ? 2.6 + Math.min(1.4, (n - 2) * 0.06) : 0),
  imp: (n) => (n >= 4 ? 1.6 + Math.min(2.2, (n - 4) * 0.1) : 0),
  skeleton: (n) => (n >= 6 ? 2.4 : 0),
  orc: (n) => (n >= 9 ? 2.0 + Math.min(1.6, (n - 9) * 0.09) : 0),
  wisp: (n) => (n >= 11 ? 1.6 + Math.min(1.8, (n - 11) * 0.1) : 0),
  gargoyle: (n) => (n >= 13 ? 1.8 + Math.min(1.0, (n - 13) * 0.08) : 0),
  knight: (n) => (n >= 16 ? 1.4 + Math.min(1.6, (n - 16) * 0.1) : 0),
  golem: (n) => (n >= 18 ? 0.2 + Math.min(0.8, (n - 18) * 0.06) : 0),
};

const POOL_ORDER = ['slime', 'bat', 'goblin', 'imp', 'skeleton', 'orc', 'wisp', 'gargoyle', 'knight', 'golem'];

/** One family gets a boost on each level so neighbouring levels feel different. */
function flavorFor(n, pool) {
  if (!pool.length) return null;
  // rotate through the pool, skipping the plain slime most of the time
  const roster = pool.filter(([t]) => t !== 'slime');
  const list = roster.length ? roster : pool;
  const pick = list[(n * 5 + 1) % list.length][0];
  return { type: pick, mult: 1.9 };
}

function poolFor(n) {
  const pool = POOL_ORDER.map((type) => [type, WEIGHTS[type](n)]).filter(([, w]) => w > 0);
  const flavor = flavorFor(n, pool);
  if (flavor) {
    for (const entry of pool) if (entry[0] === flavor.type) entry[1] *= flavor.mult;
  }
  return { pool, flavor };
}

/* ---------------------------------------------------------- boss wheel -- */

/** The boss that owns this level: 1·11·21 = #0, 2·12·22 = #1, … 10·20 = #9. */
export function bossKindForLevel(level) {
  const n = Math.max(1, Math.floor(Number(level) || 1));
  return BOSS_KINDS[(n - 1) % BOSS_KINDS.length];
}

/** How many times the boss wheel has turned before this level. */
export function bossCycleForLevel(level) {
  const n = Math.max(1, Math.floor(Number(level) || 1));
  return Math.floor((n - 1) / BOSS_CYCLE);
}

/** Unclamped size factor (1, 1.5, 2.25, 3.375, …). */
export function bossScaleRaw(level) {
  return Math.pow(CYCLE_SCALE, bossCycleForLevel(level));
}

/** Rendered/collision size factor, capped so a level 100 boss still fits. */
export function bossScaleForLevel(level) {
  return Math.min(MAX_BOSS_SCALE, bossScaleRaw(level));
}

/** `거대화 ×1.5` — nothing at cycle 0, the factor after that. */
export function bossCycleLabel(level) {
  const cycle = bossCycleForLevel(level);
  if (cycle <= 0) return '';
  const s = bossScaleForLevel(level);
  return `거대화 ×${String(Number(s.toFixed(3)))}`;
}

/**
 * Boss schedule for a level: the level's own boss is the climax, and earlier
 * slots are filled with the other nine so the run still ramps up to it.
 */
function bossPlan(level) {
  const primary = bossKindForLevel(level);
  const count = level <= 3 ? 1 : level <= 6 ? 2 : level <= 12 ? 3 : 4;
  const spreads = {
    1: [0.72],
    2: [0.42, 0.88],
    3: [0.36, 0.62, 0.9],
    4: [0.3, 0.52, 0.74, 0.95],
  }[count];
  // the other bosses step forward from the wheel, never the primary twice
  const ring = BOSS_KINDS.filter((k) => k !== primary);
  const plan = [];
  const extraCount = count - 1;
  for (let i = 0; i < extraCount; i++) {
    plan.push({ kind: ring[(level + i * 3) % ring.length], frac: spreads[i] });
  }
  plan.push({ kind: primary, frac: spreads[count - 1] });
  return plan;
}

const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);

const cache = new Map();

/**
 * Full definition for `level` (1-based, endless). Cached: the arena asks once
 * per run. Numbers are all gentle linear steps plus the boss cycle bonus, so
 * the difficulty curve never has a hidden plateau.
 */
export function getStageConfig(level) {
  const n = clamp(Math.round(Number(level) || 1), 1, LEVEL_CAP);
  if (cache.has(n)) return cache.get(n);
  const theme = THEMES[Math.min(THEMES.length - 1, Math.floor((n - 1) / 5))];
  const { pool, flavor } = poolFor(n);
  const plan = bossPlan(n);
  const duration = Math.round(60 + Math.min(60, (n - 1) * 1.5));
  const bossKind = bossKindForLevel(n);
  const bossCycle = bossCycleForLevel(n);
  const bossScale = bossScaleForLevel(n);
  const bossHpMul = (1 + (n - 1) * 0.2) * (1 + (bossScaleRaw(n) - 1) * 0.7);
  const stage = {
    n,
    level: n,
    name: STAGE_NAMES[n - 1] || `${theme.ko} ${Math.floor((n - 1) / 5) + 1}장`,
    theme,
    duration,
    waveCount: 5 + Math.floor(n / 2),
    pool,
    flavor: flavor ? flavor.type : null,
    bossPlan: plan,
    bossTimes: plan.map((p) => Math.round(duration * p.frac)),
    bossKind,
    bossCycle,
    bossScale,
    bossScaleRaw: bossScaleRaw(n),
    bossCycleLabel: bossCycleLabel(n),
    hpMul: 1 + (n - 1) * HP_PER_LEVEL,
    // attack power climbs with the level too: a level-5 crowd has to hurt even
    // when the player has bought no HP upgrades
    dmgMul: 1 + Math.min(8, (n - 1) * DMG_PER_LEVEL),
    speedMul: 1 + Math.min(0.32, (n - 1) * 0.008),
    bossHpMul,
    bossDmgMul: 1 + Math.min(8, (n - 1) * BOSS_DMG_PER_LEVEL),
    maxEnemies: Math.min(420, 110 + n * 7),
    batch: Math.min(12, 3 + Math.floor(n / 3)),
    spawnInterval: Math.max(0.16, 0.62 - n * 0.012),
    goldMul: 1 + (n - 1) * 0.18,
    gemMul: 1 + (n - 1) * 0.12,
    firstClearGems: 12 + n * 3,
  };
  stage.bossNames = plan.map((p) => BOSS_LABEL[p.kind]);
  stage.desc = `${theme.ko} · ${duration}초 · 보스 ${plan.length} · 군단 ${stage.batch}기 동시 습격`;
  cache.set(n, stage);
  return stage;
}

/** Legacy name kept for every caller that still says "stage". */
export const stageDef = getStageConfig;

/** Level 1 is always playable; clearing level n unlocks n + 1. */
export function isUnlocked(n, cleared) {
  return n <= Math.max(1, cleared + 1);
}
