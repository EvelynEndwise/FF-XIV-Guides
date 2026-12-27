# FFXIV Guides

A quick-reference companion for Final Fantasy XIV duties, currently covering A Realm Reborn, Heavensward, and Stormblood.

## Duty Reference

The current prototype is a dependency-free static web app with:

- Expansion, duty-type, role, and conditional Field Operation region filters
- Case-insensitive search across duties, bosses, mechanics, spawn conditions, and elemental notes
- Selectable duty cards and a master-detail guide view
- Tank, Healer, and DPS guidance with tankbuster and mitigation alerts
- Responsive desktop and mobile layouts with an XIV-style charcoal, gold, and red interface
- Main-story leveling order followed by patch release order through ARR 2.5, HW 3.5, and SB 4.56
- Empty states for expansions that do not have entries yet

The catalog contains 194 entries: 139 ordinary duties and 55 opt-in Field Operation encounters.

- **60 ARR duties:** 31 dungeons, 13 non-Extreme eight-player trials, 13 Coils Challenge raids, and all three Crystal Tower alliance raids.
- **40 HW duties:** 18 dungeons, 7 non-Extreme eight-player trials, 12 Alexander Normal raids, and all three Shadow of Mhach alliance raids.
- **39 standard SB duties:** 15 dungeons, 9 non-Extreme trials, 12 Omega Normal raids, and all three alliance raids.
- **55 SB Field Operation NM guides:** 20 Anemos, 18 Pagos, and 17 Pyros entries. Mindertaur and Eldertaur have separate cards because their elemental attunements differ.

Field Operation entries are hidden from the ordinary scroll list and from search unless **Field Operation** is explicitly selected as the duty type. Selecting Stormblood reveals that duty type and then offers Anemos, Pagos, and Pyros. Each NM guide includes its spawn mob, FATE, weather/time requirements, instance cooldown, flexible party label, and offensive/defensive elemental attunement. Region choices are expansion-driven: the existing Shadowbringers mapping is Bozja and Zadnor, not the Stormblood regions.

Standard content covers leveling and level-cap roulette PvE while retaining the Coils Challenge and Normal raid guides. Extreme, Savage, and Unreal variants, Extreme-comparable high-end trials, four-player ARR trials, Guildhests, removed duties, Palace of the Dead, Diadem, and Chaotic content are excluded. Eureka is excluded except for the requested Anemos, Pagos, and Pyros NM guides; Hydatos, general Eureka progression, and Elemental Conflict bunny FATEs are not included.

## Run locally

Download a fresh ZIP for each update and extract all files into a new folder. Open `index.html` in desktop Firefox; keep the HTML, CSS, and JavaScript files together. To try Field Operation, select **Stormblood**, then **Field Operation**, and optionally **Anemos**, **Pagos**, or **Pyros**.

You can also serve the directory on loopback:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Then visit `http://127.0.0.1:8000`.

## Checks

```sh
node --check arr-dungeons.js
node --check arr-trials.js
node --check arr-raids.js
node --check arr-alliance.js
node --check hw-dungeons.js
node --check hw-trials.js
node --check hw-raids.js
node --check hw-alliance.js
node --check sb-dungeons.js
node --check sb-trials.js
node --check sb-raids.js
node --check sb-alliance.js
node --check sb-field-operations.js
node --check catalog-order.js
node --check data.js
node --check app.js
node --check tests/app.test.js
node --test tests/app.test.js
```

GitHub Actions runs these checks on pull requests targeting `main` and on pushes to `main`.

## Project files

- `index.html` — accessible page structure and filter controls
- `styles.css` — responsive visual design
- `arr-dungeons.js` — additional ARR dungeon guides
- `arr-trials.js` — additional ARR trial guides
- `arr-raids.js` — additional Coils Challenge guides
- `arr-alliance.js` — Syrcus Tower and The World of Darkness guides
- `hw-dungeons.js` — Heavensward dungeon guides
- `hw-trials.js` — Heavensward trial guides
- `hw-raids.js` — Alexander Normal raid guides
- `hw-alliance.js` — Shadow of Mhach alliance raid guides
- `sb-dungeons.js` — Stormblood dungeon guides
- `sb-trials.js` — Stormblood trial guides
- `sb-raids.js` — Omega Normal raid guides
- `sb-alliance.js` — Stormblood alliance raid guides
- `sb-field-operations.js` — opt-in Anemos, Pagos, and Pyros NM guides
- `catalog-order.js` — leveling and patch-release ordering for the full catalog
- `data.js` — starter duties and catalog assembly
- `app.js` — filtering, search, rendering, and interactions
- `tests/app.test.js` — data, behavior, and interface smoke tests
- `.github/workflows/test.yml` — automated CI checks
