/**
 * Meta progression: gold, gems, permanent upgrades, hatched dragons, records.
 * One localStorage record so a reload never splits the save in two.
 */
import { hatchDragon } from './dragon.js';

const KEY = 'dragon-survivor.save.v1';
const MAX_DRAGONS = 240;

export const START_GOLD = 320;
export const START_GEMS = 260;

/** Permanent (gold) upgrades. `unit` is the fraction added per level. */
export const PERM_UPGRADES = [
  {
    id: 'atk',
    name: '공격력',
    icon: '⚔️',
    unit: 0.06,
    max: 25,
    base: 80,
    growth: 1.26,
    desc: (l) => `모든 공격 피해 +${Math.round(l * 6)}%`,
  },
  {
    id: 'aspd',
    name: '공격속도',
    icon: '💨',
    unit: 0.04,
    max: 20,
    base: 120,
    growth: 1.3,
    desc: (l) => `기본 공격 속도 +${Math.round(l * 4)}%`,
  },
  {
    id: 'hp',
    name: '최대 체력',
    icon: '❤️',
    unit: 0.05,
    max: 25,
    base: 90,
    growth: 1.26,
    desc: (l) => `최대 체력 +${Math.round(l * 5)}%`,
  },
  {
    id: 'move',
    name: '이동속도',
    icon: '👣',
    unit: 0.03,
    max: 15,
    base: 140,
    growth: 1.3,
    desc: (l) => `이동 속도 +${Math.round(l * 3)}%`,
  },
  {
    id: 'magnet',
    name: '획득 범위',
    icon: '🧲',
    unit: 0.09,
    max: 15,
    base: 100,
    growth: 1.28,
    desc: (l) => `경험치 자석 범위 +${Math.round(l * 9)}%`,
  },
  {
    id: 'gold',
    name: '골드 보너스',
    icon: '💰',
    unit: 0.05,
    max: 20,
    base: 130,
    growth: 1.3,
    desc: (l) => `골드 획득 +${Math.round(l * 5)}%`,
  },
  {
    id: 'skillPower',
    name: '속성 스킬 위력',
    icon: '✨',
    unit: 0.06,
    max: 20,
    base: 150,
    growth: 1.28,
    desc: (l) => `속성 스킬 피해 +${Math.round(l * 6)}%`,
  },
  {
    id: 'skillSize',
    name: '속성 스킬 범위',
    icon: '🌊',
    unit: 0.04,
    max: 12,
    base: 160,
    growth: 1.3,
    desc: (l) => `속성 스킬 범위 +${Math.round(l * 4)}%`,
  },
  {
    id: 'skillCd',
    name: '스킬 쿨타임 감소',
    icon: '⏱️',
    unit: 0.03,
    max: 12,
    base: 180,
    growth: 1.32,
    desc: (l) => `속성 스킬 쿨타임 -${Math.round(l * 3)}%`,
  },
];

export const PERM_BY_ID = Object.fromEntries(PERM_UPGRADES.map((u) => [u.id, u]));

/** Cost of the next level of a permanent upgrade. */
export function permCost(def, level) {
  const raw = def.base * Math.pow(def.growth, level);
  return Math.round(raw / 10) * 10;
}

/* ---------------------------------------------------- dragon growth (lv) -- */

/**
 * Every dragon grows on its own. Two things are kept per dragon id:
 *  - its 9 강화 levels (`Meta.dragonUpgrades[id]`), bought with gold
 *  - its battle XP, which raises its own level (`dragon.xp`)
 * A level gives a small bonus to atk / max HP / skill power, so a dragon the
 * player actually takes into battle slowly gets stronger than a fresh hatch
 * of the same rarity and parts.
 */
export const DRAGON_LEVEL_MAX = 30;
const LEVEL_XP_BASE = 120;
const LEVEL_XP_GROWTH = 1.22;
/** +1.2% atk / max HP / skill power per level above 1 (Lv.30 → +34.8%). */
export const LEVEL_STAT_UNIT = 0.012;

/** XP needed to go from `level` to `level + 1`. */
export function levelXpNeed(level) {
  const lv = Math.max(1, Math.floor(Number(level) || 1));
  return Math.round(LEVEL_XP_BASE * Math.pow(LEVEL_XP_GROWTH, lv - 1));
}

export function dragonXp(dragon) {
  return Math.max(0, Math.floor(Number(dragon && dragon.xp) || 0));
}

/** Level + progress toward the next one, walked from the stored XP. */
export function dragonLevelInfo(dragon) {
  let level = 1;
  let into = dragonXp(dragon);
  let need = levelXpNeed(1);
  while (level < DRAGON_LEVEL_MAX && into >= need) {
    into -= need;
    level += 1;
    need = levelXpNeed(level);
  }
  const maxed = level >= DRAGON_LEVEL_MAX;
  return {
    level,
    xp: dragonXp(dragon),
    into: maxed ? 0 : into,
    need: maxed ? 0 : need,
    pct: maxed ? 1 : Math.min(1, into / need),
    maxed,
  };
}

export function dragonLevel(dragon) {
  return dragonLevelInfo(dragon).level;
}

/** Stat multiplier from the dragon's own level. */
export function levelStatMul(level) {
  return 1 + Math.max(0, Math.floor(Number(level) || 1) - 1) * LEVEL_STAT_UNIT;
}

/** Battle XP one finished run gives the dragon that fought it. */
export function runXpGain({ kills = 0, time = 0, wave = 1, win = false } = {}) {
  const raw =
    (Number(kills) || 0) + (Number(time) || 0) / 2 + (Number(wave) || 1) * 4 + (win ? 80 : 0);
  return Math.max(1, Math.round(raw));
}

/** Add battle XP to a stored dragon (mutates `dragon.xp`). */
export function addDragonXp(dragon, gain) {
  if (!dragon) return { before: 1, after: 1, gained: 0, leveled: false };
  const before = dragonLevel(dragon);
  const added = Math.max(0, Math.round(Number(gain) || 0));
  dragon.xp = dragonXp(dragon) + added;
  const after = dragonLevel(dragon);
  return { before, after, gained: added, leveled: after > before };
}

/** Read-only bucket for dragons that have never been upgraded. */
const NO_UPGRADES = Object.freeze({});

/** Only the non-zero levels are kept, clamped to each upgrade's max. */
function cleanUpgradeMap(map) {
  if (!map || typeof map !== 'object') return null;
  const out = {};
  for (const def of PERM_UPGRADES) {
    const v = clampInt(map[def.id], def.max);
    if (v > 0) out[def.id] = v;
  }
  return Object.keys(out).length ? out : null;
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

const clampInt = (v, max) => Math.max(0, Math.min(max, Math.floor(Number(v) || 0)));

export class Meta {
  constructor() {
    this.gold = START_GOLD;
    this.gems = START_GEMS;
    this.dragonUpgrades = {};
    this.dragons = [];
    this.nextSerial = 1;
    this.activeId = null;
    this.best = { time: 0, wave: 1, kills: 0, level: 1 };
    this.runs = 0;
    this.wins = 0;
    this.pulls = 0;
    this.pending = [];
    /** Stage progress: highest cleared stage + the stage selected on home. */
    this.progress = { cleared: 0, selected: 1 };
    this.created = 0;
    this.load();
  }

  load() {
    let stored = null;
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) stored = JSON.parse(raw);
    } catch (_) {
      stored = null;
    }
    if (stored && typeof stored === 'object') {
      this.gold = Math.max(0, Math.floor(Number(stored.gold) || 0));
      this.gems = Math.max(0, Math.floor(Number(stored.gems) || 0));
      this.dragons = Array.isArray(stored.dragons)
        ? stored.dragons
            .filter((d) => d && d.parts && d.egg)
            .slice(0, MAX_DRAGONS)
            .map((d) => ({ ...d, xp: Math.max(0, Math.floor(Number(d.xp) || 0)) }))
        : [];
      this.nextSerial = Math.max(1, Math.floor(Number(stored.nextSerial) || this.dragons.length + 1));
      this.activeId = stored.activeId || null;
      this.best = { ...this.best, ...(stored.best || {}) };
      this.runs = clampInt(stored.runs, 1e9);
      this.wins = clampInt(stored.wins, 1e9);
      this.pulls = clampInt(stored.pulls, 1e9);
      this.pending = Array.isArray(stored.pending) ? stored.pending.filter((p) => p && p.uid && p.egg) : [];
      const pr = stored.progress && typeof stored.progress === 'object' ? stored.progress : {};
      this.progress = {
        // endless levels: a save from the 30-stage build simply keeps its 30
        cleared: clampInt(pr.cleared, 9999),
        selected: Math.max(1, clampInt(pr.selected, 9999) || 1),
      };
      this.created = Number(stored.created) || 0;
    }
    // never leave the selection on a stage the player has not unlocked
    if (this.progress.selected > this.progress.cleared + 1) {
      this.progress.selected = Math.max(1, this.progress.cleared + 1);
    }
    if (!this.dragons.length) this.seedStarter();
    if (!this.findDragon(this.activeId)) {
      const best = this.dragons.reduce(
        (b, d) => (rankOf(d.rarity) > rankOf(b.rarity) ? d : b),
        this.dragons[0]
      );
      this.activeId = best ? best.id : null;
    }
    this.loadUpgrades(stored);
    this.save();
  }

  /**
   * Per-dragon 강화 levels. Saves from before this existed kept one shared
   * `perms` map; that map is handed intact to the dragon the player was taking
   * into battle, so nothing the player bought is lost by the migration.
   */
  loadUpgrades(stored) {
    this.dragonUpgrades = {};
    const buckets = stored && stored.dragonUpgrades;
    if (buckets && typeof buckets === 'object') {
      for (const dragon of this.dragons) {
        const clean = cleanUpgradeMap(buckets[dragon.id]);
        if (clean) this.dragonUpgrades[dragon.id] = clean;
      }
      return;
    }
    const target = this.activeDragon() || this.dragons[0];
    const clean = cleanUpgradeMap(stored && stored.perms);
    if (target && clean) this.dragonUpgrades[target.id] = clean;
  }

  /** The active dragon's 강화 map (kept for the combat/stat call sites). */
  get perms() {
    return this.upgradesOf(this.activeId);
  }

  save() {
    try {
      localStorage.setItem(
        KEY,
        JSON.stringify({
          v: 2,
          gold: this.gold,
          gems: this.gems,
          dragonUpgrades: this.dragonUpgrades,
          dragons: this.dragons.slice(0, MAX_DRAGONS),
          nextSerial: this.nextSerial,
          activeId: this.activeId,
          best: this.best,
          runs: this.runs,
          wins: this.wins,
          pulls: this.pulls,
          pending: this.pending,
          progress: this.progress,
          created: this.created || Date.now(),
        })
      );
    } catch (_) {
      /* private mode / quota → the session still plays */
    }
  }

  /** A first dragon so the player can fight before ever touching the gacha. */
  seedStarter() {
    const rand = mulberry32(7);
    const hatch = hatchDragon('spotted', rand);
    hatch.rarity = 'common';
    const d = this.addDragon(hatch);
    this.activeId = d.id;
  }

  /* -------------------------------------------------------------- dragons -- */

  addDragon(hatch) {
    const serial = this.nextSerial++;
    const dragon = {
      id: `d${serial.toString(36)}${Date.now().toString(36)}`,
      serial,
      egg: hatch.egg,
      parts: { ...hatch.parts },
      rarity: hatch.rarity,
      affinity: typeof hatch.affinity === 'number' ? hatch.affinity : 1,
      /** Battle XP this dragon earned on its own (new dragons start at Lv.1). */
      xp: 0,
      ts: Date.now(),
    };
    this.dragons.unshift(dragon);
    if (this.dragons.length > MAX_DRAGONS) this.dragons.length = MAX_DRAGONS;
    this.save();
    return dragon;
  }

  findDragon(id) {
    return this.dragons.find((d) => d.id === id) || null;
  }

  activeDragon() {
    return this.findDragon(this.activeId) || this.dragons[0] || null;
  }

  setActive(id) {
    if (!this.findDragon(id)) return null;
    this.activeId = id;
    this.save();
    return this.findDragon(id);
  }

  /* -------------------------------------------------------------- pending -- */

  addPending(eggId) {
    const uid = `p${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
    this.pending.push({ uid, egg: eggId, ts: Date.now() });
    this.save();
    return uid;
  }

  takePending(index = 0) {
    if (!this.pending.length) return null;
    const [entry] = this.pending.splice(index, 1);
    this.save();
    return entry || null;
  }

  /* -------------------------------------------------------------- wallet -- */

  addGold(n) {
    const v = Math.max(0, Math.round(Number(n) || 0));
    this.gold += v;
    this.save();
    return this.gold;
  }

  addGems(n) {
    const v = Math.max(0, Math.round(Number(n) || 0));
    this.gems += v;
    this.save();
    return this.gems;
  }

  canAfford(gold = 0, gems = 0) {
    return this.gold >= gold && this.gems >= gems;
  }

  spend(gold = 0, gems = 0) {
    if (!this.canAfford(gold, gems)) return false;
    this.gold -= gold;
    this.gems -= gems;
    this.save();
    return true;
  }

  /* ------------------------------------------------------------- upgrades -- */

  /** One dragon's 강화 map (never mutated for dragons that have none). */
  upgradesOf(dragonId) {
    return (dragonId && this.dragonUpgrades[dragonId]) || NO_UPGRADES;
  }

  /** Sum of the 9 강화 levels — the `+N` shown on cards. */
  upgradeTotal(dragonId = this.activeId) {
    const map = this.upgradesOf(dragonId);
    return PERM_UPGRADES.reduce((s, def) => s + (map[def.id] || 0), 0);
  }

  permLevel(id, dragonId = this.activeId) {
    return this.upgradesOf(dragonId)[id] || 0;
  }

  permNextCost(id, dragonId = this.activeId) {
    const def = PERM_BY_ID[id];
    if (!def) return Infinity;
    const lv = this.permLevel(id, dragonId);
    if (lv >= def.max) return Infinity;
    return permCost(def, lv);
  }

  buyPerm(id, dragonId = this.activeId) {
    const def = PERM_BY_ID[id];
    const dragon = this.findDragon(dragonId);
    if (!def || !dragon) return false;
    const lv = this.permLevel(id, dragon.id);
    if (lv >= def.max) return false;
    const cost = permCost(def, lv);
    if (this.gold < cost) return false;
    this.gold -= cost;
    const bucket = this.dragonUpgrades[dragon.id] || (this.dragonUpgrades[dragon.id] = {});
    // mutate in place: an open arena holds this same map
    bucket[id] = lv + 1;
    this.save();
    return true;
  }

  /* -------------------------------------------------------------- stages -- */

  stageCleared(n) {
    return Number(n) <= this.progress.cleared;
  }

  stageUnlocked(n) {
    return Number(n) <= Math.max(1, this.progress.cleared + 1);
  }

  /** Choose the stage the next run starts from (only unlocked stages). */
  selectStage(n) {
    const v = Math.max(1, Math.floor(Number(n) || 1));
    if (!this.stageUnlocked(v)) return false;
    this.progress.selected = v;
    this.save();
    return true;
  }

  /**
   * Record a clear. Returns the stage that was newly unlocked (or null when
   * the player replayed an older stage). The next stage becomes the selection
   * so [다시 출격] naturally moves the run forward.
   */
  completeStage(n) {
    const v = Math.max(1, Math.floor(Number(n) || 1));
    let unlocked = null;
    if (v > this.progress.cleared) {
      this.progress.cleared = v;
      unlocked = v + 1;
    }
    if (this.progress.selected <= v) this.progress.selected = v + 1;
    this.save();
    return unlocked;
  }

  /* -------------------------------------------------------------- records -- */

  recordRun({ time = 0, wave = 1, kills = 0, level = 1, win = false } = {}) {
    this.runs += 1;
    if (win) this.wins += 1;
    this.best.time = Math.max(this.best.time, Math.floor(time));
    this.best.wave = Math.max(this.best.wave, Math.floor(wave));
    this.best.kills = Math.max(this.best.kills, Math.floor(kills));
    this.best.level = Math.max(this.best.level, Math.floor(level));
    this.save();
  }

  reset() {
    try {
      localStorage.removeItem(KEY);
    } catch (_) {
      /* ignore */
    }
    this.gold = START_GOLD;
    this.gems = START_GEMS;
    this.dragonUpgrades = {};
    this.dragons = [];
    this.nextSerial = 1;
    this.activeId = null;
    this.best = { time: 0, wave: 1, kills: 0, level: 1 };
    this.runs = 0;
    this.wins = 0;
    this.pulls = 0;
    this.pending = [];
    this.progress = { cleared: 0, selected: 1 };
    this.seedStarter();
    this.save();
  }
}

export function rankOf(rarity) {
  return { common: 0, rare: 1, epic: 2, legendary: 3 }[rarity] ?? 0;
}
