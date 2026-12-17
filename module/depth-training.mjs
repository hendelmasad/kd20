/**
 * Depth Training & Mastery — the soft guards (core rules v0.49).
 *
 * A feat's Specialization Die climbs one ladder, d6 -> d8 -> d10 -> d12, one
 * rung at a time for a PC, with one feat per PC at d12. The same sheet builds
 * NPCs, which a GM often stats straight to d12, so NOTHING here blocks a change.
 * Like States and Follow-Ups, an unusual die-step is ANNOUNCED for the GM:
 *
 *   - a skip (more than one rung up in a single change), or
 *   - a second feat on the same actor reaching d12,
 *
 * posts a GM-only chat note. The persistent companion is the actor sheet's
 * warning while more than one feat sits at d12 (see actor-sheet.mjs).
 *
 * How it runs: preUpdateItem fires only on the client making the edit — the
 * one that can see both the old and the new size — so the note is worked out
 * there and carried in the update's options. updateItem then fires on every
 * client, and only the active GM's posts it, so a player who made the change
 * is neither the author nor a recipient and never sees the note.
 */

import { SPEC_DIE_SIZES } from "./config.mjs";

/** The update option that carries the note from the editor to the GM. */
const NOTE_OPTION = "kd20DieStepNotes";

/**
 * Which notes a die-step change deserves. Pure, for the tests.
 * @param {object} change
 * @param {string} change.actorName
 * @param {string} change.featName
 * @param {string} change.from          The old specDieSize.
 * @param {string} change.to            The new specDieSize.
 * @param {number} change.otherMastered How many OTHER die-granting feats on the actor are at d12.
 * @returns {string[]}  Plain-text notes; empty for a normal one-rung purchase or a step down.
 */
export function dieStepNotes({ actorName, featName, from, to, otherMastered = 0 }) {
  const a = SPEC_DIE_SIZES.indexOf(from);
  const b = SPEC_DIE_SIZES.indexOf(to);
  if ( (a < 0) || (b < 0) || (a === b) ) return [];
  const notes = [];
  if ( b - a > 1 ) {
    notes.push(`${actorName}: ${featName} set ${from} → ${to} in one step — fine for an NPC build; `
      + "for a PC, Depth Training / Mastery is one rung at a time.");
  }
  if ( (to === "d12") && (otherMastered > 0) ) {
    notes.push(`${actorName}: ${featName} is a second feat at d12 (Mastery). `
      + "Canon allows one per PC; NPCs and some tables may have more.");
  }
  return notes;
}

/**
 * Names of an actor's die-granting feats at d12, optionally leaving one out.
 * @param {Iterable<Item>} items
 * @param {string|null} [exceptId]
 * @returns {string[]}
 */
export function masteredFeatNames(items, exceptId = null) {
  const names = [];
  for ( const i of items ?? [] ) {
    if ( (i.type !== "feat") || (i.id === exceptId) ) continue;
    if ( i.system?.grantsSpecializationDie && (i.system.specDieSize === "d12") ) names.push(i.name);
  }
  return names;
}

/**
 * preUpdateItem: on the editing client, work out the note (if any) and attach
 * it to the update. Never returns false — nothing is blocked.
 */
export function onPreUpdateItem(item, changes, options) {
  if ( (item.type !== "feat") || !(item.parent instanceof Actor) ) return;
  const to = foundry.utils.getProperty(changes, "system.specDieSize");
  if ( to === undefined ) return;
  const grants = foundry.utils.getProperty(changes, "system.grantsSpecializationDie")
    ?? item.system.grantsSpecializationDie;
  if ( !grants ) return;
  const notes = dieStepNotes({
    actorName: item.parent.name,
    featName: item.name,
    from: item.system.specDieSize,
    to,
    otherMastered: masteredFeatNames(item.parent.items, item.id).length
  });
  if ( notes.length ) options[NOTE_OPTION] = notes;
}

/**
 * updateItem: on the active GM's client only, post the note as a whisper to
 * the GMs. Informational — it changes nothing.
 */
export async function onUpdateItem(item, changed, options) {
  const notes = options?.[NOTE_OPTION];
  if ( !Array.isArray(notes) || !notes.length || !game.user.isActiveGM ) return;
  const esc = foundry.utils.escapeHTML;
  return ChatMessage.create({
    speaker: { alias: "KD20 — Depth Training" },
    whisper: game.users.filter(u => u.isGM).map(u => u.id),
    content: `<div class="kd20-gm-note">${notes.map(n => `<p>${esc(n)}</p>`).join("")}`
      + "<p><em>GM note — informational only; nothing was blocked.</em></p></div>"
  });
}
