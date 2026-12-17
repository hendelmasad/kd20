/**
 * Active feats — core rules v0.47, "The Anatomy of an Active Feat".
 *
 * An active feat is five slots: Trigger · Roll · Opposed by · Payload ·
 * Escalation. This module is the ONE resolver for all of them: it reads the
 * slots off the feat's data and routes through the existing roll pipeline in
 * kd20-roll.mjs. No feat has code of its own, and nothing here assumes the
 * actor is a player character — threat abilities will reuse it.
 *
 * What each Opposed-by resolves through (v0.11.0):
 *   - AC          the attack path (rollAttackFrom) — Bolt, Smite, Wrath.
 *   - a Save      a cast card, then "Roll Saves" (rollContest / rollCastSaves) — Blast, Rattled, Taunt.
 *   - a DC        the attack card against the static number.
 *   - self        unchecked: pay, roll the amount, heal / announce — Adrenaline Rush, Ward.
 *   - opposed     STUB: announced, rolled by hand (see activateOpposed's TODO).
 *
 * States and Modifiers are ANNOUNCED on the chat card for the GM to apply.
 * Automated condition tracking and expiry is out of scope.
 */

import { STAT_LABELS, SAVE_KEYS, SAVE_LABELS, FEAT_AMOUNT_DICE, ESCALATION_AXES, largestDamageDie, damageFormula }
  from "../config.mjs";
import { rollAttackFrom, rollContest, promptAttackOptions, promptContestOptions, promptRollOptions, hasKD20Data }
  from "./kd20-roll.mjs";

/** Format a Ladder value with a real minus sign: -3 -> "−3", 3 -> "+3". */
export function signed(n) {
  return n < 0 ? `−${-n}` : `+${n}`;
}

/* -------------------------------------------- */
/*  Pure description (no Foundry calls)         */
/* -------------------------------------------- */

/**
 * Describe a feat's five slots as plain lines for the chat card and the tests.
 * Returns null for a passive feat.
 * @param {object} system   The feat's system data.
 * @returns {object|null}
 */
export function describeActiveFeat(system) {
  if ( !system?.isActive ) return null;
  const unchecked = system.rollMode === "unchecked";

  // Slot 1: the trigger text plus its cost.
  const costs = [];
  const ad = system.cost?.actionDice ?? 0;
  if ( ad > 0 ) costs.push(`${ad} Action ${ad === 1 ? "Die" : "Dice"}`);
  if ( system.cost?.oncePerCombat ) costs.push("once per combat");
  const trigger = [system.trigger, costs.length ? `Cost: ${costs.join(", ")}` : "Cost: none"]
    .filter(Boolean).join(" · ");

  // Slot 2: the roll.
  let roll;
  if ( unchecked ) {
    const die = system.amountDie ? FEAT_AMOUNT_DICE[system.amountDie] : null;
    roll = `Unchecked — no d20, no tier${die ? `; amount: ${die}` : ""}`;
  } else {
    roll = `Checked — d20 + ${STAT_LABELS[system.rollStat]}`
      + (system.grantsSpecializationDie ? " + Specialization Die" : "");
  }

  // Slot 3: what it is opposed by.
  const d = system.defense ?? {};
  const type = unchecked ? "self" : d.type;
  const opposed = {
    ac: "the target's AC",
    save: `the target's ${SAVE_LABELS[d.save] ?? "(no Save chosen)"} Save`,
    opposed: `an opposed ${STAT_LABELS[d.opposedStat] ?? "(no stat chosen)"} roll (both roll)`,
    dc: `DC ${d.dc}`,
    self: "nothing — self"
  }[type] ?? "nothing — self";

  // Slot 4: the payload parts.
  const p = system.payload ?? {};
  const payload = [];
  if ( p.damage?.enabled ) {
    const stat = p.damage.stat ? ` + ${STAT_LABELS[p.damage.stat]}` : "";
    let line = p.damage.source === "weapon" ? "Damage: the weapon's damage" : `Damage: ${p.damage.die}${stat}`;
    if ( p.damage.extraWeaponDie ) line += ", plus one extra weapon damage die";
    payload.push(line);
  }
  if ( p.state?.lever ) {
    const parts = [];
    if ( p.state.value ) parts.push(signed(p.state.value));
    if ( p.state.effect ) parts.push(p.state.effect);
    const ends = p.state.endsWhen ? ` (ends: ${p.state.endsWhen})` : "";
    payload.push(`State: ${p.state.name || "unnamed"}${parts.length ? ` — ${parts.join("; ")}` : ""}${ends}`);
  }
  if ( p.modifier?.value ) {
    payload.push(`Modifier: ${signed(p.modifier.value)}${p.modifier.appliesTo ? ` ${p.modifier.appliesTo}` : ""}`);
  }
  if ( p.heal?.enabled ) {
    const die = system.amountDie ? FEAT_AMOUNT_DICE[system.amountDie] : null;
    const flat = p.heal.flat ? `${p.heal.flat}` : null;
    payload.push(`Heal: ${[die, flat].filter(Boolean).join(" + ") || "0"} HP`);
  }
  const area = p.scope === "area";

  // Slot 5: escalation. Unchecked feats have none — there is no margin.
  const escalation = [];
  if ( !unchecked ) {
    const e = system.escalation ?? {};
    if ( e.precisionDie && !area ) escalation.push(`Precision ${e.precisionDie} on Decisive/Supreme`);
    if ( e.followUp ) escalation.push("Follow-Up on Decisive/Supreme");
    if ( e.axis ) escalation.push(`Axis: ${ESCALATION_AXES[e.axis]}`);
    if ( e.decisive ) escalation.push(`Decisive: ${e.decisive}`);
    if ( e.supreme ) escalation.push(`Supreme: ${e.supreme}`);
  }

  return {
    trigger,
    roll,
    opposed,
    payload,
    payloadJoin: p.combine === "or" ? "or" : "and",
    scope: area ? "Area — every actor in the zone resists separately; no Precision Die" : "Single target",
    escalation,
    unchecked
  };
}

/**
 * The payload parts that are ANNOUNCED rather than rolled: a State, a bare
 * Modifier. (Damage is rolled; a heal is rolled in the unchecked path.)
 * @param {object} system   The feat's system data.
 * @returns {string[]}
 */
export function announcedPayload(system) {
  return (describeActiveFeat(system)?.payload ?? []).filter(line => /^(State|Modifier):/.test(line));
}

/**
 * What rollAttackFrom() needs for a checked feat opposed by AC, minus the
 * dialog's choices. Pure, so it is unit tested.
 *
 *  - Damage from the feat (Bolt): its own die + stat; the Precision Die from its
 *    Escalation slot.
 *  - Damage from a weapon (Smite): the chosen weapon's attack stat, damage and
 *    Precision Die; optionally one extra weapon die (Wrath).
 *  - Area scope never earns a Precision Die.
 *
 * @param {Actor} actor
 * @param {Item} feat
 * @param {Item|null} weapon   Required when the damage comes from a weapon.
 * @returns {object}
 */
export function buildFeatAttack(actor, feat, weapon = null) {
  const sys = feat.system;
  const dmg = sys.payload.damage;
  const area = sys.payload.scope === "area";
  const fromWeapon = dmg.enabled && (dmg.source === "weapon");
  const stats = actor.system.stats;

  let damage = null;
  if ( fromWeapon ) {
    const w = weapon.system;
    damage = {
      die: w.damageDie,
      statKey: w.damageStat,
      statBonus: stats[w.damageStat].bonus,
      precisionDie: area ? null : (sys.escalation.precisionDie || w.effectivePrecisionDie),
      extraDie: dmg.extraWeaponDie ? largestDamageDie(w.damageDie) : null
    };
  } else if ( dmg.enabled ) {
    damage = {
      die: dmg.die,
      statKey: dmg.stat || null,
      statBonus: dmg.stat ? stats[dmg.stat].bonus : 0,
      precisionDie: area ? null : (sys.escalation.precisionDie || null)
    };
  }

  return {
    label: fromWeapon ? `${feat.name} — ${weapon.name}` : `${feat.name} Attack`,
    source: { featUuid: feat.uuid, ...(fromWeapon ? { weaponUuid: weapon.uuid } : {}) },
    statKey: fromWeapon ? weapon.system.attackStat : sys.rollStat,
    damage,
    followUp: Boolean(sys.escalation.followUp),
    feat: {
      payload: announcedPayload(sys),
      combine: sys.payload.combine,
      decisive: sys.escalation.decisive,
      supreme: sys.escalation.supreme
    }
  };
}

/* -------------------------------------------- */
/*  Costs (slot 1)                              */
/* -------------------------------------------- */

/** The feat flag recording the combat a once-per-combat feat was last used in. */
export const USED_IN_COMBAT_FLAG = "usedInCombat";

/**
 * The combat a once-per-combat feat would be locked to, or null when the limit
 * does not apply: the feat has no such limit, or no combat is running (outside
 * combat the GM adjudicates). A new combat has a new id, so the lock lifts.
 * @param {Item} feat
 * @returns {string|null}
 */
export function combatLock(feat) {
  if ( !feat.system.cost.oncePerCombat ) return null;
  return game.combat?.id ?? null;
}

/**
 * Has this once-per-combat feat already been used in the running combat?
 * @param {Item} feat
 * @returns {boolean}
 */
export function usedThisCombat(feat) {
  const lock = combatLock(feat);
  return Boolean(lock) && (feat.getFlag?.("kd20", USED_IN_COMBAT_FLAG) === lock);
}

/**
 * Can the actor pay this feat's cost — its Action Dice, and its once-per-combat
 * limit? Warns if not. An actor with no pool (a future threat) pays no dice:
 * the pool is a character-track rule.
 * @returns {boolean}
 */
function canPay(actor, feat) {
  if ( usedThisCombat(feat) ) {
    ui.notifications.warn(`KD20 | ${feat.name} is once per combat and has already been used in this combat.`);
    return false;
  }
  const cost = feat.system.actionDieCost;
  const pool = actor.system.actionDice?.value;
  if ( !cost || (pool === undefined) ) return true;
  if ( pool >= cost ) return true;
  ui.notifications.warn(`KD20 | ${feat.name} costs ${cost} Action ${cost === 1 ? "Die" : "Dice"}; `
    + `${actor.name} has ${pool}.`);
  return false;
}

/** Pay the cost: spend the Action Dice and mark a once-per-combat feat used. Call only after canPay(). */
async function payCost(actor, feat) {
  const lock = combatLock(feat);
  if ( lock ) await feat.setFlag("kd20", USED_IN_COMBAT_FLAG, lock);
  const cost = feat.system.actionDieCost;
  const pool = actor.system.actionDice?.value;
  if ( !cost || (pool === undefined) ) return;
  await actor.update({ "system.actionDice.value": pool - cost });
}

/* -------------------------------------------- */
/*  Activation                                  */
/* -------------------------------------------- */

/**
 * Activate an active feat: read its slots and resolve it.
 *  - checked vs. AC: the attack path.
 *  - checked vs. a Save: the caster-vs-Save contest.
 *  - checked vs. a static DC: one roll against the DC.
 *  - unchecked (self): no d20; pay, roll the amount, apply it.
 *  - an opposed capability: a stub — announced, rolled by hand (activateOpposed).
 * @param {object} options
 * @param {Actor} options.actor
 * @param {Item} options.feat
 */
export async function activateFeat({ actor, feat }) {
  const slots = describeActiveFeat(feat?.system);
  if ( !slots ) {
    ui.notifications.warn(`KD20 | ${feat?.name ?? "That feat"} is not an active feat.`);
    return;
  }
  if ( feat.system.dormant ) {
    ui.notifications.warn(`KD20 | ${feat.name} is dormant and does not function until atonement.`);
    return;
  }

  const defense = feat.system.effectiveDefense;
  if ( defense === "self" ) return activateSelf({ actor, feat });
  if ( defense === "ac" ) return activateAttack({ actor, feat });
  if ( defense === "save" ) return activateSaveContest({ actor, feat });
  if ( defense === "dc" ) return activateDc({ actor, feat });
  return activateOpposed({ actor, feat, slots });
}

/**
 * Checked vs. an opposed capability — the SYMMETRIC contest (core rules v0.46:
 * both sides do the same act and both roll their own stat + Specialization
 * Die; the higher total wins, ties to the defender). A footrace, a scramble
 * for a dropped blade, search vs. Stealth.
 *
 * STUB (v0.11.0): no authored feat uses this yet, so it is not automated. The
 * card lists the slots and tells the table to roll both sides by hand.
 *
 * TODO (post-v0.11.0): automate it like the Save contest — the actor rolls
 * d20 + rollStat (+ Spec) on a cast card with Spend Action Dice and a "Roll
 * Opposed" button; each target then rolls d20 + defense.opposedStat (+ their
 * own Spec Die, chosen in a dialog — the defender's feat, not this one) against
 * the final total; the winner reads the margin on the ladder and the payload
 * applies on the actor's win, as contestContext() does for Saves.
 */
async function activateOpposed({ actor, feat, slots }) {
  if ( !canPay(actor, feat) ) return;
  await payCost(actor, feat);
  const stat = STAT_LABELS[feat.system.defense.opposedStat] ?? "the same capability";
  const content = await foundry.applications.handlebars.renderTemplate(
    "systems/kd20/templates/chat/feat-card.hbs",
    { label: feat.name, slots,
      note: `Opposed contests are not automated yet. Roll it by hand: you roll d20 + `
        + `${STAT_LABELS[feat.system.rollStat]}, each opponent rolls d20 + ${stat} (each side adds its own `
        + "Specialization Die if a feat fires). Higher total wins; ties go to the defender. On your win, "
        + "the payload applies." }
  );

  return foundry.documents.ChatMessage.implementation.create({
    speaker: foundry.documents.ChatMessage.implementation.getSpeaker({ actor }),
    content,
    flags: { kd20: { activeFeat: { featUuid: feat.uuid, actorUuid: actor.uuid } } }
  });
}

/**
 * What an unchecked feat's card says, from what was rolled. Pure, so it is
 * unit tested. No d20, no margin, no tier — and so no escalation.
 *
 * @param {object} options
 * @param {Item} options.feat
 * @param {number} options.spent          Action Dice spent.
 * @param {number|null} options.amount    The amount die's face, or null.
 * @param {number|null} options.damage    The damage dice total, or null.
 * @param {object|null} options.hp        {before, after, max} when a heal was applied.
 * @returns {object}
 */
export function buildSelfEffect({ feat, spent, amount, damage = null, hp = null }) {
  const sys = feat.system;
  const p = sys.payload;
  const lines = [];
  const amountLabel = sys.amountDie ? FEAT_AMOUNT_DICE[sys.amountDie] : null;
  let heal = null;
  if ( p.heal.enabled ) {
    heal = (amount ?? 0) + p.heal.flat;
    const parts = [amountLabel && (amount !== null) ? `${amountLabel} ${amount}` : null,
      p.heal.flat ? `+${p.heal.flat}` : null].filter(Boolean);
    lines.push({ label: "Heal", text: `${heal} HP${parts.length ? ` (${parts.join(", ")})` : ""}` });
  } else if ( amount !== null ) {
    lines.push({ label: "Amount", text: `${amount} (${amountLabel})` });
  }
  if ( damage !== null ) {
    const stat = p.damage.stat ? ` ${STAT_LABELS[p.damage.stat]}` : "";
    lines.push({ label: "Damage", text: `${damage} (${p.damage.die}${stat})` });
  }
  const announced = announcedPayload(sys).join(p.combine === "or" ? " — or — " : " · ");
  if ( announced ) lines.push({ label: "Effect", text: announced, announced: true });

  const costs = [];
  if ( spent ) costs.push(`Spent ${spent} Action ${spent === 1 ? "Die" : "Dice"}`);
  if ( sys.cost.oncePerCombat ) costs.push("once per combat");
  return {
    label: feat.name,
    trigger: sys.trigger,
    cost: costs.join(" · "),
    lines,
    heal,
    hp,
    hasAnnounced: Boolean(announced)
  };
}

/**
 * Unchecked — a self-effect (Adrenaline Rush, Ward, Guardian's Reach). No d20:
 * pay the cost, roll the amount die (the spent Action Die is a d6), apply a heal
 * to the user's own HP (capped at max), and announce any State or Modifier.
 */
async function activateSelf({ actor, feat }) {
  if ( !hasKD20Data(actor) ) {
    ui.notifications.warn(`KD20 | ${actor?.name ?? "That actor"} has no KD20 character data to use that with.`);
    return;
  }
  if ( !canPay(actor, feat) ) return;

  // A cost is spent the moment it is confirmed, so ask first.
  const spend = feat.system.actionDieCost;
  if ( spend || feat.system.cost.oncePerCombat ) {
    const what = [spend ? `spend ${spend} Action ${spend === 1 ? "Die" : "Dice"}` : null,
      combatLock(feat) ? "use its once-per-combat" : null].filter(Boolean).join(" and ");
    const ok = await foundry.applications.api.DialogV2.confirm({
      window: { title: feat.name },
      content: `<p>Use <strong>${foundry.utils.escapeHTML(feat.name)}</strong>${what ? ` and ${what}` : ""}?</p>`
    });
    if ( !ok ) return;
  }
  await payCost(actor, feat);

  const sys = feat.system;
  const rolls = [];
  let amount = null;
  if ( sys.amountDie ) {
    const formula = sys.amountDie === "actionDie" ? "1d6" : `1${sys.amountDie}`;
    const roll = await new Roll(formula).evaluate();
    rolls.push(roll);
    amount = roll.total;
  }
  let damage = null;
  if ( sys.payload.damage.enabled && (sys.payload.damage.source === "feat") ) {
    const roll = await new Roll(damageFormula(sys.payload.damage.die)).evaluate();
    rolls.push(roll);
    const stat = sys.payload.damage.stat;
    damage = roll.total + (stat ? actor.system.stats[stat].bonus : 0);
  }

  // A heal lands on the user's own HP — it is their own feat on themself.
  let hp = null;
  if ( sys.payload.heal.enabled && actor.system.hp ) {
    const heal = (amount ?? 0) + sys.payload.heal.flat;
    const { value, max } = actor.system.hp;
    const after = Math.min(max, value + heal);
    if ( after !== value ) await actor.update({ "system.hp.value": after });
    hp = { before: value, after, max };
  }

  const context = buildSelfEffect({ feat, spent: spend, amount, damage, hp });
  const content = await foundry.applications.handlebars.renderTemplate(
    "systems/kd20/templates/chat/effect-card.hbs", context
  );
  return foundry.documents.ChatMessage.implementation.create({
    speaker: foundry.documents.ChatMessage.implementation.getSpeaker({ actor }),
    content,
    rolls,
    flags: { kd20: { activeFeat: { featUuid: feat.uuid, actorUuid: actor.uuid, amount, hp } } }
  });
}

/**
 * Checked vs. AC — the existing attack path, with the feat supplying the stat,
 * the Specialization Die, the damage and the Precision Die. Same targeting
 * (0 / 1 / several tokens), tiers, card and Action Dice button as a weapon.
 */
async function activateAttack({ actor, feat }) {
  if ( !hasKD20Data(actor) ) {
    ui.notifications.warn(`KD20 | ${actor?.name ?? "That actor"} has no KD20 character data to roll with.`);
    return;
  }
  const dmg = feat.system.payload.damage;
  const fromWeapon = dmg.enabled && (dmg.source === "weapon");
  const weapons = fromWeapon ? actor.items.filter(i => i.type === "weapon") : null;
  if ( fromWeapon && !weapons.length ) {
    ui.notifications.warn(`KD20 | ${feat.name} rides a weapon attack, but ${actor.name} has no weapon.`);
    return;
  }
  if ( !canPay(actor, feat) ) return;

  const options = await promptAttackOptions(`${feat.name} Attack`, game.user.targets, {
    specDieSize: feat.system.grantsSpecializationDie ? feat.system.specDieSize : "",
    weapons
  });
  if ( !options ) return;

  const { weaponId, ...rollOptions } = options;
  const weapon = fromWeapon ? actor.items.get(weaponId) : null;
  if ( fromWeapon && !weapon ) return;

  await payCost(actor, feat);
  return rollAttackFrom({ actor, ...buildFeatAttack(actor, feat, weapon), ...rollOptions });
}

/**
 * Checks shared by the non-AC checked paths: KD20 data on the caster, and no
 * weapon-riding damage (a weapon's damage rides an attack against AC).
 * @returns {boolean}
 */
function readyToRoll(actor, feat) {
  if ( !hasKD20Data(actor) ) {
    ui.notifications.warn(`KD20 | ${actor?.name ?? "That actor"} has no KD20 character data to roll with.`);
    return false;
  }
  const dmg = feat.system.payload.damage;
  if ( dmg.enabled && (dmg.source === "weapon") ) {
    ui.notifications.warn(`KD20 | ${feat.name}: weapon damage rides an attack against AC. `
      + "Set Opposed by to AC, or give the feat its own damage dice.");
    return false;
  }
  return canPay(actor, feat);
}

/**
 * Checked vs. a named Save — the asymmetric contest (Blast, Rattled, Taunt).
 * The caster rolls; each targeted token rolls the Save against that total on
 * its own card; failures take the payload (announced for the GM).
 */
async function activateSaveContest({ actor, feat }) {
  const saveKey = feat.system.defense.save;
  if ( !SAVE_KEYS.includes(saveKey) ) {
    ui.notifications.warn(`KD20 | ${feat.name} is opposed by a Save, but no Save is chosen. Open the feat and pick one.`);
    return;
  }
  if ( !readyToRoll(actor, feat) ) return;

  const tokens = Array.from(game.user.targets ?? []);
  const options = await promptContestOptions(`${feat.name}`, tokens, {
    saveLabel: SAVE_LABELS[saveKey],
    specDieSize: feat.system.grantsSpecializationDie ? feat.system.specDieSize : ""
  });
  if ( !options ) return;

  await payCost(actor, feat);
  const built = buildFeatAttack(actor, feat);
  return rollContest({
    actor,
    label: feat.name,
    source: built.source,
    statKey: built.statKey,
    saveKey,
    featName: feat.name,
    damage: built.damage,
    feat: built.feat,
    targets: tokens.map(t => ({ name: t.name ?? t.document?.name ?? "Unknown",
      tokenUuid: t.document?.uuid ?? null, actor: t.actor ?? null })),
    ...options
  });
}

/**
 * Checked vs. a static DC — a check aimed at the world or inward at yourself.
 * One roll; on a Success or better the payload applies (announced). Reuses the
 * attack card, which already reads a margin and rolls damage on a hit.
 */
async function activateDc({ actor, feat }) {
  if ( !readyToRoll(actor, feat) ) return;
  const dc = feat.system.defense.dc;
  const options = await promptRollOptions(`${feat.name}`, "DC", {
    targetValue: dc,
    specDieSize: feat.system.grantsSpecializationDie ? feat.system.specDieSize : "",
    specNote: "feat"
  });
  if ( !options ) return;

  await payCost(actor, feat);
  const built = buildFeatAttack(actor, feat);
  return rollAttackFrom({ actor, ...built, label: feat.name, ...options, targets: [] });
}
