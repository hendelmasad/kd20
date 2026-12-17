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

/* -------------------------------------------- */
/*  Depth Training & Mastery (core rules v0.49) */
/* -------------------------------------------- */

/*
 * The one Specialization Die ladder: d6 (owning the feat) -> d8 -> d10 by Depth
 * Training (20 XP a rung) -> d12 by Mastery (30 XP). A die-granting feat stores
 * its current rung in `system.specDieSize`.
 */
export const SPEC_DIE_SIZES = ["d6", "d8", "d10", "d12"];

/**
 * The feat sheet's Specialization Die dropdown. Every size stays selectable (an
 * NPC may be statted straight to d12); terse labels nudge a PC up one rung at a
 * time — "d8 · next step", "d10 · skips 1". Costs live in the hint under it.
 * @param {string} current   The feat's stored specDieSize.
 * @returns {{value: string, label: string, selected: boolean}[]}
 */
export function specDieOptions(current) {
  const at = Math.max(SPEC_DIE_SIZES.indexOf(current), 0);
  return SPEC_DIE_SIZES.map((value, i) => {
    let label = value;
    if ( i === at ) label = `${value} · current`;
    else if ( i === at + 1 ) label = `${value} · next step`;
    else if ( i > at + 1 ) label = `${value} · skips ${i - at - 1}`;
    return { value, label, selected: i === at };
  });
}

/* -------------------------------------------- */
/*  Active feats (core rules v0.47)             */
/* -------------------------------------------- */

/*
 * Core rules v0.47, "The Anatomy of an Active Feat": a feat that DOES something
 * when invoked is five slots — Trigger · Roll · Opposed by · Payload ·
 * Escalation. The Feat model carries one field per slot and a single resolver
 * reads them, so no feat ever needs code of its own. Nothing here is PC-only:
 * the same slots will author threat abilities later.
 */

/** Slot 2, Roll: checked (d20 vs. slot 3) or unchecked (no d20, no tier). */
export const FEAT_ROLL_MODES = {
  checked: "Checked (d20 + stat)",
  unchecked: "Unchecked (no d20)"
};

/**
 * Slot 3, Opposed by — the closed set. A checked feat uses one of the first
 * four; an unchecked feat is always "self".
 */
export const FEAT_DEFENSES = {
  ac: "AC (an attack)",
  save: "A named Save (target resists)",
  opposed: "Opposed capability (both roll)",
  dc: "A static DC",
  self: "Nothing / self"
};

/** The Opposed-by choices offered to a checked feat. */
export const FEAT_CHECKED_DEFENSES = Object.fromEntries(
  Object.entries(FEAT_DEFENSES).filter(([key]) => key !== "self")
);

/** Unchecked slot 2: the optional amount-die for "how much". */
export const FEAT_AMOUNT_DICE = {
  "": "(none — flat amount)",
  actionDie: "Spent Action Die (d6)",
  ...DIE_CHOICES
};

/** Slot 4, Payload: single target, or every actor in an area (no Precision Die). */
export const FEAT_SCOPES = {
  single: "Single target",
  area: "Area (no Precision Die)"
};

/** Slot 4: how the payload parts combine — all of them, or a choice between them. */
export const FEAT_PAYLOAD_COMBINE = {
  and: "All of them (and)",
  or: "One of them (or)"
};

/** Slot 4, damage: from the feat's own die, or from a weapon it rides on (Smite). */
export const FEAT_DAMAGE_SOURCES = {
  feat: "This feat's die",
  weapon: "A weapon (chosen on use)"
};

/** Slot 4, a State: which of the Two Levers it pulls (core rules, States). */
export const STATE_LEVERS = {
  "": "(no State)",
  modifier: "Modifier (a ± Ladder value)",
  permission: "Permission (can't / must / may)",
  both: "Both levers"
};

/** Slot 5, Escalation: the effect axes (core rules, Effect Escalation). */
export const ESCALATION_AXES = {
  "": "(none)",
  magnitude: "Magnitude (−1 → −3 → −5)",
  severity: "Severity (Modifier → Permission)",
  duration: "Duration (round → scene → extended)",
  scope: "Scope (one target → more)"
};
