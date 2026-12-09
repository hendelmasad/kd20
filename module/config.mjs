/**
 * Shared KD20 constants.
 *
 * Defined in one place so the data models, the sheets and the templates can
 * never disagree about what the six Statistics are called or which dice exist.
 */

/** Spec section 2: the six Statistics, in display order. */
export const STAT_KEYS = ["str", "dex", "con", "int", "wis", "cha"];

/** Full names for the six Statistics. */
export const STAT_LABELS = {
  str: "Strength",
  dex: "Dexterity",
  con: "Constitution",
  int: "Intelligence",
  wis: "Wisdom",
  cha: "Charisma"
};

/** Dice a weapon's damage or precision die may use (spec section 4c). */
export const DIE_CHOICES = {
  d4: "d4",
  d6: "d6",
  d8: "d8",
  d10: "d10",
  d12: "d12"
};

/* -------------------------------------------- */
/*  Damage dice expressions (v0.9.0)            */
/* -------------------------------------------- */

/**
 * A weapon's damage is a dice expression: dice terms ("2d8", or a bare "d6"
 * meaning one die) and flat numbers, joined by + or -. E.g. "d6", "2d8",
 * "1d10+1d6", "3d6+2". The damage stat bonus is added on top when rolled.
 */
const DAMAGE_TERM = String.raw`(?:\d*d\d+|\d+)`;
const DAMAGE_DICE_PATTERN = new RegExp(`^${DAMAGE_TERM}(?:[+-]${DAMAGE_TERM})*$`);

/**
 * Lower-case and drop the spaces around + and -: " 2D8 + 1d6 " -> "2d8+1d6".
 * Other spaces are kept, so "2d8 4" stays invalid rather than becoming "2d84".
 */
export function normalizeDamageDice(input) {
  return String(input ?? "").trim().toLowerCase().replace(/\s*([+-])\s*/g, "$1");
}

/**
 * Is this a damage expression KD20 can roll? Needs at least one die; dice
 * counts 1-100, faces 2-100.
 * @param {string} input
 * @returns {boolean}
 */
export function isValidDamageDice(input) {
  const expr = normalizeDamageDice(input);
  if ( !DAMAGE_DICE_PATTERN.test(expr) ) return false;
  const dice = [...expr.matchAll(/(\d*)d(\d+)/g)];
  if ( !dice.length ) return false;
  return dice.every(([, count, faces]) => {
    const n = count === "" ? 1 : Number(count);
    return (n >= 1) && (n <= 100) && (Number(faces) >= 2) && (Number(faces) <= 100);
  });
}

/**
 * The Foundry Roll formula for a damage expression. A bare die gets an explicit
 * count, so a stored "d6" still rolls exactly "1d6".
 * @param {string} input
 * @returns {string}
 */
export function damageFormula(input) {
  return normalizeDamageDice(input).replace(/(^|[+-])d/g, "$11d");
}

/**
 * The largest single die in a damage expression ("1d10+1d6" -> "d10"). Used as
 * the Precision Die when none is set, since the Precision Die is always ONE die.
 * @param {string} input
 * @returns {string|null}
 */
export function largestDamageDie(input) {
  const faces = [...normalizeDamageDice(input).matchAll(/\d*d(\d+)/g)].map(m => Number(m[1]));
  return faces.length ? `d${Math.max(...faces)}` : null;
}

/** Spec section 4b: feat categories. v1 only stores these. */
export const FEAT_TYPES = {
  cluster: "Cluster",
  master: "Master",
  resist: "Resist"
};

/**
 * Core rules v0.45: the seven rolled Saves, in display order. Each is named for
 * the ACT of resisting and fixed to one Statistic; Charisma owns two (Be Brave
 * resists a forced feeling, Iron Will a forced action). So there is no longer
 * one Save per stat: always loop over SAVE_KEYS, never over STAT_KEYS.
 *
 * Each Save rolls 1d20 + its stat + the primary gateway's profile step (+ one
 * Specialization Die when trained). Never show a key to a player; use SAVE_LABELS.
 */
export const SAVE_KEYS = ["standFirm", "evade", "endure", "clearMind", "seeThrough", "beBrave", "ironWill"];

/** The Statistic each Save is rolled on. */
export const SAVE_STATS = {
  standFirm: "str",
  evade: "dex",
  endure: "con",
  clearMind: "int",
  seeThrough: "wis",
  beBrave: "cha",
  ironWill: "cha"
};

/** Display names for the seven Saves (core rules v0.45). */
export const SAVE_LABELS = {
  standFirm: "Stand Firm",
  evade: "Evade",
  endure: "Endure",
  clearMind: "Clear Mind",
  seeThrough: "See Through",
  beBrave: "Be Brave",
  ironWill: "Iron Will"
};

/**
 * What each Save is the default for (core rules v0.45, Defenses table). The
 * mental grid: altered thoughts -> Clear Mind, fooled senses -> See Through,
 * forced feeling -> Be Brave, forced action -> Iron Will.
 */
export const SAVE_COVERAGE = {
  standFirm: "Shove, grapple, trip, forced movement, being knocked down.",
  evade: "Blasts, areas, traps, falling objects.",
  endure: "Poison, disease, exhaustion, pain.",
  clearMind: "Altered thoughts: telepathy, memory tampering, confusion, implanted belief.",
  seeThrough: "Fooled senses: illusion, deception, sensing wrongness.",
  beBrave: "Forced feeling: fear, intimidation, panic, terror, being cowed.",
  ironWill: "Forced action: domination, compulsion, charm, possession, being commanded."
};

/**
 * Armour item categories (core rules v0.39). The AC feats are gated on the
 * category of the equipped (non-shield) armour: Armour Training needs medium or
 * heavy, Unarmored Defense needs light or nothing equipped. A character with no
 * armour equipped is category "none", which is never an item choice.
 */
export const ARMOUR_CATEGORIES = {
  light: "Light",
  medium: "Medium",
  heavy: "Heavy"
};

/** Core rules v0.39: Armour Training may be taken up to twice, max +2 AC. */
export const ARMOUR_TRAINING_MAX = 2;

/**
 * Feats the character sheet acts on (core rules v0.39/v0.45). Every other feat
 * is descriptive, the blank choice. A feat item opts in by setting
 * `system.mechanic.kind` to one of these keys. Trained Save (v0.45, replacing
 * Hardened Save) adds no number: it marks a Save as trained, so its roll dialog
 * starts with a d6 Specialization Die picked.
 */
export const FEAT_MECHANICS = {
  "": "None (descriptive only)",
  trainedSave: "Trained Save",
  armourTraining: "Armour Training",
  unarmoredDefense: "Unarmored Defense"
};
