const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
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

test("the catalog contains 60 ARR duties across all requested categories", () => {
  assert.equal(duties.length, 60);
  assert.ok(duties.every((duty) => duty.expansion === "ARR"));
  assert.equal(duties.filter((duty) => duty.type === "dungeon").length, 31);
  assert.equal(duties.filter((duty) => duty.type === "trial").length, 13);
  assert.equal(duties.filter((duty) => duty.type === "raid").length, 13);
  assert.equal(duties.filter((duty) => duty.type === "alliance").length, 3);
  assert.equal(duties.filter((duty) => duty.level < 50).length, 12);
  assert.equal(duties.filter((duty) => duty.level === 50).length, 48);
});

test("catalog IDs exactly match the approved ARR scope", () => {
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
    const actual = duties.filter((duty) => duty.type === type).map((duty) => duty.id).sort();
    assert.deepEqual(actual, ids.sort(), `Unexpected ${type} catalog`);
  }
});

test("the catalog follows leveling order and ARR patch 2.0 through 2.5 release order", () => {
  const expectedGroups = [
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
  const expectedOrder = expectedGroups.flat();
  assert.equal(expectedOrder.length, 60);
  assert.equal(new Set(expectedOrder).size, 60);
  assert.deepEqual(duties.map((duty) => duty.id), expectedOrder);
  for (let index = 1; index < duties.length; index += 1) {
    assert.ok(duties[index].level >= duties[index - 1].level, `Level order breaks at ${duties[index].id}`);
  }
  assert.deepEqual(
    duties.filter((duty) => duty.type === "alliance").map((duty) => duty.id),
    ["labyrinth-of-the-ancients", "syrcus-tower", "world-of-darkness"]
  );
});

test("every duty has unique metadata, sources, and complete role guidance", () => {
  const ids = new Set();
  for (const duty of duties) {
    assert.ok(duty.id);
    assert.ok(!ids.has(duty.id), `Duplicate duty id: ${duty.id}`);
    ids.add(duty.id);
    assert.ok(duty.name);
    assert.ok(duty.level >= 15 && duty.level <= 50);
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

test("trial entries are eight-player duties and excluded content is absent", () => {
  assert.ok(duties.filter((duty) => duty.type === "trial").every((duty) => duty.partySize === 8));
  const names = duties.map((duty) => duty.name.toLowerCase()).join(" ");
  assert.doesNotMatch(names, /eureka|potd|chaotic|extreme|unreal|savage|minstrel|urth|guildhest/);
  assert.ok(duties.filter((duty) => duty.type === "raid").every((duty) => duty.challenge));
});

test("default filters return the complete ARR catalog", () => {
  assert.deepEqual(createDefaultState(), { expansion: "ARR", type: "all", role: "all", query: "" });
  assert.equal(filterDuties(duties, createDefaultState()).length, duties.length);
});

test("expansion filters support future empty states", () => {
  assert.equal(filterDuties(duties, { expansion: "HW" }).length, 0);
  assert.equal(filterDuties(duties, { expansion: "DT" }).length, 0);
  assert.equal(filterDuties(duties, { expansion: "all" }).length, duties.length);
});

test("duty type filters return the correct categories", () => {
  for (const [type, count] of Object.entries({ dungeon: 31, trial: 13, raid: 13, alliance: 3 })) {
    const result = filterDuties(duties, { type });
    assert.equal(result.length, count);
    assert.ok(result.every((duty) => duty.type === type));
  }
});

test("role selection changes guidance without hiding duties", () => {
  for (const role of ["tank", "healer", "dps"]) {
    const result = filterDuties(duties, { role });
    assert.equal(result.length, duties.length);
    assert.deepEqual(getVisibleRoles(role), [role]);
    assert.equal(getPreview(result[0], role), result[0].roles[role][0]);
  }
  assert.deepEqual(getVisibleRoles("all"), ["tank", "healer", "dps"]);
  assert.equal(getPreview(duties[0], "all"), duties[0].summary);
});

test("search is case-insensitive and matches bosses and mechanics", () => {
  assert.deepEqual(filterDuties(duties, { query: "tItAn" }).map((duty) => duty.id), ["navel-hard"]);
  assert.deepEqual(filterDuties(duties, { query: "granite gaol" }).map((duty) => duty.id), ["navel-hard"]);
  assert.deepEqual(filterDuties(duties, { query: "aerial blast" }).map((duty) => duty.id), ["howling-eye-hard"]);
  assert.deepEqual(filterDuties(duties, { query: "null-gravity" }).map((duty) => duty.id), ["syrcus-tower"]);
  assert.deepEqual(filterDuties(duties, { query: "open fetters" }).map((duty) => duty.id), ["world-of-darkness"]);
  assert.ok(filterDuties(duties, { query: "tank swap" }).length >= 3);
});

test("combined filters and no-result searches behave correctly", () => {
  assert.deepEqual(
    filterDuties(duties, { type: "trial", query: "garuda" }).map((duty) => duty.id),
    ["howling-eye-hard"]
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
  assert.match(html, /src="arr-dungeons\.js"/);
  assert.match(html, /src="arr-trials\.js"/);
  assert.match(html, /src="arr-raids\.js"/);
  assert.match(html, /src="arr-alliance\.js"/);
  assert.match(html, /src="catalog-order\.js"/);
  assert.match(html, /src="data\.js"/);
  assert.match(html, /src="app\.js"/);
  assert.match(html, /href="styles\.css"/);
  assert.match(html, /role="tablist"/);
  assert.match(html, /Prototype · ARR/);
  assert.doesNotMatch(html, /Eorzea Duty Deck|Walk into any duty prepared|Find your duty|hero-copy/);
  const css = fs.readFileSync(path.join(projectRoot, "styles.css"), "utf8");
  assert.match(css, /@media \(max-width: 860px\)/);
  assert.match(css, /@media \(max-width: 600px\)/);
  assert.match(css, /prefers-reduced-motion/);
});

test("card and detail templates render selection, roles, and challenge alerts", () => {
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
