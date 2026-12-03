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
    desc: '속성 스킬 각성 — 이펙트가 최대로 화려해집니다 (1회)',
    max: 1,
    minLevel: 5,
    tier: 'evolve',
  },
];

export const UPGRADE_BY_ID = Object.fromEntries(RUN_UPGRADES.map((u) => [u.id, u]));

/** The element skill itself can be raised Lv.1 → Lv.5 inside a run. */
export const SKILL_LV_MAX = 5;
export const SKILL_LV_DAMAGE = 0.28;
export const SKILL_LV_RADIUS = 0.1;
export const SKILL_LV_CDR = 0.06;

/** What one element-skill level adds, in the words of that element. */
const SKILL_LV_GAIN = {
  aura: '위력 +28% · 범위 +10% · 불기둥 +1',
  blizzard: '위력 +28% · 범위 +10% · 얼음 파편 +4',
  chain: '위력 +28% · 연쇄 +1 · 범위 +10%',
  spores: '위력 +28% · 범위 +10% · 포자 +3',
  shield: '보호막 +15% · 위력 +28% · 범위 +10%',
  starburst: '위력 +28% · 광선 +1 · 범위 +10%',
  shockwave: '위력 +28% · 밀치기 +8% · 범위 +10%',
  haste: '가속 지속 +0.4초 · 위력 +28% · 범위 +10%',
};

/**
 * The live card for the dragon's own element skill. It is built per level-up so
 * the card always names the concrete gain the next level gives.
 */
export function elementSkillCard(elementMeta, skillLevel) {
  const next = Math.min(SKILL_LV_MAX, skillLevel + 1);
  const kind = elementMeta?.skill?.kind;
  // Lv.2 and Lv.4 are the steps where the cast itself gains a new layer
  const fxUp = next === 2 || next === 4 ? ' · 이펙트 강화' : '';
  return {
    id: 'skillLv',
    icon: elementMeta?.icon || '✨',
    title: elementMeta?.skillName || '속성 스킬',
    desc: (SKILL_LV_GAIN[kind] || '위력 +28% · 범위 +10%') + fxUp,
    lvLabel: `Lv.${skillLevel} → ${next}`,
    tag: elementMeta ? `${elementMeta.ko} 속성` : '속성 스킬',
    color: elementMeta?.color || '#ffd35c',
    max: SKILL_LV_MAX,
    tier: 'element',
    element: true,
  };
}

/**
 * Three distinct cards the player can actually take right now.
 * The dragon's element skill is always offered until it hits Lv.5 (the user
 * asked for a visible skill-upgrade path), and `evolve` is prioritised once it
 * unlocks so the skill evolution is felt too.
 */
export function rollCards(levels, level, rand = Math.random, count = 3, ctx = {}) {
  // Every card, including the dragon's element skill and the awakening, is
  // drawn from the same pool. The awakening only enters the pool at Lv.5, and
  // the element skill is guaranteed just once (its first Lv.1→2 offer) so the
  // upgrade path is introduced without eating two of the three slots every
  // level-up.
  const pool = RUN_UPGRADES.filter((u) => {
    if ((levels[u.id] || 0) >= u.max) return false;
    if (u.minLevel && level < u.minLevel) return false;
    return true;
  }).map((u) => (u.id === 'evolve' ? { ...u, weight: 1.7 } : u));

  const picked = [];
  let guaranteedSkill = null;
  if (ctx.elementMeta) {
    const skillLevel = 1 + (levels.skillLv || 0);
    if (skillLevel < SKILL_LV_MAX) {
      const card = { ...elementSkillCard(ctx.elementMeta, skillLevel), weight: 1.9 };
      pool.push(card);
      if (!levels.skillLv) guaranteedSkill = card;
    }
  }
  if (guaranteedSkill) {
    picked.push(guaranteedSkill);
    pool.splice(pool.indexOf(guaranteedSkill), 1);
  }

  const rest = pool.slice();
  while (picked.length < count && rest.length) {
    const total = rest.reduce((s, u) => s + (u.weight || 1), 0);
    let r = rand() * total;
    let idx = rest.length - 1;
    for (let i = 0; i < rest.length; i++) {
      r -= rest[i].weight || 1;
      if (r <= 0) {
        idx = i;
        break;
      }
    }
    picked.push(rest.splice(idx, 1)[0]);
  }
  // never hand out fewer than the pool allows; fill with a repeatable fallback
  while (picked.length < count) picked.push(UPGRADE_BY_ID.gold);
  return picked.slice(0, count);
}

/** XP needed to reach the next level. */
export function xpForLevel(level) {
  return Math.round(10 + Math.pow(level, 1.42) * 8);
}
