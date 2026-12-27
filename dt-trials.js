const DT_TRIALS = [
  {
    "id": "worqor-lar-dor",
    "name": "Worqor Lar Dor",
    "expansion": "DT",
    "type": "trial",
    "level": 93,
    "partySize": 8,
    "mode": "Normal",
    "roulette": "Trials",
    "patch": "7.0",
    "bosses": [
      "Tural Vidraal: Valigarmanda"
    ],
    "summary": "Read Valigarmanda’s body tells, survive alternating thunder and ice grids, and destroy all three Beacons before Tulidisaster.",
    "general": [
      "Body tells: wind means Strangling Coil’s donut, raised claws mean Slithering Strike’s point-blank AoE, and an open beak means Susurrant Breath’s wide cone; mitigate Ice Talon and cleanse Concussion after two Trauma stacks.",
      "Thunder phase: stand on a glowing Levitation tile for Thunderous Breath, leave before Blighted Bolt, and combine that height requirement with Arcane Sphere’s single safe lane.",
      "Ice phase: avoid the arrow-marked avalanche, keep moving through Freezing Up, and find a gap shared by both Arcane Spheres’ starburst lines.",
      "Ruinfall and Beacons: share the central tank tower with mitigation, avoid the northern knockback and southern circles, then destroy Flame-kissed, Thunderous, and Glacial Beacons before Ruinous Power fills while sharing Calamitous Cry."
    ],
    "roles": {
      "tank": [
        "Mitigate Ice Talon and share Ruinfall’s central tower with the other tank before moving north.",
        "Use knockback prevention only when the southern AoEs and tower are already avoided, and keep Susurrant Breath away from the party."
      ],
      "healer": [
        "Heal Skyruin, Disaster Zone, Hail of Feathers, Calamitous Cry, and Tulidisaster’s three hits.",
        "Cleanse Concussion and manage Frostbite or Electrocution after each Skyruin transition."
      ],
      "dps": [
        "Destroy all three Beacons before the gauge fills and stack for Calamitous Cry without entering the alternating cone lanes.",
        "During combined thunder mechanics, choose a tile that is both levitated and outside Arcane Lightning."
      ]
    },
    "tankFlags": [
      "Shared tankbuster",
      "Major mitigation",
      "Knockback"
    ],
    "tags": [
      "Elemental grids",
      "Body tells",
      "DPS gauge"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/Worqor_Lar_Dor"
  },
  {
    "id": "everkeep",
    "name": "Everkeep",
    "expansion": "DT",
    "type": "trial",
    "level": 99,
    "partySize": 8,
    "mode": "Normal",
    "roulette": "Trials",
    "patch": "7.0",
    "bosses": [
      "King of Resolve: Zoraal Ja"
    ],
    "summary": "Read Zoraal Ja’s sword positions and translate the outer platforms’ telegraphs onto the central grid in phase two.",
    "general": [
      "Phase one: heal Soul Overflow, read Double-edged Swords’s front/rear order, mitigate Patricidal Pique, and combine Vorpal Trail or Calamity’s Edge’s geysers with the cleaves.",
      "Phase two: Smiting Circuit means out when swords glow inside the hitbox and in when they glow outside; read Half Full’s glowing blade and combine both in Half Circuit.",
      "Dawn of an Age: map Vollok’s outer-platform squares through Sync onto the center, then follow Gateway’s blue row and column tethers for Blade Warp and Forged Track.",
      "Later combinations: resolve four-sword Gateway patterns in sequence, share four-hit Duty’s Edge, and combine eight-sword Vollok patterns with Half Full without falling from the smaller arena."
    ],
    "roles": {
      "tank": [
        "Mitigate Patricidal Pique and Bitter Reaping while keeping their AoEs away from allies.",
        "Position Zoraal Ja so Half Full and Half Circuit leave a reachable safe half on the current platform."
      ],
      "healer": [
        "Heal Soul Overflow, Calamity’s Edge, Dawn of an Age, Actualize, and four-hit Duty’s Edge.",
        "Top Fire III spread targets and players clipped by warped lines or falling from the outer platforms."
      ],
      "dps": [
        "For Forged Track, follow the blue tether from each outer sword to its central row or column rather than dodging the original marker.",
        "During eight-sword Vollok, identify the one safe central quadrant before adding Half Full to the pattern."
      ]
    },
    "tankFlags": [
      "Tankbuster",
      "Major mitigation",
      "Positioning"
    ],
    "tags": [
      "Linked platforms",
      "Sword tells",
      "Falling hazards"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/Everkeep"
  },
  {
    "id": "the-interphos",
    "name": "The Interphos",
    "expansion": "DT",
    "type": "trial",
    "level": 100,
    "partySize": 8,
    "mode": "Normal",
    "roulette": "Trials",
    "patch": "7.0",
    "bosses": [
      "Queen Eternal"
    ],
    "summary": "Read Queen Eternal’s hands and moving grids, control knockbacks on the hourglass arena, and survive Absolute Authority’s stacked checks.",
    "general": [
      "Opening: read Legitimate Force’s sequential glowing hands, avoid the accelerated green grid’s three cone sections, and mitigate Prosecution of War during Coronation’s moving rings.",
      "Hourglass phase: heal Virtual Shift and Aethertithe, bait Coronation’s horizontal line with two players, and align Downburst, Powerful Gust, or Brutal Crown’s late donut without falling off.",
      "Disconnected platforms: use Gravitational Anomaly to line up with Castellation’s upper or lower holes as gravity changes, then land on a small platform before Legitimate Force returns.",
      "Absolute Authority: spread the four DPS flares, pair for every stack triangle, move between circle safe spots, stop for Authority’s Hold, and look away from both healers’ gaze before the limit gauge fills."
    ],
    "roles": {
      "tank": [
        "Mitigate Prosecution of War and keep Legitimate Force’s sequential halves away from the party.",
        "Use knockback prevention only after identifying a safe diagonal or edge landing on the current arena shape."
      ],
      "healer": [
        "Plan sustained healing for Aethertithe, Absolute Authority, and five-hit Royal Banishment; other players must look away from healer gaze markers.",
        "Use a healer Limit Break after Absolute Authority if deaths need quick recovery and top Coronation’s stack targets."
      ],
      "dps": [
        "Take an Absolute Authority flare away from the party and use DPS Limit Break only if the gauge will not overcap.",
        "During Castellation, align with the currently valid holes rather than simply moving toward the nearest platform."
      ]
    },
    "tankFlags": [
      "Tankbuster",
      "Knockback",
      "Limit Break"
    ],
    "tags": [
      "Gravity shifts",
      "Moving grids",
      "Gaze and stacks"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/The_Interphos"
  },
  {
    "id": "recollection",
    "name": "Recollection",
    "expansion": "DT",
    "type": "trial",
    "level": 100,
    "partySize": 8,
    "mode": "Normal",
    "roulette": "Trials",
    "patch": "7.2",
    "bosses": [
      "Queen's Knight: Zelenia"
    ],
    "summary": "Move out of Shock’s pulsating puddles and always check which Roseblood Bloom sectors are safe before each cleave or line.",
    "general": [
      "Opening: read Alexandrian Thunder IV’s point-blank/donut order, move out of Shock when its timer expires, and dodge Power Break and Holy Hazard’s sequential cleaves.",
      "Thunder Slash: start on the third orange telegraph, move through the stored in/out patterns as called, and prepare for the unavoidable knockback and Perfumed Quietus cutscene.",
      "Roseblood Bloom: red sectors and their adjacent sectors explode when struck, so use brown sectors for Alexandrian Thunder III, Power Break, Holy Hazard, and Briar Thorn lines while avoiding the central bleeding pool.",
      "Roseblood Drop: do not stand on the orb’s destination or a connected red sector; combine that with Stock Break, Valorous Ascension’s three hits, Shock markers, and Thorned Catharsis."
    ],
    "roles": {
      "tank": [
        "Mitigate Specter of the Lost’s cone on both tanks and keep Power Break oriented away from safe brown sectors.",
        "Position Zelenia so Thunder Slash and Holy Hazard leave a valid route between the required ground markers."
      ],
      "healer": [
        "Heal Perfumed Quietus, Valorous Ascension, and Thorned Catharsis; top four-hit Stock Break and players caught in the central Bleeding pool.",
        "Pre-shield Shock and cleave combinations rather than waiting for red-sector explosions."
      ],
      "dps": [
        "Move only when Shock’s overhead timer expires; “keep moving” does not mean continuously running through the puddles.",
        "Before every attack, identify both the brown sectors and the Roseblood Drop’s destination."
      ]
    },
    "tankFlags": [
      "Tankbuster",
      "Major mitigation",
      "Knockback"
    ],
    "tags": [
      "Exploding sectors",
      "Pulsating puddles",
      "Stored in/out AoEs"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/Recollection"
  },
  {
    "id": "the-ageless-necropolis",
    "name": "The Ageless Necropolis",
    "expansion": "DT",
    "type": "trial",
    "level": 100,
    "partySize": 8,
    "mode": "Normal",
    "roulette": "Trials",
    "patch": "7.3",
    "bosses": [
      "Grasping Eternity: Necron"
    ],
    "summary": "Read Necron’s stored ring attacks, complete every solo add platform, and soak Mass Macabre’s circles with four players each.",
    "general": [
      "Phase one: avoid Fear of Death’s Icy Hands and Cold Grip’s edges, read Existential Dread’s glowing side, mitigate Blue Shockwave, and remember Soul Reaping’s stored circle or donut for Aetherblight.",
      "Grand Cross: avoid the rotating Azure Aether lines and small circles at different speeds, then move to an intercardinal for the final plus-shaped proximity AoE.",
      "Adds phase: kill every Icy Hand before Rising Fear of Death fills, then complete your solo platform’s three adds and teleport upward within 40 seconds to remove Doom and return.",
      "Phase two: read Relentless Reaping’s numbered symbols and Crop Rotation’s normal or reversed order, avoid Looming Specters’ lines, and fill all four Mass Macabre circles with four players each."
    ],
    "roles": {
      "tank": [
        "Mitigate Blue Shockwave and keep its 90-degree cleave away from the party.",
        "During the solo platform sequence, survive independently and use the return teleport only after all three adds are dead."
      ],
      "healer": [
        "Heal Fear of Death, Grand Cross, Darkness of Eternity, and Neutron Ring; restore solo-platform players before their 40-second Doom expires.",
        "Top players dragged into the abyss by Invitation and recover Spreading Fear from an unsoaked tower."
      ],
      "dps": [
        "Complete your own three-add solo challenge quickly and help fill exactly four-person Mass Macabre circles after returning.",
        "Read the first symbol’s odd or even number to determine whether Crop Rotation preserves or reverses the stored sequence."
      ]
    },
    "tankFlags": [
      "Tankbuster",
      "Add priority",
      "Tower soaks"
    ],
    "tags": [
      "Stored ring attacks",
      "Solo platforms",
      "Four-person towers"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/The_Ageless_Necropolis"
  },
  {
    "id": "the-windward-wilds",
    "name": "The Windward Wilds",
    "expansion": "DT",
    "type": "trial",
    "level": 100,
    "partySize": 8,
    "mode": "Normal",
    "roulette": "Trials",
    "patch": "7.35",
    "bosses": [
      "The White Wraith: Guardian Arkveld"
    ],
    "summary": "Read Arkveld’s animation tells without cast bars, bait AoEs away from six towers, and manage Guardian Will’s rising damage.",
    "general": [
      "Animation tells: avoid the raised claw’s Cleave, head-and-body half-room cleave, raised-tail rear line, and cracked-ground charges; white cracks produce a line while red cracks leave a narrow center safe.",
      "Towers and baits: place two sets of baited circles away from the six towers, soak two tankbuster and four normal towers, and note the white crystals they leave behind.",
      "Exaflares: alternate cardinal and intercardinal sets around the crystal explosions, spread later markers without overlapping Magic Vulnerability Up, and move behind rotating line arrows.",
      "Sustained damage: heal the three-hit raidwide attack and Roar, use the optional Mega Potion duty action when useful, and manage Guardian Will’s damage-over-time and increased damage taken."
    ],
    "roles": {
      "tank": [
        "Soak one of the two opposing tankbuster towers with mitigation and keep Arkveld’s cleaves and charges away from the other towers.",
        "Move baited circles away before entering your assigned tower and watch the platform edge during charges."
      ],
      "healer": [
        "Heal the physical-physical-magical raidwide sequence and Roar; Guardian Will remains for the rest of the fight.",
        "Use Well-done, Steak’s healing and the ten optional Mega Potions to stabilize spike damage without overlapping spread markers."
      ],
      "dps": [
        "Bait circles away from towers before soaking them and account for crystal size during the first exaflare set.",
        "Watch Arkveld’s animations because this encounter does not provide conventional cast bars."
      ]
    },
    "tankFlags": [
      "Tankbuster",
      "Tower soaks",
      "Major mitigation"
    ],
    "tags": [
      "Animation tells",
      "Crystal exaflares",
      "Guardian Will"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/The_Windward_Wilds"
  },
  {
    "id": "hell-on-rails",
    "name": "Hell on Rails",
    "expansion": "DT",
    "type": "trial",
    "level": 100,
    "partySize": 8,
    "mode": "Normal",
    "roulette": "Trials",
    "patch": "7.4",
    "bosses": [
      "Siege Engine: Doomtrain"
    ],
    "summary": "Use portal columns, boxes, and elevation changes across five train cars, then burn the Aether add before Doom-engine Power fills.",
    "general": [
      "Car 1: mitigate Lightning Burst, stand in an upper-portal column for Lightning Express, stay out of Windpipe’s pull range, and heal Unlimited Express’s knockback to the next car.",
      "Cars 2 and 3: hide behind boxes from alternating Turret Crossing groups, use boxes against Windpipe, and choose ground or raised platforms according to Head-on Emission and the upper Levin Signal portals.",
      "Add phase: destroy the immobile Aether add before Doom-engine Power reaches 100 while avoiding its cones and alternating Ghost Train tankbusters.",
      "Cars 4 and 5: read Arcane Revelation’s moving circle and safe diamond sector, share Derailment Siege or Battering Arms, use the teleporter before Derail, and match turret elevation in the final combinations."
    ],
    "roles": {
      "tank": [
        "Mitigate Lightning Burst and alternate Aether Surge’s conal tankbuster with the other tank, aiming it away from the party.",
        "Use boxes, raised platforms, and knockback prevention to maintain safe positioning through Lightning Express and Windpipe."
      ],
      "healer": [
        "Heal Unlimited Express, Shockwave, the add phase’s final impact, and three-hit Derailment Siege or Battering Arms stacks.",
        "Top players hit by turrets or Arcane Revelation and recover anyone nearly knocked from an open train-car edge."
      ],
      "dps": [
        "Burn the Aether add continuously during the circular add phase and avoid its four telegraphed cones.",
        "Check both elevation and portal position before each Head-on Emission or Turret Crossing combination."
      ]
    },
    "tankFlags": [
      "Tankbuster",
      "Add priority",
      "Major mitigation"
    ],
    "tags": [
      "Train-car grids",
      "Elevation changes",
      "DPS gauge"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/Hell_on_Rails"
  },
  {
    "id": "the-unmaking",
    "name": "The Unmaking",
    "expansion": "DT",
    "type": "trial",
    "level": 100,
    "partySize": 8,
    "mode": "Normal",
    "roulette": "Trials",
    "patch": "7.5",
    "bosses": [
      "Sovereign of Naught: Enuo"
    ],
    "summary": "Read Enuo’s portal arrows and orb order, clear the adds and beacon before the duty gauge fills, and stand behind Zero for Lightless World.",
    "general": [
      "Phase one: avoid Naught Grows’s portal-centered AoE, rotate close to the middle through Gaze of the Void’s repeating orb cones, and move the tank flares and Naught Hunts’ chasing trails away from allies.",
      "Also handle Shrouded Holy’s healer stack, Meltdown’s baited then spread markers, and Vacuum’s curved lines ending in point-blank orbs.",
      "Adds phase: avoid Looming Emptiness’s proximity marker, kill the Looming Shadow and every Uncast Shadow before Power of the Void fills, then defeat the Beacon in the Dark while dodging Nothingless.",
      "Finale and phase two: stand behind Zero’s Passage of Arms for six-hit Lightless World, then read the additional portals and Almagest before sharing three-hit Dimension Zero."
    ],
    "roles": {
      "tank": [
        "Move Deep Freeze’s tank flares away from the party and tank Looming Shadow while avoiding Nothingless lines.",
        "Share Dimension Zero with mitigation and keep Naught Grows’s portal-centered AoEs from covering allies."
      ],
      "healer": [
        "Heal Meteorain, Almagest, Unbecoming’s add-phase damage over time, and Lightless World’s six massive hits.",
        "Top Shrouded Holy’s healer stack and Dimension Zero, using Zero’s protection rather than trying to outheal Lightless World."
      ],
      "dps": [
        "Kill every shadow and then the Beacon in the Dark before the duty gauge fills.",
        "During phase two, track both the boss-centered and destination-portal AoEs created by the new arrows."
      ]
    },
    "tankFlags": [
      "Tank flares",
      "Add priority",
      "Major mitigation"
    ],
    "tags": [
      "Portal arrows",
      "Add gauge",
      "NPC protection"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/The_Unmaking"
  }
];

if (typeof module !== "undefined" && module.exports) {
  module.exports = DT_TRIALS;
}
