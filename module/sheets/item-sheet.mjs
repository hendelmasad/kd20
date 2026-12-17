/**
 * The KD20 Item sheet.
 *
 * One class serves all four item types. The template is chosen at render time
 * from the item's own type, so Gateway, Feat, Weapon and Armour each get their
 * own layout without needing separate sheet classes.
 */

const { HandlebarsApplicationMixin } = foundry.applications.api;
const { ItemSheetV2 } = foundry.applications.sheets;

import { FEAT_TYPES, FEAT_MECHANICS, ARMOUR_CATEGORIES, DIE_CHOICES, STAT_KEYS, STAT_LABELS, SAVE_KEYS, SAVE_LABELS, SAVE_STATS,
  FEAT_ROLL_MODES, FEAT_CHECKED_DEFENSES, FEAT_AMOUNT_DICE, FEAT_SCOPES, FEAT_PAYLOAD_COMBINE,
  FEAT_DAMAGE_SOURCES, STATE_LEVERS, ESCALATION_AXES,
  isValidDamageDice, normalizeDamageDice, specDieOptions } from "../config.mjs";

export default class KD20ItemSheet extends HandlebarsApplicationMixin(ItemSheetV2) {

  static DEFAULT_OPTIONS = {
    classes: ["kd20", "item"],
    position: { width: 520, height: "auto" },
    window: { resizable: true },
    form: { submitOnChange: true }
  };

  /** The template here is a placeholder; _configureRenderParts swaps it. */
  static PARTS = {
    body: { template: "systems/kd20/templates/item/gateway.hbs" }
  };

  /* -------------------------------------------- */

  /** Pick the template that matches this item's type. */
  _configureRenderParts(options) {
    const parts = super._configureRenderParts(options);
    parts.body.template = `systems/kd20/templates/item/${this.document.type}.hbs`;
    return parts;
  }

  /* -------------------------------------------- */

  async _prepareContext(options) {
    const context = await super._prepareContext(options);
    context.system = this.document.system;

    // Dropdown choices, passed in so the templates stay free of hardcoded lists.
    context.choices = {
      featTypes: FEAT_TYPES,
      dice: DIE_CHOICES,
      diceWithDefault: { "": "(same as damage die)", ...DIE_CHOICES },
      stats: Object.fromEntries(STAT_KEYS.map(k => [k, STAT_LABELS[k]])),
      statsWithNone: { "": "(none)", ...Object.fromEntries(STAT_KEYS.map(k => [k, STAT_LABELS[k]])) },
      featMechanics: FEAT_MECHANICS,
      armourCategories: ARMOUR_CATEGORIES,
      saves: { "": "(choose a Save)", ...SAVE_LABELS },
      // Active feats (core rules v0.47): the five slots.
      rollModes: FEAT_ROLL_MODES,
      defenses: FEAT_CHECKED_DEFENSES,
      amountDice: FEAT_AMOUNT_DICE,
      scopes: FEAT_SCOPES,
      payloadCombine: FEAT_PAYLOAD_COMBINE,
      damageSources: FEAT_DAMAGE_SOURCES,
      stateLevers: STATE_LEVERS,
      escalationAxes: ESCALATION_AXES,
      diceWithNone: { "": "(none)", ...DIE_CHOICES },
      opposedStats: { "": "(choose a stat)", ...Object.fromEntries(STAT_KEYS.map(k => [k, STAT_LABELS[k]])) }
    };

    // Feats (core rules v0.49): the Depth Training / Mastery dropdown.
    if ( this.document.type === "feat" ) {
      context.specDieOptions = specDieOptions(this.document.system.specDieSize);
    }

    // Gateways: the six Save-profile steps, shaped into a list for one loop.
    if ( this.document.type === "gateway" ) {
      context.saveProfile = SAVE_KEYS.map(key => ({
        key,
        label: SAVE_LABELS[key],
        stat: SAVE_STATS[key],
        value: this.document.system.saveProfile[key]
      }));
    }

    // Rich-text fields (description, effect, benefit) are edited with a toggled
    // <prose-mirror> editor, which displays this enriched HTML while closed.
    context.systemFields = this.document.system.schema.fields;
    context.disabled = !this.isEditable;
    context.enriched = {};
    for ( const [key, field] of Object.entries(context.systemFields) ) {
      if ( !(field instanceof foundry.data.fields.HTMLField) ) continue;
      context.enriched[key] = await foundry.applications.ux.TextEditor.implementation.enrichHTML(
        this.document.system[key], { relativeTo: this.document, secrets: this.document.isOwner }
      );
    }

    return context;
  }

  /* -------------------------------------------- */

  /**
   * Check a weapon's damage expression before saving. A bad one is dropped with
   * a clear warning (the rest of the form still saves) and the field reverts.
   */
  _processFormData(event, form, formData) {
    const data = super._processFormData(event, form, formData);
    if ( this.document.type === "feat" ) return this.#processFeatData(data);
    const raw = data.system?.damageDie;
    if ( (this.document.type !== "weapon") || (raw === undefined) ) return data;

    const expr = normalizeDamageDice(raw);
    if ( isValidDamageDice(expr) ) {
      data.system.damageDie = expr;
    } else {
      ui.notifications.warn(`KD20 | "${raw}" is not a valid damage dice expression. `
        + "Use dice and numbers joined by + or -, e.g. d6, 2d8, 1d10+1d6. The damage was not changed.");
      delete data.system.damageDie;
      this.render();
    }
    return data;
  }

  /* -------------------------------------------- */

  /**
   * Core rules v0.47: keep an active feat's slots consistent. An unchecked feat
   * is always opposed by "self"; a checked one never is. A bad damage
   * expression is dropped with a warning, as for weapons.
   */
  #processFeatData(data) {
    const system = data.system ?? {};
    const mode = system.rollMode ?? this.document.system.rollMode;
    const type = system.defense?.type ?? this.document.system.defense.type;
    if ( (mode === "unchecked") && (type !== "self") ) foundry.utils.setProperty(system, "defense.type", "self");
    if ( (mode === "checked") && (type === "self") ) foundry.utils.setProperty(system, "defense.type", "ac");

    const raw = system.payload?.damage?.die;
    if ( raw !== undefined ) {
      const expr = normalizeDamageDice(raw);
      if ( isValidDamageDice(expr) ) system.payload.damage.die = expr;
      else {
        ui.notifications.warn(`KD20 | "${raw}" is not a valid damage dice expression. `
          + "Use dice and numbers joined by + or -, e.g. d6, 2d8. The damage was not changed.");
        delete system.payload.damage.die;
        this.render();
      }
    }
    data.system = system;
    return data;
  }
}
