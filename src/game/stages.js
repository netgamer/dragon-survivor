/**
 * Endless stage progression across six dungeon biomes.
 *
 * Every 30 levels the run moves to the next dungeon, and after the sixth the
 * cycle starts over (level 181 is the forest again, one tier harder), so the
 * ladder never ends and never repeats a layout twice in a row:
 *
 *   1~30   숲속 던전      forest
 *   31~60  돌산의 던전    stone
 *   61~90  강철의 던전    steel
 *   91~120 얼음 던전      ice
 *   121~150 지하 금광 동굴 gold
 *   151~180 불의 던전     fire
 *   181~   숲속 던전 …
 *
 * Inside a dungeon the boss wheel turns once every ten levels: the first ten
 * levels summon the dungeon's first boss, the next ten its second, the next
 * its first again 1.5× larger (×2.25, ×3.375 …) — the same "거대화" ladder the
 * game always had, now themed to the dungeon the player is standing in.
 *
 * The monster roster is per dungeon as well: the forest sends slimes, bats,
 * goblins, wasps and spiders, the stone halls crabs, bones and gargoyles, and
 * so on, with later families unlocking as the dungeon goes deeper.
 */

export const STAGE_COUNT = 30; // legacy save width; levels go far beyond this
export const LEVEL_CAP = 9999; // sanity bound for the number field / storage
export const BIOME_SPAN = 30;
export const BOSS_CYCLE = 10;
export const CYCLE_SCALE = 1.5;
/** Visual/collision cap: past this the body would cover the whole screen. */
export const MAX_BOSS_SCALE = 4;
export const HP_PER_LEVEL = 0.22;
export const DMG_PER_LEVEL = 0.12;
export const BOSS_DMG_PER_LEVEL = 0.1;

/**
 * Boss catalogue. The first ten are the original wheel (kept in this order for
 * saved runs and the boss catalogue screen); the last four are the dungeon
 * lords that only exist in their own biome.
 */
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
  'forest-spider',
  'rock-titan',
  'glacier-dragon',
  'gold-golem',
];

export const BOSS_LABEL = {
  'goblin-king': '고블린 대왕',
  'bone-knight': '해골 기사',
  'magma-golem': '용암 군주',
  'storm-wyvern': '폭풍 와이번',
  'frost-lich': '서리 리치',
  'abyss-hydra': '심연의 히드라',
  'dune-scorpion': '스콜피온 킹',
  'thunder-griffin': '천둥 그리핀',
  'iron-titan': '강철 타이탄',
  'void-dragon': '공허 드래곤 로드',
  'forest-spider': '숲 거미 여왕',
  'rock-titan': '바위 거신',
  'glacier-dragon': '빙하 드래곤',
  'gold-golem': '황금 골렘 킹',
};

/**
 * The six dungeons. `mobs` is the spawn table for that dungeon; `from` is the
 * floor (1~30 inside the dungeon) where the family joins, `w` its weight once
 * it has, and `rise` how much the weight keeps climbing towards floor 30 so
 * the newest arrivals slowly take over the wave.
 */
export const BIOMES = [
  {
    id: 'forest',
    ko: '숲속 던전',
    short: '숲속',
    badge: '🌲',
    en: 'FOREST',
    subtitle: '이끼와 초원, 나무와 버섯이 우거진 사냥터',
    palette: {
      sky: 0x0b1a12,
      fog: 0x0b1a12,
      hemiSky: 0xd6f5c8,
      hemiGround: 0x16301c,
      key: 0xfff3d0,
      rim: 0x6fd08a,
      floor: 0xb8d99a,
      sigil: 0x8fe07a,
      accent: '#8fe07a',
      accentHex: 0x8fe07a,
      decal: 0x4f9c46,
      mist: 0x9fe0a0,
    },
    subs: ['이끼 숲 입구', '버섯 그늘 길', '고목의 제단'],
    mobs: [
      ['slime', 1, 3.4, 0.5],
      ['bat', 1, 2.1, 0.5],
      ['goblin', 2, 3.0, 0.8],
      ['wasp', 6, 2.5, 1.0],
      ['spider', 12, 2.4, 1.0],
    ],
    bosses: ['goblin-king', 'forest-spider'],
    props: {
      trees: 26,
      pines: 14,
      bushes: 34,
      plants: 30,
      rocks: 90,
      crystals: 0,
      columns: 0,
      metal: 0,
      snow: 0,
      gold: 0,
      fire: 0,
      decals: 22,
    },
  },
  {
    id: 'stone',
    ko: '돌산의 던전',
    short: '돌산',
    badge: '🪨',
    en: 'STONE',
    subtitle: '암반과 바위 기둥, 무너진 유적이 이어진 산길',
    palette: {
      sky: 0x14131c,
      fog: 0x14131c,
      hemiSky: 0xd8d4dc,
      hemiGround: 0x1a1820,
      key: 0xfff4e6,
      rim: 0x9a92b8,
      floor: 0xc8c4c8,
      sigil: 0xa89ce0,
      accent: '#b8a8ff',
      accentHex: 0xa89ce0,
      decal: 0x6d6480,
      mist: 0xb8b0d0,
    },
    subs: ['자갈 협곡', '바위 기둥 회랑', '돌산 정상'],
    mobs: [
      ['crab', 1, 3.0, 0.6],
      ['boneminion', 1, 2.6, 0.7],
      ['gargoyle', 6, 2.2, 1.0],
      ['golem', 10, 1.6, 0.6],
      ['skeleton', 16, 2.8, 1.0],
    ],
    bosses: ['rock-titan', 'storm-wyvern', 'thunder-griffin'],
    props: {
      trees: 0,
      pines: 0,
      bushes: 8,
      plants: 0,
      rocks: 150,
      crystals: 18,
      columns: 34,
      metal: 0,
      snow: 0,
      gold: 0,
      fire: 0,
      decals: 18,
    },
  },
  {
    id: 'steel',
    ko: '강철의 던전',
    short: '강철',
    badge: '⚙️',
    en: 'STEEL',
    subtitle: '철판 바닥과 톱니, 꺼지지 않는 용광로의 기계 성채',
    palette: {
      sky: 0x0d1116,
      fog: 0x0d1116,
      hemiSky: 0xc8d8e8,
      hemiGround: 0x141c22,
      key: 0xe8f2ff,
      rim: 0x7fa8c8,
      floor: 0xa8b6c4,
      sigil: 0x7fb8e0,
      accent: '#8fc4e8',
      accentHex: 0x7fb8e0,
      decal: 0x4a5560,
      mist: 0xa8bccc,
    },
    subs: ['녹슨 문', '톱니 작업장', '강철 심장부'],
    mobs: [
      ['mech', 1, 2.2, 0.8],
      ['knight', 1, 2.6, 0.7],
      ['steelskull', 6, 2.8, 1.0],
      ['forgeimp', 12, 2.0, 1.0],
      ['gargoyle', 18, 1.8, 0.8],
    ],
    bosses: ['iron-titan', 'bone-knight'],
    props: {
      trees: 0,
      pines: 0,
      bushes: 0,
      plants: 0,
      rocks: 60,
      crystals: 10,
      columns: 22,
      metal: 42,
      snow: 0,
      gold: 0,
      fire: 8,
      decals: 16,
    },
  },
  {
    id: 'ice',
    ko: '얼음 던전',
    short: '얼음',
    badge: '❄️',
    en: 'ICE',
    subtitle: '빙판과 눈보라, 얼음 수정이 자란 서리 궁전',
    palette: {
      sky: 0x0a1626,
      fog: 0x0a1626,
      hemiSky: 0xdcefff,
      hemiGround: 0x101c2c,
      key: 0xffffff,
      rim: 0x5fc8ff,
      floor: 0xc0e4ff,
      sigil: 0x8fe4ff,
      accent: '#8fe4ff',
      accentHex: 0x8fe4ff,
      decal: 0x9fd4ee,
      mist: 0xd0f0ff,
    },
    subs: ['서리 관문', '얼어붙은 호수', '빙결의 탑'],
    mobs: [
      ['wisp', 1, 2.6, 0.6],
      ['icegolem', 1, 1.7, 0.5],
      ['hedgehog', 5, 2.4, 1.0],
      ['frostbone', 10, 2.4, 1.0],
      ['gargoyle', 18, 1.7, 0.8],
    ],
    bosses: ['frost-lich', 'glacier-dragon'],
    props: {
      trees: 0,
      pines: 30,
      bushes: 0,
      plants: 0,
      rocks: 110,
      crystals: 30,
      columns: 8,
      metal: 0,
      snow: 40,
      gold: 0,
      fire: 0,
      decals: 26,
    },
  },
  {
    id: 'gold',
    ko: '지하 금광 동굴',
    short: '금광',
    badge: '⛏️',
    en: 'GOLD',
    subtitle: '광산 레일과 금맥, 수정이 박힌 지하 갱도',
    palette: {
      sky: 0x16100a,
      fog: 0x16100a,
      hemiSky: 0xffe8c4,
      hemiGround: 0x1e160e,
      key: 0xfff2d8,
      rim: 0xc89440,
      floor: 0xf0cf90,
      sigil: 0xffcf6a,
      accent: '#ffcf6a',
      accentHex: 0xffcf6a,
      decal: 0x8a6a30,
      mist: 0xe0c888,
    },
    subs: ['폐광 입구', '금맥 갱도', '황금 광장'],
    mobs: [
      ['rat', 1, 3.0, 0.6],
      ['goldimp', 1, 2.4, 0.8],
      ['gemgolem', 8, 1.8, 0.6],
      ['cavespider', 14, 2.2, 1.0],
    ],
    bosses: ['gold-golem', 'dune-scorpion', 'abyss-hydra'],
    props: {
      trees: 0,
      pines: 0,
      bushes: 0,
      plants: 0,
      rocks: 120,
      crystals: 26,
      columns: 18,
      metal: 16,
      snow: 0,
      gold: 26,
      fire: 6,
      decals: 18,
    },
  },
  {
    id: 'fire',
    ko: '불의 던전',
    short: '불',
    badge: '🔥',
    en: 'FIRE',
    subtitle: '흑요석과 용암 균열이 갈라진 화산 심부',
    palette: {
      sky: 0x1a0a0c,
      fog: 0x1a0a0c,
      hemiSky: 0xffc090,
      hemiGround: 0x2a0e0c,
      key: 0xffd9b0,
      rim: 0xff6a3c,
      floor: 0xe0a888,
      sigil: 0xff7a3c,
      accent: '#ff8a4c',
      accentHex: 0xff7a3c,
      decal: 0x8a2410,
      mist: 0xffa060,
    },
    subs: ['불씨 균열', '용암 굽이', '흑요석 왕좌'],
    mobs: [
      ['magmaslime', 1, 3.0, 0.5],
      ['fireimp', 1, 2.6, 0.8],
      ['orc', 6, 2.6, 1.0],
      ['balrog', 12, 1.8, 0.8],
      ['gargoyle', 18, 2.0, 1.0],
    ],
    bosses: ['magma-golem', 'void-dragon'],
    props: {
      trees: 0,
      pines: 0,
      bushes: 0,
      plants: 0,
      rocks: 130,
      crystals: 16,
      columns: 14,
      metal: 0,
      snow: 0,
      gold: 0,
      fire: 46,
      decals: 30,
    },
  },
];

/** Palette per biome, with the legacy `THEMES` name kept for old callers. */
export const THEMES = BIOMES.map((b) => ({ ...b.palette, id: b.id, ko: b.ko }));

const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const levelOf = (level) => clamp(Math.round(Number(level) || 1), 1, LEVEL_CAP);

/** Which dungeon a level belongs to (0-based index, cycles forever). */
export function biomeIndexForLevel(level) {
  const n = levelOf(level);
  return Math.floor((n - 1) / BIOME_SPAN) % BIOMES.length;
}

/** The dungeon definition for a level. */
export function biomeForLevel(level) {
  return BIOMES[biomeIndexForLevel(level)];
}

/** 1~30 position inside the current dungeon. */
export function floorInBiome(level) {
  const n = levelOf(level);
  return (n - 1) % BIOME_SPAN;
}

/* ---------------------------------------------------------- boss wheel -- */

/** The boss that owns this level: the dungeon's roster turns every 10 levels. */
export function bossKindForLevel(level) {
  const n = levelOf(level);
  const biome = biomeForLevel(n);
  const slot = Math.floor(floorInBiome(n) / BOSS_CYCLE) % biome.bosses.length;
  return biome.bosses[slot];
}

/** How many times the ten-level boss wheel has turned before this level. */
export function bossCycleForLevel(level) {
  const n = levelOf(level);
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
 * slots are filled with the other bosses of the same dungeon so the run ramps
 * up inside the theme instead of borrowing a stranger from another biome.
 */
function bossPlan(level) {
  const n = levelOf(level);
  const biome = biomeForLevel(n);
  const primary = bossKindForLevel(n);
  const count = n <= 3 ? 1 : n <= 6 ? 2 : n <= 12 ? 3 : 4;
  const spreads = {
    1: [0.72],
    2: [0.42, 0.88],
    3: [0.36, 0.62, 0.9],
    4: [0.3, 0.52, 0.74, 0.95],
  }[count];
  const ring = biome.bosses.filter((k) => k !== primary);
  const plan = [];
  const extraCount = count - 1;
  for (let i = 0; i < extraCount; i++) {
    if (!ring.length) break;
    plan.push({ kind: ring[(Math.floor(floorInBiome(n) / BOSS_CYCLE) + i * 2) % ring.length], frac: spreads[i] });
  }
  plan.push({ kind: primary, frac: spreads[count - 1] });
  return plan;
}

/* ------------------------------------------------------------- monster -- */

/**
 * Spawn table for a level. A family joins at its `from` floor and its weight
 * climbs by `rise` per floor after that, so a dungeon starts with its basic
 * residents and ends with the mean ones crowding the basic ones out.
 */
function poolFor(level) {
  const n = levelOf(level);
  const biome = biomeForLevel(n);
  const floor = floorInBiome(n);
  const pool = [];
  for (const [type, from, w, rise] of biome.mobs) {
    if (floor + 1 < from) continue;
    const grown = w * (1 + Math.min(1.1, (floor + 1 - from) * 0.035 * (rise ?? 1)));
    pool.push([type, grown]);
  }
  const roster = pool.filter(([t]) => !['slime', 'magmaslime', 'rat'].includes(t));
  const list = roster.length ? roster : pool;
  const flavor = list.length ? list[(n * 5 + 1) % list.length][0] : null;
  if (flavor) for (const entry of pool) if (entry[0] === flavor) entry[1] *= 1.7;
  return { pool, flavor };
}

const cache = new Map();

/**
 * Full definition for `level` (1-based, endless). Cached: the arena asks once
 * per run. Numbers are all gentle linear steps plus the boss cycle bonus, so
 * the difficulty curve never has a hidden plateau.
 */
export function getStageConfig(level) {
  const n = levelOf(level);
  if (cache.has(n)) return cache.get(n);
  const biome = biomeForLevel(n);
  const floor = floorInBiome(n);
  const cycle = Math.floor(floor / BOSS_CYCLE);
  const sub = biome.subs[cycle % biome.subs.length];
  const theme = { ...biome.palette, id: biome.id, ko: biome.ko };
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
    name: `${biome.ko} ${sub}`,
    theme,
    dungeon: {
      id: biome.id,
      ko: biome.ko,
      short: biome.short,
      badge: biome.badge,
      en: biome.en,
      subtitle: biome.subtitle,
      floor: floor + 1,
      of: BIOME_SPAN,
      index: biomeIndexForLevel(n),
      bosses: biome.bosses,
    },
    duration,
    waveCount: 5 + Math.floor(n / 2),
    pool,
    flavor: flavor || null,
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
  stage.desc = `${biome.badge} ${biome.ko} ${floor + 1}층 · ${duration}초 · 보스 ${plan.length} · 군단 ${stage.batch}기 동시 습격`;
  cache.set(n, stage);
  return stage;
}

/** Legacy name kept for every caller that still says "stage". */
export const stageDef = getStageConfig;

/** Level 1 is always playable; clearing level n unlocks n + 1. */
export function isUnlocked(n, cleared) {
  return n <= Math.max(1, cleared + 1);
}
