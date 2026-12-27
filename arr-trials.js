const ARR_TRIALS = [
  {
    id: "thornmarch-hard",
    name: "Thornmarch (Hard)",
    expansion: "ARR",
    type: "trial",
    level: 50,
    partySize: 8,
    mode: "Hard",
    roulette: "Trials",
    bosses: ["Good King Moggle Mog XII"],
    summary: "Defeat the Mooglesguard, follow the King's decree safe spots, and mitigate his shared and single-target tankbusters.",
    general: [
      "Mooglesguard: spread for Mograin of Death, soak Pom Meteor circles, and mitigate Moogle Thrust before the King appears.",
      "Good King Moggle Mog XII: follow each decree's safe spot, stack for Twin Pom Meteor, and spread after Mog Stone IV before Mog Creation."
    ],
    roles: {
      tank: ["Moogle Thrust, shared Twin Pom Meteor, and 1000 Kuponze Charge require mitigation; stack when assigned and face Kuporize Swipe away."],
      healer: ["Memento Moogle and Pom Holy deal heavy unavoidable damage; top the party before decrees and heal through poison and AoEs."],
      dps: ["Defeat the Mooglesguard quickly, soak meteor circles, move to the next Moogle-Go-Round caster, and spread after stack markers."]
    },
    tankFlags: ["Tankbuster", "Shared tankbuster", "Mitigation"],
    tags: ["Tankbuster", "Raid damage", "AoE sequences"],
    source: "https://ffxiv.consolegameswiki.com/wiki/Thornmarch_(Hard)"
  },
  {
    id: "relic-reborn-chimera",
    name: "A Relic Reborn: The Chimera",
    expansion: "ARR",
    type: "trial",
    level: 50,
    partySize: 8,
    mode: "Normal",
    roulette: "Trials",
    bosses: ["Dhorme Chimera"],
    summary: "Read the Chimera's Voice attacks, guide Cacophony away from the party, and cleanse its many breath debuffs.",
    general: [
      "Pull the boss outdoors and avoid its frontal breath cones and rear Scorpion's Sting; ranged players should spread out.",
      "Ram's Voice: move out of melee. Dragon's Voice: move into melee. Guide Cacophony's orb away before it explodes."
    ],
    roles: {
      tank: ["Face Lion's Breath away and mitigate heavy main-target and breath damage while keeping the fight in the open area."],
      healer: ["Esuna Paralysis, Heavy, Poison, and Frostbite; pre-shield for Voice attacks and heal Cacophony explosions."],
      dps: ["Avoid side and rear cones, move out for Ram's Voice and in for Dragon's Voice, and guide Cacophony away from allies."]
    },
    tankFlags: ["Mitigation", "Positioning"],
    tags: ["Cleanse", "Positioning", "Raid damage"],
    source: "https://ffxiv.consolegameswiki.com/wiki/A_Relic_Reborn:_The_Chimera"
  },
  {
    id: "relic-reborn-hydra",
    name: "A Relic Reborn: The Hydra",
    expansion: "ARR",
    type: "trial",
    level: 50,
    partySize: 8,
    mode: "Normal",
    roulette: "Trials",
    bosses: ["Hydra"],
    summary: "Share Triumvirate with both tanks, avoid Hydra's medium-range breath, and stack on the boss for Fear Itself.",
    general: [
      "Both tanks stand in front to share Triumvirate; avoid White Breath in front, Mean Thrash behind, and Radiant Breath at medium range.",
      "Move out of Ball of Ice and Fire, stack on Hydra when it runs to the center for Fear Itself, and kill the Wyvern immediately."
    ],
    roles: {
      tank: ["Both tanks share Triumvirate and mitigate Dissever; never stand behind Hydra when Mean Thrash is active."],
      healer: ["Infirmity cannot be cleansed—pre-shield for White and Radiant Breath; cleanse Heavy, Burns, and Poison and heal Fear Itself."],
      dps: ["Stay in melee or at long range rather than medium range, kill the Wyvern immediately, and stack on Hydra for Fear Itself."]
    },
    tankFlags: ["Shared tankbuster", "Mitigation", "Positioning"],
    tags: ["Shared tankbuster", "Cleanse", "Add priority"],
    source: "https://ffxiv.consolegameswiki.com/wiki/A_Relic_Reborn:_The_Hydra"
  },
  {
    id: "whorleater-hard",
    name: "The Whorleater (Hard)",
    expansion: "ARR",
    type: "trial",
    level: 50,
    partySize: 8,
    mode: "Hard",
    roulette: "Trials",
    bosses: ["Leviathan"],
    summary: "Attack the correct head or tail, kill Gyre Spumes, and activate the Elemental Converter before Tidal Wave.",
    general: [
      "The head reflects physical ranged damage and the tail reflects magic; casters use the head, physical ranged use the tail, and melee can use the tail for positionals.",
      "Kill Gyre Spumes and Sahagin adds, move away from revealed dive paths, and activate the Elemental Converter before Tidal Wave."
    ],
    roles: {
      tank: ["Dread Tide is a water-elemental tankbuster—mitigate it and control head and tail positioning while avoiding Body Slam and Spinning Dive."],
      healer: ["Tidal Roar is unavoidable raid damage; cleanse Dropsy, Heavy, and Hysteria where possible and heal through the converter phase."],
      dps: ["Use the correct head or tail to avoid Veil of the Whorl reflection, prioritize Gyre Spumes, and activate the converter when assigned."]
    },
    tankFlags: ["Tankbuster", "Mitigation", "Positioning"],
    tags: ["Tankbuster", "Duty action", "Add priority"],
    source: "https://ffxiv.consolegameswiki.com/wiki/The_Whorleater_(Hard)"
  },
  {
    id: "battle-on-the-big-bridge",
    name: "Battle on the Big Bridge",
    expansion: "ARR",
    type: "trial",
    level: 50,
    partySize: 8,
    mode: "Normal",
    roulette: "Trials",
    bosses: ["Gilgamesh"],
    summary: "Kite Enkidu during Toad, heal Confusion to full, and avoid Gilgamesh's whirlwinds and jump attacks.",
    general: [
      "Phase 1: dodge Bitter End and Pradamante, kite Enkidu while Toaded, and heal Rocket Punch's Confusion to full.",
      "Phase 2: group and burn the add waves. Phase 3: avoid Whirlwinds and Giga Jump while managing multiple Toad and Minimum effects."
    ],
    roles: {
      tank: ["Kite Enkidu away from the Toaded player and mitigate Bitter End and Giga Jump while keeping Gilgamesh clear of whirlwinds."],
      healer: ["Keep regeneration active and heal Rocket Punch's Confusion to full; cleanse Heavy and heal through repeated transformation phases."],
      dps: ["Group and burn the phase-two adds, spread for Pradamante and Giga Jump, and avoid whirlwinds especially while transformed."]
    },
    tankFlags: ["Mitigation", "Add tanking"],
    tags: ["Cleanse", "Add priority", "Positioning"],
    source: "https://ffxiv.consolegameswiki.com/wiki/Battle_on_the_Big_Bridge"
  },
  {
    id: "striking-tree-hard",
    name: "The Striking Tree (Hard)",
    expansion: "ARR",
    type: "trial",
    level: 50,
    partySize: 8,
    mode: "Hard",
    roulette: "Trials",
    bosses: ["Ramuh"],
    summary: "Avoid Shock Strike, preserve Lightning Orbs for Rolling Thunder, and kill Grey Arbiters before Judgment Bolt.",
    general: [
      "Stay away from the main tank for Shock Strike and leave at least three Lightning Orbs available to break Rolling Thunder.",
      "Use Thunderstorm to free players with Chaotic Strike and kill all Grey Arbiters before Judgment Bolt."
    ],
    roles: {
      tank: ["Shock Strike is an untelegraphed tankbuster that also hurts nearby non-tanks—mitigate it and keep the party clear; use max melee for Thunderspark."],
      healer: ["Heal through Rolling Thunder and Judgment Bolt, avoid extra orbs after Surge Protection, and help free Terror with Thunderstorm."],
      dps: ["Kill Grey Arbiters immediately, sidestep their beams, preserve orbs, and have the assigned player touch three to break Rolling Thunder."]
    },
    tankFlags: ["Tankbuster", "Mitigation", "Positioning"],
    tags: ["Tankbuster", "Add priority", "Debuff management"],
    source: "https://ffxiv.consolegameswiki.com/wiki/The_Striking_Tree_(Hard)"
  },
  {
    id: "akh-afah-amphitheatre-hard",
    name: "The Akh Afah Amphitheatre (Hard)",
    expansion: "ARR",
    type: "trial",
    level: 50,
    partySize: 8,
    mode: "Hard",
    roulette: "Trials",
    bosses: ["Shiva"],
    summary: "Read Shiva's stances, keep everyone out of Icebrand, kill Ice Soldiers before Diamond Dust, and stand still on Thin Ice.",
    general: [
      "Staff form: spread for Hailstorm. Sword form: mitigate and face Icebrand away, then move behind for Glacier Bash. Unarmed form: use Icicle Impact safe spots.",
      "Kill Ice Soldiers before Diamond Dust; in phase two, stand still during Permafrost and kill boulders to free frozen players."
    ],
    roles: {
      tank: ["Icebrand is a conal tankbuster that can one-shot non-tanks—use major mitigation and face it away; pick up Ice Soldiers and avoid Glacier Bash."],
      healer: ["Heal Absolute Zero and Diamond Dust, manage Vulnerability Up stacks, and stay clear of Icebrand while freeing frozen players."],
      dps: ["Spread for Hailstorm, use Icicle Impact safe spots, kill Ice Soldiers quickly, and remain still during Permafrost."]
    },
    tankFlags: ["Major tankbuster", "Major mitigation", "Add tanking"],
    tags: ["Major mitigation", "Add priority", "Positioning"],
    source: "https://ffxiv.consolegameswiki.com/wiki/The_Akh_Afah_Amphitheatre_(Hard)"
  },
  {
    id: "dragons-neck",
    name: "The Dragon's Neck",
    expansion: "ARR",
    type: "trial",
    level: 50,
    partySize: 8,
    mode: "Normal",
    roulette: "Trials",
    bosses: ["Ultros and Typhon"],
    summary: "Avoid knockback off the arena and use Aqua Breath to gain Wet Plate before using Imp Punch against Typhon.",
    general: [
      "Tank Ultros and Typhon separately and focus Ultros first; never let the whole party be knocked outside the arena.",
      "During Imp Song, DPS get hit by Aqua Breath for Wet Plate, then use Imp Punch on Typhon to remove Invigorate; stay centered for Severe Snort and Snortsault."
    ],
    roles: {
      tank: ["Grind is an untelegraphed tankbuster—mitigate it and avoid Fungah knockback off the arena while keeping the two bosses separated."],
      healer: ["Heal through Megavolt, Fireball, and the knockback phases; keep players centered and cleanse applicable debuffs."],
      dps: ["Focus Ultros first, gain Wet Plate from Aqua Breath during Imp Song, then Imp Punch Typhon while avoiding weights and tentacles."]
    },
    tankFlags: ["Tankbuster", "Mitigation", "Knockback"],
    tags: ["Tankbuster", "Knockback", "Duty action"],
    source: "https://ffxiv.consolegameswiki.com/wiki/The_Dragon%27s_Neck"
  },
  {
    id: "chrysalis",
    name: "The Chrysalis",
    expansion: "ARR",
    type: "trial",
    level: 50,
    partySize: 8,
    mode: "Normal",
    roulette: "Trials",
    bosses: ["Nabriales"],
    summary: "Balance orb vulnerabilities, swap tanks for Spark, and soak meteors while DPS destroys the tear before the giant meteor lands.",
    general: [
      "Alternate large and small orbs to balance physical and magical vulnerability, and stack for healing at three or more stacks.",
      "Swap tanks for Double and Triple Spark. At 20%, tanks soak meteor circles while DPS immediately destroy the tear before the giant meteor lands."
    ],
    roles: {
      tank: ["Swap for Double and Triple Spark and mitigate Quake; during the meteor phase, soak each landing circle and Sprint between meteors."],
      healer: ["Stack and heal at three or more orb stacks, pre-shield before the vortex, and keep meteor-soaking tanks alive while DPS burns the tear."],
      dps: ["Alternate orb sizes, save Limit Break for the meteor phase, and group on the tear immediately after it spawns."]
    },
    tankFlags: ["Tank swap", "Mitigation", "Shared mechanics"],
    tags: ["Tank swap", "DPS check", "Raid damage"],
    source: "https://ffxiv.consolegameswiki.com/wiki/The_Chrysalis"
  },
  {
    id: "battle-in-the-big-keep",
    name: "Battle in the Big Keep",
    expansion: "ARR",
    type: "trial",
    level: 50,
    partySize: 8,
    mode: "Normal",
    roulette: "Trials",
    bosses: ["Gilgamesh and Enkidu"],
    summary: "Focus Enkidu first, let chickens clear tornadoes, and kill Iron Chain and at least three Dragon's Heads in phase two.",
    general: [
      "Phase 1: tanks take separate bosses and the group focuses Enkidu; Chickened players run through Mini Tornadoes to clear them.",
      "Phase 2: kill Iron Chain to free the target and at least three Dragon's Heads before Dragonstrike; dodge Icewind and Lightning Orbs."
    ],
    roles: {
      tank: ["Each tank takes one boss in phase one; Sword Dance is a frontal multi-hit tankbuster—mitigate it or move behind and avoid Masamune's path."],
      healer: ["Cleanse Web's Heavy and Slow and Iron Chain's Bleed after release; heal Moonlight and Dragonstrike while keeping the tank topped."],
      dps: ["Focus Enkidu first, use Chicken form to clear tornadoes, kill Iron Chain and at least three Dragon's Heads, and dodge crisscross AoEs."]
    },
    tankFlags: ["Tankbuster", "Mitigation", "Add tanking"],
    tags: ["Tankbuster", "Add priority", "Cleanse"],
    source: "https://ffxiv.consolegameswiki.com/wiki/Battle_in_the_Big_Keep"
  }
];

if (typeof module !== "undefined" && module.exports) {
  module.exports = ARR_TRIALS;
}
