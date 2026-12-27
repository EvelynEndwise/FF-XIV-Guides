# FFXIV Guides

A quick-reference companion for Final Fantasy XIV duties, starting with an interactive A Realm Reborn prototype.

## Eorzea Duty Deck

The current prototype is a dependency-free static web app with:

- Expansion, duty-type, and role filters
- Case-insensitive search across duties, bosses, and mechanics
- Selectable duty cards and a master-detail guide view
- Tank, Healer, and DPS guidance with tankbuster and mitigation alerts
- Responsive desktop and mobile layouts with an XIV-style charcoal, gold, and red interface
- Leveling order followed by ARR patch 2.0 through 2.5 release order
- Empty states for expansions that do not have entries yet

The catalog contains 60 ARR duties: 31 dungeons across leveling and level 50, 13 non-Extreme eight-player trials, 13 Coils Challenge raids, and all three Crystal Tower alliance raids. It covers sub-50 and level-50 roulette PvE while retaining the Coils Challenge guides. Extreme and Savage variants, Extreme-comparable high-end trials, four-player trials, Guildhests, removed duties, and Eureka, PotD, and Chaotic content are excluded.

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
- `catalog-order.js` — leveling and patch-release ordering for the full catalog
- `data.js` — starter duties and catalog assembly
- `app.js` — filtering, search, rendering, and interactions
- `tests/app.test.js` — data, behavior, and interface smoke tests
- `.github/workflows/test.yml` — automated CI checks
