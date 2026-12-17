# Claude Code Hand-off — KD20 Foundry: Depth Training & Mastery (the bought die-ladder)

**For: Claude Code, working in the `kd20` Foundry VTT v14 system** (repo: github.com/hendelmasad/kd20; local `E:\FoundryVTTData\Data\systems\kd20`). Current shipped: **v0.11.0** (active feats). This work targets **v0.12.0**.
**Keith is not a programmer** — work in small, verifiable steps; after each one say in plain English what you did, exactly what to click/check in Foundry, and **wait for his confirmation** before the next step. Never assume he can read or debug code.

---

## 0. What this job is (one paragraph)

Make the **Specialization Die a stored, purchased property of a feat** that climbs a single ladder — **d6 → d8 → d10 (Depth Training) → d12 (Mastery)** — instead of always firing at d6. Today (v0.11.0) a feat stores only `grantsSpecializationDie` (a boolean) and the die is **hard-coded to d6** wherever it fires. This job adds a stored **`specDieSize`** to the feat, feeds it to the roll engine (which already rolls any size), and puts a **dropdown** on the feat item sheet to set the trained rung. The design guards against bank-and-leap and over-mastery with **soft nudges, not hard blocks** — a GM-only chat note when a die-step is unusual, plus a persistent soft warning on the sheet. **This is design-complete** — it implements the canon v0.49 one-ladder (see `KD20_Rules.md` → *Growth Is Breadth — and Depth Climbs One Ladder* / *Depth Training* / *Mastery — The d12 Rung*, and `KD20_Feats_and_Gateways.md` → *Depth Training & Mastery — The Bought Ladder*). Where anything is ambiguous, **ask Keith — do not guess.**

**Why it's small:** the hard part (rolling a d6/d8/d10/d12 Specialization Die) already exists — `rollSpecDie` in `module/dice/kd20-roll.mjs` and `SPEC_DIE_SIZES = ["d6","d8","d10","d12"]` were built in v0.9.0 for the old Convergence/Master die-step. This job stores the size on the feat, reads it at every call site, and adds the sheet UI + soft guards; it does not build new dice math.

---

## 1. The canon rules this implements (read first)

- **One ladder:** the Specialization Die climbs **d6 → d8 → d10 by Depth Training (20 XP per rung) → d12 by Mastery (30 XP)**. A full specialty from nothing to d12 = 90 XP (20+20+20+30).
- **d6 is the first rung** — it *is* the 20 XP you paid to own the feat (`grantsSpecializationDie` true = a feat that starts at d6).
- **Depth Training:** any number of a character's feats may reach **d10**.
- **Mastery:** canon allows **one feat per character at d12**; no other feat exceeds d10. This is the lifelong signature — *for PCs*. **NPCs are routinely built straight to any rung, including d12, with no ladder-climb** (see §1a).
- **Define the specialty narrowly at purchase** — already true in content (Weapon Master names one weapon, Bolt one trapping, Trained Save one Save); the dropdown is *per feat*, so narrowing is already baked in.
- **"Train the feat, not the roll":** the stored size applies **wherever that feat's die fires** — a feat that grants its die in two places (e.g. Battle Awareness on initiative + in-combat Perception) or lends it to allies (Iron Aegis / Rally Point) uses the bigger die in all of them. Since `specDieSize` is one value on the feat, this falls out automatically — just make sure every call site reads it (§3).

## 1a. Keith's rulings that shape the UI — BOTH guards are SOFT (confirmed 2026-12-16)

Two things to discourage, **neither of them hard-blocked**, because the same sheet builds NPCs as well as PCs and a GM must be able to stat a monster straight to its final numbers in one go:

- **Discourage bank-and-leap (skipping rungs).** A PC is meant to buy the die up **one rung at a time** (d6→d8→d10→d12), not sit on 90 XP and jump d6→d12 in a single purchase. But an **NPC is often designed from scratch all the way to Master in one go** — so the dropdown must still *allow* any size. The guard is a **nudge**: the dropdown's default/first-offered next step is the next rung up, and **any change that skips a rung posts a GM-only chat note** (§5) so the GM notices. Not blocked.
- **Discourage over-mastery (a second d12).** Canon is one d12 per *character*; some tables house-rule more, and **NPCs** legitimately may have whatever the GM designs. So a second feat reaching d12 **posts a GM-only chat note and shows a persistent soft warning on the actor sheet** (§5) — never blocked.

*(The whole system already works this way: it **announces** things for the GM to adjudicate — States, Follow-Ups — rather than enforcing them. A GM-only note on an unusual die-step is the same pattern. The dropdown is free; the chat log is where oversight happens.)*

---

## 2. The change (data model)

In `module/data/item-feat.mjs`:

- **Add `specDieSize`** — `StringField`, `choices: SPEC_DIE_SIZES` (`["d6","d8","d10","d12"]`), `initial: "d6"`. Only meaningful when `grantsSpecializationDie` is true (a die-granting feat starts at d6 and can be trained up). When `grantsSpecializationDie` is false, `specDieSize` is ignored (the feat grants no die).
- Keep `grantsSpecializationDie` — it stays the "does this feat have a Specialization Die at all?" switch. `specDieSize` is "how big is it now?"
- `SPEC_DIE_SIZES` already lives in `module/dice/kd20-roll.mjs`; export/import it (or mirror it in `config.mjs` alongside the other feat enums) so the data model, sheet, and hook reference the same list.

---

## 3. Feed the stored size to every die-firing call site

Today three call sites in `module/dice/active-feat.mjs` (lines ~449, ~497, ~528) hard-code the size:

```js
specDieSize: feat.system.grantsSpecializationDie ? "d6" : ""
```

Change all three to read the stored size:

```js
specDieSize: feat.system.grantsSpecializationDie ? feat.system.specDieSize : ""
```

**Also audit the manual/non-active path.** `rollCheck` / `rollSave` / the attack path in `kd20-roll.mjs` take `specDieSize` as a parameter. Wherever a roll originates **from a specific feat** (e.g. a Trained Save feat's Save roll, a Weapon Master attack), the stored `specDieSize` of that feat should drive the parameter instead of defaulting to d6 or a hand-pick. Where a roll is **not** tied to one feat (a bare stat check, a GM-improvised roll), the existing hand-pick dropdown in the roll dialog stays as a manual override — leave it. **Ask Keith if unsure whether a given roll path is feat-driven.**

*(This is the step that delivers "train the feat, not the roll": once the size lives on the feat and every feat-driven roll reads it, a d10-trained feat fires at d10 everywhere it fires, with no per-roll picking.)*

---

## 4. The feat item sheet — the dropdown (free, with a nudge)

In `templates/item/feat.hbs` + `module/sheets/item-sheet.mjs`:

- Show a **Specialization Die** dropdown **only when `grantsSpecializationDie` is true**.
- The dropdown offers **all four sizes** — d6 / d8 / d10 / d12 — selectable in any direction. It is **not** constrained to the next rung; an NPC build needs to set d12 directly. The current size shows as selected.
- **Make the intended PC path obvious without blocking it:** mark the next-rung-up option as the natural step (e.g. the option label for the next rung reads "d8 — next step (20 XP)"), and label the others with their cost and tier so a skip is a visible, deliberate choice: "d10 = 20 XP · d12 = Mastery, 30 XP." (Display only — the system does not deduct XP; XP is a plain number the player tracks. Keep that convention unless Keith asks otherwise.)
- **No hard gate.** Every size stays selectable. The guards live in the chat note + sheet warning (§5), which fire *when the value changes*, not in the dropdown's available options.

*(Rationale, for the implementer: a hard "next rung only" gate would force a GM to click d6→d8→d10→d12 in four separate edits just to stat one boss — pure friction. Free dropdown + a GM-only note on skips gives the player gentle guidance and the GM full speed.)*

---

## 5. The soft guards — a GM-only chat note on change + a persistent sheet warning

**(a) GM-only chat note on an unusual die-step change.** Add a hook — `preUpdateItem` or `updateItem` on a Feat whose `specDieSize` changed (Foundry fires these whenever an item is edited, including from the sheet). When the change is noteworthy, post a **GM-only** `ChatMessage` (whisper to GMs — `ChatMessage.create({ whisper: ChatMessage.getWhisperRecipients("GM"), content: ... })`). Noteworthy = either:
  - **a skip** — the new size is more than one rung above the old (d6→d10, d6→d12, d8→d12); or
  - **a second d12** — this change sets the feat to d12 while the actor already has another feat at d12.
  The note names the actor, the feat, and the change, e.g. *"Grush: **Cleave** set d6 → d12 in one step — fine for an NPC build; for a PC, Depth Training/Mastery is one rung at a time."* / *"Grush: **Cleave** is a second feat at d12 (Mastery). Canon allows one per PC; NPCs and some tables may have more."* Informational only — it changes nothing.
  - Only fire for an actual change (old ≠ new), and only when the feat is on an actor (skip bare compendium/world items with no parent). A normal one-rung PC purchase (d6→d8, d8→d10, d10→d12-when-slot-free) fires **no** note.

**(b) Persistent soft warning on the actor sheet.** In `module/sheets/actor-sheet.mjs`, alongside the existing `featWarnings` (the Trained-Save duplicate / unassigned warnings, ~line 84–98): count feats with `specDieSize === "d12"`; if **more than one**, push a warning like *"More than one feat is at d12 (Mastery). Canon allows one mastered specialty per PC; NPCs and some tables may have more — your call."* Do not block. (This is the always-visible companion to the one-time chat note — the chat note flags the moment it happens, the sheet line keeps showing while it's true.)

*(Optional, ask Keith:)* a parallel soft note "Mastery slot available" when a feat is at d10 and the actor has no d12 yet — polish, skip if time-boxed.

---

## 6. Seed + version + verify

- **`seed-content.mjs`:** every seeded feat that grants a die sets `specDieSize: "d6"` explicitly (the default handles it, but be explicit so reseeds are clean). No seeded feat ships above d6 — training is bought in play. Bump **`CONTENT_VERSION` "11" → "12"**, reseed.
- **`tools/verify.mjs`:** add checks — (a) the field exists with the four choices and d6 default; (b) a feat with `grantsSpecializationDie:false` has no die regardless of `specDieSize`; (c) the three `active-feat.mjs` call sites read `feat.system.specDieSize`, not a literal "d6"; (d) seeded die-granting feats are all at d6; (e) the die-step hook exists and whispers to GM only.
- Bump **system version → 0.12.0**, compatibility verified to the current v14 build.

---

## 7. Phasing (each phase = its own verified milestone; stop and confirm after each)

1. **Data model + seed.** Add `specDieSize` (default d6), set it explicitly on seeded die-granting feats, bump `CONTENT_VERSION`, reseed. *Check: existing feats still fire a **d6** exactly as before — nothing visibly changes yet. Verify green.*
2. **Wire the roll.** Point the three `active-feat.mjs` call sites (and any feat-driven `kd20-roll.mjs` path) at `feat.system.specDieSize`. *Check: set a test feat's `specDieSize` to d10 (via the item sheet or console), fire it — it rolls a **d10**. Set it back.*
3. **The dropdown (free, with the next-step nudge + cost labels).** Add the dropdown to the feat item sheet, all sizes selectable, next rung marked as the step, costs shown. *Check: a d6 feat's dropdown offers d6/d8/d10/d12; choosing any works; the labels make the PC path and the costs clear.*
4. **The soft guards.** Add the GM-only chat-note hook (fires on a skip or a second d12) and the persistent actor-sheet warning. *Check: on a PC, stepping Cleave d6→d8 posts **no** note; jumping d6→d12 posts a GM-only note; building an NPC straight to d12 posts the note but is **never blocked**; a second feat at d12 posts a note and the sheet shows the standing warning. Players never see the GM notes.*
5. **Wrap-up.** `verify.mjs` checks (§6), bump → **0.12.0**, final verify, Keith walks an end-to-end test: a PC buys a feat d6→d8→d10 then masters it to d12 (no notes — the normal path); an NPC statted straight to d12 (note fires, nothing blocked); a second d12 (note + sheet warning, nothing blocked).

---

## 8. Explicitly OUT of scope (leave as-is / TODO)

- **Automatic XP deduction.** XP stays a plain number the player tracks; the dropdown shows the cost but does not spend it. (Changing that is a separate, larger job — the whole XP economy would need modelling.)
- **Any hard block** on die size, skips, or multiple d12s. All guards are soft by design (§1a) — do not add a hard gate even as an option.
- **Retro-naming "Convergence" in the code.** The v0.9.0 plumbing comments say "Convergence/Master" (now retired terms). Renaming comments/vars to "Depth Training / Mastery" is tidy-up, not required for function — do it if cheap, skip if it risks churn. The **picker's existence** is correct; only its old *name* is legacy.
- **Steadfast** (floor a trained die at 4) — a separate deferred feat.
- The threat/NPC importer — a "for later" job per Keith (2026-12-16).

---

## 9. Verification checklist (how Keith confirms it worked)

1. **Loads clean** (v14, current build), zero console errors; verify.mjs green.
2. A **new/seeded** die-granting feat fires a **d6** exactly as it did in v0.11.0 (no regression).
3. The feat item sheet shows a **Specialization Die** dropdown on die-granting feats, all four sizes selectable, with cost/tier labels and the next rung marked as the step.
4. The die **fires at the trained size everywhere the feat fires** (e.g. a d10-trained Battle Awareness gives d10 on both initiative and in-combat Perception).
5. **Nothing is ever hard-blocked** — any size can be set on any feat (NPC builds work in one edit).
6. **GM-only chat note fires** on a rung-skip and on a second-d12, whispered to GMs only (players don't see it); a normal one-rung PC purchase fires no note.
7. **Persistent sheet warning** shows while more than one feat is at d12; it's advisory, not blocking.

When all pass → branch → PR → merge → **tag v0.12.0** (keep `packs/` churn and `lost/` out of the commit, as always).

---

*Source: KD20 Core Rules v0.49 (one-ladder Depth Training & Mastery) / Feats & Gateways v0.50. Confirmed with Keith 2026-12-16: dropdown on the feat item sheet; **both** guards SOFT (the sheet also builds NPCs, which are often statted straight to Master in one go); a GM-only chat message flags an unusual die-step change. Code facts verified against repo tag v0.11.0 (feat model stores only `grantsSpecializationDie`; die hard-coded to d6 at active-feat.mjs lines ~449/497/528; `SPEC_DIE_SIZES` + `rollSpecDie` already exist; `featWarnings` array already on the actor sheet). Design-complete — implement the known shape; ask before inventing.*
