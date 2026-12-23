# Claude Code Hand-off — KD20 Foundry: Specialization Die on Initiative

**For: Claude Code, working in the `kd20` Foundry VTT v14 system** (repo: github.com/hendelmasad/kd20; local `E:\FoundryVTTData\Data\systems\kd20`). Current shipped: **v0.12.0** (Depth Training & Mastery). This work targets **v0.13.0**.
**Keith is not a programmer** — work in small, verifiable steps; after each one say in plain English what you did, exactly what to click/check in Foundry, and **wait for his confirmation** before the next step. Never assume he can read or debug code.

---

## 0. What this job is (one paragraph)

Make the **initiative roll automatically include a feat's Specialization Die** when the actor owns a feat that grants one on initiative (canon: **Battle Awareness** / its S&S reskin **Threat Scan** — *"you add a Specialization Die to initiative"*). Today the custom initiative is `1d20 + max(dex, wis)`, re-rolled each round, and it has **never** added a Spec Die — that was deferred in v0.11.0 and again in v0.12.0 (the build log notes "Battle Awareness isn't automated"). This job adds a **feat flag** (`appliesToInitiative`), marks Battle Awareness & Threat Scan with it in the seed, and has the initiative path add the largest such die **automatically and silently**, so it works for mass rolls from both the **core combat tracker** and the **Carousel Combat Tracker**. Keith's decision (2026-12-22): **automatic, silent — no per-roll prompt** (a prompt per combatant would be unworkable for mass tracker rolls). Where anything is ambiguous, **ask Keith — do not guess.**

**Why it's small:** the plumbing exists. `specDieSize` lives on the feat (v0.12.0), `rollSpecDie` rolls any size, and `largestSpecDie(feats)` — a helper that returns the biggest `specDieSize` among a set of feats — was written in v0.12.0 (`module/data/actor-character.mjs`). This job adds one flag, one seed edit, and a few lines in the initiative path.

**Carousel needs ZERO changes.** Carousel Combat Tracker is a display/UX layer over the same combat documents; it rolls whatever the system's initiative produces. Fix the system's `KD20Combatant`/initiative path once and both the core tracker and Carousel show the die. Do **not** add Carousel-specific hooks or a Carousel dependency.

---

## 1. The canon this implements (read first)

- **The feats:** **Battle Awareness** (fantasy, Warrior) and **Threat Scan** (S&S reskin, Blademaster) are the same feat: *"you cannot be surprised, and you add a Specialization Die to initiative (coiled readiness) and to in-combat Perception rolls."* (Full text in `claude/KD20_Feats_and_Gateways.md` — Warrior and Blademaster gateways.)
- **"Train the feat, not the roll" (Core Rules v0.49):** the feat's die applies at **whatever rung it's been bought to**, wherever it fires. So a Battle Awareness trained to d10 adds a **d10** to initiative, not a d6. This falls out for free from reusing `specDieSize` + `largestSpecDie`, but **test it** (§7).
- **Initiative is custom (built v0.11.0):** `KD20Combatant` rolls **1d20 + max(dex, wis)**, re-rolled every round; ties break on the higher of the two bonuses. See `module/combat/initiative.mjs` and `module/documents/combat.mjs`.
- **Detect by flag, not by name (Keith's decision, 2026-12-22):** the code must find initiative-granting feats by a data flag, not by matching the literal names "Battle Awareness"/"Threat Scan" — so a rename, a homebrew feat, or a future reskin all keep working.

---

## 2. The change (data model)

In `module/data/item-feat.mjs`:

- **Add `appliesToInitiative`** — `BooleanField`, `initial: false`. Meaningful only when `grantsSpecializationDie` is true. When true, this feat's Specialization Die is added to the actor's initiative roll.
- *(Naming note: this is the first of what may become a family of "where does this die apply?" flags. Keep the name specific and readable — `appliesToInitiative` — rather than inventing a general tagging system now. One flag, one job. A general system is a later, separate design question; do not build it here.)*

---

## 3. Seed the two canon feats

In `module/seed-content.mjs`:
- Set `appliesToInitiative: true` on **Battle Awareness** and, if the S&S feats are seeded, **Threat Scan**. (If Threat Scan isn't seeded yet — the S&S layer may not be in the compendium at this point — just mark Battle Awareness; the flag still works for any feat a GM ticks it on.)
- Leave every other seeded feat at the `false` default.
- Bump **`CONTENT_VERSION` "12" → "13"**, reseed.

---

## 4. The initiative roll — add the die automatically

In the initiative path (`module/combat/initiative.mjs` and/or `module/documents/combat.mjs` — wherever `KD20Combatant` builds its initiative formula/roll):

- After the base `1d20 + max(dex, wis)`, gather the actor's feats where `grantsSpecializationDie === true && appliesToInitiative === true`.
- Take the **largest** `specDieSize` among them — **reuse `largestSpecDie(feats)` from `module/data/actor-character.mjs`** (it already does exactly this: returns the biggest size, treating a missing size as d6, "" when none). If more than one initiative feat somehow applies, one die only (the biggest), per the one-die rule.
- If there is such a die, the roll becomes **`1d20 + max(dex, wis) + <that die>`**. If not, it's the plain `1d20 + max(dex, wis)` exactly as today.
- **Silent and automatic** — no dialog, no prompt, per combatant. This is what makes mass "roll all" from the tracker (core or Carousel) work without a prompt storm.
- **Non-KD20 actors** keep the existing fallback (plain 1d20 with a warning) — don't touch that path.
- **Ties:** unchanged (higher of dex/wis bonus). The added die affects the total, not the tiebreak rule.

---

## 5. The initiative card — show the die

The "Round N Initiative" summary card (`templates/chat/initiative-card.hbs`) should show that a Specialization Die was added for a combatant who got one — e.g. a small "+d8 (Battle Awareness)" or at least the die in the formula breakdown — so a player isn't staring at an unexplained higher number. Match however the existing roll cards surface the Spec Die (keep it consistent with the attack/Save cards). GM-only vs. visible: follow whatever the initiative card already does for hidden combatants (don't change that visibility logic).

---

## 6. The feat sheet — a checkbox

In `templates/item/feat.hbs` + `module/sheets/item-sheet.mjs`:
- Add an **"Applies to initiative"** checkbox, shown **only when `grantsSpecializationDie` is ticked** (same gating as the Specialization Die dropdown from v0.12.0).
- One line of hint text: "If ticked, this feat's Specialization Die is added to initiative automatically (e.g. Battle Awareness / Threat Scan)."
- This lets a GM mark a homebrew initiative feat without code.

---

## 7. verify.mjs

Add checks:
- `feat.appliesToInitiative` exists, BooleanField, default false.
- Seeded **Battle Awareness** has `appliesToInitiative: true` (and Threat Scan if seeded); a spot-check that an ordinary feat (e.g. Weapon Master) has it false.
- The initiative path adds the die: an actor with a d8 Battle Awareness rolls `1d20 + max(dex,wis) + 1d8`; the same actor with Battle Awareness trained to **d10** rolls `...+ 1d10` (**the "train the feat, not the roll" check**).
- An actor with **no** initiative feat rolls plain `1d20 + max(dex,wis)` (no regression).
- A feat with `appliesToInitiative: true` but `grantsSpecializationDie: false` adds **no** die (the grant switch still governs).
- `CONTENT_VERSION` is "13" (or ≥13, matching how the existing version check is written).

---

## 8. Phasing (each phase = its own verified milestone; stop and confirm after each)

1. **Data model + seed.** Add `appliesToInitiative` (default false), set it on Battle Awareness (+ Threat Scan if seeded), bump `CONTENT_VERSION`, reseed. *Check: nothing visibly changes yet — initiative still rolls as before; verify green.*
2. **Wire the roll.** Add the die to the initiative path via `largestSpecDie`. *Check: on a character with Battle Awareness, roll initiative from the core tracker — the total now includes the die; a character without it rolls plain. Test from a **linked token or the sidebar actor** (an unlinked token carries a stale copy — a known gotcha from the v0.12.0 work).*
3. **The card.** Show the added die on the initiative summary card. *Check: the card names the die / shows it in the breakdown.*
4. **The checkbox + Carousel confirm.** Add the feat-sheet checkbox. Then confirm the **Carousel Combat Tracker** shows the same initiative (it should, with no Carousel-specific code). *Check: roll initiative with Carousel active — the die is included there too; tick the box on a test feat and confirm it starts feeding initiative.*
5. **Wrap-up.** verify.mjs checks (§7), bump system version → **0.13.0**, compatibility to the current v14 build, final verify, Keith's end-to-end test (a Battle-Awareness character vs. one without, rolled from both trackers; a trained-up Battle Awareness showing the bigger die).

---

## 9. Explicitly OUT of scope

- **A general "where does this die apply?" tagging system.** One specific flag (`appliesToInitiative`) only. The broader question (feats whose die applies to arbitrary roll-types, ally-lending like Rally Point) is a separate future design job — do not build it here.
- **Battle Awareness's "cannot be surprised" clause.** That's a separate effect (surprise isn't automated in KD20 Foundry); this job is only the initiative die. Leave surprise alone.
- **In-combat Perception.** The feat also grants its die to in-combat Perception rolls — but those are made manually (not from the tracker), and the die is already available via the normal roll dialog's spec-die picker. No automation needed here; this job is initiative only.
- **Any Carousel-specific code or dependency.** Fix the system's roll; Carousel inherits it.

---

## 10. Verification checklist (how Keith confirms it worked)

1. **Loads clean** (v14, current build), zero console errors; verify.mjs green.
2. A character **with Battle Awareness** rolls initiative (core tracker) and the total includes the feat's die; the initiative card shows it.
3. A character **without** it rolls plain `1d20 + max(dex,wis)` — no regression.
4. **Carousel** shows the same initiative (die included) with no Carousel-specific code.
5. **Train the feat:** Battle Awareness bought to d10 adds a **d10** to initiative, not d6.
6. The feat sheet's **"Applies to initiative"** checkbox appears on die-granting feats and, when ticked on a test feat, feeds initiative.
7. Mass "roll all" from the tracker works with **no prompt** per combatant (silent/automatic).

When all pass → branch → PR → merge → **tag v0.13.0** (keep `packs/` churn and `lost/` out of the commit; tag the top merge commit).

---

*Source: KD20 Core Rules v0.49 (initiative = 1d20 + max(dex,wis); "train the feat, not the roll") / Feats & Gateways v0.50 (Battle Awareness / Threat Scan). Confirmed with Keith 2026-12-22: the Spec Die enters initiative **automatically and silently** (no prompt — mass tracker rolls); detect initiative feats by a **data flag**, not by name; **Carousel needs no changes** (it inherits the system roll). Reuses `largestSpecDie` + `specDieSize` from v0.12.0. Design-complete — implement the known shape; ask before inventing.*
