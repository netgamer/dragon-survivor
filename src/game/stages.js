/**
 * Stage progression: 30 hand-tuned stages across six themed regions.
 *
 * A stage owns everything that changes between runs — how long it lasts, which
 * monsters can appear and how thick the horde gets, which bosses arrive and in
 * what order, how hard everything hits and what the run pays out. The arena
 * reads one of these objects and never hard-codes a wave table again.
 */

export const STAGE_COUNT = 30;

export const BOSS_KINDS = ['goblin-king', 'bone-knight', 'magma-golem', 'storm-wyvern', 'frost-lich'];

export const BOSS_LABEL = {
  'goblin-king': '고블린 대왕',
  'bone-knight': '해골 기사',
  'magma-golem': '용암 골렘',
  'storm-wyvern': '폭풍 와이번',
  'frost-lich': '서리 리치',
};

/** Six regions, five stages each. Colours tint sky, fog, lights and floor. */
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
 * How likely each monster is on a given stage. A type only joins the pool once
 * its unlock stage arrives, then its weight keeps climbing so late stages are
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

/** One family gets a boost on each stage so neighbouring stages feel different. */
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

/** Boss schedule: who shows up, and when (as a fraction of the run). */
function bossPlan(n) {
  if (n <= 3) {
    return [{ kind: ['goblin-king', 'bone-knight', 'magma-golem'][n - 1], frac: 0.72 }];
  }
  if (n === 4) {
    return [
      { kind: 'goblin-king', frac: 0.45 },
      { kind: 'bone-knight', frac: 0.86 },
    ];
  }
  if (n === 5) {
    return [
      { kind: 'bone-knight', frac: 0.42 },
      { kind: 'magma-golem', frac: 0.85 },
    ];
  }
  if (n === 6) {
    return [
      { kind: 'storm-wyvern', frac: 0.4 },
      { kind: 'goblin-king', frac: 0.82 },
    ];
  }
  // later stages: rotate through all five bosses, more of them as it climbs
  const count = n <= 9 ? 2 : n <= 15 ? 3 : n <= 23 ? 3 : n === 30 ? 4 : 3;
  const spread = n <= 9 ? [0.45, 0.9] : count === 3 ? [0.4, 0.7, 0.95] : [0.38, 0.6, 0.8, 0.97];
  return spread.map((frac, i) => ({ kind: BOSS_KINDS[(n + i) % BOSS_KINDS.length], frac }));
}

const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);

const cache = new Map();

/**
 * Full definition for stage `n` (1-based). Cached: the arena asks once per run.
 */
export function stageDef(n) {
  n = clamp(Math.round(Number(n) || 1), 1, STAGE_COUNT);
  if (cache.has(n)) return cache.get(n);
  const theme = THEMES[Math.min(THEMES.length - 1, Math.floor((n - 1) / 5))];
  const { pool, flavor } = poolFor(n);
  const plan = bossPlan(n);
  const duration = Math.round(60 + Math.min(54, (n - 1) * 1.8));
  const stage = {
    n,
    name: STAGE_NAMES[n - 1] || `${n} 스테이지`,
    theme,
    duration,
    waveCount: 5 + Math.floor(n / 2),
    pool,
    flavor: flavor ? flavor.type : null,
    bossPlan: plan,
    bossTimes: plan.map((p) => Math.round(duration * p.frac)),
    hpMul: 1 + (n - 1) * 0.24,
    dmgMul: 1 + (n - 1) * 0.085,
    speedMul: 1 + Math.min(0.32, (n - 1) * 0.011),
    bossHpMul: 1 + (n - 1) * 0.15,
    bossDmgMul: 1 + (n - 1) * 0.07,
    maxEnemies: Math.min(340, 110 + n * 7),
    batch: Math.min(10, 3 + Math.floor(n / 3)),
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

/** Stage 1 is always playable; clearing stage n unlocks n + 1. */
export function isUnlocked(n, cleared) {
  return n <= Math.max(1, cleared + 1);
}
