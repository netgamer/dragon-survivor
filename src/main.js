import './style.css';
import { EGGS, EGG_BY_ID, RARITY, pickEgg, oddsText } from './data.js';
import { Sfx } from './audio.js';
import { Roulette } from './roulette.js';
import { Meta, PERM_UPGRADES, permCost, rankOf, DRAGON_LEVEL_MAX, dragonLevelInfo, levelStatMul, runXpGain, addDragonXp } from './meta.js';
import {
  DRAGON_LAYERS,
  ELEMENT_META,
  hatchDragon,
  dragonLayers,
  dragonName,
  dragonRarity,
  dragonElement,
  signatureTrait,
} from './dragon.js';
import { composeCardUrl, preloadDragonArt, clearArtCache, pruneArtCache, dragonSilhouette } from './dragon-compose.js';
import { dragonThumb, clearThumbs, BLANK } from './dragon-thumb.js';
import { mountAura, stopAuras, auraSeed, auraStats } from './dragon-aura.js';
import { computeStats, partBonuses, ELEMENTS, RARITY_LABEL } from './game/stats.js';
import { Arena } from './game/arena.js';
import { stageDef, LEVEL_CAP, BOSS_KINDS, BOSS_LABEL, BIOMES, BIOME_SPAN } from './game/stages.js';
import { loadBossAsset, bossAsset } from './game/enemies3d.js';
import { movesFor } from './game/bossMoves.js';
import { ads } from './toss/ads.js';
import { initSafeArea } from './toss/safe-area.js';

const PARTS_BASE = import.meta.env.BASE_URL;
const $ = (s) => document.querySelector(s);
const pad3 = (n) => String(n).padStart(3, '0');
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const esc = (s) =>
  String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const fmtTime = (sec) => {
  const s = Math.max(0, Math.floor(sec));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
};
const fmtNum = (n) => {
  const v = Math.round(n);
  if (v >= 1000000) return `${(v / 1000000).toFixed(1)}M`;
  if (v >= 10000) return `${Math.round(v / 1000)}K`;
  return String(v);
};

const meta = new Meta();
const sfx = new Sfx();

const el = {
  app: $('#app'),
  screens: $('#screens'),
  tabbar: $('#tabbar'),
  goldNum: $('#goldNum'),
  gemNum: $('#gemNum'),
  soundBtn: $('#soundBtn'),
  // home
  heroCard: $('#heroCard'),
  heroName: $('#heroName'),
  heroSub: $('#heroSub'),
  heroStats: $('#heroStats'),
  skillName: $('#skillName'),
  skillTag: $('#skillTag'),
  skillDesc: $('#skillDesc'),
  partBonus: $('#partBonus'),
  bestTime: $('#bestTime'),
  bestWave: $('#bestWave'),
  bestKills: $('#bestKills'),
  battleBtn: $('#battleBtn'),
  ctaSub: $('#ctaSub'),
  // upgrade
  upList: $('#upList'),
  upNote: $('#upNote'),
  upTarget: $('#upTarget'),
  upPicker: $('#upPicker'),
  heroGrowth: $('#heroGrowth'),
  // gacha
  roulette: $('#roulette'),
  track: $('#track'),
  centerFrame: $('#centerFrame'),
  hatchCue: $('#hatchCue'),
  oddsLine: $('#oddsLine'),
  pull1: $('#pull1'),
  pull5: $('#pull5'),
  pull1Cost: $('#pull1Cost'),
  pull5Cost: $('#pull5Cost'),
  // Rewarded-ad buttons exist only inside the Toss app WebView (mounted lazily
  // by src/toss/ad-ui.js); the plain web build has none.
  adPull1: null,
  gachaHint: $('#gachaHint'),
  recentStrip: $('#recentStrip'),
  recentCount: $('#recentCount'),
  // dex
  dragonGrid: $('#dragonGrid'),
  dragonEmpty: $('#dragonEmpty'),
  dexSummary: $('#dexSummary'),
  // battle
  battle: $('#battle'),
  arena: $('#arena'),
  overlay: $('#arena2d'),
  hpFill: $('#hpFill'),
  hpText: $('#hpText'),
  xpFill: $('#xpFill'),
  lvNum: $('#lvNum'),
  timer: $('#timer'),
  waveChip: $('#waveChip'),
  killChip: $('#killChip'),
  runGold: $('#runGold'),
  pauseBtn: $('#pauseBtn'),
  bossGroup: $('#bossGroup'),
  skillChip: $('#skillChip'),
  hudSkillIcon: $('#hudSkillIcon'),
  hudSkillName: $('#hudSkillName'),
  hudSkillLv: $('#hudSkillLv'),
  stageStrip: $('#stageStrip'),
  dungeonStrip: $('#dungeonStrip'),
  dungeonOpen: $('#dungeonOpen'),
  dungeonOpenBadge: $('#dungeonOpenBadge'),
  dungeonOpenName: $('#dungeonOpenName'),
  stageTag: $('#stageTag'),
  stageDesc: $('#stageDesc'),
  joyHint: $('#joyHint'),
  // modals
  levelup: $('#levelup'),
  luCards: $('#luCards'),
  pauseMenu: $('#pauseMenu'),
  pauseStats: $('#pauseStats'),
  resumeBtn: $('#resumeBtn'),
  quitBtn: $('#quitBtn'),
  result: $('#result'),
  resEyebrow: $('#resEyebrow'),
  resTitle: $('#resTitle'),
  resSub: $('#resSub'),
  resTime: $('#resTime'),
  resWave: $('#resWave'),
  resKills: $('#resKills'),
  resLevel: $('#resLevel'),
  resGold: $('#resGold'),
  resGem: $('#resGem'),
  resNote: $('#resNote'),
  againBtn: $('#againBtn'),
  homeBtn: $('#homeBtn'),
  reviveAdBtn: null,
  goldAdBtn: null,
  // hatch
  hatch: $('#hatch'),
  hatchStage: $('#hatchStage'),
  hatchStep: $('#hatchStep'),
  hatchTitle: $('#hatchTitle'),
  hatchSub: $('#hatchSub'),
  hatchBtn: $('#hatchBtn'),
  eggWrap: $('#eggWrap'),
  hatchEggImg: $('#hatchEggImg'),
  hatchClose: $('#hatchClose'),
  revealWrap: $('#revealWrap'),
  revealCard: $('#revealCard'),
  nextHatch: $('#nextHatch'),
  nextHatchSub: $('#nextHatchSub'),
  equipNew: $('#equipNew'),
  revealClose: $('#revealClose'),
  // detail
  detail: $('#detail'),
  detailBox: $('#detailBox'),
  toast: $('#toast'),
};

let tab = 'home';
let busy = false;
let forcedEggs = [];
let hatchBusy = false;
let arena = null;
let battleActive = false;
/** Dragon whose 강화 the upgrade tab is editing (defaults to the fighter). */
let upgradeTargetId = null;
/** Rewarded-ad state: one revive per run, one ad-gated action at a time. */
let runReviveUsed = false;
let pendingResult = null;
/** The result currently painted on the result modal (claimed or not). */
let shownResult = null;
let adBusy = false;
/** Toss-only rewarded-ad UI (lazy chunk, src/toss/ad-ui.js). Null in the plain web build. */
let adUi = null;
let adUiPromise = null;
let adButtonsWired = false;
let lastBossSig = '';

const roulette = new Roulette({
  el: el.roulette,
  track: el.track,
  frame: el.centerFrame,
  onTick: (speed) => sfx.tick(speed),
});

/* ------------------------------------------------------------------ ui -- */

function toast(msg, ms = 1800) {
  el.toast.textContent = msg;
  el.toast.classList.add('show');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => el.toast.classList.remove('show'), ms);
}

function updateWallet() {
  el.goldNum.textContent = fmtNum(meta.gold);
  el.gemNum.textContent = fmtNum(meta.gems);
  updatePullLabels();
}

function setTab(next) {
  tab = next;
  for (const s of el.screens.querySelectorAll('.screen')) {
    const on = s.dataset.screen === next;
    s.classList.toggle('is-on', on);
    s.hidden = !on;
    if (on) s.scrollTop = 0;
  }
  for (const b of el.tabbar.querySelectorAll('.tab')) {
    b.classList.toggle('is-on', b.dataset.tab === next);
  }
  if (next === 'home') renderHome();
  if (next === 'upgrade') renderUpgrades();
  if (next === 'dex') renderDex();
  if (next === 'gacha') {
    ads.preload('gacha'); // screen entry: have the next rewarded ad ready
    renderRecent();
    requestAnimationFrame(() => {
      roulette._measure();
      roulette.render(roulette.p);
    });
    el.gachaHint.textContent =
      meta.pending.length > 0
        ? `부화 대기 중인 알 ${meta.pending.length}개 — [알 깨기]를 눌러 주세요!`
        : '전투에서 젬을 모아 전설의 드래곤을 노려보세요.';
  }
  updateHatchCue();
}

/* ---------------------------------------------------------------- cards -- */

function elementOf(dragon) {
  return ELEMENTS[dragonElement(dragon)] || ELEMENTS.white;
}

/** The dragon the 강화 tab is currently editing (falls back to the fighter). */
function currentUpgradeTarget() {
  let d = meta.findDragon(upgradeTargetId);
  if (!d) {
    d = meta.activeDragon();
    upgradeTargetId = d ? d.id : null;
  }
  return d;
}

/** All 9 강화 levels of one dragon, zeros included (stable shape for state()). */
function permSnapshot(dragonId) {
  return Object.fromEntries(PERM_UPGRADES.map((def) => [def.id, meta.permLevel(def.id, dragonId)]));
}

/**
 * One dragon's growth strip: its own level + XP toward the next one, and the
 * sum of its own 9 강화 levels. Used on 홈 and at the top of the 강화 tab.
 */
function growthMarkup(dragon, { bare = false } = {}) {
  const g = dragonLevelInfo(dragon);
  const upg = meta.upgradeTotal(dragon.id);
  const pct = (g.pct * 100).toFixed(1);
  return `<div class="growth${bare ? ' growth-bare' : ''}">
    <span class="growth-lv">Lv.<b>${g.level}</b><i>/${DRAGON_LEVEL_MAX}</i></span>
    <span class="growth-bar" role="progressbar" aria-valuemin="0" aria-valuemax="${g.need || 1}" aria-valuenow="${g.into}" aria-label="다음 레벨까지 경험치"><i style="width:${pct}%"></i></span>
    <span class="growth-xp">${g.maxed ? 'MAX' : `${g.into} / ${g.need} XP`}</span>
    <span class="growth-upg">강화 +${upg}</span>
  </div>`;
}

/** Paint every `img[data-thumb]` inside `root` with its dragon's thumbnail. */
function paintThumbs(root, width = 160) {
  let chain = Promise.resolve();
  for (const img of root.querySelectorAll('img[data-thumb]')) {
    const d = meta.findDragon(img.dataset.thumb);
    if (!d) continue;
    chain = chain
      .then(() => dragonThumb(d, PARTS_BASE, width))
      .then((url) => {
        if (url && img.isConnected) img.src = url;
      })
      .catch(() => {});
  }
  return chain;
}

async function mountCardAura(canvas, dragon) {
  if (!canvas || !canvas.getContext) return;
  const element = dragonElement(dragon);
  let profile = null;
  try {
    profile = await dragonSilhouette(dragon, PARTS_BASE);
  } catch (_) {
    profile = null;
  }
  if (!canvas.isConnected) return;
  mountAura(canvas, { element, profile, seed: auraSeed(`${dragon.id}:${element}`) });
}

/** Paint every dragon portrait placeholder inside `root`. */
function paintCards(root) {
  for (const img of root.querySelectorAll('img.dc-canvas[data-dragon]')) {
    const d = meta.findDragon(img.dataset.dragon);
    if (!d) continue;
    const box = img.parentElement ? img.parentElement.clientWidth : 320;
    const canvas = img.parentElement ? img.parentElement.querySelector('canvas.dc-aura') : null;
    mountCardAura(canvas, d);
    const px = Math.round(Math.min(560, Math.max(300, box * Math.min(2, window.devicePixelRatio || 1))));
    composeCardUrl(d, PARTS_BASE, px)
      .then((url) => {
        if (!url || !img.isConnected) return;
        img.onload = () => img.classList.add('ready');
        img.src = url;
        if (img.complete && img.naturalWidth) img.classList.add('ready');
      })
      .catch(() => {});
  }
}

function cardArt(dragon) {
  return `<img class="dc-canvas" data-dragon="${dragon.id}" alt="" draggable="false" decoding="async" />
    <canvas class="dc-aura" data-aura="${dragonElement(dragon)}" aria-hidden="true"></canvas>`;
}

function traitsMarkup(dragon, slots = ['wings', 'body', 'eyes', 'horns', 'acc', 'bg']) {
  return slots
    .map((slot) => {
      const layer = dragonLayers(dragon, PARTS_BASE).find((l) => l.layer === slot);
      if (!layer) return '';
      const c = RARITY[layer.rarity].color;
      return `<li class="dc-trait" title="${esc(layer.layerKo)} · ${esc(layer.part.name)} (${RARITY[layer.rarity].label})">
        <span class="k">${esc(layer.layerKo)}</span>
        <span class="v">${esc(layer.part.name)}</span>
        <span class="dot" style="--c:${c}"></span>
      </li>`;
    })
    .join('');
}

function dragonCardMarkup(dragon, { isNew = false, showTraits = true } = {}) {
  const rar = dragonRarity(dragon);
  const element = elementOf(dragon);
  const egg = EGG_BY_ID[dragon.egg];
  const g = dragonLevelInfo(dragon);
  const upg = meta.upgradeTotal(dragon.id);
  return `<article class="dc" data-rarity="${dragon.rarity}" style="--rar:${rar.color}">
    <div class="dc-art">
      ${cardArt(dragon)}
      ${isNew ? '<span class="dc-ribbon">NEW</span>' : ''}
      <div class="dc-badges">
        <span class="dc-badge lvl">Lv.${g.level}</span>
        <span class="dc-badge">${rar.label}</span>
        <span class="dc-badge ghost">${element.icon} ${element.ko}</span>
      </div>
      <span class="dc-upg">강화 +${upg}</span>
      <div class="dc-shine"></div>
    </div>
    <div class="dc-meta">
      <div>
        <h3 class="dc-name">${esc(dragonName(dragon))}</h3>
        <p class="dc-origin">🥚 ${esc(egg.name)} · 친화 ${Math.round((dragon.affinity || 1) * 100)}%</p>
      </div>
      <span class="dc-serial">#${pad3(dragon.serial)}</span>
    </div>
    ${showTraits ? `<ul class="dc-traits">${traitsMarkup(dragon)}</ul>` : ''}
  </article>`;
}

/* ----------------------------------------------------------------- home -- */

const STAT_ROWS = [
  ['atk', 'ATK', '공격력'],
  ['spd', 'SPD', '공격속도'],
  ['hp', 'HP', '체력'],
  ['crit', 'CRIT', '치명타'],
  ['mov', 'MOV', '이동'],
  ['mag', 'MAG', '자석'],
];

function statRows(stats) {
  const values = [
    Math.round(stats.atk),
    `${stats.aspd.toFixed(2)}/s`,
    fmtNum(stats.maxHp),
    `${Math.round(stats.crit * 100)}%`,
    stats.speed.toFixed(1),
    `${stats.magnet.toFixed(1)}m`,
  ];
  return STAT_ROWS.map(
    ([key, tag, label], i) =>
      `<li class="${i < 4 ? 'big' : 'small'}"><i class="sic sic-${key}">${tag}</i><span>${label}</span><b>${values[i]}</b></li>`
  ).join('');
}

function renderHome() {
  const dragon = meta.activeDragon();
  if (!dragon) return;
  const stats = computeStats(dragon, { perms: meta.upgradesOf(dragon.id) });
  const element = elementOf(dragon);
  stopAuras(el.heroCard);
  el.heroCard.innerHTML = dragonCardMarkup(dragon, { showTraits: false });
  paintCards(el.heroCard);
  el.heroName.textContent = dragonName(dragon);
  el.heroSub.innerHTML = `<span class="pill lvl">Lv.${stats.level}</span>
    <span class="pill upg">강화 +${meta.upgradeTotal(dragon.id)}</span>
    <span class="pill ghost">${element.icon} ${element.ko}</span>
    <span class="serial">#${pad3(dragon.serial)}</span>`;
  if (el.heroGrowth) el.heroGrowth.innerHTML = growthMarkup(dragon);
  el.heroStats.innerHTML = statRows(stats);
  el.skillName.textContent = element.skillName;
  el.skillTag.textContent = `${element.ko} 속성`;
  el.skillDesc.textContent = element.skillDesc;
  el.partBonus.innerHTML = partBonuses(dragon)
    .map(
      (p) => `<li><span class="bk">${esc(p.slotKo)}</span>
        <span class="bv">${esc(p.name)}</span>
        <span class="bp">+${p.pct}% ${p.label}</span></li>`
    )
    .join('');
  el.bestTime.textContent = fmtTime(meta.best.time);
  el.bestWave.textContent = String(meta.best.wave);
  el.bestKills.textContent = fmtNum(meta.best.kills);
  renderStages();
  updateCta();
}

/* --------------------------------------------------------------- stages -- */

function updateCta() {
  const st = stageDef(meta.progress.selected);
  const main = el.battleBtn.querySelector('.cta-main');
  if (main) main.textContent = `스테이지 ${st.n} 출격`;
  const scaleTag = st.bossCycleLabel ? ` · ${st.bossCycleLabel}` : '';
  const d = st.dungeon;
  el.ctaSub.textContent = `${d.badge} ${d.ko} ${d.floor}층 · 보스 ${st.bossPlan.length} · ${st.duration}초 생존${scaleTag}`;
}

/** Short boss label for a level card (the card is only ~55px wide). */
function bossNick(kind) {
  return (BOSS_LABEL[kind] || kind).replace(/^사막 /, '');
}

/**
 * Endless level ladder: every cleared level, the next challenge and a short
 * preview of the bosses ahead. A level card carries its boss and, once the
 * ten-level wheel has turned, the boss's size multiplier (거대화 ×1.5).
 */
function renderStages() {
  const cleared = meta.progress.cleared;
  const sel = meta.progress.selected;
  const maxUnlocked = Math.max(1, cleared + 1);
  // enough cards to scroll back through the cleared ladder and peek ahead
  const last = Math.min(LEVEL_CAP, Math.max(12, maxUnlocked + 4));
  el.stageTag.textContent = `${cleared} / ${LEVEL_CAP.toLocaleString('ko-KR')}`;
  // the six dungeons live in a compact dropdown off the panel head: each row
  // jumps to that dungeon's gate level and shows its bosses
  if (el.dungeonStrip) {
    const cur = stageDef(sel).dungeon;
    el.dungeonStrip.innerHTML = BIOMES.map((b, i) => {
      const gate = i * BIOME_SPAN + 1;
      const unlocked = meta.stageUnlocked(gate);
      const on = cur && cur.id === b.id;
      return `<button type="button" role="option" aria-selected="${on}" data-dungeon="${b.id}" data-gate="${gate}"
        class="dungeon${on ? ' is-on' : ''}${unlocked ? '' : ' is-locked'}"
        title="${esc(b.ko)} · S${gate}~ · ${esc(b.bosses.map((k) => BOSS_LABEL[k]).join(' / '))}">
        <b>${b.badge}</b>${esc(b.ko)}<small>${gate}+ · ${esc(b.bosses.map((k) => BOSS_LABEL[k])[0])}</small>
      </button>`;
    }).join('');
    if (el.dungeonOpenBadge && cur) el.dungeonOpenBadge.textContent = cur.badge;
    if (el.dungeonOpenName && cur) el.dungeonOpenName.textContent = cur.short;
  }
  el.stageStrip.innerHTML = Array.from({ length: last }, (_, i) => {
    const n = i + 1;
    const st = stageDef(n);
    const unlocked = meta.stageUnlocked(n);
    const done = meta.stageCleared(n);
    const on = n === sel;
    const crown = st.bossCycleLabel ? `×${String(Number(st.bossScale.toFixed(3)))}` : '👑';
    return `<button type="button" role="option" aria-selected="${on}" data-stage="${n}"
      class="stage${on ? ' is-on' : ''}${done ? ' is-done' : ''}${unlocked ? '' : ' is-locked'}"
      ${unlocked ? '' : 'disabled'} title="S${n} ${esc(st.name)} · ${esc(st.bossNames.join(' / '))}${st.bossCycleLabel ? ' · ' + esc(st.bossCycleLabel) : ''}">
      <span class="stage-no">${n}</span>
      <span class="stage-name">${esc(bossNick(st.bossKind))}</span>
      <span class="stage-boss${st.bossCycleLabel ? ' is-cycle' : ''}">${done ? '✓' : unlocked ? crown : '🔒'}</span>
    </button>`;
  }).join('');
  const st = stageDef(sel);
  const d = st.dungeon;
  el.stageDesc.textContent = `${d.badge} ${d.ko} ${d.floor}층 · S${sel} · 보스 ${st.bossNames.join(' / ')}${st.bossCycleLabel ? ` · ${st.bossCycleLabel}` : ''}`;
  // keep the selected card in view without scrolling the page itself
  const idx = Math.max(0, sel - 1);
  const cardW = 62;
  if (el.stageStrip.clientWidth > 0) {
    el.stageStrip.scrollLeft = Math.max(0, idx * cardW - el.stageStrip.clientWidth / 2 + cardW / 2);
  }
}

/* -------------------------------------------------------------- upgrade -- */

/**
 * 강화 tab. Every dragon has its own 9 upgrade levels and its own level, so the
 * tab first says *whose* growth is being spent on, with a one-tap picker to
 * switch dragons without leaving the screen.
 */
function renderUpgrades() {
  const dragon = currentUpgradeTarget();
  if (!dragon) return;
  const rar = dragonRarity(dragon);
  const element = elementOf(dragon);
  const active = meta.activeId === dragon.id;

  el.upTarget.innerHTML = `
    <div class="up-target-art"><img alt="" data-thumb="${dragon.id}" src="${BLANK}" /></div>
    <div class="up-target-body">
      <div class="up-target-name">
        <h3>${esc(dragonName(dragon))}</h3>
        <span class="pill" style="--c:${rar.color}">${rar.label}</span>
        <span class="pill ghost">${element.icon} ${element.ko}</span>
      </div>
      ${growthMarkup(dragon)}
      <p class="up-target-note">${active ? '지금 출격 중' : '대기 중'} · 강화는 이 드래곤에만 적용됩니다</p>
    </div>
    <button class="up-equip${active ? ' is-on' : ''}" type="button" data-equip-target="${dragon.id}" ${active ? 'disabled' : ''}>
      ${active ? '출격 중' : '출격시키기'}
    </button>`;
  paintThumbs(el.upTarget, 160);

  // quick picker: every owned dragon with its own Lv / 강화 +N
  el.upPicker.innerHTML = meta.dragons
    .map((d) => {
      const g = dragonLevelInfo(d);
      const upg = meta.upgradeTotal(d.id);
      const on = d.id === dragon.id;
      return `<button class="uppick${on ? ' is-on' : ''}" type="button" role="option" aria-selected="${on}"
        data-pick="${d.id}" data-rarity="${d.rarity}" style="--rar:${dragonRarity(d).color}"
        title="${esc(dragonName(d))} · Lv.${g.level} · 강화 +${upg}">
        <img alt="" data-thumb="${d.id}" src="${BLANK}" draggable="false" />
        <span class="uppick-lv">Lv.${g.level}</span>
        ${upg > 0 ? `<span class="uppick-upg">+${upg}</span>` : ''}
        ${meta.activeId === d.id ? '<span class="uppick-fight" aria-label="출격 중">⚔</span>' : ''}
      </button>`;
    })
    .join('');
  paintThumbs(el.upPicker, 120);

  el.upList.innerHTML = PERM_UPGRADES.map((def) => {
    const lv = meta.permLevel(def.id, dragon.id);
    const maxed = lv >= def.max;
    const cost = meta.permNextCost(def.id, dragon.id);
    const afford = !maxed && meta.gold >= cost;
    return `<li class="up${maxed ? ' maxed' : ''}" data-id="${def.id}">
      <span class="up-icon">${def.icon}</span>
      <div class="up-body">
        <div class="up-head">
          <b>${def.name}</b>
          <span class="up-lv">Lv.${lv}<i>/${def.max}</i></span>
        </div>
        <p class="up-desc">${def.desc(lv)}${lv < def.max ? ` <em>→ +${Math.round(def.unit * 100)}%p</em>` : ''}</p>
        <div class="up-dots">${Array.from({ length: def.max })
          .map((_, i) => `<i class="${i < lv ? 'on' : ''}"></i>`)
          .join('')}</div>
      </div>
      <button class="up-buy ${afford ? '' : 'off'}" type="button" ${maxed ? 'disabled' : ''} data-buy="${def.id}">
        ${maxed ? 'MAX' : `💰 ${fmtNum(cost)}`}
      </button>
    </li>`;
  }).join('');
  el.upNote.textContent = `보유 골드 💰 ${fmtNum(meta.gold)} · 강화는 드래곤마다 따로 쌓입니다.`;
}

/* ----------------------------------------------------------------- gacha -- */

function updateHatchCue() {
  const n = meta.pending.length;
  el.hatchCue.hidden = n === 0;
  if (n > 0) {
    el.hatchCue.querySelector('.hc-text').textContent = n > 1 ? `${n}개 부화` : '알 깨기!';
  }
}

function nextEgg() {
  if (forcedEggs.length) {
    const id = forcedEggs.shift();
    if (EGG_BY_ID[id]) return EGG_BY_ID[id];
  }
  return pickEgg();
}

const PULL_COST = {
  1: { gems: 100, gold: 900 },
  5: { gems: 450, gold: 4000 },
};

/**
 * The price a press actually charges right now: gems while they cover it,
 * otherwise the gold fallback is printed on the button, so gold never leaves
 * the wallet unannounced (QA R3).
 */
function pullCostMessage(count) {
  const c = PULL_COST[count] || PULL_COST[1];
  if (meta.gems >= c.gems) return `💎 ${fmtNum(c.gems)}`;
  if (meta.gold >= c.gold) return `💰 ${fmtNum(c.gold)} · 젬 대신`;
  return `💎 ${fmtNum(c.gems)} · 부족`;
}

function updatePullLabels() {
  if (el.pull1Cost) el.pull1Cost.textContent = pullCostMessage(1);
  if (el.pull5Cost) el.pull5Cost.textContent = pullCostMessage(5);
}

function payForPull(count) {
  const c = PULL_COST[count] || PULL_COST[1];
  if (meta.gems >= c.gems) {
    meta.spend(0, c.gems);
    return true;
  }
  if (meta.gold >= c.gold) {
    meta.spend(c.gold, 0);
    toast(`젬이 모자라 골드 ${fmtNum(c.gold)}으로 뽑았어요`, 2400);
    return true;
  }
  toast(`젬이 부족해요 · 💎 ${fmtNum(c.gems)} 또는 💰 ${fmtNum(c.gold)} 필요`);
  return false;
}

async function pull(count = 1, { free = false } = {}) {
  if (busy) return null;
  if (!free && !payForPull(count)) return null;
  busy = true;
  updateWallet();
  sfx.unlock();
  el.pull1.disabled = true;
  el.pull5.disabled = true;
  if (el.adPull1) el.adPull1.disabled = true;
  el.gachaHint.textContent = free ? '무료 알이 굴러가는 중…' : '알이 굴러가는 중…';
  const winners = [];
  for (let i = 0; i < count; i++) winners.push(nextEgg());
  const pulled = [];
  for (let i = 0; i < count; i++) {
    const duration = count === 1 ? 3600 : i === 0 ? 2200 : 760;
    const distance = count === 1 ? rand(30, 34) : i === 0 ? rand(22, 25) : rand(5, 7);
    await roulette.spinTo(winners[i].id, { duration, distance });
    const rar = RARITY[winners[i].rarity];
    roulette.setFrameColor(rar.color, rar.glow);
    sfx.reveal(rar.rank);
    meta.pulls++;
    meta.addPending(winners[i].id);
    pulled.push(winners[i].id);
    if (i < count - 1) await wait(280);
  }
  meta.save();
  busy = false;
  el.pull1.disabled = false;
  el.pull5.disabled = false;
  if (el.adPull1) el.adPull1.disabled = false;
  updateHatchCue();
  el.gachaHint.textContent =
    meta.pending.length > 0
      ? `알 ${meta.pending.length}개가 부화를 기다려요 — [알 깨기]를 눌러 주세요!`
      : '한 번 더 돌려볼까요?';
  if (meta.pending.length) openHatch();
  return pulled;
}

function rand(a, b) {
  return a + Math.random() * (b - a);
}

/* -------------------------------------------------------------- toss ads -- */

/**
 * Load and mount the Toss-only rewarded-ad UI (buttons + copy live in the lazy
 * chunk src/toss/ad-ui.js). Only called once `ads.available` is true, i.e.
 * inside the Toss app WebView after the bridge answered; a plain browser never
 * requests that chunk, so its page carries no ad-promise UI at all.
 */
function ensureAdUi() {
  if (adUi) return Promise.resolve(true);
  if (adUiPromise) return adUiPromise;
  adUiPromise = import('./toss/ad-ui.js')
    .then((mod) => {
      adUi = mod;
      Object.assign(el, mod.mountAdButtons());
      if (!adButtonsWired) {
        adButtonsWired = true;
        if (el.adPull1) el.adPull1.addEventListener('click', adPull);
        if (el.goldAdBtn) el.goldAdBtn.addEventListener('click', doubleGoldWithAd);
        if (el.reviveAdBtn) el.reviveAdBtn.addEventListener('click', reviveWithAd);
      }
      syncAdButtons();
      return true;
    })
    .catch(() => {
      adUiPromise = null;
      adUi = null;
      return false;
    });
  return adUiPromise;
}

/** Reveal the rewarded-ad buttons only where the Toss bridge can serve them. */
function syncAdButtons() {
  const on = !!ads.available;
  if (on && !adUi) ensureAdUi();
  el.app.classList.toggle('has-ads', on);
  if (el.adPull1) {
    el.adPull1.hidden = !on || !ads.canShow('gacha');
    el.adPull1.disabled = false;
  }
  if (el.goldAdBtn) {
    const showGold = on && !!ads.canShow('gold2x') && pendingResultShowsGoldBonus();
    el.goldAdBtn.hidden = !showGold;
    el.goldAdBtn.disabled = false;
  }
  if (el.reviveAdBtn && el.reviveAdBtn.hidden === false && !on) el.reviveAdBtn.hidden = true;
}

/** Result screen: the gold 2× offer is live only while a claimed run is on show. */
function pendingResultShowsGoldBonus() {
  const res = shownResult;
  return !!(res && res.claimed && !res.goldDoubled && (res.goldReward || 0) > 0 && el.result.classList.contains('open'));
}

function adOutcomeMessage(out, action) {
  if (adUi) return adUi.adOutcomeText(out, action);
  return '지금은 사용할 수 없어요';
}

/**
 * While the ad loads (up to 20s), the button says so and cannot be pressed
 * again. `restore()` puts the exact label/sub text back, whatever it was.
 */
function beginAdLoading(btn) {
  if (!btn) return () => {};
  const label = btn.querySelector('.btn-label');
  const sub = btn.querySelector('.btn-sub');
  const prevLabel = label ? label.textContent : '';
  const prevSub = sub ? sub.textContent : '';
  const loading = adUi ? adUi.AD_LOADING : { label: '', sub: '' };
  if (label) label.textContent = loading.label;
  if (sub) sub.textContent = loading.sub;
  btn.disabled = true;
  btn.classList.add('is-ad-loading');
  btn.setAttribute('aria-busy', 'true');
  return () => {
    if (label) label.textContent = prevLabel;
    if (sub) sub.textContent = prevSub;
    btn.classList.remove('is-ad-loading');
    btn.removeAttribute('aria-busy');
    btn.disabled = false;
  };
}

/** Egg gacha: watch a rewarded ad, get one free draw. */
async function adPull() {
  if (busy || adBusy) return;
  adBusy = true;
  const restore = beginAdLoading(el.adPull1);
  const out = await ads.showRewarded('gacha');
  restore();
  adBusy = false;
  if (out.status !== 'rewarded') {
    syncAdButtons();
    toast(adOutcomeMessage(out, 'gacha'), 2200);
    return;
  }
  await pull(1, { free: true }); // reward already earned — skip the gem cost
}

/** Result screen: watch a rewarded ad, take this run's gold twice. */
async function doubleGoldWithAd() {
  const res = shownResult;
  if (!res || !res.claimed || res.goldDoubled || adBusy) return;
  adBusy = true;
  const restore = beginAdLoading(el.goldAdBtn);
  const out = await ads.showRewarded('gold2x');
  restore();
  adBusy = false;
  if (out.status !== 'rewarded') {
    syncAdButtons();
    toast(adOutcomeMessage(out, 'gold2x'), 2200);
    return;
  }
  applyGoldDouble();
}

/** Reward earned: add this run's gold once more (never more than once a run). */
function applyGoldDouble() {
  const res = shownResult;
  if (!res || !res.claimed || res.goldDoubled) return false;
  res.goldDoubled = true;
  const bonus = res.goldReward || 0;
  res.goldBonus = bonus;
  meta.addGold(bonus);
  meta.save();
  updateWallet();
  if (el.result.classList.contains('open')) paintResult(res);
  if (adUi) toast(adUi.goldDoubledToast(bonus), 2400);
  sfx.levelup?.();
  return true;
}

/* ----------------------------------------------------------------- hatch -- */

function openHatch() {
  if (!meta.pending.length) return;
  const entry = meta.pending[0];
  const egg = EGG_BY_ID[entry.egg];
  el.hatchEggImg.src = egg.img;
  el.hatchEggImg.alt = egg.name;
  el.hatch.classList.add('open');
  el.hatch.setAttribute('aria-hidden', 'false');
  resetEggStage();
  updateHatchStep();
  sfx.click();
}

function closeHatch() {
  stopAuras(el.revealCard);
  pruneArtCache(6);
  el.hatch.classList.remove('open');
  el.hatch.setAttribute('aria-hidden', 'true');
  resetEggStage();
  updateHatchCue();
  if (tab === 'home') renderHome();
  if (tab === 'dex') renderDex();
}

function resetEggStage() {
  stopAuras(el.revealCard);
  el.hatchStage.hidden = false;
  el.revealWrap.hidden = true;
  el.revealCard.innerHTML = '';
  el.eggWrap.classList.remove('shake', 'cracking', 'bursting');
  el.eggWrap.style.opacity = '';
  el.hatchBtn.hidden = false;
  el.hatchBtn.disabled = false;
  el.hatchTitle.textContent = '알이 흔들리고 있어요…';
  el.hatchSub.textContent = '톡톡 두드리면 곧 부화해요';
}

function updateHatchStep() {
  const total = meta.pending.length;
  el.hatchStep.textContent = total ? `부화 대기 ${total}개` : '';
  const showNext = total > 0 && !el.revealWrap.hidden;
  el.nextHatch.hidden = !showNext;
  if (showNext) el.nextHatchSub.textContent = `${total}개 남음`;
}

async function hatchCurrent() {
  if (hatchBusy) return null;
  const entry = meta.pending[0];
  if (!entry) return null;
  const egg = EGG_BY_ID[entry.egg];
  hatchBusy = true;
  el.hatchBtn.disabled = true;
  el.hatchTitle.textContent = '흔들… 흔들…';
  el.hatchSub.textContent = '금이 가고 있어요!';
  el.eggWrap.classList.remove('cracking', 'bursting');
  el.eggWrap.classList.add('shake');
  sfx.crack(0.35);
  await wait(180);
  sfx.crack(0.55);
  await wait(190);
  el.eggWrap.classList.remove('shake');
  el.eggWrap.classList.add('cracking');
  sfx.crack(1);
  if (navigator.vibrate) {
    try {
      navigator.vibrate([10, 30, 14]);
    } catch (_) {
      /* ignore */
    }
  }
  await wait(420);
  el.eggWrap.classList.add('bursting');
  el.hatchTitle.textContent = '쩍—!';

  const result = hatchDragon(egg.id);
  const dragon = meta.addDragon(result);
  meta.takePending(0);
  meta.save();
  updateWallet();
  await preloadDragonArt(dragon, PARTS_BASE).catch(() => {});
  sfx.burst(rankOf(dragon.rarity));
  await wait(200);
  showReveal(dragon);
  hatchBusy = false;
  el.hatchBtn.disabled = false;
  return dragon;
}

function showReveal(dragon) {
  const rar = dragonRarity(dragon);
  stopAuras(el.revealCard);
  el.hatchStage.hidden = true;
  el.revealWrap.hidden = false;
  el.revealCard.innerHTML = dragonCardMarkup(dragon, { isNew: true });
  paintCards(el.revealCard);
  const card = el.revealCard.querySelector('.dc');
  requestAnimationFrame(() => card && card.classList.add('pop'));
  sfx.reveal(Math.max(1, rar.rank));
  el.equipNew.dataset.id = dragon.id;
  el.equipNew.classList.toggle('is-equipped', meta.activeId === dragon.id);
  updateHatchStep();
}

function equipDragon(id) {
  const d = meta.setActive(id);
  if (!d) return null;
  updateWallet();
  sfx.click();
  return d;
}

/* ---------------------------------------------------------------- recent -- */

function renderRecent() {
  const list = meta.dragons.slice(0, 4);
  el.recentCount.textContent = `${meta.dragons.length}마리`;
  if (!list.length) {
    el.recentStrip.innerHTML = '<p class="recent-empty">아직 부화한 드래곤이 없어요</p>';
    return;
  }
  el.recentStrip.innerHTML = list
    .map(
      (d) => `<button class="recent-item" type="button" data-id="${d.id}" style="--rar:${RARITY[d.rarity].color}" aria-label="${esc(dragonName(d))} 상세">
        <img alt="" data-thumb="${d.id}" src="${BLANK}" />
        <span>#${pad3(d.serial)}</span>
      </button>`
    )
    .join('');
  el.recentStrip.querySelectorAll('.recent-item').forEach((b) => {
    const id = b.dataset.id;
    b.addEventListener('click', () => openDetail(id));
  });
  const byId = new Map(list.map((d) => [d.id, d]));
  let chain = Promise.resolve();
  for (const img of el.recentStrip.querySelectorAll('img[data-thumb]')) {
    const d = byId.get(img.dataset.thumb);
    if (!d) continue;
    chain = chain
      .then(() => dragonThumb(d, PARTS_BASE, 200))
      .then((url) => {
        if (url && img.isConnected) img.src = url;
      })
      .catch(() => {});
  }
}

/* ------------------------------------------------------------------- dex -- */

/** How many dex cards are on screen; "더 보기" grows this (no 48-dragon cap). */
const DEX_PAGE = 60;
let dexShown = DEX_PAGE;

function renderDex() {
  const list = meta.dragons;
  el.dragonEmpty.hidden = list.length > 0;
  el.dexSummary.textContent = `부화 ${list.length}마리 · 6파츠 조합 · 80% 속성 친화`;
  const shown = Math.min(list.length, Math.max(DEX_PAGE, dexShown));
  const rest = list.length - shown;
  el.dragonGrid.innerHTML =
    list
      .slice(0, shown)
      .map((d) => {
      const rar = RARITY[d.rarity];
      const active = d.id === meta.activeId;
      const g = dragonLevelInfo(d);
      const upg = meta.upgradeTotal(d.id);
      return `<button class="dg${active ? ' is-active' : ''}" type="button" data-id="${d.id}" data-rarity="${d.rarity}" style="--rar:${rar.color}"
        aria-label="${esc(dragonName(d))} #${d.serial} Lv.${g.level} 강화 +${upg} 상세 보기">
        <span class="dg-art"><img alt="" draggable="false" data-thumb="${d.id}" src="${BLANK}" />
          <span class="dg-upg">강화 +${upg}</span>
        </span>
        <span class="dg-name">${esc(dragonName(d))}</span>
        <span class="dg-sub"><i>#${pad3(d.serial)}</i><span class="dg-lv">Lv.${g.level}</span></span>
        ${active ? '<span class="dg-active">출격 중</span>' : ''}
      </button>`;
    })
      .join('') +
    (rest > 0
      ? `<button class="dex-more" type="button" data-dex-more="1">더 보기 · 남은 ${rest}마리</button>`
      : '');

  const byId = new Map(list.map((d) => [d.id, d]));
  const imgs = [...el.dragonGrid.querySelectorAll('img[data-thumb]')];
  let chain = Promise.resolve();
  for (const img of imgs) {
    const d = byId.get(img.dataset.thumb);
    if (!d) continue;
    chain = chain
      .then(() => dragonThumb(d, PARTS_BASE, 220))
      .then((url) => {
        if (url && img.isConnected) img.src = url;
      })
      .catch(() => {});
  }
}

function openDetail(id) {
  const dragon = meta.findDragon(id);
  if (!dragon) return;
  const stats = computeStats(dragon, { perms: meta.upgradesOf(dragon.id) });
  const element = elementOf(dragon);
  const active = meta.activeId === dragon.id;
  stopAuras(el.detailBox);
  el.detailBox.innerHTML = `
    <button class="icon-btn detail-close" type="button" id="detailClose" aria-label="상세 닫기">✕</button>
    <div class="detail-scroll">
      ${dragonCardMarkup(dragon)}
      ${growthMarkup(dragon)}
      <div class="detail-stats">
        <ul class="statlist">${statRows(stats)}</ul>
      </div>
      <div class="panel detail-skill">
        <div class="panel-head"><h3>⚡ ${element.skillName}</h3><span class="panel-tag">${element.ko}</span></div>
        <p class="skill-desc">${element.basicDesc} ${element.skillDesc}</p>
      </div>
    </div>
    <div class="detail-actions">
      <button class="btn btn-primary" type="button" id="detailEquip" ${active ? 'disabled' : ''}>
        <span class="btn-label">${active ? '출격 중인 드래곤' : '출격시키기'}</span>
        <span class="btn-sub">${active ? '지금 이 드래곤이 싸우는 중' : '이 드래곤으로 전장에'}</span>
      </button>
      <button class="btn btn-ghost" type="button" id="detailUpgrade">
        <span class="btn-label">이 드래곤 강화하기</span>
        <span class="btn-sub">Lv.${stats.level} · 강화 +${meta.upgradeTotal(dragon.id)}</span>
      </button>
    </div>`;
  paintCards(el.detailBox);
  el.detail.classList.add('open');
  el.detail.setAttribute('aria-hidden', 'false');
  el.detailBox.querySelector('#detailClose').addEventListener('click', closeDetail);
  el.detailBox.querySelector('#detailUpgrade').addEventListener('click', () => {
    upgradeTargetId = dragon.id;
    closeDetail();
    setTab('upgrade');
  });
  const eq = el.detailBox.querySelector('#detailEquip');
  if (eq && !active) {
    eq.addEventListener('click', () => {
      equipDragon(dragon.id);
      closeDetail();
      renderDex();
      renderHome();
      renderUpgrades();
      toast(`${dragonName(dragon)} 출격 준비 완료!`);
    });
  }
}

function closeDetail() {
  stopAuras(el.detailBox);
  el.detail.classList.remove('open');
  el.detail.setAttribute('aria-hidden', 'true');
}

/* ---------------------------------------------------------------- battle -- */

function ensureArena() {
  const dragon = meta.activeDragon();
  if (!dragon) return null;
  if (arena && arena.dragon && arena.dragon.id === dragon.id) return arena;
  if (arena) {
    arena.dispose();
    arena = null;
    // a disposed WebGL context can never be revived: hand the new scene a
    // brand new canvas instead of reusing the old one
    const old = el.arena;
    const fresh = document.createElement('canvas');
    fresh.id = 'arena';
    fresh.className = 'arena-canvas';
    old.replaceWith(fresh);
    el.arena = fresh;
  }
  arena = new Arena(el.arena, el.overlay, {
    dragon,
    meta,
    sfx,
    // the fighter's own 강화 profile: switching dragon rebuilds the arena
    perms: meta.upgradesOf(dragon.id),
    stage: stageDef(meta.progress.selected),
    onHud: updateHud,
    onLevelUp: showLevelUp,
    onEnd: onBattleEnd,
    onEvent: onBattleEvent,
  });
  if (!arena.ok) {
    toast('이 브라우저에서 3D를 시작할 수 없어요 (WebGL 필요)');
    return null;
  }
  return arena;
}

function startBattle() {
  ads.preload('revive'); // battle (and its defeat screen) is the revive placement
  ads.preload('gold2x'); // the result screen offers gold 2×
  runReviveUsed = false;
  const a = ensureArena();
  if (!a) return;
  a.setStage(stageDef(meta.progress.selected));
  setTab('home');
  el.battle.hidden = false;
  el.battle.setAttribute('aria-hidden', 'false');
  document.body.classList.add('in-battle');
  el.joyHint.classList.add('show');
  setTimeout(() => el.joyHint.classList.remove('show'), 2600);
  el.bossGroup.hidden = true;
  el.bossGroup.innerHTML = '';
  lastBossSig = '';
  updateHud(a.hudState());
  a.start();
  battleActive = true;
  armBattleHistory();
  el.luCards.innerHTML = '';
  el.levelup.classList.remove('open');
  el.pauseMenu.classList.remove('open');
  el.result.classList.remove('open');
  requestAnimationFrame(() => a.resize());
  sfx.unlock();
  sfx.battleStart?.();
}

function leaveBattle() {
  battleActive = false;
  disarmBattleHistory();
  el.battle.hidden = true;
  el.battle.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('in-battle');
  el.levelup.classList.remove('open');
  el.pauseMenu.classList.remove('open');
  el.result.classList.remove('open');
  if (arena) {
    arena.paused = true;
    arena.stop();
  }
}

let lastSkillCasts = -1;

function updateHud(s) {
  if (!s) return;
  const hpPct = Math.max(0, Math.min(1, s.hp / Math.max(1, s.maxHp)));
  el.hpFill.style.width = `${hpPct * 100}%`;
  el.hpFill.classList.toggle('low', hpPct < 0.3);
  const hpShown = Math.ceil(Math.min(s.hp, s.maxHp));
  el.hpText.textContent = s.shield > 0 ? `${hpShown} / ${s.maxHp}  +${Math.ceil(s.shield)}` : `${hpShown} / ${s.maxHp}`;
  el.xpFill.style.width = `${Math.min(100, (s.xp / Math.max(1, s.xpNeed)) * 100)}%`;
  el.lvNum.textContent = String(s.level);
  el.timer.textContent = fmtTime(s.time);
  el.waveChip.textContent = s.dungeon
    ? `${s.dungeon.badge} ${s.dungeon.short} · S${s.stage} · 웨이브 ${s.wave}`
    : `S${s.stage} · 웨이브 ${s.wave}`;
  el.killChip.textContent = `☠ ${s.kills}`;
  el.runGold.textContent = `💰 ${s.gold}  💎 ${s.gems}`;
  // element skill card: name + level, pulsing on every cast
  if (el.skillChip && s.skillName) {
    el.skillChip.style.setProperty('--el', s.skillColor || '#ffd35c');
    if (el.hudSkillIcon) el.hudSkillIcon.textContent = s.skillIcon || '✨';
    if (el.hudSkillName) el.hudSkillName.textContent = s.skillName;
    if (el.hudSkillLv) el.hudSkillLv.textContent = `Lv.${s.skillLevel || 1}`;
    if (s.skillCasts !== undefined && s.skillCasts !== lastSkillCasts) {
      lastSkillCasts = s.skillCasts;
      el.skillChip.classList.remove('cast');
      void el.skillChip.offsetWidth;
      el.skillChip.classList.add('cast');
    }
  }
  const bossOn = s.bosses && s.bosses.length > 0;
  const sig = bossOn ? s.bosses.map((b) => `${b.key || b.kind}:${b.name}`).join('|') : '';
  if (sig !== lastBossSig) {
    lastBossSig = sig;
    el.bossGroup.hidden = !bossOn;
    el.bossGroup.classList.toggle('multi', bossOn && s.bosses.length > 1);
    el.bossGroup.innerHTML = bossOn
      ? s.bosses
          .map(
            (b) => `<div class="bossbar" data-kind="${b.kind}">
              <span>${esc(b.name)}</span>
              <div class="bossbar-track"><i style="width:${Math.max(0, b.hpPct * 100)}%"></i></div>
            </div>`
          )
          .join('')
      : '';
  }
  if (bossOn) {
    const bars = el.bossGroup.querySelectorAll('.bossbar');
    s.bosses.forEach((b, i) => {
      const fill = bars[i] && bars[i].querySelector('.bossbar-track i');
      if (fill) fill.style.width = `${Math.max(0, b.hpPct * 100)}%`;
    });
  }
}

function showLevelUp(cards, level) {
  el.levelup.classList.add('open');
  el.levelup.setAttribute('aria-hidden', 'false');
  el.luCards.innerHTML = cards
    .map(
      (c, i) => `<button class="lucard tier-${c.tier}" type="button" data-id="${c.id}" style="--i:${i}${c.color ? `;--el:${c.color}` : ''}">
        <span class="lu-icon">${c.icon}</span>
        <span class="lu-card-title">${c.title}</span>
        <span class="lu-card-desc">${c.desc}</span>
        <span class="lu-lv">${c.lvLabel || (c.id === 'evolve' ? '각성' : `Lv ${(arena?.levels[c.id] || 0) + 1}/${c.max}`)}</span>
      </button>`
    )
    .join('');
  const sub = el.levelup.querySelector('.lu-sub');
  if (sub) sub.textContent = `일시정지 · Lv.${level} · 3장 중 1장을 고르세요`;
}

function pickLevelUp(id) {
  if (!arena) return;
  el.levelup.classList.remove('open');
  el.levelup.setAttribute('aria-hidden', 'true');
  arena.takeUpgrade(id);
  sfx.click();
  if (arena.pendingLevels > 0) {
    // the arena reopens the modal itself after a beat
  }
}

function onBattleEvent(name, data) {
  if (name === 'bossSpawn') {
    toast(`⚠️ ${data?.name || '보스'} 등장!`, 2200);
  }
}

function onBattleEnd(res) {
  ads.preload('revive'); // load -> show -> next load
  ads.preload('gold2x');
  const canRevive = !res.win && res.reason === 'hp' && !runReviveUsed && ads.canShow('revive');
  el.levelup.classList.remove('open');
  el.pauseMenu.classList.remove('open');
  if (canRevive) {
    // rewards are settled only when the run truly ends, so a revive cannot be
    // farmed by dying twice
    pendingResult = res;
  } else {
    pendingResult = null;
    claimResult(res);
  }
  if (el.reviveAdBtn) el.reviveAdBtn.hidden = !canRevive;
  paintResult(res);
  el.result.classList.add('open');
  el.result.setAttribute('aria-hidden', 'false');
  syncAdButtons(); // gold 2× offer appears once this run's rewards are settled
}

/** Add a finished run's rewards to the meta progression — exactly once. */
function claimResult(res) {
  if (!res || res.claimed) return;
  res.claimed = true;
  const st = stageDef(res.stage || 1);
  const firstClear = res.win && !meta.stageCleared(res.stage || 1);
  res.goldReward = Math.round((res.gold + res.time * 2) * st.goldMul);
  res.gemReward = Math.round(
    (res.gems + 8 + res.kills / 25 + (res.win ? 45 : 0) + (res.wave - 1) * 2) * st.gemMul +
      (firstClear ? st.firstClearGems : 0)
  );
  meta.addGold(res.goldReward);
  meta.addGems(res.gemReward);
  meta.recordRun({ time: res.time, wave: res.wave, kills: res.kills, level: res.level, win: res.win });
  if (res.win) {
    res.unlocked = meta.completeStage(res.stage || 1);
    res.firstClear = firstClear;
  }
  // Growth is per dragon: only the one that fought earns battle XP.
  const fighter = res.dragon ? meta.findDragon(res.dragon.id) : meta.activeDragon();
  if (fighter) {
    const gain = runXpGain({ ...res, win: !!res.win });
    const out = addDragonXp(fighter, gain);
    res.dragonId = fighter.id;
    res.dragonLevel = out.after;
    res.dragonXp = out.gained;
    res.dragonLeveled = out.leveled;
  }
  meta.save();
  updateWallet();
  renderStages();
  updateCta();
}

/** Settle a result the player walked away from without reviving. */
function settlePendingResult() {
  if (!pendingResult) return;
  claimResult(pendingResult);
  pendingResult = null;
}

function paintResult(res) {
  shownResult = res;
  const stageNo = res.stage || 1;
  const st = stageDef(stageNo);
  el.resEyebrow.textContent = res.win ? `STAGE ${stageNo} CLEAR` : `STAGE ${stageNo} FAILED`;
  el.resEyebrow.className = `res-eyebrow ${res.win ? 'win' : ''}`;
  el.resTitle.textContent = res.win ? `${st.name} 정리 완료!` : '쓰러졌습니다';
  el.resSub.textContent = res.win
    ? res.unlocked
      ? `스테이지 ${res.unlocked} 해금! 바로 다음 전장에 도전할 수 있어요.`
      : '이미 정리한 전장입니다 · 더 높은 스테이지에 도전해 보세요.'
    : res.reason === 'quit'
      ? '전장에서 후퇴했습니다.'
      : '더 강해져서 다시 도전해 보세요.';
  el.resTime.textContent = fmtTime(res.time);
  el.resWave.textContent = `${res.wave}/${res.waveCount || res.wave}`;
  el.resKills.textContent = String(res.kills);
  el.resLevel.textContent = String(res.level);
  el.resGold.textContent = res.claimed
    ? `+${res.goldDoubled ? res.goldReward * 2 : res.goldReward}`
    : '—';
  el.resGem.textContent = res.claimed ? `+${res.gemReward}` : '—';
  const growth = res.claimed && res.dragonXp
    ? res.dragonLeveled
      ? ` · 🐲 Lv.${res.dragonLevel} 달성!`
      : ` · 🐲 ${res.dragonXp} XP`
    : '';
  const baseNote = `전투 골드 ${res.gold} + 생존 보너스${res.firstClear ? ' + 첫 클리어 젬 보너스' : ''}${growth} · 이 드래곤만 성장합니다`;
  el.resNote.textContent = res.claimed
    ? res.goldDoubled && adUi
      ? adUi.goldDoubledNote(res.goldBonus)
      : baseNote
    : adUi
      ? adUi.reviveOfferNote()
      : baseNote;
  if (el.goldAdBtn) {
    const offer = !!(res.claimed && !res.goldDoubled && (res.goldReward || 0) > 0 && ads.canShow('gold2x'));
    el.goldAdBtn.hidden = !offer;
    if (offer && adUi) {
      const label = el.goldAdBtn.querySelector('.btn-label');
      if (label) label.textContent = adUi.goldButtonLabel(res.goldReward);
    }
  }
}

/** Game over: watch a rewarded ad, come back once with full HP. */
async function reviveWithAd() {
  if (!pendingResult || adBusy) return;
  adBusy = true;
  const restore = beginAdLoading(el.reviveAdBtn);
  const out = await ads.showRewarded('revive');
  restore();
  adBusy = false;
  if (out.status !== 'rewarded') {
    toast(adOutcomeMessage(out, 'revive'), 2200);
    return;
  }
  applyRevive();
}

/** Reward earned: drop the result modal and put the dragon back on the field. */
function applyRevive() {
  if (!pendingResult) return false;
  // Only clear the pending result once the arena really came back: if the
  // revive fails the rewards must still be settled, not silently dropped.
  if (!arena || !arena.revive()) {
    const res = pendingResult;
    settlePendingResult();
    paintResult(res);
    el.result.classList.add('open');
    el.result.setAttribute('aria-hidden', 'false');
    if (el.reviveAdBtn) el.reviveAdBtn.hidden = true;
    toast(adUi ? adUi.reviveSettledToast() : '', 2400);
    return false;
  }
  pendingResult = null;
  runReviveUsed = true;
  if (el.reviveAdBtn) el.reviveAdBtn.hidden = true;
  el.result.classList.remove('open');
  el.result.setAttribute('aria-hidden', 'true');
  battleActive = true;
  updateHud(arena.hudState());
  toast(adUi ? adUi.reviveDoneToast() : '', 2400);
  sfx.levelup?.();
  return true;
}

/* ---------------------------------------------------------------- events -- */

el.tabbar.addEventListener('click', (e) => {
  const b = e.target.closest('.tab');
  if (b) setTab(b.dataset.tab);
});

el.soundBtn.addEventListener('click', () => {
  sfx.unlock();
  const on = sfx.toggle();
  el.soundBtn.setAttribute('aria-pressed', String(on));
  el.soundBtn.setAttribute('aria-label', on ? '소리 끄기' : '소리 켜기');
  el.app.classList.toggle('muted', !on);
  if (on) sfx.click();
});

el.battleBtn.addEventListener('click', startBattle);

el.stageStrip.addEventListener('click', (e) => {
  const b = e.target.closest('.stage');
  if (!b || b.disabled) return;
  const n = Number(b.dataset.stage);
  if (meta.selectStage(n)) {
    sfx.click();
    renderStages();
    updateCta();
  }
});

el.dungeonOpen.addEventListener('click', (e) => {
  e.stopPropagation();
  const open = el.dungeonStrip.hidden;
  el.dungeonStrip.hidden = !open;
  el.dungeonOpen.setAttribute('aria-expanded', String(open));
});

document.addEventListener('click', (e) => {
  if (!el.dungeonStrip || el.dungeonStrip.hidden) return;
  if (el.dungeonStrip.contains(e.target) || el.dungeonOpen.contains(e.target)) return;
  el.dungeonStrip.hidden = true;
  el.dungeonOpen.setAttribute('aria-expanded', 'false');
});

el.dungeonStrip.addEventListener('click', (e) => {
  const b = e.target.closest('.dungeon');
  if (!b) return;
  const gate = Number(b.dataset.gate);
  const biome = BIOMES.find((x) => x.id === b.dataset.dungeon);
  if (!biome) return;
  el.dungeonStrip.hidden = true;
  el.dungeonOpen.setAttribute('aria-expanded', 'false');
  if (meta.selectStage(gate)) {
    sfx.click();
    renderStages();
    updateCta();
    toast(`${biome.badge} ${biome.ko} 입장 · S${gate}`);
  } else {
    toast(`${biome.ko}은 S${gate}부터 열려요 (S${meta.progress.cleared + 1}까지 도전 가능)`);
  }
});

el.upList.addEventListener('click', (e) => {
  const b = e.target.closest('[data-buy]');
  if (!b) return;
  const dragon = currentUpgradeTarget();
  if (!dragon) return;
  const id = b.dataset.buy;
  const cost = meta.permNextCost(id, dragon.id);
  if (!Number.isFinite(cost)) return;
  if (meta.gold < cost) {
    toast('골드가 부족해요 · 전투에서 골드를 모아보세요');
    return;
  }
  if (meta.buyPerm(id, dragon.id)) {
    sfx.upgrade?.();
    updateWallet();
    renderUpgrades();
    renderHome();
  }
});

el.upPicker.addEventListener('click', (e) => {
  const b = e.target.closest('[data-pick]');
  if (!b) return;
  if (b.dataset.pick === upgradeTargetId) return;
  upgradeTargetId = b.dataset.pick;
  sfx.click();
  renderUpgrades();
});

el.upTarget.addEventListener('click', (e) => {
  const b = e.target.closest('[data-equip-target]');
  if (!b || b.disabled) return;
  equipDragon(b.dataset.equipTarget);
  renderUpgrades();
  renderHome();
  renderDex();
  toast('출격 드래곤을 바꿨어요');
});

el.pull1.addEventListener('click', () => pull(1));
el.pull5.addEventListener('click', () => pull(5));
el.hatchCue.addEventListener('click', openHatch);

el.dragonGrid.addEventListener('click', (e) => {
  if (e.target.closest('[data-dex-more]')) {
    dexShown += DEX_PAGE;
    renderDex();
    return;
  }
  const b = e.target.closest('.dg');
  if (b) openDetail(b.dataset.id);
});

el.detail.addEventListener('click', (e) => {
  if (e.target === el.detail) closeDetail();
});

/* hatch events */
el.hatchClose.addEventListener('click', closeHatch);
el.hatchBtn.addEventListener('click', hatchCurrent);
el.eggWrap.addEventListener('click', hatchCurrent);
el.eggWrap.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    hatchCurrent();
  }
});
el.nextHatch.addEventListener('click', async () => {
  resetEggStage();
  updateHatchStep();
  await wait(60);
  hatchCurrent();
});
el.equipNew.addEventListener('click', () => {
  const id = el.equipNew.dataset.id;
  if (!id) return;
  equipDragon(id);
  toast('출격 드래곤을 교체했어요!');
  el.equipNew.classList.add('is-equipped');
  el.equipNew.querySelector('.btn-label').textContent = '출격 중';
  renderHome();
  renderDex();
});
el.revealClose.addEventListener('click', closeHatch);

/* ------------------------------------------------- hardware back button -- */

/**
 * Android / web back must not close the mini app mid-run (QA R6). One history
 * entry is pushed when a battle starts; a back press pops it and opens the
 * pause menu instead. Resuming re-arms it, so the next back pauses again.
 */
let battleHistoryArmed = false;

function armBattleHistory() {
  if (battleHistoryArmed) return;
  try {
    history.pushState({ dsBattle: true }, '');
    battleHistoryArmed = true;
  } catch (_) {
    /* history unavailable: nothing to arm */
  }
}

function disarmBattleHistory() {
  if (!battleHistoryArmed) return;
  battleHistoryArmed = false;
  try {
    history.back();
  } catch (_) {
    /* ignore */
  }
}

function pauseFromBack() {
  if (!arena || arena.ended || !battleActive) return;
  arena.paused = true;
  const s = arena.hudState();
  el.pauseStats.innerHTML = `<span>⏱ ${fmtTime(s.time)}</span><span>🌊 웨이브 ${s.wave}</span><span>☠ ${s.kills}</span><span>Lv.${s.level}</span>`;
  el.pauseMenu.classList.add('open');
}

window.addEventListener('popstate', () => {
  if (!battleActive) {
    battleHistoryArmed = false;
    return;
  }
  battleHistoryArmed = false;
  if (el.hatch.classList.contains('open')) return closeHatch();
  if (el.detail.classList.contains('open')) return closeDetail();
  if (el.result.classList.contains('open')) {
    // the run is already over: back closes the result and returns home
    settlePendingResult();
    el.result.classList.remove('open');
    el.result.setAttribute('aria-hidden', 'true');
    leaveBattle();
    setTab('home');
    return;
  }
  if (el.levelup.classList.contains('open')) {
    // a forced level-up pick stays on screen; keep the run protected
    armBattleHistory();
    return;
  }
  if (el.pauseMenu.classList.contains('open')) {
    // back on the pause menu = 계속하기
    el.pauseMenu.classList.remove('open');
    if (arena && !arena.ended) {
      arena.paused = false;
      arena.last = performance.now();
    }
    armBattleHistory();
    return;
  }
  pauseFromBack();
  armBattleHistory();
});

/* battle events */
el.pauseBtn.addEventListener('click', () => {
  if (!arena || !battleActive) return;
  if (arena.ended) return;
  arena.paused = true;
  const s = arena.hudState();
  el.pauseStats.innerHTML = `<span>⏱ ${fmtTime(s.time)}</span><span>🌊 웨이브 ${s.wave}</span><span>☠ ${s.kills}</span><span>Lv.${s.level}</span>`;
  el.pauseMenu.classList.add('open');
});
el.resumeBtn.addEventListener('click', () => {
  el.pauseMenu.classList.remove('open');
  if (arena) {
    arena.paused = false;
    arena.last = performance.now();
  }
});
el.quitBtn.addEventListener('click', () => {
  el.pauseMenu.classList.remove('open');
  if (arena && !arena.ended) arena.finish(false, 'quit');
});
el.againBtn.addEventListener('click', () => {
  settlePendingResult();
  el.result.classList.remove('open');
  shownResult = null;
  syncAdButtons();
  startBattle();
});
el.homeBtn.addEventListener('click', () => {
  settlePendingResult();
  el.result.classList.remove('open');
  shownResult = null;
  syncAdButtons();
  leaveBattle();
  setTab('home');
  renderHome();
});

el.luCards.addEventListener('click', (e) => {
  const b = e.target.closest('.lucard');
  if (b) pickLevelUp(b.dataset.id);
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (el.detail.classList.contains('open')) return closeDetail();
    if (el.hatch.classList.contains('open')) return closeHatch();
    if (el.pauseMenu.classList.contains('open') && arena && !arena.ended) {
      el.pauseMenu.classList.remove('open');
      arena.paused = false;
      return;
    }
    if (battleActive && arena && !arena.ended) {
      arena.paused = true;
      el.pauseMenu.classList.add('open');
    }
  }
});

const unlock = () => {
  try {
    sfx.unlock();
  } catch (_) {
    /* audio blocked */
  }
  window.removeEventListener('pointerdown', unlock);
};
window.addEventListener('pointerdown', unlock, { once: true });

/* ------------------------------------------------------------------ boot -- */

el.oddsLine.textContent = `8종의 알 · ${oddsText()}`;
el.soundBtn.setAttribute('aria-pressed', String(sfx.enabled));
el.app.classList.toggle('muted', !sfx.enabled);
roulette.setFrameColor('#ff4dd2', 'rgba(255,77,210,.7)');
renderHome();
renderUpgrades();
renderDex();
updateWallet();
updateHatchCue();

/* --------------------------------------------------------------- toss -- */

// Reserve the Toss status bar + native capsule strip so the HP/XP bars and
// level badge never sit under the `⋯ / ✕` buttons.
initSafeArea();

// Rewarded ads (In-App Ad 2.0 ver2). Outside the Toss app `supported` stays
// false, the ad buttons stay hidden, and nothing else changes.
ads.onChange = () => syncAdButtons();
ads
  .init({
    onStart: () => sfx.pauseForAd(),
    onEnd: () => sfx.resumeFromAd(),
  })
  .then((supported) => (supported ? ensureAdUi() : false))
  .then(() => syncAdButtons())
  .catch(() => syncAdButtons());

const preload = Promise.all(
  EGGS.map(
    (egg) =>
      new Promise((resolve) => {
        const img = new Image();
        img.onload = resolve;
        img.onerror = resolve;
        img.src = egg.img;
      })
  )
);

/* ------------------------------------------------------------- test hook -- */

function battleState() {
  if (!arena) return null;
  const h = arena.hudState();
  return {
    ...h,
    enemyCount: h.enemies,
    projectileCount: h.projectiles,
    gemCount: h.gemsOnGround,
    levelupOpen: arena.levelupOpen,
    pendingLevels: arena.pendingLevels,
    ended: arena.ended,
    paused: arena.paused,
    levels: { ...arena.levels },
    stats: {
      atk: arena.stats.atk,
      aspd: arena.stats.aspd,
      maxHp: arena.stats.maxHp,
      crit: arena.stats.crit,
      element: arena.stats.element,
      skillLevel: arena.stats.skillLevel,
      skillMult: arena.stats.skillMult,
      skillRadius: arena.stats.skillRadius,
      skillCd: arena.stats.skillCd,
    },
    skillCasts: arena.skillCasts || 0,
    ok: arena.ok,
  };
}

window.__dragonSurvivor = {
  ready: false,
  meta,
  ads,
  get arena() {
    return arena;
  },
  state: () => ({
    tab,
    gold: meta.gold,
    gems: meta.gems,
    busy,
    activeId: meta.activeId,
    dragons: meta.dragons.length,
    pending: meta.pending.length,
    hatchOpen: el.hatch.classList.contains('open'),
    detailOpen: el.detail.classList.contains('open'),
    battleOpen: !el.battle.hidden,
    battle: battleState(),
    perms: permSnapshot(meta.activeId),
    dragonUpgrades: JSON.parse(JSON.stringify(meta.dragonUpgrades)),
    upgradeTarget: upgradeTargetId,
    growth: meta.dragons.slice(0, 48).map((d) => {
      const g = dragonLevelInfo(d);
      return {
        id: d.id,
        serial: d.serial,
        level: g.level,
        xp: g.xp,
        into: g.into,
        need: g.need,
        upgrades: meta.upgradeTotal(d.id),
        perms: permSnapshot(d.id),
      };
    }),
    best: { ...meta.best },
    stage: meta.progress.selected,
    progress: { ...meta.progress },
    stages: LEVEL_CAP,
    infinite: true,
    levels: arena ? { ...arena.levels } : {},
    elapsed: arena ? arena.time : 0,
    ads: {
      supported: !!ads.supported,
      available: !!ads.available,
      limited: !!ads.limited,
      groupId: ads.adGroupId,
      groups: { ...ads.groupIds },
      reviveOffered: !!pendingResult,
      reviveUsed: runReviveUsed,
      reviveVisible: !!(el.reviveAdBtn && !el.reviveAdBtn.hidden),
      freePullVisible: !!(el.adPull1 && !el.adPull1.hidden),
      goldOffered: !!(shownResult && shownResult.claimed && !shownResult.goldDoubled),
      goldDoubled: !!shownResult?.goldDoubled,
      goldVisible: !!(el.goldAdBtn && !el.goldAdBtn.hidden),
      goldBonus: shownResult?.goldBonus || 0,
      lastOutcome: ads.lastOutcome ? { ...ads.lastOutcome } : null,
    },
  }),
  startBattle,
  leaveBattle,
  setTab,
  pull,
  queue: (ids) => {
    forcedEggs = [...ids];
  },
  openHatch,
  hatchCurrent,
  closeHatch,
  equipDragon,
  openDetail,
  closeDetail,
  buyUpgrade: (id, dragonId) => {
    const target = meta.findDragon(dragonId) || currentUpgradeTarget();
    const ok = target ? meta.buyPerm(id, target.id) : false;
    if (ok) {
      updateWallet();
      renderUpgrades();
      renderHome();
    }
    return ok;
  },
  /** Pick which dragon the 강화 tab edits (also selectable from the UI). */
  setUpgradeTarget: (id) => {
    upgradeTargetId = id;
    if (tab === 'upgrade') renderUpgrades();
    return upgradeTargetId;
  },
  pickLevelUp,
  // deterministic hooks for the automated run
  dev: {
    // simulate the Toss capsule frame in a plain browser (screenshots/tests)
    setTossFrame: (on) => {
      const root = document.documentElement;
      root.classList.toggle('in-toss', !!on);
      root.style.setProperty('--capsule-top', on ? '52px' : '0px');
      return true;
    },
    setTimeScale: (v) => {
      if (arena) arena.timeScale = v;
    },
    /** Pin the render resolution (benchmarks, or forcing a low-end profile). */
    setAdaptive: (on) => {
      if (!arena) return false;
      arena.adaptive = !!on;
      if (!on) {
        arena.dpr = arena.dprMax;
        arena.renderer.setPixelRatio(arena.dpr);
        arena.resize();
      }
      return arena.adaptive;
    },
    setTime: (t) => {
      if (arena) arena.time = t;
    },
    spawnEnemyAt: (type, x, z) => {
      if (!arena) return null;
      const e = arena.spawnEnemy(type);
      if (e) {
        e.x = arena.hero.x + (x || 2);
        e.z = arena.hero.z + (z || 0);
      }
      return !!e;
    },
    hatch: (eggId) => {
      const d = meta.addDragon(hatchDragon(eggId || 'white'));
      updateWallet();
      renderDex();
      return d.id;
    },
    spawnBoss: (kind, x, z) => {
      if (!arena) return false;
      arena.spawnBoss(kind || 'goblin-king', x === undefined ? {} : { x, z });
      return true;
    },
    bossInfo: () =>
      arena
        ? arena.bosses.map((b) => ({
            kind: b.kind,
            name: b.name,
            hp: b.hp,
            maxHp: b.maxHp,
            x: b.x,
            z: b.z,
            state: b.state,
            move: b.move ? b.move.id : null,
            pose: b.pose,
            alive: b.alive,
          }))
        : [],
    forceBossMove: (id) => {
      if (!arena) return false;
      const b = arena.bosses.find((x) => x.alive);
      if (!b) return false;
      b.cds = {};
      arena.startBossMove(b, 1, id);
      return b.move ? b.move.id : null;
    },
    forceBossMoveAll: (id) => {
      if (!arena) return false;
      for (const b of arena.bosses) {
        if (!b.alive) continue;
        b.cds = {};
        arena.startBossMove(b, 1, id);
      }
      return true;
    },
    selectStage: (n) => {
      const ok = meta.selectStage(n);
      if (ok) {
        renderStages();
        updateCta();
      }
      return ok;
    },
    clearStage: (n) => {
      const unlocked = meta.completeStage(n);
      renderStages();
      updateCta();
      return unlocked;
    },
    stageInfo: (n) => {
      const st = stageDef(n || meta.progress.selected);
      return {
        n: st.n,
        name: st.name,
        theme: st.theme.ko,
        dungeon: st.dungeon,
        duration: st.duration,
        waveCount: st.waveCount,
        bossTimes: st.bossTimes,
        bossKinds: st.bossPlan.map((p) => p.kind),
        bossKind: st.bossKind,
        bossCycle: st.bossCycle,
        bossScale: st.bossScale,
        bossCycleLabel: st.bossCycleLabel,
        bossHpMul: st.bossHpMul,
        pool: st.pool.map(([t, w]) => [t, Math.round(w * 100) / 100]),
        maxEnemies: st.maxEnemies,
        batch: st.batch,
        hpMul: st.hpMul,
        dmgMul: st.dmgMul,
        bossDmgMul: st.bossDmgMul,
        goldMul: st.goldMul,
      };
    },
    /** Ten-boss catalog with each boss's three moves, for tests/screenshots. */
    dungeonList: () =>
      BIOMES.map((b, i) => ({
        id: b.id,
        ko: b.ko,
        short: b.short,
        badge: b.badge,
        gate: i * BIOME_SPAN + 1,
        bosses: b.bosses,
        mobs: b.mobs.map((m) => m[0]),
        unlocked: meta.stageUnlocked(i * BIOME_SPAN + 1),
      })),
    preloadBoss: (kind) => (arena ? loadBossAsset(kind).then(() => !!bossAsset(kind)) : Promise.resolve(false)),
    bossCatalog: () =>
      BOSS_KINDS.map((kind, index) => ({
        index,
        kind,
        name: BOSS_LABEL[kind],
        moves: movesFor(kind).map((m) => ({ id: m.id, name: m.name, effect: m.effect, shape: m.shape })),
      })),
    /** Force a boss's size multiplier (screenshots: 1× vs 1.5× comparison). */
    spawnBossScaled: (kind, scaleMul, x, z) => {
      if (!arena) return false;
      arena.spawnBoss(kind, { x, z, scaleMul });
      return true;
    },
    hazardInfo: () =>
      arena
        ? {
            zones: arena.zones.length,
            shockwaves: arena.shockwaves.length,
            lasers: arena.lasers.length,
            pulls: arena.pulls.length,
            chains: arena.chains.length,
            strikes: arena.strikes.length,
            bullets: arena.bullets.length,
          }
        : null,
    /** Measure the floor tile's wrap edges against an interior baseline. */
    seamStats: () => {
      if (!arena) return null;
      const mat = arena.terrain.floor.material;
      const map = mat.map;
      const img = map.image;
      const w = img.width;
      const h = img.height;
      const cv = document.createElement('canvas');
      cv.width = w;
      cv.height = h;
      const cx = cv.getContext('2d');
      cx.drawImage(img, 0, 0);
      const px = cx.getImageData(0, 0, w, h).data;
      const colDiff = (x1, x2) => {
        let sum = 0;
        for (let y = 0; y < h; y++) {
          const a = (y * w + x1) * 4;
          const b = (y * w + x2) * 4;
          sum += Math.abs(px[a] - px[b]) + Math.abs(px[a + 1] - px[b + 1]) + Math.abs(px[a + 2] - px[b + 2]);
        }
        return sum / (h * 3);
      };
      const nrm = mat.normalMap;
      let normalEdge = null;
      if (nrm && nrm.image && nrm.image.data) {
        const nw = nrm.image.width;
        const nd = nrm.image.data;
        const nDiff = (x1, x2) => {
          let sum = 0;
          for (let y = 0; y < nw; y++) {
            const a = (y * nw + x1) * 4;
            const b = (y * nw + x2) * 4;
            sum += Math.abs(nd[a] - nd[b]) + Math.abs(nd[a + 1] - nd[b + 1]);
          }
          return sum / (nw * 2);
        };
        normalEdge = { edge: nDiff(0, nw - 1), inner: nDiff(nw >> 1, (nw >> 1) + 1) };
      }
      return {
        width: w,
        edge: colDiff(0, w - 1),
        inner: colDiff(w >> 1, (w >> 1) + 1),
        rowEdge: (() => {
          let sum = 0;
          for (let x = 0; x < w; x++) {
            const a = x * 4;
            const b = ((h - 1) * w + x) * 4;
            sum += Math.abs(px[a] - px[b]) + Math.abs(px[a + 1] - px[b + 1]) + Math.abs(px[a + 2] - px[b + 2]);
          }
          return sum / (w * 3);
        })(),
        normal: normalEdge,
      };
    },
    damageHero: (n) => {
      if (arena) arena.damageHero(n);
    },
    setHp: (n) => {
      if (arena) arena.hp = n;
    },
    grantXp: (n) => {
      if (arena) arena.addXp(n);
    },
    killBoss: (kind) => {
      if (!arena) return false;
      const list = kind ? arena.bosses.filter((b) => b.kind === kind) : [...arena.bosses];
      for (const b of list) arena.hitEnemy(b, 1e12, {});
      return true;
    },
    /** Fire the element skill right now (screenshots / effect tests). */
    castSkillNow: () => {
      if (!arena) return false;
      arena.castSkill();
      return true;
    },
    setSkillLevel: (n) => (arena ? arena.setSkillLevel(n) : 0),
    setEvolved: (on = true) => (arena ? arena.setEvolved(on) : false),
    stepSkillFx: (sec) => (arena ? arena.stepSkillFx(sec) : false),
    resumeBattle: () => {
      if (arena) {
        arena.paused = false;
        arena.last = performance.now();
      }
      return true;
    },
    skillFx: () => (arena?.skillfx ? arena.skillfx.info() : null),
    skillInfo: () =>
      arena
        ? {
            name: arena.stats.skillName,
            kind: arena.stats.skill.kind,
            level: arena.stats.skillLevel,
            mult: arena.stats.skillMult,
            radius: arena.stats.skill.radius * arena.stats.skillRadius,
            cd: arena.stats.skill.cd * arena.stats.skillCd,
            jumps: arena.stats.skillJumps,
          }
        : null,
    finish: (win) => {
      if (arena) arena.finish(!!win, 'dev');
    },
    reviveNow: () => applyRevive(),
    adPull: () => adPull(),
    goldNow: () => applyGoldDouble(),
    /** Mount the Toss-only rewarded-ad buttons in a plain browser (tests). */
    mountAdUi: () => ensureAdUi(),
    doubleGoldWithAd: () => doubleGoldWithAd(),
    addGold: (n) => {
      meta.addGold(n);
      updateWallet();
    },
    addGems: (n) => {
      meta.addGems(n);
      updateWallet();
    },
    resetSave: () => {
      meta.reset();
      updateWallet();
      renderHome();
      renderDex();
      renderUpgrades();
    },
    auraStats,
    statsApi: { computeStats },
    /** One dragon's own growth snapshot (tests/screenshots). */
    dragonGrowth: (id) => {
      const d = meta.findDragon(id || meta.activeId);
      if (!d) return null;
      const g = dragonLevelInfo(d);
      return {
        id: d.id,
        level: g.level,
        xp: g.xp,
        into: g.into,
        need: g.need,
        pct: g.pct,
        upgrades: meta.upgradeTotal(d.id),
        perms: permSnapshot(d.id),
        levelMul: levelStatMul(g.level),
      };
    },
    /** Battle XP straight onto one dragon (tests/screenshots). */
    addDragonXp: (id, n) => {
      const d = meta.findDragon(id || meta.activeId);
      if (!d) return null;
      const out = addDragonXp(d, n);
      meta.save();
      renderHome();
      if (tab === 'upgrade') renderUpgrades();
      return out;
    },
    partCount: DRAGON_LAYERS.reduce((s, l) => s + l.parts.length, 0),
    elements: Object.keys(ELEMENTS),
    elementMeta: (el) => ELEMENTS[el],
    signatureTrait,
    dragonElement: (id) => {
      const d = meta.findDragon(id || meta.activeId);
      return d ? dragonElement(d) : null;
    },
  },
};

preload.then(() => {
  window.__dragonSurvivor.ready = true;
  el.app.classList.add('ready');
});
