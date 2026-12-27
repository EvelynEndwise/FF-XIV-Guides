# FFXIV Guides

A quick-reference companion for Final Fantasy XIV duties, currently covering A Realm Reborn and Heavensward.

## Duty Reference

The current prototype is a dependency-free static web app with:

- Expansion, duty-type, and role filters
- Case-insensitive search across duties, bosses, and mechanics
- Selectable duty cards and a master-detail guide view
- Tank, Healer, and DPS guidance with tankbuster and mitigation alerts
- Responsive desktop and mobile layouts with an XIV-style charcoal, gold, and red interface
- Main-story leveling order followed by ARR patch 2.0 through 2.5 and HW patch 3.0 through 3.5 release order
- Empty states for expansions that do not have entries yet

The catalog contains 100 duties:

- **60 ARR duties:** 31 dungeons, 13 non-Extreme eight-player trials, 13 Coils Challenge raids, and all three Crystal Tower alliance raids.
- **40 HW duties:** 18 dungeons, 7 non-Extreme eight-player trials, 12 Alexander Normal raids, and all three Shadow of Mhach alliance raids.

It covers leveling and level-cap roulette PvE while retaining the Coils Challenge and Alexander Normal guides. Extreme, Savage, and Unreal variants, Extreme-comparable high-end trials, four-player ARR trials, Guildhests, removed duties, and Eureka, Palace of the Dead, Diadem, and Chaotic content are excluded.

## Run locally

Open `index.html` in a browser, or serve the directory on loopback:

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
- `catalog-order.js` — leveling and patch-release ordering for the full catalog
- `data.js` — starter duties and catalog assembly
- `app.js` — filtering, search, rendering, and interactions
- `tests/app.test.js` — data, behavior, and interface smoke tests
- `.github/workflows/test.yml` — automated CI checks
