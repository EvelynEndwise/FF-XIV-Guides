const additionalDungeons = typeof ARR_DUNGEONS !== "undefined" ? ARR_DUNGEONS : require("./arr-dungeons.js");
const additionalTrials = typeof ARR_TRIALS !== "undefined" ? ARR_TRIALS : require("./arr-trials.js");
const additionalRaids = typeof ARR_RAIDS !== "undefined" ? ARR_RAIDS : require("./arr-raids.js");
const additionalAlliance = typeof ARR_ALLIANCE !== "undefined" ? ARR_ALLIANCE : require("./arr-alliance.js");
const hwDungeons = typeof HW_DUNGEONS !== "undefined" ? HW_DUNGEONS : require("./hw-dungeons.js");
const hwTrials = typeof HW_TRIALS !== "undefined" ? HW_TRIALS : require("./hw-trials.js");
const hwRaids = typeof HW_RAIDS !== "undefined" ? HW_RAIDS : require("./hw-raids.js");
const hwAlliance = typeof HW_ALLIANCE !== "undefined" ? HW_ALLIANCE : require("./hw-alliance.js");
const sbDungeons = typeof SB_DUNGEONS !== "undefined" ? SB_DUNGEONS : require("./sb-dungeons.js");
const sbTrials = typeof SB_TRIALS !== "undefined" ? SB_TRIALS : require("./sb-trials.js");
const sbRaids = typeof SB_RAIDS !== "undefined" ? SB_RAIDS : require("./sb-raids.js");
const sbAlliance = typeof SB_ALLIANCE !== "undefined" ? SB_ALLIANCE : require("./sb-alliance.js");
const sbFieldOperations = typeof SB_FIELD_OPERATIONS !== "undefined" ? SB_FIELD_OPERATIONS : require("./sb-field-operations.js");
const shbDungeons = typeof SHB_DUNGEONS !== "undefined" ? SHB_DUNGEONS : require("./shb-dungeons.js");
const shbTrials = typeof SHB_TRIALS !== "undefined" ? SHB_TRIALS : require("./shb-trials.js");
const shbRaids = typeof SHB_RAIDS !== "undefined" ? SHB_RAIDS : require("./shb-raids.js");
const shbAlliance = typeof SHB_ALLIANCE !== "undefined" ? SHB_ALLIANCE : require("./shb-alliance.js");
const shbFieldOperations = typeof SHB_FIELD_OPERATIONS !== "undefined" ? SHB_FIELD_OPERATIONS : require("./shb-field-operations.js");
const ewDungeons = typeof EW_DUNGEONS !== "undefined" ? EW_DUNGEONS : require("./ew-dungeons.js");
const ewTrials = typeof EW_TRIALS !== "undefined" ? EW_TRIALS : require("./ew-trials.js");
const ewRaids = typeof EW_RAIDS !== "undefined" ? EW_RAIDS : require("./ew-raids.js");
const ewAlliance = typeof EW_ALLIANCE !== "undefined" ? EW_ALLIANCE : require("./ew-alliance.js");
const dtDungeons = typeof DT_DUNGEONS !== "undefined" ? DT_DUNGEONS : require("./dt-dungeons.js");
const dtTrials = typeof DT_TRIALS !== "undefined" ? DT_TRIALS : require("./dt-trials.js");
const dtRaids = typeof DT_RAIDS !== "undefined" ? DT_RAIDS : require("./dt-raids.js");
const dtAlliance = typeof DT_ALLIANCE !== "undefined" ? DT_ALLIANCE : require("./dt-alliance.js");
const catalogOrder = typeof CATALOG_ORDER !== "undefined" ? CATALOG_ORDER : require("./catalog-order.js");
const catalogRank = new Map(catalogOrder.map((id, index) => [id, index]));

const DUTIES = [
  {
    id: "sastasha-hard",
    name: "Sastasha (Hard)",
    expansion: "ARR",
    type: "dungeon",
    level: 50,
    partySize: 4,
    mode: "Hard",
    roulette: "High-level Dungeons",
    bosses: ["Karlabos", "Captain Madison", "Kraken"],
    summary: "Cleanse Slime before Tail Screw, burst Captain Madison after his charge, and prioritize the Kraken's Arms.",
    general: [
      "Karlabos: avoid overlapping Aqua Balls and remove Slime before Tail Screw.",
      "Captain Madison: burst him after his charge.",
      "Kraken: prioritize Arms over Tentacles."
    ],
    roles: {
      tank: [
        "Keep your HP high during Karlabos. If assigned, pass Prey to a nearby DPS before being stunned so they can interrupt Tail Screw."
      ],
      healer: [
        "Removing Slime before Tail Screw is the top priority; Tail Screw leaves the target at 1% HP but kills them if Slime is present.",
        "Cleanse Blind from Kraken's Ink Jet."
      ],
      dps: [
        "Avoid stacking Aqua Balls, burst Madison after his charge, and kill Kraken's Arms while generally ignoring Tentacles."
      ]
    },
    tankFlags: ["Mitigation"],
    tags: ["Cleanse", "Positioning", "Add priority"],
    source: "https://ffxiv.consolegameswiki.com/wiki/Sastasha_%28Hard%29"
  },
  {
    id: "stone-vigil-hard",
    name: "The Stone Vigil (Hard)",
    expansion: "ARR",
    type: "dungeon",
    level: 50,
    partySize: 4,
    mode: "Hard",
    roulette: "High-level Dungeons",
    bosses: ["Gorynich", "Cuca Fera", "Giruveganaus"],
    summary: "Manage Gorynich's adds, operate the cannons safely during Cuca Fera, and watch Giruveganaus' attack tells.",
    general: [
      "Gorynich: kill adds away from the boss.",
      "Cuca Fera: stop firing during Diamondback, rotate cannon stuns for Hard Stomp, and protect the NPCs.",
      "Giruveganaus: use the flank safe zone and watch his attack tells."
    ],
    roles: {
      tank: [
        "Gorynich's Rake is a cleaving tankbuster—mitigate it. Tank him in a corner and do not aggro the adds targeting the healer.",
        "Giruveganaus ignores enmity, so watch his tells rather than relying on threat."
      ],
      healer: [
        "Stay clear of Gorynich's adds.",
        "Giruveganaus applies Infirmity, reducing healing received, so preventive shields and mitigation are especially valuable."
      ],
      dps: [
        "Kill Gorynich's adds quickly without taking aggro.",
        "Perform assigned cannon and stun duties during Cuca Fera, then burst the original Giruveganaus before the clone."
      ]
    },
    tankFlags: ["Tankbuster", "Mitigation"],
    tags: ["Tankbuster", "Interrupts", "Positioning"],
    source: "https://ffxiv.consolegameswiki.com/wiki/The_Stone_Vigil_%28Hard%29"
  },
  {
    id: "castrum-meridianum",
    name: "Castrum Meridianum",
    expansion: "ARR",
    type: "dungeon",
    level: 50,
    partySize: 4,
    mode: "Normal",
    roulette: "Main Scenario",
    bosses: ["The Black Eft", "Magitek Vanguard F-1", "Livia sas Junius"],
    summary: "Learn Livia's AoE sequences and plan healing for repeated unavoidable raid damage.",
    general: [
      "Avoid the Black Eft's frontal ray and targeted cannon.",
      "Learn Livia's Roundhouse, Infinite Reach, and Angry Salamander sequences rather than reacting to each AoE independently."
    ],
    roles: {
      tank: [
        "Cermet Drill and Aglaea Climb are tankbusters—use mitigation.",
        "Face frontal attacks such as Overcharge away from the party."
      ],
      healer: [
        "Incendiary Support and Artificial Plasma are unavoidable raid damage.",
        "Plan recovery cooldowns for Livia's final Artificial Boost and Plasma sequence."
      ],
      dps: [
        "Move out of targeted AoEs and kill requested reinforcements promptly.",
        "Follow Livia's out-then-in and between-the-lines safe spots."
      ]
    },
    tankFlags: ["Tankbuster", "Mitigation"],
    tags: ["Tankbuster", "Raid damage", "AoE sequences"],
    source: "https://ffxiv.consolegameswiki.com/wiki/Castrum_Meridianum"
  },
  {
    id: "bowl-of-embers-hard",
    name: "The Bowl of Embers (Hard)",
    expansion: "ARR",
    type: "trial",
    level: 50,
    partySize: 8,
    mode: "Hard",
    roulette: "Trials",
    bosses: ["Ifrit"],
    summary: "Destroy all four Infernal Nails before Hellfire while avoiding Ifrit's frontal attacks and fire zones.",
    general: [
      "Avoid frontal Incinerate and the Crimson Cyclone dash. Move out of Eruption and Radiant Plume.",
      "At roughly 50% HP, destroy all four Infernal Nails before Hellfire."
    ],
    roles: {
      tank: [
        "Keep Ifrit near the edge so ranged players avoid Vulcan Burst.",
        "No major tank swap is required in this mode; avoid stacking on the tank during Hellfire."
      ],
      healer: [
        "Hellfire remains heavy raidwide damage even when the nails are destroyed.",
        "Pre-shield or use regeneration, then recover the tank before subsequent close-range damage."
      ],
      dps: [
        "Infernal Nails are the top priority. Use Limit Break if assigned.",
        "Stay clear of plumes and Ifrit's dash path."
      ]
    },
    tankFlags: ["Positioning"],
    tags: ["Add priority", "Raid damage", "Positioning"],
    source: "https://ffxiv.consolegameswiki.com/wiki/The_Bowl_of_Embers_%28Hard%29"
  },
  {
    id: "navel-hard",
    name: "The Navel (Hard)",
    expansion: "ARR",
    type: "trial",
    level: 50,
    partySize: 8,
    mode: "Hard",
    roulette: "Trials",
    bosses: ["Titan"],
    summary: "Control knockbacks, break Granite Gaols, and destroy Titan's Heart before Earthen Fury.",
    general: [
      "Avoid Landslide knockback off the platform. For Geocrush, stand just inside the red perimeter—not in the center.",
      "Spread for Weight of the Land, dodge Bomb Boulders in order, break Granite Gaols, and kill Titan's Heart before Earthen Fury."
    ],
    roles: {
      tank: [
        "Mitigate Rock Buster, especially the later heavy Mountain Buster.",
        "Face frontal attacks away and avoid Landslide knockback."
      ],
      healer: [
        "Tumult can repeat several times, so plan sustained raid healing.",
        "Earthen Fury is manageable if Titan's Heart was destroyed; cleanse Damage Down after a Gaol."
      ],
      dps: [
        "Break Granite Gaols quickly and prioritize Titan's Heart before Earthen Fury.",
        "Otherwise, handle your marked circles and bomb dodges."
      ]
    },
    tankFlags: ["Tankbuster", "Mitigation"],
    tags: ["Tankbuster", "Knockback", "Add priority"],
    source: "https://ffxiv.consolegameswiki.com/wiki/The_Navel_%28Hard%29"
  },
  {
    id: "howling-eye-hard",
    name: "The Howling Eye (Hard)",
    expansion: "ARR",
    type: "trial",
    level: 50,
    partySize: 8,
    mode: "Hard",
    roulette: "Trials",
    bosses: ["Garuda"],
    summary: "Preserve the stone pillars, prioritize the correct adds, and prepare for Aerial Blast.",
    general: [
      "Protect the stone pillars. Avoid damaging them with Friction or Wicked Wheel, kill Razor Plumes, and hide behind pillars during Mistral Song and Shriek.",
      "Aerial Blast damage depends on pillar condition."
    ],
    roles: {
      tank: [
        "Downburst and Slipstream are frontal—face Garuda and her adds away.",
        "In phase two, the off-tank handles adds; mitigate the red-beam add and Garuda's increased damage."
      ],
      healer: [
        "Pre-shield for Aerial Blast.",
        "Phase two combines substantial raid damage with heavy tank damage, so coordinate cooldowns between healers."
      ],
      dps: [
        "Kill the green-beam Suparna or Chirada before the red-beam add.",
        "Prioritize Satin Plume to prevent party-wide Sleep, and move to the center for Eye of the Storm."
      ]
    },
    tankFlags: ["Mitigation", "Add tanking"],
    tags: ["Add priority", "Line of sight", "Raid damage"],
    source: "https://ffxiv.consolegameswiki.com/wiki/The_Howling_Eye_%28Hard%29"
  },
  {
    id: "binding-coil-turn-1",
    name: "The Binding Coil of Bahamut — Turn 1",
    expansion: "ARR",
    type: "raid",
    level: 50,
    partySize: 8,
    mode: "Challenge",
    roulette: "Not in normal roulettes",
    challenge: true,
    bosses: ["ADS", "Caduceus"],
    summary: "Control ADS Nodes, manage Dark Matter Slimes, and keep the split Caduceus copies separated and balanced.",
    general: [
      "Coordinate High Voltage interrupts against ADS and keep its Nodes away.",
      "Against Caduceus, spread for Regorge and glowing platforms. Assigned players weaken Dark Matter Slimes before feeding them to Caduceus to remove a Damage Up stack."
    ],
    roles: {
      tank: [
        "Face Hood Swing away. The off-tank controls ADS Nodes and takes one Caduceus after Split.",
        "Mitigate as Caduceus gains Damage Up stacks."
      ],
      healer: [
        "Cleanse Paralysis from High Voltage.",
        "Prepare for steadily increasing boss damage, particularly after the split."
      ],
      dps: [
        "Only assigned slime handlers should attack the slimes.",
        "After Split, keep the copies separated and at similar HP."
      ]
    },
    tankFlags: ["Mitigation", "Add tanking", "Tank swap"],
    tags: ["Interrupts", "Add priority", "Tank swap"],
    source: "https://ffxiv.consolegameswiki.com/wiki/The_Binding_Coil_of_Bahamut_-_Turn_1"
  },
  {
    id: "binding-coil-turn-5",
    name: "The Binding Coil of Bahamut — Turn 5",
    expansion: "ARR",
    type: "raid",
    level: 50,
    partySize: 8,
    mode: "Challenge",
    roulette: "Not in normal roulettes",
    challenge: true,
    bosses: ["Twintania"],
    summary: "Coordinate Fireball stacks, Death Sentence swaps, Conflagration kills, and Divebomb movement.",
    general: [
      "Split into left and right groups for Fireball, stacking only with your assigned side.",
      "Destroy Conflagration quickly, avoid Divebomb lines, and watch Neurolink puddles."
    ],
    roles: {
      tank: [
        "Death Sentence requires a swap and substantial mitigation.",
        "Keep Twintania clear of Neurolink and face its cleaves away."
      ],
      healer: [
        "Expect heavy tank damage around Death Sentence alongside Fireball and Divebomb raid damage.",
        "Coordinate cooldowns with the tank swaps."
      ],
      dps: [
        "Remain in your Fireball group and switch to Conflagration immediately.",
        "Move out of the marked Divebomb path."
      ]
    },
    tankFlags: ["Tankbuster", "Tank swap", "Major mitigation"],
    tags: ["Tank swap", "Stacks", "Positioning"],
    source: "https://ffxiv.consolegameswiki.com/wiki/The_Binding_Coil_of_Bahamut_-_Turn_5"
  },
  {
    id: "final-coil-turn-4",
    name: "The Final Coil of Bahamut — Turn 4",
    expansion: "ARR",
    type: "raid",
    level: 50,
    partySize: 8,
    mode: "Challenge",
    roulette: "Not in normal roulettes",
    challenge: true,
    bosses: ["Bahamut Prime"],
    summary: "Survive Flatten and Flare Breath, coordinate Megaflare, and manage adds across every phase.",
    general: [
      "Avoid the instant-death walls.",
      "For Megaflare, spread initially, then crystal-ringed players stack together. Earth Shaker targets place puddles along the arena edges."
    ],
    roles: {
      tank: [
        "Flatten requires major mitigation or an invulnerability; a subsequent swap can split cooldown usage.",
        "Flare Breath is a heavy cleave. The off-tank handles Shadow adds."
      ],
      healer: [
        "Flatten, Flare Breath, Gigaflare, and Rage of Bahamut produce severe tank and raid damage.",
        "Plan a cooldown rotation across the entire fight."
      ],
      dps: [
        "Follow Megaflare spread and stack assignments, and soak towers when assigned.",
        "Switch to adds without concentrating too many Suffocated Will stacks on one player."
      ]
    },
    tankFlags: ["Major tankbuster", "Major mitigation", "Tank swap"],
    tags: ["Major mitigation", "Stacks", "Add priority"],
    source: "https://ffxiv.consolegameswiki.com/wiki/The_Final_Coil_of_Bahamut_-_Turn_4"
  },
  {
    id: "labyrinth-of-the-ancients",
    name: "The Labyrinth of the Ancients",
    expansion: "ARR",
    type: "alliance",
    level: 50,
    partySize: 24,
    mode: "Normal",
    roulette: "Alliance Raids",
    bosses: ["Bone Dragon", "Thanatos", "King Behemoth", "Phlegethon"],
    summary: "Coordinate three parties through separate bosses, then regroup on assigned platforms for Ancient Flare.",
    general: [
      "The three parties take separate paths. Thanatos: buffed players attack the boss while others kill adds; protect the Magic Pots.",
      "King Behemoth: drop comets outside its targeting ring and hide behind them for Ecliptic Meteor.",
      "Phlegethon: preassign A, B, and C platforms and return to them for Ancient Flare."
    ],
    roles: {
      tank: [
        "Thanatos requires swaps as Astral Realignment moves. Face its cleave away from the group and pots.",
        "Tank King Behemoth's Iron Giants away from players and comets."
      ],
      healer: [
        "Keep Thanatos' Magic Pots alive.",
        "During Phlegethon, Rescue can save someone running late to their assigned platform."
      ],
      dps: [
        "During Thanatos, kill adds threatening the pots unless you have Astral Realignment.",
        "During King Behemoth, prioritize adds threatening the comets; during Phlegethon, kill adds and reach your platform quickly."
      ]
    },
    tankFlags: ["Tank swap", "Add tanking"],
    tags: ["Alliance coordination", "Tank swap", "Positioning"],
    source: "https://ffxiv.consolegameswiki.com/wiki/The_Labyrinth_of_the_Ancients"
  },
  ...additionalDungeons,
  ...additionalTrials,
  ...additionalRaids,
  ...additionalAlliance,
  ...hwDungeons,
  ...hwTrials,
  ...hwRaids,
  ...hwAlliance,
  ...sbDungeons,
  ...sbTrials,
  ...sbRaids,
  ...sbAlliance,
  ...sbFieldOperations,
  ...shbDungeons,
  ...shbTrials,
  ...shbRaids,
  ...shbAlliance,
  ...shbFieldOperations,
  ...ewDungeons,
  ...ewTrials,
  ...ewRaids,
  ...ewAlliance,
  ...dtDungeons,
  ...dtTrials,
  ...dtRaids,
  ...dtAlliance
].sort((first, second) => {
  const firstRank = catalogRank.get(first.id);
  const secondRank = catalogRank.get(second.id);
  if (firstRank === undefined || secondRank === undefined) {
    throw new Error("Every duty must have an entry in catalog-order.js");
  }
  return firstRank - secondRank;
});

if (typeof module !== "undefined" && module.exports) {
  module.exports = DUTIES;
}
