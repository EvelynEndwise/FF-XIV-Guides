const ARR_CATALOG_ORDER = [
  "sastasha",
  "tam-tara-deepcroft",
  "copperbell-mines",
  "halatali",
  "thousand-maws-toto-rak",
  "haukke-manor",
  "brayfloxs-longstop",
  "sunken-temple-qarn",
  "cutters-cry",
  "stone-vigil",
  "dzemael-darkhold",
  "aurum-vale",

  "castrum-meridianum",
  "praetorium",
  "wanderers-palace",
  "amdapor-keep",
  "bowl-of-embers-hard",
  "navel-hard",
  "howling-eye-hard",
  "binding-coil-turn-1",
  "binding-coil-turn-2",
  "binding-coil-turn-3",
  "binding-coil-turn-4",
  "binding-coil-turn-5",

  "pharos-sirius",
  "copperbell-mines-hard",
  "haukke-manor-hard",
  "labyrinth-of-the-ancients",
  "thornmarch-hard",
  "relic-reborn-chimera",
  "relic-reborn-hydra",

  "lost-city-amdapor",
  "halatali-hard",
  "brayfloxs-longstop-hard",
  "whorleater-hard",
  "battle-on-the-big-bridge",
  "second-coil-turn-1",
  "second-coil-turn-2",
  "second-coil-turn-3",
  "second-coil-turn-4",

  "syrcus-tower",
  "striking-tree-hard",
  "hullbreaker-isle",
  "tam-tara-deepcroft-hard",
  "stone-vigil-hard",

  "snowcloak",
  "sastasha-hard",
  "sunken-temple-qarn-hard",
  "akh-afah-amphitheatre-hard",
  "dragons-neck",
  "final-coil-turn-1",
  "final-coil-turn-2",
  "final-coil-turn-3",
  "final-coil-turn-4",

  "world-of-darkness",
  "keeper-of-the-lake",
  "wanderers-palace-hard",
  "amdapor-keep-hard",
  "chrysalis",
  "battle-in-the-big-keep"
];

const HW_CATALOG_ORDER = [
  "dusk-vigil",
  "thok-ast-thok-hard",
  "sohm-al",
  "aery",
  "vault",
  "limitless-blue-hard",
  "great-gubal-library",

  "aetherochemical-research-facility",
  "neverreap",
  "fractal-continuum",
  "singularity-reactor",
  "alexander-fist-of-the-father",
  "alexander-cuff-of-the-father",
  "alexander-arm-of-the-father",
  "alexander-burden-of-the-father",

  "saint-mociannes-arboretum",
  "pharos-sirius-hard",
  "void-ark",

  "antitower",
  "lost-city-amdapor-hard",
  "containment-bay-s1t7",
  "alexander-fist-of-the-son",
  "alexander-cuff-of-the-son",
  "alexander-arm-of-the-son",
  "alexander-burden-of-the-son",

  "sohr-khai",
  "hullbreaker-isle-hard",
  "final-steps-of-faith",
  "weeping-city-of-mhach",

  "xelphatol",
  "great-gubal-library-hard",
  "containment-bay-p1t6",
  "alexander-eyes-of-the-creator",
  "alexander-breath-of-the-creator",
  "alexander-heart-of-the-creator",
  "alexander-soul-of-the-creator",

  "baelsars-wall",
  "sohm-al-hard",
  "containment-bay-z1t9",
  "dun-scaith"
];

const CATALOG_ORDER = [...ARR_CATALOG_ORDER, ...HW_CATALOG_ORDER];

if (typeof module !== "undefined" && module.exports) {
  module.exports = CATALOG_ORDER;
}
