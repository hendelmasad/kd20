/**
 * One-off compendium seeding.
 *
 * The four KD20 compendium packs are declared in system.json and created empty
 * by Foundry on first load. This helper fills them with the reference content
 * from the design docs so there is something real to drag onto a sheet.
 *
 * This runs automatically once per world on first load. You can also re-run it
 * by hand from the console:   game.kd20.seedCompendiums()
 *
 * It is safe to run more than once — entries that already exist by name are
 * skipped rather than duplicated. Pass {force: true} to add them again anyway,
 * or {refresh: true} to overwrite existing entries with the content below.
 *
 * The packs live in the system folder, so they outlive any one world: a content
 * change must refresh the entries already in them, not just add new ones.
 *
 * All content below is taken from the design docs (Implementation Spec section 8
 * and KD20_Feats.md), not invented.
 */

/**
 * Bump this whenever the content below changes. On the next load the GM's client
 * adds any new entries and refreshes existing ones (matched by name) to match.
 * Only the compendium packs are touched; world Items and Actors never are.
 *
 * 8: core rules v0.36-v0.39 — stat-name Saves (Warrior and Guardian profiles
 * re-seeded), Hardened Save, Armour Training, Unarmored Defense.
 * 9: equippable Armour items and the starter armour catalogue.
 * 10: core rules v0.45 — the seven named Saves (all five gateway profiles
 * re-seeded) and Hardened Save retired for Trained Save.
 * 11: core rules v0.47 — active feats. The five slots on Bolt, Blast, Ward,
 * Taunt, Guardian's Reach, Rattled and Adrenaline Rush; new Devotion feats
 * Smite and Wrath of the Unbroken Blade (Kael).
 * 12: core rules v0.49 — Depth Training & Mastery. Every die-granting feat
 * states specDieSize "d6" explicitly; training above d6 is bought in play.
 * 13: v0.13.0 — Battle Awareness is flagged appliesToInitiative, so its
 * Specialization Die joins the initiative roll automatically.
 */
export const CONTENT_VERSION = "13";

/** KD20_Feats.md, Adept "Spells and Trappings" — shared by the Bolt and Blast descriptions. */
const TRAPPINGS_HTML = "<p><strong>The trapping suggests the rider.</strong> On a Decisive or "
  + "Supreme cast, the spell's Follow-Up may impose a State that flows from its trapping "
  + "(GM-approved, from the standard menu):</p>"
  + "<table><thead><tr><th>Trapping</th><th>Suggested Decisive/Supreme rider</th></tr></thead><tbody>"
  + "<tr><td>Frost / cold</td><td><strong>Slow</strong> (Permission)</td></tr>"
  + "<tr><td>Fire</td><td><strong>−3 \"burning\"</strong> (Modifier) or ongoing damage</td></tr>"
  + "<tr><td>Force / thunder</td><td><strong>Prone</strong> (knockback) or <strong>Deafened</strong></td></tr>"
  + "<tr><td>Lightning</td><td>briefly <strong>Stunned</strong> <em>(strong — GM gates tightly)</em></td></tr>"
  + "<tr><td>Shadow / necrotic</td><td><strong>−3 \"withered\"</strong> (Modifier)</td></tr>"
  + "<tr><td>Light / radiant</td><td>briefly <strong>Blind</strong></td></tr>"
  + "</tbody></table>"
  + "<p>Trappings are otherwise pure fiction: igniting barrels or melting a lock is a GM "
  + "adjudication like any fictional bid, not a spell rule.</p>";

/** Exported so the build-time verification script can validate it against the schemas. */
export const PACK_CONTENT = {

  /* -------------------------------------------- */

  "kd20.gateways": [
    {
      name: "Warrior",
      type: "gateway",
      img: "icons/svg/sword.svg",
      system: {
        hpBonus: 6,
        // KD20_Rules.md v0.45, Gateway Save Profiles: two +3, one +1, one -3, the rest 0.
        saveProfile: { standFirm: 1, evade: 0, endure: 3, clearMind: -3, seeThrough: 0, beBrave: 3, ironWill: 0 },
        costXp: 30,
        benefit: "<p>You are <strong>never unarmed</strong> — your body itself is a weapon "
          + "(unarmed strikes count as a weapon you are trained with, damage d4, and you may "
          + "take weapon feats for it).</p><p>In addition, <strong>once per turn, when you "
          + "would spend an Action Die to boost a melee attack roll, treat that die as if you "
          + "rolled at least a 4</strong>.</p>",
        description: "<p><em>You have dedicated yourself to the art of close combat — through "
          + "formal training, hard experience, or sheer bloody-mindedness, you understand "
          + "fighting in a way most people never will.</em></p>"
          + "<p>Transformative Moment: a life genuinely introduced to the calling of arms.</p>"
      }
    },
    {
      name: "Scout",
      type: "gateway",
      img: "icons/svg/wingfoot.svg",
      system: {
        hpBonus: 4,
        // KD20_Rules.md v0.45, Gateway Save Profiles: two +3, one +1, one -3, the rest 0.
        saveProfile: { standFirm: 1, evade: 3, endure: 0, clearMind: 0, seeThrough: 3, beBrave: 0, ironWill: -3 },
        costXp: 30,
        benefit: "<p>You may <strong>attempt Stealth even while observed</strong>, so long as "
          + "there is <em>any</em> shadow, cover, or distraction to work with — a permission "
          + "others don't have.</p><p>In addition, <strong>once per turn, when you spend an "
          + "Action Die to boost a Stealth or Perception roll, treat that die as if you rolled at "
          + "least a 4</strong>.</p>",
        description: "<p><em>You are at home in the shadows and the wilderness. You move where "
          + "others cannot, see what others miss, and are gone before anyone knew you were "
          + "there.</em></p>"
          + "<p>Transformative Moment: a life spent reading the land and living unseen.</p>"
      }
    },
    {
      name: "Adept",
      type: "gateway",
      img: "icons/svg/book.svg",
      system: {
        hpBonus: 2,
        // KD20_Rules.md v0.45, Gateway Save Profiles: two +3, one +1, one -3, the rest 0.
        saveProfile: { standFirm: 0, evade: 0, endure: -3, clearMind: 3, seeThrough: 3, beBrave: 0, ironWill: 1 },
        costXp: 30,
        benefit: "<p>You can <strong>work magic at all</strong> — the base permission that "
          + "spellcasting requires; without an arcane gateway a character cannot take spell-feats "
          + "(they may still attempt found <em>rituals</em>, which are treasure, not feats). "
          + "<strong>The Adept's casting stat is Intelligence</strong> — its Spellcasting roll is "
          + "<strong>1d20 + int</strong> (Spellcasting is gateway-determined; the Adept learns magic "
          + "by study).</p><p>In addition, <strong>once per turn, when you spend an Action Die to "
          + "boost a Spellcasting roll, treat that die as if you rolled at least a 4</strong>.</p>",
        description: "<p><em>You have learned to reach past the ordinary and shape force by will "
          + "and study. Where others swing steel, you speak the world into doing what you want — a "
          + "bolt of ice, a burst of flame, a ward against harm.</em></p>"
          + "<p>Transformative Moment: a mind genuinely opened to the working of magic — an "
          + "apprenticeship, a revelation, a bargain.</p>"
      }
    },
    {
      name: "Guardian",
      type: "gateway",
      img: "icons/svg/holy-shield.svg",
      system: {
        hpBonus: 6,
        // KD20_Rules.md v0.45, Gateway Save Profiles: two +3, one +1, one -3, the rest 0.
        saveProfile: { standFirm: 3, evade: -3, endure: 3, clearMind: 0, seeThrough: 0, beBrave: 0, ironWill: 1 },
        costXp: 30,
        benefit: "<p><strong>Interpose</strong> — once per round, when an ally within your reach "
          + "is hit by an attack, you may <strong>react</strong> (spend <strong>1 Action "
          + "Die</strong>) to take the hit in their place (the damage and any Follow-Up land on "
          + "you instead).</p><p>In addition, <strong>once per turn, when you spend an Action Die "
          + "to boost a Stand Firm Save roll, treat that die as if you rolled at least a "
          + "4</strong>.</p>",
        description: "<p><em>You put yourself between danger and the people who need protecting. "
          + "You hold the line when others break. You are the reason the party survives.</em></p>"
          + "<p>Transformative Moment: a moment that made protecting others your purpose.</p>"
      }
    },
    {
      name: "Face",
      type: "gateway",
      img: "icons/svg/card-joker.svg",
      system: {
        hpBonus: 2,
        // KD20_Rules.md v0.45, Gateway Save Profiles: two +3, one +1, one -3, the rest 0.
        saveProfile: { standFirm: 0, evade: 0, endure: -3, clearMind: 0, seeThrough: 1, beBrave: 3, ironWill: 3 },
        costXp: 30,
        benefit: "<p>You always <strong>read the emotional state and immediate wants</strong> of "
          + "anyone you speak with — not their secrets, but their mood and motive right now (the "
          + "GM tells you).</p><p>In addition, <strong>once per turn, when you spend an Action Die "
          + "to boost a social roll (Persuasion, Presence or Deception — all Charisma), treat that "
          + "die as if you rolled at least a 4</strong>.</p>",
        description: "<p><em>People are your instrument. You read them, move them, charm them, "
          + "deceive them, and inspire them — sometimes all at once. You are never the most "
          + "dangerous person in a fight. You are frequently the most dangerous person in the "
          + "building.</em></p>"
          + "<p>Transformative Moment: a life that taught you to read and move people.</p>"
          + "<p>Face is the generic social-operator gateway. Specific social identities — "
          + "<strong>Merchant, Noble, Con Artist, Diplomat</strong> — are flavours of it, which a "
          + "campaign may stamp on via the optional cultural/profession layer. Whether your "
          + "charm is honest, silver-tongued deception, or commercial savvy is your chosen "
          + "fiction.</p>"
      }
    }
  ],

  /* -------------------------------------------- */

  "kd20.feats": [
    {
      name: "Weapon Master",
      type: "feat",
      img: "icons/svg/sword.svg",
      system: {
        featType: "cluster",
        costXp: 20,
        grantsSpecializationDie: true,
        specDieSize: "d6",
        prerequisite: "Warrior",
        trigger: "Attacking with a chosen weapon type (blades, axes, blunt, polearms, bows "
          + "or unarmed — pick one per purchase).",
        effect: "<p>Add a <strong>Specialization Die</strong> to the attack roll.</p>",
        description: "<p>May be taken multiple times, once per weapon type.</p>"
      }
    },
    {
      name: "Brutal Strike",
      type: "feat",
      img: "icons/svg/target.svg",
      system: {
        featType: "cluster",
        costXp: 20,
        // This feat widens the Follow-Up menu; it does not grant a die.
        grantsSpecializationDie: false,
        prerequisite: "Warrior · STR 14; requires Weapon Master",
        trigger: "A Decisive or Supreme melee attack.",
        effect: "<p>The hit's <strong>Follow-Up</strong> may impose a State that flows from "
          + "the blow — your choice of <strong>Prone</strong>, <strong>Disarmed</strong>, or a "
          + "Modifier-lever −3 \"staggered\".</p><p>On a Supreme, the Follow-Up comes "
          + "<em>in addition</em> to the Precision Die.</p>",
        description: ""
      }
    },
    {
      name: "Steel Discipline",
      type: "feat",
      img: "icons/svg/statue.svg",
      system: {
        featType: "cluster",
        costXp: 20,
        grantsSpecializationDie: true,
        specDieSize: "d6",
        prerequisite: "Warrior; requires a Trained Save (Stand Firm) — or grants one",
        trigger: "You are subjected to a physical effect you resist with your Stand Firm Save.",
        effect: "<p>Add a <strong>Specialization Die</strong> to the Stand Firm Save (this feat itself counts as "
          + "training Stand Firm).</p>"
          + "<p>On a <strong>Decisive</strong> resist, you may immediately make a "
          + "<strong>free contest</strong> (a Follow-Up) against the source of the effect.</p>",
        description: ""
      }
    },
    {
      name: "Battle Awareness",
      type: "feat",
      img: "icons/svg/eye.svg",
      system: {
        featType: "cluster",
        costXp: 20,
        grantsSpecializationDie: true,
        specDieSize: "d6",
        appliesToInitiative: true,
        prerequisite: "Warrior",
        trigger: "The start of combat, and Perception rolls made during combat.",
        effect: "<p>You cannot be <strong>surprised</strong>, and you add a "
          + "<strong>Specialization Die</strong> to initiative and to in-combat Perception rolls.</p>",
        description: ""
      }
    },
    {
      name: "Cleave",
      type: "feat",
      img: "icons/svg/thrust.svg",
      system: {
        featType: "cluster",
        costXp: 20,
        // Grants a free Follow-Up attack, not a die.
        grantsSpecializationDie: false,
        prerequisite: "Warrior · STR 13; requires Weapon Master",
        trigger: "You drop an enemy to 0 HP with a melee attack.",
        effect: "<p>Take a <strong>free Follow-Up attack</strong> against another enemy within "
          + "your Zone of Control. This attack cannot itself trigger Cleave.</p>",
        description: ""
      }
    },
    {
      name: "Iron Resilience",
      type: "feat",
      img: "icons/svg/regen.svg",
      system: {
        featType: "cluster",
        costXp: 20,
        grantsSpecializationDie: false,
        prerequisite: "Warrior · CON 13; requires a Trained Save (Stand Firm) or Steel Discipline",
        trigger: "(Active — costs 1 Action Die) The moment you would be reduced to 0 HP "
          + "(defeated).",
        effect: "<p>Spend <strong>1 Action Die</strong> to instead remain standing at 1 HP with "
          + "one action left before defeat.</p><p>Additionally (passive): physical "
          + "<strong>States</strong> afflicting you end <strong>one step / one turn faster</strong> "
          + "than they otherwise would.</p>",
        description: ""
      }
    },
    {
      name: "Veteran's Eye",
      type: "feat",
      img: "icons/svg/dice-target.svg",
      system: {
        featType: "cluster",
        costXp: 20,
        // Pure GM narration; no die.
        grantsSpecializationDie: false,
        prerequisite: "Warrior; requires any three other Warrior feats",
        trigger: "Combat begins, and you can see a foe.",
        effect: "<p>The GM tells you <strong>one</strong> of: the foe's approximate power level, "
          + "its most dangerous ability, or its most obvious weakness — your choice. Pure "
          + "GM-narration; no die.</p>",
        description: ""
      }
    },
    {
      name: "Adrenaline Rush",
      type: "feat",
      img: "icons/svg/heal.svg",
      system: {
        featType: "cluster",
        costXp: 20,
        // Spends an Action Die to heal; it does not add a Specialization Die.
        grantsSpecializationDie: false,
        prerequisite: "Warrior",
        trigger: "(Active — costs 1 Action Die) Once per combat scene, as the adrenaline hits.",
        effect: "<p>Spend <strong>1 Action Die</strong> and <strong>heal HP equal to that die's "
          + "roll</strong> (a d6 — recovering stamina, grit, and second wind, not knitting flesh).</p>",
        // Core rules v0.47: 1 AD, once per combat · unchecked (amount = the
        // Action Die) · self · heal.
        isActive: true,
        rollMode: "unchecked",
        amountDie: "actionDie",
        cost: { actionDice: 1, oncePerCombat: true },
        defense: { type: "self" },
        payload: { heal: { enabled: true } },
        description: "<p>Shared-library martial feat — available to other fighter-type gateways' "
          + "menus, but not mandatory on each.</p>"
      }
    },
    {
      name: "Ghost Step",
      type: "feat",
      img: "icons/svg/sound-off.svg",
      system: {
        featType: "cluster",
        costXp: 20,
        grantsSpecializationDie: true,
        specDieSize: "d6",
        prerequisite: "Scout; requires Stealth-based movement in your kit",
        trigger: "Moving while hidden or trying to stay unheard.",
        effect: "<p><em>(Permission + Modifier)</em> Your movement makes <strong>no sound</strong> "
          + "regardless of surface — anyone trying to detect you <em>by hearing</em> cannot, and "
          + "you add a <strong>Specialization Die</strong> to Stealth rolls that turn on staying "
          + "unheard.</p>",
        description: ""
      }
    },
    {
      name: "Ambush Predator",
      type: "feat",
      img: "icons/svg/trap.svg",
      system: {
        featType: "cluster",
        costXp: 20,
        grantsSpecializationDie: true,
        specDieSize: "d6",
        prerequisite: "Scout · DEX 14; requires Ghost Step",
        trigger: "Attacking a target that is unaware of you (from concealment/surprise).",
        effect: "<p>Add a <strong>Specialization Die</strong> to that first attack, "
          + "<strong>and</strong> a Decisive/Supreme ambush hit may take a "
          + "<strong>Follow-Up</strong> imposing a State (Prone, staggered −3, or — if the "
          + "fiction supports it — briefly <strong>Stunned</strong>).</p>",
        description: ""
      }
    },
    {
      name: "Tracker",
      type: "feat",
      img: "icons/svg/pawprint.svg",
      system: {
        featType: "cluster",
        costXp: 20,
        grantsSpecializationDie: true,
        specDieSize: "d6",
        prerequisite: "Scout · WIS 13",
        trigger: "Following a trail or tracking a quarry.",
        effect: "<p>Add a <strong>Specialization Die</strong> to tracking rolls; you can follow "
          + "trails up to a week old, and on an extended tracking task the GM grants extra "
          + "<strong>margin for error</strong> before consequences trigger.</p>",
        description: ""
      }
    },
    {
      name: "Vanish",
      type: "feat",
      img: "icons/svg/invisible.svg",
      system: {
        featType: "cluster",
        costXp: 20,
        // A Permission-State, not a die.
        grantsSpecializationDie: false,
        prerequisite: "Scout · DEX 14; requires Ghost Step",
        trigger: "(Active — costs 1 Action Die) As your Action, in any environment with cover, "
          + "shadow, or a distraction.",
        effect: "<p><em>(Permission)</em> You become <strong>Hidden</strong> even in plain sight — "
          + "a Permission-State that lasts until you act or circumstances change.</p>",
        description: ""
      }
    },
    {
      name: "Eagle Eye",
      type: "feat",
      img: "icons/svg/wing.svg",
      system: {
        featType: "cluster",
        costXp: 20,
        grantsSpecializationDie: true,
        specDieSize: "d6",
        prerequisite: "Scout · WIS 14; requires Tracker or a Perception feat",
        trigger: "Perception rolls limited by distance or darkness; and passive awareness.",
        effect: "<p><em>(Permission + Modifier)</em> Distance and darkness no longer hinder your "
          + "Perception; you <strong>passively notice</strong> concealed things (the GM tells you "
          + "<em>something</em> is there, not what); and you can read lips at any distance you "
          + "can see a face clearly.</p><p>Add a <strong>Specialization Die</strong> when "
          + "actively searching.</p>",
        description: ""
      }
    },
    {
      name: "Wilderness Craft",
      type: "feat",
      img: "icons/svg/oak.svg",
      system: {
        featType: "cluster",
        costXp: 20,
        // A Permission: survival rolls are switched off, not boosted.
        grantsSpecializationDie: false,
        prerequisite: "Scout · WIS 13; requires Tracker",
        trigger: "Sustaining yourself and companions in a natural environment.",
        effect: "<p><em>(Permission)</em> You can feed, water, and shelter <strong>yourself and "
          + "up to four companions indefinitely</strong> in any natural environment — routine "
          + "survival simply isn't in question for your group.</p>",
        description: ""
      }
    },
    {
      name: "Shadow Network",
      type: "feat",
      img: "icons/svg/cowled.svg",
      system: {
        featType: "cluster",
        costXp: 20,
        // Pure GM narration; no die.
        grantsSpecializationDie: false,
        prerequisite: "Scout · CHA 13; requires any three other Scout feats",
        trigger: "(Active — costs 1 Action Die of a fresh session's pool, or GM discretion "
          + "between adventures) You consult your contacts about a region you've previously "
          + "operated in.",
        effect: "<p>Ask the GM <strong>one question</strong> about the location, movements, or "
          + "activities of any person or group in that region; the GM answers honestly with the "
          + "best information your network could realistically have.</p>",
        description: ""
      }
    },
    {
      name: "Bolt",
      type: "feat",
      img: "icons/svg/lightning.svg",
      system: {
        featType: "cluster",
        costXp: 20,
        grantsSpecializationDie: true,
        specDieSize: "d6",
        prerequisite: "Adept · INT 13",
        trigger: "You cast it at a single target in range (a ranged spell attack).",
        effect: "<p>Attack <strong>1d20 + int + a Specialization Die</strong>; on a hit, "
          + "<strong>d8 + int</strong> damage, <strong>Precision d8</strong> on a "
          + "Decisive/Supreme. Range ~15 units.</p><p>A Decisive/Supreme Follow-Up may impose the "
          + "trapping's rider State (see below).</p>",
        description: "<p>Choose a trapping at purchase; may be taken again with a different "
          + "trapping.</p>" + TRAPPINGS_HTML,
        // Core rules v0.47 worked mapping: Action · d20 + int + Spec · AC ·
        // d8 + int, single · Precision d8; + trapping State.
        isActive: true,
        rollMode: "checked",
        rollStat: "int",
        defense: { type: "ac" },
        payload: { scope: "single", damage: { enabled: true, source: "feat", die: "d8", stat: "int" } },
        escalation: {
          precisionDie: "d8",
          followUp: true,
          decisive: "The Follow-Up may impose the trapping's rider State (see the trappings table).",
          supreme: "Precision Die and the Follow-Up: the trapping's rider State."
        }
      }
    },
    {
      name: "Blast",
      type: "feat",
      img: "icons/svg/explosion.svg",
      system: {
        featType: "cluster",
        costXp: 20,
        // Targets resist the caster's total; no Specialization Die is added.
        grantsSpecializationDie: false,
        prerequisite: "Adept · INT 14; requires Bolt",
        trigger: "You cast it at an area (a burst ~3 units across, or a cone) within range.",
        effect: "<p>Every actor in the area makes an <strong>Evade</strong> Save (1d20 + dex + "
          + "their gateway profile vs. your cast total). On a failure: <strong>d6 + int</strong> damage. On your "
          + "<strong>Decisive/Supreme</strong> cast, those who failed also suffer the trapping's "
          + "rider State (see below).</p><p>The Precision Die does not apply to area spells.</p>",
        description: "<p>Choose a trapping at purchase; may be retaken with a different "
          + "trapping.</p>" + TRAPPINGS_HTML,
        // Core rules v0.47: Action · d20 + int · Evade Save · d6 + int, area,
        // no Precision · + trapping State on failers.
        isActive: true,
        rollMode: "checked",
        rollStat: "int",
        defense: { type: "save", save: "evade" },
        payload: { scope: "area", damage: { enabled: true, source: "feat", die: "d6", stat: "int" } },
        escalation: {
          followUp: false,
          decisive: "Those who failed also suffer the trapping's rider State.",
          supreme: "Those who failed also suffer the trapping's rider State."
        }
      }
    },
    {
      name: "Ward",
      type: "feat",
      img: "icons/svg/mage-shield.svg",
      system: {
        featType: "cluster",
        costXp: 20,
        // A Modifier-Ladder step on someone else's roll, not a die.
        grantsSpecializationDie: false,
        prerequisite: "Adept · INT 13",
        trigger: "(Active — costs 1 Action Die) As a reaction to an incoming attack or harmful "
          + "effect against you or an ally in reach.",
        effect: "<p><em>(Modifier)</em> Conjure a shield of force — impose a <strong>−3 "
          + "(Solid)</strong> hindrance on the attacker's roll, or grant <strong>+3</strong> to an "
          + "ally's Save against the effect.</p>",
        description: "",
        // A reaction: no roll of its own, just the Modifier, announced.
        isActive: true,
        rollMode: "unchecked",
        cost: { actionDice: 1 },
        defense: { type: "self" },
        payload: { modifier: { value: -3, appliesTo: "on the attacker's roll — or +3 to an ally's Save against the effect" } }
      }
    },
    {
      name: "Cantrip",
      type: "feat",
      img: "icons/svg/light.svg",
      system: {
        featType: "cluster",
        costXp: 20,
        grantsSpecializationDie: false,
        prerequisite: "Adept · INT 11",
        trigger: "Minor magical effects at will — light a flame, chill a drink, lift a small "
          + "object, send a whisper, mend a crack.",
        effect: "<p><em>(Permission)</em> You can produce small, non-combat magical effects "
          + "appropriate to your study, no roll needed when there are no stakes; a contested or "
          + "risky use rolls <strong>1d20 + int</strong>.</p>",
        description: ""
      }
    },
    {
      name: "Shield Wall",
      type: "feat",
      img: "icons/svg/shield.svg",
      system: {
        featType: "cluster",
        costXp: 20,
        // Modifier-Ladder steps on others' rolls, not a die.
        grantsSpecializationDie: false,
        prerequisite: "Guardian; requires a shield equipped",
        trigger: "Enemies attacking allies adjacent to you, while you wield a shield.",
        effect: "<p><em>(Modifier)</em> Adjacent enemies attacking your allies suffer "
          + "<strong>−3</strong> (a Solid hindrance); adjacent allies gain <strong>+3</strong> to "
          + "resist area effects.</p>",
        description: ""
      }
    },
    {
      name: "Taunt",
      type: "feat",
      img: "icons/svg/terror.svg",
      system: {
        featType: "cluster",
        costXp: 20,
        grantsSpecializationDie: false,
        prerequisite: "Guardian",
        trigger: "(Active — costs 1 Action Die) An enemy that can see and hear you.",
        effect: "<p>Make a <strong>contest</strong> — your Presence/Persuasion vs. the target's "
          + "<strong>Be Brave</strong> Save (you goad its courage and pride). On a win, the enemy must direct its <strong>next "
          + "action at you</strong> rather than your allies; on a <strong>Decisive</strong> win, it "
          + "cannot ignore you for a second round.</p>",
        description: "",
        // Core rules v0.47: reaction (1 AD) · d20 + cha · Be Brave Save ·
        // Permission-State "must target you" · duration up.
        isActive: true,
        rollMode: "checked",
        rollStat: "cha",
        cost: { actionDice: 1 },
        defense: { type: "save", save: "beBrave" },
        payload: { state: { name: "Taunted", lever: "permission",
          effect: "must direct its next action at you rather than your allies", endsWhen: "after its next action" } },
        escalation: { axis: "duration", decisive: "It cannot ignore you for a second round." }
      }
    },
    {
      name: "Bulwark",
      type: "feat",
      img: "icons/svg/anchor.svg",
      system: {
        featType: "cluster",
        costXp: 20,
        grantsSpecializationDie: false,
        prerequisite: "Guardian · CON 13; requires a Trained Save (Stand Firm) or Steel Discipline",
        trigger: "An enemy tries to push, trip, knock down, or reposition you (a Universal "
          + "Maneuver against you).",
        effect: "<p><em>(Permission + Modifier)</em> You <strong>cannot be moved against your "
          + "will</strong> by physical force while conscious; forced-movement maneuvers against "
          + "you suffer <strong>−5</strong> (a Major hindrance).</p>",
        description: ""
      }
    },
    {
      name: "Guardian's Reach",
      type: "feat",
      img: "icons/svg/wall-direction.svg",
      system: {
        featType: "cluster",
        costXp: 20,
        grantsSpecializationDie: false,
        prerequisite: "Guardian; requires a Perception feat or Scout/Warrior cross-training",
        trigger: "Interposing (your gateway benefit), and warning an ally of danger.",
        effect: "<p>You may <strong>interpose for allies within a few units</strong>, not just "
          + "adjacent ones.</p><p>Additionally (active — costs <strong>1 Action Die</strong>): "
          + "call out a warning that grants one ally a <strong>free Evade</strong> Save "
          + "against an effect they'd otherwise have no chance to avoid.</p>",
        description: "",
        // The button is the active warning (1 AD); the longer interpose reach
        // is always on and stays descriptive.
        isActive: true,
        rollMode: "unchecked",
        cost: { actionDice: 1 },
        defense: { type: "self" },
        payload: { state: { name: "Warned", lever: "permission",
          effect: "one ally gets a free Evade Save against an effect they'd otherwise have no chance to avoid" } }
      }
    },
    {
      name: "Retribution",
      type: "feat",
      img: "icons/svg/fire-shield.svg",
      system: {
        featType: "cluster",
        costXp: 20,
        grantsSpecializationDie: true,
        specDieSize: "d6",
        prerequisite: "Guardian; requires Shield Wall or a Warrior weapon feat",
        trigger: "You take a hit while interposing for an ally (your gateway benefit).",
        effect: "<p>Your <strong>next melee attack against that attacker</strong> gains a "
          + "<strong>Specialization Die</strong> — the fury of the protector.</p>",
        description: ""
      }
    },
    {
      name: "Unbreakable",
      type: "feat",
      img: "icons/svg/stoned.svg",
      system: {
        featType: "cluster",
        costXp: 20,
        grantsSpecializationDie: false,
        prerequisite: "Guardian · CON 14; requires Bulwark (which already carries the Trained Save gate)",
        trigger: "(Active — costs 1 Action Die) The moment you would be reduced to 0 HP "
          + "(defeated).",
        effect: "<p>Spend <strong>1 Action Die</strong> to instead drop to <strong>1 HP</strong> "
          + "and remain standing, with one action left before defeat.</p><p>Fires "
          + "<em>before</em> the 0-HP Defeat Options.</p>",
        description: ""
      }
    },
    {
      name: "Iron Aegis",
      type: "feat",
      img: "icons/svg/aura.svg",
      system: {
        featType: "cluster",
        costXp: 20,
        // The d6 goes on allies' Save rolls, not the Guardian's own.
        grantsSpecializationDie: false,
        prerequisite: "Guardian; requires any three other Guardian feats",
        trigger: "Allies within your reach, while you are conscious and not defeated.",
        effect: "<p>Allies within reach add a <strong>Specialization Die to their Save "
          + "rolls</strong> — your steadying presence.</p>",
        description: ""
      }
    },
    {
      name: "Silver Tongue",
      type: "feat",
      img: "icons/svg/sound.svg",
      system: {
        featType: "cluster",
        costXp: 20,
        grantsSpecializationDie: true,
        specDieSize: "d6",
        prerequisite: "Face · CHA 13",
        trigger: "A Persuasion roll where you're working someone around to your view.",
        effect: "<p>Add a <strong>Specialization Die</strong> to the Persuasion roll; on a success "
          + "the target believes the conclusion is <strong>their own idea</strong> (they don't "
          + "realise they were persuaded).</p>",
        description: ""
      }
    },
    {
      name: "Read the Room",
      type: "feat",
      img: "icons/svg/tankard.svg",
      system: {
        featType: "cluster",
        costXp: 20,
        // Pure GM narration; no roll, no die.
        grantsSpecializationDie: false,
        prerequisite: "Face; requires a Perception or Insight feat",
        trigger: "Entering a social situation.",
        effect: "<p><em>(GM narration)</em> The GM tells you <strong>who holds real power, who "
          + "is most persuadable, and the underlying tension</strong> in the room — no roll.</p>",
        description: ""
      }
    },
    {
      name: "Impostor",
      type: "feat",
      img: "icons/svg/mystery-man-black.svg",
      system: {
        featType: "cluster",
        costXp: 20,
        // A Permission: the routine roll is switched off, not boosted.
        grantsSpecializationDie: false,
        prerequisite: "Face · CHA 14; requires Silver Tongue",
        trigger: "Maintaining a false identity.",
        effect: "<p><em>(Permission)</em> You can convincingly inhabit an assumed identity; "
          + "holding the imposture needs <strong>no roll</strong> under normal circumstances. "
          + "Only careful investigation or confrontation by someone who knows your true face "
          + "forces a <strong>contest</strong>.</p>",
        description: ""
      }
    },
    {
      name: "The Right People",
      type: "feat",
      img: "icons/svg/city.svg",
      system: {
        featType: "cluster",
        costXp: 20,
        grantsSpecializationDie: false,
        prerequisite: "Face; requires Connections in your fiction",
        trigger: "(Active — costs 1 Action Die, or GM discretion between scenes) In any "
          + "settlement of moderate size or larger.",
        effect: "<p>You <strong>know someone useful here</strong> — invoke a Connection; work "
          + "with the GM to establish who they are and what they offer.</p>",
        description: ""
      }
    },
    {
      name: "Rattled",
      type: "feat",
      img: "icons/svg/daze.svg",
      system: {
        featType: "cluster",
        costXp: 20,
        // A Modifier-Ladder step on the target's roll, not a die.
        grantsSpecializationDie: false,
        prerequisite: "Face · CHA 13; requires an Insight feat",
        trigger: "(Active — your Action) A target who can hear and understand you.",
        effect: "<p>Make a <strong>contest</strong> — your Persuasion/Presence vs. the target's "
          + "<strong>Be Brave</strong> Save (its composure under needling). On a win, the target suffers "
          + "<strong>−3</strong> on its next action (rattled); on a <strong>Decisive</strong> win, "
          + "<strong>−5</strong> and it cannot simply ignore you.</p>",
        description: "",
        // Core rules v0.47: Action · d20 + cha · Be Brave Save · Modifier −3 ·
        // −5 + "can't ignore you".
        isActive: true,
        rollMode: "checked",
        rollStat: "cha",
        defense: { type: "save", save: "beBrave" },
        payload: { state: { name: "Rattled", lever: "modifier", value: -3, effect: "on its next action" } },
        escalation: { axis: "magnitude", decisive: "−5 instead, and it cannot simply ignore you." }
      }
    },
    {
      name: "Crowd Control",
      type: "feat",
      img: "icons/svg/tower-flag.svg",
      system: {
        featType: "cluster",
        costXp: 20,
        // Widens scope rather than adding a die — breadth over depth, like Blast.
        grantsSpecializationDie: false,
        prerequisite: "Face; requires Rattled and a Presence feat",
        trigger: "Addressing a group rather than an individual.",
        effect: "<p>Your social rolls affect the <strong>whole group</strong> rather than one "
          + "target — a successful roll shifts the emotional temperature of the entire "
          + "room.</p><p>Single-target intensity doesn't apply: breadth over depth.</p>",
        description: ""
      }
    },
    {
      // KD20_Feats.md, Devotion feats — Kael, god of righteous war.
      name: "Smite",
      type: "feat",
      img: "icons/svg/sun.svg",
      system: {
        featType: "cluster",
        costXp: 25,
        grantsSpecializationDie: true,
        specDieSize: "d6",
        prerequisite: "Devotion (Kael); requires a weapon you are trained with",
        deity: "Kael",
        vow: "marked by Kael, exclusive worship",
        trigger: "A melee attack against a foe you have named your vengeance (a GM-acknowledged "
          + "declaration, free, at the start of your turn or when you first engage — one such foe at a time).",
        effect: "<p>Add a <strong>Specialization Die</strong> to the attack, and the strike is "
          + "<strong>radiant/wrathful</strong> (Kael's fire, however you render it). On a "
          + "<strong>Decisive or Supreme</strong> smite, your Follow-Up may impose a god-themed rider "
          + "from the standard menu — <strong>Prone</strong> (struck down), a <strong>−3 \"seared\"</strong> "
          + "(Solid hindrance), or on a Supreme the enemy is <strong>briefly unable to flee you</strong> "
          + "(a Permission denial — Kael's mark holds them to the fight).</p>",
        description: "<p>The divine sibling of Weapon Master: the die rides the attack, you hit better, "
          + "you climb the ladder, you earn Precision Dice the honest way. The divinity is in the "
          + "trigger and the trapping; it sells no flat height.</p>",
        // A weapon attack with the Specialization Die: the attack and damage
        // come from the chosen weapon; the riders are announced.
        isActive: true,
        rollMode: "checked",
        defense: { type: "ac" },
        payload: { damage: { enabled: true, source: "weapon" } },
        escalation: {
          followUp: true,
          decisive: "The Follow-Up may impose Prone (struck down) or a −3 \"seared\" (Solid hindrance).",
          supreme: "As Decisive, or the enemy is briefly unable to flee you (Permission — Kael's mark holds it to the fight)."
        }
      }
    },
    {
      name: "Wrath of the Unbroken Blade",
      type: "feat",
      img: "icons/svg/fire.svg",
      system: {
        featType: "cluster",
        costXp: 30,
        // Its trigger is Smite's (an attack on your named vengeance), so the
        // attack opens with Smite's d6 picked; the player can set None.
        grantsSpecializationDie: true,
        specDieSize: "d6",
        prerequisite: "Devotion (Kael); requires Smite",
        deity: "Kael",
        vow: "marked by Kael",
        trigger: "(Active — costs 1 Action Die) A melee attack against your named vengeance.",
        effect: "<p>Spend <strong>1 Action Die</strong> to call down Kael's wrath on this strike — on a "
          + "hit, add a <strong>bonus die of holy damage equal to your weapon's damage die</strong>, "
          + "<em>in addition to</em> any Precision Die the hit earns.</p>",
        description: "<p>The showy \"SMITE!\" nova, and the one place Smite adds damage directly — "
          + "balanced because the pool is the limiter. It stacks with a Decisive/Supreme Precision Die "
          + "because it is paid for; it is not that reward.</p>",
        isActive: true,
        rollMode: "checked",
        cost: { actionDice: 1 },
        defense: { type: "ac" },
        payload: { damage: { enabled: true, source: "weapon", extraWeaponDie: true } },
        escalation: { followUp: true }
      }
    },
    {
      name: "The Long Con",
      type: "feat",
      img: "icons/svg/card-hand.svg",
      system: {
        featType: "cluster",
        costXp: 20,
        grantsSpecializationDie: false,
        prerequisite: "Face; requires any three other Face feats",
        trigger: "Running an extended deception over days or weeks.",
        effect: "<p>The con is an <strong>extended task</strong> (the GM sets the DC and the "
          + "successes needed; interval in days). A single failure doesn't blow your cover — it "
          + "costs time and forces adjustment; only a <strong>decisive failure</strong> (miss by "
          + "10+) exposes you.</p>",
        description: ""
      }
    },
    {
      name: "Master Feat",
      type: "feat",
      img: "icons/svg/upgrade.svg",
      system: {
        featType: "master",
        costXp: 40,
        grantsSpecializationDie: true,
        specDieSize: "d6",
        prerequisite: "Any one cluster feat you already own",
        trigger: "A narrower signature circumstance you carve out of the chosen feat's trigger.",
        effect: "<p>That narrowed trigger gains a <strong>second Specialization Die</strong> — "
          + "the only place two dice stack.</p>"
          + "<p><em>Not automated in v1: the system still adds only one die.</em></p>",
        description: "<p>One Master Feat per character, ever. No retraining, no refund.</p>"
      }
    },

    // KD20_Feats.md, Defensive Feats (universal) — v0.39 and v0.45. The sheet
    // acts on these three through `mechanic`, not just displays them.
    {
      name: "Trained Save",
      type: "feat",
      img: "icons/svg/shield.svg",
      system: {
        featType: "resist",
        costXp: 20,
        grantsSpecializationDie: true,
        specDieSize: "d6",
        mechanic: { kind: "trainedSave", save: "" },
        prerequisite: "Universal; taken once per named Save — repeatable only across different "
          + "Saves, never twice on the same one",
        trigger: "You make the named Save (on its own trigger — a shove for Stand Firm, a blast "
          + "for Evade, a fear effect for Be Brave, and so on).",
        effect: "<p>Add a <strong>Specialization Die</strong> to that Save. The die is a d6 that "
          + "steps <strong>d6 → d8 → d10 → d12</strong> by convergence and the Master Feat, "
          + "exactly like any other Specialization Die — so a Trained Save is <em>breadth</em> (a "
          + "conditional die), never flat height. Your Save becomes <strong>1d20 + stat + gateway "
          + "value + a Specialization Die</strong> on its trigger.</p>"
          + "<p><strong>Training your −3 is a character arc, not a free patch.</strong> You may buy "
          + "a Trained Save on a Save your gateway set to −3 — but because it is a conditional die "
          + "and not a flat bonus, it <em>works around</em> the weakness rather than erasing it, "
          + "and the GM gates it behind a fiction that earns it: a hard-won exposure, a mentor, a "
          + "vow, a ritual.</p>",
        description: "<p>Choose the Save on the feat sheet after adding it to a character. That "
          + "Save's roll dialog then opens with a d6 Specialization Die picked.</p>"
          + "<p>Replaces the retired Hardened Save. A prerequisite \"requires a Trained Save "
          + "(X)\" is met by owning Trained Save on that Save, or any gateway feat that grants a "
          + "Spec Die on it — e.g. Steel Discipline grants a die on <strong>Stand Firm</strong>, "
          + "Iron Aegis on allies' Saves.</p>"
      }
    },
    {
      name: "Armour Training",
      type: "feat",
      img: "icons/svg/statue.svg",
      system: {
        featType: "cluster",
        // Second purchase costs 40 XP.
        costXp: 30,
        grantsSpecializationDie: false,
        mechanic: { kind: "armourTraining", save: "" },
        prerequisite: "Universal (armour-wearing gateways — Warrior, Guardian); requires armour "
          + "heavier than light actually worn; may be taken up to twice",
        trigger: "Passive, always on while you wear armour heavier than light.",
        effect: "<p>You add <strong>+1 AC</strong> from trained use of your worn armour. A "
          + "<strong>second purchase</strong> (40 XP) adds another +1 (max <strong>+2</strong> "
          + "total). The bonus applies only while the armour is worn.</p>",
        description: "<p>The plate-knight route: the AC comes from the gear, the feat is the "
          + "mastery of it. Mutually exclusive with Unarmored Defense by requirement. The "
          + "~20 AC soft cap is a GM target, not a hard limit.</p>"
      }
    },
    {
      name: "Unarmored Defense",
      type: "feat",
      img: "icons/svg/wingfoot.svg",
      system: {
        featType: "cluster",
        costXp: 30,
        grantsSpecializationDie: false,
        mechanic: { kind: "unarmoredDefense", save: "" },
        prerequisite: "Gateway-themed (Monk, Rogue/Swashbuckler, Barbarian); requires light or "
          + "no armour; buy-once",
        trigger: "Passive, always on while you wear light or no armour (a shield is fine).",
        effect: "<p>Your AC becomes <strong>10 + dex + your gateway's themed stat</strong> "
          + "instead of the armour formula: Monk <strong>wis</strong>, Rogue/Swashbuckler "
          + "<strong>cha</strong>, Barbarian <strong>con</strong>. The gateway fixes the stat; "
          + "you don't choose it.</p>",
        description: "<p>The dodgy-fighter route: the AC is in <em>you</em>. Self-limiting "
          + "(~20 at the extreme), and mutually exclusive with Armour Training by requirement. "
          + "A gateway names its stat on its own sheet; none of the five built gateways has "
          + "one yet.</p>"
      }
    }
  ],

  /* -------------------------------------------- */

  "kd20.weapons": [
    {
      name: "Short Sword",
      type: "weapon",
      img: "icons/svg/sword.svg",
      system: {
        damageDie: "d6",
        precisionDie: "d10",
        attackStat: "str",
        damageStat: "str",
        reach: 1,
        properties: "Parry; Finesse (Strength or Dexterity)",
        description: "<p>A short, straight blade. Being finesse, it may use Strength or "
          + "Dexterity — v1 stores one choice, so switch the stat above if you want the other.</p>"
      }
    }
  ],

  /* -------------------------------------------- */

  // Core rules v0.39: the starter armour catalogue. Values are deliberately
  // tight — Armour Training adds up to +2 on top, so the ceiling is about AC 20
  // (dex +4, Plate, Shield, Armour Training x2), the ~20 soft cap.
  "kd20.armour": [
    {
      name: "Padded / Leather",
      type: "armour",
      img: "icons/equipment/chest/breastplate-quilted-brown.webp",
      system: {
        category: "light",
        armourBonus: 1,
        isShield: false,
        equipped: false,
        description: "<p>Quilted cloth or boiled leather. Light: keeps Unarmored Defense "
          + "available, but does not qualify for Armour Training.</p>"
      }
    },
    {
      name: "Chain Mail",
      type: "armour",
      img: "icons/equipment/chest/breastplate-metal-scaled-grey.webp",
      system: {
        category: "medium",
        armourBonus: 2,
        isShield: false,
        equipped: false,
        description: "<p>Interlocking rings over padding. Medium: qualifies for Armour "
          + "Training; rules out Unarmored Defense.</p>"
      }
    },
    {
      name: "Plate",
      type: "armour",
      img: "icons/equipment/chest/breastplate-cuirass-steel-grey.webp",
      system: {
        category: "heavy",
        armourBonus: 3,
        isShield: false,
        equipped: false,
        description: "<p>Fitted steel plates. Heavy: qualifies for Armour Training; rules out "
          + "Unarmored Defense. Dex still applies in full — KD20 armour never caps it.</p>"
      }
    },
    {
      name: "Shield",
      type: "armour",
      img: "icons/equipment/shield/heater-steel-boss-red.webp",
      system: {
        category: "light",
        armourBonus: 1,
        isShield: true,
        equipped: false,
        description: "<p>Adds its bonus on top of any armour, and is fine with Unarmored "
          + "Defense. A large shield braced against an area effect may earn a Fitting Save "
          + "(Stand Firm instead of Evade) — GM's call.</p>"
      }
    }
  ]
};

/**
 * Entries that were once seeded and have since been retired from the rules.
 * Seeding only adds and refreshes by name, so without this list a retired entry
 * would linger in the pack forever. Every seed run deletes these by name from
 * the compendium packs only; world Items and Actors are never touched.
 *
 * Hardened Save: core rules v0.45 retired it for Trained Save.
 */
export const RETIRED_CONTENT = {
  "kd20.feats": ["Hardened Save"]
};

/* -------------------------------------------- */

/**
 * Populate the KD20 compendium packs with reference content, and remove any
 * retired entries (RETIRED_CONTENT).
 * @param {object} [options]
 * @param {boolean} [options.force=false]    Add entries even if a matching name already exists.
 * @param {boolean} [options.refresh=false]  Overwrite entries that already exist by name with the
 *                                           content above (name, image and system data).
 * @returns {Promise<{created: number, refreshed: number, skipped: number, removed: number}>}
 */
export async function seedCompendiums({ force = false, refresh = false } = {}) {
  if ( !game.user.isGM ) {
    ui.notifications.error("KD20 | Only a gamemaster can seed the compendium packs.");
    return { created: 0, refreshed: 0, skipped: 0, removed: 0 };
  }

  const Item = foundry.documents.Item.implementation;
  let created = 0;
  let refreshed = 0;
  let skipped = 0;
  let removed = 0;

  for ( const [packId, entries] of Object.entries(PACK_CONTENT) ) {
    const pack = game.packs.get(packId);
    if ( !pack ) {
      console.warn(`KD20 | Compendium pack "${packId}" not found — skipping.`);
      continue;
    }

    // System packs are locked by default. Unlock, write, then lock again.
    const wasLocked = pack.locked;
    if ( wasLocked ) await pack.configure({ locked: false });

    try {
      const index = await pack.getIndex();
      const byName = Object.fromEntries(entries.map(e => [e.name, e]));
      const existing = new Set(index.map(e => e.name));
      const toCreate = force ? entries : entries.filter(e => !existing.has(e.name));

      // Every existing copy of a seeded name is brought back in line with the seed.
      const stale = (refresh && !force) ? index.filter(e => e.name in byName) : [];
      const toRefresh = stale.map(e => ({ _id: e._id, img: byName[e.name].img, system: byName[e.name].system }));

      if ( !refresh ) skipped += entries.length - toCreate.length;
      if ( toCreate.length ) {
        await Item.createDocuments(toCreate, { pack: packId });
        created += toCreate.length;
      }
      if ( toRefresh.length ) {
        await Item.updateDocuments(toRefresh, { pack: packId });
        refreshed += toRefresh.length;
      }

      const retired = new Set(RETIRED_CONTENT[packId] ?? []);
      const toRemove = index.filter(e => retired.has(e.name)).map(e => e._id);
      if ( toRemove.length ) {
        await Item.deleteDocuments(toRemove, { pack: packId });
        removed += toRemove.length;
      }
    } finally {
      if ( wasLocked ) await pack.configure({ locked: true });
    }
  }

  const msg = `KD20 | Compendiums seeded: ${created} created, ${refreshed} refreshed, ${skipped} already present`
    + `${removed ? `, ${removed} retired removed` : ""}.`;
  console.log(msg);
  ui.notifications.info(msg);
  return { created, refreshed, skipped, removed };
}
