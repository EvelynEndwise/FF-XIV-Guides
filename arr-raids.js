const ARR_RAIDS = [
  {
    id: "binding-coil-turn-2",
    name: "The Binding Coil of Bahamut — Turn 2",
    expansion: "ARR",
    type: "raid",
    level: 50,
    partySize: 8,
    mode: "Challenge",
    roulette: "Not in normal roulettes",
    challenge: true,
    bosses: ["ADS"],
    summary: "Choose which Nodes to remove, interrupt High Voltage, and pass Allagan Rot before it explodes in this build-your-own-boss gauntlet.",
    general: [
      "Each Node killed removes one ADS attack but buffs the remaining bosses; agree on a route and kill at least three Nodes to reach ADS.",
      "Interrupt High Voltage, avoid each Node's AoEs, and transfer Allagan Rot before it expires without passing it back to an immune player."
    ],
    roles: {
      tank: ["Cleave applies stacking Vulnerability Up—swap or mitigate and face it away; handle Allagan Rot on the tank if assigned."],
      healer: ["Cleanse Paralysis from High Voltage and node debuffs such as Heavy and Bleeding; heal Vacuum Wave and prevent Rot explosions."],
      dps: ["Follow the assigned Node route, interrupt High Voltage, spread for Chain Lightning, move puddles, and pass Allagan Rot before expiry."]
    },
    tankFlags: ["Tank swap", "Mitigation", "Debuff management"],
    tags: ["Interrupts", "Debuff management", "Add priority"],
    source: "https://ffxiv.consolegameswiki.com/wiki/The_Binding_Coil_of_Bahamut_-_Turn_2"
  },
  {
    id: "binding-coil-turn-3",
    name: "The Binding Coil of Bahamut — Turn 3",
    expansion: "ARR",
    type: "raid",
    level: 50,
    partySize: 8,
    mode: "Challenge",
    roulette: "Not in normal roulettes",
    challenge: true,
    bosses: [],
    format: "Jumping pad maze · no boss",
    summary: "Descend through the jumping-pad maze by aiming each pad with its blue direction circle; there is no final boss.",
    general: [
      "Stay together and assign one leader; stand on the blue direction circle before using the center pad to aim the jump toward the next blue ring.",
      "Mobs and chests are optional, and this turn has no final boss or tomestone reward; avoid unnecessary Golem aggro."
    ],
    roles: {
      tank: ["Stay with the group and keep Golems away from weaker players; mitigate unnecessary trash pulls and help the leader align pads."],
      healer: ["Follow the assigned leader and heal any trash damage; there are no boss mechanics to manage in this turn."],
      dps: ["Follow the leader, stand on the blue direction circle before the center pad, and avoid unnecessary Golem aggro."]
    },
    tankFlags: ["Positioning"],
    tags: ["Jumping maze", "No boss", "Party coordination"],
    source: "https://ffxiv.consolegameswiki.com/wiki/The_Binding_Coil_of_Bahamut_-_Turn_3"
  },
  {
    id: "binding-coil-turn-4",
    name: "The Binding Coil of Bahamut — Turn 4",
    expansion: "ARR",
    type: "raid",
    level: 50,
    partySize: 8,
    mode: "Challenge",
    roulette: "Not in normal roulettes",
    challenge: true,
    bosses: ["Clockwork Brigade"],
    summary: "Use physical damage on Knights and magical damage on Soldiers, burn Dreadnoughts before they eat more bugs, and avoid Rook POX cones.",
    general: [
      "AoE the bugs; physical DPS take Knights while magical DPS take Soldiers. Let a Dreadnought eat the first bug wave, then burn it before it can eat another.",
      "Face Rooks away for POX. In the final phase, kill the Rook, then the weakened Dreadnought, remove bugs, and finish the remaining Dreadnought."
    ],
    roles: {
      tank: ["Main tank handles Dreadnoughts with major mitigation and moves them away from the party; off-tank controls Knights, Soldiers, and adds while facing Rooks away."],
      healer: ["Heal bug drain and heavy Dreadnought hits, split tank healing in the final phase, and prepare for sustained raidwide damage."],
      dps: ["Use physical damage on Knights and magical on Soldiers, AoE bugs, and follow the final Rook → weakened Dreadnought → remaining Dreadnought order."]
    },
    tankFlags: ["Major mitigation", "Add tanking", "Positioning"],
    tags: ["Add priority", "Damage typing", "DPS check"],
    source: "https://ffxiv.consolegameswiki.com/wiki/The_Binding_Coil_of_Bahamut_-_Turn_4"
  },
  {
    id: "second-coil-turn-1",
    name: "The Second Coil of Bahamut — Turn 1",
    expansion: "ARR",
    type: "raid",
    level: 50,
    partySize: 8,
    mode: "Challenge",
    roulette: "Not in normal roulettes",
    challenge: true,
    bosses: ["Rafflesia"],
    summary: "Swap for Bloody Caress, break Thorn Whip tethers, stand still for Blighted Bouquet, and stop Slugs from devouring Acidic Honey.",
    general: [
      "Swap at two to three Bloody Caress stacks, break Thorn Whip by spreading in line, and put the Floral Trap target on a briar while others move opposite the boss.",
      "Stop all movement and actions for Blighted Bouquet, kill the Honey-glazed player's Hornet, and in phase three kill Slugs before they devour Acidic Honey."
    ],
    roles: {
      tank: ["Bloody Caress applies stacking Vulnerability Up—swap at two to three stacks and mitigate Swarm; move Rafflesia away from center bulbs."],
      healer: ["Heal Spit, Leafstorm, and Acid Ooze; keep the Honey-glazed target alive and top the tank after Caress and during Swarm."],
      dps: ["Break tethers in line, kill center bulbs and the Hornet, use a briar for Floral Trap, and kill Slugs without attacking Acidic Honey."]
    },
    tankFlags: ["Tank swap", "Mitigation", "Debuff management"],
    tags: ["Tank swap", "Tethers", "Add priority"],
    source: "https://ffxiv.consolegameswiki.com/wiki/The_Second_Coil_of_Bahamut_-_Turn_1"
  },
  {
    id: "second-coil-turn-2",
    name: "The Second Coil of Bahamut — Turn 2",
    expansion: "ARR",
    type: "raid",
    level: 50,
    partySize: 8,
    mode: "Challenge",
    roulette: "Not in normal roulettes",
    challenge: true,
    bosses: ["Melusine"],
    summary: "Aim Cursed Voice cones safely, hide from Cursed Shriek behind petrified Renaud, and cleanse Allagan Venom immediately.",
    general: [
      "Cursed Voice targets emit a frontal cone when the debuff expires; aim it away from Melusine and allies, using it to petrify Renaud when assigned.",
      "Cursed Shriek requires line of sight blocked by a stone-cursed Renaud; look away from Petrifaction and kill Fatedealers and the Prosector quickly."
    ],
    roles: {
      tank: ["Face Tail Slap, Circle Blade, and Red Lotus Blade away; mitigate the Prosector's Dark Sphere and look away from Petrifaction."],
      healer: ["Cleanse Allagan Venom immediately and heal Arrow Deluge and Discipline; keep marked players alive while they handle Voice and Shriek."],
      dps: ["Aim Cursed Voice safely, hide behind petrified Renaud for Shriek, kill Fatedealers and the Prosector, and look away from gaze attacks."]
    },
    tankFlags: ["Mitigation", "Add tanking", "Gaze"],
    tags: ["Line of sight", "Cleanse", "Add priority"],
    source: "https://ffxiv.consolegameswiki.com/wiki/The_Second_Coil_of_Bahamut_-_Turn_2"
  },
  {
    id: "second-coil-turn-3",
    name: "The Second Coil of Bahamut — Turn 3",
    expansion: "ARR",
    type: "raid",
    level: 50,
    partySize: 8,
    mode: "Challenge",
    roulette: "Not in normal roulettes",
    challenge: true,
    bosses: ["The Avatar"],
    summary: "Control Biotower charges, stack for Gaseous Bomb and Ballistic Missile, and keep the Allagan Field target completely safe.",
    general: [
      "Never let two Biotowers reach maximum charge simultaneously; manually charge assigned towers while managing Languishing's increasing HP cost.",
      "Face Diffusion Ray away, stack for Gaseous Bomb, move Homing Missile tethers away, use two players for small and three for large Ballistic Missile circles, and isolate the Allagan Field target."
    ],
    roles: {
      tank: ["Face Diffusion Ray away and mitigate its Bleeding; handle Dreadnaughts, mines, and Homing Missile as assigned while controlling Brain Jack."],
      healer: ["Cleanse Diffusion Ray's Bleeding and shield the Allagan Field target to prevent accumulated damage; heal stacks and tower HP costs."],
      dps: ["Stack for Gaseous Bomb and the correct Ballistic Missile count, detonate mines and kill Dreadnaughts, and move Homing Missile away."]
    },
    tankFlags: ["Mitigation", "Add tanking", "Debuff management"],
    tags: ["Stacks", "Duty action", "Debuff management"],
    source: "https://ffxiv.consolegameswiki.com/wiki/The_Second_Coil_of_Bahamut_-_Turn_3"
  },
  {
    id: "second-coil-turn-4",
    name: "The Second Coil of Bahamut — Turn 4",
    expansion: "ARR",
    type: "raid",
    level: 50,
    partySize: 8,
    mode: "Challenge",
    roulette: "Not in normal roulettes",
    challenge: true,
    bosses: ["Nael deus Darnus"],
    summary: "Mitigate Ravensbeak and move its blight explosion away, place Stardust comets precisely, and control every Dalamud Spawn before Megaflare.",
    general: [
      "Ravensbeak leaves Raven Blight, so mitigate, swap, and keep the target away before it explodes; place Stardust comets apart and stack for Thermionic Beam.",
      "In the spawn phase, keep Dalamud Spawn separated and feed them comets without overfeeding; kill every spawn and comet before Megaflare. Later, dodge Heavensfall and keep Dalamud Dive away from non-tanks."
    ],
    roles: {
      tank: ["Ravensbeak is a powerful tankbuster followed by an exploding blight—mitigate and swap while keeping the target isolated; avoid Dalamud Dive near others."],
      healer: ["Heal Meteor Stream and Megaflare, cleanse Paralysis from Earthshock, and keep the Raven Blight target alive while it is isolated."],
      dps: ["Place comets at assigned spots, stack for Thermionic Beam, spread for Meteor Stream, and control spawn positioning and comet absorption exactly."]
    },
    tankFlags: ["Major tankbuster", "Tank swap", "Debuff management"],
    tags: ["Major mitigation", "Positioning", "Add control"],
    source: "https://ffxiv.consolegameswiki.com/wiki/The_Second_Coil_of_Bahamut_-_Turn_4"
  },
  {
    id: "final-coil-turn-1",
    name: "The Final Coil of Bahamut — Turn 1",
    expansion: "ARR",
    type: "raid",
    level: 50,
    partySize: 8,
    mode: "Challenge",
    roulette: "Not in normal roulettes",
    challenge: true,
    bosses: ["Imdugud"],
    summary: "Mitigate Critical Rip, shield Prey targets, and follow the alternating spread and stack calls for Wild Charge and Cyclonic Chaos.",
    general: [
      "Keep the party out of Crackle Hiss' extremely wide cleave and avoid Spike Flail behind Imdugud and Electrocution puddles.",
      "Shield Prey targets to prevent Erratic Blaster. Follow Wild Charge positioning, then spread for Heat Lightning and stack only for the called Cyclonic Chaos or Wild Charge mechanic."
    ],
    roles: {
      tank: ["Critical Rip is a high-damage tankbuster—use major mitigation and swap when called; take the assigned first Wild Charge hit and keep others out of Crackle Hiss."],
      healer: ["Shield Prey targets to prevent Erratic Blaster, heal Electric Burst, and keep tanks topped for Critical Rip during spread and stack combinations."],
      dps: ["Avoid the tail and Electrocution, follow Wild Charge stack assignments, spread for Heat Lightning, and stack only when Cyclonic Chaos calls for it."]
    },
    tankFlags: ["Major tankbuster", "Major mitigation", "Tank swap"],
    tags: ["Major mitigation", "Stacks", "Shields"],
    source: "https://ffxiv.consolegameswiki.com/wiki/The_Final_Coil_of_Bahamut_-_Turn_1"
  },
  {
    id: "final-coil-turn-2",
    name: "The Final Coil of Bahamut — Turn 2",
    expansion: "ARR",
    type: "raid",
    level: 50,
    partySize: 8,
    mode: "Challenge",
    roulette: "Not in normal roulettes",
    challenge: true,
    bosses: ["Kaliya"],
    summary: "Share Resonate, Provoke during Secondary Head, read Seed of the River and Sea order, and keep Nanospore Jet pairs correctly spaced.",
    general: [
      "Both tanks stand together for Resonate; the off-tank Provokes during Secondary Head, never before it. Read the heads' firing order to know whether Seed mechanics are spread then stack or stack then spread.",
      "Dodge the first Nerve Gas cone by rotating left and avoid Barofield. In phase three, keep each Nanospore Jet pair close but far from the other pair."
    ],
    roles: {
      tank: ["Resonate is a shared tankbuster cleave—stand together and mitigate; Provoke during Secondary Head exactly and handle assigned Nodes."],
      healer: ["Heal Nerve Cloud and Forked Lightning, cleanse Heavy where possible, and keep both tanks topped for Resonate and Node attacks."],
      dps: ["Read the firing order for stack or spread, keep tether pairs close but separated, rotate left for the first Nerve Gas cone, and kill Nodes in the assigned order."]
    },
    tankFlags: ["Shared tankbuster", "Tank swap", "Major mitigation"],
    tags: ["Shared tankbuster", "Tethers", "Positioning"],
    source: "https://ffxiv.consolegameswiki.com/wiki/The_Final_Coil_of_Bahamut_-_Turn_2"
  },
  {
    id: "final-coil-turn-3",
    name: "The Final Coil of Bahamut — Turn 3",
    expansion: "ARR",
    type: "raid",
    level: 50,
    partySize: 8,
    mode: "Challenge",
    roulette: "Not in normal roulettes",
    challenge: true,
    bosses: ["Phoenix"],
    summary: "Swap for Revelation, control Blackfire and Bennu positioning, pass Brand before Flames of Unforgiveness, and share Fountain of Fire stacks.",
    general: [
      "Revelation applies Revelation Resistance Down, so swap and mitigate. Kill Bennu away from old corpses; use assigned Blackfire positions and weaken them with Whitefire before destroying them.",
      "Pass Brand before Flames of Unforgiveness, use Bluefire to intercept Redfire safely, kill revived Bennu quickly, and share Fountain of Fire stacks before the final Brand and tank swap."
    ],
    roles: {
      tank: ["Revelation requires a swap and strong mitigation; move Bennu away from corpses and take the assigned Fountain of Fire stacks before swapping Brand."],
      healer: ["Healers can handle Brand passing; top the branded player before Flames of Unforgiveness and heal Flames of Rebirth and Fountain pulses."],
      dps: ["Use assigned Blackfire and Whitefire positions, kill Bennu away from corpses, take Bluefire and intercept Redfire if assigned, and share Fountain stacks as called."]
    },
    tankFlags: ["Major tankbuster", "Tank swap", "Debuff management"],
    tags: ["Tank swap", "Add priority", "Debuff management"],
    source: "https://ffxiv.consolegameswiki.com/wiki/The_Final_Coil_of_Bahamut_-_Turn_3"
  }
];

if (typeof module !== "undefined" && module.exports) {
  module.exports = ARR_RAIDS;
}
