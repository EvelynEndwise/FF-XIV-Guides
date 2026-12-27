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

test("the starter set contains ten ARR duties across all requested categories", () => {
  assert.equal(duties.length, 10);
  assert.ok(duties.every((duty) => duty.expansion === "ARR"));
  assert.equal(duties.filter((duty) => duty.type === "dungeon").length, 3);
  assert.equal(duties.filter((duty) => duty.type === "trial").length, 3);
  assert.equal(duties.filter((duty) => duty.type === "raid").length, 3);
  assert.equal(duties.filter((duty) => duty.type === "alliance").length, 1);
});

test("every duty has unique metadata, sources, and complete role guidance", () => {
  const ids = new Set();
  for (const duty of duties) {
    assert.ok(duty.id);
    assert.ok(!ids.has(duty.id), `Duplicate duty id: ${duty.id}`);
    ids.add(duty.id);
    assert.ok(duty.name);
    assert.equal(duty.level, 50);
    assert.ok(duty.mode);
    assert.ok(duty.roulette);
    assert.ok(duty.bosses.length > 0);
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
  assert.doesNotMatch(names, /eureka|potd|chaotic|extreme|unreal/);
  assert.ok(duties.filter((duty) => duty.type === "raid").every((duty) => duty.challenge));
});

test("default filters return the complete ARR starter set", () => {
  assert.deepEqual(createDefaultState(), { expansion: "ARR", type: "all", role: "all", query: "" });
  assert.equal(filterDuties(duties, createDefaultState()).length, duties.length);
});

test("expansion filters support future empty states", () => {
  assert.equal(filterDuties(duties, { expansion: "HW" }).length, 0);
  assert.equal(filterDuties(duties, { expansion: "DT" }).length, 0);
  assert.equal(filterDuties(duties, { expansion: "all" }).length, duties.length);
});

test("duty type filters return the correct categories", () => {
  for (const [type, count] of Object.entries({ dungeon: 3, trial: 3, raid: 3, alliance: 1 })) {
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
  assert.match(html, /src="data\.js"/);
  assert.match(html, /src="app\.js"/);
  assert.match(html, /href="styles\.css"/);
  assert.match(html, /role="tablist"/);
  const css = fs.readFileSync(path.join(projectRoot, "styles.css"), "utf8");
  assert.match(css, /@media \(max-width: 860px\)/);
  assert.match(css, /@media \(max-width: 600px\)/);
  assert.match(css, /prefers-reduced-motion/);
});

test("card and detail templates render selection, roles, and challenge alerts", () => {
  const tankState = { ...createDefaultState(), role: "tank" };
  const card = renderCard(duties[0], tankState, duties[0].id);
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

  const allRoles = renderDetail(duties[0], createDefaultState());
  assert.match(allRoles, /Tank guidance/);
  assert.match(allRoles, /Healer guidance/);
  assert.match(allRoles, /DPS guidance/);
  assert.match(renderDetail(null, tankState), /No duty selected/);
});
