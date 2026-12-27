const dutyData = typeof DUTIES !== "undefined" ? DUTIES : require("./data.js");

const EXPANSIONS = {
  ARR: "A Realm Reborn",
  HW: "Heavensward",
  SB: "Stormblood",
  SHB: "Shadowbringers",
  EW: "Endwalker",
  DT: "Dawntrail"
};

const DUTY_TYPES = {
  dungeon: "Dungeon",
  trial: "Trial",
  raid: "8-player raid",
  alliance: "Alliance raid",
  field: "Field Operation"
};

const FIELD_OPERATION_REGIONS = {
  SB: ["Anemos", "Pagos", "Pyros", "Hydatos", "Baldesion Arsenal"],
  SHB: ["Bozja", "Zadnor"]
};

const ROLE_LABELS = {
  all: "All roles",
  tank: "Tank",
  healer: "Healer",
  dps: "DPS"
};

const DEFAULT_STATE = Object.freeze({
  expansion: "all",
  type: "all",
  role: "all",
  region: "all",
  query: ""
});

function createDefaultState() {
  return { ...DEFAULT_STATE };
}

function getFieldOperationRegions(expansion) {
  return [...(FIELD_OPERATION_REGIONS[expansion] || [])];
}

function normalizeText(value) {
  return String(value ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function getSearchText(duty) {
  return [
    duty.name,
    EXPANSIONS[duty.expansion],
    DUTY_TYPES[duty.type],
    duty.mode,
    duty.roulette,
    duty.patch,
    duty.region,
    duty.regionSync,
    duty.zone,
    duty.fate,
    duty.spawnMob,
    duty.partyLabel,
    duty.bosses.join(" "),
    duty.format || "",
    duty.summary,
    duty.general.join(" "),
    Object.values(duty.roles).flat().join(" "),
    duty.tags.join(" "),
    (duty.tankFlags || []).join(" "),
    (duty.spawnRules || []).join(" "),
    (duty.spawnConditions || []).join(" "),
    (duty.elementalNotes || []).join(" "),
    (duty.fieldNotes || []).join(" "),
    duty.elementalHint || "",
    duty.fieldNotesTitle || "",
    duty.fieldHint || ""
  ].join(" ");
}

function filterDuties(duties, filters) {
  const state = { ...DEFAULT_STATE, ...filters };
  const query = normalizeText(state.query);

  return duties.filter((duty) => {
    const matchesExpansion = state.expansion === "all" || duty.expansion === state.expansion;
    const matchesType = state.type === "all" ? duty.type !== "field" : duty.type === state.type;
    const matchesRegion = duty.type !== "field" || state.region === "all" || duty.region === state.region;
    const matchesQuery = !query || normalizeText(getSearchText(duty)).includes(query);
    return matchesExpansion && matchesType && matchesRegion && matchesQuery;
  });
}

function getPreview(duty, role) {
  if (role === "all" || !duty.roles[role]) {
    return duty.summary;
  }
  return duty.roles[role][0];
}

function getVisibleRoles(role) {
  return role === "all" ? ["tank", "healer", "dps"] : [role];
}

function getLevelLabel(duty) {
  return duty.elementalLevel ? `Lv. ${duty.level} · EL ${duty.elementalLevel}` : `Lv. ${duty.level}`;
}

function getPartyLabel(duty) {
  if (duty.partyLabel) {
    return duty.partyLabel;
  }
  if (duty.partySize === 24) {
    return "24 players · 3 parties";
  }
  return `${duty.partySize} players`;
}

function getEncounterLabel(duty) {
  if (duty.bosses.length === 0) {
    return "Format";
  }
  return duty.bosses.length > 1 ? "Bosses" : "Boss";
}

function getEncounterName(duty) {
  return duty.bosses.length > 0 ? duty.bosses.join(", ") : duty.format || "No boss";
}

function renderEncounterName(duty) {
  if (duty.bosses.length < 2) {
    return escapeHtml(getEncounterName(duty));
  }
  const bosses = duty.bosses
    .map((boss) => `<span class="boss-list-item">${escapeHtml(boss)}</span>`)
    .join("");
  return `<span class="boss-list">${bosses}</span>`;
}

function escapeHtml(value) {
  const entities = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  };
  return String(value).replace(/[&<>"']/g, (character) => entities[character]);
}

function renderListItems(items) {
  return items.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
}

function renderCard(duty, state, selectedId) {
  const selected = duty.id === selectedId;
  const previewLabel = state.role === "all" ? "Quick reference" : `${ROLE_LABELS[state.role]} focus`;
  const tags = duty.tags.slice(0, 3).map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join("");

  return `
    <button class="duty-card" type="button" data-duty-id="${escapeHtml(duty.id)}" aria-pressed="${selected}" aria-label="View ${escapeHtml(duty.name)} guide">
      <span class="card-topline">
        <span class="card-type">${escapeHtml(DUTY_TYPES[duty.type])}</span>
        <span class="card-mode${duty.challenge ? " challenge" : ""}">${escapeHtml(duty.mode)}</span>
      </span>
      <span class="card-title">${escapeHtml(duty.name)}</span>
      <span class="card-meta">
        <span>${escapeHtml(getLevelLabel(duty))}</span>
        <span>${escapeHtml(getPartyLabel(duty))}</span>
        <span>${escapeHtml(duty.roulette)}</span>
      </span>
      <span class="card-bosses"><span>${getEncounterLabel(duty)}:</span><strong>${renderEncounterName(duty)}</strong></span>
      <span class="card-preview"><span class="preview-label">${escapeHtml(previewLabel)}</span>${escapeHtml(getPreview(duty, state.role))}</span>
      <span class="tag-list">${tags}</span>
    </button>
  `;
}

function renderRoleSection(duty, role) {
  const flags = role === "tank" && duty.tankFlags.length
    ? `<div class="flag-list" aria-label="Tank alerts">${duty.tankFlags.map((flag) => `<span class="flag">${escapeHtml(flag)}</span>`).join("")}</div>`
    : "";

  return `
    <section class="role-section role-${role}" aria-labelledby="role-${role}-title">
      <div class="role-heading"><h3 id="role-${role}-title">${escapeHtml(ROLE_LABELS[role])} guidance</h3></div>
      ${flags}
      <ul>${renderListItems(duty.roles[role])}</ul>
    </section>
  `;
}

function renderFieldSections(duty) {
  const hasCustomFieldNotes = Array.isArray(duty.fieldNotes);
  const conditions = duty.spawnConditions.length
    ? duty.spawnConditions
    : hasCustomFieldNotes ? [] : ["No additional weather or time condition."];
  const spawnRules = duty.spawnRules || [
    "Defeat enough of the spawn mob near the FATE; each requisite kill has a low spawn chance.",
    "The NM has a 2 real-life hour, instance-specific cooldown. Its health scales with party size; sync if you are more than three elemental levels above it."
  ];
  const spawnLabel = duty.spawnLabel || "Spawn mob";
  const fateLabel = duty.fateLabel || "FATE";
  const fieldNotes = hasCustomFieldNotes ? duty.fieldNotes : duty.elementalNotes;
  const fieldNotesTitle = duty.fieldNotesTitle || "Elemental attunement";
  const fieldHint = duty.fieldHint || duty.elementalHint || "Use the listed weakness offensively and match the NM’s own element defensively.";
  const notesSection = fieldNotes.length ? `
    <section class="guide-section field-note-section" aria-labelledby="elemental-title">
      <h3 id="elemental-title">${escapeHtml(fieldNotesTitle)}</h3>
      <ul class="guide-list">${renderListItems(fieldNotes)}</ul>
      <p class="field-hint">${escapeHtml(fieldHint)}</p>
    </section>` : "";

  return `
    <section class="guide-section field-note-section" aria-labelledby="spawn-title">
      <h3 id="spawn-title">Spawn conditions</h3>
      <dl class="field-facts">
        <div><dt>${escapeHtml(spawnLabel)}</dt><dd>${escapeHtml(duty.spawnMob)}</dd></div>
        <div><dt>${escapeHtml(fateLabel)}</dt><dd>${escapeHtml(duty.fate)}</dd></div>
      </dl>
      <ul class="guide-list">${renderListItems([...spawnRules, ...conditions])}</ul>
    </section>
    ${notesSection}
  `;
}

function renderDetail(duty, state) {
  if (!duty) {
    return `
      <div class="detail-empty">
        <h3>No duty selected</h3>
        <p>Adjust the filters or reset them to see the duty quick-reference guides.</p>
      </div>
    `;
  }

  const roles = getVisibleRoles(state.role).map((role) => renderRoleSection(duty, role)).join("");
  const isField = duty.type === "field";
  const fieldSections = isField ? renderFieldSections(duty) : "";
  const regionEyebrow = isField ? ` · ${duty.region}` : "";

  return `
    <article>
      <header class="detail-header">
        <p class="eyebrow">${escapeHtml(DUTY_TYPES[duty.type])} · ${escapeHtml(duty.expansion)}${escapeHtml(regionEyebrow)}</p>
        <h2 id="detail-title">${escapeHtml(duty.name)}</h2>
        <div class="detail-badges">
          <span class="badge">Lv. ${duty.level}</span>
          ${duty.elementalLevel ? `<span class="badge">EL ${duty.elementalLevel}</span>` : ""}
          <span class="badge">${escapeHtml(duty.mode)}</span>
          ${duty.patch ? `<span class="badge">Patch ${escapeHtml(duty.patch)}</span>` : ""}
          ${duty.challenge ? '<span class="badge challenge">Challenge · not roulette</span>' : ""}
        </div>
        <p class="detail-summary">${escapeHtml(duty.summary)}</p>
        <dl class="detail-meta">
          <div><dt>Party</dt><dd>${escapeHtml(getPartyLabel(duty))}</dd></div>
          <div><dt>${isField ? "Activity" : "Roulette"}</dt><dd>${escapeHtml(duty.roulette)}</dd></div>
          <div><dt>${getEncounterLabel(duty)}</dt><dd>${renderEncounterName(duty)}</dd></div>
          <div><dt>Expansion</dt><dd>${escapeHtml(EXPANSIONS[duty.expansion])}</dd></div>
          ${isField ? `<div><dt>Region</dt><dd>${escapeHtml(duty.region)}</dd></div>
          <div><dt>Region sync</dt><dd>${escapeHtml(duty.regionSync)}</dd></div>` : ""}
        </dl>
      </header>
      ${fieldSections}
      <section class="guide-section" aria-labelledby="glance-title">
        <h3 id="glance-title">At a glance</h3>
        <ul class="guide-list">${renderListItems(duty.general)}</ul>
      </section>
      ${roles}
      <a class="source-link" href="${escapeHtml(duty.source)}" target="_blank" rel="noopener noreferrer">Open mechanics source (new tab)</a>
    </article>
  `;
}

function initApp() {
  const state = createDefaultState();
  let selectedId = dutyData[0]?.id ?? null;

  const elements = {
    form: document.getElementById("filters"),
    expansion: document.getElementById("expansion"),
    type: document.getElementById("duty-type"),
    fieldOption: document.getElementById("field-operation-option"),
    regionField: document.getElementById("region-field"),
    region: document.getElementById("region"),
    role: document.getElementById("role"),
    search: document.getElementById("search"),
    reset: document.getElementById("reset-filters"),
    results: document.getElementById("results"),
    resultCount: document.getElementById("result-count"),
    activeFilters: document.getElementById("active-filters"),
    detail: document.getElementById("detail-content"),
    detailPanel: document.querySelector(".detail-panel"),
    tabList: document.querySelector(".detail-tabs")
  };
  const tabs = Array.from(elements.tabList.querySelectorAll("[data-role]"));

  function validateFieldState() {
    const regions = getFieldOperationRegions(state.expansion);
    if (state.type === "field" && regions.length === 0) {
      state.type = "all";
    }
    if (state.type !== "field" || !regions.includes(state.region)) {
      state.region = "all";
    }
  }

  function syncControls() {
    validateFieldState();
    const regions = getFieldOperationRegions(state.expansion);
    const showRegions = state.type === "field" && regions.length > 0;
    const regionKey = regions.join("|");

    if (elements.region.dataset.regions !== regionKey) {
      elements.region.innerHTML = '<option value="all">All regions</option>' + regions
        .map((region) => `<option value="${region}">${region}</option>`)
        .join("");
      elements.region.dataset.regions = regionKey;
    }

    elements.fieldOption.hidden = regions.length === 0;
    elements.fieldOption.disabled = regions.length === 0;
    elements.regionField.hidden = !showRegions;
    elements.region.disabled = !showRegions;
    elements.form.classList.toggle("has-region", showRegions);
    elements.expansion.value = state.expansion;
    elements.type.value = state.type;
    elements.region.value = state.region;
    elements.role.value = state.role;
    elements.search.value = state.query;
  }

  function renderTabs() {
    tabs.forEach((tab) => {
      const selected = tab.dataset.role === state.role;
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
    });
    elements.detail.setAttribute("aria-labelledby", `tab-${state.role}`);
  }

  function renderToolbar(filtered) {
    elements.resultCount.textContent = `${filtered.length} ${state.type === "field" ? "field encounters" : "duties"} shown`;
    const expansionLabel = state.expansion === "all" ? "All expansions" : state.expansion;
    const active = [`Expansion: ${expansionLabel}`];
    if (state.type !== "all") {
      active.push(DUTY_TYPES[state.type]);
    }
    if (state.type === "field" && state.region !== "all") {
      active.push(`Region: ${state.region}`);
    }
    if (state.role !== "all") {
      active.push(ROLE_LABELS[state.role]);
    }
    if (state.query.trim()) {
      active.push(`Search: “${state.query.trim()}”`);
    }
    elements.activeFilters.textContent = active.join(" · ");
  }

  function render() {
    const filtered = filterDuties(dutyData, state);
    if (!filtered.some((duty) => duty.id === selectedId)) {
      selectedId = filtered[0]?.id ?? null;
    }
    const selectedDuty = filtered.find((duty) => duty.id === selectedId) ?? null;

    elements.results.innerHTML = filtered.length
      ? filtered.map((duty) => renderCard(duty, state, selectedId)).join("")
      : `
        <div class="empty-state">
          <h3>No duties match</h3>
          <p>Try a different search or filter combination.</p>
          <button class="button button-primary" type="button" data-action="reset">Reset filters</button>
        </div>
      `;
    elements.detail.innerHTML = renderDetail(selectedDuty, state);
    renderToolbar(filtered);
    renderTabs();
  }

  function resetFilters() {
    Object.assign(state, createDefaultState());
    selectedId = dutyData[0]?.id ?? null;
    syncControls();
    render();
  }

  function handleFilterInput(event) {
    const input = event.target;
    if (!(input.name in state)) {
      return;
    }
    state[input.name] = input.value;
    syncControls();
    render();
  }

  elements.form.addEventListener("submit", (event) => event.preventDefault());
  elements.form.addEventListener("input", handleFilterInput);
  elements.form.addEventListener("change", handleFilterInput);
  elements.reset.addEventListener("click", resetFilters);

  elements.results.addEventListener("click", (event) => {
    if (event.target.closest('[data-action="reset"]')) {
      resetFilters();
      return;
    }
    const card = event.target.closest("[data-duty-id]");
    if (!card) {
      return;
    }
    selectedId = card.dataset.dutyId;
    render();
    if (window.matchMedia("(max-width: 860px)").matches) {
      elements.detailPanel.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });

  elements.tabList.addEventListener("click", (event) => {
    const tab = event.target.closest("[data-role]");
    if (!tab) {
      return;
    }
    state.role = tab.dataset.role;
    elements.role.value = state.role;
    render();
  });

  elements.tabList.addEventListener("keydown", (event) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) {
      return;
    }
    event.preventDefault();
    const currentIndex = tabs.indexOf(document.activeElement);
    let nextIndex = currentIndex;
    if (event.key === "ArrowLeft") {
      nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
    } else if (event.key === "ArrowRight") {
      nextIndex = (currentIndex + 1) % tabs.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = tabs.length - 1;
    }
    tabs[nextIndex].focus();
    tabs[nextIndex].click();
  });

  syncControls();
  render();
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    FIELD_OPERATION_REGIONS,
    createDefaultState,
    escapeHtml,
    filterDuties,
    getFieldOperationRegions,
    getLevelLabel,
    getPartyLabel,
    getPreview,
    getSearchText,
    getVisibleRoles,
    normalizeText,
    renderCard,
    renderDetail,
    renderFieldSections
  };
}

if (typeof document !== "undefined") {
  initApp();
}
