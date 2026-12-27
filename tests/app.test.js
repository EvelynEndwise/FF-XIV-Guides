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
  getPartyLabel,
  getPreview,
  getVisibleRoles,
  normalizeText,
  renderCard,
  renderDetail
} = require("../app.js");

const projectRoot = path.join(__dirname, "..");
const arrDuties = duties.filter((duty) => duty.expansion === "ARR");
const hwDuties = duties.filter((duty) => duty.expansion === "HW");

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

function idsByType(entries, type) {
  return entries.filter((duty) => duty.type === type).map((duty) => duty.id).sort();
}

function countTypes(entries) {
  return Object.fromEntries(["dungeon", "trial", "raid", "alliance"].map((type) => [
    type,
    entries.filter((duty) => duty.type === type).length
  ]));
}

test("the catalog contains 100 duties with the approved ARR and HW category totals", () => {
  assert.equal(duties.length, 100);
  assert.equal(arrDuties.length, 60);
  assert.equal(hwDuties.length, 40);
  assert.deepEqual(countTypes(arrDuties), { dungeon: 31, trial: 13, raid: 13, alliance: 3 });
  assert.deepEqual(countTypes(hwDuties), { dungeon: 18, trial: 7, raid: 12, alliance: 3 });
  assert.equal(arrDuties.filter((duty) => duty.level < 50).length, 12);
  assert.equal(arrDuties.filter((duty) => duty.level === 50).length, 48);
  assert.equal(hwDuties.filter((duty) => duty.level < 60).length, 7);
  assert.equal(hwDuties.filter((duty) => duty.level === 60).length, 33);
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
  assert.deepEqual(duties.map((duty) => duty.id), [...ARR_RELEASE_GROUPS.flat(), ...expectedOrder]);
  for (let index = 1; index < hwDuties.length; index += 1) {
    assert.ok(hwDuties[index].level >= hwDuties[index - 1].level, `HW level order breaks at ${hwDuties[index].id}`);
  }
  assert.deepEqual(
    hwDuties.filter((duty) => duty.type === "alliance").map((duty) => duty.id),
    ["void-ark", "weeping-city-of-mhach", "dun-scaith"]
  );
});

test("every duty has unique metadata, sources, and complete role guidance", () => {
  const ids = new Set();
  for (const duty of duties) {
    assert.ok(duty.id);
    assert.ok(!ids.has(duty.id), `Duplicate duty id: ${duty.id}`);
    ids.add(duty.id);
    assert.ok(duty.name);
    assert.ok(["ARR", "HW"].includes(duty.expansion));
    assert.ok(duty.level >= 15 && duty.level <= 60);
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
  }
  assert.equal(ids.size, duties.length);
});

test("party sizes, raid modes, and excluded content match the agreed scope", () => {
  assert.ok(duties.filter((duty) => duty.type === "dungeon").every((duty) => duty.partySize === 4));
  assert.ok(duties.filter((duty) => duty.type === "trial").every((duty) => duty.partySize === 8));
  assert.ok(duties.filter((duty) => duty.type === "raid").every((duty) => duty.partySize === 8));
  assert.ok(duties.filter((duty) => duty.type === "alliance").every((duty) => duty.partySize === 24));
  const names = duties.map((duty) => duty.name.toLowerCase()).join(" ");
  assert.doesNotMatch(names, /eureka|potd|chaotic|extreme|unreal|savage|minstrel|urth|guildhest|diadem/);
  assert.ok(arrDuties.filter((duty) => duty.type === "raid").every((duty) => duty.challenge));
  assert.ok(hwDuties.filter((duty) => duty.type === "raid").every((duty) => (
    duty.mode === "Normal" && duty.roulette === "Normal Raids" && !duty.challenge
  )));
});

test("default filters return the complete ARR catalog", () => {
  assert.deepEqual(createDefaultState(), { expansion: "ARR", type: "all", role: "all", query: "" });
  const result = filterDuties(duties, createDefaultState());
  assert.equal(result.length, 60);
  assert.ok(result.every((duty) => duty.expansion === "ARR"));
});

test("expansion filters return ARR, HW, all, and future empty states", () => {
  assert.equal(filterDuties(duties, { expansion: "ARR" }).length, 60);
  assert.equal(filterDuties(duties, { expansion: "HW" }).length, 40);
  assert.equal(filterDuties(duties, { expansion: "DT" }).length, 0);
  assert.equal(filterDuties(duties, { expansion: "all" }).length, 100);
});

test("duty type filters return the correct categories in each expansion", () => {
  for (const [expansion, expected] of [
    ["ARR", { dungeon: 31, trial: 13, raid: 13, alliance: 3 }],
    ["HW", { dungeon: 18, trial: 7, raid: 12, alliance: 3 }]
  ]) {
    for (const [type, count] of Object.entries(expected)) {
      const result = filterDuties(duties, { expansion, type });
      assert.equal(result.length, count);
      assert.ok(result.every((duty) => duty.expansion === expansion && duty.type === type));
    }
  }
});

test("role selection changes guidance without hiding duties", () => {
  for (const role of ["tank", "healer", "dps"]) {
    const result = filterDuties(duties, { role });
    assert.equal(result.length, 60);
    assert.deepEqual(getVisibleRoles(role), [role]);
    assert.equal(getPreview(result[0], role), result[0].roles[role][0]);
    assert.equal(filterDuties(duties, { expansion: "HW", role }).length, 40);
  }
  assert.deepEqual(getVisibleRoles("all"), ["tank", "healer", "dps"]);
  assert.equal(getPreview(duties[0], "all"), duties[0].summary);
});

test("search is case-insensitive and matches bosses, mechanics, formats, and floor tags", () => {
  assert.deepEqual(filterDuties(duties, { query: "tItAn" }).map((duty) => duty.id), ["navel-hard"]);
  assert.deepEqual(filterDuties(duties, { query: "granite gaol" }).map((duty) => duty.id), ["navel-hard"]);
  assert.deepEqual(filterDuties(duties, { query: "aerial blast" }).map((duty) => duty.id), ["howling-eye-hard"]);
  assert.deepEqual(filterDuties(duties, { query: "null-gravity" }).map((duty) => duty.id), ["syrcus-tower"]);
  assert.deepEqual(filterDuties(duties, { query: "open fetters" }).map((duty) => duty.id), ["world-of-darkness"]);
  assert.deepEqual(filterDuties(duties, { expansion: "HW", query: "full metal faust" }).map((duty) => duty.id), ["alexander-eyes-of-the-creator"]);
  assert.deepEqual(filterDuties(duties, { expansion: "HW", query: "timed maneuver" }).map((duty) => duty.id), ["alexander-heart-of-the-creator"]);
  assert.deepEqual(filterDuties(duties, { expansion: "HW", query: "the creator · a12" }).map((duty) => duty.id), ["alexander-soul-of-the-creator"]);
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
  assert.equal(filterDuties(duties, { expansion: "DT", type: "dungeon" }).length, 0);
});

test("text helpers normalize input, escape markup, and format party sizes", () => {
  assert.equal(normalizeText("  HeAvEnSwArD  "), "heavensward");
  assert.equal(escapeHtml('<span title="x">Tom & Jerry</span>'), "&lt;span title=&quot;x&quot;&gt;Tom &amp; Jerry&lt;/span&gt;");
  assert.equal(getPartyLabel({ partySize: 4 }), "4 players");
  assert.equal(getPartyLabel({ partySize: 8 }), "8 players");
  assert.equal(getPartyLabel({ partySize: 24 }), "24 players · 3 parties");
});

test("the page includes all interactive controls and local assets", () => {
  const html = fs.readFileSync(path.join(projectRoot, "index.html"), "utf8");
  for (const id of ["filters", "expansion", "duty-type", "role", "search", "reset-filters", "results", "result-count", "detail-content"]) {
    assert.match(html, new RegExp(`id="${id}"`));
  }
  for (const script of [
    "arr-dungeons", "arr-trials", "arr-raids", "arr-alliance", "hw-dungeons", "hw-trials",
    "hw-raids", "hw-alliance", "catalog-order", "data", "app"
  ]) {
    assert.match(html, new RegExp(`src="${script}\\.js"`));
  }
  assert.match(html, /href="styles\.css"/);
  assert.match(html, /role="tablist"/);
  assert.match(html, /Prototype · ARR \+ HW/);
  assert.match(html, /<option value="HW">Heavensward \(HW\)<\/option>/);
  assert.doesNotMatch(html, /Eorzea Duty Deck|Walk into any duty prepared|Find your duty|hero-copy|Heavensward \(HW\) — no entries yet/);
  const css = fs.readFileSync(path.join(projectRoot, "styles.css"), "utf8");
  assert.match(css, /@media \(max-width: 860px\)/);
  assert.match(css, /@media \(max-width: 600px\)/);
  assert.match(css, /prefers-reduced-motion/);
});

test("classic browser scripts assemble and filter the combined catalog", () => {
  const context = vm.createContext({});
  for (const script of [
    "arr-dungeons", "arr-trials", "arr-raids", "arr-alliance", "hw-dungeons", "hw-trials",
    "hw-raids", "hw-alliance", "catalog-order", "data", "app"
  ]) {
    const filename = `${script}.js`;
    vm.runInContext(fs.readFileSync(path.join(projectRoot, filename), "utf8"), context, { filename });
  }
  assert.equal(vm.runInContext("DUTIES.length", context), 100);
  assert.equal(vm.runInContext('filterDuties(DUTIES, { expansion: "ARR" }).length', context), 60);
  assert.equal(vm.runInContext('filterDuties(DUTIES, { expansion: "HW" }).length', context), 40);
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
