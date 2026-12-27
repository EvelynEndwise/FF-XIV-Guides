const HW_DUNGEONS = [
  {
    id: "dusk-vigil",
    name: "The Dusk Vigil",
    expansion: "HW",
    type: "dungeon",
    level: 51,
    partySize: 4,
    mode: "Normal",
    roulette: "Leveling",
    bosses: ["Towering Oliphant", "Ser Yuhelmeric", "Opinicus"],
    summary: "Mitigate the Oliphant's physical hits, keep Ser Yuhelmeric away from his adds, and use rubble as cover against Opinicus.",
    general: [
      "Towering Oliphant: share Rout in the marked line and avoid the frontal Wooly Inspiration.",
      "Ser Yuhelmeric: kill Frozen Knight and Chirurgeon adds before they buff him.",
      "Opinicus: preserve the rubble piles. Hide behind them for Whirling Gaol and Winds of Winter, and move out of Alpine Draft and Freefall."
    ],
    roles: {
      tank: ["Trunk Tawse, Skullsplinter, and Golden Talons are telegraphed physical tankbusters—use mitigation.", "Keep Ser Yuhelmeric away from his adds and face Opinicus so his line attacks do not clip the party."],
      healer: ["Heal through Prehistoric Trumpet, Brain Drain, and Winds of Winter.", "Prioritize the target of Rock of Ages and anyone caught by Rout or Opinicus's wind attacks."],
      dps: ["Kill Ser Yuhelmeric's adds quickly and avoid their large AoEs.", "Move out of marked lines and circles, then use the rubble for cover when Opinicus begins his wind attacks."]
    },
    tankFlags: ["Tankbuster", "Mitigation"],
    tags: ["Tankbuster", "Add priority", "Line of sight"],
    source: "https://ffxiv.consolegameswiki.com/wiki/The_Dusk_Vigil"
  },
  {
    id: "sohm-al",
    name: "Sohm Al",
    expansion: "HW",
    type: "dungeon",
    level: 53,
    partySize: 4,
    mode: "Normal",
    roulette: "Leveling",
    bosses: ["Raskovnik", "Myath", "Tioman"],
    summary: "Stop hornets and blobs from empowering the bosses, then destroy both of Tioman's wings during her invulnerable phase.",
    general: [
      "Raskovnik: kill Dravanian Hornets before they reach him.",
      "Myath: handle red stack and blue spread markers, and kill the green Chyme before The Last Song finishes.",
      "Tioman: avoid Chaos Blast and place Comet markers at the edge. At 50% HP, destroy both wings while spreading for Heavensfall."
    ],
    roles: {
      tank: ["Face Tioman away from the party for Abyssic Buster.", "Keep Myath and Tioman positioned so marked players have room to spread without crossing AoEs."],
      healer: ["Heal through Spit, Primordial Roar, and Dark Star.", "Watch the Comet targets closely; their damage depends on how close others are to the impact point."],
      dps: ["Prioritize hornets, the green Chyme, and Tioman's wings.", "Use the called stack or spread position for Myath's colour-coded Mad Dash markers."]
    },
    tankFlags: ["Positioning"],
    tags: ["Add priority", "Stacks", "Positioning"],
    source: "https://ffxiv.consolegameswiki.com/wiki/Sohm_Al"
  },
  {
    id: "aery",
    name: "The Aery",
    expansion: "HW",
    type: "dungeon",
    level: 55,
    partySize: 4,
    mode: "Normal",
    roulette: "Leveling",
    bosses: ["Rangda", "Gyascutus", "Nidhogg"],
    summary: "Transfer Rangda's Prey to pillars, read Gyascutus's fire patterns, and kill Nidhogg's dragon adds before Massacre.",
    general: [
      "Rangda: run to a tall pillar to transfer Prey and kill Leyak adds. Stay close when Electric Cachexis is cast.",
      "Gyascutus: combine the safe spot for Proximity Pyre or Ashen Ouroboros with the rotating fume circles.",
      "Nidhogg: avoid Hot Tail, Hot Wing, and Cauterize lines.",
      "Destroy the Sable Price prison quickly. During Massacre, kill every dragon add before Nidhogg's Rancor reaches 100%."
    ],
    roles: {
      tank: ["Crippling Blow and The Scarlet Price are tankbusters—mitigate them.", "Keep Nidhogg's tail and wing lines pointed away from the group."],
      healer: ["Plan recovery for Deafening Bellow and the damage following Massacre.", "Keep the tank healthy through The Scarlet Price while also healing marked players after Horrid Roar."],
      dps: ["Transfer Prey only to the pillars and prioritize Leyak adds.", "Kill the Sable Price and Massacre adds immediately; stack for Horrid Blaze after surviving Massacre."]
    },
    tankFlags: ["Tankbuster", "Mitigation", "Add priority"],
    tags: ["Tankbuster", "Add priority", "Positioning"],
    source: "https://ffxiv.consolegameswiki.com/wiki/The_Aery"
  },
  {
    id: "vault",
    name: "The Vault",
    expansion: "HW",
    type: "dungeon",
    level: 57,
    partySize: 4,
    mode: "Normal",
    roulette: "Leveling",
    bosses: ["Ser Adelphel Brightblade", "Ser Grinnaux the Bull", "Ser Charibert"],
    summary: "Group Grinnaux's Aetherial Tears for safe knockbacks and destroy Charibert's Holy Flames before his room-wide attack.",
    general: [
      "Ser Adelphel: avoid Holy Shield Bash targets and the orbs left by his charges. Ser Grinnaux: bait Hyperdimensional Slash tears into one area.",
      "During Faith Unmoving, ensure knockback will not push anyone into a tear. Ser Charibert: break Holy Chains by running apart and avoid the marching knights.",
      "In Charibert's final phase, ignore the Dawn and Dusk Knights but kill every Holy Flame before his empowered room-wide attack."
    ],
    roles: {
      tank: ["Position Grinnaux so his slashes leave tears together and his knockback has a safe destination.", "Move Charibert clear of flame rings and marching knight paths."],
      healer: ["Heal through Holiest of Holy, Faith Unmoving, and Altar Pyre.", "Pre-shield before Charibert's Holy Flame check and recover anyone struck by the knights."],
      dps: ["Avoid Adelphel's charge path and Grinnaux's repeated slash lines.", "Break chains by separating, then prioritize Holy Flames over the ignorable final-phase knights."]
    },
    tankFlags: ["Positioning", "Add priority"],
    tags: ["Knockback", "Add priority", "Positioning"],
    source: "https://ffxiv.consolegameswiki.com/wiki/The_Vault"
  },
  {
    id: "great-gubal-library",
    name: "The Great Gubal Library",
    expansion: "HW",
    type: "dungeon",
    level: 59,
    partySize: 4,
    mode: "Normal",
    roulette: "Leveling",
    bosses: ["Demon Tome", "Byblos", "The Everliving Bibliotaph"],
    summary: "Read Disclosure and ice movement carefully, guide Byblos's orbs into him, and staff every Void Summon platform.",
    general: [
      "Demon Tome: use the side lanes to reach its back for Disclosure, including while Words of Winter makes movement slide.",
      "Byblos: kill the book adds and guide their released orbs into Byblos to break invulnerability. Avoid oil clouds that damage and push you.",
      "Bibliotaph: assign players to every glowing Void Summon platform and bait targeted purple sparks between platforms."
    ],
    roles: {
      tank: ["Keep Byblos still long enough for orb handlers to reach him and avoid his frontal and rear cleaves.", "Move Bibliotaph away from targeted spark placements while maintaining platform assignments."],
      healer: ["Heal through Byblos's Head Down and Bibliotaph's Magic Burst.", "Watch players sliding on frozen ground; they may need extra recovery after Disclosure or Deep Darkness."],
      dps: ["Kill Byblos's book adds quickly and guide the released orb directly into him.", "Take your assigned Void Summon platform and avoid the persistent purple spark AoEs."]
    },
    tankFlags: ["Positioning", "Stacks"],
    tags: ["Positioning", "Orbs", "Stacks"],
    source: "https://ffxiv.consolegameswiki.com/wiki/The_Great_Gubal_Library"
  },
  {
    id: "aetherochemical-research-facility",
    name: "The Aetherochemical Research Facility",
    expansion: "HW",
    type: "dungeon",
    level: 60,
    partySize: 4,
    mode: "Normal",
    roulette: "High-level Dungeons",
    bosses: ["Regula van Hydrus", "Harmachis", "Lahabrea & Igeyorhm", "Ascian Prime"],
    summary: "Destroy turrets, read Harmachis's forms, keep the Ascian pair balanced, and resolve Ascian Prime's star collisions in order.",
    general: [
      "Regula van Hydrus: kill each wave of Magitek Turrets before they self-destruct.",
      "Harmachis: react to her form—look away from Petrifaction and stack for Machina markers.",
      "Lahabrea & Igeyorhm: keep both targets balanced, spread for Dark Fire II, and use Frozen Stars as donut safe spots.",
      "Ascian Prime: watch which star pair collides first during Dualstar. For Universal Manipulation, react to each debuff's required stack, spread, or chain break."
    ],
    roles: {
      tank: ["Hood Swing and Height of Chaos are tankbusters—mitigate them.", "Cleanse Chthonic Hush poison when able and keep Ascian Prime faced away from the party."],
      healer: ["Plan sustained healing for Shadow Flare and Universal Manipulation.", "During Arcane Revelation, preserve cooldowns for Annihilation, whose damage rises with the power gauge."],
      dps: ["Prioritize turrets and keep Lahabrea and Igeyorhm at similar HP.", "Learn the Dualstar collision order: avoid Burning Stars, then stand under Frozen Stars, reversing the movement when fire resolves first."]
    },
    tankFlags: ["Tankbuster", "Mitigation", "Add priority"],
    tags: ["Tankbuster", "Add priority", "Debuff management"],
    source: "https://ffxiv.consolegameswiki.com/wiki/The_Aetherochemical_Research_Facility"
  },
  {
    id: "neverreap",
    name: "Neverreap",
    expansion: "HW",
    type: "dungeon",
    level: 60,
    partySize: 4,
    mode: "Normal",
    roulette: "High-level Dungeons",
    bosses: ["Nunyenunc", "Canu Vanu", "Waukkeon"],
    summary: "Find Nunyenunc's Shadow in the mist, move totems out of Totem Chant, and clear Waukkeon's adds before Turbine.",
    general: [
      "Nunyenunc: when mist covers the arena, run the edge to find and kill Nunyenunc's Shadow. Destroy feathers before they explode.",
      "Canu Vanu: spread marked totems and carry them out of the purple Totem Chant circle; destroy any totem that becomes empowered.",
      "Waukkeon: kill Divine Mists and Divine Gales, avoid roaming tornadoes, then stack beside the boss with open space behind you for Turbine's knockback."
    ],
    roles: {
      tank: ["Keep Waukkeon near the platform edge only when the party can stack with safe knockback space behind them.", "Move the boss away from tornadoes and marked totem circles."],
      healer: ["Cleanse Morrowcloud's Bleed.", "Prepare for Turbine and heal players clipped by feathers, gales, or tornadoes."],
      dps: ["Search the arena edge for Nunyenunc's Shadow and prioritize exploding feathers.", "Kill Divine Mists before Divine Gales and move marked totems clear of Totem Chant."]
    },
    tankFlags: ["Positioning", "Add priority"],
    tags: ["Add priority", "Knockback", "Positioning"],
    source: "https://ffxiv.consolegameswiki.com/wiki/Neverreap"
  },
  {
    id: "fractal-continuum",
    name: "The Fractal Continuum",
    expansion: "HW",
    type: "dungeon",
    level: 60,
    partySize: 4,
    mode: "Normal",
    roulette: "High-level Dungeons",
    bosses: ["Phantom Ray", "Minotaur", "The Curator"],
    summary: "Mitigate Phantom Ray, interrupt Minotaur's room-wide cast with an incubator add, and keep The Curator's floor clear.",
    general: [
      "Phantom Ray: avoid the rotating Double Sever cones and mitigate Rapid Sever.",
      "Minotaur: avoid his untelegraphed cleaves. For 1111-tonze Swipe, activate a Biomass Incubator and kill the Flawed Shabti to interrupt him.",
      "The Curator: kill Clockwork Alarum before their damaging tiles spread, stand off illuminated Educator tiles, and avoid mines."
    ],
    roles: {
      tank: ["Mitigate Rapid Sever and The Curator's heavy magical damage.", "Tank The Curator in a clear corner and relocate before mines or Educator tiles restrict movement."],
      healer: ["Cleanse Aetherochemical Explosive immediately.", "Prepare for Minotaur's knockbacks and The Curator's sustained magic damage."],
      dps: ["Activate an incubator when assigned for 1111-tonze Swipe and kill the resulting add.", "Prioritize Clockwork Alarum and avoid every illuminated or mined floor tile."]
    },
    tankFlags: ["Tankbuster", "Mitigation", "Interrupts"],
    tags: ["Tankbuster", "Interrupts", "Positioning"],
    source: "https://ffxiv.consolegameswiki.com/wiki/The_Fractal_Continuum"
  },
  {
    id: "saint-mociannes-arboretum",
    name: "Saint Mocianne's Arboretum",
    expansion: "HW",
    type: "dungeon",
    level: 60,
    partySize: 4,
    mode: "Normal",
    roulette: "High-level Dungeons",
    bosses: ["Rose Garden", "Queen Hawk", "Belladonna"],
    summary: "Watch spinning breath directions, burn Queen Hawk's tethered adds, and look away from Belladonna's Frond Fatale.",
    general: [
      "Rose Garden: note whether the boss spins clockwise or counterclockwise and destroy Rose Hips before they explode.",
      "Queen Hawk: avoid the bees' column attacks and kill Knight Hawk adds before their tether empowers her repeated raid damage.",
      "Belladonna: stand close for her large outwards AoE, avoid bulb circles, and look away during Frond Fatale to prevent being charmed into them."
    ],
    roles: {
      tank: ["Turn Rose Garden and Belladonna away from the party when their cone attacks are active.", "Keep Queen Hawk clear of the bees' firing lanes."],
      healer: ["Heal through Rose Hip explosions and Queen Hawk's escalating raid damage.", "Recover players struck by Belladonna's bulbs or room-wide attacks."],
      dps: ["Prioritize Rose Hips and Knight Hawk adds.", "Look away from Frond Fatale and kill Belladonna's targetable adds promptly."]
    },
    tankFlags: ["Add priority", "Positioning"],
    tags: ["Add priority", "Gaze", "Positioning"],
    source: "https://ffxiv.consolegameswiki.com/wiki/Saint_Mocianne%27s_Arboretum"
  },
  {
    id: "pharos-sirius-hard",
    name: "Pharos Sirius (Hard)",
    expansion: "HW",
    type: "dungeon",
    level: 60,
    partySize: 4,
    mode: "Hard",
    roulette: "High-level Dungeons",
    bosses: ["Ghrah Luminary", "8th Order Patriarch Be Gu", "Progenitrix and Progenitor"],
    summary: "Transfer Corruption prey to passive mobs, plug aether fissures with gel adds, and control the final boss's bomb pairs.",
    general: [
      "Ghrah Luminary: marked players pass Prey to a passive mob before Aetheric Mimicry finishes; kill the transformed mob away from poison pools.",
      "Patriarch Be Gu: pull Corrupted Gel adds onto aether plumes and kill them there to plug the fissures. Destroy Alchemy Engines tethered to the boss.",
      "Progenitrix and Progenitor: kill Grey bombs quickly. In the second phase, hit Remedy bombs to push them away while you destroy their linked Grey bombs."
    ],
    roles: {
      tank: ["Pull transformed mobs away from the party before killing them.", "Position gel adds over the fissures and keep the final bosses clear of bomb blast zones."],
      healer: ["Heal through Patriarch Be Gu's fissure-opening room damage.", "Watch players affected by poison pools or bomb explosions."],
      dps: ["Pass Prey only to the intended passive mob and prioritize Alchemy Engines.", "Kill Grey bombs first; attack Remedy bombs to push them away from their linked targets."]
    },
    tankFlags: ["Add priority", "Debuff management"],
    tags: ["Add priority", "Debuff management", "Positioning"],
    source: "https://ffxiv.consolegameswiki.com/wiki/Pharos_Sirius_(Hard)"
  },
  {
    id: "antitower",
    name: "The Antitower",
    expansion: "HW",
    type: "dungeon",
    level: 60,
    partySize: 4,
    mode: "Normal",
    roulette: "High-level Dungeons",
    bosses: ["Zuro Roggo", "Ziggy", "Calcabrina"],
    summary: "Free frog-transformed players, hide behind Ziggy's rocks, and attack Calcabrina only from its unprotected side.",
    general: [
      "Zuro Roggo: avoid Water Bomb circles and kill the Poroggo Choirtoads to end Frog Song.",
      "Ziggy: use the wall safe spots during Mystic Light and hide behind a rock when tethered for Jittering Jounce.",
      "Calcabrina: look away from Terrifying Glance and attack only through the open side during Brace. Kill the doll adds to free transformed players."
    ],
    roles: {
      tank: ["Toy Hammer, Jittering Jab, and Knockout are tankbusters—use mitigation.", "Move Calcabrina so its open Brace side faces the party without exposing them to reflected damage."],
      healer: ["Cleanse Toy Hammer's Concussion and Dollhouse's Bleeding when possible.", "Heal through Frog Song, Gyrating Glare, and Slapstick."],
      dps: ["Kill Choirtoads and Calcabrina's doll adds quickly.", "Hide behind the correct rock for Jittering Jounce and reposition to Calcabrina's unprotected side during Brace."]
    },
    tankFlags: ["Tankbuster", "Mitigation", "Cleanses"],
    tags: ["Tankbuster", "Line of sight", "Add priority"],
    source: "https://ffxiv.consolegameswiki.com/wiki/The_Antitower"
  },
  {
    id: "lost-city-amdapor-hard",
    name: "The Lost City of Amdapor (Hard)",
    expansion: "HW",
    type: "dungeon",
    level: 60,
    partySize: 4,
    mode: "Hard",
    roulette: "High-level Dungeons",
    bosses: ["Achamoth", "Winged Lion", "Kuribu"],
    summary: "Kite Achamoth's clouds, soak Winged Lion's orbs with the correct resistance, and read Kuribu's Reverse stance.",
    general: [
      "Achamoth: run targeted toxic clouds around the arena until they dissipate and watch the ghosts' gaze-based cone AoEs.",
      "Winged Lion: assign players to pop wind, stone, and Arcane Sphere orbs early. After Ancient Libra, use the matching resistance debuff to reduce soak damage.",
      "Kuribu: watch for Reverse. Stack in light Cure IV circles, avoid dark ones, move her out of healing Regen, and prioritize Putto adds."
    ],
    roles: {
      tank: ["Kite Achamoth's tethered cloud without dragging it through the party.", "Move Kuribu out of beneficial Regen circles and face her Glory cone away."],
      healer: ["Cleanse pollen and bleeding effects where possible.", "During Kuribu, watch both party HP and the boss's healing; Reverse changes which circles are safe."],
      dps: ["Soak Winged Lion's orbs only with the assigned resistance and kill Arcane Spheres first.", "Enter light Cure IV circles to remove Kuribu's spikes and kill Putto adds before focusing her."]
    },
    tankFlags: ["Positioning", "Add priority", "Debuff management"],
    tags: ["Debuff management", "Add priority", "Positioning"],
    source: "https://ffxiv.consolegameswiki.com/wiki/The_Lost_City_of_Amdapor_(Hard)"
  },
  {
    id: "sohr-khai",
    name: "Sohr Khai",
    expansion: "HW",
    type: "dungeon",
    level: 60,
    partySize: 4,
    mode: "Normal",
    roulette: "High-level Dungeons",
    bosses: ["Chieftain Moglin", "Poqhiraj", "Hraesvelgr"],
    summary: "Knock moogle corpses out of revival circles, protect Poqhiraj's corridor walls, and read Hraesvelgr's wing and ice mechanics.",
    general: [
      "Chieftain Moglin: kill Captain Mogsun and knock fallen moogles out of purple revival circles.",
      "Poqhiraj: keep Quasar centered to preserve the walls, place Cloud Call near broken walls, and choose a safe side or center position for Charge.",
      "Hraesvelgr: move opposite the glowing wing for Hallowed Wings. During Diamond Storm, slide only when standing on a targeted circle."
    ],
    roles: {
      tank: ["Wyrmclaw is a tankbuster—mitigate it and keep Hraesvelgr's wing cleaves away from the party.", "Move Poqhiraj away from Cloud Call so its vulnerability pulses do not stack on you."],
      healer: ["Heal through Moglin's Holy, Poqhiraj's Jump and Charge, and Hraesvelgr's Holy Storm.", "Watch for electrified floor pools and the heavy damage from failed corridor positioning."],
      dps: ["Knock moogle corpses toward the center and out of revival circles.", "Stack for Akh Morn, spread for Holy Breath, and avoid Hraesvelgr's dive lines and moving circles."]
    },
    tankFlags: ["Tankbuster", "Mitigation", "Positioning"],
    tags: ["Tankbuster", "Add priority", "Positioning"],
    source: "https://ffxiv.consolegameswiki.com/wiki/Sohr_Khai"
  },
  {
    id: "hullbreaker-isle-hard",
    name: "Hullbreaker Isle (Hard)",
    expansion: "HW",
    type: "dungeon",
    level: 60,
    partySize: 4,
    mode: "Hard",
    roulette: "High-level Dungeons",
    bosses: ["Sanguine Sirens", "Ymir", "Grand Storm Marshal Slafyrsyn and Mistbeard"],
    summary: "Protect the healer from Battle Coeurl, use slime during Megavolt, and find blue potion chests in Mistbeard's final form.",
    general: [
      "Sanguine Sirens: dodge gunner lines and offshore cannon circles while killing the Battle Coeurl tethered to the healer.",
      "Ymir: break lightning tethers by separating and enter slime when marked for Megavolt. Place Flash Freeze icebergs close together without overlapping.",
      "Slafyrsyn and Mistbeard: in the second form, open chests to find blue potions that cure Poison Mist. Cleanse Grenado Shot's Heavy and knock Firesand Kegs away."
    ],
    roles: {
      tank: ["Keep the final boss away from the party and mitigate its sustained heavy damage.", "Move Ymir so marked players can reach slime without crossing iceberg AoEs."],
      healer: ["Prioritize yourself when Battle Coeurl applies Healing Down.", "Cleanse Grenado Shot's Heavy immediately and recover the party after Bullet Hell."],
      dps: ["Kill Battle Coeurl and other priority adds quickly.", "Open chests to find blue potions and attack Firesand Kegs to push them out of blast positions."]
    },
    tankFlags: ["Mitigation", "Cleanses", "Add priority"],
    tags: ["Add priority", "Cleanses", "Positioning"],
    source: "https://ffxiv.consolegameswiki.com/wiki/Hullbreaker_Isle_(Hard)"
  },
  {
    id: "xelphatol",
    name: "Xelphatol",
    expansion: "HW",
    type: "dungeon",
    level: 60,
    partySize: 4,
    mode: "Normal",
    roulette: "High-level Dungeons",
    bosses: ["Nuzal Hueloc", "Dotoli Ciloc", "Tozol Huatotl"],
    summary: "Prioritize Nuzal's airstones and turrets, brace for Dotoli's knockback, and read Tozol's stack or spread markers.",
    general: [
      "Nuzal Hueloc: kill Airstones before turrets when four are linked, then stand beneath Nuzal during Hot Air to bring him down.",
      "Dotoli Ciloc: avoid On Low's frontal cleave and stand with your back to a barrier for On High's knockback. Swiftfeather makes the next On Low effectively a tankbuster.",
      "Tozol Huatotl: read Hawk as either a stack or spread marker and spread for Garuda's crystal and ring AoEs."
    ],
    roles: {
      tank: ["Treat Swiftfeather followed by On Low as a tankbuster and mitigate it.", "Position Dotoli so On High knockback sends the party toward barriers rather than the spike pit."],
      healer: ["Heal through Air Raid, Hot Air, and Ixali Aero III.", "Prepare for On High and recover anyone knocked into hazards."],
      dps: ["Follow the Airstone-versus-turret priority call and avoid Stormcoming's windy AoEs.", "Stack or spread according to Hawk and avoid Garuda's marked circles."]
    },
    tankFlags: ["Tankbuster", "Mitigation", "Add priority"],
    tags: ["Tankbuster", "Add priority", "Knockback"],
    source: "https://ffxiv.consolegameswiki.com/wiki/Xelphatol"
  },
  {
    id: "great-gubal-library-hard",
    name: "The Great Gubal Library (Hard)",
    expansion: "HW",
    type: "dungeon",
    level: 60,
    partySize: 4,
    mode: "Hard",
    roulette: "High-level Dungeons",
    bosses: ["Demon of the Tome", "Liquid Flame", "Strix"],
    summary: "Match Liquid Flame's polarity and sun/moon marks, then use Strix's colored circles for Levitation, Leaden, and Imp checks.",
    general: [
      "Demon of the Tome: tank it sideways and use the narrow edge markers to identify the safe lane for the following large AoE.",
      "Liquid Flame: match Ferrofluid polarity—same as the boss means close, opposite means away—and move to your sun or moon sigil.",
      "Strix: white circles grant Levitation for Quakes, black circles grant Leaden for Tornados, and green circles toggle Imp. Wait for each status to apply before leaving."
    ],
    roles: {
      tank: ["On the Properties of Darkness is a small tankbuster; mitigate it and the following raid damage.", "Keep Liquid Flame positioned so tethered players can run clear without crossing fire patches."],
      healer: ["Heal through Bibliocide and On the Properties of Darkness II.", "Watch for vulnerability stacks caused by failed Strix circle checks."],
      dps: ["Follow the polarity and sun/moon assignments exactly.", "Use Strix's circles for the current check, wait for the status snapshot, then avoid the marked Thunder III AoEs as a non-Imp."]
    },
    tankFlags: ["Tankbuster", "Mitigation", "Debuff management"],
    tags: ["Debuff management", "Positioning", "Stacks"],
    source: "https://ffxiv.consolegameswiki.com/wiki/The_Great_Gubal_Library_(Hard)"
  },
  {
    id: "baelsars-wall",
    name: "Baelsar's Wall",
    expansion: "HW",
    type: "dungeon",
    level: 60,
    partySize: 4,
    mode: "Normal",
    roulette: "High-level Dungeons",
    bosses: ["Magitek Predator", "Armored Weapon", "The Griffin"],
    summary: "Stop all actions during Dynamic Sensory Jammer, free the restrained healer, and destroy the central sword during Lionshead.",
    general: [
      "Magitek Predator: spread for Magitek Missile and prioritize adds.",
      "Armored Weapon: stop moving and acting during Dynamic Sensory Jammer.",
      "During Distress Beacon, burn the low-HP adds quickly. For The Griffin, look away from Flash Powder and avoid Sanguine Blade's cleave.",
      "When Lionshead ends, destroy the massive central sword and stand in its vacated space. Kill Restraint Collars to release the healer."
    ],
    roles: {
      tank: ["Claw of the Griffin is a high-damage tank hit—mitigate it and Magitek Claw.", "Collect Distress Beacon adds quickly because their combined tank damage is significant."],
      healer: ["Prepare for Launcher, Beak of the Griffin, and the central sword explosion.", "If restrained, call for help immediately; otherwise prioritize freeing the restrained healer and recovering the tank."],
      dps: ["Stop all actions during Dynamic Sensory Jammer, including movement.", "Kill Distress Beacon adds, Restraint Collars, and especially the central Lionshead sword."]
    },
    tankFlags: ["Tankbuster", "Mitigation", "Add priority"],
    tags: ["Tankbuster", "Add priority", "Debuff management"],
    source: "https://ffxiv.consolegameswiki.com/wiki/Baelsar%27s_Wall"
  },
  {
    id: "sohm-al-hard",
    name: "Sohm Al (Hard)",
    expansion: "HW",
    type: "dungeon",
    level: 60,
    partySize: 4,
    mode: "Hard",
    roulette: "High-level Dungeons",
    bosses: ["The Leightonward", "Gowrow", "Lava Scorpion"],
    summary: "Read Gowrow's animation tells through Infirmity, stay behind Lava Scorpion's silk cleave, and mitigate Deadly Thrust.",
    general: [
      "The Leightonward: mitigate Wild Horn and avoid the growing Spore Sac proximity explosions.",
      "Gowrow: watch its battle-log and animation tells for Ripper Claw, Tail Smash, Fireball, and Wild Charge. Its attacks inflict Infirmity, reducing healing received.",
      "Lava Scorpion: stand directly behind Molten Silk, kill Scorpion's Claw adds before Borehole, and avoid the expanding lava puddles."
    ],
    roles: {
      tank: ["Deadly Thrust is a major tankbuster, especially with Scorpion's Tail adds active—use strong mitigation.", "Face Gowrow and Lava Scorpion so their frontal and rear cleaves do not catch the party."],
      healer: ["Pre-shield before Gowrow's Infirmity attacks because healing received is reduced.", "Coordinate major cooldowns for Deadly Thrust and heal through Volcanic Howl and Realm Shaker."],
      dps: ["React to Gowrow's tells rather than waiting for a cast bar.", "Kill Scorpion adds quickly and avoid Flying Press splash damage and every lava puddle."]
    },
    tankFlags: ["Tankbuster", "Major mitigation", "Add priority"],
    tags: ["Tankbuster", "Major mitigation", "Add priority"],
    source: "https://ffxiv.consolegameswiki.com/wiki/Sohm_Al_(Hard)"
  }
];

if (typeof module !== "undefined" && module.exports) {
  module.exports = HW_DUNGEONS;
}
