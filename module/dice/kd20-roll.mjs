/**
 * The KD20 core roll — Implementation Spec sections 1, 5 and 6.
 *
 * Every check has the same shape:
 *
 *   total = 1d20 + stat bonus + [one Specialization Die, if a feat applies]
 *                             + [a situational GM modifier, if any]
 *                             + [any Action Dice (Nd6) spent]
 *
 * The Specialization Die is a d6; d8/d10 by Depth Training, d12 by Mastery (v0.49).
 * Whatever its size it is ONE die, stored as its numeric result.
 *
 * The outcome tier comes from the MARGIN against a target, never from the d20
 * face. No die face is special: there is no natural-20 auto-success and, as of
 * core rules v0.31, no natural-1 auto-fail. The Hard Choice is offered on a
 * decisive failure — a margin of -10 or worse — not on any particular face.
 *
 * -------------------------------------------------------------------------
 * How a roll is stored
 * -------------------------------------------------------------------------
 * Rather than re-parsing dice formulas later, each chat card carries a small
 * plain-object "state" in its message flags. Action Dice spending reads that
 * state, adds to it, and posts a fresh card. This keeps re-posting exact: the
 * original d20 is never re-rolled.
 */

import { STAT_LABELS, SAVE_LABELS, SPEC_DIE_SIZES, damageFormula } from "../config.mjs";

/** The flag namespace used on our chat messages. */
export const FLAG_SCOPE = "kd20";

/** Spec section 1: the outcome tiers. */
export const TIERS = {
  fail: { key: "fail", label: "Fail" },
  success: { key: "success", label: "Success" },
  decisive: { key: "decisive", label: "Decisive" },
  supreme: { key: "supreme", label: "Supreme" }
};

/* -------------------------------------------- */
/*  Pure logic (no Foundry calls — unit tested) */
/* -------------------------------------------- */

/**
 * Sum a roll state into its current total.
 * @param {object} state
 * @returns {number}
 */
export function computeTotal(state) {
  const actionDice = (state.actionDice ?? []).reduce((sum, face) => sum + face, 0);
  // profileBonus (v0.34) exists only on Save rolls; modifier (v0.9.0) is the
  // GM's situational ±. Older cards lack them.
  return state.d20 + state.statBonus + (state.profileBonus ?? 0)
    + (state.specDie ?? 0) + (state.modifier ?? 0) + actionDice;
}

/**
 * The margin at or below which a failure is a "decisive failure" and offers the
 * Hard Choice. Core rules v0.31.
 */
export const HARD_CHOICE_MARGIN = -10;

/**
 * Core rules v0.31 — read the margin and produce the outcome tier.
 *
 * The margin is the SOLE arbiter. No d20 face is special: there is no
 * natural-20 auto-success and, as of v0.31, no natural-1 auto-fail either. A 1
 * is simply the lowest face the die can show.
 *
 * The Hard Choice is now a property of *how badly* the roll missed — a margin of
 * -10 or worse — rather than of any particular die face. Because it depends only
 * on the margin, spending Action Dice can lift a roll back out of that band, the
 * same way spending can reach any higher tier.
 *
 * @param {object} options
 * @param {number} options.total            The full roll total.
 * @param {number|null} options.target       The DC or opposed total, if known.
 * @returns {{tier: object|null, margin: number|null, hardChoice: boolean, isHit: boolean}}
 */
export function resolveOutcome({ total, target }) {
  const hasTarget = (target !== null) && (target !== undefined) && Number.isFinite(target);

  // Without a target there is no margin, and so no tier to report — just the total.
  if ( !hasTarget ) return { tier: null, margin: null, hardChoice: false, isHit: false };

  const margin = total - target;

  if ( margin < 0 ) {
    return {
      tier: TIERS.fail,
      margin,
      // A decisive failure: missed by 10 or more.
      hardChoice: margin <= HARD_CHOICE_MARGIN,
      isHit: false
    };
  }
  if ( margin < 10 ) return { tier: TIERS.success, margin, hardChoice: false, isHit: true };
  if ( margin < 20 ) return { tier: TIERS.decisive, margin, hardChoice: false, isHit: true };
  return { tier: TIERS.supreme, margin, hardChoice: false, isHit: true };
}

/**
 * Does this outcome earn a Precision Die? Spec section 5: Decisive and Supreme
 * both add exactly ONE Precision Die — Supreme does not double it.
 * @param {object|null} tier
 * @returns {boolean}
 */
export function earnsPrecisionDie(tier) {
  return (tier === TIERS.decisive) || (tier === TIERS.supreme);
}

/* -------------------------------------------- */
/*  Targets (pure — unit tested)                */
/* -------------------------------------------- */

/**
 * Card elements carrying this attribute reveal a target's AC — the AC itself,
 * the margin, or the "missed by" figure. They are removed for players when the
 * "Show target AC to players" setting is off. A secret element must be a
 * <span> with no <span> nested inside it.
 */
export const SECRET_ATTRIBUTE = "data-kd20-secret";

/**
 * Parse a DC typed into a dialog. Blank or non-numeric means "no target".
 * @param {*} input
 * @returns {number|null}
 */
export function parseTarget(input) {
  const raw = String(input ?? "").trim();
  if ( raw === "" ) return null;
  const n = Number(raw);
  return Number.isFinite(n) ? n : null;
}

/**
 * Read a KD20 actor's AC.
 * @param {Actor|null|undefined} actor
 * @returns {number|null}   null if the actor has no KD20 AC.
 */
export function readTargetAc(actor) {
  const ac = actor?.system?.ac;
  return Number.isFinite(ac) ? ac : null;
}

/**
 * Describe targeted tokens as plain objects for the roll state.
 * @param {Iterable<Token>} tokens   Usually game.user.targets.
 * @returns {Array<{name: string, tokenUuid: string|null, ac: number|null}>}
 */
export function describeTargets(tokens) {
  return Array.from(tokens ?? [], token => ({
    name: token.name ?? token.document?.name ?? "Unknown",
    tokenUuid: token.document?.uuid ?? null,
    ac: readTargetAc(token.actor)
  }));
}

/**
 * Turn the targeted tokens plus what was typed into the dialog into the target
 * fields of an attack's roll state.
 *
 *  - No target: the typed DC, as before.
 *  - One target: the typed value. If the AC was hidden from this user, a blank
 *    field means "use the target's AC".
 *  - Several targets: one roll, resolved against each target's AC separately.
 *
 * @param {object} options
 * @param {object[]} options.targets     From describeTargets().
 * @param {*} options.input              The raw DC field value.
 * @param {boolean} options.revealAc     Whether this user was shown the AC.
 * @returns {{target: number|null, targetName: string|null, targetFromToken: boolean, targets: object[]}}
 */
export function resolveAttackTarget({ targets = [], input = null, revealAc = true }) {
  const typed = parseTarget(input);

  if ( targets.length > 1 ) {
    return { target: null, targetName: null, targetFromToken: true, targets };
  }

  if ( targets.length === 1 ) {
    const [only] = targets;
    if ( only.ac === null ) {
      return { target: typed, targetName: only.name, targetFromToken: false, targets: [] };
    }
    // A hidden AC with a blank field: use the token's AC behind the scenes.
    if ( (typed === null) && !revealAc ) {
      return { target: only.ac, targetName: only.name, targetFromToken: true, targets: [] };
    }
    // A shown, pre-filled AC that was cleared: the user chose to roll with no target.
    if ( typed === null ) return { target: null, targetName: null, targetFromToken: false, targets: [] };
    return { target: typed, targetName: only.name, targetFromToken: typed === only.ac, targets: [] };
  }

  return { target: typed, targetName: null, targetFromToken: false, targets: [] };
}

/** Does this state resolve against several targets at once? */
function isMultiTarget(state) {
  return (state.targets?.length ?? 0) > 1;
}

/**
 * The outcome that decides what damage to roll. With several targets, damage is
 * rolled once if the attack hits ANY of them, and the Precision Die once if ANY
 * is Decisive or better — that is, the outcome against the lowest known AC. Each
 * target's own damage total is worked out on the card.
 * @param {object} state
 * @returns {object}   As resolveOutcome().
 */
export function damageOutcome(state) {
  const total = computeTotal(state);
  if ( !isMultiTarget(state) ) return resolveOutcome({ total, target: state.target });
  const known = state.targets.map(t => t.ac).filter(Number.isFinite);
  return resolveOutcome({ total, target: known.length ? Math.min(...known) : null });
}

/**
 * Is this actor carrying the KD20 Character data the roll code reads?
 * @param {Actor|null|undefined} actor
 * @returns {boolean}
 */
export function hasKD20Data(actor) {
  return Boolean(actor?.system?.stats && actor.system.actionDice);
}

/* -------------------------------------------- */
/*  Rolling                                     */
/* -------------------------------------------- */

/** Roll a single die and return its face. */
async function rollDie(formula) {
  const roll = await new Roll(formula).evaluate();
  return { roll, total: roll.total };
}

/** Specialization Die sizes — the Depth Training / Mastery ladder (defined in config.mjs). */
export { SPEC_DIE_SIZES };

/**
 * Roll the Specialization Die, if one was picked. One die only, whatever its size.
 * @param {string} specDieSize   "" for none, else one of SPEC_DIE_SIZES.
 * @param {Roll[]} rolls         Accumulator for rolls to attach to the message.
 * @returns {Promise<number|null>}  The face, or null for no die.
 */
async function rollSpecDie(specDieSize, rolls) {
  if ( !specDieSize ) return null;
  if ( !SPEC_DIE_SIZES.includes(specDieSize) ) throw new Error(`KD20 | Unknown Specialization Die "${specDieSize}"`);
  const die = await rollDie(`1${specDieSize}`);
  rolls.push(die.roll);
  return die.total;
}

/**
 * Read the GM modifier typed into a dialog. Blank or non-numeric means 0.
 * @param {*} input
 * @returns {number}
 */
export function parseModifier(input) {
  const n = Math.round(Number(String(input ?? "").trim() || 0));
  return Number.isFinite(n) ? n : 0;
}

/**
 * Roll a basic stat check and post it to chat. Spec section 1.
 * @param {object} options
 * @param {Actor} options.actor
 * @param {string} options.statKey            One of str/dex/con/int/wis/cha.
 * @param {number|null} options.target         The DC, or null for no target.
 * @param {string} [options.specDieSize]      "" for none, or d6/d8/d10/d12.
 * @param {number} [options.modifier]         A situational GM ±, added to the total.
 */
export async function rollCheck({ actor, statKey, target = null, specDieSize = "", modifier = 0 }) {
  if ( !requireKD20Data(actor) ) return;
  const statBonus = actor.system.stats[statKey].bonus;
  const rolls = [];

  const d20 = await rollDie("1d20");
  rolls.push(d20.roll);

  const specDie = await rollSpecDie(specDieSize, rolls);

  const state = {
    version: 1,
    kind: "check",
    label: `${STAT_LABELS[statKey]} Check`,
    actorUuid: actor.uuid,
    statKey,
    statBonus,
    d20: d20.total,
    specDie,
    specDieSize: specDieSize || null,
    modifier,
    actionDice: [],
    target,
    damage: null,
    superseded: false
  };

  return postRollCard({ actor, state, rolls });
}

/**
 * Roll one of the seven Saves and post it to chat. Core rules v0.34/v0.45.
 *
 * Exactly a stat check with one more term, the gateway profile step, so it
 * shares the chat card, the Action Dice button and the margin ladder. A trained
 * Save (v0.45) adds its Specialization Die like any other roll. The target
 * is usually the attacker's total (a Save is a contest); a tie is a Success, so
 * the defense holds.
 *
 * Rolled from the sheet, the attacker's total is typed in. Forced by an active
 * feat (core rules v0.47), rollContest() rolls it with the caster's total as
 * the target and a `contest` describing what failing costs.
 *
 * @param {object} options
 * @param {Actor} options.actor
 * @param {string} options.saveKey            One of SAVE_KEYS.
 * @param {number|null} options.target         The attacker's total or DC, or null.
 * @param {string} [options.specDieSize]      "" for none, or d6/d8/d10/d12.
 * @param {number} [options.modifier]         A situational GM ±, added to the total.
 * @param {object|null} [options.contest]     Set by rollContest(); see contestContext().
 */
export async function rollSave({ actor, saveKey, target = null, specDieSize = "", modifier = 0, contest = null }) {
  if ( !requireKD20Data(actor) ) return;
  const save = actor.system.saves[saveKey];
  const rolls = [];

  const d20 = await rollDie("1d20");
  rolls.push(d20.roll);

  const specDie = await rollSpecDie(specDieSize, rolls);

  const state = {
    version: 1,
    kind: "save",
    // The card title reads "Stand Firm Save"; the sheet row is just "Stand Firm".
    label: contest ? `${SAVE_LABELS[saveKey]} Save vs. ${contest.featName}` : `${SAVE_LABELS[saveKey]} Save`,
    // Core rules v0.47: a Save forced by an active feat carries what failing
    // costs, so the card (and any re-post after Action Dice) can say so.
    contest,
    actorUuid: actor.uuid,
    saveKey,
    statKey: save.stat,
    statBonus: save.statBonus,
    profileBonus: save.profile,
    profileLabel: actor.system.gatewayName ?? "Gateway",
    d20: d20.total,
    specDie,
    specDieSize: specDieSize || null,
    modifier,
    actionDice: [],
    target,
    damage: null,
    superseded: false
  };

  return postRollCard({ actor, state, rolls });
}

/**
 * Roll a weapon attack, and its damage if it hits. Spec section 5.
 * @param {object} options
 * @param {Actor} options.actor
 * @param {Item} options.weapon
 * @param {number|null} options.target          The target's AC.
 * @param {string} [options.specDieSize]       "" for none, or d6/d8/d10/d12.
 * @param {number} [options.modifier]          A situational GM ±, added to the total.
 * @param {string|null} [options.targetName]     The single targeted token's name.
 * @param {boolean} [options.targetFromToken]    The AC came from a token, so it is
 *                                               secret if the setting hides it.
 * @param {object[]} [options.targets]           Two or more targets, from describeTargets().
 */
export async function rollAttack({ actor, weapon, ...options }) {
  if ( !requireKD20Data(actor) ) return;
  const damageStat = weapon.system.damageStat;
  return rollAttackFrom({
    actor,
    label: `${weapon.name} Attack`,
    source: { weaponUuid: weapon.uuid },
    statKey: weapon.system.attackStat,
    damage: {
      die: weapon.system.damageDie,
      statKey: damageStat,
      statBonus: actor.system.stats[damageStat].bonus,
      precisionDie: weapon.system.effectivePrecisionDie
    },
    ...options
  });
}

/**
 * The attack roll itself, whatever supplies the damage: a weapon (rollAttack)
 * or an active feat opposed by AC (core rules v0.47 — Bolt, Smite). One d20,
 * resolved against one AC or against each targeted token's AC.
 *
 * @param {object} options
 * @param {Actor} options.actor
 * @param {string} options.label                The card title.
 * @param {object} options.source               Uuids recorded on the state ({weaponUuid} / {featUuid, ...}).
 * @param {string} options.statKey              The attack stat.
 * @param {object|null} options.damage          {die, statKey, statBonus, precisionDie, extraDie?};
 *                                              null for an attack that deals no damage.
 * @param {object|null} [options.feat]          An active feat's announcements (see featNotes in buildCardContext).
 * @param {boolean} [options.followUp]          Does a Decisive/Supreme earn a Follow-Up? Weapons: yes.
 * @param {number|null} [options.target]
 * @param {string} [options.specDieSize]
 * @param {number} [options.modifier]
 * @param {string|null} [options.targetName]
 * @param {boolean} [options.targetFromToken]
 * @param {object[]} [options.targets]
 */
export async function rollAttackFrom({ actor, label, source = {}, statKey, damage, feat = null, followUp = true,
  target = null, specDieSize = "", modifier = 0, targetName = null, targetFromToken = false, targets = [] }) {
  if ( !requireKD20Data(actor) ) return;
  const statBonus = actor.system.stats[statKey].bonus;
  const rolls = [];

  const d20 = await rollDie("1d20");
  rolls.push(d20.roll);

  const specDie = await rollSpecDie(specDieSize, rolls);

  const state = {
    version: 1,
    kind: "attack",
    label,
    actorUuid: actor.uuid,
    ...source,
    statKey,
    statBonus,
    d20: d20.total,
    specDie,
    specDieSize: specDieSize || null,
    modifier,
    actionDice: [],
    target,
    targetName,
    targetFromToken,
    targets,
    // Damage is rolled lazily — only on a hit, per spec section 5.
    damage: damage ? {
      die: damage.die,
      statKey: damage.statKey ?? null,
      statBonus: damage.statBonus ?? 0,
      // null = no Precision Die (an area feat, or none set).
      precisionDie: damage.precisionDie ?? null,
      // Wrath of the Unbroken Blade: a paid-for bonus die on any hit.
      extraDie: damage.extraDie ?? null,
      dieResult: null,
      precisionResult: null,
      extraResult: null
    } : null,
    followUpAllowed: followUp,
    feat,
    superseded: false
  };

  await ensureDamage(state, damageOutcome(state), rolls);

  return postRollCard({ actor, state, rolls });
}

/**
 * Core rules v0.47 — a checked active feat opposed by a named Save (the
 * asymmetric contest: Blast -> Evade, Rattled/Taunt -> Be Brave).
 *
 * The caster rolls once and a "cast" card shows the total. Damage, if any, is
 * rolled ONCE here and shared by every target that fails (its Precision Die,
 * for a single-target feat, too — it counts only where the caster beats the
 * Save by 10+). The caster may spend Action Dice on the cast card first, like
 * any roll; then its "Roll Saves" button (rollCastSaves) has each target roll
 * the named Save against the final total, on its own Save card: a tie holds
 * (ties favour the defender), and the defender may spend Action Dice on it.
 *
 * Track-agnostic: any actor with KD20 Saves can be a target or a caster.
 *
 * @param {object} options
 * @param {Actor} options.actor               The caster.
 * @param {string} options.label              The cast card's title.
 * @param {object} [options.source]           Uuids recorded on the state.
 * @param {string} options.statKey            The caster's roll stat.
 * @param {string} options.saveKey            The Save every target rolls.
 * @param {string} options.featName           Named on each Save card.
 * @param {object|null} options.damage        {die, statKey, statBonus, precisionDie} or null.
 * @param {object|null} [options.feat]        {payload, combine, decisive, supreme} announcements.
 * @param {Array<{name: string, tokenUuid: string|null, actor: Actor|null}>} [options.targets]
 * @param {string} [options.specDieSize]
 * @param {number} [options.modifier]
 */
export async function rollContest({ actor, label, source = {}, statKey, saveKey, featName, damage = null, feat = null,
  targets = [], specDieSize = "", modifier = 0 }) {
  if ( !requireKD20Data(actor) ) return;
  const rolls = [];

  const d20 = await rollDie("1d20");
  rolls.push(d20.roll);
  const specDie = await rollSpecDie(specDieSize, rolls);

  // Damage on a failed Save, rolled once for everyone.
  let rolledDamage = null;
  if ( damage ) {
    const dmg = await rollDie(damageFormula(damage.die));
    rolls.push(dmg.roll);
    let precisionResult = null;
    if ( damage.precisionDie ) {
      const prec = await rollDie(`1${damage.precisionDie}`);
      rolls.push(prec.roll);
      precisionResult = prec.total;
    }
    rolledDamage = {
      die: damage.die,
      statKey: damage.statKey ?? null,
      statBonus: damage.statBonus ?? 0,
      precisionDie: damage.precisionDie ?? null,
      dieResult: dmg.total,
      precisionResult
    };
  }

  const able = targets.filter(t => hasKD20Data(t.actor));
  const state = {
    version: 1,
    kind: "cast",
    label,
    actorUuid: actor.uuid,
    ...source,
    statKey,
    statBonus: actor.system.stats[statKey].bonus,
    d20: d20.total,
    specDie,
    specDieSize: specDieSize || null,
    modifier,
    actionDice: [],
    target: null,
    damage: rolledDamage,
    cast: {
      saveKey,
      saveLabel: SAVE_LABELS[saveKey],
      featName,
      casterName: actor.name,
      // Remembered at cast time, so the caster need not keep them targeted.
      targets: able.map(t => ({ name: t.name, tokenUuid: t.tokenUuid ?? null, actorUuid: t.actor.uuid })),
      byHand: targets.filter(t => !hasKD20Data(t.actor)).map(t => t.name)
    },
    feat,
    superseded: false
  };
  return postRollCard({ actor, state, rolls });
}

/**
 * The cast card's "Roll Saves" button: each remembered target rolls the named
 * Save against the caster's CURRENT total — after any Action Dice the caster
 * spent (each spend re-posts the card, so the newest card holds the final
 * total). Afterwards the cast card is closed: no more spending, no second roll.
 *
 * @param {ChatMessage} message   The newest cast card.
 */
export async function rollCastSaves(message) {
  const state = message.getFlag(FLAG_SCOPE, "state");
  if ( (state?.kind !== "cast") || message.getFlag(FLAG_SCOPE, "superseded")
    || message.getFlag(FLAG_SCOPE, "savesRolled") ) return;
  // Close the card first, so a double click cannot roll twice.
  await message.setFlag(FLAG_SCOPE, "savesRolled", true);

  const total = computeTotal(state);
  const c = state.cast;
  const contest = { featName: c.featName, casterName: c.casterName, damage: state.damage, ...(state.feat ?? {}) };
  for ( const t of c.targets ) {
    const token = t.tokenUuid ? await fromUuid(t.tokenUuid) : null;
    const target = token?.actor ?? await fromUuid(t.actorUuid);
    if ( !hasKD20Data(target) ) {
      ui.notifications.warn(`KD20 | ${t.name} can no longer be found; roll its ${c.saveLabel} Save by hand against ${total}.`);
      continue;
    }
    // A trained Save rolls its Trained Save feat's die at its trained rung.
    const specDieSize = target.system.saves?.[c.saveKey]?.specDieSize ?? "";
    await rollSave({ actor: target, saveKey: c.saveKey, target: total, specDieSize, contest });
  }
}

/**
 * What a contested Save's card says: does the defender hold, and if not, what
 * does failing cost? Pure, for the card and the tests.
 *
 * The caster's tier is read from the caster's side of the same margin (caster
 * total vs. the Save total): beating the Save by 10+ is the caster's Decisive,
 * by 20+ Supreme. A tie holds.
 *
 * @param {object} contest   state.contest.
 * @param {number} saveTotal
 * @param {number} casterTotal
 * @returns {object}
 */
export function contestContext(contest, saveTotal, casterTotal) {
  const held = saveTotal >= casterTotal;
  const caster = held ? null : resolveOutcome({ total: casterTotal, target: saveTotal }).tier;
  const lines = [];
  let damageTotal = null;
  if ( !held ) {
    const d = contest.damage;
    if ( d ) {
      const precision = earnsPrecisionDie(caster) ? (d.precisionResult ?? 0) : 0;
      damageTotal = d.dieResult + d.statBonus + precision;
      const parts = [`${d.die} ${d.dieResult}`];
      if ( d.statBonus ) parts.push(`${STAT_LABELS[d.statKey]} ${d.statBonus < 0 ? "−" : "+"}${Math.abs(d.statBonus)}`);
      if ( precision ) parts.push(`Precision ${d.precisionDie} ${precision}`);
      lines.push({ label: "Damage", text: `takes ${damageTotal} (${parts.join(", ")})` });
    }
    const payload = (contest.payload ?? []).join(contest.combine === "or" ? " — or — " : " · ");
    if ( payload ) lines.push({ label: "Effect", text: payload });
    const supreme = contest.supreme || (contest.decisive ? `${contest.decisive}, plus a rider (GM's call)` : "");
    if ( (caster === TIERS.decisive) && contest.decisive ) lines.push({ label: "Decisive", text: contest.decisive });
    if ( (caster === TIERS.supreme) && supreme ) lines.push({ label: "Supreme", text: supreme });
  }
  return {
    featName: contest.featName,
    casterName: contest.casterName,
    casterTotal,
    held,
    casterTier: caster,
    damageTotal,
    lines
  };
}

/**
 * Warn and return false if an actor lacks KD20 Character data.
 * @param {Actor} actor
 * @returns {boolean}
 */
function requireKD20Data(actor) {
  if ( hasKD20Data(actor) ) return true;
  ui.notifications.warn(`KD20 | ${actor?.name ?? "That actor"} has no KD20 character data to roll with.`);
  return false;
}

/**
 * Roll whatever damage this outcome now warrants, if it has not been rolled yet.
 *
 * Called both on the initial attack and again after Action Dice are spent. The
 * ruling in force: all paths to a tier are treated equally, so Action Dice that
 * push an attack up to Decisive DO earn the Precision Die.
 *
 * @param {object} state
 * @param {object} outcome
 * @param {Roll[]} rolls   Accumulator for rolls to attach to the message.
 */
async function ensureDamage(state, outcome, rolls) {
  if ( (state.kind !== "attack") || !state.damage || !outcome.isHit ) return;

  // Base damage, rolled the first time the attack lands. The stat bonus is added
  // on the card, on top of the dice.
  if ( state.damage.dieResult === null ) {
    // A dice expression ("2d8", "1d10+1d6"); a bare "d6" still rolls 1d6.
    const dmg = await rollDie(damageFormula(state.damage.die));
    rolls.push(dmg.roll);
    state.damage.dieResult = dmg.total;
  }

  // Wrath of the Unbroken Blade (v0.47 active feats): one paid-for bonus die on
  // any hit, in addition to any Precision Die. Older cards have no extraDie.
  if ( state.damage.extraDie && (state.damage.extraResult ?? null) === null ) {
    const extra = await rollDie(`1${state.damage.extraDie}`);
    rolls.push(extra.roll);
    state.damage.extraResult = extra.total;
  }

  // One Precision Die on Decisive or Supreme — never two, never doubled. An
  // area feat has none (precisionDie null): breadth trades the telling blow.
  if ( earnsPrecisionDie(outcome.tier) && state.damage.precisionDie && (state.damage.precisionResult === null) ) {
    const prec = await rollDie(`1${state.damage.precisionDie}`);
    rolls.push(prec.roll);
    state.damage.precisionResult = prec.total;
  }
}

/* -------------------------------------------- */
/*  Action Dice (spec section 6)                */
/* -------------------------------------------- */

/**
 * Spend N Action Dice on an existing roll: roll Nd6, add the sum to that roll's
 * total, decrement the pool, and post a fresh card with the recomputed tier.
 * @param {ChatMessage} message   The card being added to.
 * @param {number} count          How many dice to spend.
 */
export async function spendActionDice(message, count) {
  const state = foundry.utils.deepClone(message.getFlag(FLAG_SCOPE, "state"));
  if ( !state ) return;
  // A cast card whose targets already rolled their Saves is closed (v0.47).
  if ( message.getFlag(FLAG_SCOPE, "savesRolled") ) {
    ui.notifications.warn("KD20 | The targets have already rolled their Saves against this total.");
    return;
  }

  const actor = await fromUuid(state.actorUuid);
  if ( !actor ) {
    ui.notifications.warn("KD20 | The actor for this roll no longer exists.");
    return;
  }
  if ( !actor.isOwner ) {
    ui.notifications.warn("KD20 | You do not own that character.");
    return;
  }
  if ( !requireKD20Data(actor) ) return;

  const pool = actor.system.actionDice.value;
  if ( count < 1 ) return;
  if ( count > pool ) {
    ui.notifications.warn(`KD20 | ${actor.name} has only ${pool} Action Dice left.`);
    return;
  }

  // Spec section 6: roll N d6 and sum them.
  const rolls = [];
  const pooled = await new Roll(`${count}d6`).evaluate();
  rolls.push(pooled);
  const faces = pooled.dice[0].results.map(r => r.result);

  state.actionDice.push(...faces);
  state.spentNow = faces;

  // Recompute. This may award a Precision Die if the attack moved up a tier, and
  // may equally lift the roll out of the Hard Choice band. With several targets,
  // every target is re-resolved when the card is rebuilt.
  await ensureDamage(state, damageOutcome(state), rolls);

  // Decrement the pool.
  await actor.update({ "system.actionDice.value": pool - count });

  // Retire the old card so its button cannot be used twice.
  try {
    await message.setFlag(FLAG_SCOPE, "superseded", true);
  } catch ( err ) {
    console.warn("KD20 | Could not mark the previous card as superseded.", err);
  }

  return postRollCard({ actor, state, rolls, isRepost: true });
}

/**
 * Spec section 6: manual pool refresh. Floor-raising — never reduces the pool.
 * @param {Actor} actor
 */
export async function refreshActionDice(actor) {
  if ( !requireKD20Data(actor) ) return;
  const { value, refresh } = actor.system.actionDice;
  const next = Math.max(value, refresh);
  if ( next === value ) {
    ui.notifications.info(`KD20 | ${actor.name}'s Action Dice are already at ${value}.`);
    return;
  }
  await actor.update({ "system.actionDice.value": next });
  ui.notifications.info(`KD20 | ${actor.name}'s Action Dice refreshed to ${next}.`);
}

/* -------------------------------------------- */
/*  Chat output (spec sections 1 and 5)         */
/* -------------------------------------------- */

/**
 * Render and post a roll card.
 * @param {object} options
 * @param {Actor} options.actor
 * @param {object} options.state
 * @param {Roll[]} options.rolls
 * @param {boolean} [options.isRepost]
 */
/**
 * Turn a roll state into the context the chat template renders.
 *
 * Kept pure and exported so it can be unit tested without Foundry running.
 *
 * @param {object} state
 * @param {object} [options]
 * @param {boolean} [options.isRepost]
 * @returns {object}
 */
export function buildCardContext(state, { isRepost = false } = {}) {
  const total = computeTotal(state);
  const outcome = resolveOutcome({ total, target: state.target });

  // Build the "+" breakdown shown under the total.
  const parts = [{ label: "d20", value: state.d20, isDie: true }];
  if ( state.statBonus !== 0 ) {
    parts.push({ label: STAT_LABELS[state.statKey], value: state.statBonus });
  }
  if ( state.profileBonus ) {
    parts.push({ label: `${state.profileLabel ?? "Gateway"} profile`, value: state.profileBonus });
  }
  if ( state.specDie !== null ) {
    // Cards from before v0.9.0 store no size; theirs was always a d6.
    parts.push({ label: `Specialization ${state.specDieSize || "d6"}`, value: state.specDie, isDie: true });
  }
  if ( state.modifier ) {
    parts.push({ label: "Modifier", value: state.modifier });
  }
  for ( const face of state.actionDice ) {
    parts.push({ label: "Action d6", value: face, isDie: true });
  }

  let damage = null;
  if ( (state.kind === "attack") && state.damage && (state.damage.dieResult !== null) ) {
    const d = state.damage;
    damage = {
      die: d.die,
      dieResult: d.dieResult,
      statKey: d.statKey,
      statLabel: STAT_LABELS[d.statKey],
      statBonus: d.statBonus,
      precisionDie: d.precisionDie,
      precisionResult: d.precisionResult,
      extraDie: d.extraDie ?? null,
      extraResult: d.extraResult ?? null,
      // Every hit takes the base and any paid-for bonus die.
      base: d.dieResult + d.statBonus + (d.extraResult ?? 0),
      total: d.dieResult + d.statBonus + (d.extraResult ?? 0) + (d.precisionResult ?? 0)
    };
  }

  // Several targets: one roll, read against each target's AC separately.
  const isMulti = isMultiTarget(state);
  const targetRows = isMulti ? state.targets.map(t => {
    const o = resolveOutcome({ total, target: t.ac });
    return {
      name: t.name,
      hasAc: o.margin !== null,
      ac: t.ac,
      margin: o.margin,
      tier: o.tier,
      hardChoice: o.hardChoice,
      isHit: o.isHit,
      // Only targets this roll beat by 10+ take the Precision Die.
      damageTotal: (o.isHit && damage)
        ? damage.base + (earnsPrecisionDie(o.tier) ? (damage.precisionResult ?? 0) : 0)
        : null,
      followUp: (state.followUpAllowed !== false) && earnsPrecisionDie(o.tier)
    };
  }) : [];

  // In multi-target mode there is no single target, tier or follow-up.
  const single = isMulti ? resolveOutcome({ total, target: null }) : outcome;

  // Weapons always earn a Follow-Up on Decisive/Supreme; an active feat says so
  // in its Escalation slot. Older cards have no flag, so they default to yes.
  const followUpAllowed = state.followUpAllowed !== false;
  const hasPrecision = Boolean(state.damage?.precisionDie);
  let followUp = null;
  if ( followUpAllowed ) {
    followUp = single.tier === TIERS.supreme ? "supreme" : single.tier === TIERS.decisive ? "decisive" : null;
  }

  return {
    label: state.label,
    isRepost,
    spentNow: state.spentNow ?? null,
    parts,
    total,
    // The target/margin line is gated on the target existing, never on there
    // being a tier — otherwise the margin can render as "NaN".
    hasTarget: single.margin !== null,
    target: state.target,
    targetName: state.targetName ?? null,
    // The AC came from a token, so the card marks it (and the margin) secret.
    secret: Boolean(state.targetFromToken),
    isMulti,
    targetRows,
    margin: single.margin,
    tier: single.tier,
    hardChoice: single.hardChoice,
    // Positive magnitude of the miss, so the card can read "missed by 12"
    // rather than "missed by -12".
    missedBy: single.hardChoice ? Math.abs(single.margin) : null,
    isHit: single.isHit,
    damage,
    // Spec section 5: surface Follow-Up as a GM reminder; not automated in v1.
    followUp,
    hasPrecision,
    featNotes: featNotes(state.feat, { isMulti, single, targetRows }),
    cast: castContext(state),
    contest: (state.kind === "save") && state.contest && Number.isFinite(state.target)
      ? contestContext(state.contest, total, state.target) : null
  };
}

/**
 * The cast card of a feat opposed by a Save: which Save the targets roll, who
 * rolled it automatically, and the shared damage on a failure.
 * @param {object} state
 * @returns {object|null}
 */
function castContext(state) {
  if ( state.kind !== "cast" ) return null;
  const d = state.damage;
  return {
    saveLabel: state.cast.saveLabel,
    targets: state.cast.targets.map(t => t.name).join(", "),
    byHand: state.cast.byHand.join(", "),
    damage: d ? {
      die: d.die,
      dieResult: d.dieResult,
      statLabel: d.statKey ? STAT_LABELS[d.statKey] : null,
      statBonus: d.statBonus,
      base: d.dieResult + d.statBonus,
      precisionDie: d.precisionDie,
      precisionResult: d.precisionResult
    } : null
  };
}

/**
 * Core rules v0.47: an active feat's States and Modifiers, ANNOUNCED for the GM
 * to apply (not tracked), plus what Decisive and Supreme add (Escalation).
 *
 *  - Single target: the lines that the one outcome earns.
 *  - Several targets: each line names which targets it applies to.
 *
 * A Supreme with no authored text of its own reads as the Decisive result plus
 * a rider, the GM's call (core rules, Effect Escalation).
 *
 * @param {object|null} feat      state.feat: {payload: string[], combine, decisive, supreme}.
 * @param {object} context
 * @returns {Array<{label: string, text: string}>}
 */
function featNotes(feat, { isMulti, single, targetRows }) {
  if ( !feat ) return [];
  const payload = (feat.payload ?? []).join(feat.combine === "or" ? " — or — " : " · ");
  const supreme = feat.supreme || (feat.decisive ? `${feat.decisive}, plus a rider (GM's call)` : "");
  const notes = [];

  if ( !isMulti ) {
    if ( !single.isHit ) return [];
    if ( payload ) notes.push({ label: "Effect", text: payload });
    if ( (single.tier === TIERS.decisive) && feat.decisive ) notes.push({ label: "Decisive", text: feat.decisive });
    if ( (single.tier === TIERS.supreme) && supreme ) notes.push({ label: "Supreme", text: supreme });
    return notes;
  }

  const names = test => targetRows.filter(test).map(r => r.name).join(", ");
  const hit = names(r => r.isHit);
  const decisive = names(r => r.tier === TIERS.decisive);
  const supremeNames = names(r => r.tier === TIERS.supreme);
  if ( payload && hit ) notes.push({ label: `Effect on ${hit}`, text: payload });
  if ( feat.decisive && decisive ) notes.push({ label: `Decisive on ${decisive}`, text: feat.decisive });
  if ( supreme && supremeNames ) notes.push({ label: `Supreme on ${supremeNames}`, text: supreme });
  return notes;
}

/* -------------------------------------------- */

async function postRollCard({ actor, state, rolls, isRepost = false }) {
  const context = buildCardContext(state, { isRepost });
  delete state.spentNow;

  const content = await foundry.applications.handlebars.renderTemplate(
    "systems/kd20/templates/chat/roll-card.hbs", context
  );

  return foundry.documents.ChatMessage.implementation.create({
    speaker: foundry.documents.ChatMessage.implementation.getSpeaker({ actor }),
    content,
    rolls,
    flags: { [FLAG_SCOPE]: { state } }
  });
}

/* -------------------------------------------- */
/*  Chat card interactivity                     */
/* -------------------------------------------- */

/**
 * Wire up the buttons on our chat cards. Registered against the v14
 * `renderChatMessageHTML` hook, which runs once per viewer — so we can hide the
 * button from people who cannot use it.
 * @param {ChatMessage} message
 * @param {HTMLElement} html
 */
export function onRenderChatCard(message, html) {
  // The card's HTML is shared by everyone; hide AC-revealing figures per viewer.
  if ( !canSeeTargetAc() ) {
    for ( const el of html.querySelectorAll(`[${SECRET_ATTRIBUTE}]`) ) el.remove();
  }

  const button = html.querySelector("[data-action='kd20SpendActionDice']");
  const rollSavesButton = html.querySelector("[data-action='kd20RollSaves']");
  if ( !button && !rollSavesButton ) return;

  const state = message.getFlag(FLAG_SCOPE, "state");
  const superseded = message.getFlag(FLAG_SCOPE, "superseded");
  // A cast card (v0.47) closes once its targets have rolled their Saves.
  const savesRolled = message.getFlag(FLAG_SCOPE, "savesRolled");
  const actor = state ? fromUuidSync(state.actorUuid) : null;
  const open = actor?.isOwner && !superseded && !savesRolled;

  if ( superseded || savesRolled ) html.querySelector(".kd20-cast-pending")?.remove();
  if ( savesRolled ) {
    const note = document.createElement("p");
    note.className = "kd20-card-note";
    note.textContent = "Saves rolled — see each target's Save card.";
    html.querySelector(".kd20-cast")?.append(note);
  }

  if ( rollSavesButton ) {
    if ( !open ) rollSavesButton.remove();
    else rollSavesButton.addEventListener("click", async event => {
      event.preventDefault();
      rollSavesButton.disabled = true;
      button?.setAttribute("disabled", "");
      try {
        await rollCastSaves(message);
      } finally {
        rollSavesButton.disabled = false;
        button?.removeAttribute("disabled");
      }
    });
  }

  if ( !button ) return;
  // Only offer the button to someone who owns the character and has dice left,
  // and only on the newest card in a chain.
  const usable = open && (actor.system.actionDice?.value > 0);
  if ( !usable ) {
    button.remove();
    return;
  }

  button.addEventListener("click", async event => {
    event.preventDefault();
    button.disabled = true;
    try {
      const pool = actor.system.actionDice.value;
      const count = await promptActionDiceCount(pool);
      if ( count ) await spendActionDice(message, count);
    } finally {
      button.disabled = false;
    }
  });
}

/**
 * Ask how many Action Dice to spend.
 * @param {number} pool
 * @returns {Promise<number|null>}
 */
async function promptActionDiceCount(pool) {
  const { DialogV2 } = foundry.applications.api;
  const result = await DialogV2.input({
    window: { title: "Spend Action Dice" },
    content: `
      <p>Each Action Die is a d6. Spend any number up to your pool; they are summed
      and added to the roll, and the outcome tier is recalculated.</p>
      <p><strong>Available: ${pool}</strong></p>
      <div class="form-group">
        <label for="kd20-ad-count">How many?</label>
        <input id="kd20-ad-count" type="number" name="count" value="1" min="1" max="${pool}" step="1" autofocus>
      </div>`,
    ok: { label: "Spend" }
  });
  if ( !result ) return null;
  const count = Math.clamp(Math.round(Number(result.count) || 0), 0, pool);
  return count || null;
}

/* -------------------------------------------- */
/*  Roll prompts used by the sheet              */
/* -------------------------------------------- */

/**
 * Ask for a DC, the Specialization Die size (if any) and a GM modifier.
 * @param {string} title
 * @param {string} targetLabel   "DC" for checks, "Target AC" for attacks.
 * @param {object} [options]
 * @param {string} [options.specDieSize]   The die picked when the dialog opens: "d6"
 *                                          for a trained Save (v0.45), else "" (None).
 * @returns {Promise<{target: number|null, specDieSize: string, modifier: number}|null>}
 */
export async function promptRollOptions(title, targetLabel = "DC", { specDieSize = "", targetValue = null,
  specNote = "save" } = {}) {
  const value = Number.isFinite(targetValue) ? ` value="${targetValue}"` : "";
  const result = await promptDialog(title, `
      <div class="form-group">
        <label for="kd20-target">${targetLabel}</label>
        <input id="kd20-target" type="number" name="target" step="1"${value} placeholder="leave blank for none" autofocus>
      </div>`, { specDieSize, specNote });
  if ( !result ) return null;
  return { target: parseTarget(result.target), ...readDialogOptions(result) };
}

/**
 * Core rules v0.47: the dialog for a feat opposed by a Save. No target number —
 * the targets' Saves are rolled against the caster's total — so it lists who
 * will roll, then the usual Specialization Die and modifier.
 * @param {string} title
 * @param {Iterable<Token>} tokens
 * @param {object} options
 * @param {string} options.saveLabel        e.g. "Evade".
 * @param {string} [options.specDieSize]
 * @returns {Promise<{specDieSize: string, modifier: number}|null>}
 */
export async function promptContestOptions(title, tokens, { saveLabel, specDieSize = "" }) {
  const esc = foundry.utils.escapeHTML;
  const names = Array.from(tokens ?? [], t => esc(t.name ?? t.document?.name ?? "Unknown"));
  const who = names.length
    ? `<p>Each target rolls <strong>${esc(saveLabel)} Save</strong> against your total:</p>
      <ul>${names.map(n => `<li>${n}</li>`).join("")}</ul>`
    : `<p>No targets selected. Your total is posted; each defender rolls
      <strong>${esc(saveLabel)} Save</strong> by hand against it.</p>`;
  const result = await promptDialog(title, who, { specDieSize, specNote: "feat" });
  if ( !result ) return null;
  return readDialogOptions(result);
}

/**
 * May the current user see a targeted token's AC (and so the margin)?
 * @returns {boolean}
 */
export function canSeeTargetAc() {
  return game.user.isGM || game.settings.get(FLAG_SCOPE, "showTargetAc");
}

/**
 * Ask for an attack's options, using the user's targeted tokens.
 *
 *  - No target: a manual Target AC field, as for any roll.
 *  - One target: the field is pre-filled with its AC and stays editable. If the
 *    AC is hidden from this user, the field is blank and blank means "use it".
 *  - Several targets: the names are listed and there is no AC field.
 *
 * @param {string} title
 * @param {Iterable<Token>} [tokens]   Defaults to game.user.targets.
 * @param {object} [options]
 * @param {string} [options.specDieSize]   The die picked when the dialog opens: "d6"
 *                                          for an active feat that grants one, else "".
 * @param {Item[]} [options.weapons]       Offer a weapon picker (an active feat that
 *                                          rides a weapon, e.g. Smite). Adds `weaponId`.
 * @returns {Promise<object|null>}    Options for rollAttack(), or null if cancelled.
 */
export async function promptAttackOptions(title, tokens = game.user.targets, { specDieSize = "", weapons = null } = {}) {
  const targets = describeTargets(tokens);
  const revealAc = canSeeTargetAc();
  const esc = foundry.utils.escapeHTML;

  let field;
  if ( targets.length > 1 ) {
    field = `
      <p>One roll against each target's AC:</p>
      <ul>${targets.map(t => `<li>${esc(t.name)}${t.ac === null ? " (no KD20 AC)" : ""}</li>`).join("")}</ul>`;
  } else {
    const [only] = targets;
    let label = "Target AC";
    let value = "";
    let placeholder = "leave blank for none";
    if ( only?.ac === null ) label = `Target AC (${esc(only.name)} has no KD20 AC)`;
    else if ( only && revealAc ) {
      label = `Target AC — ${esc(only.name)}`;
      value = only.ac;
    } else if ( only ) {
      label = `Target AC — ${esc(only.name)} (AC hidden)`;
      placeholder = "leave blank to use the target's AC";
    }
    field = `
      <div class="form-group">
        <label for="kd20-target">${label}</label>
        <input id="kd20-target" type="number" name="target" step="1" value="${value}"
               placeholder="${placeholder}" autofocus>
      </div>`;
  }

  if ( weapons ) {
    field = `
      <div class="form-group">
        <label for="kd20-weapon">Weapon</label>
        <select id="kd20-weapon" name="weaponId">
          ${weapons.map(w => `<option value="${w.id}">${esc(w.name)}</option>`).join("")}
        </select>
      </div>${field}`;
  }

  const result = await promptDialog(title, field, { specDieSize, specNote: "feat" });
  if ( !result ) return null;
  return {
    ...resolveAttackTarget({ targets, input: result.target, revealAc }),
    ...readDialogOptions(result),
    ...(weapons ? { weaponId: String(result.weaponId ?? "") } : {})
  };
}

/**
 * Read the Specialization Die size and GM modifier from a submitted roll dialog.
 * @param {object} result
 * @returns {{specDieSize: string, modifier: number}}
 */
export function readDialogOptions(result) {
  const size = String(result?.specDieSize ?? "");
  return {
    specDieSize: SPEC_DIE_SIZES.includes(size) ? size : "",
    modifier: parseModifier(result?.modifier)
  };
}

/**
 * The shared roll dialog: a caller-supplied target section, then the
 * Specialization Die size, the GM modifier and the DC guide.
 * @param {string} title
 * @param {string} targetHtml
 * @param {object} [options]
 * @param {string} [options.specDieSize]   The die picked when the dialog opens ("" = None).
 * @returns {Promise<object|null>}
 */
async function promptDialog(title, targetHtml, { specDieSize = "", specNote = "save" } = {}) {
  const { DialogV2 } = foundry.applications.api;
  const picked = SPEC_DIE_SIZES.includes(specDieSize) ? specDieSize : "";
  const option = (value, label) => `<option value="${value}"${value === picked ? " selected" : ""}>${label}</option>`;
  // Why the dialog opened with a die picked: a trained Save, or an active feat
  // whose Roll slot carries one (core rules v0.47).
  const why = specNote === "feat" ? "This feat grants a Specialization Die" : "This Save is trained";
  const trainedNote = picked ? `
      <p class="notes">${why}, so a ${picked} is picked. Set None if its trigger does not fire.</p>` : "";
  return DialogV2.input({
    window: { title },
    content: `${targetHtml}
      <div class="form-group">
        <label for="kd20-spec">Specialization Die</label>
        <select id="kd20-spec" name="specDieSize">
          ${option("", "None")}
          ${SPEC_DIE_SIZES.map(size => option(size, size)).join("")}
        </select>
      </div>${trainedNote}
      <p class="notes">
        Pick a die size only if a feat fires. d8/d10 = Depth Training, d12 = Mastery
        (the feat's trained rung). One die only.
      </p>
      <div class="form-group">
        <label for="kd20-modifier">Modifier (situational ±, e.g. ±1/3/5 or in between)</label>
        <input id="kd20-modifier" type="number" name="modifier" value="0" step="1">
      </div>
      <p class="notes">DC guide: Easy 10 · Moderate 13 · Hard 16 · Formidable 20.</p>`,
    ok: { label: "Roll" }
  });
}
