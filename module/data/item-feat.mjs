/**
 * Feat item data model — spec section 4b.
 *
 * A trained capability. In v1 feats are displayed, not auto-triggered: when a
 * player makes a roll they tick "apply a Specialization Die" themselves and the
 * system adds one d6. Auto-detecting which feat applies is a later enhancement.
 *
 * The exceptions are the AC feats (Armour Training, Unarmored Defense), which
 * are flat and always on, and Trained Save, which marks a Save as trained:
 * `mechanic` tells the character model to fold them into the computed AC and
 * Saves.
 *
 * Core rules v0.47: an ACTIVE feat (isActive) also carries the five slots of
 * "The Anatomy of an Active Feat" — Trigger (trigger + cost) · Roll (rollMode,
 * rollStat, grantsSpecializationDie, amountDie) · Opposed by (defense) ·
 * Payload · Escalation — and gets an Attack/Activate button on the sheet. The
 * one resolver that reads them is module/dice/active-feat.mjs.
 */

import { FEAT_TYPES, FEAT_MECHANICS, SAVE_LABELS, STAT_KEYS, STAT_LABELS, DIE_CHOICES,
  FEAT_ROLL_MODES, FEAT_DEFENSES, FEAT_AMOUNT_DICE, FEAT_SCOPES, FEAT_PAYLOAD_COMBINE,
  FEAT_DAMAGE_SOURCES, STATE_LEVERS, ESCALATION_AXES, SPEC_DIE_SIZES } from "../config.mjs";

const fields = foundry.data.fields;

/** The six stats as a choices object. */
const STAT_CHOICES = Object.fromEntries(STAT_KEYS.map(k => [k, STAT_LABELS[k]]));

export default class KD20FeatData extends foundry.abstract.TypeDataModel {

  static LOCALIZATION_PREFIXES = ["KD20.Feat"];

  static defineSchema() {
    return {
      description: new fields.HTMLField({ required: true, blank: true, initial: "" }),

      // v1 just stores the category.
      featType: new fields.StringField({
        required: true,
        blank: false,
        initial: "cluster",
        choices: FEAT_TYPES
      }),

      // When the feat's die or effect applies. Not auto-detected in v1 — the
      // GM and player decide.
      trigger: new fields.StringField({ required: true, blank: true, initial: "" }),

      effect: new fields.HTMLField({ required: true, blank: true, initial: "" }),

      // If true, this feat has a Specialization Die (its size is specDieSize).
      grantsSpecializationDie: new fields.BooleanField({ required: true, initial: true }),

      // Core rules v0.49, Depth Training & Mastery: the die's current rung on
      // the one ladder d6 -> d8 -> d10 -> d12. Owning the feat is d6; the rest is
      // bought in play. Ignored when grantsSpecializationDie is false.
      specDieSize: new fields.StringField({
        required: true, blank: false, initial: "d6", choices: SPEC_DIE_SIZES
      }),

      // v0.13.0: when true (and grantsSpecializationDie is true), this feat's
      // Specialization Die is added to the actor's initiative roll automatically
      // (Battle Awareness / Threat Scan). Detected by this flag, never by name.
      appliesToInitiative: new fields.BooleanField({ required: true, initial: false }),

      // Display only in v1.
      prerequisite: new fields.StringField({ required: true, blank: true, initial: "" }),

      costXp: new fields.NumberField({
        required: true, nullable: false, integer: true, initial: 20, min: 0
      }),

      // Devotion feats (KD20_Feats.md "Devotion Feats"): a god-granted feat is
      // marked by its deity and Vow. Blank deity = an ordinary feat. `dormant`
      // is the Breach Ladder's "lapse" state — the GM flips it; nothing here
      // automates the ladder, and a dormant feat is only shown as inactive.
      deity: new fields.StringField({ required: true, blank: true, initial: "" }),
      vow: new fields.StringField({ required: true, blank: true, initial: "" }),
      dormant: new fields.BooleanField({ required: true, initial: false }),

      // Core rules v0.39/v0.45: the few feats the character sheet acts on.
      // Blank `kind` = descriptive only. Each owned copy is one purchase:
      // Trained Save trains `save` (a Specialization Die, never a flat bonus;
      // once per Save); Armour Training adds +1 AC (max 2 copies count);
      // Unarmored Defense swaps the AC formula. Their requirements are checked
      // in the character model, not here.
      mechanic: new fields.SchemaField({
        kind: new fields.StringField({
          required: true, blank: true, initial: "", choices: FEAT_MECHANICS
        }),
        // Trained Save only: which Save this purchase trains.
        save: new fields.StringField({
          required: true, blank: true, initial: "",
          choices: { "": "(none)", ...SAVE_LABELS }
        })
      }),

      /* ------------------------------------------ */
      /*  Active feats (core rules v0.47)           */
      /* ------------------------------------------ */
      // The five slots of "The Anatomy of an Active Feat". A passive feat leaves
      // isActive false and the rest is ignored. Slot 1's prose lives in
      // `trigger` above; its cost is `cost` below. Slot 2's Specialization Die
      // is `grantsSpecializationDie` above (the die is a property of the feat).
      isActive: new fields.BooleanField({ required: true, initial: false }),

      // Slot 1, Trigger: what invoking it costs. Both may apply (Adrenaline Rush).
      cost: new fields.SchemaField({
        actionDice: new fields.NumberField({ required: true, nullable: false, integer: true, initial: 0, min: 0 }),
        oncePerCombat: new fields.BooleanField({ required: true, initial: false })
      }),

      // Slot 2, Roll.
      rollMode: new fields.StringField({ required: true, blank: false, initial: "checked", choices: FEAT_ROLL_MODES }),
      rollStat: new fields.StringField({ required: true, blank: false, initial: "str", choices: STAT_CHOICES }),
      // Unchecked only: the die for "how much" ("" = a flat amount).
      amountDie: new fields.StringField({ required: true, blank: true, initial: "", choices: FEAT_AMOUNT_DICE }),

      // Slot 3, Opposed by. Only the sub-field matching `type` is read.
      defense: new fields.SchemaField({
        type: new fields.StringField({ required: true, blank: false, initial: "ac", choices: FEAT_DEFENSES }),
        save: new fields.StringField({ required: true, blank: true, initial: "", choices: { "": "(choose a Save)", ...SAVE_LABELS } }),
        opposedStat: new fields.StringField({ required: true, blank: true, initial: "",
          choices: { "": "(choose a stat)", ...STAT_CHOICES } }),
        dc: new fields.NumberField({ required: true, nullable: false, integer: true, initial: 13 })
      }),

      // Slot 4, Payload: composed from a closed menu, joined by and/or.
      payload: new fields.SchemaField({
        combine: new fields.StringField({ required: true, blank: false, initial: "and", choices: FEAT_PAYLOAD_COMBINE }),
        scope: new fields.StringField({ required: true, blank: false, initial: "single", choices: FEAT_SCOPES }),
        damage: new fields.SchemaField({
          enabled: new fields.BooleanField({ required: true, initial: false }),
          source: new fields.StringField({ required: true, blank: false, initial: "feat", choices: FEAT_DAMAGE_SOURCES }),
          // A dice expression, as for weapons ("d8", "2d6").
          die: new fields.StringField({ required: true, blank: false, initial: "d6" }),
          stat: new fields.StringField({ required: true, blank: true, initial: "", choices: { "": "(none)", ...STAT_CHOICES } }),
          // Wrath of the Unbroken Blade: one extra die the size of the weapon's damage die.
          extraWeaponDie: new fields.BooleanField({ required: true, initial: false })
        }),
        // A State is ANNOUNCED on the chat card; the GM applies it. Not tracked.
        state: new fields.SchemaField({
          name: new fields.StringField({ required: true, blank: true, initial: "" }),
          lever: new fields.StringField({ required: true, blank: true, initial: "", choices: STATE_LEVERS }),
          // The Modifier lever's Ladder value (e.g. -3). 0 = no number.
          value: new fields.NumberField({ required: true, nullable: false, integer: true, initial: 0, min: -5, max: 5 }),
          // The Permission lever: what they can't / must / may now do.
          effect: new fields.StringField({ required: true, blank: true, initial: "" }),
          endsWhen: new fields.StringField({ required: true, blank: true, initial: "" })
        }),
        // A bare Ladder value where no named State is wanted (Ward).
        modifier: new fields.SchemaField({
          value: new fields.NumberField({ required: true, nullable: false, integer: true, initial: 0, min: -5, max: 5 }),
          appliesTo: new fields.StringField({ required: true, blank: true, initial: "" })
        }),
        // HP restored: the amount-die's roll plus `flat`.
        heal: new fields.SchemaField({
          enabled: new fields.BooleanField({ required: true, initial: false }),
          flat: new fields.NumberField({ required: true, nullable: false, integer: true, initial: 0, min: 0 })
        })
      }),

      // Slot 5, Escalation: what Decisive / Supreme add. Checked feats only.
      escalation: new fields.SchemaField({
        precisionDie: new fields.StringField({ required: true, blank: true, initial: "",
          choices: { "": "(none)", ...DIE_CHOICES } }),
        followUp: new fields.BooleanField({ required: true, initial: false }),
        axis: new fields.StringField({ required: true, blank: true, initial: "", choices: ESCALATION_AXES }),
        // The authored result at each tier, announced on the card.
        decisive: new fields.StringField({ required: true, blank: true, initial: "" }),
        supreme: new fields.StringField({ required: true, blank: true, initial: "" })
      })
    };
  }

  /* -------------------------------------------- */

  /** An active feat that attacks (checked vs. AC) gets an "Attack" button. */
  get isAttack() {
    return this.isActive && (this.rollMode === "checked") && (this.defense.type === "ac");
  }

  /** The label on the character sheet's button: "Attack" or "Activate". */
  get activateLabel() {
    return this.isAttack ? "Attack" : "Activate";
  }

  /**
   * Action Dice spent on activation. An unchecked feat whose amount die is
   * "the spent Action Die" (Adrenaline Rush) spends at least that one die.
   */
  get actionDieCost() {
    const usesDie = (this.rollMode === "unchecked") && (this.amountDie === "actionDie");
    return Math.max(this.cost.actionDice, usesDie ? 1 : 0);
  }

  /** Slot 3 as actually resolved: an unchecked feat is always self. */
  get effectiveDefense() {
    return this.rollMode === "unchecked" ? "self" : this.defense.type;
  }

  // Core rules v0.49: mastery is no longer a second die — it is the d12 rung
  // of specDieSize (see Depth Training & Mastery). featType "master" is kept
  // as a category label only.
}
