# Claude Code Hand-off — KD20 Foundry System: Saves-as-Component Migration

**For: Claude Code, working in the `kd20` Foundry VTT v14 system** (repo: github.com/hendelmasad/kd20; local `E:\FoundryVTTData\Data\systems\kd20`).
**Prepared: 2026-12-08, against Core Rules v0.45 / Feats v0.45. Revised 2026-12-08 after a read-only state-of-the-code pass — the key names below are now CONFIRMED against the live code, not guessed.**
**Keith is not a programmer** — work in small, verifiable steps; after each one say in plain English what you did, exactly what to click/check in Foundry, and **wait for his confirmation** before the next step. Never assume he can read or debug code.

---

## 0. What this job is (one paragraph)

The KD20 rules just had a **Saves refactor** promoted to canon. The game used to have **six Saves, one per stat** (Strength Save … Charisma Save), plus a **Hardened Save** feat that bought flat +ladder-step height on a Save. That is **replaced** by **seven named Saves** (Charisma now has two), with the five gateways' Save profiles **re-keyed** to the new names, and the Hardened Save feat **retired** in favour of a **Trained Save** feat that grants a **Specialization Die** (not flat height). Your job is to bring the Foundry system into line with the rules. **This is a data-model + seed-content migration**, not a new feature — the roll engine itself barely changes.

**This is its own branch/PR/tag**, separate from any active-feats or contest-macro work. Do the usual careful GitHub Desktop flow with Keith (branch → commit → PR → merge → tag) when it's green. **Starting point: a clean, fully-tested v0.9.0** (branch `main`, tag `v0.9.0`, 363 verify.mjs checks passing). This migration targets **v0.10.0**.

---

## 1. The authoritative design (read these first)

In the project docs (the `docs\` reference folder, design-only, not shipped system data):
- **`KD20_Rules.md` → §Defenses** — the seven Saves, the profile template, the Trained Save, the Fitting Save. **Source of truth.**
- **`KD20_Feats.md`** — the **Trained Save** feat block (replaces Hardened Save), and the re-keyed gateway Save profiles + prereqs.
- **`KD20_Design_TODO.md` → §2i** — the promotion record and a Foundry change-list (this report expands it).
- **`claude/KD20_Saves_DRAFT.md`** — full rationale + the simulation, if you want the "why."

Where anything is ambiguous, **ask Keith — do not guess.**

---

## 2. The seven Saves (the new catalogue) — and the CRITICAL key-rename

Each Save is named for the **act** of resisting; its stat is fixed. **The current code does NOT store Saves under stat keys — it stores them under the old v0.36 flavour names (`withstand`, `reflexes`, `fortitude`, `composure`, `resolve`, `poise`), with the "Strength Save…" strings as display labels only.** So this migration is a **key rename + a split**, mapping the six old internal keys to the seven new ones:

| New Save (label) | new key | stat | ← old internal key |
|---|---|---|---|
| Stand Firm | `standFirm` | str | ← `withstand` |
| Evade | `evade` | dex | ← `reflexes` |
| Endure | `endure` | con | ← `fortitude` |
| Clear Mind | `clearMind` | int | ← `composure` |
| See Through | `seeThrough` | wis | ← `resolve` |
| Be Brave | `beBrave` | cha | ← `poise` **(splits)** |
| Iron Will | `ironWill` | cha | ← `poise` **(splits)** |

**The two structural changes that will bite if missed:**
1. **`poise` splits into TWO Saves** — `beBrave` and `ironWill`, both mapping to `cha`. Six internal keys become **seven**, and **two of the seven map to the same stat (`cha`)**. Any code that assumed "one Save per stat," or that iterates the six stats to build the six Saves, **must change** to iterate the seven-entry Save list instead.
2. **Everything keyed off the old names must move** — `SAVE_KEYS`, `SAVE_STATS`, `SAVE_LABELS`, `SAVE_COVERAGE`, every gateway's `saveProfile` object (which uses the old keys), the sheet template's Save loop, and `verify.mjs`'s Save checks.

A Save roll is: `1d20 + stat bonus + gateway Save value + (one Specialization Die, if the Save is trained)`, read on the existing margin/outcome ladder vs. the attacker's total. **The roll/margin/outcome engine does not change** — only what feeds the Save's standing bonus, and that there are seven of them.

**New `SAVE_COVERAGE` text (the "Default for" lines):**
- `standFirm` — shove, grapple, trip, forced movement, being knocked down.
- `evade` — blasts, areas, traps, falling objects.
- `endure` — poison, disease, exhaustion, pain.
- `clearMind` — altered thoughts: telepathy, memory tampering, confusion, implanted belief.
- `seeThrough` — fooled senses: illusion, deception, sensing wrongness.
- `beBrave` — forced feeling: fear, intimidation, panic, terror, being cowed.
- `ironWill` — forced action: domination, compulsion, charm, possession, being commanded.

---

## 3. The five gateway Save profiles (re-keyed)

Template is unchanged in shape: **two +3, one +1, one −3, the rest (three) 0.** Re-seed all five. Note the values *moved* as well as re-keyed — this is not a mechanical rename of the old profile, it's the new design:

| Gateway | +3 | +3 | +1 | −3 | (the other three = 0) |
|---|---|---|---|---|---|
| **Warrior** | Be Brave | Endure | Stand Firm | **Clear Mind** | Evade, See Through, Iron Will |
| **Scout** | Evade | See Through | Stand Firm | **Iron Will** | Endure, Clear Mind, Be Brave |
| **Adept** | Clear Mind | See Through | Iron Will | **Endure** | Stand Firm, Evade, Be Brave |
| **Guardian** | Stand Firm | Endure | Iron Will | **Evade** | Clear Mind, See Through, Be Brave |
| **Face** | Iron Will | Be Brave | See Through | **Endure** | Stand Firm, Evade, Clear Mind |

In the data this is a `saveProfile` object **re-keyed from the old flavour keys to the new Save keys**, e.g. Warrior:
```
saveProfile: { standFirm: 1, evade: 0, endure: 3, clearMind: -3, seeThrough: 0, beBrave: 3, ironWill: 0 }
```
*(Sanity check vs. the OLD seed, which was Warrior Str+3 Dex+1 Con+3 Int0 Wis0 Cha−3 under the old keys: the new Warrior is genuinely different — its −3 moved from Charisma to Clear Mind/int, and Charisma's old single −3 is gone, replaced by Be Brave +3 / Iron Will 0. Don't try to "convert" the old numbers; seed the new table fresh.)*

---

## 4. Hardened Save → Trained Save (the feat change)

- **Retire the Hardened Save feat** and its computing machinery. In the current code this includes the `SAVE_LADDER` ([-3, 0, 1, 3, 5]), `HARDENED_SAVE_COST` ({0:20, 1:20, 3:30, 5:40}), and the `hardenedSaveCap(profile)` helper, plus the Hardened-Save contribution to each Save's computed total in `actor-character.mjs`, and the Hardened Save seed feat. **All of that flat-height machinery comes out.**
- **Add a Trained Save feat**: 20 XP, taken once per Save, carries **which Save** it trains (one of the seven new keys), and grants a **Specialization Die** on that Save (default d6). It does **not** add flat height. The die uses the **same die-size plumbing** as the Convergence/Master-Feat die-step work already in v0.9.0 (d6→d8→d10→d12 — v0.9.0 shipped a "spec die size" picker) — so Trained Save should ride that existing mechanism; a plain d6 is the floor if in doubt.
  - Note: the sheet currently *calculates* three feat types — **Hardened Save, Armour Training, Unarmored Defense**. Trained Save replaces Hardened Save in that calculating set (it contributes a Spec Die to a Save roll, not a flat number to the Save total). Armour Training and Unarmored Defense are **unchanged**.
- **Prerequisite rewiring:** anywhere a feat required "a Strength Save feat" it now requires **"a Trained Save (Stand Firm)"** (satisfied by owning a Trained Save on that Save, or a gateway feat that grants a Spec Die on it — e.g. Steel Discipline grants the die on Stand Firm). Affected feats: **Steel Discipline, Iron Resilience, Bulwark, Unbreakable**. In Foundry these are display-only prereq text, so this is a string update unless prereq checks are automated.

**Height principle note (for your own sanity-checking, not a code task):** Saves no longer sell flat height anywhere. AC feats and HP feats are unchanged — those are not roll bonuses.

---

## 5. Exactly where this lives (CONFIRMED from the state-of-the-code pass)

- **`module/config.mjs`** — holds `SAVE_KEYS`, `SAVE_STATS`, `SAVE_LABELS`, `SAVE_COVERAGE`, `SAVE_LADDER`, `HARDENED_SAVE_COST`, `hardenedSaveCap()`. **Re-key all the Save maps** to the seven new keys (§2), rewrite `SAVE_COVERAGE` (§2), and **delete `SAVE_LADDER` / `HARDENED_SAVE_COST` / `hardenedSaveCap`** (Hardened Save is gone).
- **`module/data/actor-character.mjs`** — computes HP, AC, initiative bonus, and the Saves. **Change the Save computation** to iterate the seven Saves, pull each gateway `saveProfile` value by the new key, **drop the Hardened-Save flat contribution**, and **add the Trained-Save Specialization Die**. Watch the two-cha-Saves case here especially.
- **`module/data/item-gateway.mjs`** — the gateway item's `saveProfile` field shape (now seven keys).
- **`module/seed-content.mjs`** — re-key + re-seed all five gateway `saveProfile`s (§3); replace the Hardened Save seed feat with Trained Save; **bump `CONTENT_VERSION`** (currently `"9"` → `"10"`). The seed also has 41 feats, 1 weapon (Short Sword), 4 armour items — leave those except the Hardened→Trained swap and any prereq strings (§4).
- **`module/dice/kd20-roll.mjs`** — the roll engine (stat checks, Saves, attacks, Action Dice, chat cards). `rollSave` reads the Save by key; update it to the new keys. The margin/outcome logic stays. **Leave the "automate attacker-vs-defender contests" TODO alone** — that's the separate active-feats/contest job (§7).
- **`templates/actor/character.hbs`** — the Saves display block must render **seven** rows (currently six); Charisma appears twice (Be Brave + Iron Will). Labels = the act-names.
- **`module/sheets/item-sheet.mjs` + the feat item sheet template** — the Trained Save feat needs a "which Save" picker where Hardened Save had its Save + step pickers.
- **`tools/verify.mjs`** — currently 363 checks across 33 sections, including a Saves section and a Hardened Save section. **Rewrite those** to the seven-Save model and a Trained-Save check; remove Hardened-Save-ladder assertions. Everything else (initiative, multi-target attacks, damage, Devotion, armour, AC) should keep passing untouched.

---

## 6. Clean-migration window (important — simplifies everything)

The test world is **disposable** (Keith's test characters and monsters are throwaway and can be deleted). The state pass confirmed there is **no live character data worth migrating**. So **do NOT write runtime data-migration code** for the old `withstand`-keyed actors. The right move is:
- Bump `CONTENT_VERSION` (`"9"` → `"10"`), reseed the compendium packs fresh with the new Save catalogue and re-keyed gateway profiles,
- and have Keith **delete the old test actors and re-make them** from the fresh gateways after the update loads.

This removes the only risky part (a live `saveProfile` key migration across the `poise`-splits-into-two boundary).

**Packs hygiene (a known trap from last release):** do **not** commit the `packs/` LevelDB churn or any `lost/` repair-leftover folders. The state pass confirmed the only working-tree changes right now are `packs/` DB rewrites (normal), plus a GitHub Desktop stash holding only pack files. When GitHub Desktop shows dozens of `packs/` files staged, that's the trap — exclude them; the real commit should be the source files only.

---

## 7. Explicitly OUT of scope for this job (leave as TODO)

- The **Fitting Save** — it's GM adjudication (the GM picks a different Save by hand). **No automation.** A tooltip/note is plenty.
- The `rollSave` **"pull attacker's total from the card" contest** work — that's the separate active-feats/contest job (there's already a TODO comment in `kd20-roll.mjs` for it; leave it).
- The **Steadfast** feat (floors a Trained-Save die at 4) — deferred, not built.
- Any **threat/NPC Save** authoring UI — monsters list Saves, but that rides the later threat-importer work.

---

## 8. Verification checklist (how Keith confirms it worked)

Walk him through these one at a time:
1. **Loads clean:** Foundry v14 starts, kd20 loads, **zero console errors** (F12). *(Foundry is now on build 369 — also bump `system.json` `compatibility.verified` to `14.369` while here.)*
2. **Seven Saves show:** open a character sheet — the Saves block lists **seven** rows with the act-names (Stand Firm, Evade, Endure, Clear Mind, See Through, Be Brave, Iron Will), and **Be Brave + Iron Will both read off Charisma**.
3. **Profiles correct:** make a fresh **Warrior** — Be Brave +3, Endure +3, Stand Firm +1, **Clear Mind −3**, rest 0. Spot-check one other gateway (e.g. **Guardian**: Stand Firm +3, Endure +3, Iron Will +1, **Evade −3**).
4. **A Save rolls** correctly: pick a Save, it rolls `1d20 + stat + gateway value` and reads the right outcome tier vs. a stated target.
5. **Trained Save works:** add a Trained Save feat for a Save → that Save's roll now includes one Specialization d6; no flat bonus was added.
6. **Hardened Save is gone:** it no longer appears as a feat / no longer adds flat height / the ladder constants are removed.
7. **Fresh reseed:** old test actors deleted and re-made show the new profiles (confirms `CONTENT_VERSION` bumped to 10 and packs reseeded).
8. **Tests green:** `tools/verify.mjs` passes again, with its Saves/Hardened sections rewritten to the seven-Save + Trained-Save model.

When all pass, this migration is done — then do the branch → PR → merge → **tag v0.10.0** release with Keith.

---

*Source: KD20 Core Rules v0.45 / Feats v0.45 (Saves-as-Component promotion, 2026-12-08), reconciled against a read-only state-of-the-code pass of the live v0.9.0 system (2026-12-08). Companion to KD20_Implementation_Spec.md (note: that spec is v0.32 and predates Saves entirely — Saves were shipped to the live system after it, so this report, not the spec, governs the Save mechanics).*
