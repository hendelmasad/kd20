# Claude Code Hand-off — KD20 Foundry: Active Feats

**For: Claude Code, working in the `kd20` Foundry VTT v14 system** (repo: github.com/hendelmasad/kd20; local `E:\FoundryVTTData\Data\systems\kd20`). Current shipped: **v0.10.0**. This work targets a new minor release (**v0.11.0**).
**Keith is not a programmer** — work in small, verifiable steps; after each one say in plain English what you did, exactly what to click/check in Foundry, and **wait for his confirmation** before the next step. Never assume he can read or debug code.

---

## 0. What this job is (one paragraph)

Right now most Feat items are **descriptive** — they show text, and the player resolves the mechanical part by hand. This job makes a Feat able to **DO something when a button is pressed**: fire an attack, force a Save, apply a State/Modifier/heal, as a self-effect or against a target. The rules already define the shape — **the five-slot "Anatomy of an Active Feat"** (Core Rules → *Capabilities* → *The Anatomy of an Active Feat*). Your job is to put those five slots on the Feat data model and make a feat so configured **rollable from the sheet**, resolving through the roll pipeline that already exists. **This is design-complete**: the rules are settled; you are implementing a known shape, not inventing mechanics. Where anything is ambiguous, **ask Keith — do not guess.**

**This is a bigger job than the Saves migration** — it adds real behaviour, not just re-keys data. So it is **phased** (below), each phase its own verifiable milestone, and it reuses as much of the existing pipeline as possible rather than building a parallel one.

---

## 1. The authoritative design (read first)

In the `docs\` folder (all current):
- **`KD20_Rules.md` → *The Anatomy of an Active Feat*** — the five slots. **Source of truth.** Also read the sections it leans on: *Contest or Save? The Active/Passive Line* (symmetric/asymmetric), *States and the Two Levers*, *Effect Escalation*, *Decisive and Supreme Rewards* (Precision Die / Follow-Up), *Defenses* (the seven Saves).
- **`KD20_Feats.md`** — the authored active feats you'll wire up: **Bolt, Blast, Ward** (Adept spells), **Taunt, Guardian's Reach** (Guardian), **Rattled, Crowd Control** (Face), **Adrenaline Rush** (martial self-heal), **Smite / Wrath of the Unbroken Blade** (Devotion). Their prose Trigger/Effect text is the spec for each one's slot values.
- **`claude/KD20_Foundry_Build_Log.md`** — current code state, the roll pipeline, the `rollSave` contest TODO.

---

## 2. The five slots → data-model fields

Add these fields to the **Feat** item data model (`module/data/item-feat.mjs`). A feat is "active" when it declares an action; passive/descriptive feats leave these empty and behave exactly as today.

| Slot | Field(s) | Values |
|---|---|---|
| **(invoke)** | `isActive` (bool) | true = shows an "Activate/Attack" button on the sheet |
| **1. Trigger** | `trigger` (text, display) + `cost` | `cost`: `none` / `actionDie:N` / `oncePerCombat` (or both). The cost gates/charges on activation. |
| **2. Roll** | `rollMode` (enum: `checked` / `unchecked`), `rollStat` (str/dex/…/gateway-casting), `usesSpecDie` (bool), `amountDie` (e.g. `d6` / `actionDie` — for unchecked "how much") | Checked → `1d20 + rollStat (+ Spec Die)`. Unchecked → no d20; roll `amountDie` (or flat) for the payload amount. |
| **3. Opposed by** | `defense` (enum): `ac` / `save:<key>` / `opposed:<rolltype>` / `dc:<n>` / `self` | `save:evade`, `save:beBrave`, etc. (the seven Save keys). `self` is required for `unchecked`. |
| **4. Payload** | `payload` object: `{ damage?: {die, stat}, state?: {name, lever, value, endsWhen}, modifier?: {value}, heal?: {die-or-flat}, scope: single|area }` | Composed and/or. `state.lever` = `modifier` or `permission` (Two-Lever model). `scope:area` suppresses the Precision Die. |
| **5. Escalation** | `escalation` object: `{ precisionDie?: <size>, followUp?: bool, axisStep?: <axis> }` | What Decisive/Supreme add. Empty for unchecked. |

**Keep it declarative.** A feat is a *bundle of these fields*; the roll engine reads them and does the right thing. Do **not** write per-feat code — the whole point is one resolver driven by the data.

---

## 3. How it resolves (reuse the existing pipeline)

`module/dice/kd20-roll.mjs` already does stat checks, Saves, attacks, Action Dice, chat cards, and the margin→tier ladder. An active feat activation routes through it:

- **`rollMode: checked` + `defense: ac`** → *this is already an attack roll.* Reuse the target-aware attack path (0/1/2+ targets, per-target tier, damage, Precision on Decisive/Supreme). The feat's `payload.damage` supplies the dice; `escalation.precisionDie` the Precision. **Bolt and Monk strikes are this.**
- **`rollMode: checked` + `defense: save:<key>`** → the attacker rolls `1d20 + stat (+Spec)`; **each target rolls the named Save** against that total (this is the **`rollSave` attacker-vs-defender contest** — the TODO already in `kd20-roll.mjs`; *this job is where it gets built*). On a failed Save, apply the payload. **Blast (Evade), Taunt/Rattled (Be Brave) are this.**
- **`rollMode: checked` + `defense: opposed:<rolltype>`** → both roll their own `stat + Spec`; higher wins (symmetric contest). Rare; wire it but no authored feat needs it yet — a stub + clear TODO is fine if time-boxed.
- **`rollMode: checked` + `defense: dc:<n>`** → roll vs. a static number (incl. self-aimed, e.g. shrug a condition).
- **`rollMode: unchecked`** → no d20; roll `amountDie` if present, apply `payload` to self. Post a simple chat card ("Adrenaline Rush: healed 4"). **Adrenaline Rush is this.**

**Payload application in v0.11.0 is deliberately light.** Apply what's cheap and safe:
- **Damage / heal** → compute and show; HP application to targets can stay GM-click (matching how attacks already surface damage) unless the attack path already auto-applies.
- **State / Modifier** → **surface as a clearly-labelled chat-card line + a reminder** ("Target is *Rattled* −3 on next action" / "Target *must target you* — Permission, ends end of its next turn"). **Do NOT build automated condition tracking / expiry in this job** — States automation is its own future piece (it's on the out-of-scope list in the Implementation notes and the TODO). The card tells the GM what to apply; the GM applies it. This keeps the job bounded.

---

## 4. Phasing (each phase = its own verified milestone; stop and confirm after each)

1. **Data model + sheet button.** Add the fields (§2); add an "Activate" (or "Attack" for `defense:ac`) button on active feats on the character sheet. No resolution yet — the button can just post "activated <feat>" to chat. *Check: an active feat shows a button; a passive one doesn't.*
2. **Checked vs. AC (reuse attack path).** Wire `defense:ac` feats through the existing target-aware attack flow. *Check: **Bolt** fires from the sheet, rolls d20+int+Spec vs. a target's AC, shows the tier, d8+int damage, Precision d8 on Decisive/Supreme. Mykull's "Song of the Typhoon: Bolt" finally works.*
3. **Checked vs. a Save (build the `rollSave` contest).** The attacker rolls; targets roll the named Save vs. that total; failed targets get the payload (surfaced on the card). *Check: **Blast** → each target rolls Evade; **Rattled** → target rolls Be Brave, card shows the −3; **Taunt** → card shows the "must target you" Permission note.*
4. **Unchecked / self-effect.** *Check: **Adrenaline Rush** → spend an Action Die (and respect once-per-combat), heal the die's roll, card shows the amount; no d20, no tier.*
5. **Seed + retrofit.** Set the five-slot fields on the authored active feats in `seed-content.mjs` (Bolt, Blast, Ward, Taunt, Guardian's Reach, Rattled, Crowd Control, Adrenaline Rush, Smite, Wrath). Bump `CONTENT_VERSION`, reseed. Update `tools/verify.mjs` with active-feat checks. *Check: the seeded feats activate correctly; verify green.*
6. **Wrap-up.** `opposed:` symmetric stub (if not done) with a TODO; bump system version → **0.11.0**, compatibility verified to current build; final verify; Keith walks an end-to-end test on a fresh actor.

---

## 5. Explicitly OUT of scope (leave as TODO)

- **Automated State/condition tracking and expiry** — payloads *announce* the State on the card; the GM applies it. (This is its own future job.)
- **Auto-targeting / AoE template placement** beyond what the attack path already does for area.
- **Trapping automation** — the Decisive rider State is announced, not auto-applied (same as States above).
- **The threat/NPC actor type** — but **build the resolver track-agnostically** (an ability is the same five slots whether on a PC feat or a monster), so the later threat importer reuses this, not a parallel system. Don't special-case "only PCs can have active feats" in the resolver.
- **Convergence/Master die-stepping** on an active feat's Spec Die beyond what the existing spec-die-size picker already offers.

---

## 6. Verification checklist (how Keith confirms it worked)

1. **Loads clean** (v14, current build), zero console errors.
2. **Active vs. passive:** an active feat shows an Activate/Attack button; a passive feat (e.g. Weapon Master) does not.
3. **Bolt** (checked/AC): fires vs. a target, correct tier, d8+int damage, Precision d8 on Decisive/Supreme.
4. **Blast** (checked/Save, area): each target rolls **Evade** vs. the cast total; failers take d6+int; **no** Precision Die; card notes the trapping rider on Decisive.
5. **Rattled / Taunt** (checked/Save): target rolls **Be Brave**; card shows the **−3** (Rattled) / the **"must target you" Permission note** (Taunt).
6. **Adrenaline Rush** (unchecked/self): spend an Action Die, once-per-combat respected, heals the die's roll; no d20/tier.
7. **Seeded feats** carry the right slot values; **verify.mjs** green.

When all pass → branch → PR → merge → **tag v0.11.0** (keep `packs/` churn and `lost/` out of the commit, as always).

---

*Source: KD20 Core Rules v0.47 (The Anatomy of an Active Feat) / Feats v0.46. The five slots are the contract; this handoff maps them to the Foundry data model and the existing roll pipeline. Design-complete — implement the known shape; ask before inventing.*
