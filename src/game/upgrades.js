/**
 * Rogue-lite level-up cards. Each card has an icon, a short title/desc built
 * from its current level, and a max stack. `apply(stats, levels)` values are
 * read by computeStats through the `levels` map, so picking a card simply
 * increments its level and the next battle tick sees the new numbers.
 */
export const RUN_UPGRADES = [
  {
    id: 'atk',
    icon: '⚔️',
    title: '예리한 발톱',
    desc: '공격력 +22%',
    max: 8,
    tier: 'atk',
  },
  {
    id: 'aspd',
    icon: '💨',
    title: '폭풍의 날갯짓',
    desc: '공격속도 +15%',
    max: 8,
    tier: 'speed',
  },
  {
    id: 'proj',
    icon: '🎯',
    title: '분열하는 숨결',
    desc: '기본 공격 투사체 +1',
    max: 4,
    tier: 'atk',
  },
  {
    id: 'move',
    icon: '👣',
    title: '가벼운 발놀림',
    desc: '이동속도 +12%',
    max: 5,
    tier: 'speed',
  },
  {
    id: 'crit',
    icon: '💥',
    title: '치명적인 일격',
    desc: '치명타 확률 +7%',
    max: 5,
    tier: 'crit',
  },
  {
    id: 'magnet',
    icon: '🧲',
    title: '탐욕의 자석',
    desc: '경험치 획득 범위 +35%',
    max: 4,
    tier: 'util',
  },
  {
    id: 'skill',
    icon: '✨',
    title: '속성 각성',
    desc: '속성 스킬 피해 +25%',
    max: 6,
    tier: 'skill',
  },
  {
    id: 'skillSize',
    icon: '🌊',
    title: '확산하는 기운',
    desc: '속성 스킬 범위 +18%',
    max: 4,
    tier: 'skill',
  },
  {
    id: 'maxhp',
    icon: '❤️',
    title: '굳건한 심장',
    desc: '최대 체력 +18% · 즉시 회복',
    max: 6,
    tier: 'hp',
  },
  {
    id: 'regen',
    icon: '🌱',
    title: '재생하는 비늘',
    desc: '초당 체력 회복 +0.7%',
    max: 4,
    tier: 'hp',
  },
  {
    id: 'pierce',
    icon: '➡️',
    title: '꿰뚫는 송곳니',
    desc: '기본 공격 관통 +1',
    max: 3,
    tier: 'atk',
  },
  {
    id: 'cdr',
    icon: '⏱️',
    title: '가속하는 마나',
    desc: '속성 스킬 쿨타임 -8%',
    max: 4,
    tier: 'skill',
  },
  {
    id: 'gold',
    icon: '💰',
    title: '황금의 눈',
    desc: '골드 +25% · 경험치 +10%',
    max: 4,
    tier: 'util',
  },
  {
    id: 'evolve',
    icon: '🐲',
    title: '드래곤 각성',
    desc: '속성 스킬이 진화합니다 (1회)',
    max: 1,
    minLevel: 5,
    tier: 'evolve',
  },
];

export const UPGRADE_BY_ID = Object.fromEntries(RUN_UPGRADES.map((u) => [u.id, u]));

/**
 * Three distinct cards the player can actually take right now.
 * `evolve` is prioritised once it unlocks so the skill evolution is felt.
 */
export function rollCards(levels, level, rand = Math.random, count = 3) {
  const pool = RUN_UPGRADES.filter((u) => {
    if ((levels[u.id] || 0) >= u.max) return false;
    if (u.minLevel && level < u.minLevel) return false;
    return true;
  });
  const picked = [];
  const evolve = pool.find((u) => u.id === 'evolve');
  if (evolve) {
    picked.push(evolve);
    pool.splice(pool.indexOf(evolve), 1);
  }
  const rest = pool.slice();
  while (picked.length < count && rest.length) {
    const i = Math.floor(rand() * rest.length);
    picked.push(rest.splice(i, 1)[0]);
  }
  // never hand out fewer than the pool allows; fill with a repeatable fallback
  while (picked.length < count) picked.push(UPGRADE_BY_ID.gold);
  return picked.slice(0, count);
}

/** XP needed to reach the next level. */
export function xpForLevel(level) {
  return Math.round(10 + Math.pow(level, 1.42) * 8);
}
