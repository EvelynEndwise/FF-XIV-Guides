# FFXIV Guides

A quick-reference companion for Final Fantasy XIV duties, starting with an interactive A Realm Reborn prototype.

## Eorzea Duty Deck

The current prototype is a dependency-free static web app with:

- Expansion, duty-type, and role filters
- Case-insensitive search across duties, bosses, and mechanics
- Selectable duty cards and a master-detail guide view
- Tank, Healer, and DPS guidance with tankbuster and mitigation alerts
- Responsive desktop and mobile layouts
- Empty states for expansions that do not have entries yet

The starter dataset contains ten ARR duties: three dungeons, three eight-player Hard trials, three challenge raids, and one alliance raid. Four-player trials and Eureka, PotD, and Chaotic content are excluded.

## Run locally

Open `index.html` in a browser, or serve the directory on loopback:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Then visit `http://127.0.0.1:8000`.

## Checks

```sh
node --check data.js
node --check app.js
node --check tests/app.test.js
node --test tests/app.test.js
```

GitHub Actions runs these checks on pull requests targeting `main` and on pushes to `main`.

## Project files

- `index.html` — accessible page structure and filter controls
- `styles.css` — responsive visual design
- `data.js` — duty metadata and role-specific mechanics
- `app.js` — filtering, search, rendering, and interactions
- `tests/app.test.js` — data, behavior, and interface smoke tests
- `.github/workflows/test.yml` — automated CI checks
