const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const duties = require("../data.js");
const {
  createDefaultState,
  escapeHtml,
  filterDuties,
  getFieldOperationRegions,
  getLevelLabel,
  getPartyLabel,
  getPreview,
  getVisibleRoles,
  normalizeText,
  renderCard,
  renderDetail,
  renderFieldSections
} = require("../app.js");

const projectRoot = path.join(__dirname, "..");
const arrDuties = duties.filter((duty) => duty.expansion === "ARR");
const hwDuties = duties.filter((duty) => duty.expansion === "HW");
const sbDuties = duties.filter((duty) => duty.expansion === "SB");
const sbStandardDuties = sbDuties.filter((duty) => duty.type !== "field");
const shbDuties = duties.filter((duty) => duty.expansion === "SHB");
const shbStandardDuties = shbDuties.filter((duty) => duty.type !== "field");
const fieldDuties = duties.filter((duty) => duty.type === "field");
const sbFieldDuties = fieldDuties.filter((duty) => duty.expansion === "SB");
const shbFieldDuties = fieldDuties.filter((duty) => duty.expansion === "SHB");
const ewDuties = duties.filter((duty) => duty.expansion === "EW");
const dtDuties = duties.filter((duty) => duty.expansion === "DT");

const ARR_RELEASE_GROUPS = [
  [
    "sastasha", "tam-tara-deepcroft", "copperbell-mines", "halatali", "thousand-maws-toto-rak",
    "haukke-manor", "brayfloxs-longstop", "sunken-temple-qarn", "cutters-cry", "stone-vigil",
    "dzemael-darkhold", "aurum-vale"
  ],
  [
    "castrum-meridianum", "praetorium", "wanderers-palace", "amdapor-keep", "bowl-of-embers-hard",
    "navel-hard", "howling-eye-hard", "binding-coil-turn-1", "binding-coil-turn-2",
    "binding-coil-turn-3", "binding-coil-turn-4", "binding-coil-turn-5"
  ],
  [
    "pharos-sirius", "copperbell-mines-hard", "haukke-manor-hard", "labyrinth-of-the-ancients",
    "thornmarch-hard", "relic-reborn-chimera", "relic-reborn-hydra"
  ],
  [
    "lost-city-amdapor", "halatali-hard", "brayfloxs-longstop-hard", "whorleater-hard",
    "battle-on-the-big-bridge", "second-coil-turn-1", "second-coil-turn-2", "second-coil-turn-3",
    "second-coil-turn-4"
  ],
  ["syrcus-tower", "striking-tree-hard", "hullbreaker-isle", "tam-tara-deepcroft-hard", "stone-vigil-hard"],
  [
    "snowcloak", "sastasha-hard", "sunken-temple-qarn-hard", "akh-afah-amphitheatre-hard",
    "dragons-neck", "final-coil-turn-1", "final-coil-turn-2", "final-coil-turn-3", "final-coil-turn-4"
  ],
  [
    "world-of-darkness", "keeper-of-the-lake", "wanderers-palace-hard", "amdapor-keep-hard",
    "chrysalis", "battle-in-the-big-keep"
  ]
];

const HW_RELEASE_GROUPS = [
  ["dusk-vigil", "thok-ast-thok-hard", "sohm-al", "aery", "vault", "limitless-blue-hard", "great-gubal-library"],
  [
    "aetherochemical-research-facility", "neverreap", "fractal-continuum", "singularity-reactor",
    "alexander-fist-of-the-father", "alexander-cuff-of-the-father", "alexander-arm-of-the-father",
    "alexander-burden-of-the-father"
  ],
  ["saint-mociannes-arboretum", "pharos-sirius-hard", "void-ark"],
  [
    "antitower", "lost-city-amdapor-hard", "containment-bay-s1t7", "alexander-fist-of-the-son",
    "alexander-cuff-of-the-son", "alexander-arm-of-the-son", "alexander-burden-of-the-son"
  ],
  ["sohr-khai", "hullbreaker-isle-hard", "final-steps-of-faith", "weeping-city-of-mhach"],
  [
    "xelphatol", "great-gubal-library-hard", "containment-bay-p1t6", "alexander-eyes-of-the-creator",
    "alexander-breath-of-the-creator", "alexander-heart-of-the-creator", "alexander-soul-of-the-creator"
  ],
  ["baelsars-wall", "sohm-al-hard", "containment-bay-z1t9", "dun-scaith"]
];

const ANEMOS_IDS = [
  "anemos-sabotender-corrido", "anemos-lord-of-anemos", "anemos-teles", "anemos-emperor-of-anemos",
  "anemos-callisto", "anemos-number", "anemos-jahannam", "anemos-amemet", "anemos-caym",
  "anemos-bombadeel", "anemos-serket", "anemos-judgmental-julika", "anemos-the-white-rider",
  "anemos-polyphemus", "anemos-simurghs-strider", "anemos-king-hazmat", "anemos-fafnir",
  "anemos-amarok", "anemos-lamashtu", "anemos-pazuzu"
];

const PAGOS_IDS = [
  "pagos-the-snow-queen", "pagos-taxim", "pagos-ash-dragon", "pagos-glavoid", "pagos-anapos",
  "pagos-hakutaku", "pagos-king-igloo", "pagos-asag", "pagos-surabhi", "pagos-king-arthro",
  "pagos-mindertaur", "pagos-eldertaur", "pagos-holy-cow", "pagos-hadhayosh", "pagos-horus",
  "pagos-arch-angra-mainyu", "pagos-copycat-cassie", "pagos-louhi"
];

const PYROS_IDS = [
  "pyros-leucosia", "pyros-flauros", "pyros-the-sophist", "pyros-graffiacane", "pyros-askalaphos",
  "pyros-grand-duke-batym", "pyros-aetolus", "pyros-lesath", "pyros-eldthurs", "pyros-iris",
  "pyros-lamebrix-strikebocks", "pyros-dux", "pyros-weeping-willow-lumber-jack", "pyros-glaukopis",
  "pyros-ying-yang", "pyros-skoll", "pyros-penthesilea"
];

const HYDATOS_IDS = [
  "hydatos-khalamari", "hydatos-stegodon", "hydatos-molech", "hydatos-piasa",
  "hydatos-frostmane", "hydatos-daphne", "hydatos-king-goldemar", "hydatos-leuke",
  "hydatos-barong", "hydatos-ceto", "hydatos-ovni", "hydatos-provenance-watcher"
];

const BALDESION_IDS = [
  "baldesion-art-owain", "baldesion-raiden", "baldesion-tristitia",
  "baldesion-absolute-virtue", "baldesion-proto-ozma"
];

const SB_RELEASE_GROUPS = [
  [
    "the-sirensong-sea", "shisui-of-the-violet-tides", "the-pool-of-tribute", "bardams-mettle",
    "doma-castle", "emanation", "castrum-abania", "ala-mhigo", "kugane-castle",
    "the-temple-of-the-fist", "the-royal-menagerie"
  ],
  ["deltascape-v10", "deltascape-v20", "deltascape-v30", "deltascape-v40"],
  ["the-drowned-city-of-skalla", "the-royal-city-of-rabanastre"],
  [
    "hells-lid", "the-fractal-continuum-hard", "the-jade-stoa", "sigmascape-v10",
    "sigmascape-v20", "sigmascape-v30", "sigmascape-v40"
  ],
  ANEMOS_IDS,
  ["the-swallows-compass", "castrum-fluminis", "the-ridorana-lighthouse"],
  ["the-great-hunt", ...PAGOS_IDS],
  [
    "the-burn", "saint-mociannes-arboretum-hard", "hells-kier", "alphascape-v10",
    "alphascape-v20", "alphascape-v30", "alphascape-v40"
  ],
  PYROS_IDS,
  ["the-ghimlyt-dark", "the-wreath-of-snakes", "the-orbonne-monastery"],
  HYDATOS_IDS,
  BALDESION_IDS,
  ["kugane-ohashi"]
];

const BOZJA_CE_IDS = [
  "bozja-the-baying-of-the-hounds", "bozja-the-shadow-of-deaths-hand", "bozja-kill-it-with-fire",
  "bozja-vigil-for-the-lost", "bozja-aces-high", "bozja-the-fires-of-war", "bozja-patriot-games",
  "bozja-the-final-furlong", "bozja-the-hunt-for-red-choctober", "bozja-beast-of-man",
  "bozja-trampled-under-hoof", "bozja-where-strode-the-behemoth", "bozja-metal-fox-chaos",
  "bozja-and-the-flames-went-higher", "bozja-rise-of-the-robots"
];

const ZADNOR_CE_IDS = [
  "zadnor-with-diremite-and-main", "zadnor-from-beyond-the-grave", "zadnor-on-serpents-wings",
  "zadnor-a-familiar-face", "zadnor-the-broken-blade", "zadnor-there-would-be-blood",
  "zadnor-time-to-burn", "zadnor-here-comes-the-cavalry", "zadnor-never-cry-wolf",
  "zadnor-head-of-the-snake", "zadnor-lean-mean-magitek-machines", "zadnor-looks-to-die-for",
  "zadnor-worn-to-a-shadow", "zadnor-feeling-the-burn", "zadnor-taking-the-lyons-share"
];

const BOZJA_IDS = [...BOZJA_CE_IDS, "bozja-castrum-lacus-litore", "bozja-delubrum-reginae"];
const ZADNOR_IDS = [...ZADNOR_CE_IDS, "zadnor-the-dalriada"];

const SHB_RELEASE_GROUPS = [
  [
    "holminster-switch", "dohn-mheg", "the-dancing-plague", "the-qitana-ravel", "malikahs-well",
    "mt-gulg", "the-crown-of-the-immaculate", "amaurot", "the-dying-gasp", "the-twinning",
    "akadaemia-anyder"
  ],
  ["edens-gate-resurrection", "edens-gate-descent", "edens-gate-inundation", "edens-gate-sepulture"],
  ["the-grand-cosmos", "the-copied-factory"],
  [
    "anamnesis-anyder", "cinder-drift", "edens-verse-fulmination", "edens-verse-furor",
    "edens-verse-iconoclasm", "edens-verse-refulgence"
  ],
  ["the-heroes-gauntlet", "the-seat-of-sacrifice", "the-puppets-bunker"],
  BOZJA_CE_IDS,
  ["bozja-castrum-lacus-litore"],
  [
    "matoyas-relict", "castrum-marinum", "edens-promise-umbra", "edens-promise-litany",
    "edens-promise-anamorphosis", "edens-promise-eternity"
  ],
  ["bozja-delubrum-reginae"],
  ["paglthan", "the-cloud-deck", "the-tower-at-paradigms-breach"],
  ZADNOR_CE_IDS,
  ["zadnor-the-dalriada"]
];

const EW_RELEASE_GROUPS = [
  [
    "tower-of-zot", "tower-of-babil", "the-dark-inside", "vanaspati", "ktisis-hyperboreia",
    "the-aitiascope", "the-mothercrystal", "the-dead-ends", "smileton", "the-final-day",
    "the-stigma-dreamscape"
  ],
  [
    "asphodelos-the-first-circle", "asphodelos-the-second-circle",
    "asphodelos-the-third-circle", "asphodelos-the-fourth-circle"
  ],
  ["alzadaals-legacy", "aglaia"],
  [
    "the-fell-court-of-troia", "storms-crown", "abyssos-the-fifth-circle",
    "abyssos-the-sixth-circle", "abyssos-the-seventh-circle", "abyssos-the-eighth-circle"
  ],
  ["lapis-manalis", "mount-ordeals", "euphrosyne"],
  [
    "the-aetherfont", "the-voidcast-dais", "anabaseios-the-ninth-circle",
    "anabaseios-the-tenth-circle", "anabaseios-the-eleventh-circle", "anabaseios-the-twelfth-circle"
  ],
  ["the-lunar-subterrane", "the-abyssal-fracture", "thaleia"],
  ["the-gilded-araya"]
];

const DT_RELEASE_GROUPS = [
  [
    "ihuykatumu", "worqor-zormor", "worqor-lar-dor", "the-skydeep-cenote", "vanguard",
    "origenics", "everkeep", "alexandria", "the-interphos", "tender-valley",
    "the-strayborough-deadwalk"
  ],
  [
    "aac-light-heavyweight-m1", "aac-light-heavyweight-m2",
    "aac-light-heavyweight-m3", "aac-light-heavyweight-m4"
  ],
  ["yuweyawata-field-station", "jeuno-the-first-walk"],
  [
    "the-underkeep", "recollection", "aac-cruiserweight-m1", "aac-cruiserweight-m2",
    "aac-cruiserweight-m3", "aac-cruiserweight-m4"
  ],
  ["the-meso-terminal", "the-ageless-necropolis", "san-doria-the-second-walk"],
  ["the-windward-wilds"],
  [
    "mistwake", "hell-on-rails", "aac-heavyweight-m1", "aac-heavyweight-m2",
    "aac-heavyweight-m3", "aac-heavyweight-m4"
  ],
  ["the-clyteum", "the-unmaking", "windurst-the-third-walk"]
];

function idsByType(entries, type) {
  return entries.filter((duty) => duty.type === type).map((duty) => duty.id).sort();
}

function countTypes(entries) {
  return Object.fromEntries(["dungeon", "trial", "raid", "alliance"].map((type) => [
    type,
    entries.filter((duty) => duty.type === type).length
  ]));
}

test("the catalog contains 351 entries with the approved ARR through DT totals", () => {
  assert.equal(duties.length, 351);
  assert.equal(arrDuties.length, 60);
  assert.equal(hwDuties.length, 40);
  assert.equal(sbStandardDuties.length, 39);
  assert.equal(sbDuties.length, 111);
  assert.equal(shbStandardDuties.length, 35);
  assert.equal(shbDuties.length, 68);
  assert.equal(ewDuties.length, 36);
  assert.equal(dtDuties.length, 36);
  assert.equal(fieldDuties.length, 105);
  assert.equal(sbFieldDuties.length, 72);
  assert.equal(shbFieldDuties.length, 33);
  assert.deepEqual(countTypes(arrDuties), { dungeon: 31, trial: 13, raid: 13, alliance: 3 });
  assert.deepEqual(countTypes(hwDuties), { dungeon: 18, trial: 7, raid: 12, alliance: 3 });
  assert.deepEqual(countTypes(sbStandardDuties), { dungeon: 15, trial: 9, raid: 12, alliance: 3 });
  assert.deepEqual(countTypes(shbStandardDuties), { dungeon: 13, trial: 7, raid: 12, alliance: 3 });
  assert.deepEqual(countTypes(ewDuties), { dungeon: 13, trial: 8, raid: 12, alliance: 3 });
  assert.deepEqual(countTypes(dtDuties), { dungeon: 13, trial: 8, raid: 12, alliance: 3 });
  assert.equal(arrDuties.filter((duty) => duty.level < 50).length, 12);
  assert.equal(arrDuties.filter((duty) => duty.level === 50).length, 48);
  assert.equal(hwDuties.filter((duty) => duty.level < 60).length, 7);
  assert.equal(hwDuties.filter((duty) => duty.level === 60).length, 33);
  assert.equal(sbStandardDuties.filter((duty) => duty.level < 70).length, 7);
  assert.equal(sbStandardDuties.filter((duty) => duty.level === 70).length, 32);
  assert.equal(shbStandardDuties.filter((duty) => duty.level < 80).length, 7);
  assert.equal(shbStandardDuties.filter((duty) => duty.level === 80).length, 28);
  assert.equal(ewDuties.filter((duty) => duty.level < 90).length, 7);
  assert.equal(ewDuties.filter((duty) => duty.level === 90).length, 29);
  assert.equal(dtDuties.filter((duty) => duty.level < 100).length, 7);
  assert.equal(dtDuties.filter((duty) => duty.level === 100).length, 29);
  assert.equal(fieldDuties.filter((duty) => duty.region === "Anemos").length, 20);
  assert.equal(fieldDuties.filter((duty) => duty.region === "Pagos").length, 18);
  assert.equal(fieldDuties.filter((duty) => duty.region === "Pyros").length, 17);
  assert.equal(fieldDuties.filter((duty) => duty.region === "Hydatos").length, 12);
  assert.equal(fieldDuties.filter((duty) => duty.region === "Baldesion Arsenal").length, 5);
  assert.equal(fieldDuties.filter((duty) => duty.region === "Bozja").length, 17);
  assert.equal(fieldDuties.filter((duty) => duty.region === "Zadnor").length, 16);
});

test("ARR catalog IDs exactly match the approved scope", () => {
  const expected = {
    dungeon: [
      "sastasha-hard", "stone-vigil-hard", "castrum-meridianum", "sastasha", "tam-tara-deepcroft",
      "copperbell-mines", "halatali", "thousand-maws-toto-rak", "haukke-manor", "brayfloxs-longstop",
      "sunken-temple-qarn", "cutters-cry", "stone-vigil", "dzemael-darkhold", "aurum-vale", "praetorium",
      "wanderers-palace", "amdapor-keep", "pharos-sirius", "copperbell-mines-hard", "haukke-manor-hard",
      "lost-city-amdapor", "halatali-hard", "brayfloxs-longstop-hard", "hullbreaker-isle",
      "tam-tara-deepcroft-hard", "snowcloak", "sunken-temple-qarn-hard", "keeper-of-the-lake",
      "wanderers-palace-hard", "amdapor-keep-hard"
    ],
    trial: [
      "bowl-of-embers-hard", "navel-hard", "howling-eye-hard", "thornmarch-hard", "relic-reborn-chimera",
      "relic-reborn-hydra", "whorleater-hard", "battle-on-the-big-bridge", "striking-tree-hard",
      "akh-afah-amphitheatre-hard", "dragons-neck", "chrysalis", "battle-in-the-big-keep"
    ],
    raid: [
      "binding-coil-turn-1", "binding-coil-turn-5", "final-coil-turn-4", "binding-coil-turn-2",
      "binding-coil-turn-3", "binding-coil-turn-4", "second-coil-turn-1", "second-coil-turn-2",
      "second-coil-turn-3", "second-coil-turn-4", "final-coil-turn-1", "final-coil-turn-2", "final-coil-turn-3"
    ],
    alliance: ["labyrinth-of-the-ancients", "syrcus-tower", "world-of-darkness"]
  };

  for (const [type, ids] of Object.entries(expected)) {
    assert.deepEqual(idsByType(arrDuties, type), [...ids].sort(), `Unexpected ARR ${type} catalog`);
  }
});

test("HW catalog IDs exactly match the approved scope", () => {
  const expected = {
    dungeon: [
      "dusk-vigil", "sohm-al", "aery", "vault", "great-gubal-library", "aetherochemical-research-facility",
      "neverreap", "fractal-continuum", "saint-mociannes-arboretum", "pharos-sirius-hard", "antitower",
      "lost-city-amdapor-hard", "sohr-khai", "hullbreaker-isle-hard", "xelphatol",
      "great-gubal-library-hard", "baelsars-wall", "sohm-al-hard"
    ],
    trial: [
      "thok-ast-thok-hard", "limitless-blue-hard", "singularity-reactor", "containment-bay-s1t7",
      "final-steps-of-faith", "containment-bay-p1t6", "containment-bay-z1t9"
    ],
    raid: [
      "alexander-fist-of-the-father", "alexander-cuff-of-the-father", "alexander-arm-of-the-father",
      "alexander-burden-of-the-father", "alexander-fist-of-the-son", "alexander-cuff-of-the-son",
      "alexander-arm-of-the-son", "alexander-burden-of-the-son", "alexander-eyes-of-the-creator",
      "alexander-breath-of-the-creator", "alexander-heart-of-the-creator", "alexander-soul-of-the-creator"
    ],
    alliance: ["void-ark", "weeping-city-of-mhach", "dun-scaith"]
  };

  for (const [type, ids] of Object.entries(expected)) {
    assert.deepEqual(idsByType(hwDuties, type), [...ids].sort(), `Unexpected HW ${type} catalog`);
  }
});

test("SB standard duties and Field Operation encounters exactly match the approved scope", () => {
  const expected = {
    dungeon: [
      "the-sirensong-sea", "shisui-of-the-violet-tides", "bardams-mettle", "doma-castle",
      "castrum-abania", "ala-mhigo", "kugane-castle", "the-temple-of-the-fist",
      "the-drowned-city-of-skalla", "hells-lid", "the-fractal-continuum-hard",
      "the-swallows-compass", "the-burn", "saint-mociannes-arboretum-hard", "the-ghimlyt-dark"
    ],
    trial: [
      "the-pool-of-tribute", "emanation", "the-royal-menagerie", "the-jade-stoa",
      "castrum-fluminis", "the-great-hunt", "hells-kier", "the-wreath-of-snakes", "kugane-ohashi"
    ],
    raid: [
      "deltascape-v10", "deltascape-v20", "deltascape-v30", "deltascape-v40",
      "sigmascape-v10", "sigmascape-v20", "sigmascape-v30", "sigmascape-v40",
      "alphascape-v10", "alphascape-v20", "alphascape-v30", "alphascape-v40"
    ],
    alliance: ["the-royal-city-of-rabanastre", "the-ridorana-lighthouse", "the-orbonne-monastery"]
  };

  for (const [type, ids] of Object.entries(expected)) {
    assert.deepEqual(idsByType(sbStandardDuties, type), [...ids].sort(), `Unexpected SB ${type} catalog`);
  }
  for (const [region, ids] of [
    ["Anemos", ANEMOS_IDS], ["Pagos", PAGOS_IDS], ["Pyros", PYROS_IDS],
    ["Hydatos", HYDATOS_IDS], ["Baldesion Arsenal", BALDESION_IDS]
  ]) {
    assert.deepEqual(
      fieldDuties.filter((duty) => duty.region === region).map((duty) => duty.id).sort(),
      [...ids].sort(),
      `Unexpected ${region} NM catalog`
    );
  }
  assert.ok(fieldDuties.some((duty) => duty.id === "pagos-mindertaur"));
  assert.ok(fieldDuties.some((duty) => duty.id === "pagos-eldertaur"));
  assert.equal(fieldDuties.filter((duty) => duty.id === "pyros-weeping-willow-lumber-jack").length, 1);
});

test("SHB standard duties and Field Operation encounters exactly match the approved scope", () => {
  const expected = {
    dungeon: [
      "holminster-switch", "dohn-mheg", "the-qitana-ravel", "malikahs-well", "mt-gulg",
      "amaurot", "the-twinning", "akadaemia-anyder", "the-grand-cosmos", "anamnesis-anyder",
      "the-heroes-gauntlet", "matoyas-relict", "paglthan"
    ],
    trial: [
      "the-dancing-plague", "the-crown-of-the-immaculate", "the-dying-gasp", "cinder-drift",
      "the-seat-of-sacrifice", "castrum-marinum", "the-cloud-deck"
    ],
    raid: [
      "edens-gate-resurrection", "edens-gate-descent", "edens-gate-inundation", "edens-gate-sepulture",
      "edens-verse-fulmination", "edens-verse-furor", "edens-verse-iconoclasm", "edens-verse-refulgence",
      "edens-promise-umbra", "edens-promise-litany", "edens-promise-anamorphosis", "edens-promise-eternity"
    ],
    alliance: ["the-copied-factory", "the-puppets-bunker", "the-tower-at-paradigms-breach"]
  };

  for (const [type, ids] of Object.entries(expected)) {
    assert.deepEqual(idsByType(shbStandardDuties, type), [...ids].sort(), `Unexpected SHB ${type} catalog`);
  }
  assert.deepEqual(
    shbFieldDuties.filter((duty) => duty.region === "Bozja").map((duty) => duty.id),
    BOZJA_IDS
  );
  assert.deepEqual(
    shbFieldDuties.filter((duty) => duty.region === "Zadnor").map((duty) => duty.id),
    ZADNOR_IDS
  );
  assert.equal(shbFieldDuties.filter((duty) => duty.mode === "Solo duel").length, 6);
  assert.equal(shbFieldDuties.filter((duty) => duty.mode === "Normal large-scale raid").length, 3);
  assert.ok(shbFieldDuties.every((duty) => duty.elementalNotes.length === 0 && duty.fieldNotes.length > 0));
});

test("EW catalog IDs exactly match the approved standard scope", () => {
  const expected = {
    dungeon: [
      "tower-of-zot", "tower-of-babil", "vanaspati", "ktisis-hyperboreia", "the-aitiascope",
      "the-dead-ends", "smileton", "the-stigma-dreamscape", "alzadaals-legacy",
      "the-fell-court-of-troia", "lapis-manalis", "the-aetherfont", "the-lunar-subterrane"
    ],
    trial: [
      "the-dark-inside", "the-mothercrystal", "the-final-day", "storms-crown", "mount-ordeals",
      "the-voidcast-dais", "the-abyssal-fracture", "the-gilded-araya"
    ],
    raid: [
      "asphodelos-the-first-circle", "asphodelos-the-second-circle", "asphodelos-the-third-circle",
      "asphodelos-the-fourth-circle", "abyssos-the-fifth-circle", "abyssos-the-sixth-circle",
      "abyssos-the-seventh-circle", "abyssos-the-eighth-circle", "anabaseios-the-ninth-circle",
      "anabaseios-the-tenth-circle", "anabaseios-the-eleventh-circle", "anabaseios-the-twelfth-circle"
    ],
    alliance: ["aglaia", "euphrosyne", "thaleia"]
  };

  for (const [type, ids] of Object.entries(expected)) {
    assert.deepEqual(idsByType(ewDuties, type), [...ids].sort(), `Unexpected EW ${type} catalog`);
  }
  assert.equal(ewDuties.some((duty) => duty.type === "field"), false);
});

test("DT catalog IDs exactly match the approved standard scope through patch 7.5", () => {
  const expected = {
    dungeon: [
      "ihuykatumu", "worqor-zormor", "the-skydeep-cenote", "vanguard", "origenics",
      "alexandria", "tender-valley", "the-strayborough-deadwalk", "yuweyawata-field-station",
      "the-underkeep", "the-meso-terminal", "mistwake", "the-clyteum"
    ],
    trial: [
      "worqor-lar-dor", "everkeep", "the-interphos", "recollection", "the-ageless-necropolis",
      "the-windward-wilds", "hell-on-rails", "the-unmaking"
    ],
    raid: [
      "aac-light-heavyweight-m1", "aac-light-heavyweight-m2", "aac-light-heavyweight-m3",
      "aac-light-heavyweight-m4", "aac-cruiserweight-m1", "aac-cruiserweight-m2",
      "aac-cruiserweight-m3", "aac-cruiserweight-m4", "aac-heavyweight-m1",
      "aac-heavyweight-m2", "aac-heavyweight-m3", "aac-heavyweight-m4"
    ],
    alliance: ["jeuno-the-first-walk", "san-doria-the-second-walk", "windurst-the-third-walk"]
  };

  for (const [type, ids] of Object.entries(expected)) {
    assert.deepEqual(idsByType(dtDuties, type), [...ids].sort(), `Unexpected DT ${type} catalog`);
  }
  assert.equal(dtDuties.some((duty) => duty.type === "field"), false);
  assert.deepEqual(
    dtDuties.find((duty) => duty.id === "aac-heavyweight-m2").bosses,
    ["Daring Devils: Red Hot", "Daring Devils: Deep Blue"]
  );
});

test("ARR follows leveling order and patch 2.0 through 2.5 release order", () => {
  const expectedOrder = ARR_RELEASE_GROUPS.flat();
  assert.equal(expectedOrder.length, 60);
  assert.equal(new Set(expectedOrder).size, 60);
  assert.deepEqual(arrDuties.map((duty) => duty.id), expectedOrder);
  for (let index = 1; index < arrDuties.length; index += 1) {
    assert.ok(arrDuties[index].level >= arrDuties[index - 1].level, `ARR level order breaks at ${arrDuties[index].id}`);
  }
  assert.deepEqual(
    arrDuties.filter((duty) => duty.type === "alliance").map((duty) => duty.id),
    ["labyrinth-of-the-ancients", "syrcus-tower", "world-of-darkness"]
  );
});

test("HW follows main-story leveling order and patch 3.0 through 3.5 release order", () => {
  const expectedOrder = HW_RELEASE_GROUPS.flat();
  assert.equal(expectedOrder.length, 40);
  assert.equal(new Set(expectedOrder).size, 40);
  assert.deepEqual(hwDuties.map((duty) => duty.id), expectedOrder);
  assert.deepEqual(duties.slice(0, 100).map((duty) => duty.id), [...ARR_RELEASE_GROUPS.flat(), ...expectedOrder]);
  for (let index = 1; index < hwDuties.length; index += 1) {
    assert.ok(hwDuties[index].level >= hwDuties[index - 1].level, `HW level order breaks at ${hwDuties[index].id}`);
  }
  assert.deepEqual(
    hwDuties.filter((duty) => duty.type === "alliance").map((duty) => duty.id),
    ["void-ark", "weeping-city-of-mhach", "dun-scaith"]
  );
});

test("SB follows main-story order, patches 4.0 through 4.56, and region release order", () => {
  const expectedOrder = SB_RELEASE_GROUPS.flat();
  assert.equal(expectedOrder.length, 111);
  assert.equal(new Set(expectedOrder).size, 111);
  assert.deepEqual(sbDuties.map((duty) => duty.id), expectedOrder);
  assert.deepEqual(duties.slice(0, 211).map((duty) => duty.id), [
    ...ARR_RELEASE_GROUPS.flat(),
    ...HW_RELEASE_GROUPS.flat(),
    ...expectedOrder
  ]);
  for (let index = 1; index < sbDuties.length; index += 1) {
    assert.ok(sbDuties[index].level >= sbDuties[index - 1].level, `SB level order breaks at ${sbDuties[index].id}`);
  }
  assert.deepEqual(
    sbStandardDuties.filter((duty) => duty.type === "alliance").map((duty) => duty.id),
    ["the-royal-city-of-rabanastre", "the-ridorana-lighthouse", "the-orbonne-monastery"]
  );
  assert.deepEqual(
    sbStandardDuties.filter((duty) => duty.type === "raid").map((duty) => duty.patch),
    ["4.01", "4.01", "4.01", "4.01", "4.2", "4.2", "4.2", "4.2", "4.4", "4.4", "4.4", "4.4"]
  );
});

test("SHB follows main-story order, patches 5.0 through 5.55, and region release order", () => {
  const expectedOrder = SHB_RELEASE_GROUPS.flat();
  assert.equal(expectedOrder.length, 68);
  assert.equal(new Set(expectedOrder).size, 68);
  assert.deepEqual(shbDuties.map((duty) => duty.id), expectedOrder);
  assert.deepEqual(duties.slice(0, 279).map((duty) => duty.id), [
    ...ARR_RELEASE_GROUPS.flat(),
    ...HW_RELEASE_GROUPS.flat(),
    ...SB_RELEASE_GROUPS.flat(),
    ...expectedOrder
  ]);
  for (let index = 1; index < shbDuties.length; index += 1) {
    assert.ok(shbDuties[index].level >= shbDuties[index - 1].level, `SHB level order breaks at ${shbDuties[index].id}`);
  }
  assert.deepEqual(
    shbStandardDuties.filter((duty) => duty.type === "alliance").map((duty) => duty.id),
    ["the-copied-factory", "the-puppets-bunker", "the-tower-at-paradigms-breach"]
  );
  assert.deepEqual(
    shbStandardDuties.filter((duty) => duty.type === "raid").map((duty) => duty.patch),
    ["5.01", "5.01", "5.01", "5.01", "5.2", "5.2", "5.2", "5.2", "5.4", "5.4", "5.4", "5.4"]
  );
});

test("EW follows main-story order and patches 6.0 through 6.55", () => {
  const expectedOrder = EW_RELEASE_GROUPS.flat();
  assert.equal(expectedOrder.length, 36);
  assert.equal(new Set(expectedOrder).size, 36);
  assert.deepEqual(ewDuties.map((duty) => duty.id), expectedOrder);
  assert.deepEqual(duties.slice(0, 315).map((duty) => duty.id), [
    ...ARR_RELEASE_GROUPS.flat(),
    ...HW_RELEASE_GROUPS.flat(),
    ...SB_RELEASE_GROUPS.flat(),
    ...SHB_RELEASE_GROUPS.flat(),
    ...expectedOrder
  ]);
  for (let index = 1; index < ewDuties.length; index += 1) {
    assert.ok(ewDuties[index].level >= ewDuties[index - 1].level, `EW level order breaks at ${ewDuties[index].id}`);
  }
  assert.deepEqual(
    ewDuties.filter((duty) => duty.type === "alliance").map((duty) => duty.id),
    ["aglaia", "euphrosyne", "thaleia"]
  );
  assert.deepEqual(
    ewDuties.filter((duty) => duty.type === "raid").map((duty) => duty.patch),
    ["6.01", "6.01", "6.01", "6.01", "6.2", "6.2", "6.2", "6.2", "6.4", "6.4", "6.4", "6.4"]
  );
  assert.deepEqual(
    ewDuties.filter((duty) => duty.type === "trial").map((duty) => duty.patch),
    ["6.0", "6.0", "6.0", "6.2", "6.3", "6.4", "6.5", "6.55"]
  );
});

test("DT follows quest-verified main-story order and patches 7.0 through 7.5", () => {
  const expectedOrder = DT_RELEASE_GROUPS.flat();
  assert.equal(expectedOrder.length, 36);
  assert.equal(new Set(expectedOrder).size, 36);
  assert.deepEqual(dtDuties.map((duty) => duty.id), expectedOrder);
  assert.deepEqual(duties.map((duty) => duty.id), [
    ...ARR_RELEASE_GROUPS.flat(),
    ...HW_RELEASE_GROUPS.flat(),
    ...SB_RELEASE_GROUPS.flat(),
    ...SHB_RELEASE_GROUPS.flat(),
    ...EW_RELEASE_GROUPS.flat(),
    ...expectedOrder
  ]);
  for (let index = 1; index < dtDuties.length; index += 1) {
    assert.ok(dtDuties[index].level >= dtDuties[index - 1].level, `DT level order breaks at ${dtDuties[index].id}`);
  }
  assert.deepEqual(
    dtDuties.filter((duty) => duty.type === "alliance").map((duty) => duty.id),
    ["jeuno-the-first-walk", "san-doria-the-second-walk", "windurst-the-third-walk"]
  );
  assert.deepEqual(
    dtDuties.filter((duty) => duty.type === "raid").map((duty) => duty.patch),
    ["7.01", "7.01", "7.01", "7.01", "7.2", "7.2", "7.2", "7.2", "7.4", "7.4", "7.4", "7.4"]
  );
  assert.deepEqual(
    dtDuties.filter((duty) => duty.type === "trial").map((duty) => duty.patch),
    ["7.0", "7.0", "7.0", "7.2", "7.3", "7.35", "7.4", "7.5"]
  );
  assert.deepEqual(
    dtDuties.filter((duty) => duty.type === "dungeon").map((duty) => duty.patch),
    ["7.0", "7.0", "7.0", "7.0", "7.0", "7.0", "7.0", "7.0", "7.1", "7.2", "7.3", "7.4", "7.5"]
  );
});

test("every duty has unique metadata, sources, and complete role guidance", () => {
  const ids = new Set();
  for (const duty of duties) {
    assert.ok(duty.id);
    assert.ok(!ids.has(duty.id), `Duplicate duty id: ${duty.id}`);
    ids.add(duty.id);
    assert.ok(duty.name);
    assert.ok(["ARR", "HW", "SB", "SHB", "EW", "DT"].includes(duty.expansion));
    assert.ok(duty.level >= 15 && duty.level <= 100);
    assert.ok(duty.mode);
    assert.ok(duty.roulette);
    assert.ok(duty.bosses.length > 0 || duty.format, `${duty.id} needs a boss or format`);
    assert.ok(duty.summary);
    assert.ok(duty.general.length > 0);
    assert.ok(duty.tags.length > 0);
    assert.match(duty.source, /^https:\/\//);
    for (const role of ["tank", "healer", "dps"]) {
      assert.ok(Array.isArray(duty.roles[role]), `${duty.id} is missing ${role} guidance`);
      assert.ok(duty.roles[role].length > 0, `${duty.id} has empty ${role} guidance`);
    }
    assert.ok(Array.isArray(duty.tankFlags));
    if (["SB", "SHB", "EW", "DT"].includes(duty.expansion)) {
      assert.ok(duty.patch, `${duty.id} is missing its patch`);
    }
    if (duty.type === "field") {
      assert.ok(duty.fate && duty.spawnMob && duty.regionSync);
      assert.ok(Array.isArray(duty.spawnConditions));
      if (duty.spawnRules) {
        assert.ok(Array.isArray(duty.spawnRules) && duty.spawnRules.length > 0);
      }
      assert.equal(duty.roulette, "Field Operation · opt-in");
      if (duty.expansion === "SB") {
        assert.ok(["Anemos", "Pagos", "Pyros", "Hydatos", "Baldesion Arsenal"].includes(duty.region));
        assert.ok(duty.elementalLevel >= 1 && duty.elementalLevel <= 60);
        assert.ok(duty.elementalNotes.length > 0);
        if (duty.region === "Baldesion Arsenal" && duty.id !== "baldesion-tristitia") {
          assert.equal(duty.partyLabel, "Up to 56 players · HP scales from 24");
          assert.equal(duty.mode, "High-end raid boss");
          assert.ok(duty.challenge);
        } else {
          assert.equal(duty.partyLabel, "Flexible · 1–144 players");
        }
      } else {
        assert.ok(["Bozja", "Zadnor"].includes(duty.region));
        assert.ok(Array.isArray(duty.spawnRules) && duty.spawnRules.length > 0);
        assert.equal(duty.elementalLevel, undefined);
        assert.equal(duty.elementalNotes.length, 0);
        assert.ok(duty.fieldNotes.length > 0);
        assert.equal(duty.fieldNotesTitle, "Lost Actions & engagement rules");
        assert.match(duty.partyLabel, /^(Flexible|Solo duel)/);
      }
    }
  }
  assert.equal(ids.size, duties.length);
});

test("party sizes, raid modes, and excluded content match the agreed scope", () => {
  assert.ok(duties.filter((duty) => duty.type === "dungeon").every((duty) => duty.partySize === 4));
  assert.ok(duties.filter((duty) => duty.type === "trial").every((duty) => duty.partySize === 8));
  assert.ok(duties.filter((duty) => duty.type === "raid").every((duty) => duty.partySize === 8));
  assert.ok(duties.filter((duty) => duty.type === "alliance").every((duty) => duty.partySize === 24));
  const names = duties.map((duty) => duty.name.toLowerCase()).join(" ");
  assert.doesNotMatch(names, /eureka|potd|chaotic|extreme|unreal|savage|minstrel|\burth\b|guildhest|diadem/);
  assert.ok(arrDuties.filter((duty) => duty.type === "raid").every((duty) => duty.challenge));
  assert.ok(hwDuties.filter((duty) => duty.type === "raid").every((duty) => (
    duty.mode === "Normal" && duty.roulette === "Normal Raids" && !duty.challenge
  )));
  assert.ok(sbStandardDuties.filter((duty) => duty.type === "raid").every((duty) => (
    duty.mode === "Normal" && duty.roulette === "Normal Raids" && !duty.challenge
  )));
  assert.ok(shbStandardDuties.filter((duty) => duty.type === "raid").every((duty) => (
    duty.mode === "Normal" && duty.roulette === "Normal Raids" && !duty.challenge
  )));
  assert.ok(ewDuties.filter((duty) => duty.type === "raid").every((duty) => (
    duty.mode === "Normal" && duty.roulette === "Normal Raids" && !duty.challenge
  )));
  assert.ok(dtDuties.filter((duty) => duty.type === "raid").every((duty) => (
    duty.mode === "Normal" && duty.roulette === "Normal Raids" && !duty.challenge
  )));
  assert.ok(fieldDuties.every((duty) => duty.partySize === null));
  assert.ok(sbFieldDuties.filter((duty) => duty.region !== "Baldesion Arsenal" || duty.id === "baldesion-tristitia")
    .every((duty) => duty.partyLabel === "Flexible · 1–144 players"));
  const fieldText = fieldDuties.map((duty) => [duty.name, duty.fate, duty.region].join(" ").toLowerCase()).join(" ");
  assert.doesNotMatch(fieldText, /elemental conflict|down the rabbit hole|curiouser and curiouser|we're all mad here|uncommon nonsense/);
});

test("default filters return every standard duty across all expansions", () => {
  assert.deepEqual(createDefaultState(), { expansion: "all", type: "all", role: "all", region: "all", query: "" });
  const result = filterDuties(duties, createDefaultState());
  assert.equal(result.length, 246);
  assert.equal(new Set(result.map((duty) => duty.expansion)).size, 6);
  assert.ok(result.every((duty) => duty.type !== "field"));
});

test("expansion filters return ordinary duties without field entries", () => {
  assert.equal(filterDuties(duties, { expansion: "ARR" }).length, 60);
  assert.equal(filterDuties(duties, { expansion: "HW" }).length, 40);
  assert.equal(filterDuties(duties, { expansion: "SB" }).length, 39);
  assert.equal(filterDuties(duties, { expansion: "SHB" }).length, 35);
  assert.equal(filterDuties(duties, { expansion: "EW" }).length, 36);
  assert.equal(filterDuties(duties, { expansion: "DT" }).length, 36);
  assert.equal(filterDuties(duties, { expansion: "all" }).length, 246);
  assert.ok(filterDuties(duties, { expansion: "all" }).every((duty) => duty.type !== "field"));
});

test("duty type filters return the correct categories in each expansion", () => {
  for (const [expansion, expected] of [
    ["ARR", { dungeon: 31, trial: 13, raid: 13, alliance: 3 }],
    ["HW", { dungeon: 18, trial: 7, raid: 12, alliance: 3 }],
    ["SB", { dungeon: 15, trial: 9, raid: 12, alliance: 3 }],
    ["SHB", { dungeon: 13, trial: 7, raid: 12, alliance: 3 }],
    ["EW", { dungeon: 13, trial: 8, raid: 12, alliance: 3 }],
    ["DT", { dungeon: 13, trial: 8, raid: 12, alliance: 3 }]
  ]) {
    for (const [type, count] of Object.entries(expected)) {
      const result = filterDuties(duties, { expansion, type });
      assert.equal(result.length, count);
      assert.ok(result.every((duty) => duty.expansion === expansion && duty.type === type));
    }
  }
});

test("Field Operation is opt-in and region filters return the exact encounter totals", () => {
  assert.equal(filterDuties(duties, { expansion: "SB", type: "field" }).length, 72);
  assert.equal(filterDuties(duties, { expansion: "SB", type: "field", region: "all" }).length, 72);
  assert.equal(filterDuties(duties, { expansion: "SB", type: "field", region: "Anemos" }).length, 20);
  assert.equal(filterDuties(duties, { expansion: "SB", type: "field", region: "Pagos" }).length, 18);
  assert.equal(filterDuties(duties, { expansion: "SB", type: "field", region: "Pyros" }).length, 17);
  assert.equal(filterDuties(duties, { expansion: "SB", type: "field", region: "Hydatos" }).length, 12);
  assert.equal(filterDuties(duties, { expansion: "SB", type: "field", region: "Baldesion Arsenal" }).length, 5);
  assert.equal(filterDuties(duties, { expansion: "SHB", type: "field" }).length, 33);
  assert.equal(filterDuties(duties, { expansion: "SHB", type: "field", region: "Bozja" }).length, 17);
  assert.equal(filterDuties(duties, { expansion: "SHB", type: "field", region: "Zadnor" }).length, 16);
  assert.equal(filterDuties(duties, { expansion: "ARR", type: "field" }).length, 0);
  assert.equal(filterDuties(duties, { expansion: "HW", type: "field" }).length, 0);
  assert.equal(filterDuties(duties, { expansion: "EW", type: "field" }).length, 0);
  assert.equal(filterDuties(duties, { expansion: "DT", type: "field" }).length, 0);
  assert.equal(filterDuties(duties, { expansion: "SB", type: "field", region: "Bozja" }).length, 0);
  assert.equal(filterDuties(duties, { expansion: "SHB", type: "field", region: "Anemos" }).length, 0);
  assert.equal(filterDuties(duties, { expansion: "all", type: "field" }).length, 105);
});

test("search alone cannot reveal field encounters but explicit field search includes NM metadata", () => {
  assert.equal(filterDuties(duties, { expansion: "SB", query: "Pazuzu" }).length, 0);
  assert.equal(filterDuties(duties, { expansion: "SB", query: "Shadow Wraith" }).length, 0);
  assert.equal(filterDuties(duties, { expansion: "SB", query: "Wail in the Willows" }).length, 0);
  assert.deepEqual(
    filterDuties(duties, { expansion: "SB", type: "field", query: "Pazuzu" }).map((duty) => duty.id),
    ["anemos-pazuzu"]
  );
  assert.deepEqual(
    filterDuties(duties, { expansion: "SB", type: "field", query: "Shadow Wraith" }).map((duty) => duty.id),
    ["anemos-pazuzu"]
  );
  assert.deepEqual(
    filterDuties(duties, { expansion: "SB", type: "field", query: "Wail in the Willows" }).map((duty) => duty.id),
    ["anemos-pazuzu"]
  );
  assert.ok(filterDuties(duties, { expansion: "SB", type: "field", query: "weak to Water" }).length > 0);
  for (const query of ["Provenance Watcher", "Umbral Turbulence", "Acceleration Bomb"]) {
    assert.equal(filterDuties(duties, { expansion: "SB", query }).length, 0);
  }
  assert.deepEqual(
    filterDuties(duties, { expansion: "SB", type: "field", query: "Provenance Watcher" }).map((duty) => duty.id),
    ["hydatos-provenance-watcher"]
  );
  assert.deepEqual(
    filterDuties(duties, { expansion: "SB", type: "field", query: "Umbral Turbulence" }).map((duty) => duty.id),
    ["hydatos-ovni"]
  );
  assert.deepEqual(
    filterDuties(duties, { expansion: "SB", type: "field", query: "Acceleration Bomb" }).map((duty) => duty.id),
    ["baldesion-proto-ozma"]
  );
});

test("SHB field search remains opt-in and includes CE, zone, and Lost Action metadata", () => {
  assert.equal(filterDuties(duties, { expansion: "SHB", query: "Canis Dirus" }).length, 0);
  assert.equal(filterDuties(duties, { expansion: "SHB", query: "Lost Dispel" }).length, 0);
  assert.deepEqual(
    filterDuties(duties, { expansion: "SHB", type: "field", query: "Canis Dirus" }).map((duty) => duty.id),
    ["bozja-the-baying-of-the-hounds"]
  );
  assert.deepEqual(
    filterDuties(duties, { expansion: "SHB", type: "field", query: "Lost Dispel" }).map((duty) => duty.id),
    ["bozja-beast-of-man", "zadnor-taking-the-lyons-share"]
  );
  const westernPlateau = filterDuties(duties, { expansion: "SHB", type: "field", query: "Western Plateau" });
  assert.equal(westernPlateau.length, 5);
  assert.ok(westernPlateau.every((duty) => duty.region === "Zadnor" && duty.zone === "Zone 2"));
  assert.equal(filterDuties(duties, { expansion: "SB", query: "Canis Dirus" }).length, 0);
});

test("Field Operation region choices are expansion-specific", () => {
  assert.deepEqual(getFieldOperationRegions("ARR"), []);
  assert.deepEqual(getFieldOperationRegions("HW"), []);
  assert.deepEqual(getFieldOperationRegions("SB"), ["Anemos", "Pagos", "Pyros", "Hydatos", "Baldesion Arsenal"]);
  assert.deepEqual(getFieldOperationRegions("SHB"), ["Bozja", "Zadnor"]);
  assert.deepEqual(getFieldOperationRegions("EW"), []);
  assert.deepEqual(getFieldOperationRegions("DT"), []);
});

test("spawn notes distinguish spawn-mob conditions from NM weather and time requirements", () => {
  const byId = (id) => duties.find((duty) => duty.id === id);
  assert.match(byId("anemos-jahannam").spawnConditions.join(" "), /Typhoon Sprites spawn only during Gales/);
  assert.match(byId("anemos-jahannam").spawnConditions.join(" "), /not Jahannam itself/);
  assert.match(byId("pagos-anapos").spawnConditions.join(" "), /Snowmelt Sprites spawn only during Fog/);
  assert.match(byId("pagos-anapos").spawnConditions.join(" "), /no additional Blizzard requirement/);
  assert.equal(byId("anemos-pazuzu").spawnConditions.length, 2);
  assert.match(byId("anemos-pazuzu").spawnConditions.join(" "), /do not need to be simultaneous/);
  assert.match(byId("pagos-copycat-cassie").spawnConditions.join(" "), /Copycat Cassie itself spawns only during Blizzards/);
  assert.match(byId("pagos-copycat-cassie").spawnConditions.join(" "), /unindicated frontal cone/);
  assert.match(byId("pagos-louhi").spawnConditions.join(" "), /Louhi itself can spawn at any time/);
  assert.match(byId("pyros-flauros").spawnConditions.join(" "), /Thunderstorm Sprites spawn only during Thunder/);
  assert.match(byId("pyros-dux").spawnConditions.join(" "), /Dux itself spawns only during Thunder/);
  assert.match(byId("pyros-penthesilea").spawnConditions.join(" "), /Penthesilea itself spawns only during Heat Waves/);
});

test("Hydatos and Baldesion Arsenal preserve timed, level-restricted, and raid-progress spawns", () => {
  const byId = (id) => duties.find((duty) => duty.id === id);
  assert.equal(byId("hydatos-khalamari").elementalLevel, 50);
  assert.equal(byId("hydatos-khalamari").spawnMob, "Level 55 Xzomit");
  assert.equal(byId("hydatos-provenance-watcher").spawnMob, "Level 65 Crystal Claw");
  assert.match(byId("hydatos-king-goldemar").spawnConditions.join(" "), /Only level 61 Hydatos Wraiths count/);
  assert.match(byId("hydatos-king-goldemar").spawnConditions.join(" "), /only at Night/);
  assert.match(byId("hydatos-ovni").spawnRules.join(" "), /No spawn-mob kills or standard 2-hour NM cooldown/);
  assert.match(byId("hydatos-ovni").spawnConditions.join(" "), /Umbral Turbulence/);
  assert.match(byId("hydatos-ovni").spawnRules.join(" "), /Requires at least 8 players/);
  assert.match(byId("baldesion-tristitia").spawnConditions.join(" "), /six teams then press the Astral Tier buttons/);
  assert.match(byId("baldesion-absolute-virtue").spawnConditions.join(" "), /complete Expedition Support/);
  assert.match(byId("baldesion-proto-ozma").spawnRules.join(" "), /Standard raises are restricted/);
});

test("Bozja and Zadnor preserve CE chains, duel qualification, and large-scale access rules", () => {
  const byId = (id) => duties.find((duty) => duty.id === id);
  assert.equal(byId("bozja-kill-it-with-fire").fate, "All Pets Are Off");
  assert.match(byId("bozja-kill-it-with-fire").spawnRules.join(" "), /60-minute cooldown/);
  assert.match(byId("bozja-kill-it-with-fire").spawnRules.join(" "), /only one chain can be active/);
  assert.match(byId("bozja-aces-high").spawnRules.join(" "), /without dying or gaining Vulnerability Up/);
  assert.equal(byId("bozja-aces-high").partyLabel, "Solo duel · 1 player");
  assert.match(byId("bozja-castrum-lacus-litore").spawnRules.join(" "), /5 minutes and each skirmish by 1 minute/);
  assert.match(byId("bozja-castrum-lacus-litore").spawnRules.join(" "), /Resistance Rank 10/);
  assert.match(byId("bozja-delubrum-reginae").spawnRules.join(" "), /party of 1–8 or a full 24-player alliance/);
  assert.match(byId("bozja-delubrum-reginae").spawnRules.join(" "), /second Twice-come Ruin stack becomes Doom/);
  assert.match(byId("zadnor-the-dalriada").spawnRules.join(" "), /Resistance Rank 25/);
  assert.match(byId("zadnor-the-dalriada").spawnRules.join(" "), /5 minutes and each skirmish by 1 minute/);
  assert.equal(byId("zadnor-on-serpents-wings").mode, "Critical Engagement · waves");
  assert.equal(byId("zadnor-the-broken-blade").mode, "Solo duel");
});

test("elemental notes use the NM element and preserve multi-boss and transformation differences", () => {
  const byId = (id) => duties.find((duty) => duty.id === id);
  assert.match(byId("pyros-lamebrix-strikebocks").elementalNotes[0], /^Lamebrix Strikebocks: Earth · weak to Water · resists Lightning/);
  assert.match(byId("pyros-the-sophist").elementalNotes[0], /^The Sophist: Wind · weak to Ice · resists Fire/);
  assert.equal(byId("pagos-holy-cow").elementalNotes.length, 2);
  assert.match(byId("pagos-holy-cow").elementalNotes[0], /Initial form: Wind/);
  assert.match(byId("pagos-holy-cow").elementalNotes[1], /After Apotheosis: Water/);
  for (const id of ["pagos-mindertaur", "pagos-eldertaur"]) {
    assert.equal(byId(id).elementalNotes.length, 2);
    assert.match(byId(id).elementalNotes.join(" "), /Mindertaur.*Earth/);
    assert.match(byId(id).elementalNotes.join(" "), /Eldertaur.*Wind/);
  }
  assert.match(byId("pyros-weeping-willow-lumber-jack").elementalNotes.join(" "), /The Weeping Willow: Earth/);
  assert.match(byId("pyros-weeping-willow-lumber-jack").elementalNotes.join(" "), /Lumber Jack: Earth/);
  assert.equal(byId("hydatos-provenance-watcher").elementalNotes.length, 2);
  assert.match(byId("hydatos-provenance-watcher").elementalNotes[0], /Initial form: Fire/);
  assert.match(byId("hydatos-provenance-watcher").elementalNotes[1], /After Reforge: Ice/);
  assert.match(byId("baldesion-art-owain").elementalNotes.join(" "), /Art: Earth/);
  assert.match(byId("baldesion-art-owain").elementalNotes.join(" "), /Owain · Fire form: Fire/);
  assert.match(byId("baldesion-art-owain").elementalNotes.join(" "), /Owain · Ice form: Ice/);
  assert.match(byId("baldesion-raiden").elementalNotes[0], /Raiden: Lightning/);
  assert.match(byId("baldesion-absolute-virtue").elementalNotes.join(" "), /Absolute Virtue: Wind/);
  assert.match(byId("baldesion-absolute-virtue").elementalNotes.join(" "), /Aern’s Wynav adds: Lightning/);
  assert.match(byId("baldesion-proto-ozma").elementalNotes[0], /Proto Ozma: Lightning/);
  for (const duty of sbFieldDuties) {
    assert.match(duty.elementalNotes[0], /weak to/);
    assert.match(duty.elementalNotes[0], /resists/);
    assert.match(duty.elementalNotes[0], /match .* defensively/);
  }
});

test("role selection changes guidance without hiding duties", () => {
  for (const role of ["tank", "healer", "dps"]) {
    const result = filterDuties(duties, { role });
    assert.equal(result.length, 246);
    assert.deepEqual(getVisibleRoles(role), [role]);
    assert.equal(getPreview(result[0], role), result[0].roles[role][0]);
    assert.equal(filterDuties(duties, { expansion: "HW", role }).length, 40);
    assert.equal(filterDuties(duties, { expansion: "SB", role }).length, 39);
    assert.equal(filterDuties(duties, { expansion: "SB", type: "field", role }).length, 72);
    assert.equal(filterDuties(duties, { expansion: "SHB", role }).length, 35);
    assert.equal(filterDuties(duties, { expansion: "SHB", type: "field", role }).length, 33);
    assert.equal(filterDuties(duties, { expansion: "EW", role }).length, 36);
    assert.equal(filterDuties(duties, { expansion: "DT", role }).length, 36);
  }
  assert.deepEqual(getVisibleRoles("all"), ["tank", "healer", "dps"]);
  assert.equal(getPreview(duties[0], "all"), duties[0].summary);
});

test("search is case-insensitive and matches bosses, mechanics, formats, and floor tags", () => {
  assert.deepEqual(filterDuties(duties, { expansion: "ARR", query: "tItAn" }).map((duty) => duty.id), ["navel-hard"]);
  assert.deepEqual(filterDuties(duties, { query: "granite gaol" }).map((duty) => duty.id), ["navel-hard"]);
  assert.deepEqual(filterDuties(duties, { query: "aerial blast" }).map((duty) => duty.id), ["howling-eye-hard", "the-royal-menagerie"]);
  assert.deepEqual(filterDuties(duties, { query: "null-gravity" }).map((duty) => duty.id), ["syrcus-tower"]);
  assert.deepEqual(filterDuties(duties, { query: "open fetters" }).map((duty) => duty.id), ["world-of-darkness"]);
  assert.deepEqual(filterDuties(duties, { expansion: "HW", query: "full metal faust" }).map((duty) => duty.id), ["alexander-eyes-of-the-creator"]);
  assert.deepEqual(filterDuties(duties, { expansion: "HW", query: "timed maneuver" }).map((duty) => duty.id), ["alexander-heart-of-the-creator"]);
  assert.deepEqual(filterDuties(duties, { expansion: "HW", query: "the creator · a12" }).map((duty) => duty.id), ["alexander-soul-of-the-creator"]);
  assert.deepEqual(filterDuties(duties, { expansion: "EW", query: "polyominoid sigma" }).map((duty) => duty.id), ["abyssos-the-sixth-circle"]);
  assert.deepEqual(filterDuties(duties, { expansion: "EW", query: "tipped scales" }).map((duty) => duty.id), ["aglaia"]);
  assert.deepEqual(filterDuties(duties, { expansion: "DT", query: "grooviness" }).map((duty) => duty.id), ["aac-cruiserweight-m1"]);
  assert.deepEqual(filterDuties(duties, { ...createDefaultState(), query: "celestial trail" }).map((duty) => duty.id), ["windurst-the-third-walk"]);
  assert.ok(filterDuties(duties, { query: "tank swap" }).length >= 3);
});

test("combined filters and no-result searches behave correctly", () => {
  assert.deepEqual(
    filterDuties(duties, { type: "trial", query: "garuda" }).map((duty) => duty.id),
    ["howling-eye-hard"]
  );
  assert.deepEqual(
    filterDuties(duties, { expansion: "HW", type: "alliance", query: "ozmashade" }).map((duty) => duty.id),
    ["weeping-city-of-mhach"]
  );
  assert.equal(filterDuties(duties, { type: "alliance", query: "ifrit" }).length, 0);
  assert.equal(filterDuties(duties, { expansion: "DT", type: "dungeon", query: "no such duty" }).length, 0);
});

test("text helpers normalize input, escape markup, and format party sizes", () => {
  assert.equal(normalizeText("  HeAvEnSwArD  "), "heavensward");
  assert.equal(escapeHtml('<span title="x">Tom & Jerry</span>'), "&lt;span title=&quot;x&quot;&gt;Tom &amp; Jerry&lt;/span&gt;");
  assert.equal(getPartyLabel({ partySize: 4 }), "4 players");
  assert.equal(getPartyLabel({ partySize: 8 }), "8 players");
  assert.equal(getPartyLabel({ partySize: 24 }), "24 players · 3 parties");
  assert.equal(getPartyLabel({ partySize: null, partyLabel: "Flexible · 1–144 players" }), "Flexible · 1–144 players");
  assert.equal(getLevelLabel({ level: 70 }), "Lv. 70");
  assert.equal(getLevelLabel({ level: 70, elementalLevel: 20 }), "Lv. 70 · EL 20");
});

test("the page includes all interactive controls and local assets", () => {
  const html = fs.readFileSync(path.join(projectRoot, "index.html"), "utf8");
  for (const id of [
    "filters", "expansion", "duty-type", "field-operation-option", "region-field", "region",
    "role", "search", "reset-filters", "results", "result-count", "detail-content"
  ]) {
    assert.match(html, new RegExp(`id="${id}"`));
  }
  for (const script of [
    "arr-dungeons", "arr-trials", "arr-raids", "arr-alliance", "hw-dungeons", "hw-trials",
    "hw-raids", "hw-alliance", "sb-dungeons", "sb-trials", "sb-raids", "sb-alliance",
    "sb-field-operations", "shb-dungeons", "shb-trials", "shb-raids", "shb-alliance",
    "shb-field-operations", "ew-dungeons", "ew-trials", "ew-raids", "ew-alliance",
    "dt-dungeons", "dt-trials", "dt-raids", "dt-alliance", "catalog-order", "data", "app"
  ]) {
    assert.match(html, new RegExp(`src="${script}\\.js"`));
  }
  assert.match(html, /href="styles\.css"/);
  assert.match(html, /role="tablist"/);
  assert.match(html, /<option value="all">All expansions<\/option>/);
  assert.match(html, /Prototype · ARR \+ HW \+ SB \+ SHB \+ EW \+ DT/);
  assert.match(html, /<option value="HW">Heavensward \(HW\)<\/option>/);
  assert.match(html, /<option value="SB">Stormblood \(SB\)<\/option>/);
  assert.match(html, /<option value="SHB">Shadowbringers \(ShB\)<\/option>/);
  assert.match(html, /<option value="EW">Endwalker \(EW\)<\/option>/);
  assert.match(html, /<option value="DT">Dawntrail \(DT\)<\/option>/);
  assert.match(html, /<option value="field" id="field-operation-option" hidden disabled>Field Operation<\/option>/);
  assert.match(html, /<div class="field" id="region-field" hidden>/);
  assert.doesNotMatch(html, /Eorzea Duty Deck|Walk into any duty prepared|Find your duty|hero-copy|Heavensward \(HW\) — no entries yet|Stormblood \(SB\) — no entries yet|Endwalker \(EW\) — no entries yet|Dawntrail \(DT\) — no entries yet/);
  const css = fs.readFileSync(path.join(projectRoot, "styles.css"), "utf8");
  assert.match(css, /@media \(max-width: 860px\)/);
  assert.match(css, /@media \(max-width: 600px\)/);
  assert.match(css, /prefers-reduced-motion/);
});

test("classic browser scripts assemble and filter the combined catalog", () => {
  const context = vm.createContext({});
  for (const script of [
    "arr-dungeons", "arr-trials", "arr-raids", "arr-alliance", "hw-dungeons", "hw-trials",
    "hw-raids", "hw-alliance", "sb-dungeons", "sb-trials", "sb-raids", "sb-alliance",
    "sb-field-operations", "shb-dungeons", "shb-trials", "shb-raids", "shb-alliance",
    "shb-field-operations", "ew-dungeons", "ew-trials", "ew-raids", "ew-alliance",
    "dt-dungeons", "dt-trials", "dt-raids", "dt-alliance", "catalog-order", "data", "app"
  ]) {
    const filename = `${script}.js`;
    vm.runInContext(fs.readFileSync(path.join(projectRoot, filename), "utf8"), context, { filename });
  }
  assert.equal(vm.runInContext("DUTIES.length", context), 351);
  assert.equal(vm.runInContext("createDefaultState().expansion", context), "all");
  assert.equal(vm.runInContext("filterDuties(DUTIES, createDefaultState()).length", context), 246);
  assert.equal(vm.runInContext('filterDuties(DUTIES, { expansion: "ARR" }).length', context), 60);
  assert.equal(vm.runInContext('filterDuties(DUTIES, { expansion: "HW" }).length', context), 40);
  assert.equal(vm.runInContext('filterDuties(DUTIES, { expansion: "SB" }).length', context), 39);
  assert.equal(vm.runInContext('filterDuties(DUTIES, { expansion: "SB", type: "field" }).length', context), 72);
  assert.equal(vm.runInContext('filterDuties(DUTIES, { expansion: "SB", type: "field", region: "Pagos" }).length', context), 18);
  assert.equal(vm.runInContext('filterDuties(DUTIES, { expansion: "SB", type: "field", region: "Hydatos" }).length', context), 12);
  assert.equal(vm.runInContext('filterDuties(DUTIES, { expansion: "SB", type: "field", region: "Baldesion Arsenal" }).length', context), 5);
  assert.equal(vm.runInContext('filterDuties(DUTIES, { expansion: "SHB" }).length', context), 35);
  assert.equal(vm.runInContext('filterDuties(DUTIES, { expansion: "SHB", type: "field" }).length', context), 33);
  assert.equal(vm.runInContext('filterDuties(DUTIES, { expansion: "SHB", type: "field", region: "Bozja" }).length', context), 17);
  assert.equal(vm.runInContext('filterDuties(DUTIES, { expansion: "SHB", type: "field", region: "Zadnor" }).length', context), 16);
  assert.equal(vm.runInContext('filterDuties(DUTIES, { expansion: "EW" }).length', context), 36);
  assert.equal(vm.runInContext('filterDuties(DUTIES, { expansion: "EW", type: "raid" }).length', context), 12);
  assert.equal(vm.runInContext('filterDuties(DUTIES, { expansion: "EW", type: "field" }).length', context), 0);
  assert.equal(vm.runInContext('filterDuties(DUTIES, { expansion: "DT" }).length', context), 36);
  assert.equal(vm.runInContext('filterDuties(DUTIES, { expansion: "DT", type: "raid" }).length', context), 12);
  assert.equal(vm.runInContext('filterDuties(DUTIES, { expansion: "DT", type: "field" }).length', context), 0);
});

test("card and detail templates render selection, roles, and expansion-appropriate raid alerts", () => {
  const tankState = { ...createDefaultState(), role: "tank" };
  const sastashaHard = duties.find((duty) => duty.id === "sastasha-hard");
  const card = renderCard(sastashaHard, tankState, sastashaHard.id);
  assert.match(card, /aria-pressed="true"/);
  assert.match(card, /Tank focus/);
  assert.match(card, /Sastasha \(Hard\)/);

  const raid = duties.find((duty) => duty.id === "final-coil-turn-4");
  const detail = renderDetail(raid, tankState);
  assert.match(detail, /Challenge · not roulette/);
  assert.match(detail, /Tank guidance/);
  assert.match(detail, /Major tankbuster/);
  assert.doesNotMatch(detail, /Healer guidance/);
  assert.doesNotMatch(detail, /DPS guidance/);

  const alexander = duties.find((duty) => duty.id === "alexander-soul-of-the-creator");
  const hwDetail = renderDetail(alexander, { ...tankState, expansion: "HW" });
  assert.match(hwDetail, /Heavensward/);
  assert.match(hwDetail, /Limit Break/);
  assert.doesNotMatch(hwDetail, /Challenge · not roulette/);

  const allRoles = renderDetail(sastashaHard, createDefaultState());
  assert.match(allRoles, /Tank guidance/);
  assert.match(allRoles, /Healer guidance/);
  assert.match(allRoles, /DPS guidance/);
  assert.match(renderDetail(null, tankState), /No duty selected/);
});

test("duty cards omit the footer and render every multi-boss name on a separate line", () => {
  for (const duty of duties) {
    const card = renderCard(duty, createDefaultState(), duty.id);
    assert.doesNotMatch(card, /card-action|View guide|→/, duty.id);
    const bossLines = (card.match(/class="boss-list-item"/g) || []).length;
    assert.equal(bossLines, duty.bosses.length > 1 ? duty.bosses.length : 0, duty.id);
  }

  const sirensong = duties.find((duty) => duty.id === "the-sirensong-sea");
  const detail = renderDetail(sirensong, createDefaultState());
  assert.match(detail, /<span class="boss-list"><span class="boss-list-item">Lugat<\/span><span class="boss-list-item">The Governor<\/span><span class="boss-list-item">Lorelei<\/span><\/span>/);
  assert.doesNotMatch(detail, /Lugat, The Governor, Lorelei/);

  const singleBoss = duties.find((duty) => duty.id === "navel-hard");
  assert.doesNotMatch(renderCard(singleBoss, createDefaultState(), singleBoss.id), /boss-list/);
  const css = fs.readFileSync(path.join(projectRoot, "styles.css"), "utf8");
  assert.match(css, /\.boss-list-item::before/);
  assert.doesNotMatch(css, /\.card-action/);
});

test("general guidance keeps labeled bosses in separate mechanics bullets", () => {
  const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  for (const duty of duties) {
    for (const text of duty.general) {
      const labels = duty.bosses.filter((boss) => (
        boss.length > 2 && new RegExp(`(?:^|\\s)${escapeRegExp(boss)}:`, "i").test(text)
      ));
      assert.ok(labels.length <= 1, `${duty.id} combines ${labels.join(" and ")} in one bullet`);
    }
  }

  const sirensong = duties.find((duty) => duty.id === "the-sirensong-sea");
  assert.equal(sirensong.general.length, 3);
  assert.ok(sirensong.general.some((text) => text.startsWith("The Governor:") && !text.includes("Lorelei:")));
  assert.ok(sirensong.general.some((text) => text.startsWith("Lorelei:")));
});

test("field cards and details render spawn, attunement, flexible party, and escaped metadata", () => {
  const pazuzu = duties.find((duty) => duty.id === "anemos-pazuzu");
  const state = { ...createDefaultState(), expansion: "SB", type: "field", region: "Anemos", role: "tank" };
  const card = renderCard(pazuzu, state, pazuzu.id);
  const detail = renderDetail(pazuzu, state);
  assert.match(card, /Field Operation/);
  assert.match(card, /Lv\. 70 · EL 20/);
  assert.match(card, /Flexible · 1–144 players/);
  assert.match(detail, /Spawn conditions/);
  assert.match(detail, /Shadow Wraith/);
  assert.match(detail, /Wail in the Willows/);
  assert.match(detail, /Night \(18:00–06:00 Eorzea time\)/);
  assert.match(detail, /Pazuzu itself spawns only during Gales/);
  assert.match(detail, /Elemental attunement/);
  assert.match(detail, /weak to Ice · resists Fire · match Wind defensively/);
  assert.match(detail, /Tank guidance/);
  assert.doesNotMatch(detail, /Healer guidance/);
  assert.doesNotMatch(detail, /DPS guidance/);

  const escaped = renderFieldSections({
    spawnMob: '<img src=x onerror="alert(1)">',
    fate: "FATE & <script>alert(1)</script>",
    spawnRules: ["<i>unsafe rule</i>"],
    spawnConditions: ["<b>unsafe</b>"],
    spawnLabel: "<span>Format</span>",
    fateLabel: "<span>Location</span>",
    elementalNotes: ["Wind <script>alert(1)</script>"],
    elementalHint: "<em>unsafe hint</em>"
  });
  assert.doesNotMatch(escaped, /<img src=x/);
  assert.doesNotMatch(escaped, /<script>alert\(1\)<\/script>/);
  assert.doesNotMatch(escaped, /<b>unsafe<\/b>|<i>unsafe rule<\/i>|<span>Format|<em>unsafe hint/);
  assert.match(escaped, /&lt;img src=x onerror=&quot;alert\(1\)&quot;&gt;/);
  assert.match(escaped, /FATE &amp; &lt;script&gt;/);
  assert.match(escaped, /&lt;b&gt;unsafe&lt;\/b&gt;/);
  assert.match(escaped, /&lt;i&gt;unsafe rule&lt;\/i&gt;/);
  assert.match(escaped, /&lt;span&gt;Format&lt;\/span&gt;/);
  assert.match(escaped, /&lt;em&gt;unsafe hint&lt;\/em&gt;/);
});

test("timed and raid field guides use custom access rules, labels, and elemental notes", () => {
  const state = { ...createDefaultState(), expansion: "SB", type: "field", role: "tank" };
  const ovni = renderDetail(duties.find((duty) => duty.id === "hydatos-ovni"), state);
  assert.match(ovni, /<dt>Format<\/dt>/);
  assert.match(ovni, /Timed overworld event/);
  assert.match(ovni, /Umbral Turbulence/);
  assert.match(ovni, /No spawn-mob kills or standard 2-hour NM cooldown/);
  assert.doesNotMatch(ovni, /Defeat enough of the spawn mob|2 real-life hour/);

  const provenance = renderDetail(duties.find((duty) => duty.id === "hydatos-provenance-watcher"), state);
  assert.match(provenance, /Initial form: Fire/);
  assert.match(provenance, /After Reforge: Ice/);
  assert.match(provenance, /Level 65 Crystal Claw/);

  const art = renderDetail(duties.find((duty) => duty.id === "baldesion-art-owain"), state);
  assert.match(art, /<dt>Location<\/dt>/);
  assert.match(art, /West and east Basement containment units/);
  assert.match(art, /Up to 56 players · HP scales from 24/);
  assert.match(art, /Standard raises are restricted/);
  assert.match(art, /Owain · Ice form: Ice/);
  assert.match(art, /raid leader’s Logos Action and magia assignments/);
  assert.doesNotMatch(art, /Defeat enough of the spawn mob|2 real-life hour/);

  const support = renderDetail(duties.find((duty) => duty.id === "baldesion-tristitia"), state);
  assert.match(support, /15 min support FATE/);
  assert.match(support, /Flexible · 1–144 players/);
  assert.match(support, /six teams then press the Astral Tier buttons/);
});

test("SHB field guides render Lost Actions and custom access rules without Eureka sections", () => {
  const state = { ...createDefaultState(), expansion: "SHB", type: "field", role: "tank" };
  const aces = renderDetail(duties.find((duty) => duty.id === "bozja-aces-high"), state);
  assert.match(aces, /Lost Actions &amp; engagement rules/);
  assert.match(aces, /Lost Spellforge/);
  assert.match(aces, /Qualifying CE/);
  assert.match(aces, /Vigil for the Lost/);
  assert.match(aces, /Solo duel · 1 player/);
  assert.doesNotMatch(aces, /Elemental attunement|No additional weather|2 real-life hour|Defeat enough of the spawn mob/);

  const castrum = renderDetail(duties.find((duty) => duty.id === "bozja-castrum-lacus-litore"), state);
  assert.match(castrum, /Resistance Rank 10/);
  assert.match(castrum, /5 minutes and each skirmish by 1 minute/);
  assert.match(castrum, /Lost Death/);
  assert.doesNotMatch(castrum, /Elemental attunement|No additional weather/);

  const customEscaped = renderFieldSections({
    spawnMob: "Mob",
    fate: "CE",
    spawnRules: ["Rule"],
    spawnConditions: [],
    elementalNotes: [],
    fieldNotesTitle: "Lost Actions & <script>alert(1)</script>",
    fieldNotes: ["Lost Dispel <img src=x onerror=alert(1)>"],
    fieldHint: "Hint <em>unsafe</em>"
  });
  assert.doesNotMatch(customEscaped, /<script>alert|<img src=x|<em>unsafe/);
  assert.match(customEscaped, /Lost Actions &amp; &lt;script&gt;/);
  assert.match(customEscaped, /&lt;img src=x onerror=alert\(1\)&gt;/);
  assert.match(customEscaped, /Hint &lt;em&gt;unsafe&lt;\/em&gt;/);
});

test("the no-boss jumping maze uses a format label instead of a boss label", () => {
  const maze = duties.find((duty) => duty.id === "binding-coil-turn-3");
  const card = renderCard(maze, createDefaultState(), maze.id);
  const detail = renderDetail(maze, createDefaultState());
  assert.match(card, /Format:/);
  assert.match(card, /Jumping pad maze · no boss/);
  assert.match(detail, /<dt>Format<\/dt>/);
  assert.match(detail, /Jumping pad maze · no boss/);
  assert.equal(filterDuties(duties, { query: "jumping pad maze" }).some((duty) => duty.id === maze.id), true);
});

test("the Alexander wave encounter also uses its format in cards, details, and search", () => {
  const waves = duties.find((duty) => duty.id === "alexander-cuff-of-the-father");
  const state = { ...createDefaultState(), expansion: "HW" };
  const card = renderCard(waves, state, waves.id);
  const detail = renderDetail(waves, state);
  assert.match(card, /Format:/);
  assert.match(card, /Magitek goblin waves · optional mech mount/);
  assert.match(detail, /<dt>Format<\/dt>/);
  assert.match(detail, /Magitek goblin waves · optional mech mount/);
  assert.deepEqual(
    filterDuties(duties, { expansion: "HW", query: "optional mech mount" }).map((duty) => duty.id),
    [waves.id]
  );
});
