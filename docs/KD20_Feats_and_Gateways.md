# KD20 — Feats & Gateways
**Version: v0.50 — 2026-12-16** *(the unified feat book. Companion to Core Rules v0.49. **Two settings, one engine:** **Part I — Fantasy** (the nine fantasy gateways, the universal/defensive feats, and Devotion) and **Part II — Swords & Science** (the sci-fantasy content layer — reskinned gateways with full self-contained feat text, the Astroguard, the Species layer, setting rules, gear, and a first threat). The shared feat-authoring framework at the top — How to Read a Feat, the Design Principles, Depth Training & Mastery, the universal/AC/HP feats — governs **both** settings. ✅ ONE LADDER (v0.49): the Specialization Die climbs a single bought ladder — d6 (buy, **defined narrowly at purchase**) → d8 → d10 (Depth Training, 20 XP/rung) → d12 (**Mastery**, 30 XP, one specialty per character); **Convergence retired**, the standalone **Master Feat folded into the d12 Mastery rung**. ✅ S&S TO CANON (v0.50): the Swords & Science layer is promoted from its standalone draft into Part II, each feat written self-contained (no "→ see fantasy feat" references), Mind Mage casting stat fixed to **INT**.)*

*The capability content layer. Cluster feats are the narrow d6-on-trigger capabilities of the KD20 Capabilities system; a **gateway** is an identity (calling, profession, culture) that opens a curated menu of them. Feats are authored **once** in the Feat Library and referenced by every gateway that offers them — so overlapping gateways share one feat rather than duplicating it. **A note on the two settings:** Part I's feats are the canonical library. Part II (Swords & Science) is a **reskin layer** — mechanically its feats are the Part I feats with new names and fiction, except where a feat is flagged **⚑ (a real rules tweak)** or marked **(new)**. Per the user's direction, every S&S feat below is written with its **own full description** so a sci-fi table never has to flip back to the fantasy section; where the mechanics are identical, the text is a deliberate copy with the trapping changed.*

*Feats ported and translated from the MYD20 Branch resource through KD20's decisions (see the Feat Translation Guide). Costs and details provisional; this is a growing document — nine gateways built so far (Warrior, Scout, Adept, Guardian, Face, Monk, Rogue, Swashbuckler, Barbarian); further gateways follow the same treatment.*

*Save vocabulary (v0.45): the seven Saves are named for the **act of resisting** — **Stand Firm** (str), **Evade** (dex), **Endure** (con), **Clear Mind** (int), **See Through** (wis), **Be Brave** (cha), **Iron Will** (cha). A feat that trains a Save is a **Trained Save (X)** feat — it grants a Specialization Die on that Save (there is no flat-height save feat anymore; the old Hardened Save is retired). A prerequisite "requires a Trained Save (Stand Firm)" is met by owning that Trained Save or any gateway feat that grants a Spec Die on it. See Core Rules → Defenses. Retired names, so older feat text still parses: the six stat-named Saves (Strength/Dexterity/Constitution/Intelligence/Wisdom/Charisma Save) and before them Withstand/Reflexes/Fortitude/Composure/Resolve/Poise — all superseded by the seven above.*

---

## How to Read a Feat

Every feat is written in the same five-part shape:

> **Feat Name** — *Prerequisite* · **Cost** XP 
> **Trigger:** the specific circumstance in which the feat's die fires or its effect activates. 
> **Effect:** what happens, always in KD20's own vocabulary — a **Specialization Die** (a d6) on a roll; a **State** (Modifier or Permission lever); a **Follow-Up**; a Modifier-Ladder value; or an Action-Die-fuelled reaction.

**Reading conventions:**
- **Prerequisite** is a gateway plus, where relevant, a Statistic minimum (e.g. *Warrior · STR 14*) and/or a prior cluster feat. KD20 gates on gateway + stat + prior feats, never on a "skill rank" (there are none). **One feat category adds a fourth gate — the *Vow*** (a standing, revocable fictional commitment); it is the one prerequisite you can *lose* after meeting it. See **Devotion Feats** below.
- **Cost** uses the standard economy pegs: **cluster feat (d6) 20 · gateway 30 · Depth Training 20 per rung (d8, d10) · Mastery (d10→d12) 30** (the single bought Specialization Die ladder — see *Depth Training & Mastery* below). All provisional, simulation-supported.
- **Define your specialty narrowly at purchase.** A Specialization Feat is bought at its **narrowest natural unit** — *one* weapon (Great Sword, not "blades"), one Save, one spell trapping (frost Bolt, not "elemental Bolt"), one circumstance (from concealment). Where a feat offers a choice (Weapon Master names a weapon type; Bolt names a trapping), you commit to the specific thing *when you buy it*. Breadth is owning more such feats; **depth** is buying one feat's die up the ladder. This front-loaded narrowness is what makes depth *earned focus* — and why there is no later re-narrowing step.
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
> That list is the *whole* of it, and note what is **no longer on it: Save height.** As of v0.45 Saves are trained by a **Specialization Die** (the **Trained Save** feat), not a flat bonus — so a Save feat is *breadth* (a conditional die that steps d6→d12 like any other), never height. AC and HP remain because neither is a roll bonus: AC is a static number the attacker rolls against, HP a damage pool. The one old roll-based height exception (Hardened Save) is gone, and **"feats never sell height on a roll" holds as an absolute — with one bought carve-in on the die itself: Depth Training** (v0.48).
>
> **The die-ladder carve-in.** The Specialization Die may be bought up a single ladder — **d6 → d8 → d10** by Depth Training, and one specialty per character to **d12** by Mastery (see *Depth Training & Mastery*, below). This does **not** breach the principle, because the principle forbids *flat, guaranteed* height — a fixed number pushing against DCs — and a stepped Specialization Die, at any rung, is neither: it is **swingy** (a d10 still rolls a 1 one time in ten) and **conditional** (only on its trigger). A bigger die is not a flat bonus, so flat height on a roll stays forbidden, offense and defense alike; the whole bought ladder is *defanged* height, not an exception to the rule.

**2. A legitimate cluster feat adds one of four things — never just a bigger bonus:**
- **A new trigger** — a circumstance where you're now exceptional that you weren't before (*Weapon Master*: your rapier attacks now get a die; *Ambush*: attacking from concealment now gets a die).
- **A new option** — a thing you can now *choose to do* that others can't (*Cleave*: drop a foe, take a free attack; *Flurry*: spend a die for a second strike).
- **A permission change** — you can now do something the rules normally forbid (*Skirmish Mastery*: ignore Zone-of-Control reactions; *Battle Awareness*: cannot be surprised).
- **A state / follow-up change** — your Decisive or Supreme results gain new consequences (*Brutal Strike*: widen the States your Follow-Up can impose; a riposte on a Decisive parry).

The test for any proposed feat: *does it give a new thing to do or a new circumstance to excel in — or does it just make a number bigger?* Only the former is a feat.

**3. Each feat keeps a solo zone — the Venn test.** Picture each feat's trigger as a circle. Feats *may* overlap, but each must keep a **solo zone** — a circumstance where only it fires — or it isn't worth owning on its own:
- **Partial overlap is fine.** Two feats sharing *some* ground is no problem, as long as each has a circumstance the other doesn't cover. When several could apply to one roll, the player picks which die to add and that choice sets the fiction (see Core Rules → *One Die Applies*) — overlap becomes a *choice of how you win*, not a stacked bonus.
- **Merge identical circles.** If two feats fire in exactly the same circumstances, they aren't two feats — collapse them into one.
- **Forbid nested circles.** A narrow feat entirely *inside* a broader one (it never fires when the broad one doesn't) is a trap: it's a strictly worse buy than the broad feat. Don't author it.

The old "minimize overlap" rule was really guarding against **tiers** (HP Boost I/II — buying the same thing twice for a bigger number); **buy-once** plus **narrow-at-purchase** already forbid that, so the authoring rule only has to ensure each feat earns its own keep.

**4. Define specialties narrowly (the depth discipline).** A Specialization Feat is authored and bought at its **narrowest natural unit** — one weapon, one Save, one spell trapping, one circumstance. Where the feat offers a choice, the player commits to the specific thing at purchase (Weapon Master names a weapon type; Bolt names a trapping). This is what makes **depth** (buying that one feat's die up the ladder, d6→d10 by Depth Training and one specialty to d12 by Mastery) an *earned focus* rather than a broad bonus — the player paid in commitment up front, so the die-step they later buy is the reward for having narrowed, not a licence to be good at everything. *(v0.49: this replaces the old "independence test," which existed only to police the now-retired Convergence count.)*

---

### Depth Training & Mastery — The Bought Ladder  ✅ *(v0.49)*

**Depth** has one home: a single, bought Specialization Die ladder. Breadth is owning more narrow feats; depth is buying *one* feat's die up this ladder. There is never a second die.

> **The ladder:** d6 (buy the Specialization Feat — **defined narrowly at purchase**) · d8 · d10 (**Depth Training**, 20 XP per rung) · d12 (**Mastery**, 30 XP — one specialty per character).

> **Depth Training** — *universal; applies to one **Specialization Feat** you own; repeatable up the ladder on that same feat; any number of feats may reach d10* · **20** XP per rung
> **Trigger:** passive — the trained feat's own Specialization Die is simply **larger** wherever its trigger fires.
> **Effect:** step the chosen Specialization Feat's die up the ladder — **d6 → d8 → d10** — at **20 XP per rung** (the d6 is the first rung: it *is* the 20 XP you paid to own the feat; d8 and d10 are 20 XP each, so **60 XP reaches d10**). **You train the feat, not a single roll:** if the feat grants its die in more than one place (a die on both initiative and in-combat Perception, say, or a die you lend to allies), the bigger die applies in all of them. Applies **only to Specialization Feats** (feats that grant a Specialization Die, wherever that die is rolled); non-die feats (permissions, GM-narration, always-on benefits) have nothing to train.

> **Mastery** — *the d12 rung; **one specialty per character, ever**; d10 → d12; no retraining, no refund* · **30** XP
> **Trigger:** passive — your one mastered specialty's die is a **d12** when its trigger fires.
> **Effect:** step a d10 specialty up to **d12**. **Only one Specialization Feat per character may ever reach d12; no other feat may exceed d10.** This is the lifelong signature — the apex of one calling, permanent. Because the narrowing already happened when you bought the feat, Mastery is purely the top rung: you don't re-narrow, you simply reach it. *(This is what the old standalone Master Feat became in v0.49 — its soul, the once-ever niche-protecting apex, survives as the d12 rung of the one ladder; the narrowing it used to require now happens at purchase.)*

**Why it's safe (no re-sim).** The whole bought climb is **+2 average at d10**, and a lone **d12** is still +2 over the base d6 — one feat per character ever reaches it. A stepped die, at every rung, is **swingy** (a d10 still rolls a 1 one time in ten) and **conditional** (only on its trigger) — never flat, guaranteed height (see Design Principle #1). The sim-validated curve is unchanged; **no DC retune.** A full specialty from nothing to its d12 peak is **90 XP** (20+20+20+30).

*(v0.49 **retired Convergence** — the old rare "bigger die when independent feats aligned on one roll." Players found it inert once Depth Training existed (narrow specialties almost never align independently; a min-maxer would just build the one alpha strike), so depth is now bought reliably, not won by luck. A GM who wants an occasional alignment spotlight may house-rule one.)*

> **GM dial — Depth Training at creation** *(Core Rules → Session Zero):* **Allowed** by default (suits one-shots — spend starting XP straight up the ladder) or **Play-only** (no specialty above d6 at creation, so campaigns earn the climb session by session). The d10 Depth-Training cap and the one-d12-Mastery limit hold either way.

*(General principle, applies to Mastery and every purchase: **XP is never refunded** for a lost, broken, or abandoned purchase. XP buys what you had and used, not a cancelable reservation — see Core Rules.)*

## Other Universal Feats

These, like Depth Training and Mastery, are available to **any character regardless of gateway** (they are not drawn from a gateway's cluster menu). They deepen the Action Dice pool — the *throughput* lane of advancement.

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
> **Effect:** add a **Specialization Die** to that Save. The die is a d6 that climbs the shared bought ladder **d6 → d8 → d10** by Depth Training (and to **d12** if this trained Save is your one Mastery), exactly like any other Specialization Die — so a Trained Save is *breadth* (a conditional die), never flat height. Your Save becomes `1d20 + stat + gateway value + a Specialization Die` on its trigger.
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
- **Monk:** martial arts, mobility, bodily and mental discipline.
- **Rogue:** stealth, larceny, traps and locks, the placed strike, the urban underworld.
- **Swashbuckler:** finesse duelling, flair and bravado, daring mobility.
- **Barbarian:** the rage, raw force, toughness, primal instinct.

---

# PART I — FANTASY

*The canonical gateway library. Nine gateways, the universal and defensive feats above, and the Devotion layer at the end. The default setting assumption is sword-and-sorcery fantasy; Part II reskins this same engine for sci-fantasy.*

---

# GATEWAYS (Fantasy)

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

## Gateway: Monk

*You have made your own body the instrument — disciplined, swift, and precise where others are armoured and slow. You strike with hand and foot, flow around the blow, and keep a still mind in a storm of violence. The weapon is you.*

> **Monk (gateway feat)** — *Transformative Moment: a discipline of body and will genuinely taken up — a monastery, a master, a hard-won inner order* · **30** XP
> **Benefit (always on):** your **unarmed strikes are a trained weapon** (damage d4, and you may take weapon feats for them — like the Warrior's, but your art is the point, not a fallback), **and** you treat your unarmed strike as a **finesse** weapon (it may use **dex** for its attack and damage). In addition, once per turn, when you spend an Action Die to boost an **unarmed strike** *or* an **Evade** Save, treat that die as if you rolled at least a **4** — your trained flow wrings value from the push, whether you are striking or slipping a blow. *(Gateway-benefit pattern: a signature act — the trained unarmed strike — plus the boost-floor on the calling's twin signature rolls, striking and evading. The dex-finesse grant is what makes a Monk a dex-and-wis build rather than a str build, and it is what pairs with Unarmored Defense (wis) to make the untouchable-martial-artist fantasy real.)*
> **Gateway HP bonus:** +4 (mid — a Monk avoids the blow rather than soaking it; discipline, not bulk).
> **Save profile:** **Clear Mind +3, Evade +3, Iron Will +1, Stand Firm −3**; Endure / See Through / Be Brave at 0 (a still, disciplined mind and a body that flows around danger — but slight of frame and easily moved; a shove or a grapple finds the crack). *(AC: the Monk's home is **Unarmored Defense (wis)** — awareness as armour. Buy it to be hard to hit.)*

**Opens the following cluster feats:**

> **Flurry** — *Monk; requires Weapon Master (unarmed) or the Monk benefit* · **20** XP
> **Trigger (active — costs 1 Action Die):** your Action, making unarmed strikes. *(Active feat: Trigger — Action, 1 AD · Roll — checked, d20 + dex/str + Spec vs. AC · Payload — damage, single, applied to a second target or the same.)*
> **Effect:** spend **1 Action Die** to make a **second unarmed strike** this Action against the same or a different target in reach — the signature rain of blows. Each strike is resolved normally (its own roll, its own tier). *(A new **option**, not a bigger number — the pool is the limiter, exactly like the Warrior's die-fuelled actives. Two chances to land, two chances to climb the ladder.)*

> **Deflect** — *Monk · DEX 13; requires a Trained Save (Evade) or the Monk benefit* · **20** XP
> **Trigger (active — costs 1 Action Die):** as a reaction to an incoming ranged or melee attack you can see.
> **Effect (Permission + Modifier):** you slap, catch, or ride the blow aside — add a **Specialization Die** to an **Evade** Save against that attack, and on a **Decisive** deflection of a *ranged* attack you may **catch the missile** (and, if the fiction allows, throw it back as an unarmed strike this turn). *(Reaction-priced like Parry/Ward. The catch-and-return is a Permission the rules don't normally grant, fired on a Decisive — earned, not automatic.)*

> **Still Mind** — *Monk; requires a Trained Save (Clear Mind) or Iron Will* · **20** XP
> **Trigger:** an effect that would scramble your thoughts, compel you, or break your focus (a Clear Mind or Iron Will Save).
> **Effect:** add a **Specialization Die** to that Save (this feat counts as training whichever of Clear Mind / Iron Will the fiction calls for), and on a **Decisive** resist the effect **ends immediately** rather than lingering — the disciplined mind simply refuses it. *(The ascetic's calm as mechanics: the Monk's great mental Saves get sharper, and a Decisive shrugs the effect off outright. Gives the Monk its iconic resilience of mind without selling flat height — it's a conditional die plus an end-condition grace.)*

> **Step of the Wind** — *Monk · DEX 14* · **20** XP
> **Trigger:** moving in or through a fight.
> **Effect (Permission):** you **ignore Zone-of-Control reactions** when you leave an enemy's reach (you flow out untouched), and you may move across difficult footing, up short walls, or along a narrow ledge without a check under normal circumstances. *(The mobile-skirmisher permission — the Monk goes where it likes and nobody gets the free swing. A clean Permission-lever feat, the martial cousin of Ghost Step.)*

> **Stunning Strike** — *Monk · WIS 13; requires Flurry* · **20** XP
> **Trigger:** a **Decisive or Supreme** unarmed strike.
> **Effect:** the hit's **Follow-Up** may impose **Stunned** (lose the next Action) *or* a **−3 "staggered"** Modifier — a precise blow to a nerve or breath. On a Supreme, the Follow-Up comes in addition to the Precision Die. *(The Monk's signature debilitating strike, built exactly like Brutal Strike — a widened Follow-Up menu on a great hit, keyed to the Monk's precision rather than the Warrior's force. Stunned is strong, so it is gated behind a Decisive and a prior feat.)*

> **Perfect Self** — *Monk; requires any three other Monk feats* · **20** XP
> **Trigger (active — costs 1 Action Die):** once per combat, as you center yourself.
> **Effect:** spend **1 Action Die** to **end one State afflicting you** (Modifier or Permission lever, your choice of which if several apply) and **heal that die's roll** in HP — a breath that restores body and focus at once. *(The Monk's capstone self-restoration, the disciplined parallel to Adrenaline Rush: it heals like the martial valve but also clears a condition, reflecting mastery over one's own body. Depth-gated (three Monk feats) and twice-limited (die + once-per-combat), exactly like Adrenaline Rush's sanctioned double-limit.)*

---

## Gateway: Rogue

*Locks, pockets, traps, and throats — you work the angles others don't see. You get in where you shouldn't be, take what isn't yours, put a blade exactly where it ends the fight, and are three streets away before anyone notices. Where the Scout owns the wild, you own the city and the mark.*

> **Rogue (gateway feat)** — *Transformative Moment: a life that taught you to work the angles — the streets, a guild, a hard apprenticeship in other people's property* · **30** XP
> **Benefit (always on):** you are a **professional** at larceny's crafts — picking locks, disarming traps, sleight of hand, and casing a mark are things you simply *can do* without the fumbling an amateur brings (routine, no-stakes versions need no roll; a stakes version rolls normally with your training behind it). In addition, once per turn, when you spend an Action Die to boost a **Stealth roll or a precision-strike attack** (your sneak attack — see *Opening Strike*), treat that die as if you rolled at least a **4**. *(Gateway-benefit pattern: a signature professional-competence permission + the boost-floor on the calling's twin signature acts, moving unseen and the placed strike. The Rogue overlaps the Scout on Stealth by design — both are stealthy — but the Rogue's solo zone is the urban/larceny/precision-kill space the Scout never touches, per the "partial overlap, each keeps a solo zone" authoring rule.)*
> **Gateway HP bonus:** +4 (mid — a Rogue lives by not being where the blow lands).
> **Save profile:** **Evade +3, See Through +3, Be Brave +1, Stand Firm −3**; Endure / Clear Mind / Iron Will at 0 (quick, perceptive, and hard to rattle — but slight, and easily grabbed or moved by main force). *(AC: the Rogue's home is **Unarmored Defense (cha)** — audacity and flair; too dashing to be where the blade lands.)*

**Opens the following cluster feats:**

> **Opening Strike** — *Rogue · DEX 13* · **20** XP *(the Rogue's precision-strike feat — its signature)*
> **Trigger:** attacking a foe who is **unaware of you, flanked, or otherwise off-guard** (the GM confirms the opening).
> **Effect:** add a **Specialization Die** to that attack, **and** that weapon's **Precision Die is treated as one size larger** on a Decisive/Supreme (a placed strike finds the vital spot — the dagger's d12 becomes fearsome). *(The Rogue's answer to Weapon Master, but keyed to *opportunity* not weapon type: you are not a better swordsman, you are a better *opportunist*. The Precision-Die upsize is a legal Decisive/Supreme reward boost, not flat offense — it only pays out on the ladder, exactly like any Precision Die.)*

> **Evasion** — *Rogue · DEX 14; requires a Trained Save (Evade) or the Rogue benefit* · **20** XP
> **Trigger:** an area effect you resist with an **Evade** Save (a blast, a trap, a breath).
> **Effect:** add a **Specialization Die** to the Evade Save, and on a **Decisive** evade you take **no effect at all** (not even the reduced/partial result) — you're simply not there when it lands. *(The Rogue's iconic "nimbly dodge out of the way." A conditional die plus a Decisive grace — breadth, not height. Pairs with Blast and any area feat.)*

> **Second-Story Work** — *Rogue · DEX 13* · **20** XP
> **Trigger:** climbing, balancing, squeezing, tumbling, or otherwise moving your body through an awkward space (Acrobatics/Athletics of the nimble kind).
> **Effect (Permission + Modifier):** add a **Specialization Die** to such rolls, and you may **move at normal speed while climbing or balancing** (no halving, no separate check under normal conditions) — the cat-burglar's ease. *(The infiltration-mobility feat — gets the Rogue onto the roof and through the window. A Permission (normal-speed traversal) plus the die.)*

> **Cutpurse** — *Rogue · DEX 14; requires the Rogue benefit* · **20** XP
> **Trigger (active — costs 1 Action Die in a tense moment, or no cost when unobserved and unhurried):** lifting an item, planting one, or palming something off a person or place.
> **Effect:** you take or plant the object with **no roll** when unobserved; under pressure (mid-conversation, in a crowd, while watched) spend **1 Action Die** and make a **contest** — your sleight vs. the mark's **See Through** (Perception). On a loss, you simply didn't get it this time — exposure only on a **decisive** failure. *(The theft feat, built like Impostor/The Long Con: routine larceny simply works; the pressure version is a contest with exposure gated behind a decisive failure.)*

> **Trapsmith** — *Rogue · INT 13* · **20** XP
> **Trigger:** detecting, disarming, or building a mechanical trap or lock.
> **Effect (Permission + Modifier):** you **automatically notice** mechanical traps and locks in anything you examine (the GM tells you they're there — a passive Permission, like Eagle Eye's passive-notice), add a **Specialization Die** to disarm/pick rolls, and can **jury-rig a simple trap or alarm** from materials at hand. *(The "find/remove traps" of the old thief, in the two-lever idiom: a passive-detection permission plus the die on the fiddly work.)*

> **Shadow Network** — *(shared library feat — see Scout)* · **20** XP
> *The Rogue draws the same underworld-contacts capstone the Scout offers (criminal informants rather than wilderness scouts — the trapping differs, the feat is one). Requires any three other Rogue feats.*

> **Vanish** — *(shared library feat — see Scout)* · **20** XP
> *The Rogue may also draw Vanish from the shared library (a Stealth feat; the Rogue's benefit floors the boost on Stealth, so it fits). The crowd and the alley are the Rogue's cover as the shadow and the treeline are the Scout's.*

---

## Gateway: Swashbuckler

*Flair is a weapon. You fight with a grin and a quip, turn a duel into a performance, and win because you are faster, bolder, and far more charming than the brute across the blade. You are not the strongest fighter in the room — you are the one everyone is watching, and the one still standing.*

> **Swashbuckler (gateway feat)** — *Transformative Moment: a life that fused the blade with bravado — a duelist's school, a pirate deck, a reputation earned at sword's point* · **30** XP
> **Benefit (always on):** your **finesse weapons** (rapier, short sword, dagger, and their kin) are an extension of your charm — you may use **dex** for their attack and damage (as finesse always allows), **and** once per turn you may add your **Charisma** bonus to the Precision-Die *damage* of a Decisive/Supreme finesse hit (the flourish that turns a hit into a spectacle — *not* to the attack roll). In addition, once per turn, when you spend an Action Die to boost a **finesse attack** *or* a **Presence/Persuasion roll made mid-action** (a taunt, a quip, a demand at sword's point), treat that die as if you rolled at least a **4**. *(Gateway-benefit pattern: a signature act — the flashy finesse strike — plus the boost-floor on the calling's twin signature rolls, the blade and the bravado. The cha-to-Precision-damage is deliberately on the *reward die only* — it never touches the attack roll, so it is not offensive height; it is a flourish that pays out on the ladder, like everything else. This is what makes the Swashbuckler a cha fighter, not a Warrior with a rapier.)*
> **Gateway HP bonus:** +4 (mid — a Swashbuckler wins by not being hit and by sheer refusal to lose, not by soaking blows).
> **Save profile:** **Evade +3, Be Brave +3, Iron Will +1, Endure −3**; Stand Firm / Clear Mind / See Through at 0 (nimble and utterly unshakeable of nerve — but no fighter's constitution; poison, exhaustion, and attrition are the way to wear one down). *(AC: the Swashbuckler's home is **Unarmored Defense (cha)** — audacity and flair; shares the stat with the Rogue, differs in everything else.)*

**Opens the following cluster feats:**

> **Riposte** — *Swashbuckler · DEX 13* · **20** XP
> **Trigger (active — costs 1 Action Die):** as a reaction, when a melee attacker **misses you** (or you turn their blow aside).
> **Effect:** make a **free Follow-Up attack** against that attacker — the counter that punishes a wasted swing. On a **Decisive** riposte, the foe is also **−3** on its next attack (you've made it hesitate). *(The duelist's signature, built on the reaction economy like Interpose. A new option — a reaction attack the rules don't normally grant — not a bigger number. Pairs naturally with a high AC: the more they miss, the more you riposte.)*

> **Panache** — *Swashbuckler · CHA 14* · **20** XP
> **Trigger (active — costs 1 Action Die):** a flourish mid-combat — a vault off a table, a swing from a chandelier, a mocking bow — anything that makes the fight a performance.
> **Effect:** make a **Presence contest** vs. the nearest foe's **Be Brave** Save; on a win you gain a **Specialization Die on your next action this turn** (the crowd, real or imagined, is with you) and may reposition freely without provoking. On a **Decisive**, a watching foe is **Rattled (−3)** by your audacity. *(The signature "style as advantage" feat — spend a die, do something dashing, turn bravado into mechanical edge. Reuses the social-contest machinery (Rattled/Taunt) but pointed at your *own* buff, which is the Swashbuckler's whole identity: fighting *is* performing.)*

> **Nimble Footwork** — *Swashbuckler · DEX 13* · **20** XP
> **Trigger:** moving in a fight, and leaving an enemy's reach.
> **Effect (Permission):** you **ignore Zone-of-Control reactions** (you dance out untouched) and may **move a short extra distance** as part of any attack (lunge in, strike, dance back). *(The mobility that keeps a fragile duelist alive — the Swashbuckler's cousin to the Monk's Step of the Wind. A clean Permission feat.)*

> **Dueling Focus** — *Swashbuckler · DEX 14; requires a finesse weapon feat* · **20** XP
> **Trigger:** fighting a **single** foe you have engaged, one-on-one, with no other enemy in your reach.
> **Effect:** add a **Specialization Die** to your finesse attacks against that foe — the duelist's total focus on one opponent. The die lapses the moment a second enemy engages you. *(The Swashbuckler's Weapon-Master-equivalent, but keyed to the *duel* rather than the weapon type — rewards the one-on-one fantasy and has a real solo zone (vanishes in a melee), so it converges cleanly with other feats without being a flat always-on die.)*

> **Taunt** — *(shared library feat — see Guardian)* · **20** XP
> *The Swashbuckler draws the Guardian's Taunt from the shared library — the mocking challenge that pulls a foe onto your blade. Fits the bravado identity exactly (the resist is Be Brave, the Swashbuckler's +3 strength to deliver it).*

> **Daring** — *Swashbuckler; requires any three other Swashbuckler feats* · **20** XP
> **Trigger (active — costs 1 Action Die):** once per combat, when you attempt something gloriously reckless the situation says shouldn't work.
> **Effect:** spend **1 Action Die** and the **boost-floor on that roll rises to 6** (the maximum — fortune favors the bold), and if the attempt lands Decisive, gain **1 Action Die back** (the crowd roars; momentum is yours). *(The capstone that makes the Swashbuckler's whole arc pay off: audacity rewarded with the best possible push and a chance to refund the die. The floor-to-6 is consistency, not height — the ceiling is unchanged, the worst case is simply erased for one bold roll. Twice-limited (die + once-per-combat) and depth-gated, like the other capstones.)*

---

## Gateway: Barbarian

*You carry a fury that civilization never managed to file down. When the fight turns real you stop thinking and start *being* — a force of raw muscle and refusal that keeps swinging long after a sensible person would fall. You are not subtle. You do not need to be.*

> **Barbarian (gateway feat)** — *Transformative Moment: a fury genuinely owned — a hard land, a berserker tradition, a rage that once saved your life and never fully left* · **30** XP
> **Benefit (always on):** **Rage.** As your Action (or a reaction when you are struck), you may enter a rage, taking on the **ENRAGED ANIMAL** State (below). While raging, once per turn when you spend an Action Die to boost a **melee attack**, a **Stand Firm** Save, or an **Endure** Save, treat that die as if you rolled at least a **4** — the fury wrings reliability out of your every blow and your every refusal to fall. *(Gateway-benefit pattern: a signature act — entering the rage — plus the boost-floor on the calling's signature rolls (hitting, holding, enduring), but gated behind the rage State so the power comes with its cost. Routes survivability through **con** (the Unarmored stat and the hardy HP), like the Guardian's brace — a raging barbarian is hard to drop *and* hard to stop.)*
> **Gateway HP bonus:** +6 (hardy — the Barbarian is built to keep standing).
> **Save profile:** **Endure +3, Stand Firm +3, Be Brave +1, Clear Mind −3**; Evade / See Through / Iron Will at 0 (immensely tough and immovable and afraid of nothing — but a simple, hot-blooded mind that confusion, illusion, and trickery turn against itself; the raging animal is the *least* clear-headed thing on the field). *(AC: the Barbarian's home is **Unarmored Defense (con)** — raw toughness and battle-instinct turning hits aside.)*

> **The ENRAGED ANIMAL State** *(Permission + Modifier — the State the Barbarian imposes on themselves by raging)*
> **While Enraged:**
> - **The fury (up):** your gateway boost-floor is active (above) — floor-of-4 on melee attacks, Stand Firm, and Endure; you are a reliable, relentless force.
> - **The beast (down — this is the cost):** you **cannot cast, cannot take fiddly/clever actions** (no lockpicking, no careful social maneuvering, no concentration tasks), and **cannot spend Action Dice on anything but melee attacks and physical (Stand Firm / Endure) Saves** — the clever uses of the pool are closed to you. You **must move toward and attack the nearest viable threat** each turn if you are able; the animal charges, it does not tactically withdraw or disengage.
> - **Ends when:** there is no enemy you can reach or sense, **or** the fight ends, **or** you spend your Action to **master yourself** (succeed on a **Clear Mind** or **Be Brave** check vs. a Moderate DC to come down early — fittingly hard, given the −3). *(The State is the Two-Lever model pointed inward at the Barbarian: raw reliability bought with the loss of your head. It makes the Clear Mind −3 *matter* — an enemy who can confuse or misdirect a raging Barbarian turns the animal's own fury into a liability. Not auto-tracked by the system in v1; announced and roleplayed, like every other State.)*

**Opens the following cluster feats:**

> **Reckless Assault** — *Barbarian · STR 13* · **20** XP
> **Trigger:** attacking in melee while **Enraged**, when you choose to abandon all defense.
> **Effect (Permission + Modifier):** add a **Specialization Die** to the melee attack, **but** until your next turn attackers gain **+3** against you (you've thrown defense to the wind). *(The reckless-attack trade — a die on offense paid for with a Modifier against your own AC. A legal feat: it's an *option* with a cost, not free height, and the cost makes it a real decision. Only available while raging, so it reinforces the Enraged identity.)*

> **Thick Hide** — *Barbarian · CON 14; requires a Trained Save (Endure) or the Barbarian benefit* · **20** XP
> **Trigger:** taking physical damage while Enraged.
> **Effect (Modifier):** while raging, you **reduce incoming physical damage by a flat amount equal to your con bonus** (the beast simply does not feel it the way others do). *(Damage reduction, not AC — it doesn't make you harder to hit, it makes hits hurt less, routed through con. Bounded by the con bonus and gated to the rage, so it can't spiral. The "barbarian shrugs off wounds" fantasy made real, and the single most "tanky" thing in the Barbarian kit.)*

> **Intimidating Presence** — *Barbarian · CHA 13* · **20** XP
> **Trigger (active — your Action, or a reaction when you drop a foe):** a foe who can see you, while you are visibly ferocious (Enraged, bloodied, or mid-slaughter).
> **Effect:** make a **Presence contest** vs. the target's **Be Brave** Save; on a win it is **Rattled (−3)**, on a **Decisive** it is **Frightened** (Permission — cannot willingly approach you) for a round. *(The Barbarian's one social lever, and a fitting one — not persuasion but raw terror. Reuses the Rattled machinery pointed through fear. A reason for the Be Brave +1 in the profile.)*

> **Unstoppable** — *Barbarian · CON 14; requires Thick Hide* · **20** XP
> **Trigger (active — costs 1 Action Die):** the moment you would be reduced to **0 HP (defeated)** while Enraged.
> **Effect:** spend **1 Action Die** to instead remain standing at **1 HP** with one action left before defeat — the rage simply won't let the body quit yet. *(The Barbarian's defeat-defiance, exactly parallel to the Warrior's Iron Resilience and the Guardian's Unbreakable — fires before the 0-HP Defeat Options. Gated to the rage, which is thematically perfect: fury is what keeps you up.)*

> **Primal Senses** — *Barbarian · WIS 13* · **20** XP
> **Trigger:** awareness of danger, ambush, and the hunt.
> **Effect (Permission + Modifier):** you **cannot be surprised**, and you add a **Specialization Die** to Perception rolls that turn on sensing a threat, a predator, or a lie of the body (not the word). *(The wild instinct that keeps a barbarian alive — the shared "can't be surprised" permission (cf. Battle Awareness) plus a die on threat-sense. Gives the Barbarian a non-rage utility feat so the gateway isn't only a combat button.)*

> **Titan's Fury** — *Barbarian; requires any three other Barbarian feats* · **20** XP
> **Trigger:** a **Decisive or Supreme** melee hit while Enraged.
> **Effect:** the hit's **Follow-Up** may impose **Prone** (bowled over by sheer force), send the foe **flying a short distance** (knockback — a Permission reposition), or impose a **−5 "crushed"** Modifier. On a Supreme, the Follow-Up comes in addition to the Precision Die. *(The capstone big-hit feat — the Barbarian's Brutal Strike, but bigger and wilder (−5, knockback) to match the fury, and depth-gated behind three feats + the rage. The spectacle of an enraged giant of a person sending a foe sprawling across the room.)*

---

## Translation Notes (Monk, Rogue, Swashbuckler, Barbarian — the Unarmored four)

The four gateways named by the AC-feats pass (v0.39) as the homes of Unarmored Defense, now built. They confirmed the pattern holds and added a few precedents:

- **The gateway-benefit "twin signature act."** Where Warrior/Scout/Face floor *one* signature roll, these four each floor a **pair** that defines them — Monk (strike **&** Evade), Rogue (Stealth **&** precision-strike), Swashbuckler (finesse blade **&** mid-action bravado), Barbarian (attack / Stand Firm / Endure, gated behind the rage). A dual-floor is legal and expressive; it just names two acts instead of one.
- **Unarmored Defense drives the stat spread.** Each gateway's Unarmored stat (Monk wis, Rogue/Swashbuckler cha, Barbarian con) is *reflected in its whole build* — the Monk is a dex/wis martial, the Swashbuckler a dex/cha duelist, the Barbarian a con/str juggernaut — so the AC feat isn't a bolt-on, it's the keystone of the identity.
- **A self-imposed State can be a gateway benefit (Barbarian's ENRAGED ANIMAL).** The Two-Lever model points *inward*: the Barbarian pays for reliability with lost permissions (can't be clever, must charge). This is the first benefit that is a cost-and-boon package rather than a pure gift, and it proves the States vocabulary can model a *trade*, not just an effect. It also ties a gateway's signature to its −3 (Clear Mind): the rage is strongest where the Barbarian is weakest to exploit.
- **"Flair/style as advantage" (Swashbuckler Panache, Barbarian Intimidating Presence) reuses the social-contest machinery pointed at a self-buff or a fear effect** — more proof the Rattled/Taunt contest generalizes beyond the Face.
- **Deliberate, solo-zoned overlap (Rogue vs. Scout; Swashbuckler vs. Warrior; Monk vs. Warrior).** Per the Venn authoring rule, each new gateway shares ground with an existing one (Rogue/Scout both stealthy; Swashbuckler/Warrior both fight) but keeps a real solo zone (Rogue's larceny & urban precision; Swashbuckler's cha-fueled duelist flair; Monk's unarmed/mobility/mental discipline). The shared feats (Vanish, Shadow Network, Taunt) are drawn *once* from the library, never duplicated — exactly the "a gateway is a curated menu plus a few signatures" model.
- **The precision-strike as a Rogue's Weapon-Master-equivalent** (Opening Strike) keys off *opportunity* rather than weapon type, and the Swashbuckler's (Dueling Focus) keys off *the duel* — two proofs that the "add a Spec Die to the attack" chassis re-skins to any fighter identity by changing only the trigger.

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

*KD20 Feats — v0.49 — ONE LADDER (Convergence retired, Master Feat folded into Mastery): the Specialization Die climbs a single bought ladder — d6 (buy the feat, **defined narrowly at purchase**) → d8 → d10 by **Depth Training** (20 XP/rung, any number of feats) → d12 by **Mastery** (30 XP, **one specialty per character**, no other feat exceeds d10). Breadth = more narrow feats; depth = buying one feat's die up. The standalone **Master Feat** and the **independence test** are gone (the Master Feat's soul survives as the d12 Mastery rung; its old narrowing step now happens at purchase). **Convergence** is retired (a GM may house-rule an alignment spotlight). Design Principles #3 (solo-zone Venn) and #4 (now *define specialties narrowly*) rewritten; #1's carve-in reworded to "the whole bought ladder is defanged height." Costs: cluster/d6 20 · d8 20 · d10 20 · Mastery d12 30 (90 XP to peak one specialty). Math unchanged — a lone d12 is +2 avg over d6, one per character, no re-sim. Prior — v0.48 — DEPTH TRAINING (promoted from hypothesis, playtest-validated): introduced the bought depth lane d6→d8→d10 at 20 XP/rung; Design Principle #1 gained the carve-in clause. *(v0.48 framed it as a "third on-ramp" alongside Convergence and the Master Feat; v0.49 made it the only one.)* Prior — v0.47 — THE UNARMORED FOUR: built the four gateways named by the AC-feats pass as homes of Unarmored Defense — **Monk** (dex/wis martial artist; unarmed+Evade twin floor; Flurry/Deflect/Still Mind/Step of the Wind/Stunning Strike/Perfect Self; Stand Firm −3; Unarmored Defense wis), **Rogue** (urban/larceny/precision cousin to the Scout; Stealth+precision-strike twin floor; Opening Strike/Evasion/Second-Story Work/Cutpurse/Trapsmith + shared Vanish/Shadow Network; Stand Firm −3; Unarmored Defense cha), **Swashbuckler** (cha-fueled duelist; finesse+bravado twin floor, cha-to-Precision-damage flourish; Riposte/Panache/Nimble Footwork/Dueling Focus + shared Taunt/Daring; Endure −3; Unarmored Defense cha), **Barbarian** (con/str juggernaut; Rage grants the **ENRAGED ANIMAL** self-State — floor-of-4 on attacks/Stand Firm/Endure bought with lost permissions: can't be clever, must charge the nearest threat; Reckless Assault/Thick Hide/Intimidating Presence/Unstoppable/Primal Senses/Titan's Fury; Clear Mind −3, which the rage plays into; Unarmored Defense con). Each uses a **twin-signature-act boost-floor**, shares solo-zoned overlap with an existing gateway (Venn rule), and draws shared library feats once rather than duplicating. v0.46 added the active-feat pointer. Prior — v0.45 — SAVES-AS-COMPONENT: the seven named Saves (**Stand Firm / Evade / Endure / Clear Mind / See Through / Be Brave / Iron Will**) replace the six stat-named Saves; all five gateway profiles re-keyed; **Hardened Save retired → Trained Save** (a 20-XP Specialization-Die feat — Saves no longer sell flat height, so **"feats never sell height on a roll" is now absolute**, with AC and HP kept as non-roll-bonus exceptions). Training your gateway's −3 is a fiction-gated character arc (sim: −3+d6 patches without catching an untrained +3). Deferred: a **Steadfast** feat (floor the Trained die at 4). Spell/social Save references re-keyed (Blast → Evade; Taunt/Rattled → Be Brave). Working draft. Gateways complete: **Warrior** (combat, + Adrenaline Rush), **Scout** (exploration/permission), **Adept** (magic — spells-as-feats + trappings), **Guardian** (defensive/reaction economy), **Face** (social — generic social-operator, with Merchant/Noble/Con Artist as cultural flavours). **Devotion feats** (v0.40) — the granted powers of the faithful: a cross-cutting feat layer gated by the **Vow** (a standing, revocable prerequisite), the **Mark** (GM-bestowed, rare), and the **Breach Ladder** (lapse → dormant; betrayal → lost); worked god **Kael** with **Smite**. Save vocabulary = stat-name Saves (v0.36). **Hardened Save** (the universal save-raising feat, scaled cost, the sanctioned defensive-height exception) added v0.37. **HP feats** (v0.42) — fold a 4th stat's living bonus into HP, one per stat, buy-once, stat 16+, 30 XP: Dogged/str, Rolls With It/dex, Unflappable/int, NOT IN THE FACE!/cha (con & wis already in base HP). The "feats never sell height" principle softened to **"rarely sell height, and never on offense"** (v0.42) — defensive height (Saves / AC / HP) is the sanctioned, bounded exception; offensive height stays an absolute no. Feat wording aligned to the **Capability Roll-Types** vocabulary v0.38. **AC feats authored v0.39** — Armour Training (+1/+2, armour-gated) and Unarmored Defense (10+dex+themed stat, light/no-armour-gated, gateway names the stat: Monk wis / Rogue-Swashbuckler cha / Barbarian con). Next gateways to build: **Monk, Rogue, Swashbuckler, Barbarian** (the homes of Unarmored Defense). Deferred: the active-feats architecture; the Ritual framework; divine healing (waits on Recovery/Conditions). Companion to Core Rules v0.41.*

---
---

# PART II — SWORDS & SCIENCE

**Status: CANON (v0.50 — 2026-12-16).** *(Promoted from KD20_SwordsAndScience_DRAFT v0.1. Pillar 2 in action: the engine is untouched. Everything here is content — reskinned gateways, a Species layer, setting rules, gear properties, and a first threat. Target setting: NSMD (Nazi Spacemen Must Die!), though the layer is written to work for any swords-and-science world. Built against the shared framework above (v0.49 one-ladder Depth Training & Mastery; the seven named Saves; the Design Principles).)*

*How to read Part II: these gateways are the Part I gateways reskinned. The **Benefit, Save profile, HP bonus, and costs are identical** to the fantasy gateway each one is built on, and every feat's mechanics match its Part I original — **except** where a line is flagged **⚑ (a real rules tweak)** or a feat is marked **(new)**. Per the user's direction, each feat is written with its **own full description**, so a sci-fi table need never flip back to Part I. Depth Training and Mastery apply to every Specialization Die here exactly as in Part I (d6 → d8 → d10 by Depth Training, one specialty per character to d12 by Mastery; define the specialty narrowly at purchase).*

---

## II-1. The Genre Promise — Swords & Science

Ray guns for the battlefield, blades for everything that matters. Ranged weapons are real and useful; melee is where the drama lives. The in-world reasons:

1. **Blaster bolts hole hulls.** Shipboard and station fighting punishes stray fire.
2. **Lasers are neither silent nor subtle in atmosphere.** An energy weapon announces you.
3. **Armour is built for gunfire.** Ablative plate turns shots; it was never designed for a blade.
4. **War is decapitation strikes,** not massed armies. Small teams, boarding actions, an officer and his guard — fights at sword's length.
5. **Vacuum flips it.** Outside the hull there's no air to carry sound and no hull to breach: lasers are silent and safe.

…and the honest one underneath all of them: **swords are cool.**

### Setting rules

> **Hull Breach** — aboard a ship or station, a ranged energy/projectile attack that lands a **decisive failure** (miss by 10+) triggers the standard **Hard Choice**, and the GM's go-to complication is a **hull breach**. No new rule — the existing ladder, with a setting-specific consequence.

> **Loud Weapons** — any attack reveals you to its target (core rule: attacking ends Hidden). An **energy weapon in atmosphere reveals you to everyone** in sight or earshot. *(In vacuum, it doesn't.)*

> **Ablative** *(armour property)* — ranged energy/projectile damage against the wearer is **reduced by the armour's AC bonus**. Melee damage is unaffected. AC itself is unchanged, so the ~13–17 band holds; this is flat damage reduction on a single damage type (precedent: the Barbarian's Thick Hide). *Gear grants a capability, not a statistic.*

### The Psi Exception *(canon for this layer)*

Psionic attacks (the Mind Mage's spell-feats) are **neither projectile nor energy weapons**. Therefore:

- **Ablative armour does not reduce psi damage** — plate built for gunfire does nothing against a mind.
- **Psi never triggers a Hull Breach.** A pyrokinetic bolt still burns, but it is not a stray round.
- **Psi is silent** — it reveals you to its target (as any attack does) but **not to everyone** under Loud Weapons.

This makes the Mind Mage the one ranged attacker suited to boarding actions — balanced by psi's rarity and the gateway's fragility (+2 HP, Endure −3).

---

## II-2. Reflavoured Gateways

Mechanics, Save profiles, HP bonuses and costs are **identical** to the fantasy gateways in Part I. Only names and fiction change, except where flagged **⚑** (a real rules tweak). Every feat below carries its own full text.

---

### Gateway: Blademaster *(Warrior reskin)*

*You have dedicated yourself to the art of close combat — through formal training, hard experience, or sheer bloody-mindedness, you understand fighting in a way most people in a gunfighter's galaxy never will. When the hull is too thin for blaster fire, you are the one still able to kill.*

> **Blademaster (gateway feat)** — *Transformative Moment: a life genuinely introduced to the calling of arms* · **30** XP
> **Benefit (always on):** You are **never unarmed** — your body itself is a weapon (unarmed strikes count as a weapon you are trained with, damage d4, and you may take weapon feats for it). In addition, **once per turn, when you would spend an Action Die to boost a melee attack roll, treat that die as if you rolled at least a 4** (your trained instinct wrings value from every push). ⚑ **Ranged-specialist option:** at the Transformative Moment, a soldier whose art is the gun rather than the blade may take the boost-floor on **ranged** attacks instead of melee (and Next Target, below, fires on their ranged kills). One choice, fixed at creation.
> **Gateway HP bonus:** +6 (hardy).
> **Save profile:** **Be Brave +3, Endure +3, Stand Firm +1, Clear Mind −3**; Evade / See Through / Iron Will at 0 (brave and hardy, but a simple soldier's mind easily muddled). *(AC is separate — a Blademaster wanting to be hard to hit buys an AC cluster feat; **Armour Training** covers combat and powered armour.)*

**Opens the following cluster feats:**

> **Weapon Specialist** — *Blademaster* · **20** XP · *may be taken multiple times, once per weapon category*
> **Trigger:** attacking with a chosen weapon category — **energy blades · vibro-blades · shock polearms · power mauls · sidearms · rifles · heavy · unarmed** (pick one per purchase; **define it narrowly at purchase**, per the shared framework).
> **Effect:** add a **Specialization Die** to the attack roll. *(The Blademaster's signature. This is the fantasy Weapon Master, reskinned to the sci-fi arsenal — the Specialization Die on the attack roll is KD20's standard combat-superiority mechanism. Gates on the Blademaster gateway alone; attack is not a skill.)*

> **Overwhelm** — *Blademaster · STR 14; requires Weapon Specialist* · **20** XP
> **Trigger:** a **Decisive** or **Supreme** melee attack.
> **Effect:** the hit's **Follow-Up** may impose a State that flows from the blow — your choice of **Prone** (knocked down), **Disarmed**, or a **Modifier-lever −3 "staggered"** (Solid hindrance on the target's next roll). On a Supreme, the Follow-Up comes *in addition* to the Precision Die, per the standard rewards. *(The fighter's "win by a significant margin → condition," widening the menu of States a Blademaster can choose. This is the fantasy Brutal Strike under a sci-fi name.)*

> **Braced** — *Blademaster; requires a Trained Save (Stand Firm) — or grants one* · **20** XP
> **Trigger:** you are subjected to a physical effect you resist with your **Stand Firm** Save.
> **Effect:** add a **Specialization Die** to the Stand Firm Save (this feat itself counts as training Stand Firm). On a **Decisive** resist, you may immediately make a **free contest** (a Follow-Up) against the source of the effect. *(Hold your footing against a shove, a grav-surge, a boarding tackle; a Decisive resist lets you counter. The fantasy Steel Discipline, reskinned.)*

> **Threat Scan** — *Blademaster* · **20** XP
> **Trigger:** the start of combat, and Perception rolls made during combat.
> **Effect:** you cannot be **surprised**, and you add a **Specialization Die** to initiative (representing coiled readiness) and to in-combat Perception rolls. **You train the feat, not the roll** — Depth Training raises this one die wherever it fires, on *both* initiative and in-combat Perception. *(The soldier's combat read — tactical display or trained instinct. The fantasy Battle Awareness; "always act first" softened to a die on initiative so the rolled-each-round initiative isn't broken.)*

> **Next Target** — *Blademaster · STR 13; requires Weapon Specialist* · **20** XP
> **Trigger:** you drop an enemy to 0 HP with a melee attack (or a ranged attack, if you took the ranged-specialist option).
> **Effect:** take a **free Follow-Up attack** against another enemy within your Zone of Control. This attack cannot itself trigger Next Target. *(Carve through the boarding party — drop one, swing to the next. The fantasy Cleave, reskinned.)*

> **Not Today** — *Blademaster · CON 13; requires a Trained Save (Stand Firm) or Braced* · **20** XP
> **Trigger (active — costs 1 Action Die):** the moment you would be reduced to **0 HP (defeated)**.
> **Effect:** spend **1 Action Die** to instead remain standing at **1 HP** with one action left **before defeat**. Additionally (passive): physical **States** afflicting you end **one step / one turn faster** than they otherwise would. *(The veteran's refusal to drop. Fires before the 0-HP Defeat Options. The fantasy Iron Resilience; the pool is the limiter.)*

> **Combat Analysis** — *Blademaster; requires any three other Blademaster feats* · **20** XP
> **Trigger:** combat begins, and you can see a foe.
> **Effect:** the GM tells you **one** of: the foe's approximate power level, its most dangerous ability, or its most obvious weakness — your choice. Pure GM-narration; no die. *(Reading an enemy's stance, loadout, or tell. The fantasy Veteran's Eye, ported verbatim; a depth-of-calling capstone (three other Blademaster feats).)*

> **Combat Stim** — *Blademaster* · **20** XP · *(shared-library martial feat — available to other fighter-type gateways' menus, but not mandatory on each)*
> **Trigger (active — costs 1 Action Die):** **once per combat scene**, as the stim-gland floods you.
> **Effect:** spend **1 Action Die** and **heal HP equal to that die's roll** (a d6 — recovering stamina, grit, and second wind, not knitting flesh; consistent with abstracted HP). *(A combat-hormone gland, not a syringe — the bio-first setting's answer to the fantasy Adrenaline Rush. KD20's first in-combat recovery: a martial emergency valve, gated **twice** (a die cost *and* once per combat) — a deliberate, flavour-justified exception to "the pool is the only limiter," because unlimited die-fuelled healing would undermine the intended lethality. This is the in-combat valve only; out-of-combat healing is the deferred Recovery system.)*

---

### Gateway: Outrider *(Scout reskin)*

*You are at home in the dark between the stars and the scrub of a hundred worlds. You move where others cannot, see what others miss, and are gone before anyone knew you were there — spoor and heat-trail and ion-wake all read the same to you.*

> **Outrider (gateway feat)** — *Transformative Moment: a life spent reading the land — any land — and living unseen* · **30** XP
> **Benefit (always on):** You may **attempt Stealth even while observed**, so long as there is *any* shadow, cover, or distraction to work with — a Permission others don't have. In addition, once per turn, when you spend an Action Die to boost a **Stealth or Perception roll** (Stealth = dex, Perception = wis), treat that die as if you rolled at least a **4**. *(The fantasy Scout benefit unchanged: a signature Permission quirk + the boost-floor on the calling's signature act.)*
> **Gateway HP bonus:** +4 (mid — Outriders avoid trouble rather than absorb it).
> **Save profile:** **Evade +3, See Through +3, Stand Firm +1, Iron Will −3**; Endure / Clear Mind / Be Brave at 0 (nimble and keen-eyed, but a loner whose will bends under a strong voice).

**Opens the following cluster feats:**

> **Silent Running** — *Outrider; requires a Stealth feat* · **20** XP
> **Trigger:** moving while hidden or trying to stay unheard.
> **Effect (Permission + Modifier):** your movement makes **no sound** regardless of surface — anyone trying to detect you *by hearing* cannot (a Permission denial), and you add a **Specialization Die** to Stealth rolls that turn on staying unheard. *(Vent-soft bootsteps, a dampened EVA rig. The fantasy Ghost Step, reskinned.)*

> **Ambush** — *Outrider · DEX 14; requires Silent Running* · **20** XP
> **Trigger:** attacking a target that is unaware of you (from concealment/surprise).
> **Effect:** add a **Specialization Die** to that first attack, **and** a Decisive/Supreme ambush hit may take a **Follow-Up** imposing a State (Prone, staggered −3, or — if the fiction supports it — briefly **Stunned**). *(The Outrider's one combat-superiority feat — narrow, gated on surprise. The fantasy Ambush Predator, reskinned.)*

> **Tracker** — *Outrider · WIS 13* · **20** XP
> **Trigger:** following a trail or tracking a quarry — spoor, heat trails, ion wakes.
> **Effect:** add a **Specialization Die** to tracking rolls; you can follow trails up to a week old, and on an extended tracking task the GM grants extra **margin for error** before consequences trigger. *(Trails on any world or through any derelict. Mechanically the fantasy Tracker, widened in fiction to the sci-fi settings.)*

> **Ghost Protocol** — *Outrider · DEX 14; requires Silent Running* · **20** XP *(shared with the Infiltrator — see below)*
> **Trigger (active — costs 1 Action Die):** as your Action, in any environment with cover, shadow, or a distraction.
> **Effect (Permission):** you become **Hidden** even in plain sight — a Permission-State that lasts until you act or circumstances change. *(Slip off sensors and sightlines at will. The fantasy Vanish, reskinned; the pool is the limiter.)*

> **Eagle Eye** — *Outrider · WIS 14; requires Tracker or a Perception feat* · **20** XP
> **Trigger:** Perception rolls limited by distance or darkness; and passive awareness.
> **Effect (Permission + Modifier):** distance and darkness no longer hinder your Perception (a Permission removal of those penalties); you **passively notice** concealed things (the GM tells you *something* is there, not what); and you can read lips at any distance you can see a face clearly. Add a **Specialization Die** when actively searching. *(Hardened optics or trained eyes — the effect is the same. The fantasy Eagle Eye, ported.)*

> **Any-World Survival** — *Outrider · WIS 13; requires Tracker* · **20** XP ⚑
> **Trigger:** sustaining yourself and companions in **any** natural environment — a planet, a habitat, a derelict.
> **Effect (Permission):** you can feed, water, air, and shelter **yourself and up to four companions indefinitely** in any survivable environment — routine survival simply isn't in question for your group. *(⚑ The fantasy Wilderness Craft, with "natural environment" widened to any world, habitat, or derelict — the one real rules tweak is scope, not mechanics. A clean Permission: turns routine survival rolls off for the group.)*

> **Frontier Contacts** — *Outrider · CHA 13; requires any three other Outrider feats* · **20** XP *(shared with the Infiltrator — see below)*
> **Trigger (active — costs 1 Action Die of a fresh session's pool, or GM discretion between adventures):** you consult your contacts about a region you've previously operated in.
> **Effect:** ask the GM **one question** about the location, movements, or activities of any person or group in that region; the GM answers honestly with the best information your network could realistically have. *(Smugglers, port-rats, old wingmates. The fantasy Shadow Network, reskinned; a depth-gated capstone.)*

> **Quiet Kill** — *Outrider or Infiltrator* · **20** XP · **(new)**
> **Trigger:** you drop a foe to 0 HP with a **melee** attack while **Hidden**.
> **Effect (Permission):** you **remain Hidden** — the body falls and nobody knows where you are. *(The core rule ends Hidden when you attack; this is the stealth calling's permission to break it. Pairs with Loud Weapons: in a galaxy where the gun announces you, the blade is the stealth weapon. This feat is genuinely new to the S&S layer — it has no fantasy original.)*

---

### Gateway: Mind Mage *(Adept reskin — psi)*

*You have learned to reach past the ordinary and shape force by will and study. Where others pull a trigger, you turn your mind on the world — a bolt of telekinetic force, a wave of neural static, a barrier of raw thought. In this galaxy your art is rare, and the one ranged weapon no hull fears.*

Psi in this setting works like the Adept's magic: **powers are feats** — fast, bounded, used at scene-speed, bought with XP, resolved on the five-outcome ladder. The Mind Mage is subject to **the Psi Exception** (II-1): ablative armour does nothing against psi, psi never breaches a hull, and psi is silent to everyone but its target.

> **Mind Mage (gateway feat)** — *Transformative Moment: a mind genuinely opened to psionics — a latent talent triggered, a brutal training regime, a bargain with something that reached back* · **30** XP
> **Benefit (always on):** You can **work psi at all** — the base permission psionics requires; without this gateway a character cannot take psi-feats. **The Mind Mage's casting stat is Intelligence** — its Psi roll-type is `1d20 + int`. ⚑ *(**Resolved, v0.50:** the draft left the casting stat open between INT (study) and WIS (intuition). It is now fixed at **INT** — psicraft in this setting is a studied discipline, worked through the same quantum-entanglement physics as the gates and the Martian network, not raw intuition.)* In addition, once per turn, when you spend an Action Die to boost a **Psi roll**, treat that die as if you rolled at least a **4**. *(The fantasy Adept benefit, re-pointed to psi: a signature permission + the boost-floor on casting.)*
> **Gateway HP bonus:** +2 (fragile — Mind Mages win by not being hit, not by enduring blows).
> **Save profile:** **Clear Mind +3, See Through +3, Iron Will +1, Endure −3**; Stand Firm / Evade / Be Brave at 0 (a disciplined mind and clear sight; a frail body).

### Psi powers and trappings

A Mind Mage's offensive powers are defined by their **mechanical shape**, not a fixed effect. The player chooses the power's **trapping** — its psionic discipline and sensory form — **when the feat is bought** (define it narrowly at purchase), and that trapping is fixed for that purchase. A telekinetic **Psi Bolt** and a pyrokinetic **Psi Bolt** are *different powers*: to have both, buy Psi Bolt twice, once per trapping. This is breadth (a new option and a new rider each time), never a bigger number.

**The trapping suggests the rider.** On a **Decisive or Supreme** use, a power's Follow-Up may impose a State that flows from its trapping (GM-approved, from the standard menu):

| Psi trapping | Suggested Decisive/Supreme rider |
|---|---|
| Telekinetic | **Prone** (hurled off their feet) |
| Pyrokinetic | **−3 "burning"** (Modifier) or ongoing damage |
| Cryokinetic | **Slow** (Permission) |
| Neural static | briefly **Stunned** *(strong — GM gates tightly)* |
| Entropic | **−3 "withered"** (Modifier) |
| Photonic | briefly **Blind** |

The rider fires only as the Decisive/Supreme **Follow-Up**. Trappings are otherwise pure fiction.

**Opens the following psi-feats:**

> **Psi Bolt** — *Mind Mage · INT 13 · choose a trapping at purchase; may be taken again with a different trapping* · **20** XP
> **Trigger:** you use it against a single target in range (a ranged psi attack).
> **Effect:** attack **1d20 + int + a Specialization Die**; on a hit, **d8 + int** damage, **Precision d8** on a Decisive/Supreme. Range ~15 units. A Decisive/Supreme Follow-Up may impose the trapping's rider State (see table). **Subject to the Psi Exception** — not reduced by ablative armour, never triggers a Hull Breach, silent to all but the target. *(A self-contained psionic "weapon": the feat grants the attack, the damage, and the trained die in one package. The fantasy Bolt, reskinned to psi.)*

> **Psi Wave** — *Mind Mage · INT 14; requires Psi Bolt · choose a trapping at purchase; may be retaken with a different trapping* · **20** XP
> **Trigger:** you use it against an area (a burst ~3 units across, or a cone) within range.
> **Effect:** every actor in the area makes an **Evade** Save (1d20 + dex + their gateway value vs. your total). On a failure: **d6 + int** damage. On your **Decisive/Supreme** use, those who failed also suffer the trapping's rider State. Subject to the Psi Exception. *(Area psi resolves as your total vs. their Evade Save — a contest. Lower per-target damage than Psi Bolt because it hits many; the Precision Die does not apply to area powers. The fantasy Blast, reskinned.)*

> **Kinetic Barrier** — *Mind Mage · INT 13* · **20** XP
> **Trigger (active — costs 1 Action Die):** as a reaction to an incoming attack or harmful effect against you or an ally in reach.
> **Effect (Modifier):** conjure a shield of mind-force — impose a **−3 (Solid)** hindrance on the attacker's roll, or grant **+3** to an ally's Save against the effect. *(A Mind Mage's defensive option, so the gateway isn't purely offense. Reaction-priced. The fantasy Ward, reskinned.)*

> **Knack** — *Mind Mage · INT 11* · **20** XP
> **Trigger:** minor psionic effects at will — nudge a small object, spark a static charge, flick a switch across the room, send a wordless impression, steady a shaking hand.
> **Effect (Permission):** you can produce small, non-combat psi effects appropriate to your discipline, no roll needed when there are no stakes; a contested or risky use rolls **1d20 + int**. *(The everyday telekinetic utility that makes a Mind Mage feel psionic out of combat. The fantasy Cantrip, reskinned.)*

*Setting note (NSMD): psicraft works through quantum entanglement — the same physics as the gates and the Martian network.*

---

### Gateway: Shieldbearer *(Guardian reskin)*

*You put yourself between danger and the people who need protecting. In a galaxy of blaster fire you carry the energy shield and the riot plate, you hold the breach, and you are the reason the boarding party survives.*

> **Shieldbearer (gateway feat)** — *Transformative Moment: a moment that made protecting others your purpose* · **30** XP
> **Benefit (always on):** **Interpose** — once per round, when an ally within your reach is hit by an attack, you may **react** (spend **1 Action Die**) to take the hit in their place. You **brace** against the blow: **reduce the damage you take by that Action Die's roll + your Constitution bonus** (the Follow-Up, if any, still lands on you). You may pour in **additional Action Dice to brace harder** — each adds its own d6 to the reduction — but **the Constitution bonus applies once**, however many dice you spend. In addition, once per turn, when you spend an Action Die to boost a **Stand Firm** Save roll, treat that die as if you rolled at least a **4**. *(The fantasy Guardian benefit, unchanged — the brace routes survivability through con.)*
> **Gateway HP bonus:** +6 (hardy — Shieldbearers are built to absorb what's meant for others).
> **Save profile:** **Stand Firm +3, Endure +3, Iron Will +1, Evade −3**; Clear Mind / See Through / Be Brave at 0 (an immovable bulwark — resolute of will, but cannot dodge).

**Opens the following cluster feats:**

> **Shield Wall** — *Shieldbearer; requires a shield equipped (energy or riot shield — a key role vs. blaster fire)* · **20** XP
> **Trigger:** enemies attacking allies adjacent to you, while you wield a shield.
> **Effect (Modifier):** adjacent enemies attacking your allies suffer **−3** (a Solid hindrance); adjacent allies gain **+3** to resist area effects. *(Plant the shield and anchor the line. The fantasy Shield Wall — mechanically identical; the shield is now energy or riot plate.)*

> **Draw Fire** — *Shieldbearer* · **20** XP *(shared with the Corsair — see below)*
> **Trigger (active — costs 1 Action Die):** an enemy that can see and hear you.
> **Effect:** make a **contest** — your Presence/Persuasion vs. the target's **Be Brave** Save (you goad its nerve and pride, or simply make yourself the obvious threat). On a win, the enemy must direct its **next action at you** rather than your allies; on a **Decisive** win, it cannot ignore you for a second round. *(Make yourself the target so your team isn't. The fantasy Taunt, reskinned — the resist is Be Brave; a GM may call for Iron Will if it reads as outright compulsion.)*

> **Anchored** — *Shieldbearer · CON 13; requires a Trained Save (Stand Firm) or Braced* · **20** XP
> **Trigger:** an enemy tries to push, trip, knock down, or reposition you (a Universal Maneuver against you).
> **Effect (Permission + Modifier):** you **cannot be moved against your will** by physical force while conscious; forced-movement maneuvers against you suffer **−5** (a Major hindrance). *(Mag-boots, sheer mass, trained footing — you do not move. The fantasy Bulwark, reskinned. Note the prerequisite references **Braced** (the Blademaster's Stand Firm feat) in place of the fantasy Steel Discipline.)*

> **Get Down!** — *Shieldbearer; requires a Perception feat or Outrider/Blademaster cross-training* · **20** XP
> **Trigger:** interposing (your gateway benefit), and warning an ally of danger.
> **Effect:** you may **interpose for allies within a few units**, not just adjacent ones. Additionally (active — costs **1 Action Die**): shout a warning that grants one ally a **free Evade** Save against an effect they'd otherwise have no chance to avoid. *(Extends the interpose range; the warning is the fantasy Guardian's Reach warning.)*

> **Payback** — *Shieldbearer; requires Shield Wall or a Blademaster weapon feat* · **20** XP
> **Trigger:** you take a hit while interposing for an ally (your gateway benefit).
> **Effect:** your **next melee attack against that attacker** gains a **Specialization Die** — the fury of the protector. *(The fantasy Retribution, reskinned: a new conditional trigger, a die on the counter-swing.)*

> **Still Standing** — *Shieldbearer · CON 14; requires Anchored (which already carries the Trained Save gate)* · **20** XP
> **Trigger (active — costs 1 Action Die):** the moment you would be reduced to 0 HP (defeated).
> **Effect:** spend **1 Action Die** to instead drop to **1 HP** and remain standing, with one action left before defeat. *(The Shieldbearer's defeat-defiance, fires before the 0-HP Defeat Options — parallel to the Blademaster's Not Today. The fantasy Unbreakable, reskinned.)*

> **Rally Point** — *Shieldbearer; requires any three other Shieldbearer feats* · **20** XP
> **Trigger:** allies within your reach, while you are conscious and not defeated.
> **Effect:** allies within reach add a **Specialization Die to their Save rolls** — your steadying presence. **You train the feat, not the roll** — Depth Training raises the die you lend, so a d8/d10 Rally Point hands allies a bigger die; deepening your steadying presence is training your own capability, even though the die lands on their sheets. *(The fantasy Iron Aegis, reskinned — a depth-gated capstone. Its Depth-Training eligibility is the ruling that settled "train the feat, not the roll": a die granted to allies is still your trained feat.)*

---

### Gateway: Envoy *(Face reskin)*

*People are your instrument. You read them, move them, charm them, deceive them, and inspire them — across species lines, comm channels, and the floor of a frontier parley. You are rarely the most dangerous person in a firefight. You are frequently the most dangerous person on the station.*

> **Envoy (gateway feat)** — *Transformative Moment: a life that taught you to read and move people* · **30** XP
> **Benefit (always on):** you always **read the emotional state and immediate wants** of anyone you speak with — not their secrets, but their mood and motive right now (a GM-narration benefit). In addition, once per turn, when you spend an Action Die to boost a **social roll** (Persuasion, Presence, or Deception — all Charisma), treat that die as if you rolled at least a **4**. *(The fantasy Face benefit, unchanged.)*
> **Gateway HP bonus:** +2 (fragile — the Envoy wins at the table, not in the melee).
> **Save profile:** **Iron Will +3, Be Brave +3, See Through +1, Endure −3**; Stand Firm / Evade / Clear Mind at 0 (iron-willed, unshakeable, and perceptive; no fighter's constitution).
>
> *Envoy is the generic social-operator gateway. Specific identities — **Trader, Officer, Spy, Diplomat** — are flavours of it, stamped on via the optional cultural/profession layer (a curated menu plus a signature or two), the same way Merchant/Noble flavour the fantasy Face.*

**Opens the following cluster feats:**

> **Silver Tongue** — *Envoy · CHA 13* · **20** XP
> **Trigger:** a Persuasion roll where you're working someone around to your view.
> **Effect:** add a **Specialization Die** to the Persuasion roll; on a success the target believes the conclusion is **their own idea** (they don't realise they were persuaded). *(Ported from the fantasy Face verbatim — the name carries across settings cleanly.)*

> **Read the Room** — *Envoy; requires a Perception or Insight feat* · **20** XP
> **Trigger:** entering a social situation.
> **Effect (GM narration):** the GM tells you **who holds real power, who is most persuadable, and the underlying tension** in the room — no roll. *(Pure GM-narration, ported verbatim.)*

> **False Credentials** — *Envoy · CHA 14; requires Silver Tongue* · **20** XP
> **Trigger:** maintaining a false identity.
> **Effect (Permission):** you can convincingly inhabit an assumed identity — forged rank, a stolen clearance, a borrowed name; holding the imposture needs **no roll** under normal circumstances. Only careful investigation or confrontation by someone who knows your true face forces a **contest**. *(The fantasy Impostor, reskinned to credentials and clearances. A Permission — routine deception simply works.)*

> **Contacts in Port** — *Envoy; requires Connections in your fiction* · **20** XP
> **Trigger (active — costs 1 Action Die, or GM discretion between scenes):** in any settlement, station, or port of moderate size or larger.
> **Effect:** you **know someone useful here** — invoke a Connection; work with the GM to establish who they are and what they offer. *(The fantasy The Right People, reskinned to the spacer's network.)*

> **Rattled** — *Envoy · CHA 13; requires an Insight feat* · **20** XP
> **Trigger (active — your Action):** a target who can hear and understand you.
> **Effect:** make a **contest** — your Persuasion/Presence vs. the target's **Be Brave** Save (its composure under needling). On a win, the target suffers **−3** on its next action (rattled); on a **Decisive** win, **−5** and it cannot simply ignore you. *(Social combat on the same contest + ladder machinery as a shove. Ported from the fantasy Face verbatim — a flat social-attack contest, no Specialization Die, so it is **not** a Depth-Training feat; it stays as it is.)*

> **Broadcast** — *Envoy; requires Rattled and a Presence feat* · **20** XP
> **Trigger:** addressing a group rather than an individual — a crowd, a comms channel, a whole deck on open hail.
> **Effect:** your social rolls affect the **whole group** rather than one target — a successful roll shifts the emotional temperature of the entire room or audience. *(The fantasy Crowd Control, reskinned: the "group" can now be a comms channel. A scope-widening, like Psi Wave to Psi Bolt; the single-target intensity doesn't apply.)*

> **The Long Con** — *Envoy; requires any three other Envoy feats* · **20** XP
> **Trigger:** running an extended deception over days or weeks.
> **Effect:** a long con is an **extended task** (GM sets the DC and the successes needed; interval in days). A single failure doesn't blow your cover — it costs time and forces adjustment; only a **decisive failure** (miss by 10+) exposes you. *(Ported verbatim; a depth-gated capstone, three other Envoy feats.)*

---

### Gateway: Void Disciple *(Monk reskin)*

*You have made your own body the instrument — disciplined, swift, and precise where others are armoured and slow. You strike with hand and foot, flow around the blow, bat a blaster bolt out of the air, and keep a still mind in hard vacuum and hard violence alike. The weapon is you.*

> **Void Disciple (gateway feat)** — *Transformative Moment: a discipline of body and will genuinely taken up — an order, a master, a hard-won inner order* · **30** XP
> **Benefit (always on):** your **unarmed strikes are a trained weapon** (damage d4, and you may take weapon feats for them), **and** you treat your unarmed strike as a **finesse** weapon (it may use **dex** for its attack and damage). In addition, once per turn, when you spend an Action Die to boost an **unarmed strike** *or* an **Evade** Save, treat that die as if you rolled at least a **4**. *(The fantasy Monk benefit, unchanged — the dex-finesse grant makes a Void Disciple a dex/wis build, pairing with Unarmored Defense (wis) for the untouchable-martial-artist fantasy.)*
> **Gateway HP bonus:** +4 (mid — a Void Disciple avoids the blow rather than soaking it).
> **Save profile:** **Clear Mind +3, Evade +3, Iron Will +1, Stand Firm −3**; Endure / See Through / Be Brave at 0 (a still, disciplined mind and a body that flows around danger — but slight of frame and easily moved). *(AC: the Void Disciple's home is **Unarmored Defense (wis)**.)*

**Opens the following cluster feats:**

> **Flurry** — *Void Disciple; requires Weapon Specialist (unarmed) or the Void Disciple benefit* · **20** XP
> **Trigger (active — costs 1 Action Die):** your Action, making unarmed strikes.
> **Effect:** spend **1 Action Die** to make a **second unarmed strike** this Action against the same or a different target in reach — the signature rain of blows. Each strike is resolved normally (its own roll, its own tier). *(A new option, not a bigger number. Ported from the fantasy Monk verbatim; note the prerequisite names **Weapon Specialist**, the S&S weapon feat.)*

> **Still Mind** — *Void Disciple; requires a Trained Save (Clear Mind) or Iron Will* · **20** XP
> **Trigger:** an effect that would scramble your thoughts, compel you, or break your focus (a Clear Mind or Iron Will Save).
> **Effect:** add a **Specialization Die** to that Save (this feat counts as training whichever of Clear Mind / Iron Will the fiction calls for), and on a **Decisive** resist the effect **ends immediately** rather than lingering. **You train the feat, not the roll** — Depth Training raises this one die wherever it fires, whether the Save the fiction calls for is Clear Mind or Iron Will. *(The ascetic's calm as mechanics. Ported from the fantasy Monk; a conditional die plus an end-condition grace, no flat height.)*

> **Deflect** — *Void Disciple · DEX 13; requires a Trained Save (Evade) or the Void Disciple benefit* · **20** XP
> **Trigger (active — costs 1 Action Die):** as a reaction to an incoming ranged or melee attack you can see.
> **Effect (Permission + Modifier):** you slap, catch, or ride the blow aside — add a **Specialization Die** to an **Evade** Save against that attack, and on a **Decisive** deflection of a *ranged* attack you may **bat a blaster bolt aside barehanded**, or **catch a thrown grenade and return it** this turn. *(The fantasy Deflect, reskinned to the blaster galaxy — the Decisive-catch now bats bolts and returns grenades. Reaction-priced; the catch-and-return is an earned Permission.)*

> **Zero-G Step** — *Void Disciple · DEX 14* · **20** XP
> **Trigger:** moving in or through a fight — including in zero-g.
> **Effect (Permission):** you **ignore Zone-of-Control reactions** when you leave an enemy's reach (you flow out untouched), you may move across difficult footing, up short walls, or along a narrow ledge without a check under normal circumstances, **and** you move freely in zero-g where others flounder. *(The fantasy Step of the Wind, reskinned — the one addition is free zero-g movement, which costs no extra rules, just fiction. The mobile-skirmisher permission.)*

> **Nerve Strike** — *Void Disciple · WIS 13; requires Flurry* · **20** XP
> **Trigger:** a **Decisive or Supreme** unarmed strike.
> **Effect:** the hit's **Follow-Up** may impose **Stunned** (lose the next Action) *or* a **−3 "staggered"** Modifier — a precise blow to a nerve or breath. On a Supreme, the Follow-Up comes in addition to the Precision Die. *(The fantasy Stunning Strike, reskinned. Stunned is strong, so it is gated behind a Decisive and a prior feat.)*

> **Centering** — *Void Disciple; requires any three other Void Disciple feats* · **20** XP
> **Trigger (active — costs 1 Action Die):** once per combat, as you center yourself.
> **Effect:** spend **1 Action Die** to **end one State afflicting you** (Modifier or Permission lever, your choice if several apply) and **heal that die's roll** in HP — a breath that restores body and focus at once. *(The fantasy Perfect Self, reskinned. Depth-gated (three Void Disciple feats) and twice-limited (die + once-per-combat), like Combat Stim.)*

---

### Gateway: Infiltrator *(Rogue reskin)*

*Locks, pockets, vents, and throats — you work the angles others don't see. You get in where you shouldn't be, bypass what's meant to stop you, put a blade exactly where it ends the fight, and are three decks away before the alarm clears. Where the Outrider owns the wild worlds, you own the station and the mark.*

> **Infiltrator (gateway feat)** — *Transformative Moment: a life that taught you to work the angles — the undercity, a crew, a hard apprenticeship in other people's property* · **30** XP
> **Benefit (always on):** you are a **professional** at larceny's crafts — bypassing locks and alarms, lifting and planting, and casing a mark are things you simply *can do* without an amateur's fumbling (routine, no-stakes versions need no roll; a stakes version rolls normally with your training behind it). In addition, once per turn, when you spend an Action Die to boost a **Stealth roll or a precision-strike attack** (your sneak attack — see *Opening Strike*), treat that die as if you rolled at least a **4**. *(The fantasy Rogue benefit, unchanged. The Infiltrator overlaps the Outrider on Stealth by design, but its solo zone is the urban/larceny/precision-kill space the Outrider never touches.)*
> **Gateway HP bonus:** +4 (mid — an Infiltrator lives by not being where the blow lands).
> **Save profile:** **Evade +3, See Through +3, Be Brave +1, Stand Firm −3**; Endure / Clear Mind / Iron Will at 0 (quick, perceptive, and hard to rattle — but slight, and easily grabbed by main force). *(AC: the Infiltrator's home is **Unarmored Defense (cha)**.)*

**Opens the following cluster feats:**

> **Opening Strike** — *Infiltrator · DEX 13* · **20** XP *(the Infiltrator's precision-strike feat — its signature)*
> **Trigger:** attacking a foe who is **unaware of you, flanked, or otherwise off-guard** (the GM confirms the opening).
> **Effect:** add a **Specialization Die** to that attack, **and** that weapon's **Precision Die is treated as one size larger** on a Decisive/Supreme (a placed strike finds the vital spot). *(The Infiltrator's answer to Weapon Specialist, keyed to *opportunity* not weapon type — you are a better opportunist, not a better swordsman. The Precision-Die upsize is a legal Decisive/Supreme reward boost, not flat offense. The fantasy Opening Strike, ported verbatim.)*

> **Evasion** — *Infiltrator · DEX 14; requires a Trained Save (Evade) or the Infiltrator benefit* · **20** XP
> **Trigger:** an area effect you resist with an **Evade** Save (a blast, a grenade, a vented plasma line).
> **Effect:** add a **Specialization Die** to the Evade Save, and on a **Decisive** evade you take **no effect at all** (not even the reduced/partial result) — you're simply not there when it lands. *(The iconic "nimbly dodge out of the way." Ported from the fantasy Rogue; pairs with Psi Wave and any area feat.)*

> **Vent Crawler** — *Infiltrator · DEX 13* · **20** XP
> **Trigger:** climbing, balancing, squeezing, tumbling, or otherwise moving your body through an awkward space — a ventilation shaft, a maintenance crawlway, a sheer hull.
> **Effect (Permission + Modifier):** add a **Specialization Die** to such rolls, and you may **move at normal speed while climbing or balancing** (no halving, no separate check under normal conditions). *(The fantasy Second-Story Work, reskinned to the station's guts — gets the Infiltrator through the vent and into the room.)*

> **Lift** — *Infiltrator · DEX 14; requires the Infiltrator benefit* · **20** XP
> **Trigger (active — costs 1 Action Die in a tense moment, or no cost when unobserved and unhurried):** lifting an item, planting one, or palming something off a person or place — a wallet, a keycard, a data chip.
> **Effect:** you take or plant the object with **no roll** when unobserved; under pressure (mid-conversation, in a crowd, while watched) spend **1 Action Die** and make a **contest** — your sleight vs. the mark's **See Through** (Perception). On a loss, you simply didn't get it this time — exposure only on a **decisive** failure. *(The fantasy Cutpurse, reskinned — now lifts keycards and data chips. Routine larceny simply works; the pressure version is a gated contest.)*

> **Security Bypass** — *Infiltrator · INT 13* · **20** XP ⚑
> **Trigger:** detecting, disarming, or building a trap, lock, alarm, or sensor — **mechanical *or* electronic**.
> **Effect (Permission + Modifier):** you **automatically notice** traps, locks, alarms, and sensors in anything you examine (the GM tells you they're there — a passive Permission), add a **Specialization Die** to bypass/disarm/pick rolls, and can **jury-rig a simple trap, alarm, or lockout** from materials at hand. *(⚑ The fantasy Trapsmith, with scope widened to electronic security as well as mechanical — the one real rules tweak. A passive-detection permission plus the die on the fiddly work.)*

> **Ghost Protocol** — *Infiltrator* · **20** XP *(shared library feat — full text under the Outrider, above)*
> *The Infiltrator draws Ghost Protocol (become Hidden in plain sight at the cost of an Action Die) from the shared library — the crowd and the alley are the Infiltrator's cover as the dark between stars is the Outrider's. Requires Silent Running or the Infiltrator benefit as the GM sees fit. See the Outrider entry for the full feat.*

> **Frontier Contacts** — *Infiltrator* · **20** XP *(shared library feat — full text under the Outrider, above)*
> *The Infiltrator draws the same contacts capstone the Outrider offers — criminal informants and dock-rats rather than wilderness scouts; the trapping differs, the feat is one. Requires any three other Infiltrator feats. See the Outrider entry for the full feat.*

> **Quiet Kill** — *Infiltrator or Outrider* · **20** XP · **(new)** *(full text under the Outrider, above)*
> *The blade-in-the-dark feat: drop a Hidden-melee kill and stay Hidden. The Infiltrator's bread and butter in a galaxy where the gun announces you. See the Outrider entry for the full feat.*

---

### Gateway: Corsair *(Swashbuckler reskin)*

*Flair is a weapon. You fight with a grin and a quip, a blade in one hand and a pistol in the other, and you win because you are faster, bolder, and far more charming than the brute across the deck. You are not the strongest fighter aboard — you are the one everyone is watching, and the one still standing.*

> **Corsair (gateway feat)** — *Transformative Moment: a life that fused the blade with bravado — a duelist's school, a pirate deck, a reputation earned at sword's point* · **30** XP
> **Benefit (always on):** your **finesse weapons** (blade, short sword, dagger, and their kin) are an extension of your charm — you may use **dex** for their attack and damage, **and** once per turn you may add your **Charisma** bonus to the Precision-Die *damage* of a Decisive/Supreme finesse hit (*not* to the attack roll). In addition, once per turn, when you spend an Action Die to boost a **finesse attack** *or* a **Presence/Persuasion roll made mid-action**, treat that die as if you rolled at least a **4**. *(The fantasy Swashbuckler benefit, unchanged — cha-to-Precision-damage is on the reward die only, never the attack roll, so it is not offensive height.)*
> **Gateway HP bonus:** +4 (mid — a Corsair wins by not being hit and by sheer refusal to lose).
> **Save profile:** **Evade +3, Be Brave +3, Iron Will +1, Endure −3**; Stand Firm / Clear Mind / See Through at 0 (nimble and utterly unshakeable of nerve — but no fighter's constitution). *(AC: the Corsair's home is **Unarmored Defense (cha)**.)*

**Opens the following cluster feats:**

> **Riposte** — *Corsair · DEX 13* · **20** XP
> **Trigger (active — costs 1 Action Die):** as a reaction, when a melee attacker **misses you** (or you turn their blow aside).
> **Effect:** make a **free Follow-Up attack** against that attacker — the counter that punishes a wasted swing. On a **Decisive** riposte, the foe is also **−3** on its next attack. *(The duelist's signature, on the reaction economy. Ported from the fantasy Swashbuckler verbatim. Pairs naturally with high AC: the more they miss, the more you riposte.)*

> **Panache** — *Corsair · CHA 14* · **20** XP
> **Trigger (active — costs 1 Action Die):** a flourish mid-combat — a vault off a crate, a swing from a cargo chain, a mocking bow — anything that makes the fight a performance.
> **Effect:** make a **Presence contest** vs. the nearest foe's **Be Brave** Save; on a win you gain a **Specialization Die on your next action this turn** and may reposition freely without provoking. On a **Decisive**, a watching foe is **Rattled (−3)** by your audacity. *(The "style as advantage" feat. Ported from the fantasy Swashbuckler — note this grants a Specialization Die on your *next action*, so Depth Training *can* raise it; it is the self-buff flavour of the social contest, distinct from the flat social-attack feats (Rattled/Draw Fire), which grant no die.)*

> **Deck Dancer** — *Corsair · DEX 13* · **20** XP
> **Trigger:** moving in a fight, and leaving an enemy's reach.
> **Effect (Permission):** you **ignore Zone-of-Control reactions** (you dance out untouched) and may **move a short extra distance** as part of any attack (lunge in, strike, dance back). *(The mobility that keeps a fragile duelist alive. The fantasy Nimble Footwork, reskinned.)*

> **Dueling Focus** — *Corsair · DEX 14; requires a finesse weapon feat* · **20** XP ⚑
> **Trigger:** fighting a **single** foe you have engaged, one-on-one, with no other enemy in your reach.
> **Effect:** add a **Specialization Die** to your finesse attacks against that foe — the duelist's total focus on one opponent. The die lapses the moment a second enemy engages you. ⚑ **Sidearms count as finesse** for this feat and the Corsair's benefit (blade in one hand, pistol in the other). *(The Corsair's Weapon-Specialist-equivalent, keyed to the *duel* rather than the weapon type. The one real rules tweak: the Corsair may treat a sidearm as a finesse weapon. The fantasy Dueling Focus otherwise unchanged.)*

> **Draw Fire** — *Corsair* · **20** XP *(shared library feat — full text under the Shieldbearer, above)*
> *The Corsair draws the Shieldbearer's Draw Fire from the shared library — the mocking challenge that pulls a foe onto your blade. Fits the bravado identity exactly (the resist is Be Brave, the Corsair's +3 strength to deliver it). See the Shieldbearer entry for the full feat.*

> **Daring** — *Corsair; requires any three other Corsair feats* · **20** XP
> **Trigger (active — costs 1 Action Die):** once per combat, when you attempt something gloriously reckless the situation says shouldn't work.
> **Effect:** spend **1 Action Die** and the **boost-floor on that roll rises to 6** (the maximum — fortune favors the bold), and if the attempt lands Decisive, gain **1 Action Die back**. *(The capstone that makes the Corsair's arc pay off. The floor-to-6 is consistency, not height — the ceiling is unchanged, the worst case erased for one bold roll. Twice-limited and depth-gated. The fantasy Daring, ported verbatim.)*

---

### Gateway: Reaver *(Barbarian reskin)*

*You carry a fury that no amount of civilization or training ever managed to file down — and in this galaxy a combat-hormone gland feeds it. When the fight turns real you stop thinking and start *being* — a force of raw muscle and refusal that keeps swinging long after a sensible person would fall.*

> **Reaver (gateway feat)** — *Transformative Moment: a fury genuinely owned — a hard world, a berserker tradition, a gland that once saved your life and never fully switched off* · **30** XP
> **Benefit (always on):** **Rage** *(a combat-hormone gland — bio-enhancement as the fury's source)*. As your Action (or a reaction when you are struck), you may enter a rage, taking on the **ENRAGED ANIMAL** State (below). While raging, once per turn when you spend an Action Die to boost a **melee attack**, a **Stand Firm** Save, or an **Endure** Save, treat that die as if you rolled at least a **4**. *(The fantasy Barbarian benefit, unchanged in mechanics — only the fury's source (a gland, not mysticism) is reskinned. Routes survivability through con.)*
> **Gateway HP bonus:** +6 (hardy — the Reaver is built to keep standing).
> **Save profile:** **Endure +3, Stand Firm +3, Be Brave +1, Clear Mind −3**; Evade / See Through / Iron Will at 0 (immensely tough and immovable and afraid of nothing — but a simple, hot-blooded mind that confusion and trickery turn against itself). *(AC: the Reaver's home is **Unarmored Defense (con)**.)*

> **The ENRAGED ANIMAL State** *(Permission + Modifier — the State the Reaver imposes on themselves by raging)*
> **While Enraged:**
> - **The fury (up):** your gateway boost-floor is active — floor-of-4 on melee attacks, Stand Firm, and Endure; you are a reliable, relentless force.
> - **The beast (down — this is the cost):** you **cannot use psi, cannot take fiddly/clever actions** (no security-bypass, no careful social maneuvering, no concentration tasks), and **cannot spend Action Dice on anything but melee attacks and physical (Stand Firm / Endure) Saves**. You **must move toward and attack the nearest viable threat** each turn if you are able; the animal charges.
> - **Ends when:** there is no enemy you can reach or sense, **or** the fight ends, **or** you spend your Action to **master yourself** (succeed on a **Clear Mind** or **Be Brave** check vs. a Moderate DC — fittingly hard, given the −3). *(The Two-Lever model pointed inward: raw reliability bought with the loss of your head. Makes the Clear Mind −3 *matter*. The fantasy ENRAGED ANIMAL, unchanged but for "cannot cast" → "cannot use psi.")*

**Opens the following cluster feats:**

> **Reckless Assault** — *Reaver · STR 13* · **20** XP
> **Trigger:** attacking in melee while **Enraged**, when you choose to abandon all defense.
> **Effect (Permission + Modifier):** add a **Specialization Die** to the melee attack, **but** until your next turn attackers gain **+3** against you. *(An option with a cost, not free height. Only available while raging. Ported from the fantasy Barbarian verbatim.)*

> **Thick Hide** — *Reaver · CON 14; requires a Trained Save (Endure) or the Reaver benefit* · **20** XP
> **Trigger:** taking physical damage while Enraged.
> **Effect (Modifier):** while raging, you **reduce incoming physical damage by a flat amount equal to your con bonus** (the beast simply does not feel it the way others do). *(Damage reduction, not AC — routed through con, bounded by the con bonus, gated to the rage. Ported verbatim. Note: this is the same chassis the **Ablative** armour property uses — flat DR on a damage type.)*

> **Intimidating Presence** — *Reaver · CHA 13* · **20** XP
> **Trigger (active — your Action, or a reaction when you drop a foe):** a foe who can see you, while you are visibly ferocious (Enraged, bloodied, or mid-slaughter).
> **Effect:** make a **Presence contest** vs. the target's **Be Brave** Save; on a win it is **Rattled (−3)**, on a **Decisive** it is **Frightened** (Permission — cannot willingly approach you) for a round. *(The Reaver's one social lever — raw terror, not persuasion. A flat social-attack contest, no Specialization Die, so it is **not** a Depth-Training feat; it stays as it is. Ported from the fantasy Barbarian verbatim.)*

> **Unstoppable** — *Reaver · CON 14; requires Thick Hide* · **20** XP
> **Trigger (active — costs 1 Action Die):** the moment you would be reduced to **0 HP (defeated)** while Enraged.
> **Effect:** spend **1 Action Die** to instead remain standing at **1 HP** with one action left before defeat — the rage simply won't let the body quit yet. *(The Reaver's defeat-defiance, parallel to the Blademaster's Not Today and the Shieldbearer's Still Standing — fires before the 0-HP Defeat Options. Gated to the rage. Ported verbatim.)*

> **Predator Senses** — *Reaver · WIS 13* · **20** XP
> **Trigger:** awareness of danger, ambush, and the hunt.
> **Effect (Permission + Modifier):** you **cannot be surprised**, and you add a **Specialization Die** to Perception rolls that turn on sensing a threat, a predator, or a lie of the body (not the word). *(The wild instinct that keeps a Reaver alive. The fantasy Primal Senses, reskinned. Gives the Reaver a non-rage utility feat.)*

> **Titan's Fury** — *Reaver; requires any three other Reaver feats* · **20** XP
> **Trigger:** a **Decisive or Supreme** melee hit while Enraged.
> **Effect:** the hit's **Follow-Up** may impose **Prone** (bowled over by sheer force), send the foe **flying a short distance** (knockback — a Permission reposition), or impose a **−5 "crushed"** Modifier. On a Supreme, the Follow-Up comes in addition to the Precision Die. *(The capstone big-hit feat — bigger and wilder (−5, knockback) to match the fury, depth-gated behind three feats + the rage. Ported from the fantasy Barbarian verbatim.)*

---

### Universal & Devotion feats (S&S)

The universal feats from Part I apply unchanged: **Depth Training, Mastery, Deep Well, Singular Path, Trained Save, the HP feats (Dogged / Rolls With It / Unflappable / NOT IN THE FACE!), Armour Training, Unarmored Defense.** **Armour Training** in this setting covers combat and powered armour. **Devotion feats** (Part I) carry across for any setting that wants a god, an order's oath, or something that reaches back — see the open thread on a sci-fantasy home for Devotion (II-7).

---

## II-3. The Astroguard — a Flavour Layer

The **Astroguard** is an elite GFC rating, not a gateway. Like Merchant/Noble on the fantasy Face, it is a **curated menu plus signature feats** stamped onto a gateway. Earning the rating is the **Transformative Moment**. Astroguard feats that grant a Specialization Die are ordinary Specialization Feats: define them narrowly at purchase and raise them by Depth Training / Mastery like any other.

### Astroguard Aeronaut (on Outrider)
*Lone Rangers of the edge of space — flight pack, blade and blaster, enough science to stay alive, first contact and the law.*

> **Flight-Rated** *(signature)* — fly and fight in a flight pack without control rolls; **Afterburner:** spend 1 Action Die for a second Move this turn.
> **Swoop** *(DEX 13)* — Spec Die on a melee attack after flying; Decisive: Prone, or carry past without ZoC reactions.
> **Death From Above** *(req. Swoop)* — 1 Action Die: add the weapon's damage die again on a Swoop hit; Decisive also Prone.
> **High Ground** — Spec Die on ranged attacks from the air at grounded targets; ignore their partial cover.
> **Snatch** *(req. Swoop)* — carry an ally or foe aloft as part of your Move; a foe resists with **Stand Firm**.
> **Evasive Burn** — reaction, 1 Action Die: DEX contest vs. an incoming attack; win and it misses; Decisive repositions you.
> **Field Survey** *(INT 13)* — Spec Die analysing the unknown; Decisive reveals one dangerous fact.
> **First Contact** *(WIS 13)* — always convey "not a threat"; Spec Die on the first social roll with a new species.
> **Warrant** — Spec Die on Presence when invoking authority; non-lethal at no penalty; defeated foes taken alive.
> **The Badge** *(req. Warrant)* — threat-track mooks resist with **Be Brave** or hesitate (no attacks on you next turn); Decisive: surrender.
> **Edge-Runner** *(CON 13)* — sustain yourself indefinitely solo on any survivable world; act normally in low/zero-g.
> **Hot Drop** *(capstone, 3 Aeronaut feats)* — 1 Action Die: pack-drop into the zone; GM reveals greatest threat / best approach / what's hidden; can't be surprised; impact burst — nearby foes **Evade** or Prone.

### Astroguard Ground Pounder (on Blademaster)
*The ones who take it and hold it — heavy gun, heavy armour, nobody left behind.*

> **Heavy-Rated** *(signature)* — heavy weapons and powered armour without penalty (untrained: a full Action to brace a heavy weapon; powered armour leaves you Slow).
> **Suppressing Fire** *(heavy/auto weapon)* — saturate an area; foes leaving cover resist with **Be Brave** or are **Pinned** (Permission: can't leave cover this turn).
> **Kill Zone** *(req. Suppressing Fire)* — a Pinned foe who breaks cover anyway takes your attack as a free Follow-Up.
> **Dig In** — end your turn without moving: attacks against you −3 until you move.
> **Breach** *(INT 12)* — Spec Die on demolitions; Decisive: choose what breaks.
> **Breach and Clear** *(req. Breach)* — Decisive breach: foes beyond are Deafened and act after your team this round.
> **Fire Team** — your Decisive/Supreme hit: allies ignore that target's cover until end of round.
> **Covering Fire** *(req. Fire Team)* — reaction, 1 Action Die: an ally moving in the open is attacked at −3 until their move ends.
> **Ruck March** *(CON 13)* — Spec Die on **Endure** vs. exhaustion/environment; heavy loads don't Slow you.
> **Hold the Line** *(req. Trained Save (Be Brave))* — Spec Die on **Be Brave** vs. fear; Decisive lets nearby allies end the same effect.
> **Juggernaut** *(req. Armour Training)* — in powered armour, move through ZoC without reactions; shove one foe as part of your Move.
> **Nobody Gets Left Behind** *(capstone, 3 GP feats)* — 1 Action Die: carry a downed ally your full Move and still act; attacks on you −3 meanwhile.

---

## II-4. Species *(structured like a gateway, but not one)*

Sits **on top of** the profession gateway. Contains a **thematic description**, **1–2 granted traits** (free, mandatory, permission-flavoured), and a **species cluster** of feats bought at normal cost *instead of* profession feats.

**Rules (settled):**
- Species **never touches the Save profile or HP** — those belong to the gateway.
- Species is not a gateway, so it **doesn't break the Singular Path lock**; species feats count as themed only when the action fits the profession's theme.
- Species feats **don't count toward profession capstones**.
- **Mastery may apply to a species feat** *(v0.50: the old wording said "the Master Feat may apply"; with the one-ladder change, a species Specialization Feat may be the character's one d12 Mastery like any other).*
- **Appeal, not parity:** no mandatory limits to "pay for" a strength; limits appear only when the fiction produces them. Design test: *would someone at this table light up and want to play this?*
- Species traits matter most **outside** the character's specialty.
- PC origins: any the table agrees fits, each starting as an ordinary member of its kind (Pillar 1). **Origin never changes the dice.**

### Earth-born *(human)*
*Descended from the survivors of Reich's Revenge — a humanity that lost nine in ten, rebuilt from the ashes, and reached the stars within a lifetime. Stubborn, adaptable, communal.*

> **Plague-Born** *(granted)* — **Permission:** immune to all Earth-origin diseases, including Reich's Revenge. **Trigger:** an **Endure** Save vs. a disease of non-Earth origin. **Effect:** add a **Specialization Die**; on a **Decisive** resist you become permanently immune to that specific disease. *(A granted Specialization Feat — raisable by Depth Training like any other.)*

> **Community Purpose** *(granted)* — **Trigger:** when *you* roll to **aid** another character's effort. **Effect:** add a **Specialization Die** (unless another feat's die is used on this roll). Regardless of which die you use, **a failed aid still lends +1**. *(A granted Specialization Feat — raisable by Depth Training.)*

**Species cluster:**
> **Still Myself** · 20 XP — Spec Die on **Iron Will** vs. domination, possession, or being merged into a collective (gestalt, hive, psychic network).
> **Outbargained the Tarini** · 20 XP — Spec Die on commercial contests vs. aliens who assume humans are easy marks.
> **Rebuilt from Ashes** · 20 XP — Spec Die improvising repairs or survival from scavenged materials.

---

## II-5. Enhancement & Gear Principles

- **Cyberware** is mostly breadth (gear grants capabilities). Stat-boosting implants are **height via the normal catalyst door** — a six-week training camp and a six-week myomere surgery give the same result, same ~10 XP consolidation, different fiction; the catalyst sets the fiction and may shape later consequences (implants can be jammed; muscle can atrophy).
- **The setting favours bio over chrome.** Each enhancement path has a strength and a weakness:

| | Chrome | Bio | Psi |
|---|---|---|---|
| Strength | Modular, upgradeable | Private, unhackable | No gear; can't be taken |
| Weakness | Hackable, trackable | Tailored toxins | Open to other minds; burnout |
| Pressured through | Clear Mind | Endure | Iron Will |
| Undoing it | Pull it out | You can't | Dampeners, drugs, trauma |

- **Stats:** 4d6-drop-lowest + Shared Pool for every PC, whatever their origin.

---

## II-6. Threat: The Stillbloom *(introductory scenario)*

**Star Mothers (lore):** city-sized, peach-pit-like beings that wander space for millions of years, venting seeding material from their furrows. At the end of life they settle in a nutrient-rich nebula near a young blue giant and await its supernova. Young Mothers can be as small as an elephant. **Bitter almonds** are the tell. The Bloom is **pure instinct** — no plan, no mind.

**Premise:** a Reich ram vessel struck a young, elephant-sized Mother; she was hauled aboard for Accelerant research. Her Bloom quickened the crew. Survivors sealed her in the cargo bay; the Choir wanders the decks seeking her.

**Scenes:** (1) Boarding — the dead rise again; a Chorister calls in a dead voice. (2) The logs — anyone handling her tissue draws the Choir. (3) The bay — the climax.

**Endings:** burn her (the Choir collapses) · or vent her into the nebula, where instinct finishes the Work.

> **Seeded** *(State)* — **Permission:** the Choir always knows where you are. Gained vs. **Endure**. Not a disease — **Plague-Born does not apply.** End-of-scene **Endure** vs. DC 13 to shake it. In the bay, the Mother's Chorus forces **Iron Will**; failure = **Turned** (campaign Defeat Option). Ends by excision (Medicine) or burning it out (take d6).

**Bloomed** · Minion · AC 11 · HP 8 · Pool 1 · +3, d6 — *Grasp and Seed* (1 die, vs. AC: Held + **Endure** or Seeded). Rises again at end of next round unless burned, spaced, or dismembered.

**Chorister** · Standard · AC 13 · HP 20 · Pool 3 · +4, d8 — *Familiar Voice* (1 die, vs. **See Through**: you approach; Decisive: lower your weapon — mimicry, not intent). *Call the Choir* (2 dice, unchecked: a swarm reflex — all Bloomed on the deck converge).

**The Mother** · Boss · AC 14 · HP 70 · Pool 8 · +7 (or +5 for a gentler intro), tendril d10 reach
- **Recovery:** +1 die whenever a Bloomed falls aboard; bloodied → refill.
- **Spore Exhalation** — 2 dice · her d20+7 vs. each target's **Endure** (contest), area · Success: d6 + Seeded · Decisive: + coughing −3 next roll · Supreme: + Prone.
- **The Chorus** — 3 dice · vs. **Iron Will** · only Seeded characters: they're drawn toward her; failure in the bay = Turned.
- **Quicken** — 2 dice · unchecked · a corpse rises as a Bloomed.
- **Mend** — 1 die, once per scene · self · heal the die's roll.
- **Save profile:** Iron Will +3, Endure +3, Stand Firm +1, **Evade −3** (rooted in place). **No mind:** Clear Mind effects find nothing. *(Secret: entanglement psi touches the whole Choir at once.)*
- *Shelved for later:* the Still-Drilling Trooper (Elite, Ground Pounder gateway-monster).

---

## II-7. Open Threads *(carried forward from the draft — content gaps, not rules questions)*

These are new content a GM or the design team would write when the setting needs them; none blocks play or the rest of the canon layer.

- **A sci-fantasy home for Devotion feats** — an order's oath (the Astroguard oath?), or being touched by the Martian Gardeners. The Vow / Mark / Breach machinery (Part I) works as-is; what's missing is a written "god" (portfolio, virtues, crimes, feat menu).
- **Vehicle / starship rules** — would unblock a Pilot calling.
- **More species** — the Z'lari and others (the Tarini are referenced in Earth-born's cluster but not yet statted as a playable species).
- **Star Mothers Field Notes** — expand the Stillbloom lore above into a GM resource.

*(Note: the draft's open thread on the Mind Mage casting stat is **resolved** — fixed at INT, see the Mind Mage gateway above.)*

---

*KD20 Feats & Gateways — Part II (Swords & Science) — CANON v0.50. Promoted from KD20_SwordsAndScience_DRAFT v0.1: every feat written self-contained, Mind Mage casting stat fixed to INT, the whole layer brought onto the v0.49 one-ladder engine (Depth Training & Mastery; no Convergence, no standalone Master Feat). The engine is Part I's; this is content. Reskin map: Warrior→Blademaster · Scout→Outrider · Adept→Mind Mage · Guardian→Shieldbearer · Face→Envoy · Monk→Void Disciple · Rogue→Infiltrator · Swashbuckler→Corsair · Barbarian→Reaver. One genuinely new feat: Quiet Kill. ⚑ rules tweaks: Blademaster ranged option; Any-World Survival scope; Security Bypass (electronic); Dueling Focus (sidearms-as-finesse). Open threads (II-7): Devotion home, vehicles, more species, Star Mother lore.*
