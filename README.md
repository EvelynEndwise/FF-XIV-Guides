# FFXIV Guides

A quick-reference companion for Final Fantasy XIV duties, covering every expansion from A Realm Reborn through Dawntrail.

## Duty Reference

The current prototype is a dependency-free static web app with:

- Expansion, duty-type, role, and conditional Field Operation region filters
- Reset returns to **All expansions**, all duty types and roles, and a cleared search; Field Operation encounters remain opt-in
- Case-insensitive search across duties, bosses, mechanics, spawn conditions, Lost Actions, and elemental notes
- Selectable duty cards and a master-detail guide view
- Tank, Healer, and DPS guidance with tankbuster and mitigation alerts
- Responsive desktop and mobile layouts with an XIV-style charcoal, gold, and red interface
- Optional native Android test APK with bundled offline assets and no internet permission
- Main-story leveling order followed by patch release order through ARR 2.5, HW 3.5, SB 4.56, SHB 5.55, EW 6.55, and DT 7.5

The catalog contains 351 entries: 246 ordinary duties and 105 opt-in Field Operation encounters.

- **60 ARR duties:** 31 dungeons, 13 non-Extreme eight-player trials, 13 Coils Challenge raids, and all three Crystal Tower alliance raids.
- **40 HW duties:** 18 dungeons, 7 non-Extreme eight-player trials, 12 Alexander Normal raids, and all three Shadow of Mhach alliance raids.
- **39 standard SB duties:** 15 dungeons, 9 non-Extreme trials, 12 Omega Normal raids, and all three alliance raids.
- **35 standard SHB duties:** 13 dungeons, 7 normal eight-player trials, 12 Eden Normal raids, and all three NieR alliance raids.
- **36 EW duties:** 13 dungeons, 8 normal eight-player trials, 12 Pandæmonium Normal raids, and the Aglaia, Euphrosyne, and Thaleia alliance raids. Endwalker has no additional Field Operation region in this app.
- **36 DT duties:** 13 dungeons, 8 normal eight-player trials, 12 Arcadion Normal raids, and the Jeuno, San d’Oria, and Windurst Echoes of Vana’diel alliance raids through patch 7.5. Dawntrail has no additional Field Operation region in this app.
- **72 SB Field Operation guides:** 20 Anemos, 18 Pagos, 17 Pyros, 12 Hydatos, and 5 Baldesion Arsenal entries. Mindertaur and Eldertaur have separate cards because their elemental attunements differ. Baldesion Arsenal covers its four boss encounters plus the Tristitia support fight.
- **33 SHB Field Operation guides:** 17 Bozja and 16 Zadnor entries. Each region has 12 group Critical Engagements and three solo duels. Bozja also includes Normal Castrum Lacus Litore and Normal Delubrum Reginae; Zadnor also includes Normal The Dalriada.

Field Operation entries are hidden from the ordinary scroll list and from search unless **Field Operation** is explicitly selected as the duty type. Selecting Stormblood reveals Anemos, Pagos, Pyros, Hydatos, and Baldesion Arsenal. Selecting Shadowbringers instead reveals only Bozja and Zadnor.

Eureka guides include their spawn mob, FATE, weather/time requirements, instance cooldown, flexible party label, and offensive/defensive elemental attunement. Bozja and Zadnor guides instead document trigger mobs, prerequisite CE chains, the 60-minute cooldown and one-active-chain rule, duel qualification, Resistance Rank requirements, and Lost Actions. They do not use Eureka’s elemental-attunement system. Prerequisite skirmishes are explained in the relevant CE guide rather than added as separate cards.

Standard content covers leveling and level-cap roulette PvE while retaining the Coils Challenge and Normal raid guides. Extreme, Savage, and Unreal variants, Extreme-comparable high-end trials, four-player ARR trials, Guildhests, removed duties, Palace of the Dead, Diadem, Chaotic content, Variant and Criterion dungeons, and separate opt-in Field Operation raids such as The Forked Tower are excluded. Eureka is excluded except for the explicitly requested Anemos, Pagos, Pyros, and Hydatos NM guides and the high-end Baldesion Arsenal encounter guides; general Eureka progression and Elemental Conflict bunny FATEs are not included.

## Run locally

Download a fresh ZIP for each update and extract all files into a new folder. Open `index.html` in desktop Firefox; keep the HTML, CSS, and JavaScript files together.

To try Dawntrail, select **Dawntrail**. Its ordinary list contains 36 duties in main-story and patch-release order through patch 7.5. To try Shadowbringers Field Operations, select **Shadowbringers**, then **Field Operation**, and optionally **Bozja** or **Zadnor**. These encounters do not appear in the ordinary list or in search unless Field Operation is explicitly selected.

You can also serve the directory on loopback:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Then visit `http://127.0.0.1:8000`.

## Android test app

The `android/` project wraps the same static app in a native Android WebView. Every build copies the current HTML, CSS, and root JavaScript files into the APK, so there is no second catalog to maintain. The app requests no internet permission and works offline; mechanics source links open in the phone's browser.

### Build and install with Android Studio

1. Install Android Studio, then open the repository's `android/` folder as a project.
2. Let Android Studio install the requested Android SDK. Run the `app` configuration on an Android 6.0 (API 23) or newer phone or emulator.
3. To create a file for sideloading, choose **Build → Generate App Bundles or APKs → Build APK(s)**. The debug APK is written to `android/app/build/outputs/apk/debug/app-debug.apk`.
4. Copy the APK to the phone, open it, and approve **Install unknown apps** for the Files app or browser used to open it. The same APK file can be sent directly to a friend; no app-store listing is involved.

### Download the CI test APK

Open **Actions → Android**, select a successful run, and download the `ffxiv-guides-debug-apk` artifact. Extract the ZIP, then install the APK as above. The artifact is retained for 14 days; downloading it to your own device lets you keep and share the APK after that.

Debug APKs are intended for testing. Debug signatures can differ between build machines, so Android may reject an update with a signature conflict. If that happens, uninstall the existing test app before installing the new APK; this app currently stores no user data. Configure persistent release signing before broader or public distribution.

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
node --check shb-dungeons.js
node --check shb-trials.js
node --check shb-raids.js
node --check shb-alliance.js
node --check shb-field-operations.js
node --check ew-dungeons.js
node --check ew-trials.js
node --check ew-raids.js
node --check ew-alliance.js
node --check dt-dungeons.js
node --check dt-trials.js
node --check dt-raids.js
node --check dt-alliance.js
node --check catalog-order.js
node --check data.js
node --check app.js
node --check tests/app.test.js
node --check tests/android.test.js
node --test tests/*.test.js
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
- `sb-field-operations.js` — opt-in Anemos, Pagos, Pyros, Hydatos, and Baldesion Arsenal guides
- `shb-dungeons.js` — Shadowbringers dungeon guides
- `shb-trials.js` — Shadowbringers normal trial guides
- `shb-raids.js` — Eden Normal raid guides
- `shb-alliance.js` — NieR alliance raid guides
- `shb-field-operations.js` — opt-in Bozja and Zadnor CE, duel, and Normal large-scale raid guides
- `ew-dungeons.js` — Endwalker dungeon guides
- `ew-trials.js` — Endwalker normal trial guides
- `ew-raids.js` — Pandæmonium Normal raid guides
- `ew-alliance.js` — Aglaia, Euphrosyne, and Thaleia alliance raid guides
- `dt-dungeons.js` — Dawntrail dungeon guides
- `dt-trials.js` — Dawntrail normal trial guides
- `dt-raids.js` — Arcadion Normal raid guides
- `dt-alliance.js` — Echoes of Vana’diel alliance raid guides
- `catalog-order.js` — leveling and patch-release ordering for the full catalog
- `data.js` — starter duties and catalog assembly
- `app.js` — filtering, search, rendering, and interactions
- `tests/app.test.js` — data, behavior, and interface smoke tests
- `tests/android.test.js` — Android packaging and offline behavior smoke tests
- `android/` — native Android wrapper and Gradle build
- `.github/workflows/test.yml` — automated web checks
- `.github/workflows/android.yml` — debug APK build and test artifact
