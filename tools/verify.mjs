/**
 * Build-time verification for KD20.
 *
 * This is a DEVELOPMENT TOOL, not part of the shipped system. Foundry never
 * loads it (it is not listed in system.json).
 *
 * It borrows Foundry's own real DataModel and field classes from the installed
 * application, builds every KD20 data model for real, and validates the seeded
 * compendium content against those schemas. That catches typos, bad enum
 * choices and type errors before Foundry ever sees them.
 *
 * Run with:
 *   node tools/verify.mjs "E:/Foundry Virtual Tabletop/resources/app"
 */

const appPath = (process.argv[2] ?? "E:/Foundry Virtual Tabletop/resources/app").replace(/\\/g, "/");
const appUrl = p => `file:///${appPath}/${p}`;

let failures = 0;
const fail = msg => { failures++; console.log(`  FAIL    ${msg}`); };
const pass = msg => console.log(`  OK      ${msg}`);

/* -------------------------------------------- */
/*  Stand up just enough of the Foundry globals */
/* -------------------------------------------- */

// Foundry extends built-in prototypes (Array#filterJoin, String#titleCase, ...).
// Its data models rely on those, so install them before anything else.
await import(appUrl("common/primitives/_module.mjs"));

const fields = await import(appUrl("common/data/fields.mjs"));
const abstract = await import(appUrl("common/abstract/_module.mjs"));
const utils = await import(appUrl("common/utils/_module.mjs"));
const CONST = await import(appUrl("common/constants.mjs"));

globalThis.CONST = CONST;
globalThis.foundry = {
  data: { fields, validators: await import(appUrl("common/data/validators.mjs")) },
  abstract,
  utils,
  CONST
};
// Some field initialisers call the global localizer; stub it to identity.
globalThis.game = { i18n: { localize: s => s, format: s => s, has: () => false } };

/* -------------------------------------------- */
/*  Load the KD20 data models                   */
/* -------------------------------------------- */

const models = {
  character: (await import("../module/data/actor-character.mjs")).default,
  gateway: (await import("../module/data/item-gateway.mjs")).default,
  feat: (await import("../module/data/item-feat.mjs")).default,
  weapon: (await import("../module/data/item-weapon.mjs")).default,
  armour: (await import("../module/data/item-armour.mjs")).default
};

console.log("=== Schemas build and expose the expected fields ===");

/** Spec sections 2-4: the fields each model must have. */
const EXPECTED = {
  character: ["stats", "hp", "defence", "actionDice", "xp", "conditions", "biography"],
  gateway: ["description", "hpBonus", "saveProfile", "unarmoredStat", "benefit", "costXp"],
  feat: ["description", "featType", "trigger", "effect", "grantsSpecializationDie", "specDieSize", "appliesToInitiative",
    "prerequisite", "costXp", "mechanic", "deity", "vow", "dormant",
    "isActive", "cost", "rollMode", "rollStat", "amountDie", "defense", "payload", "escalation"],
  weapon: ["description", "damageDie", "precisionDie", "attackStat", "damageStat",
    "reach", "properties"],
  armour: ["description", "category", "armourBonus", "isShield", "equipped"]
};

const schemas = {};
for ( const [name, cls] of Object.entries(models) ) {
  try {
    const schema = new fields.SchemaField(cls.defineSchema());
    schemas[name] = schema;
    const actual = Object.keys(schema.fields);
    const missing = EXPECTED[name].filter(f => !actual.includes(f));
    const extra = actual.filter(f => !EXPECTED[name].includes(f));
    if ( missing.length ) fail(`${name}: missing field(s) ${missing.join(", ")}`);
    else if ( extra.length ) fail(`${name}: unexpected field(s) ${extra.join(", ")}`);
    else pass(`${name}: ${actual.join(", ")}`);
  } catch ( e ) {
    fail(`${name}: schema failed to build :: ${e.message}`);
  }
}

/* -------------------------------------------- */
/*  Defaults match the spec                     */
/* -------------------------------------------- */

console.log("\n=== Spec defaults ===");
const defaults = {};
for ( const [name, schema] of Object.entries(schemas) ) {
  defaults[name] = schema.getInitialValue({});
}

const checkDefault = (path, got, want) => {
  if ( got === want ) pass(`${path} = ${got}`);
  else fail(`${path} = ${got}, expected ${want}`);
};

checkDefault("character stats.str.score", defaults.character.stats.str.score, 10);
checkDefault("character actionDice.value", defaults.character.actionDice.value, 5);
checkDefault("character actionDice.refresh", defaults.character.actionDice.refresh, 5);
checkDefault("gateway costXp (spec 4a: 30)", defaults.gateway.costXp, 30);
checkDefault("feat costXp (spec 4b: 20)", defaults.feat.costXp, 20);
checkDefault("weapon reach (spec 4c: 1)", defaults.weapon.reach, 1);
checkDefault("weapon damageDie (legacy single die still the default)", defaults.weapon.damageDie, "d6");
checkDefault("armour starts unequipped", defaults.armour.equipped, false);
checkDefault("armour isShield", defaults.armour.isShield, false);
checkDefault("character defence keeps only misc", Object.keys(defaults.character.defence).join(","), "misc");

/* -------------------------------------------- */
/*  Seeded compendium content validates         */
/* -------------------------------------------- */

console.log("\n=== Seeded compendium content validates against the schemas ===");
const { PACK_CONTENT } = await import("../module/seed-content.mjs");

for ( const [packId, entries] of Object.entries(PACK_CONTENT) ) {
  for ( const entry of entries ) {
    const schema = schemas[entry.type];
    if ( !schema ) { fail(`${entry.name}: unknown item type "${entry.type}"`); continue; }
    try {
      // strict cleaning surfaces unknown keys; validate() surfaces bad values.
      const cleaned = schema.clean(utils.deepClone(entry.system));
      const failure = schema.validate(cleaned, { strict: true });
      if ( failure ) fail(`${entry.name} (${entry.type}): ${failure.message}`);
      else {
        // Confirm no key was silently dropped as unrecognised.
        const dropped = Object.keys(entry.system).filter(k => !(k in cleaned));
        if ( dropped.length ) fail(`${entry.name}: unknown field(s) ${dropped.join(", ")}`);
        else pass(`${packId} / ${entry.name} (${entry.type})`);
      }
    } catch ( e ) {
      fail(`${entry.name} (${entry.type}) threw :: ${e.message}`);
    }
  }
}

console.log("\n=== Seeded gateway Save profiles match KD20_Rules.md ===");
// Canon docs now live in the claude.ai Project, not the repo (docs/SYNC.md,
// 2026-12-17). Run this cross-check only when a copy of the rules is present.
const rulesUrl = new URL("../docs/KD20_Rules.md", import.meta.url);
if ( !(await import("node:fs")).existsSync(rulesUrl) ) {
  console.log("  SKIP    docs/KD20_Rules.md is not in the repo (canon lives in the Project) — cross-check skipped");
}
else {
  const fs = await import("node:fs");
  const rules = fs.readFileSync(rulesUrl, "utf8");
  // The "five built gateways' Save profiles" table (core rules v0.45). The
  // header row holds the step; each gateway row names the Save that gets it,
  // and every Save not named is 0:
  // | Gateway | +3 | +3 | +1 | **−3** |
  // | **Warrior** | Be Brave | Endure | Stand Firm | **Clear Mind** |
  const { SAVE_KEYS: keys, SAVE_LABELS } = await import("../module/config.mjs");
  const unstar = c => c.replace(/\*/g, "").replace("−", "-").trim();
  const header = rules.match(/^\| Gateway \|((?: [^|]+ \|){4})\s*$/m);
  const steps = (header?.[1] ?? "").split("|").map(unstar).filter(Boolean).map(Number);
  if ( steps.join(",") !== "3,3,1,-3" ) fail(`could not read the profile table header: ${header?.[0]}`);
  const keyOf = label => keys.find(k => SAVE_LABELS[k] === label);
  const table = {};
  for ( const m of rules.matchAll(/^\| \*\*(\w+)\*\* \|((?: [^|]+ \|){4})\s*$/gm) ) {
    const named = m[2].split("|").map(unstar).filter(Boolean).map(keyOf);
    if ( named.some(k => !k) ) continue;
    const row = Object.fromEntries(keys.map(k => [k, 0]));
    named.forEach((k, i) => { row[k] = steps[i]; });
    table[m[1]] = row;
  }
  const gateways = PACK_CONTENT["kd20.gateways"];
  if ( Object.keys(table).length !== 5 ) fail(`expected 5 profile rows in the rules doc, found ${Object.keys(table).join(", ")}`);
  for ( const g of gateways ) {
    const want = table[g.name];
    const got = g.system.saveProfile;
    if ( !want ) { fail(`${g.name}: no profile row in KD20_Rules.md`); continue; }
    const same = keys.every(k => got?.[k] === want[k]);
    same ? pass(`${g.name} profile matches the rules table`)
      : fail(`${g.name} profile ${JSON.stringify(got)} != rules ${JSON.stringify(want)}`);
    // The fixed template: two +3, one +1, one -3, three 0.
    const shape = keys.map(k => got?.[k]).sort((a, b) => a - b).join(",");
    shape === "-3,0,0,0,1,3,3" ? pass(`${g.name} profile follows the fixed template`)
      : fail(`${g.name} profile shape ${shape}`);
  }
}

/* -------------------------------------------- */
/*  Derived maths matches the spec              */
/* -------------------------------------------- */

console.log("\n=== Spec 8: Bran the Warrior, through the real model ===");
{
  const CharacterModel = models.character;
  // Build a real model instance. A fake parent supplies the Gateway item so the
  // HP bonus path is exercised exactly as it will be in Foundry.
  const bran = new CharacterModel({
    stats: { str: { score: 15 }, dex: { score: 13 }, con: { score: 14 },
      int: { score: 10 }, wis: { score: 12 }, cha: { score: 11 } },
    hp: { value: 19 },
    defence: { misc: 0 }
  }, { parent: null });

  // prepareDerivedData reads this.parent.items; emulate an owned Warrior gateway
  // and Bran's armour +2 as equipped Chain Mail (core rules v0.39: AC reads gear).
  Object.defineProperty(bran, "parent", {
    value: { items: [{ type: "gateway", system: { hpBonus: 6 } },
      { type: "armour", name: "Chain Mail", system: { category: "medium", armourBonus: 2, isShield: false, equipped: true } }] },
    configurable: true
  });
  bran.prepareDerivedData();

  const expect = (label, got, want) => got === want ? pass(`${label} = ${got}`)
    : fail(`${label} = ${got}, expected ${want}`);

  expect("str bonus", bran.stats.str.bonus, 2);
  expect("dex bonus", bran.stats.dex.bonus, 1);
  expect("con bonus", bran.stats.con.bonus, 2);
  expect("int bonus", bran.stats.int.bonus, 0);
  expect("wis bonus", bran.stats.wis.bonus, 1);
  expect("cha bonus", bran.stats.cha.bonus, 0);
  expect("gatewayHpBonus", bran.gatewayHpBonus, 6);
  expect("AC", bran.ac, 13);
  expect("HP max", bran.hp.max, 19);
  expect("Initiative bonus", bran.initiative.bonus, 1);
}

console.log("\n=== Spec 2: stat bonus across the full range ===");
{
  const CharacterModel = models.character;
  const table = { 3: -4, 8: -1, 9: -1, 10: 0, 11: 0, 12: 1, 13: 1, 14: 2,
    15: 2, 16: 3, 17: 3, 18: 4, 19: 4, 20: 5 };
  let allOk = true;
  for ( const [score, want] of Object.entries(table) ) {
    const m = new CharacterModel({ stats: { str: { score: Number(score) } } }, { parent: null });
    Object.defineProperty(m, "parent", { value: { items: [] }, configurable: true });
    m.prepareDerivedData();
    if ( m.stats.str.bonus !== want ) {
      allOk = false;
      fail(`score ${score} -> ${m.stats.str.bonus}, expected ${want}`);
    }
  }
  if ( allOk ) pass("all 14 sampled scores produce the spec's bonus");
}

console.log("\n=== Spec 4c: precision die defaults to the damage die ===");
{
  const WeaponModel = models.weapon;
  const blank = new WeaponModel({ damageDie: "d8", precisionDie: "" }, { parent: null });
  blank.prepareDerivedData();
  blank.effectivePrecisionDie === "d8"
    ? pass("blank precision die falls back to the damage die (d8)")
    : fail(`blank precision die gave "${blank.effectivePrecisionDie}", expected "d8"`);

  const explicit = new WeaponModel({ damageDie: "d6", precisionDie: "d10" }, { parent: null });
  explicit.prepareDerivedData();
  explicit.effectivePrecisionDie === "d10"
    ? pass("explicit precision die is respected (d10)")
    : fail(`explicit precision die gave "${explicit.effectivePrecisionDie}", expected "d10"`);
}

/* -------------------------------------------- */
/*  Spec 1: outcome tiers                       */
/* -------------------------------------------- */

// The roll module imports ../config.mjs only, so it loads cleanly here.
const { resolveOutcome, computeTotal, earnsPrecisionDie, TIERS, HARD_CHOICE_MARGIN } =
  await import("../module/dice/kd20-roll.mjs");

console.log("\n=== Core v0.31: the acceptance-test tiers against DC 13 ===");
{
  const cases = [
    { total: 13, want: "success", label: "total 13 vs DC 13 (margin 0)" },
    { total: 23, want: "decisive", label: "total 23 vs DC 13 (margin 10)" },
    { total: 33, want: "supreme", label: "total 33 vs DC 13 (margin 20)" },
    { total: 12, want: "fail", label: "total 12 vs DC 13 (margin -1)" }
  ];
  for ( const c of cases ) {
    const got = resolveOutcome({ total: c.total, target: 13 });
    got.tier?.key === c.want ? pass(`${c.label} -> ${got.tier.label}`)
      : fail(`${c.label} -> ${got.tier?.key}, expected ${c.want}`);
  }
}

console.log("\n=== Core v0.31: no die face is special ===");
{
  // resolveOutcome no longer accepts a d20 face at all — the margin is the sole
  // arbiter. These assert that identical totals give identical outcomes no
  // matter what the die showed.
  const lowFaceHighTotal = resolveOutcome({ total: 40, target: 13 });
  lowFaceHighTotal.tier === TIERS.supreme
    ? pass("a total of 40 vs DC 13 is Supreme regardless of the face rolled")
    : fail(`total 40 vs DC 13 gave ${lowFaceHighTotal.tier?.key}, expected supreme`);

  lowFaceHighTotal.hardChoice === false
    ? pass("a high total never flags the Hard Choice")
    : fail("a high total wrongly flagged the Hard Choice");

  // A roll that merely clears the DC is a Success, however it got there.
  const bare = resolveOutcome({ total: 13, target: 13 });
  bare.tier === TIERS.success
    ? pass("margin 0 is a Success, with no die face exception")
    : fail(`margin 0 gave ${bare.tier?.key}`);

  // No natural-20 auto-success either: short of the DC is still a Fail.
  // Margin here is -8, so this is a plain Fail and must NOT flag the Hard Choice.
  const short = resolveOutcome({ total: 22, target: 30 });
  (short.tier === TIERS.fail && short.margin === -8 && short.hardChoice === false)
    ? pass("total 22 vs DC 30 -> plain Fail at margin -8, no auto-success, no Hard Choice")
    : fail(`total 22 vs DC 30 gave tier ${short.tier?.key}, margin ${short.margin}, `
      + `hardChoice ${short.hardChoice}`);
}

console.log("\n=== Core v0.31: tier boundaries ===");
{
  const boundaries = [
    [-1, "fail"], [0, "success"], [9, "success"],
    [10, "decisive"], [19, "decisive"], [20, "supreme"], [999, "supreme"]
  ];
  let allOk = true;
  for ( const [margin, want] of boundaries ) {
    const got = resolveOutcome({ total: 13 + margin, target: 13 });
    if ( got.tier?.key !== want ) {
      allOk = false;
      fail(`margin ${margin} -> ${got.tier?.key}, expected ${want}`);
    }
    if ( got.margin !== margin ) {
      allOk = false;
      fail(`margin ${margin} reported as ${got.margin}`);
    }
  }
  if ( allOk ) pass("margins -1/0/9/10/19/20/999 map to the correct tiers");

  // Exhaustive sweep: no margin anywhere should land in the wrong band, and the
  // Hard Choice flag must track the -10 threshold exactly.
  let sweepOk = true;
  for ( let m = -60; m <= 60; m++ ) {
    const got = resolveOutcome({ total: 13 + m, target: 13 });
    const wantTier = m < 0 ? "fail" : m < 10 ? "success" : m < 20 ? "decisive" : "supreme";
    const wantHard = m <= -10;
    if ( got.tier?.key !== wantTier ) { sweepOk = false; fail(`sweep margin ${m} -> ${got.tier?.key}`); }
    if ( got.hardChoice !== wantHard ) {
      sweepOk = false;
      fail(`sweep margin ${m} hardChoice=${got.hardChoice}, expected ${wantHard}`);
    }
  }
  if ( sweepOk ) pass("exhaustive sweep of margins -60..60: tiers and Hard Choice flag both correct");
}

console.log("\n=== Core v0.31: the Hard Choice band (margin <= -10) ===");
{
  HARD_CHOICE_MARGIN === -10
    ? pass("the threshold constant is -10")
    : fail(`HARD_CHOICE_MARGIN is ${HARD_CHOICE_MARGIN}, expected -10`);

  // Triggers at -10 and worse.
  const triggers = [-10, -11, -15, -40];
  let tOk = true;
  for ( const m of triggers ) {
    const got = resolveOutcome({ total: 13 + m, target: 13 });
    if ( !got.hardChoice || (got.tier !== TIERS.fail) ) {
      tOk = false;
      fail(`margin ${m} should be a Fail with the Hard Choice; got `
        + `${got.tier?.key}/hardChoice=${got.hardChoice}`);
    }
  }
  if ( tOk ) pass("margins -10, -11, -15, -40 all flag the Hard Choice");

  // A normal miss, -1 to -9, does NOT.
  let nOk = true;
  for ( let m = -9; m <= -1; m++ ) {
    const got = resolveOutcome({ total: 13 + m, target: 13 });
    if ( got.hardChoice || (got.tier !== TIERS.fail) ) {
      nOk = false;
      fail(`margin ${m} should be a plain Fail; got ${got.tier?.key}/hardChoice=${got.hardChoice}`);
    }
  }
  if ( nOk ) pass("margins -1 through -9 are plain Fails with no Hard Choice");

  // Successes never flag it.
  let sOk = true;
  for ( const m of [0, 5, 10, 25] ) {
    if ( resolveOutcome({ total: 13 + m, target: 13 }).hardChoice ) {
      sOk = false;
      fail(`margin ${m} wrongly flagged the Hard Choice`);
    }
  }
  if ( sOk ) pass("margins 0, 5, 10, 25 never flag the Hard Choice");

  // No target means no margin, so no Hard Choice can be determined.
  const noTarget = resolveOutcome({ total: 17, target: null });
  (noTarget.tier === null && noTarget.margin === null && noTarget.hardChoice === false)
    ? pass("no target -> no tier, no margin, no Hard Choice")
    : fail("a missing target should produce no tier and no Hard Choice");
}

console.log("\n=== Spec 6: Action Dice accumulate into the total ===");
{
  const state = { d20: 7, statBonus: 2, specDie: null, actionDice: [] };
  computeTotal(state) === 9 ? pass("d20 7 + str 2 = 9") : fail(`base total ${computeTotal(state)}`);

  state.specDie = 4;
  computeTotal(state) === 13 ? pass("+ Specialization d6 (4) = 13")
    : fail(`with spec die ${computeTotal(state)}`);

  state.actionDice.push(5, 3);
  computeTotal(state) === 21 ? pass("+ Action Dice (5, 3) = 21")
    : fail(`with action dice ${computeTotal(state)}`);

  // Action Dice can push a Success up to Decisive.
  const before = resolveOutcome({ total: 13, target: 13 });
  const after = resolveOutcome({ total: 23, target: 13 });
  (before.tier === TIERS.success && after.tier === TIERS.decisive)
    ? pass("spending Action Dice upgrades Success -> Decisive")
    : fail("Action Dice failed to upgrade the tier");

  // And per the agreed ruling, that upgrade earns the Precision Die.
  (!earnsPrecisionDie(before.tier) && earnsPrecisionDie(after.tier))
    ? pass("the upgraded Decisive now earns a Precision Die (agreed ruling)")
    : fail("Precision Die entitlement did not follow the tier upgrade");
}

console.log("\n=== Core v0.31: Action Dice lift a roll out of the Hard Choice band ===");
{
  // d20 2 + str 2 = 4 vs DC 20 -> margin -16: a decisive failure.
  const s = { d20: 2, statBonus: 2, specDie: null, actionDice: [] };
  const target = 20;

  const start = resolveOutcome({ total: computeTotal(s), target });
  (start.margin === -16 && start.hardChoice && (start.tier === TIERS.fail))
    ? pass("margin -16 -> Fail with the Hard Choice")
    : fail(`opening state gave margin ${start.margin}, hardChoice=${start.hardChoice}`);

  // Spend two Action Dice totalling 7 -> total 11, margin -9: still a Fail, but
  // now out of the Hard Choice band.
  s.actionDice.push(4, 3);
  const lifted = resolveOutcome({ total: computeTotal(s), target });
  (lifted.margin === -9 && !lifted.hardChoice && (lifted.tier === TIERS.fail))
    ? pass("Action Dice raising the margin to -9 removes the Hard Choice, still a Fail")
    : fail(`after lifting: margin ${lifted.margin}, hardChoice=${lifted.hardChoice}, `
      + `tier ${lifted.tier?.key}`);

  // Spend more to clear the DC outright: + 6 + 6 -> total 23, margin +3.
  s.actionDice.push(6, 6);
  const rescued = resolveOutcome({ total: computeTotal(s), target });
  (rescued.tier === TIERS.success && !rescued.hardChoice)
    ? pass("spending further turns the Fail into a Success")
    : fail(`after rescuing: tier ${rescued.tier?.key}, hardChoice=${rescued.hardChoice}`);

  // The boundary itself: exactly -10 keeps it, exactly -9 drops it.
  const at10 = resolveOutcome({ total: 10, target: 20 });
  const at9 = resolveOutcome({ total: 11, target: 20 });
  (at10.hardChoice && !at9.hardChoice)
    ? pass("the boundary is inclusive: -10 flags it, -9 does not")
    : fail(`boundary wrong: -10 gave ${at10.hardChoice}, -9 gave ${at9.hardChoice}`);
}

console.log("\n=== Spec 5: Supreme adds the same single Precision Die ===");
{
  // Both Decisive and Supreme grant exactly one Precision Die; Supreme must not
  // double it. earnsPrecisionDie is a boolean, so one die is structurally
  // guaranteed — this asserts both tiers qualify and the lesser ones do not.
  const qualifies = ["decisive", "supreme"].every(k => earnsPrecisionDie(TIERS[k]));
  const excluded = ["fail", "success"].every(k => !earnsPrecisionDie(TIERS[k]));
  (qualifies && excluded)
    ? pass("Decisive and Supreme each earn exactly one Precision Die; Fail/Success earn none")
    : fail("Precision Die entitlement is wrong for some tier");
}

/* -------------------------------------------- */
/*  Chat card rendering                         */
/* -------------------------------------------- */

console.log("\n=== Save rolls: d20 + stat + gateway profile, read on the margin ladder ===");
{
  const { buildCardContext } = await import("../module/dice/kd20-roll.mjs");
  const ck = (label, ok, detail = "") => ok ? pass(label) : fail(detail ? `${label} :: ${detail}` : label);
  // A Guardian's Stand Firm Save: str +2, profile +3, so the static part is +5.
  const save = d20 => ({ kind: "save", label: "Stand Firm Save", saveKey: "standFirm",
    statKey: "str", statBonus: 2, profileBonus: 3, profileLabel: "Guardian",
    d20, specDie: null, actionDice: [], target: 15, damage: null });

  ck("d20 10 + str 2 + profile 3 = 15", computeTotal(save(10)) === 15, `got ${computeTotal(save(10))}`);
  ck("old cards without profileBonus still total", computeTotal({ ...save(10), profileBonus: undefined }) === 12);

  const parts = buildCardContext(save(10)).parts;
  ck("card breakdown lists the profile step",
    parts.some(p => p.label === "Guardian profile" && p.value === 3), JSON.stringify(parts));
  ck("a zero profile is left off the breakdown",
    !buildCardContext({ ...save(10), profileBonus: 0 }).parts.some(p => /profile/.test(p.label)));

  // vs. attacker total 15: tie succeeds; then Decisive at +10, Supreme at +20.
  const tierAt = (d20, target) => buildCardContext({ ...save(d20), target }).tier?.key;
  ck("tie with the attacker (15 vs 15) = Success, the defense holds", tierAt(10, 15) === "success");
  ck("14 vs 15 = Fail", tierAt(9, 15) === "fail");
  ck("25 vs 15 = Decisive", tierAt(20, 15) === "decisive");
  ck("25 vs 5 = Supreme", tierAt(20, 5) === "supreme");
  ck("no target = total only, no tier", tierAt(10, null) === undefined);
  ck("action dice add on top", computeTotal({ ...save(10), actionDice: [4] }) === 19);

  // Core rules v0.45: a trained Save adds its Specialization Die, the same die
  // term every other roll uses. There is no flat Save term any more.
  const trained = { ...save(10), specDie: 4, specDieSize: "d6" };
  ck("trained Save adds its d6 (10 + 2 + 3 + 4 = 19)", computeTotal(trained) === 19, `got ${computeTotal(trained)}`);
  ck("card breakdown lists the Specialization d6 as a die",
    buildCardContext(trained).parts.some(p => p.label === "Specialization d6" && p.value === 4 && p.isDie));
  ck("the trained die can turn a Fail into a Success (15 vs 17 -> 19 vs 17)",
    buildCardContext({ ...save(10), target: 17 }).tier?.key === "fail"
    && buildCardContext({ ...trained, target: 17 }).tier?.key === "success");
  ck("no Hardened Save line on any Save card",
    !buildCardContext(trained).parts.some(p => /Hardened/.test(p.label)));
  ck("a stray hardenedBonus on an old card adds nothing",
    computeTotal({ ...save(10), hardenedBonus: 2 }) === 15);
}

console.log("\n=== Chat card renders without NaN in any combination ===");
{
  const { buildCardContext } = await import("../module/dice/kd20-roll.mjs");
  const Handlebars = (await import(
    `file:///${appPath}/node_modules/handlebars/lib/index.js`
  )).default;
  const fs = await import("node:fs");

  // Mirror the two Foundry Handlebars helpers the card uses. numberFormat is
  // reproduced from the v14 source, including its NaN behaviour for null input,
  // so this test reflects exactly what Foundry would render.
  Handlebars.registerHelper("numberFormat", (value, options) => {
    const dec = options.hash.decimals ?? 0;
    const sign = options.hash.sign || false;
    if ( (typeof value === "string") || (value == null) ) value = parseFloat(value);
    const str = sign && (value >= 0) ? `+${value.toFixed(dec)}` : value.toFixed(dec);
    return new Handlebars.SafeString(str);
  });
  Handlebars.registerHelper("eq", (a, b) => a === b);

  const template = Handlebars.compile(
    fs.readFileSync(new URL("../templates/chat/roll-card.hbs", import.meta.url), "utf8")
  );

  const baseCheck = (over = {}) => ({
    version: 1, kind: "check", label: "Strength Check", actorUuid: "Actor.x",
    statKey: "str", statBonus: 2, d20: 11, specDie: null, actionDice: [],
    target: 13, damage: null, superseded: false, ...over
  });

  const baseAttack = (over = {}) => baseCheck({
    kind: "attack", label: "Short Sword Attack", weaponUuid: "Item.y",
    damage: { die: "d6", statKey: "str", statBonus: 2, precisionDie: "d10",
      dieResult: 4, precisionResult: null },
    ...over
  });

  const scenarios = [
    // A natural 1 is now entirely unremarkable. 1 + 2 = 3 vs DC 13 -> margin -10,
    // which lands in the Hard Choice band because of the MARGIN, not the face.
    { name: "natural 1, DC 13 (margin -10)", state: baseCheck({ d20: 1 }),
      wantTier: "fail", wantMarginShown: true, wantHardChoice: true },
    // The same natural 1, but with enough bonus to succeed outright — proof that
    // the face carries no penalty any more.
    { name: "natural 1 with +15, DC 13 (Success)",
      state: baseCheck({ d20: 1, statBonus: 15 }),
      wantTier: "success", wantMarginShown: true, wantHardChoice: false },
    { name: "natural 1, NO target", state: baseCheck({ d20: 1, target: null }),
      wantTier: null, wantMarginShown: false, wantHardChoice: false },
    { name: "normal roll, NO target", state: baseCheck({ target: null }),
      wantTier: null, wantMarginShown: false, wantHardChoice: false },
    { name: "normal roll, DC 13 (Success)", state: baseCheck(),
      wantTier: "success", wantMarginShown: true, wantHardChoice: false },
    // Plain miss: 11 + 2 = 13 vs DC 18 -> margin -5.
    { name: "plain miss, margin -5 (no Hard Choice)",
      state: baseCheck({ target: 18 }),
      wantTier: "fail", wantMarginShown: true, wantHardChoice: false },
    // Decisive failure: 11 + 2 = 13 vs DC 30 -> margin -17.
    { name: "decisive failure, margin -17 (Hard Choice)",
      state: baseCheck({ target: 30 }),
      wantTier: "fail", wantMarginShown: true, wantHardChoice: true },
    { name: "Decisive", state: baseCheck({ d20: 20, statBonus: 2, actionDice: [6] }),
      wantTier: "decisive", wantMarginShown: true, wantHardChoice: false },
    { name: "Supreme", state: baseCheck({ d20: 20, statBonus: 5, actionDice: [6, 6, 6] }),
      wantTier: "supreme", wantMarginShown: true, wantHardChoice: false },
    { name: "attack, Decisive with Precision die",
      state: baseAttack({ d20: 20, actionDice: [6], damage: { die: "d6", statKey: "str",
        statBonus: 2, precisionDie: "d10", dieResult: 4, precisionResult: 7 } }),
      wantTier: "decisive", wantMarginShown: true, wantHardChoice: false },
    // An attack that misses badly: no damage rolled, Hard Choice offered.
    { name: "attack, decisive failure (no damage block)",
      state: baseAttack({ target: 30,
        damage: { die: "d6", statKey: "str", statBonus: 2, precisionDie: "d10",
          dieResult: null, precisionResult: null } }),
      wantTier: "fail", wantMarginShown: true, wantHardChoice: true },
    { name: "no stat bonus, no target", state: baseCheck({ statBonus: 0, target: null }),
      wantTier: null, wantMarginShown: false, wantHardChoice: false },
    // A re-post whose Action Dice push it over the Decisive line:
    // d20 11 + str 2 + (6+6) = 25 vs DC 13 -> margin 12 -> Decisive.
    { name: "re-post, dice upgrade it to Decisive",
      state: baseCheck({ actionDice: [6, 6], spentNow: [6, 6] }),
      wantTier: "decisive", wantMarginShown: true, wantHardChoice: false },
    // And one that stays a Success: 11 + 2 + (3+5) = 21 -> margin 8.
    { name: "re-post, still a Success",
      state: baseCheck({ actionDice: [3, 5], spentNow: [3, 5] }),
      wantTier: "success", wantMarginShown: true, wantHardChoice: false },
    // A re-post that lifts the roll OUT of the Hard Choice band:
    // 11 + 2 + (4+3) = 20 vs DC 30 -> margin -10... still in the band.
    // Add one more: + 6 -> 26, margin -4 -> out of the band, still a Fail.
    { name: "re-post, lifted out of the Hard Choice band",
      state: baseCheck({ target: 30, actionDice: [4, 3, 6], spentNow: [4, 3, 6] }),
      wantTier: "fail", wantMarginShown: true, wantHardChoice: false }
  ];

  for ( const s of scenarios ) {
    const ctx = buildCardContext(s.state, { isRepost: Boolean(s.state.spentNow) });
    let html;
    try {
      html = template(ctx);
    } catch ( e ) {
      fail(`${s.name}: template threw :: ${e.message}`);
      continue;
    }

    const problems = [];
    if ( html.includes("NaN") ) problems.push("output contains NaN");
    if ( html.includes("undefined") ) problems.push("output contains undefined");
    if ( html.includes("null") ) problems.push("output contains null");

    const marginShown = html.includes("Margin");
    if ( marginShown !== s.wantMarginShown ) {
      problems.push(`margin ${marginShown ? "shown" : "hidden"}, expected `
        + `${s.wantMarginShown ? "shown" : "hidden"}`);
    }

    const tierShown = ctx.tier?.key ?? null;
    if ( tierShown !== s.wantTier ) {
      problems.push(`tier ${tierShown}, expected ${s.wantTier}`);
    }

    // The Hard Choice panel must appear exactly when the flag is set.
    const panelShown = html.includes("Decisive failure");
    if ( panelShown !== s.wantHardChoice ) {
      problems.push(`Hard Choice panel ${panelShown ? "shown" : "hidden"}, expected `
        + `${s.wantHardChoice ? "shown" : "hidden"}`);
    }
    if ( ctx.hardChoice !== s.wantHardChoice ) {
      problems.push(`hardChoice flag ${ctx.hardChoice}, expected ${s.wantHardChoice}`);
    }
    // The panel must never print a negative "missed by" figure.
    if ( panelShown && !/missed the target by \d+\./.test(html) ) {
      problems.push("the miss magnitude is missing or negative");
    }
    // No card should ever claim a natural 1 is special any more.
    if ( /[Nn]atural 1/.test(html) ) problems.push("output still mentions a natural 1");

    if ( problems.length ) fail(`${s.name}: ${problems.join("; ")}`);
    else {
      pass(`${s.name}: tier ${s.wantTier ?? "none"}, margin `
        + `${s.wantMarginShown ? "shown" : "hidden"}, Hard Choice `
        + `${s.wantHardChoice ? "shown" : "hidden"}`);
    }
  }

  // Pin the earlier NaN defect so it cannot silently return.
  const noTarget = buildCardContext(baseCheck({ target: null }));
  (noTarget.hasTarget === false && noTarget.margin === null && noTarget.tier === null)
    ? pass("REGRESSION: no target -> hasTarget false, margin null, no tier (no NaN)")
    : fail(`REGRESSION: no target gave hasTarget=${noTarget.hasTarget}, `
      + `margin=${noTarget.margin}, tier=${noTarget.tier?.key}`);

  // Pin the v0.31 change: a natural 1 is no longer special in the context either.
  const nat1 = buildCardContext(baseCheck({ d20: 1, statBonus: 15 }));
  (nat1.tier?.key === "success" && nat1.hardChoice === false)
    ? pass("REGRESSION: a natural 1 with a high bonus now Succeeds (v0.31)")
    : fail(`REGRESSION: natural 1 with +15 gave tier=${nat1.tier?.key}, `
      + `hardChoice=${nat1.hardChoice}`);

  // And pin missedBy as a positive magnitude.
  const badMiss = buildCardContext(baseCheck({ target: 30 }));
  (badMiss.hardChoice === true && badMiss.missedBy === 17 && badMiss.margin === -17)
    ? pass("REGRESSION: margin -17 reports missedBy 17 and flags the Hard Choice")
    : fail(`REGRESSION: margin -17 gave missedBy=${badMiss.missedBy}, `
      + `hardChoice=${badMiss.hardChoice}`);
}

/* -------------------------------------------- */
/*  Shared helpers for the sections below       */
/* -------------------------------------------- */

const check = (label, ok, detail = "") => ok ? pass(label) : fail(detail ? `${label} :: ${detail}` : label);
const Handlebars = (await import(`file:///${appPath}/node_modules/handlebars/lib/index.js`)).default;
const fs = await import("node:fs");
const compile = rel => Handlebars.compile(fs.readFileSync(new URL(rel, import.meta.url), "utf8"));
const badText = html => ["NaN", "undefined", "null"].filter(s => html.includes(s));

/** Core rules v0.45: the Warrior's Save profile (Be Brave +3, Endure +3, Stand Firm +1, Clear Mind -3). */
const warriorProfile = { standFirm: 1, evade: 0, endure: 3, clearMind: -3, seeThrough: 0, beBrave: 3, ironWill: 0 };

/** Build and prepare a character the way Foundry would, with the given owned items. */
const makeCharacter = (items, parent = { items }, defence = { misc: 0 }) => {
  const m = new models.character({
    stats: { str: { score: 15 }, dex: { score: 13 }, con: { score: 14 },
      int: { score: 10 }, wis: { score: 12 }, cha: { score: 11 } },
    hp: { value: 19 },
    defence
  }, { parent: null });
  Object.defineProperty(m, "parent", { value: parent, configurable: true });
  m.prepareDerivedData();
  return m;
};

/* -------------------------------------------- */
/*  A character with no Gateway                 */
/* -------------------------------------------- */

console.log("\n=== A Character with no Gateway derives every stat ===");
{
  const noGateway = makeCharacter([]);
  check("no gateway: gatewayHpBonus = 0", noGateway.gatewayHpBonus === 0, `got ${noGateway.gatewayHpBonus}`);
  // HP max = 10 + con 2 + wis 1 + 0.
  check("no gateway: HP max = 13", noGateway.hp.max === 13, `got ${noGateway.hp.max}`);
  check("no gateway: current HP clamped to the new max", noGateway.hp.value === 13, `got ${noGateway.hp.value}`);
  check("no gateway, no armour: AC = 10 + dex 1 = 11", noGateway.ac === 11, `got ${noGateway.ac}`);
  check("no gateway: initiative bonus unaffected (+1)", noGateway.initiative.bonus === 1,
    `got ${noGateway.initiative.bonus}`);

  const orphan = makeCharacter(null, null);
  check("no parent actor at all: HP max = 13, initiative +1",
    orphan.hp.max === 13 && orphan.initiative.bonus === 1, `HP ${orphan.hp.max}, init ${orphan.initiative.bonus}`);

  const broken = makeCharacter([{ type: "gateway", system: {} }]);
  check("gateway with no hpBonus value contributes 0, not NaN",
    broken.gatewayHpBonus === 0 && broken.hp.max === 13, `bonus ${broken.gatewayHpBonus}, HP ${broken.hp.max}`);
}

/* -------------------------------------------- */
/*  Saves (core rules v0.34)                    */
/* -------------------------------------------- */

console.log("\n=== Saves: stat bonus + gateway profile step ===");
{
  // Test stats: str +2, dex +1, con +2, int +0, wis +1, cha +0.
  // Warrior, core rules v0.45: Stand Firm +1, Endure +3, Clear Mind -3, Be Brave +3, the rest 0.
  const want = { standFirm: 3, evade: 1, endure: 5, clearMind: -3, seeThrough: 1, beBrave: 3, ironWill: 0 };
  const { SAVE_KEYS, SAVE_STATS, SAVE_LABELS, SAVE_COVERAGE } = await import("../module/config.mjs");
  check("there are seven Saves", SAVE_KEYS.length === 7, SAVE_KEYS.join(", "));
  check("Be Brave and Iron Will both roll on cha", SAVE_STATS.beBrave === "cha" && SAVE_STATS.ironWill === "cha");
  check("every Save has a stat, a label and a coverage line",
    SAVE_KEYS.every(k => SAVE_STATS[k] && SAVE_LABELS[k] && SAVE_COVERAGE[k]));
  check("the labels are the act-names",
    SAVE_KEYS.map(k => SAVE_LABELS[k]).join(", ") === "Stand Firm, Evade, Endure, Clear Mind, See Through, Be Brave, Iron Will");
  const warrior = makeCharacter([{ type: "gateway", name: "Warrior",
    system: { hpBonus: 6, saveProfile: warriorProfile } }]);
  for ( const [key, total] of Object.entries(want) ) {
    const s = warrior.saves[key];
    check(`Warrior ${key}: total ${total}`, s.total === total && s.total === s.statBonus + s.profile,
      JSON.stringify(s));
  }
  check("Warrior: exactly seven Saves computed", Object.keys(warrior.saves).length === 7);
  check("Warrior: the two cha Saves differ only by profile (Be Brave 3, Iron Will 0)",
    warrior.saves.beBrave.statBonus === warrior.saves.ironWill.statBonus
    && warrior.saves.beBrave.total === 3 && warrior.saves.ironWill.total === 0);
  check("Warrior: gatewayName recorded", warrior.gatewayName === "Warrior", `got ${warrior.gatewayName}`);
  check("Warrior: AC unaffected by profile (11)", warrior.ac === 11, `got ${warrior.ac}`);

  const none = makeCharacter([]);
  check("no gateway: every Save is just its stat bonus",
    Object.values(none.saves).every(s => s.profile === 0 && s.total === s.statBonus), JSON.stringify(none.saves));

  const blank = makeCharacter([{ type: "gateway", system: {} }]);
  check("gateway with no profile: Saves are numbers, not NaN",
    Object.values(blank.saves).every(s => Number.isFinite(s.total) && s.profile === 0), JSON.stringify(blank.saves));
}

/* -------------------------------------------- */
/*  Trained Save (core rules v0.45)             */
/* -------------------------------------------- */

console.log("\n=== Trained Save: marks a Save trained, never a flat bonus ===");
{
  const gateway = { type: "gateway", name: "Warrior", system: { hpBonus: 6, saveProfile: warriorProfile } };
  const ts = save => ({ type: "feat", name: "Trained Save", system: { mechanic: { kind: "trainedSave", save } } });
  const withFeats = (...saves) => makeCharacter([gateway, ...saves.map(ts)]);
  const base = withFeats();

  check("no Trained Save: no Save is trained", Object.values(base.saves).every(x => !x.trained));

  // Training the Warrior's -3 (Clear Mind) is allowed; it adds a die, not height.
  let c = withFeats("clearMind");
  check("Trained Save (Clear Mind): Clear Mind is trained", c.saves.clearMind.trained === true);
  check("Trained Save (Clear Mind): total unchanged at -3 (no flat bonus)",
    c.saves.clearMind.total === -3 && c.saves.clearMind.total === base.saves.clearMind.total, JSON.stringify(c.saves.clearMind));
  check("Trained Save trains only its own Save",
    Object.entries(c.saves).every(([k, x]) => (k === "clearMind") === x.trained));
  check("every Save total equals stat + profile, trained or not",
    Object.values(c.saves).every(x => x.total === x.statBonus + x.profile));

  // The two cha Saves are trained separately.
  c = withFeats("beBrave");
  check("Trained Save (Be Brave) does not train Iron Will", c.saves.beBrave.trained && !c.saves.ironWill.trained);

  // Taken once per Save: a second copy on the same Save is flagged, not stacked.
  c = withFeats("endure", "endure");
  check("two copies on Endure: trained, 1 extra flagged, total unchanged",
    c.saves.endure.trained && c.saves.endure.extraTrained === 1 && c.saves.endure.total === base.saves.endure.total,
    JSON.stringify(c.saves.endure));
  c = withFeats("endure", "evade");
  check("copies on different Saves are fine: none flagged",
    c.saves.endure.trained && c.saves.evade.trained && Object.values(c.saves).every(x => x.extraTrained === 0));

  // A copy with no Save chosen trains nothing but is counted for the sheet to flag.
  c = withFeats("");
  check("Trained Save with no Save chosen trains nothing, flagged",
    c.unassignedTrainedSaves === 1 && Object.values(c.saves).every(x => !x.trained));

  // No gateway: training still works.
  const bare = makeCharacter([ts("standFirm")]);
  check("no gateway: Trained Save (Stand Firm) trains it, total = str 2",
    bare.saves.standFirm.trained && bare.saves.standFirm.total === 2, JSON.stringify(bare.saves.standFirm));

  // A non-feat item claiming the mechanic is ignored, and the old mechanic is gone.
  const fake = makeCharacter([gateway, { type: "weapon", system: { mechanic: { kind: "trainedSave", save: "clearMind" } } }]);
  check("only feat items count", !fake.saves.clearMind.trained);
  const old = makeCharacter([gateway, { type: "feat", system: { mechanic: { kind: "hardenedSave", save: "clearMind" } } }]);
  check("a leftover hardenedSave feat does nothing", old.saves.clearMind.total === -3 && !old.saves.clearMind.trained);

  const cfg = await import("../module/config.mjs");
  check("the Hardened Save ladder is gone from config",
    !("SAVE_LADDER" in cfg) && !("HARDENED_SAVE_COST" in cfg) && !("hardenedSaveCap" in cfg));
  check("FEAT_MECHANICS offers trainedSave, not hardenedSave",
    ("trainedSave" in cfg.FEAT_MECHANICS) && !("hardenedSave" in cfg.FEAT_MECHANICS));
  const featModel = new models.feat({ mechanic: { kind: "trainedSave", save: "ironWill" } }, { parent: null });
  check("a feat can store Trained Save on Iron Will",
    featModel.mechanic.kind === "trainedSave" && featModel.mechanic.save === "ironWill");
}

/* -------------------------------------------- */
/*  Armour items drive AC (core rules v0.39)    */
/* -------------------------------------------- */

/** An Armour item as the character model sees it. */
const armourItem = (name, category, armourBonus, { isShield = false, equipped = true } = {}) =>
  ({ type: "armour", name, system: { category, armourBonus, isShield, equipped, description: "" } });
const leather = o => armourItem("Padded / Leather", "light", 1, o);
const chain = o => armourItem("Chain Mail", "medium", 2, o);
const plate = o => armourItem("Plate", "heavy", 3, o);
const shieldItem = o => armourItem("Shield", "light", 1, { isShield: true, ...o });

/** Build a character with these items (and optional stat scores); check its AC breakdown adds up. */
const acOf = (items, defence = { misc: 0 }, stats = null) => {
  const c = makeCharacter(items, undefined, defence);
  if ( stats ) {
    for ( const [k, score] of Object.entries(stats) ) c.stats[k].score = score;
    c.prepareDerivedData();
  }
  const sum = c.acParts.reduce((t, p) => t + p.value, 0);
  if ( sum !== c.ac ) fail(`AC breakdown ${JSON.stringify(c.acParts)} sums to ${sum}, not ${c.ac}`);
  return c;
};

console.log("\n=== Armour items: AC reads equipped armour and shield ===");
{
  // Test stats: dex +1.
  let c = acOf([]);
  check("nothing owned: AC 11, category none", c.ac === 11 && c.armour.category === "none", JSON.stringify(c.armour));
  c = acOf([plate({ equipped: false }), shieldItem({ equipped: false })]);
  check("owned but unequipped armour and shield add nothing (11, category none)",
    c.ac === 11 && c.armour.category === "none", JSON.stringify(c.armour));
  c = acOf([leather()]);
  check("Padded / Leather equipped: 10 + 1 + 1 = 12, category light", c.ac === 12 && c.armour.category === "light");
  c = acOf([chain()]);
  check("Chain Mail equipped: 10 + 1 + 2 = 13, category medium", c.ac === 13 && c.armour.category === "medium");
  c = acOf([plate()]);
  check("Plate equipped: 10 + 1 + 3 = 14, category heavy", c.ac === 14 && c.armour.category === "heavy");
  c = acOf([plate(), shieldItem()], { misc: 1 });
  check("Plate + Shield + misc 1: 10 + 1 + 3 + 1 + 1 = 16", c.ac === 16, `got ${c.ac}`);
  c = acOf([shieldItem()]);
  check("a shield alone adds its bonus but sets no category (12, none)",
    c.ac === 12 && c.armour.category === "none" && c.armour.body === null, JSON.stringify(c.armour));
  c = acOf([shieldItem({ equipped: false }), chain()]);
  check("unequipped shield beside equipped Chain Mail: shield ignored (13)", c.ac === 13);

  c = acOf([plate(), shieldItem()]);
  check("breakdown names the equipped armour and shield",
    c.acParts.some(p => p.label === "Plate (Heavy)" && p.value === 3)
    && c.acParts.some(p => p.label === "Shield" && p.value === 1), JSON.stringify(c.acParts));
  check("breakdown has no armour line when nothing is equipped",
    acOf([]).acParts.every(p => ["Base", "Dexterity", "Misc"].includes(p.label)), JSON.stringify(acOf([]).acParts));

  // Two body armours (or two shields) equipped: only the best counts, flagged.
  c = acOf([leather(), plate()]);
  check("two body armours equipped: the higher (Plate) counts, category heavy, flagged",
    c.ac === 14 && c.armour.category === "heavy" && c.armour.extraBody === 1, JSON.stringify(c.armour));
  c = acOf([shieldItem(), armourItem("Tower Shield", "light", 2, { isShield: true })]);
  check("two shields equipped: the higher counts, flagged", c.ac === 13 && c.armour.extraShields === 1);

  // Dex always applies, whatever the category: dex 18 (+4) in Plate.
  c = acOf([plate()], { misc: 0 }, { dex: 18 });
  check("dex +4 applies in full under heavy armour (10 + 4 + 3 = 17)", c.ac === 17, `got ${c.ac}`);

  // Non-armour items never count, even if they look equipped.
  c = acOf([{ type: "weapon", name: "Odd", system: { armourBonus: 5, equipped: true } }]);
  check("only Armour items count toward AC", c.ac === 11);
}

/* -------------------------------------------- */
/*  AC feats (core rules v0.39)                 */
/* -------------------------------------------- */

console.log("\n=== AC feats: gated on the category of the EQUIPPED armour ===");
{
  // Test stats: dex +1, con +2, wis +1.
  const at = { type: "feat", name: "Armour Training", system: { mechanic: { kind: "armourTraining", save: "" } } };
  const ud = { type: "feat", name: "Unarmored Defense", system: { mechanic: { kind: "unarmoredDefense", save: "" } } };
  const warrior = { type: "gateway", name: "Warrior", system: { hpBonus: 6, saveProfile: warriorProfile } };
  const barbarian = { type: "gateway", name: "Barbarian", system: { hpBonus: 6, unarmoredStat: "con" } };

  let c = acOf([warrior, at, chain()]);
  check("Armour Training x1 in Chain Mail (medium): 10 + 1 + 2 + 1 = 14", c.ac === 14, `got ${c.ac}`);
  c = acOf([warrior, at, at, plate()]);
  check("Armour Training x2 in Plate (heavy): 10 + 1 + 3 + 2 = 16", c.ac === 16, `got ${c.ac}`);
  check("breakdown lists Armour Training", c.acParts.some(p => p.label === "Armour Training" && p.value === 2));
  c = acOf([warrior, at, at, at, plate()]);
  check("Armour Training x3: still +2 (max), flagged", c.ac === 16 && Boolean(c.acFeats.armourTraining.reason),
    JSON.stringify(c.acFeats));
  c = acOf([warrior, at, leather()]);
  check("Armour Training in light armour: no bonus, flagged (12)",
    c.ac === 12 && c.acFeats.armourTraining.bonus === 0 && Boolean(c.acFeats.armourTraining.reason), JSON.stringify(c.acFeats));
  c = acOf([warrior, at]);
  check("Armour Training with nothing equipped: no bonus (11)", c.ac === 11, `got ${c.ac}`);
  c = acOf([warrior, at, plate({ equipped: false })]);
  check("Armour Training with Plate owned but UNEQUIPPED: no bonus (11) — gear is the source of truth",
    c.ac === 11 && c.acFeats.armourTraining.bonus === 0, `got ${c.ac}`);
  c = acOf([warrior, at, shieldItem()]);
  check("a shield alone does not qualify Armour Training (12)", c.ac === 12 && c.acFeats.armourTraining.bonus === 0);

  c = acOf([barbarian, ud, shieldItem()]);
  check("Unarmored Defense (Barbarian con), no body armour + Shield: 10 + 1 + 2 + 1 = 14",
    c.ac === 14 && c.acFeats.unarmoredDefense.active, `got ${c.ac}`);
  c = acOf([barbarian, ud, leather()]);
  check("Unarmored Defense in Padded / Leather replaces the armour term (13, not 12)",
    c.ac === 13 && c.acParts.some(p => /replaced by Unarmored Defense/.test(p.label) && p.value === 0),
    JSON.stringify(c.acParts));
  c = acOf([barbarian, ud, chain()]);
  check("Unarmored Defense in Chain Mail: inactive, normal AC (13), flagged",
    c.ac === 13 && !c.acFeats.unarmoredDefense.active && Boolean(c.acFeats.unarmoredDefense.reason), JSON.stringify(c.acFeats));
  c = acOf([barbarian, ud, plate({ equipped: false })]);
  check("Unarmored Defense with Plate owned but UNEQUIPPED: active (13)",
    c.ac === 13 && c.acFeats.unarmoredDefense.active, JSON.stringify(c.acFeats));
  c = acOf([warrior, ud]);
  check("Unarmored Defense under a gateway with no themed stat: inactive, flagged (11)",
    c.ac === 11 && Boolean(c.acFeats.unarmoredDefense.reason), JSON.stringify(c.acFeats));
  c = acOf([ud]);
  check("Unarmored Defense with no gateway at all: inactive (11)", c.ac === 11 && !c.acFeats.unarmoredDefense.active);
  const monk = { type: "gateway", name: "Monk", system: { unarmoredStat: "wis" } };
  check("the gateway names the stat: Monk wis gives 10 + 1 + 1 = 12", acOf([monk, ud]).ac === 12);

  // Mutually exclusive by requirement: whatever is equipped, at most one applies.
  const worn = { none: [], light: [leather()], medium: [chain()], heavy: [plate()] };
  const want = { none: 13, light: 13, medium: 10 + 1 + 2 + 1, heavy: 10 + 1 + 3 + 1 };
  for ( const [category, gear] of Object.entries(worn) ) {
    c = acOf([barbarian, at, ud, ...gear]);
    const both = (c.acFeats.armourTraining.bonus > 0) && c.acFeats.unarmoredDefense.active;
    check(`both feats owned, ${category} equipped: exactly one applies (AC ${want[category]})`,
      !both && c.ac === want[category] && c.armour.category === category, `got ${c.ac} ${JSON.stringify(c.acFeats)}`);
  }

  // The design ceiling: dex +4, Plate, Shield, Armour Training x2 = 20; dex 20
  // (+5) reaches 21. The ~20 soft cap is the GM's, so nothing clamps it.
  c = acOf([warrior, at, at, plate(), shieldItem()], { misc: 0 }, { dex: 18 });
  check("ceiling build (dex +4, Plate, Shield, Armour Training x2) = AC 20", c.ac === 20, `got ${c.ac}`);
  c = acOf([warrior, at, at, plate(), shieldItem()], { misc: 0 }, { dex: 20 });
  check("dex 20 extreme = AC 21, not hard-capped", c.ac === 21, `got ${c.ac}`);
  check("AC feats leave the Saves alone",
    Object.values(acOf([warrior, at, at, plate()]).saves).every(x => x.total === x.statBonus + x.profile && !x.trained));
}

/* -------------------------------------------- */
/*  Seeded v0.39/v0.45 feats and v0.45 wording  */
/* -------------------------------------------- */

console.log("\n=== Seeded content: the computed feats, and no retired Save names ===");
{
  const feats = PACK_CONTENT["kd20.feats"];
  const kindOf = name => feats.find(f => f.name === name)?.system.mechanic?.kind;
  check("Trained Save is seeded with the trainedSave mechanic, no Save preset",
    kindOf("Trained Save") === "trainedSave" && feats.find(f => f.name === "Trained Save").system.mechanic.save === "");
  const trainedSeed = feats.find(f => f.name === "Trained Save")?.system;
  check("Trained Save costs 20 XP and grants a Specialization Die",
    trainedSeed?.costXp === 20 && trainedSeed?.grantsSpecializationDie === true);
  check("Hardened Save is no longer seeded", !feats.some(f => f.name === "Hardened Save"));
  const { RETIRED_CONTENT } = await import("../module/seed-content.mjs");
  check("the seeder removes Hardened Save from the feats pack",
    RETIRED_CONTENT["kd20.feats"]?.includes("Hardened Save"));
  check("no retired entry is also seeded",
    Object.entries(RETIRED_CONTENT).every(([pack, names]) => names.every(n => !(PACK_CONTENT[pack] ?? []).some(e => e.name === n))));
  const prereq = name => feats.find(f => f.name === name)?.system.prerequisite ?? "";
  check("Steel Discipline, Iron Resilience and Bulwark require a Trained Save (Stand Firm)",
    ["Steel Discipline", "Iron Resilience", "Bulwark"].every(n => prereq(n).includes("Trained Save (Stand Firm)")),
    ["Steel Discipline", "Iron Resilience", "Bulwark"].map(prereq).join(" | "));
  check("Unbreakable requires Bulwark, which carries the Trained Save gate",
    prereq("Unbreakable").includes("requires Bulwark (which already carries the Trained Save gate)"), prereq("Unbreakable"));
  // Hardened Save may be named only where the text says it was retired/replaced.
  const hardenedLeaks = Object.values(PACK_CONTENT).flat()
    .flatMap(e => Object.entries(e.system).filter(([, v]) => typeof v === "string"
      && /Hardened Save/.test(v.replace(/(retired|Replaces the retired) Hardened Save/g, "")))
      .map(([k]) => `${e.name}.${k}`));
  check("Hardened Save is mentioned only as retired", hardenedLeaks.length === 0, hardenedLeaks.join("; "));
  // v0.45 retired the six stat-named Saves too.
  const statSave = /\b(Strength|Dexterity|Constitution|Intelligence|Wisdom|Charisma) Save\b/;
  const statLeaks = Object.values(PACK_CONTENT).flat()
    .flatMap(e => Object.entries(e.system).filter(([, v]) => typeof v === "string" && statSave.test(v))
      .map(([k, v]) => `${e.name}.${k}: "${v.match(statSave)[0]}"`));
  check("no retired stat-named Save in any seeded text", statLeaks.length === 0, statLeaks.join("; "));
  check("Armour Training is seeded with the armourTraining mechanic", kindOf("Armour Training") === "armourTraining");
  check("Unarmored Defense is seeded with the unarmoredDefense mechanic", kindOf("Unarmored Defense") === "unarmoredDefense");
  check("Armour Training costs 30, Unarmored Defense 30",
    feats.find(f => f.name === "Armour Training").system.costXp === 30
    && feats.find(f => f.name === "Unarmored Defense").system.costXp === 30);
  check("no other seeded feat claims a computed mechanic",
    feats.filter(f => f.system.mechanic?.kind).length === 3);

  // v0.36 retired the flavour names; none may reach a player through the seeds.
  const retired = /\b(Withstand|Reflexes|Fortitude|Composure|Resolve|Poise|Endurance)\b/;
  const leaks = Object.values(PACK_CONTENT).flat()
    .flatMap(e => Object.entries(e.system).filter(([, v]) => typeof v === "string" && retired.test(v))
      .map(([k, v]) => `${e.name}.${k}: "${v.match(retired)[0]}"`));
  check("no retired Save flavour name in any seeded text", leaks.length === 0, leaks.join("; "));

  // Core rules v0.39: the starter armour catalogue, values deliberately tight.
  const armour = Object.fromEntries((PACK_CONTENT["kd20.armour"] ?? []).map(e => [e.name, e.system]));
  const spec = { "Padded / Leather": ["light", 1, false], "Chain Mail": ["medium", 2, false],
    "Plate": ["heavy", 3, false], "Shield": [null, 1, true] };
  for ( const [name, [category, bonus, isShield]] of Object.entries(spec) ) {
    const a = armour[name];
    check(`armour seed ${name}: ${isShield ? "shield" : category} +${bonus}, unequipped`,
      Boolean(a) && (a.armourBonus === bonus) && (a.isShield === isShield) && (isShield || a.category === category)
      && (a.equipped === false), JSON.stringify(a));
  }
  check("armour pack has exactly the four starter pieces", Object.keys(armour).length === 4, Object.keys(armour).join(", "));

  const { CONTENT_VERSION } = await import("../module/seed-content.mjs");
  check("CONTENT_VERSION is at least 10 (v0.45 Saves content)", Number(CONTENT_VERSION) >= 10, `got ${CONTENT_VERSION}`);
}

/* -------------------------------------------- */
/*  Initiative                                  */
/* -------------------------------------------- */

const { INITIATIVE_FORMULA, initiativeFormula, getInitiativeBonus, compareCombatants, buildInitiativeRows } =
  await import("../module/combat/initiative.mjs");

console.log("\n=== Initiative: the formula is defined and resolves ===");
{
  const systemJson = JSON.parse(fs.readFileSync(new URL("../system.json", import.meta.url), "utf8"));
  check("system.json declares an initiative formula", systemJson.initiative === INITIATIVE_FORMULA,
    `got ${systemJson.initiative}`);

  // Actor#getRollData() returns actor.system, so @initiative.bonus must resolve
  // against the prepared model itself.
  const warrior = makeCharacter([{ type: "gateway", system: { hpBonus: 6 } }]);
  const noGateway = makeCharacter([]);
  const path = INITIATIVE_FORMULA.match(/@([\w.]+)/)[1];
  check(`@${path} resolves against prepared roll data (+1)`, utils.getProperty(warrior, path) === 1,
    `got ${utils.getProperty(warrior, path)}`);

  // The two actors from the bug report.
  for ( const [label, model] of [["Warrior gateway", warrior], ["no gateway", noGateway]] ) {
    const r = initiativeFormula({ system: model });
    check(`${label}: formula "1d20 + 1", not flagged missing`,
      r.formula === "1d20 + 1" && !r.missing, JSON.stringify(r));
  }
}

console.log("\n=== Initiative: actors without KD20 data fall back to 1d20 + 0 ===");
{
  const cases = [
    ["no actor (null)", null],
    ["undefined actor", undefined],
    ["actor with empty system", { system: {} }],
    ["non-KD20 actor", { system: { attributes: { init: 3 } } }],
    ["initiative bonus not a number", { system: { initiative: { bonus: "2" } } }]
  ];
  for ( const [label, actor] of cases ) {
    const r = initiativeFormula(actor);
    check(`${label}: "1d20", bonus 0, flagged for a warning`,
      r.formula === "1d20" && r.bonus === 0 && r.missing === true, JSON.stringify(r));
  }

  const neg = initiativeFormula({ system: { initiative: { bonus: -2 } } });
  check('negative bonus -> "1d20 - 2"', neg.formula === "1d20 - 2", neg.formula);
  const zero = initiativeFormula({ system: { initiative: { bonus: 0 } } });
  check('zero bonus -> "1d20", not missing', zero.formula === "1d20" && !zero.missing, JSON.stringify(zero));

  // The original bug: the formula text contained "undefined".
  const all = [null, {}, { system: {} }, { system: { initiative: {} } }, { system: { initiative: { bonus: 4 } } }];
  check("REGRESSION: no formula ever contains the text \"undefined\"",
    all.every(a => !initiativeFormula(a).formula.includes("undefined")));
  check("getInitiativeBonus returns null for non-KD20 actors",
    getInitiativeBonus(null) === null && getInitiativeBonus({ system: {} }) === null);
}

console.log("\n=== Initiative: turn order and ties ===");
{
  const actor = bonus => ({ system: { initiative: { bonus } } });
  const combatants = [
    { id: "a", name: "Low bonus", initiative: 15, actor: actor(1) },
    { id: "b", name: "High bonus", initiative: 15, actor: actor(3) },
    { id: "c", name: "Fastest", initiative: 20, actor: actor(0) },
    { id: "d", name: "Not rolled", initiative: null, actor: actor(5) },
    { id: "e", name: "Non-KD20 tie", initiative: 15, actor: null },
    { id: "f", name: "Also not rolled", initiative: null, actor: actor(1) }
  ];
  const order = [...combatants].sort(compareCombatants).map(c => c.id).join("");
  check("descending initiative, ties to the higher bonus, unrolled last (c b a e d f)",
    order === "cbaedf", `got ${order}`);
  check("two unrolled combatants compare without NaN",
    Number.isFinite(compareCombatants(combatants[3], combatants[5])));

  const rows = buildInitiativeRows([
    { id: "x", name: "Bran", actor: actor(1), d20: 7, bonus: 1, total: 8, missing: false },
    { id: "y", name: "Rook", actor: actor(2), d20: 14, bonus: 2, total: 16, missing: false },
    { id: "z", name: "Statue", actor: null, d20: 8, bonus: 0, total: 8, missing: true }
  ]);
  check("summary rows ranked highest first, tie to the higher bonus",
    rows.map(r => `${r.rank}${r.name}`).join(",") === "1Rook,2Bran,3Statue",
    rows.map(r => `${r.rank}${r.name}`).join(","));

  const html = compile("../templates/chat/initiative-card.hbs")({ round: 3, rows, gmOnly: false });
  check("summary card renders all combatants without NaN/undefined/null",
    badText(html).length === 0 && ["Rook", "Bran", "Statue", "Round 3"].every(s => html.includes(s)),
    badText(html).join(", "));
  check("summary card marks the actor with no KD20 data", html.includes("no KD20 data"));

  // v0.13.0: an initiative feat's Specialization Die shows on the card.
  const specRows = buildInitiativeRows([
    { id: "x", name: "Bran", actor: actor(1), d20: 7, bonus: 1, total: 13, missing: false,
      specDie: "d8", specDieSource: "Battle Awareness", specDieResult: 5 },
    { id: "y", name: "Rook", actor: actor(2), d20: 9, bonus: 2, total: 11, missing: false }
  ]);
  const specHtml = compile("../templates/chat/initiative-card.hbs")({ round: 2, rows: specRows, gmOnly: false });
  check("summary card shows the initiative Spec Die and its feat",
    specHtml.includes("Specialization d8 (Battle Awareness)") && />5<\/span>/.test(specHtml), specHtml);
  check("summary card: a combatant with no initiative feat shows no Spec Die",
    (specHtml.match(/Specialization/g) ?? []).length === 2 && badText(specHtml).length === 0,
    badText(specHtml).join(", "));
}

/* -------------------------------------------- */
/*  Attack targets                              */
/* -------------------------------------------- */

const roll = await import("../module/dice/kd20-roll.mjs");

/** Remove secret elements the way the render hook does for players. */
const stripSecrets = html => html.replace(
  new RegExp(`<span[^>]*${roll.SECRET_ATTRIBUTE}[^>]*>[\\s\\S]*?</span>`, "g"), "");

console.log("\n=== Targets: reading targeted tokens ===");
{
  const tokens = [
    { name: "Goblin", document: { uuid: "Scene.s.Token.g" }, actor: { system: { ac: 13 } } },
    { name: "Boulder", document: { uuid: "Scene.s.Token.b" }, actor: { system: {} } },
    { document: { name: "Ghost", uuid: "Scene.s.Token.h" }, actor: null }
  ];
  const t = roll.describeTargets(tokens);
  check("KD20 token -> name, uuid and AC",
    t[0].name === "Goblin" && t[0].tokenUuid === "Scene.s.Token.g" && t[0].ac === 13, JSON.stringify(t[0]));
  check("non-KD20 token -> AC null", t[1].ac === null, JSON.stringify(t[1]));
  check("token with no actor -> name from the document, AC null",
    t[2].name === "Ghost" && t[2].ac === null, JSON.stringify(t[2]));
  check("no targets -> empty list", roll.describeTargets(new Set()).length === 0);

  check("hasKD20Data: character yes, empty system / null no",
    roll.hasKD20Data({ system: makeCharacter([]) }) && !roll.hasKD20Data({ system: {} }) && !roll.hasKD20Data(null));
}

console.log("\n=== Targets: what the dialog resolves to ===");
{
  const goblin = { name: "Goblin", tokenUuid: "T.g", ac: 13 };
  const boulder = { name: "Boulder", tokenUuid: "T.b", ac: null };
  const ogre = { name: "Ogre", tokenUuid: "T.o", ac: 11 };
  const r = (targets, input, revealAc = true) => roll.resolveAttackTarget({ targets, input, revealAc });
  const same = (got, want) => Object.entries(want).every(([k, v]) => JSON.stringify(got[k]) === JSON.stringify(v));

  const cases = [
    ["no target, DC typed", r([], "15"), { target: 15, targetName: null, targetFromToken: false }],
    ["no target, blank", r([], ""), { target: null, targetFromToken: false }],
    ["one target, pre-filled AC kept", r([goblin], "13"), { target: 13, targetName: "Goblin", targetFromToken: true }],
    ["one target, AC edited", r([goblin], "16"), { target: 16, targetName: "Goblin", targetFromToken: false }],
    ["one target, pre-filled AC cleared", r([goblin], ""), { target: null, targetFromToken: false }],
    ["one target, AC hidden, blank -> uses token AC", r([goblin], "", false),
      { target: 13, targetName: "Goblin", targetFromToken: true }],
    ["one target, AC hidden, override typed", r([goblin], "11", false),
      { target: 11, targetName: "Goblin", targetFromToken: false }],
    ["one target with no KD20 AC, blank", r([boulder], ""), { target: null, targetName: "Boulder" }],
    ["one target with no KD20 AC, DC typed", r([boulder], "12"), { target: 12, targetFromToken: false }],
    ["several targets", r([goblin, boulder, ogre], "99"),
      { target: null, targetFromToken: true, targets: [goblin, boulder, ogre] }]
  ];
  for ( const [label, got, want] of cases ) check(label, same(got, want), JSON.stringify(got));
}

console.log("\n=== Targets: one roll, the margin ladder per target ===");
{
  // d20 15 + str 3 = 18 against AC 5 / 13 / 20 / unknown.
  const targets = [
    { name: "Rat", ac: 5 }, { name: "Goblin", ac: 13 }, { name: "Knight", ac: 20 }, { name: "Boulder", ac: null }
  ];
  const state = {
    version: 1, kind: "attack", label: "Spear Attack", actorUuid: "Actor.x", weaponUuid: "Item.w",
    statKey: "str", statBonus: 3, d20: 15, specDie: null, actionDice: [],
    target: null, targetName: null, targetFromToken: true, targets,
    damage: { die: "d8", statKey: "str", statBonus: 3, precisionDie: "d8", dieResult: null, precisionResult: null },
    superseded: false
  };

  const dmg = roll.damageOutcome(state);
  check("damage is decided against the lowest known AC (5 -> Decisive)",
    dmg.tier === roll.TIERS.decisive && dmg.isHit, `${dmg.tier?.key}`);

  // Pretend ensureDamage rolled a 6 base and a 4 precision.
  state.damage.dieResult = 6;
  state.damage.precisionResult = 4;
  const ctx = roll.buildCardContext(state);
  const summary = ctx.targetRows.map(t => `${t.name}:${t.tier?.key ?? "none"}:${t.margin}:${t.damageTotal}`).join(" ");
  check("per-target tiers: Rat Decisive +13, Goblin Success +5, Knight Fail -2, Boulder unknown",
    summary === "Rat:decisive:13:13 Goblin:success:5:9 Knight:fail:-2:null Boulder:none:null:null", summary);
  check("Precision Die only on the Decisive target (Rat 6+3+4=13, Goblin 6+3=9)",
    ctx.targetRows[0].damageTotal === 13 && ctx.targetRows[1].damageTotal === 9);
  check("multi-target card has no single tier, target line or follow-up",
    ctx.isMulti && !ctx.hasTarget && ctx.tier === null && ctx.followUp === null);

  const template = compile("../templates/chat/roll-card.hbs");
  const html = template(ctx);
  check("multi-target card renders without NaN/undefined/null", badText(html).length === 0, badText(html).join(", "));
  check("every target is named, and the unknown one says so",
    ["Rat", "Goblin", "Knight", "Boulder", "AC unknown"].every(s => html.includes(s)));
  check("the single-target 'no target given' note is not shown", !html.includes("No target given"));

  // Spending Action Dice re-resolves every target: 18 + 12 = 30.
  state.actionDice.push(6, 6);
  const after = roll.buildCardContext(state).targetRows.map(t => t.tier?.key ?? "none").join(",");
  check("Action Dice (6, 6) re-resolve every target: supreme, decisive, decisive, none",
    after === "supreme,decisive,decisive,none", after);

  // No AC known anywhere: no hit, no damage.
  const blind = { ...state, actionDice: [], targets: [{ name: "A", ac: null }, { name: "B", ac: null }] };
  check("several targets with no known AC -> no hit, so no damage",
    roll.damageOutcome(blind).isHit === false);
}

console.log("\n=== Targets: 'Show target AC to players' hides the AC and margin ===");
{
  const template = compile("../templates/chat/roll-card.hbs");
  const base = over => ({
    version: 1, kind: "check", label: "Spear Attack", actorUuid: "Actor.x", statKey: "str",
    statBonus: 2, d20: 11, specDie: null, actionDice: [], damage: null, superseded: false, ...over
  });

  // 11 + 2 = 13 vs a token's AC 31 -> margin -18, a Hard Choice.
  const secret = template(roll.buildCardContext(base({ target: 31, targetName: "Troll", targetFromToken: true })));
  check("GM view: AC, margin and miss figure are all present",
    secret.includes("31") && secret.includes("Margin") && /by 18/.test(secret));
  const player = stripSecrets(secret);
  check("player view: AC 31 removed", !player.includes("31"));
  check("player view: margin removed", !player.includes("Margin") && !player.includes("-18"));
  check("player view: 'missed by 18' removed", !/by 18/.test(player));
  check("player view: still shows the target name, the tier and the Hard Choice",
    player.includes("Troll") && player.includes("Fail") && player.includes("Hard Choice"));
  check("player view: nothing renders as NaN/undefined/null", badText(player).length === 0, badText(player).join(", "));

  // A DC the player typed themselves is never secret.
  const manual = stripSecrets(template(roll.buildCardContext(base({ target: 31 }))));
  check("manual DC (not from a token) still shows target and margin",
    manual.includes("31") && manual.includes("Margin"));

  // Multi-target: AC 27 and 29 must vanish; the tiers stay.
  const multi = roll.buildCardContext(base({ kind: "attack", targetFromToken: true, target: null,
    targets: [{ name: "Rat", ac: 7 }, { name: "Wyrm", ac: 29 }] }));
  const multiHtml = template(multi);
  const multiPlayer = stripSecrets(multiHtml);
  check("multi GM view shows each AC", multiHtml.includes("AC 7") && multiHtml.includes("AC 29"));
  check("multi player view hides each AC and margin",
    !multiPlayer.includes("AC 7") && !multiPlayer.includes("AC 29") && !multiPlayer.includes("margin"));
  check("multi player view keeps each tier", multiPlayer.includes("Success") && multiPlayer.includes("Fail"));
}

/* -------------------------------------------- */
/*  End-to-end rolls against stubbed Foundry    */
/* -------------------------------------------- */

/**
 * Just enough of Roll, ChatMessage and friends to run the real roll functions.
 * Every die rolls a scripted face (default: its maximum), and each formula
 * handed to Roll is recorded, so the tests can assert exactly what was rolled.
 */
const harness = {
  formulas: [],
  faces: [],          // queue of forced faces, consumed one per die rolled
  posted: [],
  warnings: [],
  reset() { this.formulas = []; this.faces = []; this.posted = []; this.warnings = []; }
};
globalThis.Roll = class {
  constructor(formula) { this.formula = formula; }
  async evaluate() {
    harness.formulas.push(this.formula);
    this.dice = [];
    let total = 0;
    for ( const [, sign, term] of this.formula.matchAll(/([+-]?)([^+-]+)/g) ) {
      const m = term.match(/^(\d+)d(\d+)$/);
      let value;
      if ( m ) {
        const results = Array.from({ length: Number(m[1]) },
          () => ({ result: harness.faces.length ? harness.faces.shift() : Number(m[2]) }));
        this.dice.push({ results });
        value = results.reduce((s, r) => s + r.result, 0);
      } else if ( /^\d+$/.test(term) ) value = Number(term);
      else throw new Error(`stub Roll cannot parse "${this.formula}"`);
      total += sign === "-" ? -value : value;
    }
    this.total = total;
    return this;
  }
};
globalThis.ui = { notifications: { warn: m => harness.warnings.push(m), info: () => {}, error: m => harness.warnings.push(m) } };
foundry.utils.deepClone ??= o => structuredClone(o);
foundry.applications = { handlebars: { renderTemplate: async (path, ctx) =>
  compile(`../${path.replace("systems/kd20/", "")}`)(ctx) } };
foundry.documents = { ChatMessage: { implementation: {
  getSpeaker: () => ({}),
  create: async data => { harness.posted.push(data); return data; }
} } };

/** A KD20-shaped actor: str +2, dex +1, 3 Action Dice. */
const stubActor = () => {
  const stat = bonus => ({ bonus });
  const actor = {
    uuid: "Actor.stub", name: "Stub", isOwner: true,
    system: {
      stats: { str: stat(2), dex: stat(1), con: stat(0), int: stat(0), wis: stat(0), cha: stat(0) },
      actionDice: { value: 3, refresh: 3 },
      saves: { standFirm: { stat: "str", statBonus: 2, profile: 3, trained: false } },
      gatewayName: "Warrior"
    },
    async update(diff) { this.system.actionDice.value = diff["system.actionDice.value"]; }
  };
  return actor;
};

/** A weapon item whose system data went through the real model. */
const stubWeapon = (name, data) => {
  const system = new models.weapon(data, { parent: null });
  system.prepareDerivedData();
  return { name, uuid: `Item.${name}`, system };
};

const lastState = () => harness.posted.at(-1).flags.kd20.state;
const lastHtml = () => harness.posted.at(-1).content;

console.log("\n=== v0.9.0 A: damage dice expressions ===");
{
  const cfg = await import("../module/config.mjs");
  for ( const ok of ["d6", "1d6", "2d8", "1d10+1d6", "3d6", "2d8+4", "1d12-1", " 2D8 + 1d6 ", "d100"] ) {
    check(`"${ok}" is a valid damage expression`, cfg.isValidDamageDice(ok));
  }
  for ( const bad of ["", "6", "d", "2d", "d1", "0d6", "2d8+", "+2d8", "2d8*2", "1d6+abc", "2x8", "101d6", "d6d6", "2d8 4"] ) {
    check(`"${bad}" is rejected`, !cfg.isValidDamageDice(bad));
  }
  check("formula: bare d6 -> 1d6 (unchanged behaviour)", cfg.damageFormula("d6") === "1d6");
  check("formula: 2d8 stays 2d8", cfg.damageFormula("2d8") === "2d8");
  check("formula: d10+d6 -> 1d10+1d6", cfg.damageFormula("d10+d6") === "1d10+1d6", cfg.damageFormula("d10+d6"));
  check("formula: whitespace/case normalised", cfg.damageFormula(" 2D8 + 1d6 ") === "2d8+1d6");
  check("largest die: 1d10+1d6 -> d10", cfg.largestDamageDie("1d10+1d6") === "d10");

  // The schema accepts old and new values and refuses junk.
  const field = schemas.weapon.fields.damageDie;
  check("schema accepts a legacy single die (d6)", !field.validate("d6"));
  check("schema accepts 2d8", !field.validate("2d8"));
  const err = field.validate("2d8*banana");
  check("schema rejects a bad expression with a clear message",
    Boolean(err) && /not a damage dice expression/.test(err.message ?? String(err)), String(err?.message ?? err));

  // Precision die defaults.
  check("precision default for 2d8 is d8", stubWeapon("A", { damageDie: "2d8" }).system.effectivePrecisionDie === "d8");
  check("precision default for 1d10+1d6 is d10",
    stubWeapon("B", { damageDie: "1d10+1d6" }).system.effectivePrecisionDie === "d10");
  check("explicit precision still wins",
    stubWeapon("C", { damageDie: "2d8", precisionDie: "d4" }).system.effectivePrecisionDie === "d4");

  // End to end: a legacy d6 weapon rolls exactly 1d20, then 1d6, as before.
  harness.reset();
  const actor = stubActor();
  harness.faces = [15, 4];      // d20 15 + str 2 = 17 vs AC 13 -> Success; damage d6 shows 4
  await roll.rollAttack({ actor, weapon: stubWeapon("Short Sword", { damageDie: "d6" }), target: 13 });
  check("legacy d6 weapon: Roll formulas are exactly 1d20, 1d6", harness.formulas.join(",") === "1d20,1d6",
    harness.formulas.join(","));
  check("legacy d6 weapon: damage 4 + str 2 = 6",
    /Damage total<\/th>\s*<td>6</.test(lastHtml()), lastHtml().match(/Damage total[\s\S]{0,40}/)?.[0]);

  // A 2d8 weapon rolls 2d8, plus the stat on top.
  harness.reset();
  harness.faces = [15, 3, 5];   // d20 15; 2d8 shows 3 + 5 = 8
  await roll.rollAttack({ actor, weapon: stubWeapon("Gorge", { damageDie: "2d8" }), target: 13 });
  check("2d8 weapon: Roll formulas are 1d20, 2d8", harness.formulas.join(",") === "1d20,2d8", harness.formulas.join(","));
  check("2d8 weapon: card shows the 2d8 row and total 8 + str 2 = 10",
    lastHtml().includes("<th>2d8</th>") && /Damage total<\/th>\s*<td>10</.test(lastHtml()));
  check("2d8 weapon card renders with no NaN/undefined/null", badText(lastHtml()).length === 0, badText(lastHtml()).join(","));

  // A Decisive hit with a multi-die weapon adds ONE precision die of the largest size.
  harness.reset();
  harness.faces = [20, 1, 1, 6];   // 20 + 2 = 22 vs AC 10 -> Decisive
  await roll.rollAttack({ actor, weapon: stubWeapon("Maul", { damageDie: "1d10+1d6" }), target: 10 });
  check("1d10+1d6 Decisive: formulas 1d20, 1d10+1d6, 1d10 (one precision die)",
    harness.formulas.join(",") === "1d20,1d10+1d6,1d10", harness.formulas.join(","));
}

console.log("\n=== v0.9.0 B: Devotion feats (deity, vow, dormant) ===");
{
  check("feat defaults: deity blank, vow blank, not dormant",
    defaults.feat.deity === "" && defaults.feat.vow === "" && defaults.feat.dormant === false);
  const featErr = schemas.feat.validate({ ...defaults.feat, deity: "Kael", vow: "marked by Kael", dormant: true });
  check("a Devotion feat validates", !featErr, String(featErr));

  // Stubs for the Foundry form helpers the item sheets use.
  for ( const [name, fn] of Object.entries({
    selectOptions: () => "",
    formInput: () => "",
    checked: v => (v ? "checked" : "")
  }) ) if ( !Handlebars.helpers[name] ) Handlebars.registerHelper(name, fn);

  const featSheet = compile("../templates/item/feat.hbs");
  const render = system => featSheet({
    document: { name: "Smite", img: "x.svg" }, editable: true, enriched: {}, systemFields: {}, choices: {},
    system: { ...defaults.feat, ...system }
  });
  const rootClass = html => html.match(/<div class="(kd20-sheet kd20-item-sheet[^"]*)"/)?.[1];

  const ordinary = render({});
  check("ordinary feat: not greyed, no dormant banner",
    rootClass(ordinary) === "kd20-sheet kd20-item-sheet" && !ordinary.includes("kd20-dormant-banner"), rootClass(ordinary));
  check("ordinary feat: Devotion fields present but empty",
    /name="system.deity" value=""/.test(ordinary) && /name="system.vow" value=""/.test(ordinary));

  const devoted = render({ deity: "Kael", vow: "marked by Kael, exclusive worship" });
  check("Devotion feat shows its deity and vow",
    devoted.includes('value="Kael"') && devoted.includes('value="marked by Kael, exclusive worship"'));
  check("faithful Devotion feat is not greyed", !rootClass(devoted).includes("kd20-dormant"));

  const lapsed = render({ deity: "Kael", vow: "marked by Kael", dormant: true });
  check("dormant feat: sheet greyed and banner shown",
    rootClass(lapsed).includes("kd20-dormant") && lapsed.includes("kd20-dormant-banner"));
  check("dormant feat: the toggle renders checked", /name="system.dormant"\s*checked/.test(lapsed));
  check("feat sheet renders with no NaN/undefined/null", badText(lapsed).length === 0, badText(lapsed).join(","));

  // The character sheet's feat list greys a dormant feat too.
  const sheetSrc = fs.readFileSync(new URL("../templates/actor/character.hbs", import.meta.url), "utf8");
  const listSrc = sheetSrc.match(/\{\{#each feats as \|item\|\}\}[\s\S]*?\{\{\/each\}\}/)[0];
  const list = Handlebars.compile(listSrc)({ editable: true, saveLabels: {}, feats: [
    { id: "a", name: "Weapon Master", img: "x", system: { ...defaults.feat } },
    { id: "b", name: "Smite", img: "x", system: { ...defaults.feat, deity: "Kael", dormant: true } }
  ] });
  const rows = list.split("<li").slice(1);
  check("character sheet: ordinary feat row unchanged (not greyed, no Devotion tag)",
    !rows[0].includes("kd20-dormant") && !rows[0].includes("Devotion"));
  check("character sheet: dormant Devotion feat row greyed and tagged",
    rows[1].includes("kd20-dormant") && rows[1].includes("Devotion (Kael)") && rows[1].includes("dormant"));
}

console.log("\n=== v0.9.0 C: Specialization Die size + GM modifier ===");
{
  const actor = stubActor();
  const cardFor = state => compile("../templates/chat/roll-card.hbs")(roll.buildCardContext(state));
  /** The state exactly as v0.8.0 stored it: no specDieSize, no modifier. */
  const asV080 = state => { const s = { ...state }; delete s.specDieSize; delete s.modifier; return s; };

  // SAFETY NET: None + 0 must be identical to today, for every roll kind.
  for ( const [kind, run] of [
    ["check", () => roll.rollCheck({ actor, statKey: "str", target: 13, specDieSize: "", modifier: 0 })],
    ["save", () => roll.rollSave({ actor, saveKey: "standFirm", target: 13, specDieSize: "", modifier: 0 })],
    ["attack", () => roll.rollAttack({ actor, weapon: stubWeapon("Sword", { damageDie: "d6" }), target: 13 })]
  ] ) {
    harness.reset();
    harness.faces = [11, 4];
    await run();
    const state = lastState();
    check(`${kind}, None + 0: only ${kind === "attack" ? "1d20, 1d6 (damage)" : "1d20"} rolled`,
      harness.formulas.join(",") === (kind === "attack" ? "1d20,1d6" : "1d20"), harness.formulas.join(","));
    check(`${kind}, None + 0: specDie null, modifier 0`, state.specDie === null && state.modifier === 0);
    check(`${kind}, None + 0: total unchanged (${roll.computeTotal(asV080(state))})`,
      roll.computeTotal(state) === roll.computeTotal(asV080(state)));
    check(`${kind}, None + 0: card HTML byte-identical to the v0.8.0 card`,
      lastHtml() === cardFor(asV080(state)));
    check(`${kind}, None + 0: no Specialization or Modifier row`,
      !lastHtml().includes("Specialization") && !lastHtml().includes("Modifier"));
  }

  // Defaults: calling with no options at all is also None + 0.
  harness.reset();
  harness.faces = [11];
  await roll.rollCheck({ actor, statKey: "str", target: 13 });
  check("omitted options default to no spec die, modifier 0",
    harness.formulas.join(",") === "1d20" && lastState().specDie === null && lastState().modifier === 0);

  // Old cards (v0.8.0 states with a spec die) still label it d6.
  const oldCard = roll.buildCardContext({ kind: "check", label: "x", statKey: "str", statBonus: 2, d20: 10,
    specDie: 4, actionDice: [], target: null });
  check("a pre-v0.9.0 card with a spec die still reads 'Specialization d6'",
    oldCard.parts.some(p => p.label === "Specialization d6" && p.value === 4));

  // Each size rolls ONE die of that size, and the card says so.
  for ( const size of ["d6", "d8", "d10", "d12"] ) {
    harness.reset();
    harness.faces = [10, 5];
    await roll.rollCheck({ actor, statKey: "str", target: 13, specDieSize: size });
    check(`${size} pick: rolls 1d20 then 1${size}, card label 'Specialization ${size}', total 10+2+5 = 17`,
      harness.formulas.join(",") === `1d20,1${size}`
      && lastHtml().includes(`<th>Specialization ${size}</th>`)
      && lastState().specDieSize === size && roll.computeTotal(lastState()) === 17,
      `${harness.formulas.join(",")} total ${roll.computeTotal(lastState())}`);
  }
  harness.reset();
  harness.faces = [10, 7];
  await roll.rollAttack({ actor, weapon: stubWeapon("Sword", { damageDie: "d6" }), specDieSize: "d8", target: null });
  check("attack with d8 spec die rolls 1d8", harness.formulas.join(",") === "1d20,1d8", harness.formulas.join(","));
  harness.reset();
  harness.faces = [10, 7];
  await roll.rollSave({ actor, saveKey: "standFirm", specDieSize: "d10", target: null });
  check("save with d10 spec die rolls 1d10", harness.formulas.join(",") === "1d20,1d10", harness.formulas.join(","));

  // GM modifier.
  harness.reset();
  harness.faces = [10];
  await roll.rollCheck({ actor, statKey: "str", target: 13, modifier: 3 });
  check("+3 modifier: total 10 + 2 + 3 = 15", roll.computeTotal(lastState()) === 15);
  check("+3 modifier: shown on the card as a +3 Modifier row (not a die)",
    /<th>Modifier<\/th>\s*<td>\s*\+3\s*<\/td>/.test(lastHtml()), lastHtml().match(/Modifier[\s\S]{0,60}/)?.[0]);
  check("+3 modifier: card total reads 15", /Total<\/th>\s*<td>15</.test(lastHtml()));
  const minus = roll.buildCardContext({ ...lastState(), modifier: -5 });
  check("-5 modifier: row reads -5 and total drops to 7",
    minus.parts.some(p => p.label === "Modifier" && p.value === -5 && !p.isDie) && minus.total === 7);
  check("+3 modifier can turn a Fail into a Success (12 vs 13 -> 15 vs 13)",
    roll.buildCardContext({ ...lastState(), modifier: 0 }).tier.key === "fail" && lastState() && roll.buildCardContext(lastState()).tier.key === "success");

  // Dialog parsing.
  const r = roll.readDialogOptions;
  check("dialog: None -> no die, blank modifier -> 0",
    JSON.stringify(r({ specDieSize: "", modifier: "" })) === JSON.stringify({ specDieSize: "", modifier: 0 }));
  check("dialog: d12 and -3 pass through", r({ specDieSize: "d12", modifier: -3 }).specDieSize === "d12"
    && r({ specDieSize: "d12", modifier: -3 }).modifier === -3);
  check("dialog: unknown size -> none; junk modifier -> 0; 2.6 -> 3",
    r({ specDieSize: "d20" }).specDieSize === "" && r({ modifier: "abc" }).modifier === 0 && r({ modifier: 2.6 }).modifier === 3);

  // The real prompts, with DialogV2 stubbed to "submit" a chosen form.
  let dialogHtml = "";
  let submit = {};
  foundry.applications.api = { DialogV2: { input: async ({ content }) => { dialogHtml = content; return submit; } } };
  game.user = { isGM: true };
  submit = { target: "14", specDieSize: "d8", modifier: 3 };
  const checkOpts = await roll.promptRollOptions("Strength Check");
  check("promptRollOptions returns target, specDieSize and modifier (no useSpecDie)",
    JSON.stringify(checkOpts) === JSON.stringify({ target: 14, specDieSize: "d8", modifier: 3 }), JSON.stringify(checkOpts));
  check("dialog: a specDieSize select with None/d6/d8/d10/d12, None selected, no checkbox",
    /<select[^>]*name="specDieSize"/.test(dialogHtml) && !dialogHtml.includes("useSpecDie")
    && ["", "d6", "d8", "d10", "d12"].every(v => dialogHtml.includes(`<option value="${v}"`))
    && /<option value="" selected>None<\/option>/.test(dialogHtml));
  check("dialog: Depth Training / Mastery note and modifier field present",
    dialogHtml.includes("d8/d10 = Depth Training, d12 = Mastery")
    && /<input[^>]*type="number" name="modifier" value="0"/.test(dialogHtml)
    && dialogHtml.includes("Modifier (situational ±, e.g. ±1/3/5 or in between)"));
  check("dialog: untrained, no 'trained' note", !dialogHtml.includes("This Save is trained"));
  // Core rules v0.45: a trained Save's dialog opens with a d6 picked.
  submit = { target: "", specDieSize: "d6", modifier: 0 };
  await roll.promptRollOptions("Stand Firm Save", "Attacker's total / DC", { specDieSize: "d6" });
  check("trained Save dialog: d6 selected, None not selected, trained note shown",
    /<option value="d6" selected>d6<\/option>/.test(dialogHtml) && /<option value="">None<\/option>/.test(dialogHtml)
    && (dialogHtml.match(/ selected/g) ?? []).length === 1 && dialogHtml.includes("This Save is trained, so a d6 is picked"));
  await roll.promptRollOptions("Stand Firm Save", "DC", { specDieSize: "d20" });
  check("dialog: an unknown default die falls back to None",
    /<option value="" selected>None<\/option>/.test(dialogHtml) && !dialogHtml.includes("This Save is trained"));
  submit = { target: "", specDieSize: "", modifier: 0 };
  const atkOpts = await roll.promptAttackOptions("Sword Attack", []);
  check("promptAttackOptions returns specDieSize and modifier alongside the target fields",
    atkOpts.specDieSize === "" && atkOpts.modifier === 0 && atkOpts.target === null && !("useSpecDie" in atkOpts),
    JSON.stringify(atkOpts));

  // Spend Action Dice on a d8 + modifier card: the button logic is size-agnostic.
  harness.reset();
  harness.faces = [10, 6];     // d20 10, d8 6; + str 2 + mod 3 = 21 vs AC 25 -> Fail
  const weapon = stubWeapon("Sword", { damageDie: "2d8" });
  await roll.rollAttack({ actor, weapon, target: 25, specDieSize: "d8", modifier: 3 });
  const first = harness.posted.at(-1);
  check("d8 + mod card: Fail at 21 vs 25, no damage yet", roll.computeTotal(lastState()) === 21
    && lastState().damage.dieResult === null);
  const flags = { ...first.flags.kd20 };
  const message = { getFlag: (s, k) => flags[k], setFlag: async (s, k, v) => { flags[k] = v; } };
  globalThis.fromUuid = async () => actor;
  actor.system.actionDice.value = 3;
  harness.formulas = [];
  harness.faces = [5, 4, 2, 3];  // 2 Action Dice 5 + 4 -> 30 vs 25 Success; 2d8 damage 2 + 3
  await roll.spendActionDice(message, 2);
  const spent = lastState();
  check("spend 2 Action Dice: 1 more card, pool 3 -> 1, old card superseded",
    harness.posted.length === 2 && actor.system.actionDice.value === 1 && flags.superseded === true);
  check("spend keeps the d8 spec die and the modifier: total 10+2+6+3+5+4 = 30",
    roll.computeTotal(spent) === 30 && spent.specDie === 6 && spent.specDieSize === "d8" && spent.modifier === 3);
  check("re-posted card: Specialization d8 and Modifier rows, Success, 2d8 damage 5 + str 2 = 7",
    lastHtml().includes("Specialization d8") && /<th>Modifier<\/th>/.test(lastHtml())
    && lastHtml().includes("re-posted") && /Damage total<\/th>\s*<td>7</.test(lastHtml()),
    harness.formulas.join(","));
  check("spend rolled only 2d6 then the 2d8 damage (no re-roll of d20/spec die)",
    harness.formulas.join(",") === "2d6,2d8", harness.formulas.join(","));
  check("re-posted card renders with no NaN/undefined/null", badText(lastHtml()).length === 0, badText(lastHtml()).join(","));
  check("no warnings raised during any roll", harness.warnings.length === 0, harness.warnings.join(" | "));
}

console.log("\n=== v0.11.0 phase 1: active-feat slots + sheet button ===");
{
  const active = await import("../module/dice/active-feat.mjs");
  const feat = data => new models.feat(data, { parent: null });

  // Passive feats are untouched: the default is not active.
  const plain = feat({});
  check("feat default: not active, checked, opposed by AC, single scope, no payload",
    plain.isActive === false && plain.rollMode === "checked" && plain.defense.type === "ac"
    && plain.payload.scope === "single" && !plain.payload.damage.enabled && plain.payload.state.lever === ""
    && plain.cost.actionDice === 0 && plain.cost.oncePerCombat === false);
  check("passive feat: no slots described", active.describeActiveFeat(plain) === null);

  // The worked mappings of core rules v0.47 validate against the schema.
  const BOLT = { isActive: true, grantsSpecializationDie: true, rollStat: "int",
    defense: { type: "ac" }, payload: { damage: { enabled: true, die: "d8", stat: "int" } },
    escalation: { precisionDie: "d8", followUp: true } };
  const BLAST = { isActive: true, grantsSpecializationDie: false, rollStat: "int",
    defense: { type: "save", save: "evade" },
    payload: { scope: "area", damage: { enabled: true, die: "d6", stat: "int" } },
    escalation: { precisionDie: "d6", followUp: true } };
  const RATTLED = { isActive: true, rollStat: "cha", defense: { type: "save", save: "beBrave" },
    payload: { state: { name: "Rattled", lever: "modifier", value: -3, effect: "on its next action" } },
    escalation: { axis: "magnitude", decisive: "−5 and it cannot simply ignore you" } };
  const TAUNT = { isActive: true, rollStat: "cha", cost: { actionDice: 1 }, defense: { type: "save", save: "beBrave" },
    payload: { state: { name: "Taunted", lever: "permission", effect: "must direct its next action at you" } },
    escalation: { axis: "duration", decisive: "cannot ignore you for a second round" } };
  const RUSH = { isActive: true, rollMode: "unchecked", amountDie: "actionDie",
    cost: { actionDice: 1, oncePerCombat: true }, defense: { type: "self" }, payload: { heal: { enabled: true } } };
  for ( const [name, data] of Object.entries({ BOLT, BLAST, RATTLED, TAUNT, RUSH }) ) {
    const err = schemas.feat.validate({ ...defaults.feat, ...data,
      cost: { ...defaults.feat.cost, ...data.cost },
      defense: { ...defaults.feat.defense, ...data.defense },
      payload: foundry.utils.mergeObject(foundry.utils.deepClone(defaults.feat.payload), data.payload ?? {}),
      escalation: { ...defaults.feat.escalation, ...data.escalation } });
    check(`${name}: five-slot data validates`, !err, String(err));
  }
  check("a State's Ladder value is capped at ±5",
    Boolean(schemas.feat.validate({ ...defaults.feat,
      payload: { ...defaults.feat.payload, state: { ...defaults.feat.payload.state, value: -7 } } })));
  check("an unknown Opposed-by is rejected",
    Boolean(schemas.feat.validate({ ...defaults.feat, defense: { ...defaults.feat.defense, type: "will" } })));

  // Button label: Attack for checked-vs-AC, Activate otherwise.
  check("Bolt's button reads Attack", feat(BOLT).activateLabel === "Attack" && feat(BOLT).isAttack);
  check("Blast / Rattled / Adrenaline Rush buttons read Activate",
    [BLAST, RATTLED, RUSH].every(d => feat(d).activateLabel === "Activate"));
  check("unchecked feat is always opposed by self", feat({ ...RUSH, defense: { type: "ac" } }).effectiveDefense === "self");

  // The slot description the activation card shows.
  const bolt = active.describeActiveFeat(feat(BOLT));
  check("Bolt: d20 + Intelligence + Specialization Die vs. AC",
    bolt.roll === "Checked — d20 + Intelligence + Specialization Die" && bolt.opposed === "the target's AC", bolt.roll);
  check("Bolt: d8 + Intelligence damage, Precision d8",
    bolt.payload[0] === "Damage: d8 + Intelligence" && bolt.escalation.includes("Precision d8 on Decisive/Supreme"));
  const blast = active.describeActiveFeat(feat(BLAST));
  check("Blast: vs. Evade Save, area, and NO Precision Die even if one is set",
    blast.opposed === "the target's Evade Save" && /^Area/.test(blast.scope)
    && !blast.escalation.some(l => /Precision/.test(l)) && !blast.roll.includes("Specialization"));
  const rattled = active.describeActiveFeat(feat(RATTLED));
  check("Rattled: Be Brave Save, Modifier-State −3, Decisive text",
    rattled.opposed === "the target's Be Brave Save" && rattled.payload[0] === "State: Rattled — −3; on its next action"
    && rattled.escalation.includes("Decisive: −5 and it cannot simply ignore you"), rattled.payload.join("|"));
  const taunt = active.describeActiveFeat(feat(TAUNT));
  check("Taunt: costs 1 Action Die; Permission note",
    /Cost: 1 Action Die$/.test(taunt.trigger) && taunt.payload[0] === "State: Taunted — must direct its next action at you",
    `${taunt.trigger} | ${taunt.payload[0]}`);
  const rush = active.describeActiveFeat(feat(RUSH));
  check("Adrenaline Rush: unchecked, self, heal by the Action Die, once per combat, no escalation",
    rush.unchecked && rush.opposed === "nothing — self" && rush.payload[0] === "Heal: Spent Action Die (d6) HP"
    && /1 Action Die, once per combat/.test(rush.trigger) && rush.escalation.length === 0, JSON.stringify(rush));

  // Feat sheet: the Active Feat section appears only when ticked.
  const featSheet = compile("../templates/item/feat.hbs");
  const renderSheet = system => featSheet({ document: { name: "Bolt", img: "x.svg" }, editable: true,
    enriched: {}, systemFields: {}, choices: {}, system });
  const passiveHtml = renderSheet(plain);
  {
    // v0.12.0 phase 3: the Depth Training / Mastery dropdown.
    const cfg = await import("../module/config.mjs");
    const labels = cur => cfg.specDieOptions(cur).map(o => o.label);
    check("specDieOptions(d6): terse labels — d6 · current, d8 · next step, d10 · skips 1, d12 · skips 2",
      JSON.stringify(labels("d6")) === JSON.stringify(["d6 · current", "d8 · next step", "d10 · skips 1", "d12 · skips 2"]),
      JSON.stringify(labels("d6")));
    check("specDieOptions(d10): d12 is the next step, lower rungs bare and still selectable, d10 selected",
      JSON.stringify(labels("d10")) === JSON.stringify(["d6", "d8", "d10 · current", "d12 · next step"])
      && cfg.specDieOptions("d10").filter(o => o.selected).map(o => o.value).join() === "d10");
    check("specDieOptions(d12): nothing above, all four offered",
      JSON.stringify(labels("d12")) === JSON.stringify(["d6", "d8", "d10", "d12 · current"]));
    const withDie = featSheet({ document: { name: "Bolt", img: "x.svg" }, editable: true, enriched: {}, systemFields: {},
      choices: {}, system: feat({ ...BOLT, specDieSize: "d8" }), specDieOptions: cfg.specDieOptions("d8") });
    check("feat sheet: a die-granting feat shows the Specialization Die dropdown, four options, d8 selected",
      withDie.includes('name="system.specDieSize"') && (withDie.match(/<option value="d\d+"/g) ?? []).length >= 4
      && /<option value="d8" selected>d8 · current</.test(withDie) && withDie.includes("Depth Training")
      && withDie.includes("20 XP a rung") && withDie.includes("30 XP"));
    const noDie = featSheet({ document: { name: "Blast", img: "x.svg" }, editable: true, enriched: {}, systemFields: {},
      choices: {}, system: feat({ ...BOLT, grantsSpecializationDie: false }), specDieOptions: cfg.specDieOptions("d6") });
    check("feat sheet: a feat with no die has no dropdown", !noDie.includes('name="system.specDieSize"')
      && noDie.includes("grants no Specialization Die"));
    // v0.13.0: the "Applies to initiative" box, gated like the dropdown.
    check("feat sheet: a die-granting feat shows the Applies to initiative box (unticked) and its hint",
      withDie.includes('name="system.appliesToInitiative"') && withDie.includes("Applies to initiative")
      && withDie.includes("added to initiative automatically")
      && !/name="system\.appliesToInitiative"\s+checked/.test(withDie));
    check("feat sheet: a feat with no die has no Applies to initiative box",
      !noDie.includes('name="system.appliesToInitiative"'));
    const initTicked = featSheet({ document: { name: "Battle Awareness", img: "x.svg" }, editable: true, enriched: {},
      systemFields: {}, choices: {}, system: feat({ ...BOLT, appliesToInitiative: true }),
      specDieOptions: cfg.specDieOptions("d6") });
    check("feat sheet: Applies to initiative renders ticked when set",
      /name="system\.appliesToInitiative"\s+checked/.test(initTicked));
    const itemSheetSrc = fs.readFileSync(new URL("../module/sheets/item-sheet.mjs", import.meta.url), "utf8");
    check("item sheet passes specDieOptions(system.specDieSize) for feats",
      /context\.specDieOptions = specDieOptions\(this\.document\.system\.specDieSize\)/.test(itemSheetSrc));
  }
  check("feat sheet: passive feat shows only the Active tick",
    passiveHtml.includes('name="system.isActive"') && !passiveHtml.includes("1 · Trigger"));
  const boltHtml = renderSheet(feat(BOLT));
  check("feat sheet: active checked feat shows all five slots",
    ["1 · Trigger", "2 · Roll", "3 · Opposed by", "4 · Payload", "5 · Escalation"].every(h => boltHtml.includes(h))
    && boltHtml.includes('name="system.rollStat"') && boltHtml.includes('name="system.payload.damage.die" value="d8"'));
  const rushHtml = renderSheet(feat(RUSH));
  check("feat sheet: unchecked feat hides stat, defense and escalation pickers",
    rushHtml.includes('name="system.amountDie"') && !rushHtml.includes('name="system.rollStat"')
    && !rushHtml.includes('name="system.defense.type"') && !rushHtml.includes('name="system.escalation.precisionDie"'));
  check("feat sheet (active) renders with no NaN/undefined/null",
    [boltHtml, rushHtml, renderSheet(feat(RATTLED))].every(h => badText(h).length === 0));

  // Character sheet: a button on active feats only, and none on a dormant one.
  const sheetSrc = fs.readFileSync(new URL("../templates/actor/character.hbs", import.meta.url), "utf8");
  const listSrc = sheetSrc.match(/\{\{#each feats as \|item\|\}\}[\s\S]*?\{\{\/each\}\}/)[0];
  // The same map KD20CharacterSheet._prepareContext builds.
  const featButtons = (feats, used = () => false) => Object.fromEntries(feats
    .filter(f => f.system.isActive && !f.system.dormant)
    .map(f => [f.id, { label: f.system.activateLabel, used: used(f) }]));
  const feats = [
    { id: "a", name: "Weapon Master", img: "x", system: plain },
    { id: "b", name: "Bolt", img: "x", system: feat(BOLT) },
    { id: "c", name: "Adrenaline Rush", img: "x", system: feat(RUSH) },
    { id: "d", name: "Smite", img: "x", system: feat({ ...BOLT, deity: "Kael", dormant: true }) }
  ];
  const sheetSrcActor = fs.readFileSync(new URL("../module/sheets/actor-sheet.mjs", import.meta.url), "utf8");
  check("actor sheet builds featButtons from isActive, dormant, activateLabel and usedThisCombat",
    /featButtons = Object\.fromEntries[\s\S]{0,120}isActive && !f\.system\.dormant[\s\S]{0,80}label: f\.system\.activateLabel, used: usedThisCombat\(f\)/
      .test(sheetSrcActor));
  const rows = Handlebars.compile(listSrc)({ editable: true, saveLabels: {}, feats, featButtons: featButtons(feats) })
    .split("<li").slice(1);
  check("character sheet: passive feat has no button", !rows[0].includes('data-action="activateFeat"'));
  {
    const d10 = [{ id: "e", name: "Bolt", img: "x", system: feat({ ...BOLT, specDieSize: "d10" }) },
      { id: "f", name: "Blast", img: "x", system: feat({ ...BOLT, grantsSpecializationDie: false, specDieSize: "d12" }) }];
    const r = Handlebars.compile(listSrc)({ editable: true, saveLabels: {}, feats: d10, featButtons: {} }).split("<li").slice(1);
    check("character sheet: feat row shows the stored die size (d10), and none for a no-die feat",
      /&middot; d10/.test(r[0]) && !/&middot; d6/.test(r[0]) && !/&middot; d1?\d\b/.test(r[1]), r.join(" | "));
  }
  check("character sheet: Bolt has an Attack button",
    /data-action="activateFeat"[^>]*>\s*Attack</.test(rows[1]), rows[1]);
  check("character sheet: Adrenaline Rush has an Activate button",
    /data-action="activateFeat"[^>]*>\s*Activate</.test(rows[2]) && !rows[2].includes("(used)"));
  const usedRows = Handlebars.compile(listSrc)({ editable: true, saveLabels: {}, feats,
    featButtons: featButtons(feats, f => f === feats[2]) }).split("<li").slice(1);
  check("character sheet: a once-per-combat feat used this combat reads 'Activate (used)', still clickable",
    /class="kd20-item-roll kd20-used" data-action="activateFeat"/.test(usedRows[2]) && usedRows[2].includes("Activate (used)")
    && usedRows[2].includes("Already used this combat") && !usedRows[2].includes("disabled"), usedRows[2]);
  check("character sheet: dormant active feat has no button", !rows[3].includes('data-action="activateFeat"'));
  const readOnly = Handlebars.compile(listSrc)({ editable: false, saveLabels: {},
    feats: [feats[1]], featButtons: featButtons([feats[1]]) });
  check("character sheet: no button when the sheet is not editable", !readOnly.includes("activateFeat"));

  // Activation of a feat not yet wired (an opposed capability, until phase 6):
  // an announcement card listing the slots.
  harness.reset();
  const actor = stubActor();
  const SCRAMBLE = { isActive: true, rollStat: "dex", defense: { type: "opposed", opposedStat: "dex" },
    payload: { state: { name: "Ahead", lever: "permission", effect: "you reach it first" } } };
  await active.activateFeat({ actor, feat: { name: "Scramble", uuid: "Item.Scramble", system: feat(SCRAMBLE) } });
  check("opposed-capability feat (v0.11.0 stub) posts one card and rolls nothing",
    harness.posted.length === 1 && harness.formulas.length === 0, harness.formulas.join(","));
  check("stub card names the feat and its five slots",
    ["Scramble", "Trigger", "Roll", "Opposed by", "Payload", "Escalation",
      "an opposed Dexterity roll (both roll)", "State: Ahead — you reach it first"]
      .every(s => lastHtml().includes(s)));
  check("stub card says it is rolled by hand: both sides, higher wins, ties to the defender",
    lastHtml().includes("Opposed contests are not automated yet")
    && lastHtml().includes("you roll d20 + Dexterity, each opponent rolls d20 + Dexterity")
    && lastHtml().includes("ties go to the defender"));
  check("system.json is v0.13.0, with the matching download URL",
    JSON.parse(fs.readFileSync(new URL("../system.json", import.meta.url), "utf8")).version === "0.13.0"
    && fs.readFileSync(new URL("../system.json", import.meta.url), "utf8").includes("/download/v0.13.0/kd20.zip"));
  check("activation card renders with no NaN/undefined/null", badText(lastHtml()).length === 0, badText(lastHtml()).join(","));
  harness.reset();
  await active.activateFeat({ actor, feat: { name: "Weapon Master", uuid: "Item.WM", system: plain } });
  check("activating a passive feat warns and posts nothing",
    harness.posted.length === 0 && harness.warnings.length === 1);
  harness.reset();
  await active.activateFeat({ actor, feat: { name: "Smite", uuid: "Item.S", system: feat({ ...BOLT, dormant: true }) } });
  check("activating a dormant feat warns and posts nothing",
    harness.posted.length === 0 && /dormant/.test(harness.warnings[0] ?? ""));
}

console.log("\n=== v0.11.0 phase 2: checked vs. AC (the attack path) ===");
{
  const active = await import("../module/dice/active-feat.mjs");
  const feat = (name, data) => ({ name, uuid: `Item.${name}`, system: new models.feat(data, { parent: null }) });
  const BOLT = { isActive: true, grantsSpecializationDie: true, rollStat: "int", defense: { type: "ac" },
    payload: { damage: { enabled: true, die: "d8", stat: "int" } },
    escalation: { precisionDie: "d8", followUp: true, decisive: "the trapping's rider State may apply" } };
  const bolt = feat("Bolt", BOLT);

  /** The stub actor with int +3, owning the given items. */
  const caster = (items = []) => {
    const a = stubActor();
    a.system.stats.int.bonus = 3;
    a.items = Object.assign([...items], { get: id => items.find(i => i.id === id) });
    return a;
  };
  let dialogHtml = "";
  let submit = {};
  foundry.applications.api = { DialogV2: { input: async ({ content }) => { dialogHtml = content; return submit; } } };
  game.user = { isGM: true, targets: [] };

  // Success: d20 10 + int 3 + d6 4 = 17 vs AC 13 -> margin 4. d8 6 + int 3 = 9.
  harness.reset();
  harness.faces = [10, 4, 6];
  submit = { target: "13", specDieSize: "d6", modifier: 0 };
  const actor = caster();
  await active.activateFeat({ actor, feat: bolt });
  let s = lastState();
  check("Bolt: the dialog opens with a d6 Specialization Die picked, with the feat note",
    /<option value="d6" selected>d6<\/option>/.test(dialogHtml)
    && dialogHtml.includes("This feat grants a Specialization Die, so a d6 is picked"));
  check("Bolt: rolls 1d20, 1d6 spec, then 1d8 damage — nothing else",
    harness.formulas.join(",") === "1d20,1d6,1d8", harness.formulas.join(","));
  {
    // v0.12.0: a feat trained to d10. The stub dialog submits whatever die it
    // opened with, as if the player just clicked Roll.
    const saved = foundry.applications.api.DialogV2;
    foundry.applications.api.DialogV2 = { input: async ({ content }) => {
      dialogHtml = content;
      const picked = content.match(/<option value="(d\d+)" selected>/)?.[1] ?? "";
      return { target: "13", specDieSize: picked, modifier: 0 };
    } };
    harness.reset();
    harness.faces = [10, 9, 6];
    await active.activateFeat({ actor: caster(), feat: feat("Bolt", { ...BOLT, specDieSize: "d10" }) });
    check("Bolt trained to d10: dialog opens with d10 picked and the roll uses 1d10",
      /<option value="d10" selected>d10<\/option>/.test(dialogHtml)
      && harness.formulas.join(",") === "1d20,1d10,1d8" && lastState().specDieSize === "d10"
      && lastHtml().includes("Specialization d10"), harness.formulas.join(","));
    foundry.applications.api.DialogV2 = saved;
  }
  check("Bolt: an attack state on Intelligence, labelled 'Bolt Attack', carrying the feat uuid",
    s.kind === "attack" && s.label === "Bolt Attack" && s.statKey === "int" && s.statBonus === 3
    && s.featUuid === "Item.Bolt" && !("weaponUuid" in s));
  check("Bolt: total 17 vs AC 13 -> Success, damage 6 + Intelligence 3 = 9",
    roll.computeTotal(s) === 17 && /kd20-tier-success/.test(lastHtml())
    && /Damage total<\/th>\s*<td>9</.test(lastHtml()) && lastHtml().includes("<th>Intelligence</th>"));
  check("Bolt Success: no Precision, no Follow-Up, no Decisive note",
    s.damage.precisionResult === null && !lastHtml().includes("Follow-Up") && !lastHtml().includes("rider State"));
  check("Bolt: no Action Dice spent (it has no cost); card renders clean",
    actor.system.actionDice.value === 3 && badText(lastHtml()).length === 0, badText(lastHtml()).join(","));

  // Decisive: 20 + 3 + 6 = 29 vs 13 -> +16. d8 5 + Precision d8 7 + 3 = 15.
  harness.reset();
  harness.faces = [20, 6, 5, 7];
  await active.activateFeat({ actor, feat: bolt });
  s = lastState();
  check("Bolt Decisive: Precision d8 rolled, damage 5 + 3 + 7 = 15",
    harness.formulas.join(",") === "1d20,1d6,1d8,1d8" && s.damage.precisionResult === 7
    && /Damage total<\/th>\s*<td>15</.test(lastHtml()) && lastHtml().includes("Precision d8"), harness.formulas.join(","));
  check("Bolt Decisive: Follow-Up offered instead of the Precision Die, Decisive note announced",
    lastHtml().includes("instead of\n      the Precision Die") || /Follow-Up<\/strong> instead of\s+the Precision Die/.test(lastHtml()));
  check("Bolt Decisive: the authored Decisive text is on the card, marked announced-only",
    /<strong>Decisive:<\/strong> the trapping(&#x27;|')s rider State may apply/.test(lastHtml())
    && lastHtml().includes("Announced only — the GM applies it."));

  // Miss: 2 + 3 + 1 = 6 vs 13. No damage rolled.
  harness.reset();
  harness.faces = [2, 1];
  await active.activateFeat({ actor, feat: bolt });
  check("Bolt miss: no damage rolled, no feat notes",
    harness.formulas.join(",") === "1d20,1d6" && lastState().damage.dieResult === null
    && !lastHtml().includes("kd20-feat-notes"));

  // Spend Action Dice to push a Bolt miss to Decisive: damage + Precision now roll.
  harness.reset();
  harness.faces = [10, 1];   // 10 + 3 + 1 = 14 vs AC 22 -> Fail
  submit = { target: "22", specDieSize: "d6", modifier: 0 };
  await active.activateFeat({ actor, feat: bolt });
  const flags = { ...harness.posted.at(-1).flags.kd20 };
  const message = { getFlag: (sc, k) => flags[k], setFlag: async (sc, k, v) => { flags[k] = v; } };
  globalThis.fromUuid = async () => actor;
  harness.formulas = [];
  harness.faces = [6, 6, 6, 3, 8];  // 3 Action Dice = 18 -> 32 vs 22 (+10 Decisive); d8 3, Precision 8
  await roll.spendActionDice(message, 3);
  check("Bolt + 3 Action Dice: the feat's d8 damage and Precision d8 roll on the re-post",
    harness.formulas.join(",") === "3d6,1d8,1d8" && lastState().damage.precisionResult !== null
    && lastHtml().includes("re-posted") && lastHtml().includes("rider State may apply"),
    harness.formulas.join(","));
  submit = { target: "13", specDieSize: "d6", modifier: 0 };

  // Several targets: one roll, Precision only where Decisive.
  harness.reset();
  harness.faces = [15, 4, 6, 8];   // 15 + 3 + 4 = 22: vs AC 10 (+12 Decisive), vs AC 20 (+2 Success)
  game.user.targets = [
    { name: "Goblin", document: { uuid: "Token.g" }, actor: { system: { ac: 10 } } },
    { name: "Ogre", document: { uuid: "Token.o" }, actor: { system: { ac: 20 } } }
  ];
  submit = { specDieSize: "d6", modifier: 0 };
  await active.activateFeat({ actor, feat: bolt });
  check("Bolt vs 2 targets: per-target tiers; Precision only on the Decisive one (6+3+8=17 vs 9)",
    lastState().targets.length === 2 && /Goblin[\s\S]*Decisive[\s\S]*17 dmg[\s\S]*Ogre[\s\S]*Success[\s\S]*9 dmg/.test(lastHtml()),
    lastHtml().match(/kd20-targets[\s\S]{0,900}/)?.[0]);
  check("Bolt vs 2 targets: the Decisive note names only the Goblin",
    /<strong>Decisive on Goblin:<\/strong>/.test(lastHtml()));
  game.user.targets = [];
  submit = { target: "13", specDieSize: "d6", modifier: 0 };

  // An area attack never rolls a Precision Die, even on a Decisive, even if one is set.
  harness.reset();
  harness.faces = [20, 6, 5];
  await active.activateFeat({ actor, feat: feat("Spray", { ...BOLT,
    payload: { scope: "area", damage: { enabled: true, die: "d8", stat: "int" } } }) });
  check("area AC feat: Decisive rolls no Precision Die; Follow-Up text does not mention it",
    harness.formulas.join(",") === "1d20,1d6,1d8" && lastState().damage.precisionDie === null
    && lastHtml().includes("Follow-Up") && !lastHtml().includes("Precision"), harness.formulas.join(","));

  // An AC feat with an announced State and no Follow-Up in its Escalation.
  harness.reset();
  harness.faces = [12];
  submit = { target: "13", specDieSize: "", modifier: 0 };
  await active.activateFeat({ actor, feat: feat("Hamstring", { isActive: true, rollStat: "str", defense: { type: "ac" },
    payload: { state: { name: "Slow", lever: "permission", effect: "Move or Action, not both", endsWhen: "end of its next turn" } },
    escalation: { followUp: false } }) });
  check("AC feat with a State, no damage: hit announces the State; no damage table, no Follow-Up",
    lastState().damage === null && harness.formulas.join(",") === "1d20"
    && lastHtml().includes("<strong>Effect:</strong> State: Slow — Move or Action, not both (ends: end of its next turn)")
    && !lastHtml().includes("kd20-damage") && !lastHtml().includes("Follow-Up"), lastHtml());

  // Smite / Wrath: damage rides a chosen weapon; Wrath costs 1 Action Die and adds a die.
  const mace = { id: "mace", type: "weapon", ...stubWeapon("Mace", { damageDie: "d6", attackStat: "str", damageStat: "str" }) };
  const knight = caster([mace]);
  const wrath = feat("Wrath", { isActive: true, grantsSpecializationDie: true, cost: { actionDice: 1 },
    defense: { type: "ac" }, payload: { damage: { enabled: true, source: "weapon", extraWeaponDie: true } },
    escalation: { followUp: true } });
  harness.reset();
  harness.faces = [12, 2, 4, 5];   // 12 + str 2 + 2 = 16 vs 13; mace d6 4, bonus d6 5
  submit = { target: "13", specDieSize: "d6", modifier: 0, weaponId: "mace" };
  await active.activateFeat({ actor: knight, feat: wrath });
  s = lastState();
  check("Wrath: the dialog offers a weapon picker",
    /<select id="kd20-weapon" name="weaponId">[\s\S]*<option value="mace">Mace<\/option>/.test(dialogHtml));
  check("Wrath: attacks with the weapon's stat and damage, labelled 'Wrath — Mace'",
    s.label === "Wrath — Mace" && s.statKey === "str" && s.weaponUuid === "Item.Mace" && s.featUuid === "Item.Wrath");
  check("Wrath: costs 1 Action Die (3 -> 2) and adds one bonus d6: 4 + 5 + str 2 = 11",
    knight.system.actionDice.value === 2 && harness.formulas.join(",") === "1d20,1d6,1d6,1d6"
    && /Bonus d6 \(paid\)/.test(lastHtml()) && /Damage total<\/th>\s*<td>11</.test(lastHtml()), harness.formulas.join(","));

  // Cannot pay: warn, no dialog, nothing rolled or posted.
  harness.reset();
  dialogHtml = "";
  knight.system.actionDice.value = 0;
  await active.activateFeat({ actor: knight, feat: wrath });
  check("Wrath with an empty pool: warns, opens no dialog, posts nothing",
    harness.posted.length === 0 && dialogHtml === "" && /costs 1 Action Die/.test(harness.warnings[0] ?? ""));
  // Cancelled dialog: nothing paid.
  harness.reset();
  knight.system.actionDice.value = 3;
  submit = null;
  await active.activateFeat({ actor: knight, feat: wrath });
  check("cancelling the dialog pays nothing and posts nothing",
    harness.posted.length === 0 && knight.system.actionDice.value === 3);
  // A weapon-riding feat with no weapon.
  harness.reset();
  await active.activateFeat({ actor: caster(), feat: wrath });
  check("weapon-riding feat on an actor with no weapon: warns, posts nothing",
    harness.posted.length === 0 && /has no weapon/.test(harness.warnings[0] ?? ""));

  // A plain weapon attack is unchanged by the refactor (already covered above), and
  // an old card with no followUpAllowed/extraDie fields still renders the same.
  const old = { version: 1, kind: "attack", label: "Sword Attack", statKey: "str", statBonus: 2, d20: 20,
    specDie: null, actionDice: [], target: 10, damage: { die: "d6", statKey: "str", statBonus: 2,
      precisionDie: "d6", dieResult: 3, precisionResult: 4 } };
  const oldHtml = compile("../templates/chat/roll-card.hbs")(roll.buildCardContext(old));
  check("pre-v0.11 attack card: Precision, Follow-Up 'instead of the Precision Die', total 9, clean",
    /Damage total<\/th>\s*<td>9</.test(oldHtml) && /Follow-Up<\/strong> instead of\s+the Precision Die/.test(oldHtml)
    && !oldHtml.includes("kd20-feat-notes") && badText(oldHtml).length === 0);
}

console.log("\n=== v0.11.0 phase 3: checked vs. a Save (the caster-vs-Save contest) ===");
{
  const active = await import("../module/dice/active-feat.mjs");
  const feat = (name, data) => ({ name, uuid: `Item.${name}`, system: new models.feat(data, { parent: null }) });
  const BLAST = { isActive: true, grantsSpecializationDie: false, rollStat: "int",
    defense: { type: "save", save: "evade" },
    payload: { scope: "area", damage: { enabled: true, die: "d6", stat: "int" } },
    escalation: { precisionDie: "d6", followUp: true, decisive: "the trapping's rider State" } };
  const RATTLED = { isActive: true, rollStat: "cha", defense: { type: "save", save: "beBrave" },
    payload: { state: { name: "Rattled", lever: "modifier", value: -3, effect: "on its next action" } },
    escalation: { axis: "magnitude", decisive: "−5 and it cannot simply ignore you" } };
  const TAUNT = { isActive: true, rollStat: "cha", cost: { actionDice: 1 }, defense: { type: "save", save: "beBrave" },
    payload: { state: { name: "Taunted", lever: "permission", effect: "must direct its next action at you",
      endsWhen: "after its next action" } },
    escalation: { axis: "duration", decisive: "cannot ignore you for a second round" } };

  const caster = () => { const a = stubActor(); a.system.stats.int.bonus = 3; a.system.stats.cha.bonus = 2; a.items = []; return a; };
  /** A KD20 target with the given Saves ({key: [statBonus, profile, trained]}) and 3 Action Dice. */
  const defender = (name, saves) => ({
    uuid: `Actor.${name}`, name, isOwner: true,
    system: {
      stats: { str: { bonus: 0 }, dex: { bonus: 1 }, con: { bonus: 0 }, int: { bonus: 0 }, wis: { bonus: 0 }, cha: { bonus: 0 } },
      actionDice: { value: 3, refresh: 3 },
      saves: Object.fromEntries(Object.entries(saves).map(([k, [statBonus, profile, trained]]) =>
        [k, { stat: "x", statBonus, profile, trained, specDieSize: trained ? "d6" : "" }])),
      gatewayName: "Warrior"
    },
    async update(diff) { this.system.actionDice.value = diff["system.actionDice.value"]; }
  });
  const token = (name, actor) => ({ name, document: { uuid: `Token.${name}` }, actor });
  let dialogHtml = "";
  let submit = { specDieSize: "", modifier: 0 };
  foundry.applications.api = { DialogV2: { input: async ({ content }) => { dialogHtml = content; return submit; } } };
  const htmlAt = i => harness.posted[i].content;
  const stateAt = i => harness.posted[i].flags.kd20.state;
  /** A chat-message stub over a posted card, with its own flags. */
  const messageFor = card => {
    const flags = { ...card.flags.kd20 };
    return { flags, getFlag: (sc, k) => flags[k], setFlag: async (sc, k, v) => { flags[k] = v; } };
  };
  /** fromUuid over the currently targeted tokens (token uuid -> token document with .actor). */
  const targetLookup = () => {
    const map = Object.fromEntries((game.user.targets ?? []).map(t => [t.document.uuid, { actor: t.actor }]));
    return async uuid => map[uuid] ?? null;
  };
  /** Activate a feat, then press the cast card's Roll Saves (Model B), if it posted one. */
  const castAndRoll = async options => {
    const lookup = targetLookup();
    const before = harness.posted.length;
    await active.activateFeat(options);
    const card = harness.posted[before];
    if ( card?.flags.kd20.state.kind !== "cast" ) return null;
    globalThis.fromUuid = lookup;
    const message = messageFor(card);
    await roll.rollCastSaves(message);
    return message;
  };

  // Blast at three targets: Goblin fails, Ogre (trained) ties and holds, a Statue has no KD20 Saves.
  const goblin = defender("Goblin", { evade: [1, 0, false] });
  const ogre = defender("Ogre", { evade: [0, 0, true] });
  game.user = { isGM: true, targets: [token("Goblin", goblin), token("Ogre", ogre), token("Statue", null)] };
  harness.reset();
  // cast d20 12 + int 3 = 15; damage d6 4 (+3 = 7); Goblin d20 5 + 1 = 6; Ogre d20 14 + trained d6 1 = 15.
  harness.faces = [12, 4, 5, 14, 1];
  await castAndRoll({ actor: caster(), feat: feat("Blast", BLAST) });
  check("Blast: dialog lists the targets and the Evade Save, no DC field",
    dialogHtml.includes("Evade Save") && dialogHtml.includes("<li>Goblin</li>") && !dialogHtml.includes('name="target"'));
  check("Blast: rolls cast d20, the d6 damage once, then each KD20 target's Save (trained d6 for the Ogre)",
    harness.formulas.join(",") === "1d20,1d6,1d20,1d20,1d6", harness.formulas.join(","));
  check("Blast: three cards — the cast, then a Save card per KD20 target",
    harness.posted.length === 3 && stateAt(0).kind === "cast" && stateAt(1).kind === "save" && stateAt(2).kind === "save");
  check("Blast cast card: total 15, Evade vs 15, the remembered targets, who rolls by hand",
    roll.computeTotal(stateAt(0)) === 15 && /Evade Save<\/strong> against <strong>15/.test(htmlAt(0))
    && htmlAt(0).includes("Targets: <strong>Goblin, Ogre</strong>") && htmlAt(0).includes("roll by hand: Statue")
    && JSON.stringify(stateAt(0).cast.targets.map(t => t.tokenUuid)) === '["Token.Goblin","Token.Ogre"]');
  check("Blast cast card: each failure takes d6 4 + Int 3 = 7; no Precision (area); no tier",
    /Each failure takes<\/th>\s*<td>7</.test(htmlAt(0)) && !htmlAt(0).includes("Precision")
    && !htmlAt(0).includes("kd20-tier"));
  check("Blast cast card (Model B): both a Spend Action Dice and a Roll Saves button",
    htmlAt(0).includes('data-action="kd20SpendActionDice"') && htmlAt(0).includes('data-action="kd20RollSaves"'));
  check("Goblin's card: 'Evade Save vs. Blast', target 15, fails — takes 7",
    stateAt(1).label === "Evade Save vs. Blast" && stateAt(1).target === 15
    && /<strong>Fails<\/strong>/.test(htmlAt(1)) && htmlAt(1).includes("takes 7 (d6 4, Intelligence +3)"), htmlAt(1));
  check("Goblin's card: caster's Success, so no Decisive rider; Spend button still offered",
    htmlAt(1).includes("<strong>Success</strong>") && !htmlAt(1).includes("rider") && htmlAt(1).includes("kd20SpendActionDice"));
  check("Ogre's card: trained d6 in the breakdown, 15 vs 15 tie holds — no effect",
    htmlAt(2).includes("Specialization d6") && /<strong>Holds<\/strong>/.test(htmlAt(2)) && !htmlAt(2).includes("takes"));
  check("Blast cards render with no NaN/undefined/null",
    [0, 1, 2].every(i => badText(htmlAt(i)).length === 0), [0, 1, 2].map(i => badText(htmlAt(i))).join("|"));

  // The Goblin spends 2 Action Dice on its Save: 6 + 5 + 5 = 16 vs 15 -> now holds.
  const flags = { ...harness.posted[1].flags.kd20 };
  const message = { getFlag: (sc, k) => flags[k], setFlag: async (sc, k, v) => { flags[k] = v; } };
  globalThis.fromUuid = async () => goblin;
  harness.formulas = [];
  harness.faces = [5, 5];
  await roll.spendActionDice(message, 2);
  check("defender spends 2 Action Dice on its Save: re-posted card now Holds, pool 3 -> 1",
    /<strong>Holds<\/strong>/.test(lastHtml()) && lastHtml().includes("re-posted") && goblin.system.actionDice.value === 1
    && harness.formulas.join(",") === "2d6", harness.formulas.join(","));

  // Model B: the caster pumps the cast with Action Dice, THEN rolls Saves against the final total.
  {
    const pumped = defender("Goblin", { evade: [1, 0, false] });
    game.user.targets = [token("Goblin", pumped)];
    const lookup = targetLookup();
    const mage = caster();
    harness.reset();
    harness.faces = [6, 4];          // cast 6 + 3 = 9; damage d6 4
    await active.activateFeat({ actor: mage, feat: feat("Blast", BLAST) });
    check("Model B: activating posts ONLY the cast card — no Save rolled yet",
      harness.posted.length === 1 && harness.formulas.join(",") === "1d20,1d6", harness.formulas.join(","));
    const castMsg = messageFor(harness.posted[0]);
    globalThis.fromUuid = async () => mage;
    harness.faces = [6, 5];          // 2 Action Dice: 9 + 11 = 20
    await roll.spendActionDice(castMsg, 2);
    check("Model B: caster spends 2 Action Dice on the cast — re-posted cast card, total 20, pool 3 -> 1, old card superseded",
      harness.posted.length === 2 && stateAt(1).kind === "cast" && roll.computeTotal(stateAt(1)) === 20
      && mage.system.actionDice.value === 1 && castMsg.flags.superseded === true
      && htmlAt(1).includes("re-posted") && htmlAt(1).includes('data-action="kd20RollSaves"'));
    check("Model B: the re-posted cast keeps the damage (not re-rolled) and the targets",
      harness.formulas.join(",") === "1d20,1d6,2d6" && stateAt(1).damage.dieResult === 4
      && stateAt(1).cast.targets[0].name === "Goblin", harness.formulas.join(","));
    // The superseded card's Roll Saves does nothing.
    globalThis.fromUuid = lookup;
    await roll.rollCastSaves(castMsg);
    check("Model B: Roll Saves on the superseded card does nothing", harness.posted.length === 2);
    // Roll Saves on the newest card: the Goblin resists 20, not 9.
    const finalMsg = messageFor(harness.posted[1]);
    harness.faces = [12];            // Goblin 12 + 1 = 13 — would hold vs 9, fails vs 20
    await roll.rollCastSaves(finalMsg);
    check("Model B: Roll Saves rolls the Goblin's Evade vs the boosted 20 — 13 fails, takes 7",
      harness.posted.length === 3 && stateAt(2).target === 20 && /<strong>Fails<\/strong>/.test(htmlAt(2))
      && htmlAt(2).includes("takes 7"), htmlAt(2));
    check("Model B: the cast card is closed once Saves are rolled", finalMsg.flags.savesRolled === true);
    await roll.rollCastSaves(finalMsg);
    check("Model B: pressing Roll Saves again rolls nothing more", harness.posted.length === 3);
    globalThis.fromUuid = async () => mage;
    harness.warnings = [];
    await roll.spendActionDice(finalMsg, 1);
    check("Model B: spending on a closed cast card is refused, pool unchanged",
      harness.posted.length === 3 && mage.system.actionDice.value === 1
      && /already rolled their Saves/.test(harness.warnings[0] ?? ""));
    // A target that has vanished: warn, roll the rest.
    game.user.targets = [token("Ghost", defender("Ghost", { evade: [0, 0, false] }))];
    harness.reset();
    harness.faces = [10, 3];
    await active.activateFeat({ actor: caster(), feat: feat("Blast", BLAST) });
    globalThis.fromUuid = async () => null;
    await roll.rollCastSaves(messageFor(harness.posted[0]));
    check("Model B: a target no longer found is skipped with a 'roll by hand' warning",
      harness.posted.length === 1 && /Ghost can no longer be found/.test(harness.warnings[0] ?? ""));

    // The chat hook: which cast-card buttons each viewer gets.
    const el = () => ({ removed: false, listeners: {}, remove() { this.removed = true; },
      addEventListener(t, f) { this.listeners[t] = f; }, setAttribute() {}, removeAttribute() {},
      append(n) { this.appended = n; } });
    globalThis.document ??= { createElement: () => ({}) };
    const render = ({ owner = true, superseded = false, savesRolled = false, pool = 2 } = {}) => {
      const parts = { spend: el(), rollSaves: el(), pending: el(), cast: el() };
      const html = { querySelectorAll: () => [], querySelector: sel => ({
        "[data-action='kd20SpendActionDice']": parts.spend, "[data-action='kd20RollSaves']": parts.rollSaves,
        ".kd20-cast-pending": parts.pending, ".kd20-cast": parts.cast })[sel] ?? null };
      const flags = { state: { kind: "cast", actorUuid: "Actor.m" }, superseded, savesRolled };
      globalThis.fromUuidSync = () => ({ isOwner: owner, system: { actionDice: { value: pool } } });
      roll.onRenderChatCard({ getFlag: (sc, k) => flags[k] }, html);
      return parts;
    };
    let p = render();
    check("chat hook, open cast card: owner keeps Spend and Roll Saves, both wired",
      !p.spend.removed && !p.rollSaves.removed && p.spend.listeners.click && p.rollSaves.listeners.click
      && !p.pending.removed && !p.cast.appended);
    p = render({ pool: 0 });
    check("chat hook, empty pool: Spend removed, Roll Saves kept", p.spend.removed && !p.rollSaves.removed);
    p = render({ savesRolled: true });
    check("chat hook, Saves rolled: both buttons removed, pending hint removed, 'Saves rolled' note added",
      p.spend.removed && p.rollSaves.removed && p.pending.removed && /Saves rolled/.test(p.cast.appended?.textContent ?? ""));
    p = render({ superseded: true });
    check("chat hook, superseded cast card: both buttons and the hint removed",
      p.spend.removed && p.rollSaves.removed && p.pending.removed);
    p = render({ owner: false });
    check("chat hook, a viewer who does not own the caster: no buttons", p.spend.removed && p.rollSaves.removed);
  }

  // Decisive cast: the rider is announced only for a target beaten by 10+.
  game.user.targets = [token("Goblin", defender("Goblin", { evade: [1, 0, false] }))];
  harness.reset();
  harness.faces = [20, 2, 3];      // cast 23; damage 2 + 3 = 5; Goblin 3 + 1 = 4 -> beaten by 19
  await castAndRoll({ actor: caster(), feat: feat("Blast", BLAST) });
  check("Blast beaten by 19: caster's Decisive, takes 5 (no Precision — area), rider announced",
    htmlAt(1).includes("<strong>Decisive</strong>") && htmlAt(1).includes("takes 5 (d6 2, Intelligence +3)")
    && /<strong>Decisive:<\/strong> the trapping(&#x27;|')s rider State/.test(htmlAt(1)), htmlAt(1));

  // Rattled: Success -> −3; Decisive -> authored text; Supreme with no text of its own -> Decisive + rider.
  const mark = () => defender("Bandit", { beBrave: [0, -3, false] });
  for ( const [d20, saveD20, want] of [[10, 8, "success"], [15, 3, "decisive"], [20, 1, "supreme"]] ) {
    game.user.targets = [token("Bandit", mark())];
    harness.reset();
    harness.faces = [d20, saveD20];    // cast d20 + cha 2; Bandit d20 - 3
    await castAndRoll({ actor: caster(), feat: feat("Rattled", RATTLED) });
    const html = htmlAt(1);
    const effect = html.includes("<strong>Effect:</strong> State: Rattled — −3; on its next action");
    if ( want === "success" ) check("Rattled Success: −3 announced, no Decisive text", effect && !html.includes("−5"), html);
    if ( want === "decisive" ) check("Rattled Decisive: −3 and the authored '−5 and it cannot simply ignore you'",
      effect && html.includes("<strong>Decisive:</strong> −5 and it cannot simply ignore you"), html);
    if ( want === "supreme" ) check("Rattled Supreme (no Supreme text): Decisive text plus a rider (GM's call)",
      effect && html.includes("<strong>Supreme:</strong> −5 and it cannot simply ignore you, plus a rider (GM"), html);
  }
  check("Rattled rolls no damage dice", harness.formulas.join(",") === "1d20,1d20", harness.formulas.join(","));

  // Taunt: costs 1 Action Die; a failed Be Brave announces the Permission.
  const guardian = caster();
  game.user.targets = [token("Orc", defender("Orc", { beBrave: [0, 0, false] }))];
  harness.reset();
  harness.faces = [14, 4];
  await castAndRoll({ actor: guardian, feat: feat("Taunt", TAUNT) });
  check("Taunt: costs 1 Action Die (3 -> 2)", guardian.system.actionDice.value === 2);
  check("Taunt: failed Be Brave announces 'must direct its next action at you', ends after its next action",
    htmlAt(1).includes("State: Taunted — must direct its next action at you (ends: after its next action)"), htmlAt(1));

  // No targets: the cast card alone, telling defenders to roll by hand.
  game.user.targets = [];
  harness.reset();
  harness.faces = [11];
  await castAndRoll({ actor: caster(), feat: feat("Rattled", RATTLED) });
  check("Rattled with no targets: one cast card, 'roll the Save by hand' note",
    harness.posted.length === 1 && htmlAt(0).includes("No targets — each defender rolls the Save by hand"));

  // No Save chosen: warn, nothing posted.
  harness.reset();
  await castAndRoll({ actor: caster(), feat: feat("Muddle", { ...RATTLED, defense: { type: "save", save: "" } }) });
  check("Save feat with no Save chosen: warns and posts nothing",
    harness.posted.length === 0 && /no Save is chosen/.test(harness.warnings[0] ?? ""));

  // A single-target Save feat with damage: Precision is rolled with the damage and counts only at 10+.
  const SEAR = { isActive: true, rollStat: "int", defense: { type: "save", save: "endure" },
    payload: { damage: { enabled: true, die: "d8", stat: "int" } }, escalation: { precisionDie: "d8" } };
  for ( const [saveD20, want] of [[10, 6], [2, 12]] ) {
    game.user.targets = [token("Troll", defender("Troll", { endure: [0, 0, false] }))];
    harness.reset();
    harness.faces = [16, 3, 6, saveD20];   // cast 19; d8 3 (+3 = 6); Precision 6
    await castAndRoll({ actor: caster(), feat: feat("Sear", SEAR) });
    check(`single-target Save feat, Troll saves ${saveD20} vs 19: takes ${want}`,
      htmlAt(1).includes(`takes ${want} (`), htmlAt(1));
  }
  check("single-target Save feat: cast card shows the conditional Precision row",
    htmlAt(0).includes("+ Precision d8 (beaten by 10+ only)"));

  // Checked vs. a static DC: the DC is pre-filled; Success applies the payload.
  const SHRUG = { isActive: true, rollStat: "con", defense: { type: "dc", dc: 12 },
    payload: { state: { name: "Steadied", lever: "permission", effect: "end one Modifier-State on yourself" } } };
  submit = { target: "12", specDieSize: "", modifier: 0 };
  harness.reset();
  harness.faces = [11];
  await castAndRoll({ actor: caster(), feat: feat("Shrug It Off", SHRUG) });
  check("DC feat: dialog pre-fills the DC 12",
    /name="target" step="1" value="12"/.test(dialogHtml), dialogHtml.match(/<input id="kd20-target"[^>]*>/)?.[0]);
  check("DC feat: 11 + con 0 = 11 vs DC 12 -> Fail, no effect announced",
    lastState().target === 12 && /kd20-tier-fail/.test(lastHtml()) && !lastHtml().includes("Steadied"));
  harness.reset();
  harness.faces = [15];
  await castAndRoll({ actor: caster(), feat: feat("Shrug It Off", SHRUG) });
  check("DC feat: 15 vs DC 12 -> Success, the State announced, card titled by the feat",
    lastState().label === "Shrug It Off" && lastHtml().includes("State: Steadied — end one Modifier-State on yourself"));
}

console.log("\n=== v0.11.0 phase 4: unchecked / self-effects, costs, once per combat ===");
{
  const active = await import("../module/dice/active-feat.mjs");
  /** A feat item stub with real flags, so once-per-combat can be recorded. */
  const feat = (name, data) => {
    const flags = {};
    return { name, uuid: `Item.${name}`, system: new models.feat(data, { parent: null }), flags,
      getFlag: (sc, k) => flags[k], async setFlag(sc, k, v) { flags[k] = v; } };
  };
  const RUSH = { isActive: true, rollMode: "unchecked", amountDie: "actionDie",
    trigger: "Once per combat scene, as the adrenaline hits.",
    cost: { actionDice: 1, oncePerCombat: true }, defense: { type: "self" }, payload: { heal: { enabled: true } } };
  const WARD = { isActive: true, rollMode: "unchecked", cost: { actionDice: 1 }, defense: { type: "self" },
    payload: { modifier: { value: -3, appliesTo: "on the attacker's roll, or +3 to an ally's Save against the effect" } } };
  /** A character with HP and an Action Dice pool. */
  const warrior = (hp = 10, pool = 3) => {
    const a = stubActor();
    a.name = "Warrior";
    a.system.actionDice.value = pool;
    a.system.hp = { value: hp, max: 19 };
    a.update = async function(diff) {
      if ( "system.actionDice.value" in diff ) this.system.actionDice.value = diff["system.actionDice.value"];
      if ( "system.hp.value" in diff ) this.system.hp.value = diff["system.hp.value"];
    };
    return a;
  };
  let confirmHtml = "";
  let confirmAnswer = true;
  foundry.applications.api = { DialogV2: {
    input: async () => ({}),
    confirm: async ({ content }) => { confirmHtml = content; return confirmAnswer; }
  } };
  game.user = { isGM: true, targets: [] };
  game.combat = null;

  check("Adrenaline Rush's real Action Die cost is 1; an amount-die feat with cost 0 still spends 1",
    feat("R", RUSH).system.actionDieCost === 1
    && feat("R0", { ...RUSH, cost: { actionDice: 0 } }).system.actionDieCost === 1
    && feat("W", WARD).system.actionDieCost === 1 && feat("B", { isActive: true }).system.actionDieCost === 0);

  // Out of combat: spend 1 Action Die, heal its roll.
  const w = warrior(10);
  const rush = feat("Adrenaline Rush", RUSH);
  harness.reset();
  harness.faces = [4];
  await active.activateFeat({ actor: w, feat: rush });
  check("Adrenaline Rush: asks first ('spend 1 Action Die')",
    confirmHtml.includes("Adrenaline Rush") && confirmHtml.includes("spend 1 Action Die"), confirmHtml);
  check("Adrenaline Rush: no d20 — rolls only the spent Action Die (1d6)",
    harness.formulas.join(",") === "1d6", harness.formulas.join(","));
  check("Adrenaline Rush: pool 3 -> 2, HP 10 -> 14",
    w.system.actionDice.value === 2 && w.system.hp.value === 14);
  check("Adrenaline Rush card: heal 4 from the spent die, HP 10 → 14 / 19, cost line",
    lastHtml().includes("4 HP (Spent Action Die (d6) 4)") && lastHtml().includes("10 → 14 / 19")
    && lastHtml().includes("Spent 1 Action Die · once per combat"), lastHtml());
  check("Adrenaline Rush card: no tier, no Spend button, says unchecked; renders clean",
    !lastHtml().includes("kd20-tier") && !lastHtml().includes("kd20SpendActionDice")
    && lastHtml().includes("Unchecked — no d20, no tier") && badText(lastHtml()).length === 0, badText(lastHtml()).join(","));
  check("Adrenaline Rush out of combat: nothing recorded (no combat to lock to)", rush.flags.usedInCombat === undefined);

  // The heal never exceeds max HP.
  const hurt = warrior(17);
  harness.reset();
  harness.faces = [6];
  await active.activateFeat({ actor: hurt, feat: feat("Adrenaline Rush", RUSH) });
  check("Adrenaline Rush at 17/19 rolling 6: heals to 19 (capped), card shows 17 → 19 / 19",
    hurt.system.hp.value === 19 && lastHtml().includes("17 → 19 / 19"));

  // In combat: once only; a new combat lifts the lock.
  game.combat = { id: "combat1" };
  const fighter = warrior(5);
  const rush2 = feat("Adrenaline Rush", RUSH);
  harness.reset();
  harness.faces = [3];
  await active.activateFeat({ actor: fighter, feat: rush2 });
  check("in combat, first use: heals, records the combat on the feat",
    fighter.system.hp.value === 8 && rush2.flags.usedInCombat === "combat1" && harness.posted.length === 1);
  check("the sheet helper sees it as used this combat", active.usedThisCombat(rush2) === true);
  harness.reset();
  await active.activateFeat({ actor: fighter, feat: rush2 });
  check("in combat, second use: warns, posts nothing, spends nothing",
    harness.posted.length === 0 && fighter.system.actionDice.value === 2 && fighter.system.hp.value === 8
    && /once per combat and has already been used/.test(harness.warnings[0] ?? ""));
  game.combat = { id: "combat2" };
  check("a new combat: no longer used", active.usedThisCombat(rush2) === false);
  harness.reset();
  harness.faces = [2];
  await active.activateFeat({ actor: fighter, feat: rush2 });
  check("a new combat: usable again, re-locked to the new combat",
    harness.posted.length === 1 && fighter.system.hp.value === 10 && rush2.flags.usedInCombat === "combat2");
  game.combat = null;
  check("no combat running: never 'used'", active.usedThisCombat(rush2) === false);

  // Cancel the confirm: nothing happens.
  const calm = warrior(10);
  confirmAnswer = false;
  harness.reset();
  await active.activateFeat({ actor: calm, feat: feat("Adrenaline Rush", RUSH) });
  check("cancelling the confirm: nothing spent, healed, rolled or posted",
    harness.posted.length === 0 && harness.formulas.length === 0 && calm.system.actionDice.value === 3 && calm.system.hp.value === 10);
  confirmAnswer = true;

  // An empty pool.
  const spent = warrior(10, 0);
  harness.reset();
  confirmHtml = "";
  await active.activateFeat({ actor: spent, feat: feat("Adrenaline Rush", RUSH) });
  check("empty pool: warns, no confirm, nothing posted",
    harness.posted.length === 0 && confirmHtml === "" && /costs 1 Action Die/.test(harness.warnings[0] ?? ""));

  // Ward: an unchecked feat that only announces a Modifier.
  const adept = warrior(10);
  harness.reset();
  await active.activateFeat({ actor: adept, feat: feat("Ward", WARD) });
  check("Ward: spends 1 Action Die, rolls nothing, HP untouched",
    adept.system.actionDice.value === 2 && harness.formulas.length === 0 && adept.system.hp.value === 10);
  check("Ward card: the Modifier announced, no HP row",
    lastHtml().includes("<strong>Effect:</strong> Modifier: −3 on the attacker")
    && lastHtml().includes("Announced only — the GM applies it.") && !lastHtml().includes("→"), lastHtml());

  // Once per combat holds for a CHECKED feat too.
  game.combat = { id: "combat3" };
  const once = feat("Last Stand", { isActive: true, rollStat: "str", cost: { oncePerCombat: true }, defense: { type: "dc", dc: 10 } });
  foundry.applications.api.DialogV2.input = async () => ({ target: "10", specDieSize: "", modifier: 0 });
  harness.reset();
  harness.faces = [12];
  await active.activateFeat({ actor: warrior(), feat: once });
  harness.faces = [12];
  await active.activateFeat({ actor: warrior(), feat: once });
  check("a checked once-per-combat feat: first use rolls, second is refused",
    harness.posted.length === 1 && /already been used/.test(harness.warnings[0] ?? ""));
  game.combat = null;
}

console.log("\n=== v0.11.0 phase 5: seeded active feats ===");
{
  const active = await import("../module/dice/active-feat.mjs");
  const { CONTENT_VERSION } = await import("../module/seed-content.mjs");
  check("CONTENT_VERSION is at least 11 (so worlds reseed the slots)", Number(CONTENT_VERSION) >= 11, CONTENT_VERSION);

  // Every key written in the seed — at any depth — must survive cleaning, so a
  // misspelt slot field cannot be silently dropped.
  const leafPaths = (obj, prefix = "") => Object.entries(obj ?? {}).flatMap(([k, v]) =>
    (v && (typeof v === "object") && !Array.isArray(v)) ? leafPaths(v, `${prefix}${k}.`) : [`${prefix}${k}`]);
  const dropped = [];
  for ( const entries of Object.values(PACK_CONTENT) ) for ( const e of entries ) {
    const cleaned = schemas[e.type].clean(utils.deepClone(e.system));
    for ( const path of leafPaths(e.system) ) {
      if ( utils.getProperty(cleaned, path) === undefined ) dropped.push(`${e.name}: ${path}`);
    }
  }
  check("no seeded field is dropped by the schema, at any depth", dropped.length === 0, dropped.join("; "));

  const seeded = Object.fromEntries(PACK_CONTENT["kd20.feats"].map(e =>
    [e.name, { name: e.name, uuid: `Compendium.${e.name}`, system: new models.feat(e.system, { parent: null }),
      flags: {}, getFlag(sc, k) { return this.flags[k]; }, async setFlag(sc, k, v) { this.flags[k] = v; } }]));
  const ACTIVE = ["Adrenaline Rush", "Bolt", "Blast", "Ward", "Taunt", "Guardian's Reach", "Rattled",
    "Smite", "Wrath of the Unbroken Blade"];
  const activeNames = Object.values(seeded).filter(f => f.system.isActive).map(f => f.name).sort();
  check("exactly the authored active feats are active", JSON.stringify(activeNames) === JSON.stringify([...ACTIVE].sort()),
    activeNames.join(", "));
  check("Crowd Control and Weapon Master stay descriptive (no button)",
    !seeded["Crowd Control"].system.isActive && !seeded["Weapon Master"]?.system.isActive);

  const d = name => active.describeActiveFeat(seeded[name].system);
  const s = name => seeded[name].system;
  check("seeded Bolt: Attack · d20 + Intelligence + Spec · AC · d8 + Intelligence · Precision d8, Follow-Up",
    s("Bolt").activateLabel === "Attack" && d("Bolt").roll === "Checked — d20 + Intelligence + Specialization Die"
    && d("Bolt").opposed === "the target's AC" && d("Bolt").payload[0] === "Damage: d8 + Intelligence"
    && s("Bolt").escalation.precisionDie === "d8" && s("Bolt").escalation.followUp);
  check("seeded Blast: d20 + Intelligence (no Spec) · Evade · d6 + Intelligence · area · no Precision",
    d("Blast").roll === "Checked — d20 + Intelligence" && d("Blast").opposed === "the target's Evade Save"
    && d("Blast").payload[0] === "Damage: d6 + Intelligence" && s("Blast").payload.scope === "area"
    && !s("Blast").escalation.precisionDie && /rider State/.test(s("Blast").escalation.decisive));
  check("seeded Rattled: d20 + Charisma · Be Brave · Modifier-State −3 · magnitude, −5 on Decisive, no cost",
    d("Rattled").roll === "Checked — d20 + Charisma" && d("Rattled").opposed === "the target's Be Brave Save"
    && d("Rattled").payload[0] === "State: Rattled — −3; on its next action" && s("Rattled").escalation.axis === "magnitude"
    && /^−5/.test(s("Rattled").escalation.decisive) && s("Rattled").actionDieCost === 0);
  check("seeded Taunt: 1 Action Die · d20 + Charisma · Be Brave · Permission 'must direct its next action at you' · duration",
    s("Taunt").actionDieCost === 1 && d("Taunt").opposed === "the target's Be Brave Save"
    && s("Taunt").payload.state.lever === "permission" && /must direct its next action at you/.test(d("Taunt").payload[0])
    && s("Taunt").escalation.axis === "duration" && /second round/.test(s("Taunt").escalation.decisive));
  check("seeded Adrenaline Rush: unchecked · Action Die amount · 1 AD, once per combat · self heal",
    d("Adrenaline Rush").unchecked && s("Adrenaline Rush").amountDie === "actionDie"
    && s("Adrenaline Rush").actionDieCost === 1 && s("Adrenaline Rush").cost.oncePerCombat
    && s("Adrenaline Rush").payload.heal.enabled && d("Adrenaline Rush").opposed === "nothing — self");
  check("seeded Ward: unchecked · 1 AD · Modifier −3 announced",
    d("Ward").unchecked && s("Ward").actionDieCost === 1 && /^Modifier: −3 on the attacker/.test(d("Ward").payload[0]));
  check("seeded Guardian's Reach: unchecked · 1 AD · free Evade Save announced",
    d("Guardian's Reach").unchecked && s("Guardian's Reach").actionDieCost === 1
    && /free Evade Save/.test(d("Guardian's Reach").payload[0]));
  check("seeded Smite: Devotion (Kael), 25 XP, Attack with the Spec Die, damage from a weapon, riders announced",
    s("Smite").deity === "Kael" && s("Smite").costXp === 25 && s("Smite").activateLabel === "Attack"
    && s("Smite").grantsSpecializationDie && s("Smite").payload.damage.source === "weapon"
    && /Prone/.test(s("Smite").escalation.decisive) && /unable to flee/.test(s("Smite").escalation.supreme));
  check("seeded Wrath: Devotion (Kael), 30 XP, 1 AD, weapon damage + one extra weapon die",
    s("Wrath of the Unbroken Blade").deity === "Kael" && s("Wrath of the Unbroken Blade").costXp === 30
    && s("Wrath of the Unbroken Blade").actionDieCost === 1
    && s("Wrath of the Unbroken Blade").payload.damage.extraWeaponDie);

  // The seeded feats activate end to end.
  let submit = { target: "13", specDieSize: "d6", modifier: 0 };
  foundry.applications.api = { DialogV2: { input: async () => submit, confirm: async () => true } };
  const hero = () => {
    const a = stubActor();
    a.system.stats.int.bonus = 3; a.system.stats.cha.bonus = 2;
    a.system.hp = { value: 10, max: 19 };
    a.items = [];
    a.update = async function(diff) {
      if ( "system.actionDice.value" in diff ) this.system.actionDice.value = diff["system.actionDice.value"];
      if ( "system.hp.value" in diff ) this.system.hp.value = diff["system.hp.value"];
    };
    return a;
  };
  game.user = { isGM: true, targets: [] };
  game.combat = null;

  harness.reset();
  harness.faces = [20, 6, 5, 7];
  await active.activateFeat({ actor: hero(), feat: seeded.Bolt });
  check("seeded Bolt fires: 1d20, 1d6, 1d8, Precision 1d8 on a Decisive; 5 + 3 + 7 = 15",
    harness.formulas.join(",") === "1d20,1d6,1d8,1d8" && /Damage total<\/th>\s*<td>15</.test(lastHtml()),
    harness.formulas.join(","));

  const foe = { uuid: "Actor.Foe", name: "Foe", isOwner: true, system: {
    stats: { str: { bonus: 0 }, dex: { bonus: 0 }, con: { bonus: 0 }, int: { bonus: 0 }, wis: { bonus: 0 }, cha: { bonus: 0 } },
    actionDice: { value: 0, refresh: 0 },
    saves: { evade: { stat: "dex", statBonus: 0, profile: 0, trained: false },
      beBrave: { stat: "cha", statBonus: 0, profile: 0, trained: false } }, gatewayName: "Warrior" } };
  game.user.targets = [{ name: "Foe", document: { uuid: "Token.Foe" }, actor: foe }];
  globalThis.fromUuid = async uuid => (uuid === "Token.Foe" ? { actor: foe } : null);
  const rollSavesOn = async card => {
    const flags = { ...card.flags.kd20 };
    await roll.rollCastSaves({ getFlag: (sc, k) => flags[k], setFlag: async (sc, k, v) => { flags[k] = v; } });
  };
  for ( const [name, faces, want] of [
    ["Blast", [15, 4, 3], ["Evade Save vs. Blast", "takes 7 (d6 4, Intelligence +3)", "rider State"]],
    ["Rattled", [15, 3], ["Be Brave Save vs. Rattled", "State: Rattled — −3; on its next action", "−5 instead"]],
    ["Taunt", [15, 3], ["Be Brave Save vs. Taunt", "must direct its next action at you", "second round"]]
  ] ) {
    harness.reset();
    harness.faces = faces;
    submit = { specDieSize: "", modifier: 0 };
    await active.activateFeat({ actor: hero(), feat: seeded[name] });
    await rollSavesOn(harness.posted[0]);
    const save = harness.posted[1]?.content ?? "";
    check(`seeded ${name}: cast, Roll Saves, the Foe fails — ${want.join(" / ")}`,
      want.every(w => save.replace(/&#x27;/g, "'").includes(w)), save);
  }
  game.user.targets = [];

  harness.reset();
  harness.faces = [5];
  const rusher = hero();
  await active.activateFeat({ actor: rusher, feat: seeded["Adrenaline Rush"] });
  check("seeded Adrenaline Rush: spends 1, heals 5 (10 -> 15), no d20",
    rusher.system.hp.value === 15 && rusher.system.actionDice.value === 2 && harness.formulas.join(",") === "1d6");

  harness.reset();
  const ward = hero();
  await active.activateFeat({ actor: ward, feat: seeded.Ward });
  check("seeded Ward: spends 1, announces −3, rolls nothing",
    ward.system.actionDice.value === 2 && harness.formulas.length === 0 && lastHtml().includes("Modifier: −3"));

  const mace = { id: "mace", type: "weapon", ...stubWeapon("Mace", { damageDie: "d6", attackStat: "str", damageStat: "str" }) };
  const paladin = hero();
  paladin.items = Object.assign([mace], { get: id => (id === "mace" ? mace : undefined) });
  submit = { target: "13", specDieSize: "d6", modifier: 0, weaponId: "mace" };
  harness.reset();
  harness.faces = [12, 2, 4];
  await active.activateFeat({ actor: paladin, feat: seeded.Smite });
  check("seeded Smite: an attack with the chosen Mace, str, d6 Spec, no Action Die spent",
    lastState().label === "Smite — Mace" && lastState().statKey === "str" && lastState().specDie === 2
    && paladin.system.actionDice.value === 3 && harness.formulas.join(",") === "1d20,1d6,1d6", harness.formulas.join(","));
  harness.reset();
  harness.faces = [12, 2, 4, 5];
  await active.activateFeat({ actor: paladin, feat: seeded["Wrath of the Unbroken Blade"] });
  check("seeded Wrath: spends 1 Action Die and adds the bonus weapon die: 4 + 5 + str 2 = 11",
    paladin.system.actionDice.value === 2 && /Damage total<\/th>\s*<td>11</.test(lastHtml()));
}

/* -------------------------------------------- */

console.log("\n=== v0.12.0: Depth Training / Mastery — data, call sites, seed ===");
{
  const fs = await import("node:fs");
  const field = schemas.feat.fields.specDieSize;
  const choices = Array.isArray(field.choices) ? field.choices : Object.keys(field.choices ?? {});
  check("feat.specDieSize: StringField, choices d6/d8/d10/d12, default d6",
    choices.join() === "d6,d8,d10,d12" && defaults.feat.specDieSize === "d6", JSON.stringify(choices));
  check("feat.specDieSize rejects a size off the ladder (d20)", (() => {
    try { new models.feat({ specDieSize: "d20" }, { parent: null, strict: true }); return false; } catch { return true; }
  })());

  const afSrc = fs.readFileSync(new URL("../module/dice/active-feat.mjs", import.meta.url), "utf8");
  const sites = afSrc.match(/specDieSize: feat\.system\.grantsSpecializationDie \? feat\.system\.specDieSize : ""/g) ?? [];
  check("active-feat.mjs: all three call sites read feat.system.specDieSize, none a literal d6",
    sites.length === 3 && !/grantsSpecializationDie \? "d6"/.test(afSrc), `${sites.length} sites`);

  // A feat with no die rolls none, whatever specDieSize says.
  const active = await import("../module/dice/active-feat.mjs");
  let opened = null;
  const savedDialog = foundry.applications.api.DialogV2;
  foundry.applications.api.DialogV2 = { input: async ({ content }) => {
    opened = content; return { target: "13", specDieSize: content.match(/<option value="(d\d+)" selected>/)?.[1] ?? "", modifier: 0 };
  } };
  game.user = { isGM: true, targets: [] };
  harness.reset();
  harness.faces = [10, 6];
  const a = stubActor();
  a.items = Object.assign([], { get: () => undefined });
  await active.activateFeat({ actor: a, feat: { name: "Zap", uuid: "Item.Zap", system: new models.feat({ isActive: true,
    grantsSpecializationDie: false, specDieSize: "d12", rollStat: "int", defense: { type: "ac" },
    payload: { damage: { enabled: true, die: "d6" } } }, { parent: null }) } });
  check("a feat with grantsSpecializationDie false rolls no Specialization Die even at specDieSize d12",
    /<option value="" selected>None<\/option>/.test(opened ?? "") && !harness.formulas.includes("1d12")
    && harness.formulas[0] === "1d20" && harness.formulas[1] !== "1d12", harness.formulas.join(","));
  foundry.applications.api.DialogV2 = savedDialog;

  // Trained Save carries its feat's rung into the Save.
  const ts = size => ({ type: "feat", name: "Trained Save", system: { specDieSize: size, mechanic: { kind: "trainedSave", save: "evade" } } });
  check("Trained Save at d10 -> saves.evade.specDieSize d10; untrained Saves ''; two copies -> the bigger die",
    makeCharacter([ts("d10")]).saves.evade.specDieSize === "d10" && makeCharacter([ts("d10")]).saves.endure.specDieSize === ""
    && makeCharacter([ts("d8"), ts("d12")]).saves.evade.specDieSize === "d12");

  const seeded = PACK_CONTENT["kd20.feats"].filter(f => f.system.grantsSpecializationDie);
  check(`seeded die-granting feats (${seeded.length}) all state specDieSize d6 explicitly`,
    seeded.length > 0 && seeded.every(f => f.system.specDieSize === "d6"),
    seeded.filter(f => f.system.specDieSize !== "d6").map(f => f.name).join(","));
  check("no seeded feat ships above d6", PACK_CONTENT["kd20.feats"].every(f => (f.system.specDieSize ?? "d6") === "d6"));
  const { CONTENT_VERSION } = await import("../module/seed-content.mjs");
  check("CONTENT_VERSION is at least 12 (Depth Training content)", Number(CONTENT_VERSION) >= 12, CONTENT_VERSION);
}

console.log("\n=== v0.12.0 phase 4: Depth Training / Mastery soft guards ===");
{
  const dt = await import("../module/depth-training.mjs");
  const notes = (from, to, otherMastered = 0) =>
    dt.dieStepNotes({ actorName: "Grush", featName: "Cleave", from, to, otherMastered });

  // The normal PC path posts nothing.
  check("one-rung steps (d6→d8, d8→d10, d10→d12 with the slot free) post no note",
    [["d6", "d8"], ["d8", "d10"], ["d10", "d12"]].every(([a, b]) => notes(a, b).length === 0));
  check("stepping down, or no change, posts no note",
    notes("d12", "d6").length === 0 && notes("d10", "d8").length === 0 && notes("d8", "d8").length === 0);
  // Skips.
  check("a skip (d6→d10, d6→d12, d8→d12) posts one skip note naming actor, feat and change",
    [["d6", "d10"], ["d6", "d12"], ["d8", "d12"]].every(([a, b]) => {
      const n = notes(a, b);
      return n.length === 1 && n[0].startsWith(`Grush: Cleave set ${a} → ${b} in one step`) && n[0].includes("one rung at a time");
    }));
  // Second d12.
  check("d10→d12 while another feat is at d12 posts the second-d12 note only",
    notes("d10", "d12", 1).length === 1 && notes("d10", "d12", 1)[0].includes("second feat at d12 (Mastery)"));
  check("d6→d12 with another d12 posts both notes", notes("d6", "d12", 1).length === 2);

  // masteredFeatNames: die-granting feats at d12 only, optionally excluding one.
  const it = (id, name, sys, type = "feat") => ({ id, name, type, system: { grantsSpecializationDie: true, ...sys } });
  const items = [it("a", "Cleave", { specDieSize: "d12" }), it("b", "Bolt", { specDieSize: "d12" }),
    it("c", "Ward", { specDieSize: "d12", grantsSpecializationDie: false }), it("d", "Taunt", { specDieSize: "d10" }),
    it("e", "Sword", { specDieSize: "d12" }, "weapon")];
  check("masteredFeatNames: counts die-granting feats at d12, ignores no-die feats and non-feats",
    dt.masteredFeatNames(items).join() === "Cleave,Bolt" && dt.masteredFeatNames(items, "a").join() === "Bolt");

  // The hooks, with just enough Foundry stubbed.
  const savedActor = globalThis.Actor, savedChat = globalThis.ChatMessage;
  const savedUser = game.user, savedUsers = game.users;
  globalThis.Actor = class {};
  const posted = [];
  globalThis.ChatMessage = { create: async data => { posted.push(data); return data; } };
  game.users = [{ id: "gm1", isGM: true }, { id: "gm2", isGM: true }, { id: "p1", isGM: false }];

  const actor = Object.assign(new Actor(), { name: "Grush" });
  const feat = (id, name, sys) => ({ id, name, type: "feat", parent: actor,
    system: { grantsSpecializationDie: true, specDieSize: "d6", ...sys } });
  const cleave = feat("a", "Cleave", {});
  const bolt = feat("b", "Bolt", { specDieSize: "d12" });
  actor.items = [cleave, bolt];

  const run = async (item, changes, { gm = true } = {}) => {
    const options = {};
    const result = dt.onPreUpdateItem(item, changes, options);
    game.user = { isActiveGM: gm };
    await dt.onUpdateItem(item, changes, options);
    return { options, result };
  };

  posted.length = 0;
  let r = await run(cleave, { system: { specDieSize: "d8" } });
  check("hook: a normal one-rung step attaches no note and posts nothing", !r.options.kd20DieStepNotes && posted.length === 0);

  posted.length = 0;
  actor.items = [cleave];
  r = await run(cleave, { system: { specDieSize: "d12" } });
  check("hook: d6→d12 (an NPC build) is never blocked — preUpdate returns nothing", r.result === undefined);
  check("hook: d6→d12 posts one GM-only whisper (both GMs, no player) naming the change",
    posted.length === 1 && JSON.stringify(posted[0].whisper) === '["gm1","gm2"]'
    && posted[0].content.includes("Grush: Cleave set d6 → d12 in one step") && posted[0].content.includes("nothing was blocked"));

  posted.length = 0;
  actor.items = [cleave, bolt];
  r = await run(feat("a", "Cleave", { specDieSize: "d10" }), { system: { specDieSize: "d12" } });
  check("hook: d10→d12 while Bolt is already d12 posts the second-d12 note",
    posted.length === 1 && posted[0].content.includes("second feat at d12"));

  posted.length = 0;
  r = await run(cleave, { system: { specDieSize: "d12" } }, { gm: false });
  check("hook: only the active GM's client posts (a player's client posts nothing)",
    posted.length === 0 && Array.isArray(r.options.kd20DieStepNotes));

  posted.length = 0;
  r = await run({ ...cleave, parent: null }, { system: { specDieSize: "d12" } });
  check("hook: a feat not on an actor (world / compendium item) posts nothing", posted.length === 0);
  r = await run(feat("x", "Blast", { grantsSpecializationDie: false }), { system: { specDieSize: "d12" } });
  check("hook: a feat with no Specialization Die posts nothing", posted.length === 0);
  r = await run(cleave, { name: "Cleave II" });
  check("hook: an edit that does not touch specDieSize posts nothing", posted.length === 0);
  posted.length = 0;
  const shady = Object.assign(new Actor(), { name: "<b>X</b>", items: [] });
  await run({ ...cleave, parent: shady }, { system: { specDieSize: "d12" } });
  check("hook: the chat note escapes actor names",
    posted.length === 1 && posted[0].content.includes("&lt;b&gt;X&lt;/b&gt;") && !posted[0].content.includes("<b>X"));

  globalThis.Actor = savedActor; globalThis.ChatMessage = savedChat;
  game.user = savedUser; game.users = savedUsers;

  // Registration and the standing sheet warning.
  const fs = await import("node:fs");
  const mainSrc = fs.readFileSync(new URL("../module/kd20.mjs", import.meta.url), "utf8");
  check("kd20.mjs registers the preUpdateItem and updateItem die-step hooks",
    mainSrc.includes('Hooks.on("preUpdateItem", depthTraining.onPreUpdateItem)')
    && mainSrc.includes('Hooks.on("updateItem", depthTraining.onUpdateItem)'));
  const dtSrc = fs.readFileSync(new URL("../module/depth-training.mjs", import.meta.url), "utf8");
  check("die-step hook whispers to GMs only, from the active GM, and never returns false",
    /whisper: game\.users\.filter\(u => u\.isGM\)/.test(dtSrc) && dtSrc.includes("game.user.isActiveGM")
    && !/return false/.test(dtSrc));

  const two = makeCharacter([{ type: "feat", id: "a", name: "Cleave", system: { grantsSpecializationDie: true, specDieSize: "d12", mechanic: {} } },
    { type: "feat", id: "b", name: "Bolt", system: { grantsSpecializationDie: true, specDieSize: "d12", mechanic: {} } }]);
  const one = makeCharacter([{ type: "feat", id: "a", name: "Cleave", system: { grantsSpecializationDie: true, specDieSize: "d12", mechanic: {} } }]);
  check("character model lists mastered feats (two at d12 -> both; one -> one)",
    two.masteredFeats.join() === "Cleave,Bolt" && one.masteredFeats.join() === "Cleave");
  const sheetSrc = fs.readFileSync(new URL("../module/sheets/actor-sheet.mjs", import.meta.url), "utf8");
  check("actor sheet: a soft masteryWarning when more than one feat is at d12 (not in featWarnings)",
    /masteryWarning = system\.masteredFeats\.length > 1[\s\S]{0,40}More than one feat is at d12 \(Mastery\)/.test(sheetSrc));
  const charSrc = fs.readFileSync(new URL("../templates/actor/character.hbs", import.meta.url), "utf8");
  const featsSection = charSrc.match(/\{\{#each feats as \|item\|\}\}[\s\S]*?<\/section>/)?.[0] ?? "";
  const savesBlock = charSrc.slice(0, charSrc.indexOf("{{#each feats as |item|}}"));
  check("character sheet: the mastery warning renders in the Feats section, not under Saves",
    featsSection.includes("{{masteryWarning}}") && !savesBlock.includes("masteryWarning"));
  {
    const out = Handlebars.compile(featsSection.replace(/^[\s\S]*?<\/ul>/, ""))({ masteryWarning: "More than one feat is at d12" });
    const none = Handlebars.compile(featsSection.replace(/^[\s\S]*?<\/ul>/, ""))({ masteryWarning: null });
    check("mastery warning shows only when set", out.includes('class="kd20-warning">More than one feat') && !none.includes("kd20-warning"));
  }
}

/* -------------------------------------------- */
/*  v0.13.0: Specialization Die on initiative   */
/* -------------------------------------------- */

console.log("\n=== v0.13.0: Specialization Die on initiative ===");
{
  const field = models.feat.schema.fields.appliesToInitiative;
  check("feat.appliesToInitiative is a BooleanField, default false",
    (field instanceof foundry.data.fields.BooleanField) && (field.initial === false)
    && (new models.feat({}, { parent: null }).appliesToInitiative === false));

  const seeded = name => PACK_CONTENT["kd20.feats"].find(f => f.name === name);
  check("seeded Battle Awareness is appliesToInitiative and grants a die",
    seeded("Battle Awareness")?.system.appliesToInitiative === true
    && seeded("Battle Awareness")?.system.grantsSpecializationDie === true);
  const threat = seeded("Threat Scan");
  check("seeded Threat Scan (if seeded) is appliesToInitiative",
    !threat || threat.system.appliesToInitiative === true, threat ? "seeded" : "not seeded");
  check("seeded Weapon Master is not appliesToInitiative",
    seeded("Weapon Master") && new models.feat(seeded("Weapon Master").system, { parent: null }).appliesToInitiative === false);
  const flagged = PACK_CONTENT["kd20.feats"].filter(f => f.system.appliesToInitiative).map(f => f.name).sort();
  check("only Battle Awareness / Threat Scan are seeded appliesToInitiative",
    flagged.every(n => ["Battle Awareness", "Threat Scan"].includes(n)), flagged.join(","));

  // The real initiative path, on a prepared character (dex 13 / wis 12 -> +1).
  const feat = (name, data) => ({ type: "feat", name, system: new models.feat(data, { parent: null }) });
  const withFeats = items => {
    const actor = { items };
    actor.system = makeCharacter(items, actor);
    return actor;
  };
  const ba = size => feat("Battle Awareness",
    { ...seeded("Battle Awareness").system, specDieSize: size });
  const bonus = withFeats([]).system.initiative.bonus;
  const base = `1d20 + ${bonus}`;
  const d8 = initiativeFormula(withFeats([ba("d8")]));
  check(`Battle Awareness d8 -> "${base} + 1d8"`,
    d8.formula === `${base} + 1d8` && d8.specDie === "d8" && d8.specDieSource === "Battle Awareness", JSON.stringify(d8));
  const d10 = initiativeFormula(withFeats([ba("d10")]));
  check(`train the feat, not the roll: Battle Awareness d10 -> "${base} + 1d10"`,
    d10.formula === `${base} + 1d10`, d10.formula);
  const plain = initiativeFormula(withFeats([feat("Weapon Master", seeded("Weapon Master").system)]));
  check(`no initiative feat -> plain "${base}" (no regression)`,
    plain.formula === base && plain.specDie === "", plain.formula);
  const noGrant = initiativeFormula(withFeats([feat("Odd", { grantsSpecializationDie: false, appliesToInitiative: true })]));
  check("appliesToInitiative without grantsSpecializationDie adds no die", noGrant.formula === base, noGrant.formula);
  const two = initiativeFormula(withFeats([ba("d6"), feat("Homebrew", { appliesToInitiative: true, specDieSize: "d12" })]));
  check("two initiative feats -> one die, the largest", two.formula === `${base} + 1d12`, two.formula);
  const nonKD20 = initiativeFormula({ items: [ba("d8")] });
  check("non-KD20 actor keeps the bare 1d20 fallback", nonKD20.formula === "1d20" && nonKD20.missing, nonKD20.formula);

  const combatSrc = fs.readFileSync(new URL("../module/documents/combat.mjs", import.meta.url), "utf8");
  check("combat: the round card reads the Spec Die from the roll's second die term",
    /specDieResult: specDie \? \(roll\.dice\[1\]\?\.total/.test(combatSrc));
  check("no Carousel-specific code in the system",
    !/carousel|combat-tracker-dock|combatDock/i.test(combatSrc + fs.readFileSync(new URL("../module/kd20.mjs", import.meta.url), "utf8")));

  const { CONTENT_VERSION } = await import("../module/seed-content.mjs");
  check("CONTENT_VERSION is at least 13 (initiative feats reseed)", Number(CONTENT_VERSION) >= 13, CONTENT_VERSION);
}

/* -------------------------------------------- */

console.log("\n" + (failures ? `*** ${failures} CHECK(S) FAILED ***` : "ALL CHECKS PASS"));
process.exitCode = failures ? 1 : 0;
