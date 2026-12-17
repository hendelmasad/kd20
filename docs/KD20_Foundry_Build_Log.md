# KD20 Foundry — Build Log & Cross-Conversation Notes

*A running record of what's actually in the `kd20` Foundry VTT v14 system (repo: github.com/hendelmasad/kd20), so work done in side conversations doesn't get lost. The design docs say what the rules ARE; this says what the **code** currently does. Last reconciled 2026-12-16 (verified against repo tag v0.11.0).*

---

## Current shipped state — v0.11.0 (tag `v0.11.0`, 9 Dec 2026)

- **Foundry target:** v14, compatibility verified **14.369**.
- **Branch `main` is clean** (only `packs/` DB churn as uncommitted working-tree noise — left unticked by design). Tags: v0.6.0, v0.8.0, v0.9.0, v0.10.0, **v0.11.0**.
- **Active feats are built and shipped** (v0.11.0, PR #4 — see history). A feat can fire an attack / force a Save / apply a payload from the sheet; the `rollSave` attacker-vs-defender contest is built (the old TODO is gone).
- **Saves are the SEVEN named Saves** — `standFirm` (str), `evade` (dex), `endure` (con), `clearMind` (int), `seeThrough` (wis), `beBrave` + `ironWill` (both cha). **Trained Save** feat (a Spec Die on a chosen Save) replaced the retired **Hardened Save**. `CONTENT_VERSION` = "11".
- **Release workflow** fires on `v*` tags → builds `kd20.zip`.

### What's built (module inventory)
- `kd20.mjs` (entry), `config.mjs` (constants, incl. the active-feat enums: `FEAT_ROLL_MODES`, `FEAT_DEFENSES`, `FEAT_AMOUNT_DICE`, `FEAT_SCOPES`, `FEAT_PAYLOAD_COMBINE`, `FEAT_DAMAGE_SOURCES`, `STATE_LEVERS`, `ESCALATION_AXES`), `seed-content.mjs` (compendium: 5 gateways, feats incl. Trained Save + the authored active feats, Short Sword, 4 armour items).
- `data/actor-character.mjs` (computes HP, AC, initiative bonus, the seven Saves); `data/item-{gateway,feat,weapon,armour}.mjs` — **the Feat model now carries the five active-feat slots** (`isActive`, `rollMode`, `rollStat`, `grantsSpecializationDie`, `amountDie`, `defense`, `payload`, `escalation`).
- `dice/kd20-roll.mjs` (stat checks, Saves, attacks, Action Dice, chat cards, **`rollSave` contest**, `rollSpecDie` + `SPEC_DIE_SIZES` d6→d12), `dice/active-feat.mjs` (the active-feat resolver — one data-driven resolver, not per-feat code).
- `combat/initiative.mjs` + `documents/combat.mjs` (custom initiative — see below).
- `sheets/actor-sheet.mjs` (incl. a `featWarnings` array — Trained-Save duplicate/unassigned warnings), `sheets/item-sheet.mjs`; templates `actor/character.hbs`, `item/feat.hbs`, `chat/roll-card.hbs`, `chat/initiative-card.hbs`, + item sheets.

---

## Feature history (what landed when)

- **v0.39** (PR #1, 8 Oct) — saves rename (to the six stat-name labels over flavour keys), **Hardened Save**, AC feats (Armour Training / Unarmored Defense).
- **v0.40** — equippable armour items; AC reads equipped gear.
- **v0.9.0** (PR #2, 15 Oct) — **multi-die weapon damage**, **Devotion feat flag**, **spec-die-size picker + GM modifier** in the roll dialog. (The spec-die-size plumbing, d6→d8→d10→d12 — `SPEC_DIE_SIZES` + `rollSpecDie` — is what Trained Save and the later Depth-Training/Mastery die-step ride. Originally built for the now-retired Convergence/Master die-step; the plumbing is correct, only the old *name* is legacy.)
- **v0.10.0** (PR #3, 8 Dec) — **Saves-as-Component migration.** Six stat-Saves → seven named Saves, re-keyed internally (`withstand→standFirm`, `reflexes→evade`, `fortitude→endure`, `composure→clearMind`, `resolve→seeThrough`, **`poise` split into `beBrave` + `ironWill`**, both cha). All five gateway `saveProfile`s re-seeded from the v0.45 table. **Hardened Save retired** (ladder/cost/cap constants deleted, flat Save-height gone) → **Trained Save** (20 XP, once per Save; adds a Spec Die, no flat bonus; dialog opens on d6, steppable, None if no trigger; sheet warns on duplicate/unassigned). Seeder now deletes retired compendium entries. Prereqs rewired to "Trained Save (Stand Firm)". Saves block laid out 4+3; chat cards titled "<Save> Save". `CONTENT_VERSION` 9→10; compatibility 14.369. Built by Claude Code across 3 verified steps; no data migration (test actors disposable, re-made). Companion to Core Rules / Feats v0.45.
- **v0.11.0** (PR #4 `v0.11.0-active-feats`, merged 9 Dec) — **Active feats architecture.** The Feat data model gained the five-slot "Anatomy of an Active Feat": `isActive` + `rollMode` (checked/unchecked) + `rollStat` + `grantsSpecializationDie` + `amountDie` (Trigger/Roll); `defense` (ac / save:<key> / opposed / dc / self); `payload` (damage/state/modifier/heal, composed and/or, single|area scope); `escalation` (Precision die / Follow-Up / axis step). A new **`dice/active-feat.mjs`** is a single **data-driven resolver** (no per-feat code) that routes activations through the existing `kd20-roll.mjs` pipeline. The **`rollSave` attacker-vs-defender contest** was built here (the old TODO in `kd20-roll.mjs` is gone): the attacker rolls `1d20 + stat (+Spec)`, each target rolls the named Save against that total, failers take the payload. Active feats show an **Attack/Activate button** on the sheet; passive feats are unchanged. Payload application is **light by design** — damage/heal computed and shown; State/Modifier *announced* on a labelled chat-card line for the GM to apply (no automated condition tracking — that's still out of scope). Resolver built **track-agnostically** so the later threat/NPC importer reuses it. `CONTENT_VERSION` 10→11; system version → 0.11.0. *(Note: the die the active feats fire is currently **hard-coded to d6** at `active-feat.mjs` ~lines 449/497/528 — making the die a trained, stored property is the v0.12.0 Depth Training/Mastery job, see queue + its hand-off doc.)*

### Initiative + target-aware attacks (built via a side conversation, Oct 2 — reconciled here so it's not lost)
These are **in the code** (`combat/initiative.mjs`, `documents/combat.mjs`, `chat/initiative-card.hbs`), verified in live play:
- **Initiative fixed + upgraded:** was crashing ("Unresolved StringTerm undefined" — no formula defined). Now a custom `KD20Combatant` rolls **1d20 + (better of DEX or WIS)**; non-KD20 actors fall back to plain 1d20 with a warning. `KD20Combat` **re-rolls every round** (before the round advances, so the new order applies at once), posts **one "Round N Initiative" summary card** (hidden combatants on a GM-only card). "Previous Round" does not re-roll. **Ties break on the higher initiative bonus.** No-gateway characters made safe everywhere derived stats compute.
- **Target-aware attack rolls:** 0 targets → manual AC entry; 1 target → AC pre-filled from the target (editable), card names it; **2+ targets → one roll, a per-target row** with its own tier, Hard Choice / Follow-Up tags, and damage (damage rolled once; Precision Die applied only to targets hit at Decisive+). **Spending Action Dice recalculates every row.** Targets without KD20 AC show "AC unknown".
- **World setting "Show target AC to players" — DEFAULT ON** (players need to see margin to make Action-Die decisions). When off: players see tier only; GM always sees everything. AC stays in message flags.

---

## Core Mechanics Reference (for an implementer / a rebuild)

*Salvaged from the retired `KD20_Implementation_Spec.md` (which was frozen at v0.32 and had gone stale) and brought current. This is the rationale-free, code-ready core — the part that doesn't change. For the full "why," see `KD20_Rules.md`; for current values and content, the design docs are canon.*

### The core roll (unchanged since v0.32 — the stable heart of the engine)
Every check is the same shape:
```
result_total = 1d20 + stat_bonus + [one Specialization Die IF a feat/trained Save applies] ± [situational Modifier Ladder ±1/±3/±5]
```
Compare `result_total` to a **target** — a GM-set DC, or the opponent's total in a contest — and read the **margin** = `result_total − target`:

| Margin | Outcome |
|---|---|
| 20+ | **Supreme** |
| 10 to 19 | **Decisive** |
| 0 to 9 | **Success** |
| −1 to −9 | **Fail** |
| −10 or worse | **Fail + Hard Choice** (decisive failure) |

- **No die face is special** — no lucky-20, no unlucky-1. The margin is the sole arbiter; the d20 face is stored/displayed but never decides. A nat 1 with enough bonus can Succeed; a nat 20 with too little can Fail.
- **Action Dice can lift a roll out of the −10 band** — same code path as upgrading any tier.
- **Only ONE Specialization Die per roll.** Its SIZE climbs a single bought ladder **d6 → d8 → d10 by Depth Training → d12 by Mastery** (one feat per character ever reaches d12; canon v0.49). There is never a second die. *(The old Convergence "align independent feats" and the standalone Master Feat are retired; the die-size plumbing that served them now serves the bought ladder. Foundry: the stored-trained-size field is the v0.12.0 job — until it lands, size is a d6 default / manual pick.)*
- **Chat output shows:** the d20 face, bonuses, total, target, margin, outcome tier.

### Statistics & derivation
Six stats (str/dex/con/int/wis/cha), raw score ~3–20. **Bonus = floor((score − 10) / 2)** (10–11→0, 12–13→+1, 14–15→+2, 16–17→+3, 18–19→+4, 20→+5; below 10 goes negative). The lowercase abbrev always means the *bonus*, never the score.

```
AC         = 10 + dex + equipped-armour + equipped-shield + misc     (dex always applies at every armour category)
HP (max)   = 10 + con + wis + gateway_hp_bonus                       (fragile +2 / mid +4 / hardy +6; HP feats fold in a 4th stat)
Initiative = 1d20 + max(dex, wis)                                    (re-rolled each round; ties → higher bonus)
Save       = 1d20 + stat + gateway saveProfile value + [Spec Die if trained]   (vs. the attacker's total)
```

### Data-model shapes (current — v0.11.0)
- **Actor: Character** — six stats + computed bonuses; computed AC / HP(current+max) / Initiative bonus / the seven Saves; Action Dice pool (`value`, `refresh` default 5); XP (plain number); conditions (plain text).
- **Item: Gateway** — name, description, `hp_bonus`, `benefit` (displayed), `saveProfile` (the seven Save keys → ±ladder value: two +3 / one +1 / one −3 / three 0), `cost_xp` (30). One primary gateway sets the profile; extras don't stack it.
- **Item: Feat** — name, description, `feat_type`, `trigger`, `effect`, `grantsSpecializationDie`, `prerequisite` (display), `cost_xp` (cluster 20 / Mastery 30). **Plus the five active-feat slots** (`isActive`, `rollMode`, `rollStat`, `amountDie`, `defense`, `payload`, `escalation`) — empty on a passive feat. Types that COMPUTE: **Trained Save** (grants a Spec Die on a chosen Save — replaced the retired Hardened Save), **Armour Training** (+1/+2 AC, armour-gated), **Unarmored Defense** (AC = 10 + dex + gateway-themed stat, light/no-armour-gated). A **Devotion** flag marks faith feats. *(v0.12.0 adds a stored `specDieSize` for the bought ladder.)*
- **Item: Weapon** — name, description, `damage_die`, `precision_die` (default = damage die), `attack_stat`, `damage_stat`, `reach` (un), `properties` (display). Multi-die damage supported.
- **Item: Armour** — `category` (light/medium/heavy), `armourBonus`, `isShield` (bool), `equipped`. AC reads equipped gear; category gates the AC feats. Seeded: Padded/Leather (light +1), Chain Mail (medium +2), Plate (heavy +3), Shield (+1).

### Attack & damage
`attack_total = 1d20 + attack_stat + [Spec Die]` vs. target AC → margin → tier. On a hit: `damage = damage_die + damage_stat`; **Decisive or Supreme adds ONE `precision_die`** (never doubled). Supreme also flags a **Follow-Up** (GM-adjudicated, not auto-applied). Target-aware (0 / 1 / 2+ targets) as described above.

### Reference values (sanity checks)
- **DC guide:** Easy 10 · Moderate 13 · Hard 16 · Formidable 20.
- **Short Sword:** damage d6, precision d10, reach 1, finesse (str or dex), Parry.
- **Distance** is in **units ("un")**, 1 grid square = 1 un (≈ 2 m). Foundry scene: Grid Distance 1, Grid Units "un".
- **Armour band:** AC lands ~13–17, ~20 at the extreme (GM-upheld soft cap, not a hard clamp). Magic items grant a *feature*, with at most +1 over base category — not flat +2/+3 stacking.

---

## Known Foundry to-do / backlog (not blocking anything)

**From the Oct-2 initiative/attack playtest (three solo fights, Halkan the Warrior vs goblins):**
- **Defeated-combatant auto-skip is UNTESTED** — next fight, mark dead tokens Defeated (don't delete them) to test the skip.
- **Finesse convenience:** damage stat should **follow the attack stat** (easy to switch one and forget the other).
- **"Needs X" hints on chat cards** when AC is visible (e.g. "+1 to Success, +11 to Decisive") — makes Action-Die spending quick and tactical.
- **Monk's Combat Details module breaks on init in v14** — keep combat/dice modules disabled during KD20 testing.

**Threat-sheet design inputs (feeds the later threat/NPC + importer work):**
- Monsters can specialize; a regular goblin shouldn't out-armour a Warrior (observed: goblin AC 16 vs Halkan AC 15 — too high).
- **Monster Action-Dice pools may be the main difficulty dial**; gateway-monsters = elites.
- Improvised boss ability "once per scene, spend an Action Die to heal an Action Die's worth of HP" **worked well** in play — candidate to formalize.

**Imports from other d20 systems (Dec 9):**
- Gear ported from other d20 games (DCC was the first case — Mykull's "Mage Hammer Armour") tends to run **hot** vs. KD20's tight AC band: e.g. a +3 bonus on *light* armour, where Light is +1 and magic should add at most +1 over base. The fix is to lean on KD20's **magic-item philosophy** (the power lives in a *feature*, not a flat number) and/or re-category the item to match the fiction, rather than letting flat AC creep. Keith's in-play workaround for a loved-but-hot character: **pit it against slightly tougher foes** (the challenge dial, not a gear nerf). → Candidate future note: a short "converting d20 gear to KD20" guide, and optionally a validation that flags/clamps armour whose total AC exceeds base-category +1.

**Small polish:**
- **`isShield` toggle trap:** the Shield checkbox shows on every armour item, so a body armour can be mis-flipped into a shield. Fix: make `isShield` fixed at creation, hide/disable the toggle on items whose category is set.
- **`packs/` churn as uncommitted noise:** Foundry rewrites the LevelDB pack files on every reseed, so they always show as dozens of uncommitted changes. They're deliberately kept out of commits. A `.gitignore` for `packs/` (or a seed-from-source build step) would stop the clutter — tidy-up, not urgent.

**Playtest colour (confirms a sim finding):** Halkan died holding 4 unspent Action Dice; the Goblin Warrior won by spending 3 to turn a Success into a Decisive — steady spending beats hoarding, as the sim predicted.

---

## The queue (Foundry side), in rough priority

1. **Depth Training & Mastery — the bought die-ladder** (targets **v0.12.0**). Make the Specialization Die a *purchased, stored* property of a feat that climbs d6→d8→d10 (Depth Training) → d12 (Mastery, one per character), replacing the current hard-coded d6. A stored `specDieSize` field, fed to the roll engine (die math already exists), with a **free dropdown** on the feat item sheet (all sizes selectable — the same sheet stats NPCs, which are often built straight to d12). Both guards are **SOFT**: a **GM-only chat note** fires on a rung-skip or a second-d12, and a persistent soft warning shows on the actor sheet while >1 feat is at d12. No hard blocks. Confirmed with Keith 2026-12-16. **Full spec: `claude/KD20_DepthTraining_Mastery_Foundry_Handoff.md`.** *Next up.*
2. **Seed the new content** — the four Unarmored gateways (Monk, Rogue, Swashbuckler, Barbarian) and the whole **Swords & Science** layer (now canon as Part II of `KD20_Feats_and_Gateways.md`) into the compendium, via the gateway/feat item types (cf. the Engineer & Medic importer macro). Mechanically it's content, not engine work.
3. **Threat/NPC sheet + Claude→import pipeline** — using the threat-design inputs above. *("For later" per Keith, 2026-12-16.)* The active-feat resolver was built track-agnostically so this reuses it.
4. **Small polish** — finesse damage-stat-follows-attack, "needs X" card hints, `isShield` toggle trap, defeated-skip test, `.gitignore` for packs.

**Deferred design that will need Foundry work when authored:** the **Steadfast** feat (floor a Trained-Save die at 4); the **charm-8th-Save** watch-item; the **Charisma/Followers/Leader-gateway** subsystem (seed in `claude/KD20_Charisma_Followers_SEED.md`).

*(Doc note, Dec 9: the old `KD20_Implementation_Spec.md` — frozen at v0.32, predating Saves/AC/armour/Devotion — was retired. Its one evergreen part, the core mechanics, was salvaged into the "Core Mechanics Reference" section above and brought current; the stale remainder was deleted. This build log + the canon design docs + per-job handoff docs now cover what the spec used to.)*

*(Reconciliation note, Dec 16: this log had drifted — it showed v0.10.0 as current and active feats as "next up," both written 8 Dec, the day before v0.11.0 merged (9 Dec). Verified against repo tag v0.11.0 and corrected: active feats are shipped; the real next job is the Depth Training/Mastery die-ladder.)*
