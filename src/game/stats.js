/**
 * Combat stats: dragon (element + rarity + 6 parts) × permanent upgrades
 * × in-run level-up upgrades → the numbers the arena uses.
 */
import { PART_BY_ID } from '../dragon-parts.js';
import { dragonElement } from '../dragon.js';
import { PERM_BY_ID, dragonLevel, levelStatMul } from '../meta.js';

export const RARITY_MULT = { common: 1.0, rare: 1.18, epic: 1.42, legendary: 1.75 };
export const RARITY_LABEL = { common: '일반', rare: '희귀', epic: '영웅', legendary: '전설' };

/** Per-element combat profile. `base` is a common-rarity dragon. */
export const ELEMENTS = {
  fire: {
    ko: '불꽃',
    icon: '🔥',
    color: '#ff8a3c',
    glow: 'rgba(255,138,60,.65)',
    basicName: '관통 화염구',
    basicDesc: '가장 가까운 적을 향해 꿰뚫는 화염구를 쏘고, 명중한 적을 불태웁니다.',
    skillName: '작열의 오라',
    skillDesc: '드래곤 주위가 불타는 고리로 덮여, 닿는 모든 적에게 지속 피해를 줍니다.',
    base: { hp: 108, atk: 14, aspd: 1.12, crit: 0.05, speed: 5.0 },
    skill: { kind: 'aura', cd: 0.8, radius: 3.1, mult: 0.5, label: '화상' },
  },
  ice: {
    ko: '얼음',
    icon: '❄️',
    color: '#8fe6ff',
    glow: 'rgba(143,230,255,.6)',
    basicName: '서리 파편',
    basicDesc: '부채꼴로 얼음 파편 3개를 흩뿌려 적을 느려지게 합니다.',
    skillName: '빙결의 회오리',
    skillDesc: '넓은 냉기 고리가 퍼지며 적을 얼려 이동 속도를 크게 떨어뜨립니다.',
    base: { hp: 116, atk: 11.5, aspd: 1.2, crit: 0.05, speed: 4.9 },
    skill: { kind: 'blizzard', cd: 1.1, radius: 4.4, mult: 0.42, slow: 0.5, label: '빙결' },
  },
  thunder: {
    ko: '번개',
    icon: '⚡',
    color: '#bb8cff',
    glow: 'rgba(187,140,255,.65)',
    basicName: '뇌광 탄환',
    basicDesc: '매우 빠른 번개 탄을 연사합니다.',
    skillName: '연쇄 번개',
    skillDesc: '번개가 적들 사이를 튕기며 최대 4명에게 연쇄 피해를 줍니다.',
    base: { hp: 100, atk: 12, aspd: 1.42, crit: 0.06, speed: 5.3 },
    skill: { kind: 'chain', cd: 3.0, radius: 6.5, mult: 0.95, jumps: 4, label: '감전' },
  },
  forest: {
    ko: '숲',
    icon: '🌿',
    color: '#a6d37e',
    glow: 'rgba(166,211,126,.6)',
    basicName: '가시 잎사귀',
    basicDesc: '적을 추적하는 가시 잎을 날려 보냅니다.',
    skillName: '독 포자 & 재생',
    skillDesc: '독 포자를 퍼뜨려 지속 피해를 주고, 드래곤은 매초 체력을 회복합니다.',
    base: { hp: 132, atk: 10.5, aspd: 1.15, crit: 0.04, speed: 4.8 },
    skill: { kind: 'spores', cd: 1.0, radius: 3.4, mult: 0.3, regen: 0.018, label: '독' },
  },
  gold: {
    ko: '황금',
    icon: '👑',
    color: '#ffd35c',
    glow: 'rgba(255,211,92,.65)',
    basicName: '황금 파동',
    basicDesc: '무겁고 느리지만 강력한 황금 구체를 발사합니다.',
    skillName: '황금 방패',
    skillDesc: '보호막을 얻고, 황금 충격파로 주변을 밀쳐내며 골드를 더 얻습니다.',
    base: { hp: 128, atk: 16.5, aspd: 0.92, crit: 0.05, speed: 4.7 },
    skill: { kind: 'shield', cd: 4.2, radius: 3.8, mult: 0.75, shield: 0.22, gold: 0.12, label: '보호막' },
  },
  diamond: {
    ko: '다이아',
    icon: '💎',
    color: '#dff3ff',
    glow: 'rgba(223,243,255,.7)',
    basicName: '프리즘 랜스',
    basicDesc: '관통력 높은 프리즘 창을 발사하며 치명타 확률이 높습니다.',
    skillName: '스타버스트',
    skillDesc: '여덟 갈래 프리즘 광선이 사방으로 뻗어 적을 꿰뚫습니다.',
    base: { hp: 96, atk: 13, aspd: 1.18, crit: 0.12, speed: 5.1 },
    skill: { kind: 'starburst', cd: 3.2, radius: 7, mult: 0.72, rays: 8, label: '관통' },
  },
  white: {
    ko: '하양',
    icon: '🤍',
    color: '#ffe6c2',
    glow: 'rgba(255,230,194,.6)',
    basicName: '빛의 깃털',
    basicDesc: '빠른 빛의 깃털을 쏘아 적을 밀쳐냅니다.',
    skillName: '성스러운 파동',
    skillDesc: '충격파가 퍼지며 주변 적을 강하게 밀어내고 피해를 줍니다.',
    base: { hp: 112, atk: 11, aspd: 1.34, crit: 0.05, speed: 5.2 },
    skill: { kind: 'shockwave', cd: 2.6, radius: 4.6, mult: 0.66, push: 5.5, label: '밀치기' },
  },
  spotted: {
    ko: '점박이',
    icon: '🩵',
    color: '#9ff5dc',
    glow: 'rgba(159,245,220,.6)',
    basicName: '튕기는 구슬',
    basicDesc: '적에 부딪히면 튕겨 나가는 에너지 구슬을 발사합니다.',
    skillName: '질풍 가속',
    skillDesc: '순간적으로 이동·공격 속도가 폭발하고, 회전 구슬이 주변을 지킵니다.',
    base: { hp: 104, atk: 11, aspd: 1.26, crit: 0.05, speed: 5.6 },
    skill: { kind: 'haste', cd: 5.0, radius: 2.6, mult: 0.5, haste: 0.55, label: '가속' },
  },
};

export const ELEMENT_BY_PART = ELEMENTS;

/** What each of the six parts gives the fighter. */
export const PART_BONUS = {
  bg: { key: 'move', label: '이동속도', unit: 0.03 },
  wings: { key: 'aspd', label: '공격속도', unit: 0.05 },
  body: { key: 'hp', label: '최대 체력', unit: 0.06 },
  eyes: { key: 'crit', label: '치명타', unit: 0.03 },
  horns: { key: 'skill', label: '스킬 피해', unit: 0.08 },
  acc: { key: 'gold', label: '골드 획득', unit: 0.06 },
};

export const PART_RARITY_MULT = { common: 1, rare: 1.4, epic: 1.9, legendary: 2.5 };

const LAYER_KO = { bg: '배경', wings: '날개', body: '몸', eyes: '눈', horns: '뿔', acc: '장식' };

/** Describe the six rolled parts as readable bonuses (home + dex). */
export function partBonuses(dragon) {
  return ['wings', 'body', 'eyes', 'horns', 'acc', 'bg'].map((slot) => {
    const part = PART_BY_ID[`${slot}:${dragon.parts[slot]}`];
    const bonus = PART_BONUS[slot];
    const mult = PART_RARITY_MULT[part ? part.rarity : 'common'] || 1;
    const pct = bonus.unit * mult * 100;
    return {
      slot,
      slotKo: LAYER_KO[slot],
      name: part ? part.name : '-',
      element: part ? part.element : 'white',
      rarity: part ? part.rarity : 'common',
      key: bonus.key,
      label: bonus.label,
      pct: Math.round(pct * 10) / 10,
    };
  });
}

function pctSum(list) {
  return list.reduce((s, p) => s + p.pct, 0) / 100;
}

/**
 * @param dragon stored dragon record
 * @param opts { perms, run }
 *
 * `perms` is *that dragon's own* 강화 map (Meta.upgradesOf(dragon.id)), never a
 * shared one, so switching the fighter switches the whole upgrade profile.
 * The dragon's own level adds a small multiplier on top.
 */
export function computeStats(dragon, { perms = {}, run = null } = {}) {
  const element = dragonElement(dragon);
  const meta = ELEMENTS[element] || ELEMENTS.white;
  const rar = RARITY_MULT[dragon.rarity] || 1;
  const parts = partBonuses(dragon);
  const level = dragonLevel(dragon);
  const levelMul = levelStatMul(level);

  const sum = (key) => pctSum(parts.filter((p) => p.key === key));
  const perm = (id, unit) => (perms[id] || 0) * unit;
  const r = run || {};
  const lv = (id) => (r.levels && r.levels[id]) || 0;

  const hpBonus = sum('hp') + perm('hp', PERM_UPGRADES_UNIT.hp) + lv('maxhp') * 0.18;
  const atkBonus =
    perm('atk', PERM_UPGRADES_UNIT.atk) + lv('atk') * 0.22 + (r.skillBoost || 0) * 0;
  const aspdBonus =
    sum('aspd') + perm('aspd', PERM_UPGRADES_UNIT.aspd) + lv('aspd') * 0.15 + (r.haste || 0);
  const moveBonus = sum('move') + perm('move', PERM_UPGRADES_UNIT.move) + lv('move') * 0.12;
  const critBonus = sum('crit') + lv('crit') * 0.07;
  // element-skill mastery: run cards (skillLv) grow the skill itself, the
  // 強化 tab adds permanent power / area / cooldown on top
  const skillLv = 1 + lv('skillLv');
  const skillBonus =
    sum('skill') + lv('skill') * 0.25 + perm('skillPower', PERM_UPGRADES_UNIT.skillPower);
  const goldBonus = sum('gold') + perm('gold', PERM_UPGRADES_UNIT.gold) + lv('gold') * 0.25;

  const baseHp = meta.base.hp * rar * (1 + hpBonus) * levelMul;
  const stats = {
    element,
    elementMeta: meta,
    rarity: dragon.rarity,
    rarityMult: rar,
    parts,
    // the dragon's own growth level (battle XP)
    level,
    levelMul,
    // core numbers
    maxHp: Math.round(baseHp),
    atk: meta.base.atk * rar * (1 + atkBonus) * levelMul,
    aspd: meta.base.aspd * (1 + aspdBonus),
    crit: Math.min(0.85, meta.base.crit + critBonus),
    critMul: 1.9 + (dragon.rarity === 'legendary' ? 0.25 : 0),
    speed: meta.base.speed * (1 + moveBonus),
    // the overhead battlefield is ~1.5× wider on screen than the old quarter
    // view, so the base pickup magnet reaches a little further in world units
    magnet: 4.2 * (1 + perm('magnet', PERM_UPGRADES_UNIT.magnet) + lv('magnet') * 0.35),
    skillMult: (1 + skillBonus) * (1 + 0.28 * (skillLv - 1)) * levelMul,
    skillRadius:
      (1 + lv('skillSize') * 0.18 + perm('skillSize', PERM_UPGRADES_UNIT.skillSize)) *
      (1 + 0.1 * (skillLv - 1)),
    skillCd: Math.max(
      0.4,
      (1 - lv('cdr') * 0.08) *
        (1 - perm('skillCd', PERM_UPGRADES_UNIT.skillCd)) *
        (1 - 0.06 * (skillLv - 1))
    ),
    skillLevel: skillLv,
    goldMul: 1 + goldBonus,
    xpMul: 1 + lv('gold') * 0.1,
    pierce: lv('pierce'),
    projectiles: 1 + lv('proj'),
    regen: lv('regen') * 0.007,
    evolved: lv('evolve') > 0,
    attackRange: 13,
    skill: meta.skill,
    // level-scaled counts for the multi-target skills
    skillJumps: (meta.skill.jumps || 0) + Math.round((skillLv - 1) * 1.0),
    skillRays: (meta.skill.rays || 0) + (skillLv - 1),
    basicName: meta.basicName,
    skillName: meta.skillName,
  };
  return stats;
}

/** Unit fractions of the permanent upgrades, mirrored from meta.js. */
export const PERM_UPGRADES_UNIT = Object.fromEntries(
  Object.values(PERM_BY_ID).map((u) => [u.id, u.unit])
);

export function fmtPct(v, digits = 0) {
  return `${(v * 100).toFixed(digits)}%`;
}
