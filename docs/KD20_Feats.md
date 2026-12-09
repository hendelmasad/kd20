# KD20 — Feats & Gateways
**Version: v0.46 — 2026-12-09** *(companion to Core Rules v0.47; 🧪 PLAYTEST: die-step Master Feat, 30 XP. Saves-as-Component: seven named Saves, re-keyed profiles, Hardened Save → Trained Save. v0.46 adds a pointer to the five-slot Active-Feat anatomy — active feats are authored in that shape.)*

*The capability content layer. Cluster feats are the narrow d6-on-trigger capabilities of the KD20 Capabilities system; a **gateway** is an identity (calling, profession, culture) that opens a curated menu of them. Feats are authored **once** in the Feat Library and referenced by every gateway that offers them — so overlapping gateways share one feat rather than duplicating it.*

*Feats ported and translated from the MYD20 Branch resource through KD20's decisions (see the Feat Translation Guide). Costs and details provisional; this is a growing document — five gateways built so far (Warrior, Scout, Adept, Guardian, Face); further gateways follow the same treatment.*

*Save vocabulary (v0.45): the seven Saves are named for the **act of resisting** — **Stand Firm** (str), **Evade** (dex), **Endure** (con), **Clear Mind** (int), **See Through** (wis), **Be Brave** (cha), **Iron Will** (cha). A feat that trains a Save is a **Trained Save (X)** feat — it grants a Specialization Die on that Save (there is no flat-height save feat anymore; the old Hardened Save is retired). A prerequisite "requires a Trained Save (Stand Firm)" is met by owning that Trained Save or any gateway feat that grants a Spec Die on it. See Core Rules → Defenses. Retired names, so older feat text still parses: the six stat-named Saves (Strength/Dexterity/Constitution/Intelligence/Wisdom/Charisma Save) and before them Withstand/Reflexes/Fortitude/Composure/Resolve/Poise — all superseded by the seven above.*

---

## How to Read a Feat

Every feat is written in the same five-part shape:

> **Feat Name** — *Prerequisite* · **Cost** XP 
> **Trigger:** the specific circumstance in which the feat's die fires or its effect activates. 
> **Effect:** what happens, always in KD20's own vocabulary — a **Specialization Die** (a d6) on a roll; a **State** (Modifier or Permission lever); a **Follow-Up**; a Modifier-Ladder value; or an Action-Die-fuelled reaction.

**Reading conventions:**
- **Prerequisite** is a gateway plus, where relevant, a Statistic minimum (e.g. *Warrior · STR 14*) and/or a prior cluster feat. KD20 gates on gateway + stat + prior feats, never on a "skill rank" (there are none). **One feat category adds a fourth gate — the *Vow*** (a standing, revocable fictional commitment); it is the one prerequisite you can *lose* after meeting it. See **Devotion Feats** below.
- **Cost** uses the standard economy pegs: **cluster feat 20 · Master Feat 30** (🧪 *PLAYTEST v0.44*, was 40; gateway feats themselves cost **30**, listed with the gateway). All provisional, simulation-supported.
- **One die applies.** If several of a character's feats could fire on one roll, only **one** Specialization Die is added; the player picks which, and the chosen feat sets the fiction (see core rules).
- **Active powers cost an Action Die.** Where a feat grants an *activated* effect that would otherwise need a "once per scene" limiter, KD20 instead charges **1 Action Die** to use it — the pool is the limiter, consistent with the reaction economy. Passive and always-on feats cost nothing to use.
- **Active feats follow the five-slot anatomy.** A feat that *does something when invoked* (an attack, a force-a-save, a self-effect) is authored in the shared shape from Core Rules → *The Anatomy of an Active Feat*: **Trigger · Roll** (checked d20, or unchecked) **· Opposed by** (AC / a Save / an opposed capability / a static DC / self) **· Payload** (damage · a State · a Modifier · a heal, composed and/or, at single or area scope) **· Escalation** (Precision/Follow-Up or an effect-axis step). The entries below write Trigger/Effect in prose, but each maps onto those five slots — which is also how the Foundry item carries it.

---

## Design Principles (for the feat author)

Two guardrails govern every feat in this document. A candidate feat that fails them is redesigned or dropped — this is what keeps the library honest and consistent across a hundred-plus feats.

**1. Feats rarely sell height — and never on offense.** KD20's advancement runs in four separate lanes (see Core Rules — *Where Bonuses Come From*): **height** (a higher permanent ceiling) comes *chiefly* from raising a Statistic; **breadth** comes from feats; **focus** comes from spending Action Dice; **consistency** comes from the floor pattern. Feats live in the *breadth* lane by default. If a player wants a flat, permanent *offensive* increase — a bigger attack, a bigger number pushing against DCs — the answer is "raise your stat," never "buy a feat." **Offensive height is an absolute no:** a feat that simply makes your rolls-against-a-target bigger is the DC/margin treadmill the whole system is built to avoid, and it is forbidden with no exceptions, **even as a buy-once feat** (buying a bigger offensive number once is still buying the treadmill).

> **The restraint is modesty, not prohibition — and it bends only for defense.** A feat *may* buy permanent, flat height on a **defense**, and a small, named set of them does. These are deliberate, sanctioned, and bounded — *rare by design*, not loopholes. The reasons the offensive case lacks: (a) defensive height never drives the margin/DC treadmill (you get harder to hurt; you don't get a bigger number pushing *against* DCs); and (b) every such feat is **bounded and costed above a cluster feat**. The sanctioned defensive-height feats, all below:
> - **AC height** — **Armour Training** / **Unarmored Defense** (buy-once/capped, gated on a fiction requirement — armour worn, or armour absent — plus the **~20 AC soft cap**). AC is a static target the attacker rolls against, not a roll bonus.
> - **HP height** — the **HP feats** (one per stat, buy-once each, gated at **stat 16+**; the 16+ gate ties durability to stat growth, which is itself catalyst-gated, so HP earns in slowly). HP is a damage buffer, not a roll bonus.
>
> That list is the *whole* of it, and note what is **no longer on it: Save height.** As of v0.45 Saves are trained by a **Specialization Die** (the **Trained Save** feat), not a flat bonus — so a Save feat is *breadth* (a conditional die that steps d6→d12 like any other), never height. AC and HP remain because neither is a roll bonus: AC is a static number the attacker rolls against, HP a damage pool. The one old roll-based height exception (Hardened Save) is gone, and **"feats never sell height on a roll" is now absolute, offense and defense alike.**

**2. A legitimate cluster feat adds one of four things — never just a bigger bonus:**
- **A new trigger** — a circumstance where you're now exceptional that you weren't before (*Weapon Master*: your rapier attacks now get a die; *Ambush*: attacking from concealment now gets a die).
- **A new option** — a thing you can now *choose to do* that others can't (*Cleave*: drop a foe, take a free attack; *Flurry*: spend a die for a second strike).
- **A permission change** — you can now do something the rules normally forbid (*Skirmish Mastery*: ignore Zone-of-Control reactions; *Battle Awareness*: cannot be surprised).
- **A state / follow-up change** — your Decisive or Supreme results gain new consequences (*Brutal Strike*: widen the States your Follow-Up can impose; a riposte on a Decisive parry).

The test for any proposed feat: *does it give a new thing to do or a new circumstance to excel in — or does it just make a number bigger?* Only the former is a feat.

**3. Design overlap deliberately — the Venn test.** 🧪 *(v0.44 — replaces the old "minimize overlap" rule.)* Convergence (Core Rules) *rewards* feats whose triggers sometimes coincide, so overlap is no longer something to stamp out — it's something to *shape*. Picture each feat's trigger as a circle:
- **Partial overlap is the goal.** Two feats should share *some* ground but each keep a **solo zone** — a circumstance where only it fires. That solo zone is what makes it worth owning on its own; the shared ground is what makes Convergence occasionally pay off. Complementary overlap *within a gateway* is a feature — it lets a player build a genuine niche whose pieces reinforce each other.
- **Merge identical circles.** If two feats fire in exactly the same circumstances, they aren't two feats — collapse them into one.
- **Forbid nested circles.** A narrow feat entirely *inside* a broader one (it never fires when the broad one doesn't) is a trap: it can never be a true independent source for Convergence, and it's a worse buy than the broad feat. Don't author it.

The old "minimize overlap" rule was really guarding against **tiers** (HP Boost I/II — buying the same thing twice for a bigger number); **buy-once** already forbids that, so the authoring rule is free to *embrace* complementary overlap instead.

**4. The independence test (for the GM's convergence count).** When feats converge on a roll, each only counts as a step if its trigger **genuinely fires for its own reason**. If one feat's trigger fired *only because* another feat's did — a dependent, not an independent, source — it does not add a step. This is the gate that keeps Convergence honest: breadth that *happens* to align, never a chain a player engineered.

---

Available to any character, once, permanently.

> **Master Feat** — *any one cluster feat you already own* · **30** XP · 🧪 *PLAYTEST (v0.44)* 
> **Trigger:** a *narrower* signature circumstance you carve out of the chosen feat's trigger (e.g. from *Weapon Master (Rapier)* → "the first exchange against a single foe"; from *Ghost Step* → "moving through a space you have scouted beforehand"). 
> **Effect:** on that narrowed trigger, your Specialization Die **steps up one size** on the shared ladder — **d6 → d8** (and higher if Convergence also applies, since mastery counts as one step; see Core Rules → *Convergence*). It is a step on the same die ladder as everything else, never a second die. 

One Master Feat per character, ever. **No retraining, no refund.** Mastery is a lifelong pursuit; its permanence also protects player niches (a claimed specialty stays claimed, and the party diversifies rather than converging). It is the depth lane — the only way to get *sharper* at a single thing (convergence rewards *breadth*, many feats aligning; mastery rewards *depth*, one feat narrowed), and it reaches rolls convergence cannot: a lone specialist's single-feat rolls, where nothing converges. Choose wisely. *(🧪 **PLAYTEST v0.44:** reborn as a die-step rather than a second d6, re-priced 40 → 30 to match the smaller gift — confirm in play before locking.)*

*(General principle, applies to the Master Feat and every purchase: **XP is never refunded** for a lost, broken, or abandoned purchase. XP buys what you had and used, not a cancelable reservation — see Core Rules.)*

## Other Universal Feats

These, like the Master Feat, are available to **any character regardless of gateway** (they are not drawn from a gateway's cluster menu). They deepen the Action Dice pool — the *throughput* lane of advancement.

> **Deep Well** — *universal; may be taken up to twice* · **40** XP (second purchase **60** XP) 
> **Trigger:** passive, always on. 
> **Effect:** your Action Dice **refresh rate increases by +1** (permanently). Deliberately expensive — a pool bump helps in every scene, forever, so it costs well above a cluster feat and escalates on the second purchase. **Capped at +2 total** (e.g. Heroic 5 → 6 → 7). Pure throughput: more clutch moments, same d6 dice. *(The steep cost is the gate — in practice only established characters afford it, so "veterans have deeper pools" emerges from the price, no separate progression track needed.)*

> **Singular Path** — *universal; requires **Deep Well**; requires you to be **locked to a single gateway** (you have taken, and will take, no second gateway)* · **40** XP 
> **Trigger:** actions that fall within your gateway's **written theme** (below) — GM adjudicates edge cases against that theme, with table input. 
> **Effect:** you gain **two extra Action Dice** (added to your pool / refresh) that may be spent **only** on themed actions. This is the reward for *devotion*: the focused character's answer to the breadth a second gateway would offer — mastery of one calling instead of access to two. 
> **The single-gateway lock is breakable, at a cost:** if a dramatic turn later leads you to take a second gateway, you may — but doing so **forfeits Singular Path and its two themed dice, and the XP is not refunded.** The XP bought the devotion you lived, not a reservation you can cancel; choosing a new path ends the mastery, it does not un-spend the years. *(This pairs with the Multi-Gateway rule, see Core Rules: breadth and focus are the two sides of advancement, each with its own reward.)*

### Defensive Feats (universal)

> **Trained Save** — *universal; taken once per named Save; repeatable only across different Saves, never twice on the same one* · **20** XP 
> **Trigger:** you make the named Save (on its own trigger — a shove for Stand Firm, a blast for Evade, a fear effect for Be Brave, and so on). 
> **Effect:** add a **Specialization Die** to that Save. The die is a d6 that steps **d6 → d8 → d10 → d12** by convergence and the Master Feat, exactly like any other Specialization Die — so a Trained Save is *breadth* (a conditional die), never flat height. Your Save becomes `1d20 + stat + gateway value + a Specialization Die` on its trigger.
>
> **Training your −3 is a character arc, not a free patch.** You may buy a Trained Save on a Save your gateway set to −3 — but because it is a conditional die and not a flat bonus, it *works around* the weakness rather than erasing it, and (per Pillar 1) the GM gates it behind a fiction that earns it: a hard-won exposure, a mentor, a vow, a ritual. Sim-vetted: a −3 Save trained to `−3 + d6` patches the hole about as well as the old flat −3→0 step (a touch better on average) **without** letting the trained weak-Save catch an untrained specialist's +3 — a ~12-point gap holds at every DC tier, so a trained Warrior's Clear Mind still reads as *worked-at*, never as *equal to an Adept's*.
>
> *(This replaces the retired **Hardened Save** flat-height ladder. A prerequisite "requires a Trained Save (X)" is met by owning Trained Save on that Save, or any gateway feat that grants a Spec Die on it — e.g. Steel Discipline grants a die on **Stand Firm**, Iron Aegis on allies' Saves. A later **Steadfast** feat may add a reliability option — floor the Trained die's roll at 4, as the gateway boost-floors do — but it is deferred until the base Trained Save has table time.)*

#### AC Feats — "Hard to Hit," by Two Fictions

AC is deliberately **not** in the gateway Save profile (see Core Rules → *Defenses*): being hard to hit is a *characterful, invested* thing, and callings become hard to hit by different fictions. These are the feats that do it — a sanctioned place a feat buys flat **AC** (which is not a roll bonus — it is the static target the attacker rolls against — so it sits outside the "feats never sell height on a roll" rule), held in band by buy-once/capped limits, a fiction requirement, and the **~20 AC soft cap** (Core Rules). The two flavours are **mutually exclusive by their requirements** — one needs armour, the other needs its absence — so they never stack.

> **Armour Training** — *universal (drawn by armour-wearing gateways — Warrior, Guardian, and future heavies); requires armour heavier than light actually worn; may be taken up to twice* · **30** XP (second purchase **40** XP) 
> **Trigger:** passive, always on while you wear armour heavier than *light*. 
> **Effect:** you add **+1 AC** from trained use of your worn armour (the drill that makes steel do its full work). A **second purchase** adds another **+1** (max **+2** total). The bonus applies only while the armour is worn; strip it off and the trained bump goes with it. *(The plate-knight route: the AC comes from the gear, the feat is the mastery of it. Capped at +2 and gated on wearing real armour, so it can't spiral the static band — the ~20 soft cap is the ceiling. This is flat AC — a static defensive number, not a roll bonus — and priced above a cluster feat.)*

> **Unarmored Defense** — *gateway-themed (the gateway names the stat — Monk, Rogue/Swashbuckler, Barbarian, and future light fighters); requires **light or no armour***; buy-once* · **30** XP 
> **Trigger:** passive, always on **while you wear light or no armour** (a shield is fine). 
> **Effect:** your AC becomes **`10 + dex + [your gateway's themed stat]`** instead of the armour formula — your training *is* your defense:
> - **Monk → wis** (awareness as armour; you flow around the blow)
> - **Rogue / Swashbuckler → cha** (audacity and flair; too dashing to be where the blade lands)
> - **Barbarian → con** (raw toughness and battle-instinct turning hits aside)
>
> The gateway fixes the stat (like Spellcasting's casting stat — not player-chosen). **Self-limiting:** `10 + dex + stat` with both stats high lands around **~20** at the extreme — the same band-top an agile-armoured veteran reaches, by a different route — so no separate cap is needed beyond the ~20 soft cap. The **light/no-armour requirement is what makes this the true opposite of Armour Training**: you cannot wear plate *and* claim your reflexes are your armour, so the two never combine. *(The dodgy-fighter fantasy: the slippery rogue, the untouchable monk, the whirling barbarian. dex is the universal backbone of not-being-hit; the themed stat is the flavour of how.)*

#### HP Feats — Folding a Second Stat Into Your Buffer

HP is `10 + con + wis + gateway bonus` (Core Rules → *Defenses*) — **con and wis** are the two stats that natively absorb punishment. An **HP feat** lets a character fold **one additional stat's bonus into their HP** — the fiction being that *this* part of you, too, is now part of what keeps you in the fight. These buy flat **HP** — a damage buffer, not a roll bonus, so they sit outside the "feats never sell height on a roll" rule (see Design Principles) — bounded the same way the AC feats are: **one feat per stat, each buy-once, each gated at stat 16+.**

**The shape (shared by all HP feats):**
- **The bonus is *living*** — it adds the chosen stat's *current* bonus to HP and tracks it. Raise the stat later and your HP follows; the feat never goes stale.
- **Stat 16+ gate.** You may only take an HP feat for a stat you have at **16 or higher**. Since raising a stat is catalyst-gated and slow (Core Rules — *Raising a Statistic*), durability growth is tied to genuine stat growth — HP earns in across a campaign, never front-loaded.
- **Buy-once each, one per stat.** You cannot stack the same stat twice; breadth across stats, never height on one. Realistically a character takes one or two over a career.
- **Cost: 30 XP** (above a cluster feat, the defensive-height price, matching Armour Training / Unarmored Defense). A permanent, living buffer bump earns its premium.
- **con and wis are already in base HP** — an HP feat for con or wis would double-count, so **the feats cover the other four stats** (str, dex, int, cha). Each names its fiction.

> **Dogged** — *universal; requires **STR 16+**; buy-once* · **30** XP \
> **Trigger:** passive, always on. \
> **Effect:** add your **Strength** bonus (living) to your HP. *(Raw physical mass and the sheer refusal of a strong body to stop — you soak what would fell a smaller frame.)*

> **Rolls With It** — *universal; requires **DEX 16+**; buy-once* · **30** XP \
> **Trigger:** passive, always on. \
> **Effect:** add your **Dexterity** bonus (living) to your HP. *(Not dodging the hit — DEX already buys AC — but riding it: turning a clean blow into a glancing one, going with the force instead of against it.)*

> **Unflappable** — *universal; requires **INT 16+**; buy-once* · **30** XP \
> **Trigger:** passive, always on. \
> **Effect:** add your **Intelligence** bonus (living) to your HP. *(Cold tactical read of the fight — you are never caught flat, you see the blow's shape coming and spend nothing you don't have to. Attrition managed by a clear head.)*

> **NOT IN THE FACE!** — *universal; requires **CHA 16+**; buy-once* · **30** XP \
> **Trigger:** passive, always on. \
> **Effect:** add your **Charisma** bonus (living) to your HP. *(Sheer force of personality refusing to go down — bravado, spite, the audience in your head, the simple conviction that someone this important does not die here. You stay up on will alone.)*

*(Naming note: Core Rules names the +con HP feat "Bulwark," but **Bulwark is already taken** by the Guardian cluster feat (the can't-be-moved feat, which Unbreakable requires). con and wis need no HP feat anyway — they're in base HP — so the collision is moot: there is no con HP feat to name. If a campaign ever wants con or wis folded in *twice* for a specific build, that's a bespoke GM call, not a library feat. The four feats above cover the stats that aren't already banked in HP.)*

**Gateway themes** (the scope of *Singular Path*'s dice; a short written descriptor anchors adjudication so "what's thematic?" isn't re-argued each time):
- **Warrior:** martial force, weapons, physical endurance, battlefield presence.
- **Scout:** stealth, wilderness, tracking, scouting ahead.
- **Adept:** casting, arcane knowledge, magical problem-solving.
- **Guardian:** protecting others, holding ground, defensive action.
- **Face:** social influence, reading people, deception and persuasion.

---

# GATEWAYS

---

## Gateway: Warrior

*You have dedicated yourself to the art of close combat — through formal training, hard experience, or sheer bloody-mindedness, you understand fighting in a way most people never will.*

> **Warrior (gateway feat)** — *Transformative Moment: a life genuinely introduced to the calling of arms* · **30** XP 
> **Benefit (always on):** You are **never unarmed** — your body itself is a weapon (unarmed strikes count as a weapon you are trained with, damage d4, and you may take weapon feats for it). In addition, **once per turn, when you would spend an Action Die to boost a melee attack roll, treat that die as if you rolled at least a 4** (your trained instinct wrings value from every push). *(This replaces MYD20's "extended crit range," which doesn't exist in KD20 — the margin ladder is fixed. The reframed benefit rewards the Warrior's signature act, pressing a melee attack, without touching the static ladder.)* 
> **Gateway HP bonus:** +6 (hardy). 
> **Save profile:** **Be Brave +3, Endure +3, Stand Firm +1, Clear Mind −3**; Evade / See Through / Iron Will at 0 (brave and hardy, but a simple soldier's mind easily muddled — confusion and mind-tricks find the crack). *(AC is separate — a Warrior wanting to be hard to hit buys an AC cluster feat.)*

**Opens the following cluster feats:**

> **Weapon Master** — *Warrior* · **20** XP · *may be taken multiple times, once per weapon type* 
> **Trigger:** attacking with a chosen weapon type (blades, axes, blunt, polearms, bows, or unarmed — pick one per purchase). 
> **Effect:** add a **Specialization Die** to the attack roll. *(Porting note: MYD20's "combat advantage" → the Specialization Die on the attack roll, KD20's standard combat-superiority mechanism. The old "Melee at Skilled" prereq is gone — attack is not a skill — so it gates on the Warrior gateway alone.)*

> **Brutal Strike** — *Warrior · STR 14; requires Weapon Master* · **20** XP 
> **Trigger:** a **Decisive** or **Supreme** melee attack. 
> **Effect:** the hit's **Follow-Up** may impose a State that flows from the blow — your choice of **Prone** (knocked down), **Disarmed**, or a **Modifier-lever −3 "staggered"** (Solid hindrance on the target's next roll). On a Supreme, the Follow-Up comes *in addition* to the Precision Die, per the standard rewards. *(Porting note: "win by a significant margin → condition" is exactly the Decisive/Supreme Follow-Up already in core; this feat simply widens the menu of States a Warrior can choose.)*

> **Steel Discipline** — *Warrior; requires a Trained Save (Stand Firm) — or grants one* · **20** XP 
> **Trigger:** you are subjected to a physical effect you resist with your **Stand Firm** Save. 
> **Effect:** add a **Specialization Die** to the Stand Firm Save (this feat itself counts as training Stand Firm). On a **Decisive** resist, you may immediately make a **free contest** (a Follow-Up) against the source of the effect. *(Porting note: "advantage on the physical resist" → the d6; "free contest on success" tightened to fire on a *Decisive* resist, so the counter is earned, not automatic.)*

> **Battle Awareness** — *Warrior* · **20** XP 
> **Trigger:** the start of combat, and Perception rolls made during combat. 
> **Effect:** you cannot be **surprised**, and you add a **Specialization Die** to initiative (representing coiled readiness) and to in-combat Perception rolls. *(Porting note: "always act first" softened to a d6 on initiative — a flat "always first" would break the rolled-each-round initiative; "advantage" → the d6.)*

> **Cleave** — *Warrior · STR 13; requires Weapon Master* · **20** XP 
> **Trigger:** you drop an enemy to 0 HP with a melee attack. 
> **Effect:** take a **free Follow-Up attack** against another enemy within your Zone of Control. This attack cannot itself trigger Cleave. *(Porting note: ports almost verbatim — "drop an enemy → free attack" is a clean Follow-Up. Reach expressed as Zone of Control.)*

> **Iron Resilience** — *Warrior · CON 13; requires a Trained Save (Stand Firm) or Steel Discipline* · **20** XP 
> **Trigger (active — costs 1 Action Die):** the moment you would be reduced to **0 HP (defeated)**. 
> **Effect:** spend **1 Action Die** to instead remain standing at **1 HP** with one action left **before defeat**. Additionally (passive): physical **States** afflicting you end **one step / one turn faster** than they otherwise would. *(Porting note: MYD20's "once per scene" limiter → an Action-Die cost, per the standing ruling — the pool is the limiter. Fires* before *the 0-HP Defeat Options, the same as the Guardian's Unbreakable — the two are parallel defeat-defiance feats. The "recover a step faster" passive is retained, expressed against KD20's State end-conditions.)*

> **Veteran's Eye** — *Warrior; requires any three other Warrior feats* · **20** XP 
> **Trigger:** combat begins, and you can see a foe. 
> **Effect:** the GM tells you **one** of: the foe's approximate power level, its most dangerous ability, or its most obvious weakness — your choice. Pure GM-narration; no die. *(Porting note: ports verbatim; the "Melee at Master" prereq becomes "three other Warrior feats" — depth-of-calling expressed in feats, not a skill rank.)*

> **Adrenaline Rush** — *Warrior* · **20** XP · *(shared-library martial feat — available to other fighter-type gateways' menus, but not mandatory on each)* 
> **Trigger (active — costs 1 Action Die):** **once per combat scene**, as the adrenaline hits. 
> **Effect:** spend **1 Action Die** and **heal HP equal to that die's roll** (a d6 — recovering stamina, grit, and second wind, not knitting flesh; consistent with abstracted HP). KD20's first in-combat recovery: a martial emergency valve. *(Design notes: this is the one ability gated **twice** — it costs a die* and *caps at once per combat — a deliberate, flavor-justified exception to "the pool is the only limiter," because unlimited die-fuelled healing would undermine KD20's intended lethality; "adrenaline fires once per fight" sells the cap. Gated to fighter-type gateways by design: fragile callings survive by not being hit, martial ones by enduring — the access restriction* is *the differentiation, so no "improved" tier is needed. This is the in-combat valve only; out-of-combat healing is the deferred Recovery system.)*

---

## Translation Notes (Warrior — for the record)

What the exemplar establishes, to be applied to every gateway that follows:
- **"Advantage / disadvantage" → a Specialization Die** (+d6) on the relevant roll, or a Modifier-Ladder step where it's circumstantial.
- **"Critical success" → Decisive; "Super Crit" → Supreme.** Gateway benefits keyed to "extended crit range" get *re-conceived*, because the margin ladder is fixed — usually reframed as a Specialization Die on the calling's signature act.
- **Skill-rank prereqs → gateway + stat + prior feats.** "Melee at Skilled" etc. vanish (no skills); combat feats gate on the gateway, a stat minimum, and sometimes a prior cluster feat.
- **"Win by a margin → condition" → a Decisive/Supreme Follow-Up** imposing a State (using the two-lever vocabulary).
- **"Once per scene/session" active powers → cost 1 Action Die** (the pool is the limiter).
- **"Taken multiple times" (per weapon/etc.) → retained** as the parameterized-feat pattern.
- **Pure GM-narration feats (Veteran's Eye) → port verbatim**, no mechanics to translate.
- **Save references → named Saves** (v0.45): a "resist feat" is a **Trained Save (X)** (e.g. "a Trained Save (Stand Firm)"); a resisted effect names the Save by its act ("your Stand Firm Save"). *(Superseded the v0.36 stat-name form — Strength Save → Stand Firm, etc.)*

---

## Gateway: Scout

*You are at home in the shadows and the wilderness. You move where others cannot, see what others miss, and are gone before anyone knew you were there.*

> **Scout (gateway feat)** — *Transformative Moment: a life spent reading the land and living unseen* · **30** XP 
> **Benefit (always on):** You may **attempt Stealth even while observed**, so long as there is *any* shadow, cover, or distraction to work with — a permission others don't have (see the Two Levers: this is a Permission-lever benefit). In addition, once per turn, when you spend an Action Die to boost a **Stealth or Perception roll** (see *Capability Roll-Types* — Stealth = dex, Perception = wis), treat that die as if you rolled at least a **4**. *(Gateway-benefit pattern: a signature Permission quirk + the boost-floor on the calling's signature act. The MYD20 "advantage on outdoor Perception" is folded into the boost-floor rather than a standing advantage, since KD20 has no advantage mechanic.)* 
> **Gateway HP bonus:** +4 (mid — Scouts avoid trouble rather than absorb it). 
> **Save profile:** **Evade +3, See Through +3, Stand Firm +1, Iron Will −3**; Endure / Clear Mind / Be Brave at 0 (nimble and keen-eyed, but a loner whose will bends under a strong voice).

**Opens the following cluster feats:**

> **Ghost Step** — *Scout; requires a Stealth feat* · **20** XP 
> **Trigger:** moving while hidden or trying to stay unheard. 
> **Effect (Permission + Modifier):** your movement makes **no sound** regardless of surface — anyone trying to detect you *by hearing* cannot (a Permission denial), and you add a **Specialization Die** to Stealth rolls that turn on staying unheard. *(Porting note: "others suffer disadvantage to hear you" → the sound-denial permission plus the d6 on your roll, rather than a penalty on theirs. Passes the four-point test: new permission.)*

> **Ambush Predator** — *Scout · DEX 14; requires Ghost Step* · **20** XP 
> **Trigger:** attacking a target that is unaware of you (from concealment/surprise). 
> **Effect:** add a **Specialization Die** to that first attack, **and** a Decisive/Supreme ambush hit may take a **Follow-Up** imposing a State (Prone, staggered −3, or — if the fiction supports it — briefly **Stunned**). *(Porting note: "strong combat advantage" → the d6 on the attack; "crit → disadvantage on their next action" → a Follow-Up State on a Decisive, using the two-lever vocabulary. This is the Scout's one combat-superiority feat — narrow, gated on surprise.)*

> **Tracker** — *Scout · WIS 13* · **20** XP 
> **Trigger:** following a trail or tracking a quarry. 
> **Effect:** add a **Specialization Die** to tracking rolls; you can follow trails up to a week old, and on an extended tracking task the GM grants extra **margin for error** before consequences trigger. *(Porting note: "reduced DC" → the d6 on the roll (KD20 prefers a die on the actor over shifting the DC); the extended-task forgiveness ports as-is.)*

> **Vanish** — *Scout · DEX 14; requires Ghost Step* · **20** XP 
> **Trigger (active — costs 1 Action Die):** as your Action, in any environment with cover, shadow, or a distraction. 
> **Effect (Permission):** you become **Hidden** even in plain sight — a Permission-State that lasts until you act or circumstances change. *(Porting note: MYD20's "once per scene" → an Action-Die cost, per the standing ruling. Passes the test: a new option/permission, not a bigger number.)*

> **Eagle Eye** — *Scout · WIS 14; requires Tracker or a Perception feat* · **20** XP 
> **Trigger:** Perception rolls limited by distance or darkness; and passive awareness. 
> **Effect (Permission + Modifier):** distance and darkness no longer hinder your Perception (a Permission removal of those penalties); you **passively notice** concealed things (the GM tells you *something* is there, not what); and you can read lips at any distance you can see a face clearly. Add a **Specialization Die** when actively searching. *(Porting note: "no disadvantage from distance/dark" → permission-removal of the Modifier those conditions would impose; passive-notice ports verbatim.)*

> **Wilderness Craft** — *Scout · WIS 13; requires Tracker* · **20** XP 
> **Trigger:** sustaining yourself and companions in a natural environment. 
> **Effect (Permission):** you can feed, water, and shelter **yourself and up to four companions indefinitely** in any natural environment — routine survival simply isn't in question for your group. *(Porting note: ports verbatim; a clean permission — turns survival rolls off entirely for the group under normal conditions.)*

> **Shadow Network** — *Scout · CHA 13; requires any three other Scout feats* · **20** XP 
> **Trigger (active — costs 1 Action Die of a fresh session's pool, or GM discretion between adventures):** you consult your contacts about a region you've previously operated in. 
> **Effect:** ask the GM **one question** about the location, movements, or activities of any person or group in that region; the GM answers honestly with the best information your network could realistically have. *(Porting note: MYD20's "once per session" → an Action-Die cost, but note this one fires *outside* combat — the GM may simply allow it once between adventures rather than tracking a die, whichever suits the table. Depth-gated like Veteran's Eye: needs three other Scout feats, so it's a capstone.)*

---

## Translation Notes (Scout — additions to the record)

Scout confirmed the idioms hold outside combat, and added two patterns:
- **"Advantage on a non-combat roll" → a Specialization Die on that roll** — works identically to combat (Tracker, Ghost Step, Eagle Eye). The non-combat half of the Capabilities system uses the exact same mechanism, as intended.
- **"Reduced DC" → put the die on the actor, not the DC.** KD20 prefers modifying the roller's total (a Specialization Die) over shifting the target number, keeping DCs stable and the margin ladder honest.
- **Permission-heavy gateway:** unlike Warrior (mostly dice-on-attack), Scout leans on the **Permission lever** (attempt Stealth while observed, no-sound movement, Vanish, ignore distance/dark, group survival). This is the first proof that the Two-Lever States vocabulary carries a whole gateway's identity, not just combat effects — a good validation that "capabilities are one system" reaches the exploration pillar.
- **The signature-act boost-floor** re-skins cleanly: Warrior floors melee-attack boosts, Scout floors Stealth/Perception boosts. The gateway-benefit pattern (signature Permission quirk + signature boost-floor) generalizes as intended.*

---


---

## Gateway: Adept *(the first magic gateway)*

*You have learned to reach past the ordinary and shape force by will and study. Where others swing steel, you speak the world into doing what you want — a bolt of ice, a burst of flame, a ward against harm.*

Magic in KD20 comes in two very different forms, and the Adept shows the first:
- **Spells are feats** — fast, bounded, cast at scene-speed, bought with XP like any capability, resolved on the five-outcome ladder. This is the caster's reliable, trained toolkit. *(Below.)*
- **Rituals are treasure** — slow, costly, powerful, found-and-studied rather than bought. They lie outside the XP economy entirely. *(See the Ritual framework — deferred; open to anyone who finds and studies one, whatever their gateway.)*

> **Adept (gateway feat)** — *Transformative Moment: a mind genuinely opened to the working of magic — an apprenticeship, a revelation, a bargain* · **30** XP 
> **Benefit (always on):** You can **work magic at all** — the base permission that spellcasting requires; without an arcane gateway a character cannot take spell-feats (they may still attempt found *rituals*, which are treasure, not feats). **The Adept's casting stat is Intelligence** — its Spellcasting roll-type is `1d20 + int` (a studied caller; see *Capability Roll-Types* — Spellcasting is gateway-determined, and the Adept learns magic by study). In addition, once per turn, when you spend an Action Die to boost a **Spellcasting roll**, treat that die as if you rolled at least a **4**. *(Gateway-benefit pattern: a signature permission — access to spell-feats — plus the boost-floor on the calling's signature act, casting.)* 
> **Gateway HP bonus:** +2 (fragile — Adepts win by not being hit, not by enduring blows). 
> **Save profile:** **Clear Mind +3, See Through +3, Iron Will +1, Endure −3**; Stand Firm / Evade / Be Brave at 0 (a disciplined mind and clear sight; a frail body).

### Spells and Trappings

An Adept's offensive spells are defined by their **mechanical shape**, not a fixed element. The player chooses the spell's **trapping** — its element and sensory form — **when the feat is bought**, and that trapping is fixed for that purchase (this is the *chosen feat sets the fiction* rule, applied to magic). A frost **Bolt** and a fire **Bolt** are *different spells*: to have both, buy Bolt twice, once per trapping. This is breadth (a new option and a new rider each time), never a bigger number — it passes the feat test the same way owning two Weapon Masters does.

**The trapping suggests the rider.** On a **Decisive or Supreme** cast, a spell's Follow-Up may impose a State that flows from its trapping (GM-approved, from the standard menu):

| Trapping | Suggested Decisive/Supreme rider |
|---|---|
| Frost / cold | **Slow** (Permission) |
| Fire | **-3 "burning"** (Modifier) or ongoing damage |
| Force / thunder | **Prone** (knockback) or **Deafened** |
| Lightning | briefly **Stunned** *(strong - GM gates tightly)* |
| Shadow / necrotic | **-3 "withered"** (Modifier) |
| Light / radiant | briefly **Blind** |

The rider fires only as the Decisive/Supreme **Follow-Up** — the same earned reward every combat feat gives, flavored by trapping. Trappings are otherwise pure fiction: describe your fire Bolt freely, but igniting barrels or melting a lock is a GM adjudication like any fictional bid, not a spell rule.

**Opens the following spell-feats:**

> **Bolt** — *Adept · INT 13 · choose a trapping at purchase; may be taken again with a different trapping* · **20** XP 
> **Trigger:** you cast it at a single target in range (a ranged spell attack). 
> **Effect:** attack **1d20 + int + a Specialization Die**; on a hit, **d8 + int** damage, **Precision d8** on a Decisive/Supreme. Range ~15 units. A Decisive/Supreme Follow-Up may impose the trapping's rider State (see table). *(A self-contained conjured "weapon": the feat grants the attack, the damage, and the trained die in one package — the caster's spell is their mastered armament.)*

> **Blast** — *Adept · INT 14; requires Bolt · choose a trapping at purchase; may be retaken with a different trapping* · **20** XP 
> **Trigger:** you cast it at an area (a burst ~3 units across, or a cone) within range. 
> **Effect:** every actor in the area makes an **Evade** Save (1d20 + dex + their gateway value vs. your cast total). On a failure: **d6 + int** damage. On your **Decisive/Supreme** cast, those who failed also suffer the trapping's rider State. *(Area magic resolves as your cast vs. their Evade Save — a contest, per core. Lower per-target damage than Bolt because it hits many; the Precision Die does not apply to area spells — spreading force trades the telling single blow for breadth.)*

> **Ward** — *Adept · INT 13* · **20** XP 
> **Trigger (active — costs 1 Action Die):** as a reaction to an incoming attack or harmful effect against you or an ally in reach. 
> **Effect (Modifier):** conjure a shield of force — impose a **-3 (Solid)** hindrance on the attacker's roll, or grant **+3** to an ally's Save against the effect. *(An Adept's defensive option, so the gateway isn't purely offense. Reaction-priced like Parry; reuses the Modifier Ladder. Trappings apply cosmetically — a wall of ice, a rune of light.)*

> **Cantrip** — *Adept · INT 11* · **20** XP 
> **Trigger:** minor magical effects at will — light a flame, chill a drink, lift a small object, send a whisper, mend a crack. 
> **Effect (Permission):** you can produce small, non-combat magical effects appropriate to your study, no roll needed when there are no stakes (per the core "no stakes, don't roll" rule); a contested or risky use rolls **1d20 + int**. *(The everyday utility magic that makes an Adept feel magical out of combat. Deliberately broad and low-power — a permission, not a weapon.)*

---

## Translation Notes (Adept — additions to the record)

The first magic gateway, and it validated that **magic needs almost no new machinery**:
- **Spells are feats.** A spell-feat is a self-contained conjured weapon (cast-ability + Specialization Die + damage + Precision, in one 20-XP package). No spell slots, no separate casting subsystem — magic enters through the same door as every capability.
- **Trappings = the chosen-feat-sets-fiction rule, applied to magic.** Mechanical shape (Bolt/Blast/Ward) is the feat; element/form is player-authored fiction, fixed at purchase. Infinite spell variety from a near-zero content build — the deferred "author 50 spells" problem dissolves.
- **Trappings touch mechanics only through the Two-Lever States menu** (a Decisive rider), so they matter without trapping-creep — the GM gates any effect beyond the feat's shape as an ordinary fictional bid.
- **Re-buying a spell with a new trapping is breadth, not a tier** — frost Bolt and fire Bolt are different options with different riders, exactly like two Weapon Masters. Sidesteps the no-tiers rule cleanly.
- **Area magic = your cast vs. each target's Evade Save** (a contest), and **the Precision Die doesn't apply to area spells** — breadth trades the telling single blow. A precedent for all future area effects.
- **Rituals stay out** — the Adept can be built and played on spell-feats alone; ritual magic remains treasure, buildable later with no dependency on this.

---


---

## Gateway: Guardian

*You put yourself between danger and the people who need protecting. You hold the line when others break. You are the reason the party survives.*

> **Guardian (gateway feat)** — *Transformative Moment: a moment that made protecting others your purpose* · **30** XP 
> **Benefit (always on):** **Interpose** — once per round, when an ally within your reach is hit by an attack, you may **react** (spend **1 Action Die**) to take the hit in their place. You **brace** against the blow: **reduce the damage you take by that Action Die's roll + your Constitution bonus** (the Follow-Up, if any, still lands on you). You may pour in **additional Action Dice to brace harder** — each adds its own d6 to the reduction — but **the Constitution bonus applies once**, however many dice you spend (so two dice = `2d6 + con`, not `2d6 + con twice`). In addition, once per turn, when you spend an Action Die to boost a **Stand Firm** Save roll, treat that die as if you rolled at least a **4**. *(Gateway-benefit pattern: a signature act — interposing — plus the boost-floor on the calling's signature roll, holding against physical force. The interpose is a reaction, reusing the reaction economy; MYD20's "advantage on physical resist" is folded into the boost-floor. The brace routes the Guardian's survivability through the stat they actually invest in — **con**, endurance — so the act of tanking shows the tank's toughness, rather than dumping raw damage on their weak Evade Save. The die you already spent to Interpose now does work on the blow; con-once keeps a deep pool from making the brace unexploitable.)* 
> **Gateway HP bonus:** +6 (hardy — Guardians are built to absorb what's meant for others). 
> **Save profile:** **Stand Firm +3, Endure +3, Iron Will +1, Evade −3**; Clear Mind / See Through / Be Brave at 0 (an immovable bulwark — resolute of will, but cannot dodge). *(AC is separate — a Guardian's armour training would be an AC cluster feat.)*

**Opens the following cluster feats:**

> **Shield Wall** — *Guardian; requires a shield equipped* · **20** XP 
> **Trigger:** enemies attacking allies adjacent to you, while you wield a shield. 
> **Effect (Modifier):** adjacent enemies attacking your allies suffer **−3** (a Solid hindrance); adjacent allies gain **+3** to resist area effects. *(Porting note: "disadvantage to attackers / advantage to allies" → symmetric Modifier-Ladder steps, KD20's idiom for advantage.)*

> **Taunt** — *Guardian* · **20** XP 
> **Trigger (active — costs 1 Action Die):** an enemy that can see and hear you. 
> **Effect:** make a **contest** — your Presence/Persuasion vs. the target's **Be Brave** Save (you goad its courage and pride). On a win, the enemy must direct its **next action at you** rather than your allies; on a **Decisive** win, it cannot ignore you for a second round. *(Porting note: MYD20's "once per scene" → an Action-Die cost; the resist is **Be Brave** — a taunt works on the foe's nerve and pride, a provoked *feeling* that pulls it toward you, not a domination of its will; crit → Decisive. A GM may instead call for Iron Will if the taunt reads as outright compulsion.)*

> **Bulwark** — *Guardian · CON 13; requires a Trained Save (Stand Firm) or Steel Discipline* · **20** XP 
> **Trigger:** an enemy tries to push, trip, knock down, or reposition you (a Universal Maneuver against you). 
> **Effect (Permission + Modifier):** you **cannot be moved against your will** by physical force while conscious; forced-movement maneuvers against you suffer **−5** (a Major hindrance). *(Porting note: ports cleanly; "significant disadvantage" → Major −5; the immovability is a Permission denial of the maneuver.)*

> **Guardian's Reach** — *Guardian; requires a Perception feat or Scout/Warrior cross-training* · **20** XP 
> **Trigger:** interposing (your gateway benefit), and warning an ally of danger. 
> **Effect:** you may **interpose for allies within a few units**, not just adjacent ones. Additionally (active — costs **1 Action Die**): call out a warning that grants one ally a **free Evade** Save against an effect they'd otherwise have no chance to avoid. *(Porting note: extends the gateway reaction's range; "once per scene warning" → Action-Die cost.)*

> **Retribution** — *Guardian; requires Shield Wall or a Warrior weapon feat* · **20** XP 
> **Trigger:** you take a hit while interposing for an ally (your gateway benefit). 
> **Effect:** your **next melee attack against that attacker** gains a **Specialization Die** — the fury of the protector. *(Porting note: "significant advantage" → the Specialization Die on the attack. Passes the four-point test: a new conditional trigger.)*

> **Unbreakable** — *Guardian · CON 14; requires Bulwark (which already carries the Trained Save gate)* · **20** XP 
> **Trigger (active — costs 1 Action Die):** the moment you would be reduced to 0 HP (defeated). 
> **Effect:** spend **1 Action Die** to instead drop to **1 HP** and remain standing, with one action left before defeat. *(Porting note: MYD20's "once per session, when killed outright" → an Action-Die cost, per the standing ruling — the pool is the limiter. This is the Guardian's defeat-defiance, parallel to the Warrior's Iron Resilience; both fire* before *the 0-HP Defeat Options. Note it now interacts cleanly with the Defeat system: it's the "don't reach defeat yet" option.)*

> **Iron Aegis** — *Guardian; requires any three other Guardian feats* · **20** XP 
> **Trigger:** allies within your reach, while you are conscious and not defeated. 
> **Effect:** allies within reach add a **Specialization Die to their Save rolls** — your steadying presence. *(Porting note: "advantage on all saves" → the Specialization Die on Saves; depth-gated like Veteran's Eye — needs three other Guardian feats, a capstone.)*

---

## Gateway: Face

*People are your instrument. You read them, move them, charm them, deceive them, and inspire them — sometimes all at once. You are never the most dangerous person in a fight. You are frequently the most dangerous person in the building.*

> **Face (gateway feat)** — *Transformative Moment: a life that taught you to read and move people* · **30** XP 
> **Benefit (always on):** you always **read the emotional state and immediate wants** of anyone you speak with — not their secrets, but their mood and motive right now (a GM-narration benefit). In addition, once per turn, when you spend an Action Die to boost a **social roll** (Persuasion, Presence, or Deception — all Charisma; see *Capability Roll-Types*), treat that die as if you rolled at least a **4**. *(Gateway-benefit pattern: a signature read-people quirk + the boost-floor on the calling's signature act, social rolls.)* 
> **Gateway HP bonus:** +2 (fragile — the Face wins in the drawing room, not the melee). 
> **Save profile:** **Iron Will +3, Be Brave +3, See Through +1, Endure −3**; Stand Firm / Evade / Clear Mind at 0 (iron-willed, unshakeable, and perceptive; no fighter's constitution).
>
> *Face is the generic social-operator gateway. Specific social identities — **Merchant, Noble, Con Artist, Diplomat** — are flavours of it: a campaign may stamp one on via the optional cultural/profession layer (a curated menu of these feats plus a signature or two), the same way "Warrior of the Polar Bear Clan" flavours Warrior. The trapping (honest charm vs. silver-tongued deception vs. commercial savvy) is the player's chosen fiction per the "chosen feat sets the fiction" rule.*

**Opens the following cluster feats:**

> **Silver Tongue** — *Face · CHA 13* · **20** XP 
> **Trigger:** a Persuasion roll where you're working someone around to your view. 
> **Effect:** add a **Specialization Die** to the Persuasion roll; on a success the target believes the conclusion is **their own idea** (they don't realise they were persuaded). *(Porting note: MYD20's "reroll on a near miss" → a Specialization Die, KD20's idiom — no rerolls; the never-realises effect ports as fiction.)*

> **Read the Room** — *Face; requires a Perception or Insight feat* · **20** XP 
> **Trigger:** entering a social situation. 
> **Effect (GM narration):** the GM tells you **who holds real power, who is most persuadable, and the underlying tension** in the room — no roll. *(Porting note: ports verbatim; pure GM-narration, like Veteran's Eye.)*

> **Impostor** — *Face · CHA 14; requires Silver Tongue* · **20** XP 
> **Trigger:** maintaining a false identity. 
> **Effect (Permission):** you can convincingly inhabit an assumed identity; holding the imposture needs **no roll** under normal circumstances. Only careful investigation or confrontation by someone who knows your true face forces a **contest**. *(Porting note: ports cleanly; a Permission — routine deception simply works.)*

> **The Right People** — *Face; requires Connections in your fiction* · **20** XP 
> **Trigger (active — costs 1 Action Die, or GM discretion between scenes):** in any settlement of moderate size or larger. 
> **Effect:** you **know someone useful here** — invoke a Connection; work with the GM to establish who they are and what they offer. *(Porting note: MYD20's "once per session" → an Action-Die cost or GM-gated between scenes, like the Scout's Shadow Network — a non-combat invoke.)*

> **Rattled** — *Face · CHA 13; requires an Insight feat* · **20** XP 
> **Trigger (active — your Action):** a target who can hear and understand you. 
> **Effect:** make a **contest** — your Persuasion/Presence vs. the target's **Be Brave** Save (its composure under needling). On a win, the target suffers **−3** on its next action (rattled); on a **Decisive** win, **−5** and it cannot simply ignore you. *(Porting note: "disadvantage / serious disadvantage" → Modifier-Ladder −3 / −5; the resist is **Be Brave** — rattling someone cracks their composure, a provoked feeling, not a seizure of their will; crit → Decisive. Social combat, resolved on the same contest + ladder machinery as a shove.)*

> **Crowd Control** — *Face; requires Rattled and a Presence feat* · **20** XP 
> **Trigger:** addressing a group rather than an individual. 
> **Effect:** your social rolls affect the **whole group** rather than one target — a successful roll shifts the emotional temperature of the entire room. *(Porting note: ports cleanly; a scope-widening of your social effect, like a Blast is to a Bolt. The Precision-equivalent single-target intensity doesn't apply — breadth over depth, per the area-effect precedent.)*

> **The Long Con** — *Face; requires any three other Face feats* · **20** XP 
> **Trigger:** running an extended deception over days or weeks. 
> **Effect:** a long con is an **extended task** (GM sets the DC and the successes needed; interval in days). A single failure doesn't blow your cover — it costs time and forces adjustment; only a **decisive failure** (miss by 10+) exposes you. *(Porting note: "catastrophic failure exposes you" → a decisive failure on the margin ladder; depth-gated capstone, three other Face feats.)*

---

## Translation Notes (Guardian & Face — additions to the record)

Two more gateways, confirming the idioms hold across defensive and social play:
- **Guardian proves the reaction economy carries a whole gateway.** Interpose, Guardian's Reach warnings, and Unbreakable all spend Action Dice as reactions — the Guardian is the party's answer to KD20's lethality, mitigating it through the pool (mutual support, as intended). Its defeat-defiance (Unbreakable) sits cleanly in front of the Defeat Options, parallel to the Warrior's Iron Resilience.
- **Face proves social conflict runs on the core contest + Modifier Ladder** — Rattled and Taunt are "social attacks" resolved exactly like a shove (a contest against a Charisma-based Save, with −3/−5 riders and a Decisive upgrade). No separate social subsystem needed; the unified engine reaches the social pillar. *(With the v0.45 Saves, both contest the target's **Be Brave** Save — composure and nerve — rather than Iron Will; a GM may reroute to Iron Will when the effect is outright compulsion. The fear/control split is exactly what the two Charisma Saves exist to express.)*
- **Face as a generic gateway + specific identities as cultural flavours** is the gateway-is-the-profession model working: one social calling, with Merchant/Noble/Con Artist as content-layer trappings rather than separate gateways.
- **"Reroll" → Specialization Die** confirmed (Silver Tongue) — KD20 never rerolls; it adds the conditional d6.
- **Group/area social effects drop the single-target intensity** (Crowd Control), mirroring the Blast-vs-Bolt area-effect precedent: breadth trades the telling single blow.

---

# DEVOTION FEATS — The Granted Powers of the Faithful

*Religion in KD20 is not a class and not a gateway. The gods are real, worship is open to anyone, and ordinary faith needs no rules. But a rare few are **marked by destiny** — chosen, called, or forged by trial — and to them a god grants **powers**. These are the Devotion feats: granted abilities any gateway can carry, gated not by what you bought but by what you have **vowed**.*

A vengeance paladin is not a new class. She is a **Warrior** (her martial identity, her Save profile, her weapon feats) who is **also marked by a war-god** and carries the Devotion feat **Smite**. A battle-cleric might be a **Guardian** or a **Face** who is marked, and carries divine feats instead of (or alongside) a gateway's cluster. The god is a thread running *across* the gateway system, not another gateway in it.

## The Vow — A New Kind of Prerequisite

Every other prerequisite in KD20 is permanent once met: you have STR 13, you own Weapon Master, and nothing takes those back. The **Vow is different — it is a *standing commitment* the character must keep, and it can be broken.** It is the first prerequisite in the game you can *lose after meeting it.*

A Devotion feat's prerequisite line names its Vow alongside the usual gates. A Vow typically demands some or all of:

- **The Mark** — you have been *chosen* (see below). This is not bought; the god (the GM) bestows it. It is the true gate, and it is **rare**.
- **Exclusive worship** — "no other gods." You venerate this deity alone; dividing your devotion severs it.
- **The tenets** — you live by the god's code. Each deity names what its faithful must *do* and must *never do*.
- **Sacrifice** *(some feats only)* — a cost beyond the vow: an offering, a tithe, a self-denial, sometimes maintained continuously (the power works only while the sacrifice holds).

The GM confirms a Vow is intact the same way they adjudicate any fiction. A Vow is not paperwork — it is a *lived relationship with a god*, and the table plays it out.

## Marked by Destiny — The Scarcity Gate

Devotion feats are **not available for the asking.** Worship is universal; *power* is bestowed. A character gains the Mark only when the god reaches out — a vision, a vow sworn on a battlefield, a trial survived, a sacrifice accepted. This is **GM-gated exactly like a second gateway's catalyst** (Core Rules — Multiple Gateways): the story opens the door, then the XP buys the feat.

**Keep it rare.** PCs who are marked should be uncommon and *special*; named NPCs may carry Devotion feats to mark them as a god's champion or scourge. A party of five all bearing divine power cheapens the mark for everyone. The scarcity is the point — a marked character is *chosen*, and that should feel like it.

## The Breach Ladder — When Faith Lapses

Because a Vow is live, breaking it has consequences — and the consequence **scales with the offense**. This is the mechanic that makes "no other gods" a *threat* and not just backstory.

| Offense | Consequence |
|---|---|
| **Lapse** — a stumble, a weakness, an unavoidable circumstance | **Dormant until atonement.** The Devotion feats stop functioning; a rite, a penance, or a return to the fold restores them. *The default — most breaches land here.* The spent XP is never wasted, only suspended. |
| **Betrayal** — knowingly acting against the god's tenets, or worshipping a rival | **Lost until re-earned.** The Mark is stripped; only a new Transformative Moment (a true reconversion) restores the feats. This is the hard case that gives the Vow its teeth. |

**The god's own law sets the severity.** Each deity names its **cardinal virtues** (what the faithful must uphold) and its **unforgivable crimes** (what strips the Mark outright). The GM rules by *that god's* code, not a generic one — a war-god may forgive cowardice once but never mercy shown to a marked enemy; an oath-god may strip a devotee for a single broken word. This is where two faiths with the *same feat* become different characters: they are distinguished not by what they can do, but by **what they must never do.** That tension is the roleplay.

*(**XP is never refunded** for lost Devotion feats — the standing rule holds, as with a forfeited Singular Path. The XP bought the power you wielded while faithful, not a cancelable reservation. Atonement restores a dormant feat at no cost; a betrayed feat must be re-earned through the fiction, then it simply works again.)*

## Writing a God (for the GM)

A deity that grants feats needs only four things, and then it is playable:

1. **Portfolio & theme** — what the god is *of* (war, mercy, the hunt, the grave, oaths).
2. **Cardinal virtues** — what the faithful must uphold (sets what keeps the Mark).
3. **Unforgivable crimes** — what strips the Mark outright (sets where a breach lands on the ladder — betrayal vs. lapse).
4. **A granted-feat menu** — 2–4 Devotion feats drawn from the shared library or written for this god, each with its Vow prerequisite.

The worked example below is a complete god you can run as-is or copy as a template.

---

## Worked God: Kael, the Unbroken Blade *(war & vengeance)*

*Kael is the god of righteous war and the debt of blood — the patron of those who take an oath of vengeance and carry it to the end. Kael does not reward killing; Kael rewards the **finishing of what was started.** A blow struck in cold duty, an enemy marked and run down, a vow of retribution kept though it cost everything — these are Kael's sacraments. Kael's faithful are grim, relentless, and feared, for a marked foe of a Kaelite does not get to walk away.*

**Portfolio & theme:** righteous war, vengeance, the kept oath, the finished fight.

**Cardinal virtues** (uphold these or lapse toward dormancy):
- **Finish what you begin.** A fight you enter, you end; an oath of vengeance sworn, you pursue.
- **Strike the deserving, spare the helpless.** Kael's war is against those who stand to fight, not the fallen or the fleeing innocent.
- **No mercy to the marked.** Once you name a foe your vengeance, you do not relent for pity or payment.

**Unforgivable crimes** (these *strip the Mark* — betrayal, lost until re-earned):
- **Worshipping another god** (the exclusive-worship vow).
- **Abandoning a sworn vengeance** out of fear or for profit — the one sin Kael never forgives, for it is the breaking of the god's own nature.
- **Striking down the truly helpless** in Kael's name — murder is not war, and claiming the god's sanction for it is blasphemy.

*(Note the signature tension: a Kaelite who shows **mercy to a marked enemy** has betrayed their god — the exact inverse of a mercy-deity's devotee, who would be stripped for the opposite act. Same potential feat, opposite souls.)*

**The Vow (shared by all Kael feats):** *marked by Kael; exclusive worship; keep the three cardinal virtues.*

### Kael's Granted Feats

> **Smite** — *Devotion (Kael) · Vow: marked by Kael, exclusive worship; requires a weapon you are trained with* · **25** XP \n> **Trigger:** a melee attack against a foe you have **named your vengeance** (a GM-acknowledged declaration, free, at the start of your turn or when you first engage — one such foe at a time). \n> **Effect:** add a **Specialization Die** to the attack, and the strike is **radiant/wrathful** (Kael's fire, however you render it). On a **Decisive or Supreme** smite, your Follow-Up may impose a god-themed rider from the standard menu — **Prone** (struck down), a **−3 "seared"** (Solid hindrance), or on a Supreme the enemy is **briefly unable to flee you** (a Permission denial — Kael's mark holds them to the fight). *(This is the divine sibling of Weapon Master: the die rides the attack, you hit better, you climb the ladder, you earn Precision Dice the honest way. The divinity is in the **trigger** — only against your named vengeance — and the **trapping** — holy wrath and its riders. It sells no flat height; it obeys the ladder exactly. Costed slightly above a cluster feat (25) because the Vow buys it a narrower, stronger-feeling trigger than a mundane weapon feat, and the cost reflects a power the god can revoke.)*

> **Wrath of the Unbroken Blade** — *Devotion (Kael) · Vow: marked by Kael; requires Smite* · **30** XP \n> **Trigger (active — costs 1 Action Die):** a melee attack against your named vengeance. \n> **Effect:** spend **1 Action Die** to call down Kael's wrath on this strike — on a hit, add a **bonus die of holy damage equal to your weapon's damage die** (Kael's fire tearing through the foe), *in addition to* any Precision Die the hit earns. *(The showy "SMITE!" nova, and the one place Smite adds damage directly — balanced because the **pool is the limiter** (Active powers cost an Action Die), not a free rider on every swing. It is breadth-legal: it's a new **option** (spend to detonate), not a bigger standing number. Stacks with a Decisive/Supreme Precision Die because it is paid for; it is not that reward.)*

> **Relentless** — *Devotion (Kael) · Vow: marked by Kael; requires Smite* · **20** XP \n> **Trigger:** your named vengeance attempts to flee, disengage, or break away from you. \n> **Effect (Permission + Modifier):** you may make a **free Follow-Up attack** against a marked foe who tries to leave your reach (Kael does not let the quarry run), and that foe suffers **−3** on any roll to escape you. *(The hunter's grip — a permission (a reaction the rules don't normally grant) plus a Modifier, never a flat bonus. Expresses Kael's "finish the fight" tenet in mechanics.)*

---

## Translation / Design Notes (Devotion — additions to the record)

The first feat layer gated by something *other than* a one-time purchase, and it validated three things:
- **Religion needs no new subsystem — just a new prerequisite kind.** Devotion feats are ordinary library feats (Spec Die on a trigger, riders on the ladder, active powers cost a die); the *only* new machinery is the **Vow**, a standing/revocable prerequisite. Everything else reuses the engine.
- **The Vow is the game's first *losable* prerequisite**, and the **Breach Ladder** (lapse → dormant; betrayal → lost) is what gives it weight. The god's own cardinal-crime list sets where any breach lands — so the *consequence* system is per-deity flavour, not a generic rule.
- **Divinity rides trigger + trapping, never flat height.** Smite is Weapon Master with a holier trigger and a god-themed rider; the nova (Wrath) adds damage *only* through an Action-Die cost. The no-height principle holds inside the divine layer exactly as outside it — which is what keeps "marked by a god" from becoming the one place the math leaks.
- **Scarcity is the balance valve.** Because the Mark is GM-bestowed and rare, Devotion feats don't need to be individually weaker — they need to be *uncommon*. A marked character is special; the rarity is the cost the XP price can't express.

**Deferred (per the Feat Translation Guide):** divine **healing** and condition-removal (Lay on Hands, Mercy's Shield, Sanctuary, Absolution) wait on the **Recovery / Conditions** system; they are Devotion feats in waiting, not a separate track. Pure GM-narration divine feats (Read the Guilty, Expose the Corrupt, Divine Warrant) port verbatim whenever a god that wants them is written, exactly like Veteran's Eye.

---

*KD20 Feats — v0.45 — SAVES-AS-COMPONENT: the seven named Saves (**Stand Firm / Evade / Endure / Clear Mind / See Through / Be Brave / Iron Will**) replace the six stat-named Saves; all five gateway profiles re-keyed; **Hardened Save retired → Trained Save** (a 20-XP Specialization-Die feat — Saves no longer sell flat height, so **"feats never sell height on a roll" is now absolute**, with AC and HP kept as non-roll-bonus exceptions). Training your gateway's −3 is a fiction-gated character arc (sim: −3+d6 patches without catching an untrained +3). Deferred: a **Steadfast** feat (floor the Trained die at 4). Spell/social Save references re-keyed (Blast → Evade; Taunt/Rattled → Be Brave). Working draft. Gateways complete: **Warrior** (combat, + Adrenaline Rush), **Scout** (exploration/permission), **Adept** (magic — spells-as-feats + trappings), **Guardian** (defensive/reaction economy), **Face** (social — generic social-operator, with Merchant/Noble/Con Artist as cultural flavours). **Devotion feats** (v0.40) — the granted powers of the faithful: a cross-cutting feat layer gated by the **Vow** (a standing, revocable prerequisite), the **Mark** (GM-bestowed, rare), and the **Breach Ladder** (lapse → dormant; betrayal → lost); worked god **Kael** with **Smite**. Save vocabulary = stat-name Saves (v0.36). **Hardened Save** (the universal save-raising feat, scaled cost, the sanctioned defensive-height exception) added v0.37. **HP feats** (v0.42) — fold a 4th stat's living bonus into HP, one per stat, buy-once, stat 16+, 30 XP: Dogged/str, Rolls With It/dex, Unflappable/int, NOT IN THE FACE!/cha (con & wis already in base HP). The "feats never sell height" principle softened to **"rarely sell height, and never on offense"** (v0.42) — defensive height (Saves / AC / HP) is the sanctioned, bounded exception; offensive height stays an absolute no. Feat wording aligned to the **Capability Roll-Types** vocabulary v0.38. **AC feats authored v0.39** — Armour Training (+1/+2, armour-gated) and Unarmored Defense (10+dex+themed stat, light/no-armour-gated, gateway names the stat: Monk wis / Rogue-Swashbuckler cha / Barbarian con). Next gateways to build: **Monk, Rogue, Swashbuckler, Barbarian** (the homes of Unarmored Defense). Deferred: the active-feats architecture; the Ritual framework; divine healing (waits on Recovery/Conditions). Companion to Core Rules v0.41.*
