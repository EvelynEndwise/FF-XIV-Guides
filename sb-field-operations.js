const SB_FIELD_OPERATIONS = [
  {
    "id": "anemos-sabotender-corrido",
    "name": "Sabotender Corrido",
    "expansion": "SB",
    "type": "field",
    "level": 70,
    "elementalLevel": 1,
    "partySize": null,
    "partyLabel": "Flexible · 1–144 players",
    "mode": "Notorious Monster",
    "roulette": "Field Operation · opt-in",
    "patch": "4.25",
    "region": "Anemos",
    "regionSync": "Lv. 70 · iLvl 300 · EL 1–20 · 180 min",
    "fate": "Unsafety Dance",
    "spawnMob": "Flowering Sabotender",
    "spawnConditions": [],
    "elementalNotes": [
      "Sabotender Corrido: Wind · weak to Ice · resists Fire · match Wind defensively"
    ],
    "bosses": [
      "Sabotender Corrido"
    ],
    "summary": "Avoid the two needle radii, silence Countless Needles, and mitigate Cactus Crush.",
    "general": [
      "30,000 Needles is a smaller 360° AoE that always deals exactly 30,000 damage; Countless Needles is a larger, silenceable 360° AoE.",
      "Cactus Crush is an unindicated moderate tank hit. Keep the party outside the called needle radius."
    ],
    "roles": {
      "tank": [
        "Mitigate Cactus Crush and face frontal attacks away from the group; keep the NM clear of marked AoEs."
      ],
      "healer": [
        "Heal through 30,000 and Countless Needles and cleanse called status effects; prioritize tanks and players handling adds or markers."
      ],
      "dps": [
        "Avoid the called needle radius and follow silencing Countless Needles when assigned; maintain uptime between mechanics."
      ]
    },
    "tankFlags": [
      "Mitigation",
      "Positioning"
    ],
    "tags": [
      "Needle AoEs",
      "Silence",
      "Anemos"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/Unsafety_Dance"
  },
  {
    "id": "anemos-lord-of-anemos",
    "name": "The Lord of Anemos",
    "expansion": "SB",
    "type": "field",
    "level": 70,
    "elementalLevel": 2,
    "partySize": null,
    "partyLabel": "Flexible · 1–144 players",
    "mode": "Notorious Monster",
    "roulette": "Field Operation · opt-in",
    "patch": "4.25",
    "region": "Anemos",
    "regionSync": "Lv. 70 · iLvl 300 · EL 1–20 · 180 min",
    "fate": "The Shadow over Anemos",
    "spawnMob": "Sea Bishop",
    "spawnConditions": [],
    "elementalNotes": [
      "The Lord of Anemos: Water · weak to Lightning · resists Earth · match Water defensively"
    ],
    "bosses": [
      "The Lord of Anemos"
    ],
    "summary": "Break away from Inhale, spread Water III, and mitigate the non-cleaving Cross Attack.",
    "general": [
      "Cross Attack is a non-cleaving tankbuster. Inhale draws nearby players inward, so move out before Flood and the following water attacks.",
      "Water III targets a random player; Benight is a ground AoE that applies Blind."
    ],
    "roles": {
      "tank": [
        "Mitigate Cross Attack and face frontal attacks away from the group; keep the NM clear of marked AoEs."
      ],
      "healer": [
        "Heal through Flood and Water III and cleanse Blind from Benight; prioritize tanks and players handling adds or markers."
      ],
      "dps": [
        "Avoid Inhale, Flood, and targeted Water III and follow spreading targeted puddles; maintain uptime between mechanics."
      ]
    },
    "tankFlags": [
      "Mitigation",
      "Positioning"
    ],
    "tags": [
      "Draw-in",
      "Blind",
      "Anemos"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/The_Shadow_over_Anemos"
  },
  {
    "id": "anemos-teles",
    "name": "Teles",
    "expansion": "SB",
    "type": "field",
    "level": 70,
    "elementalLevel": 3,
    "partySize": null,
    "partyLabel": "Flexible · 1–144 players",
    "mode": "Notorious Monster",
    "roulette": "Field Operation · opt-in",
    "patch": "4.25",
    "region": "Anemos",
    "regionSync": "Lv. 70 · iLvl 300 · EL 1–20 · 180 min",
    "fate": "Teles House",
    "spawnMob": "Anemos Harpeia",
    "spawnConditions": [],
    "elementalNotes": [
      "Teles: Wind · weak to Ice · resists Fire · match Wind defensively"
    ],
    "bosses": [
      "Teles"
    ],
    "summary": "Top everyone before Hysteric Voice, move close for Fourfold Suffering, and avoid Tornado and Eightfold Suffering.",
    "general": [
      "Hysteric Voice is an AoE around Teles that inflicts Reduced Immunity on anyone not at full HP.",
      "Fourfold Suffering has a close-range safe spot; Eightfold Suffering targets a player and applies Bleed, while Tornado marks a random player."
    ],
    "roles": {
      "tank": [
        "Mitigate its heavy close-range hits and face frontal attacks away from the group; keep the NM clear of marked AoEs."
      ],
      "healer": [
        "Heal through Hysteric Voice and Eightfold Suffering and cleanse Bleed; prioritize tanks and players handling adds or markers."
      ],
      "dps": [
        "Avoid Tornado and Eightfold Suffering markers and follow moving inside for Fourfold Suffering; maintain uptime between mechanics."
      ]
    },
    "tankFlags": [
      "Mitigation",
      "Positioning"
    ],
    "tags": [
      "HP check",
      "Bleed",
      "Anemos"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/Teles_House"
  },
  {
    "id": "anemos-emperor-of-anemos",
    "name": "The Emperor of Anemos",
    "expansion": "SB",
    "type": "field",
    "level": 70,
    "elementalLevel": 4,
    "partySize": null,
    "partyLabel": "Flexible · 1–144 players",
    "mode": "Notorious Monster",
    "roulette": "Field Operation · opt-in",
    "patch": "4.25",
    "region": "Anemos",
    "regionSync": "Lv. 70 · iLvl 300 · EL 1–20 · 180 min",
    "fate": "The Swarm Never Sets",
    "spawnMob": "Darner",
    "spawnConditions": [],
    "elementalNotes": [
      "The Emperor of Anemos: Wind · weak to Ice · resists Fire · match Wind defensively"
    ],
    "bosses": [
      "The Emperor of Anemos"
    ],
    "summary": "Face Venom away and move out of Incubus before its Sleep takes effect.",
    "general": [
      "Venom is a frontal 90° cone that inflicts a Pollen damage-over-time effect.",
      "Incubus is a player-targeted AoE that inflicts Sleep; Cursed Sphere adds another marked AoE to avoid."
    ],
    "roles": {
      "tank": [
        "Mitigate its frontal pressure and face frontal attacks away from the group; keep the NM clear of marked AoEs."
      ],
      "healer": [
        "Heal through Cursed Sphere and Incubus and cleanse Pollen and Sleep; prioritize tanks and players handling adds or markers."
      ],
      "dps": [
        "Avoid Venom’s cone and Incubus markers and follow moving targeted AoEs away from allies; maintain uptime between mechanics."
      ]
    },
    "tankFlags": [
      "Mitigation",
      "Positioning"
    ],
    "tags": [
      "Frontal cone",
      "Sleep",
      "Anemos"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/The_Swarm_Never_Sets"
  },
  {
    "id": "anemos-callisto",
    "name": "Callisto",
    "expansion": "SB",
    "type": "field",
    "level": 70,
    "elementalLevel": 5,
    "partySize": null,
    "partyLabel": "Flexible · 1–144 players",
    "mode": "Notorious Monster",
    "roulette": "Field Operation · opt-in",
    "patch": "4.25",
    "region": "Anemos",
    "regionSync": "Lv. 70 · iLvl 300 · EL 1–20 · 180 min",
    "fate": "One Missed Callisto",
    "spawnMob": "Val Bear",
    "spawnConditions": [],
    "elementalNotes": [
      "Callisto: Earth · weak to Water · resists Lightning · match Earth defensively"
    ],
    "bosses": [
      "Callisto"
    ],
    "summary": "Mitigate Champ’s repeated cleave and kill Unbearable Clouds before they explode.",
    "general": [
      "Mind of its Own is a 90° frontal cone. Champ is a multi-hit tank-style cleave that applies Poison.",
      "Unbearable Cloud adds explode and apply Poison, so kill them away from the group."
    ],
    "roles": {
      "tank": [
        "Mitigate Champ’s repeated cleave and face frontal attacks away from the group; keep the NM clear of marked AoEs."
      ],
      "healer": [
        "Heal through Champ and Unbearable Cloud explosions and cleanse Poison; prioritize tanks and players handling adds or markers."
      ],
      "dps": [
        "Avoid Mind of its Own and cloud explosions and follow killing Unbearable Clouds at range; maintain uptime between mechanics."
      ]
    },
    "tankFlags": [
      "Mitigation",
      "Positioning"
    ],
    "tags": [
      "Poison",
      "Add priority",
      "Anemos"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/One_Missed_Callisto"
  },
  {
    "id": "anemos-number",
    "name": "Number",
    "expansion": "SB",
    "type": "field",
    "level": 70,
    "elementalLevel": 6,
    "partySize": null,
    "partyLabel": "Flexible · 1–144 players",
    "mode": "Notorious Monster",
    "roulette": "Field Operation · opt-in",
    "patch": "4.25",
    "region": "Anemos",
    "regionSync": "Lv. 70 · iLvl 300 · EL 1–20 · 180 min",
    "fate": "By Numbers",
    "spawnMob": "Pneumaflayer",
    "spawnConditions": [],
    "elementalNotes": [
      "Number: Lightning · weak to Earth · resists Water · match Lightning defensively"
    ],
    "bosses": [
      "Number"
    ],
    "summary": "Control the Void Garm add, move inside its donut attack, and dodge Number’s random AoEs.",
    "general": [
      "Void Crack creates a Void Garm; The Dragon’s Voice is a donut-shaped AoE around that add, so move close rather than running away.",
      "Eerie Echo places random AoE markers around Number; Void Thunder III and Big Hug add further targeted pressure."
    ],
    "roles": {
      "tank": [
        "Mitigate Number and Void Garm’s heavy hits and face frontal attacks away from the group; keep the NM clear of marked AoEs."
      ],
      "healer": [
        "Heal through Void Thunder III and Big Hug and cleanse called status effects; prioritize tanks and players handling adds or markers."
      ],
      "dps": [
        "Avoid Eerie Echo and The Dragon’s Voice and follow killing Void Garm and moving inside its donut; maintain uptime between mechanics."
      ]
    },
    "tankFlags": [
      "Mitigation",
      "Positioning"
    ],
    "tags": [
      "Add control",
      "Donut AoE",
      "Anemos"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/By_Numbers"
  },
  {
    "id": "anemos-jahannam",
    "name": "Jahannam",
    "expansion": "SB",
    "type": "field",
    "level": 70,
    "elementalLevel": 7,
    "partySize": null,
    "partyLabel": "Flexible · 1–144 players",
    "mode": "Notorious Monster",
    "roulette": "Field Operation · opt-in",
    "patch": "4.25",
    "region": "Anemos",
    "regionSync": "Lv. 70 · iLvl 300 · EL 1–20 · 180 min",
    "fate": "Disinherit the Wind",
    "spawnMob": "Typhoon Sprite",
    "spawnConditions": [
      "Typhoon Sprites spawn only during Gales; this restricts the spawn mob, not Jahannam itself."
    ],
    "elementalNotes": [
      "Jahannam: Wind · weak to Ice · resists Fire · match Wind defensively"
    ],
    "bosses": [
      "Jahannam"
    ],
    "summary": "Mitigate Tornado and move through Ancient Aero III’s knockback without standing in the following puddles.",
    "general": [
      "Tornado is a single-target tankbuster. Ancient Aero II spawns multiple AoEs around Jahannam.",
      "Ancient Aero III deals light damage and knockback, then creates Aero II-style AoEs and triggers them; keep moving to a safe edge."
    ],
    "roles": {
      "tank": [
        "Mitigate Tornado and face frontal attacks away from the group; keep the NM clear of marked AoEs."
      ],
      "healer": [
        "Heal through Ancient Aero III and cleanse called status effects; prioritize tanks and players handling adds or markers."
      ],
      "dps": [
        "Avoid Ancient Aero II/III puddles and follow moving after the knockback rather than standing still; maintain uptime between mechanics."
      ]
    },
    "tankFlags": [
      "Mitigation",
      "Positioning"
    ],
    "tags": [
      "Knockback",
      "Persistent AoEs",
      "Anemos"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/Disinherit_the_Wind"
  },
  {
    "id": "anemos-amemet",
    "name": "Amemet",
    "expansion": "SB",
    "type": "field",
    "level": 70,
    "elementalLevel": 8,
    "partySize": null,
    "partyLabel": "Flexible · 1–144 players",
    "mode": "Notorious Monster",
    "roulette": "Field Operation · opt-in",
    "patch": "4.25",
    "region": "Anemos",
    "regionSync": "Lv. 70 · iLvl 300 · EL 1–20 · 180 min",
    "fate": "Prove Your Amemettle",
    "spawnMob": "Abraxas",
    "spawnConditions": [],
    "elementalNotes": [
      "Amemet: Fire · weak to Wind · resists Ice · match Fire defensively"
    ],
    "bosses": [
      "Amemet"
    ],
    "summary": "Move Expulse prey markers away and avoid the Razor Scales cone that follows.",
    "general": [
      "Expulse makes Amemet jump to a prey target with damage and knockback; Razor Scales is a cone that applies Bleed and can follow each Expulse.",
      "Primordial Roar deals light AoE damage and marks prey targets, so pre-position before the jump."
    ],
    "roles": {
      "tank": [
        "Mitigate Expulse and close-range hits and face frontal attacks away from the group; keep the NM clear of marked AoEs."
      ],
      "healer": [
        "Heal through Primordial Roar and Razor Scales and cleanse Bleed; prioritize tanks and players handling adds or markers."
      ],
      "dps": [
        "Avoid Expulse’s landing and Razor Scales and follow moving prey markers away from the party; maintain uptime between mechanics."
      ]
    },
    "tankFlags": [
      "Mitigation",
      "Positioning"
    ],
    "tags": [
      "Prey markers",
      "Bleed",
      "Anemos"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/Prove_Your_Amemettle"
  },
  {
    "id": "anemos-caym",
    "name": "Caym",
    "expansion": "SB",
    "type": "field",
    "level": 70,
    "elementalLevel": 9,
    "partySize": null,
    "partyLabel": "Flexible · 1–144 players",
    "mode": "Notorious Monster",
    "roulette": "Field Operation · opt-in",
    "patch": "4.25",
    "region": "Anemos",
    "regionSync": "Lv. 70 · iLvl 300 · EL 1–20 · 180 min",
    "fate": "Caym What May",
    "spawnMob": "Stalker Ziz",
    "spawnConditions": [],
    "elementalNotes": [
      "Caym: Ice · weak to Fire · resists Wind · match Ice defensively"
    ],
    "bosses": [
      "Caym"
    ],
    "summary": "Look away from Double Hex Eye, avoid Knowing Gleam, and mitigate the non-cleaving Sanguine Slash.",
    "general": [
      "Double Hex Eye is a gaze attack that causes Petrification; turn away before the cast completes.",
      "Knowing Gleam is a ground-targeted AoE that causes Blind. Sanguine Slash is a non-cleaving tankbuster."
    ],
    "roles": {
      "tank": [
        "Mitigate Sanguine Slash and face frontal attacks away from the group; keep the NM clear of marked AoEs."
      ],
      "healer": [
        "Heal through Knowing Gleam and Double Hex Eye and cleanse Blind and Petrification; prioritize tanks and players handling adds or markers."
      ],
      "dps": [
        "Avoid Knowing Gleam and Double Hex Eye’s gaze and follow turning away before the gaze completes; maintain uptime between mechanics."
      ]
    },
    "tankFlags": [
      "Mitigation",
      "Positioning"
    ],
    "tags": [
      "Gaze",
      "Petrification",
      "Anemos"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/Caym_What_May"
  },
  {
    "id": "anemos-bombadeel",
    "name": "Bombadeel",
    "expansion": "SB",
    "type": "field",
    "level": 70,
    "elementalLevel": 10,
    "partySize": null,
    "partyLabel": "Flexible · 1–144 players",
    "mode": "Notorious Monster",
    "roulette": "Field Operation · opt-in",
    "patch": "4.25",
    "region": "Anemos",
    "regionSync": "Lv. 70 · iLvl 300 · EL 1–20 · 180 min",
    "fate": "The Killing of a Sacred Bombardier",
    "spawnMob": "Traveling Gourmand",
    "spawnConditions": [
      "Traveling Gourmands spawn only at Night (18:00–06:00 Eorzea time)."
    ],
    "elementalNotes": [
      "Bombadeel: Earth · weak to Water · resists Lightning · match Earth defensively"
    ],
    "bosses": [
      "Bombadeel"
    ],
    "summary": "Avoid Heavy Toss into Heavy Scrapline and mitigate the Grand Toss into Grand Spike combination.",
    "general": [
      "Heavy Toss is a 90° cone with knockup and Stun, followed by Heavy Scrapline’s unmarked 360° AoE.",
      "Grand Toss knocks up the main tank before Grand Spike; Pandemic is a floor AoE that inflicts Disease."
    ],
    "roles": {
      "tank": [
        "Mitigate Grand Toss into Grand Spike and face frontal attacks away from the group; keep the NM clear of marked AoEs."
      ],
      "healer": [
        "Heal through Heavy Scrapline and Pandemic and cleanse Disease; prioritize tanks and players handling adds or markers."
      ],
      "dps": [
        "Avoid Heavy Toss, Heavy Scrapline, and Pandemic and follow moving out immediately after Heavy Toss; maintain uptime between mechanics."
      ]
    },
    "tankFlags": [
      "Mitigation",
      "Positioning"
    ],
    "tags": [
      "Tank combination",
      "Disease",
      "Anemos"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/The_Killing_of_a_Sacred_Bombardier"
  },
  {
    "id": "anemos-serket",
    "name": "Serket",
    "expansion": "SB",
    "type": "field",
    "level": 70,
    "elementalLevel": 11,
    "partySize": null,
    "partyLabel": "Flexible · 1–144 players",
    "mode": "Notorious Monster",
    "roulette": "Field Operation · opt-in",
    "patch": "4.25",
    "region": "Anemos",
    "regionSync": "Lv. 70 · iLvl 300 · EL 1–20 · 180 min",
    "fate": "Short Serket 2",
    "spawnMob": "Khor Claw",
    "spawnConditions": [],
    "elementalNotes": [
      "Serket: Earth · weak to Water · resists Lightning · match Earth defensively"
    ],
    "bosses": [
      "Serket"
    ],
    "summary": "Cleanse Venom Shot’s Poison and keep moving through Venom Storm’s growing donut pattern.",
    "general": [
      "Venom Shot targets a player and applies Poison.",
      "Venom Storm knocks players back and applies Poison while creating slowly increasing donut AoEs; later casts add more circles and proximity markers. Impale adds heavy single-target pressure."
    ],
    "roles": {
      "tank": [
        "Mitigate Impale and face frontal attacks away from the group; keep the NM clear of marked AoEs."
      ],
      "healer": [
        "Heal through Venom Storm and cleanse Poison; prioritize tanks and players handling adds or markers."
      ],
      "dps": [
        "Avoid Venom Storm’s donuts and proximity markers and follow moving to each new safe band as the pattern grows; maintain uptime between mechanics."
      ]
    },
    "tankFlags": [
      "Mitigation",
      "Positioning"
    ],
    "tags": [
      "Expanding AoEs",
      "Poison",
      "Anemos"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/Short_Serket_2"
  },
  {
    "id": "anemos-judgmental-julika",
    "name": "Judgmental Julika",
    "expansion": "SB",
    "type": "field",
    "level": 70,
    "elementalLevel": 12,
    "partySize": null,
    "partyLabel": "Flexible · 1–144 players",
    "mode": "Notorious Monster",
    "roulette": "Field Operation · opt-in",
    "patch": "4.25",
    "region": "Anemos",
    "regionSync": "Lv. 70 · iLvl 300 · EL 1–20 · 180 min",
    "fate": "Don't Judge Me, Morbol",
    "spawnMob": "Henbane",
    "spawnConditions": [],
    "elementalNotes": [
      "Judgmental Julika: Ice · weak to Fire · resists Wind · match Ice defensively"
    ],
    "bosses": [
      "Judgmental Julika"
    ],
    "summary": "Avoid Julika’s rotating bad-breath cones and cleanse the many statuses from her adds and breath attacks.",
    "general": [
      "Vine Probe cleaves the main tank. Offal Breath targets a player, while Extremely Bad Breath is a frontal cone that spins 90° after casting.",
      "Both breaths can inflict Paralysis, Silence, Blind, Slow, Heavy, HP Penalty, Damage Down, and Poison. Judgmental Florets and spore gaze attacks add more status pressure."
    ],
    "roles": {
      "tank": [
        "Mitigate Vine Probe and face frontal attacks away from the group; keep the NM clear of marked AoEs."
      ],
      "healer": [
        "Heal through Offal Breath and Extremely Bad Breath and cleanse the called breath statuses, especially Poison and Damage Down; prioritize tanks and players handling adds or markers."
      ],
      "dps": [
        "Avoid the rotating breath cone and spore gaze and follow killing Judgmental Florets and looking away from spores; maintain uptime between mechanics."
      ]
    },
    "tankFlags": [
      "Mitigation",
      "Positioning"
    ],
    "tags": [
      "Status cleanse",
      "Rotating cone",
      "Anemos"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/Don't_Judge_Me,_Morbol"
  },
  {
    "id": "anemos-the-white-rider",
    "name": "The White Rider",
    "expansion": "SB",
    "type": "field",
    "level": 70,
    "elementalLevel": 13,
    "partySize": null,
    "partyLabel": "Flexible · 1–144 players",
    "mode": "Notorious Monster",
    "roulette": "Field Operation · opt-in",
    "patch": "4.25",
    "region": "Anemos",
    "regionSync": "Lv. 70 · iLvl 300 · EL 1–20 · 180 min",
    "fate": "When You Ride Alone",
    "spawnMob": "Duskfall Dullahan",
    "spawnConditions": [
      "Duskfall Dullahans spawn only at Night (18:00–06:00 Eorzea time)."
    ],
    "elementalNotes": [
      "The White Rider: Lightning · weak to Earth · resists Water · match Lightning defensively"
    ],
    "bosses": [
      "The White Rider"
    ],
    "summary": "Sidestep three Valfodr dashes and kill Void Summon adds before Sacrifice grants the Rider Haste.",
    "general": [
      "Valfodr is a short line dash toward a player, cast three times in succession; Hall of Sorrow marks the ground under a random player.",
      "Geirrothr is an AoE tankbuster. Void Summon creates three adds—Death Sprites, a Venusian Eye, or Glory Criers—which use Sacrifice if left alive."
    ],
    "roles": {
      "tank": [
        "Mitigate Geirrothr and face frontal attacks away from the group; keep the NM clear of marked AoEs."
      ],
      "healer": [
        "Heal through Valfodr and add attacks and cleanse Paralysis from Glory Criers; prioritize tanks and players handling adds or markers."
      ],
      "dps": [
        "Avoid Valfodr’s three dash lines and Hall of Sorrow and follow killing every Void Summon add before Sacrifice; maintain uptime between mechanics."
      ]
    },
    "tankFlags": [
      "Mitigation",
      "Positioning"
    ],
    "tags": [
      "Add priority",
      "Dash lines",
      "Anemos"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/When_You_Ride_Alone"
  },
  {
    "id": "anemos-polyphemus",
    "name": "Polyphemus",
    "expansion": "SB",
    "type": "field",
    "level": 70,
    "elementalLevel": 14,
    "partySize": null,
    "partyLabel": "Flexible · 1–144 players",
    "mode": "Notorious Monster",
    "roulette": "Field Operation · opt-in",
    "patch": "4.25",
    "region": "Anemos",
    "regionSync": "Lv. 70 · iLvl 300 · EL 1–20 · 180 min",
    "fate": "Sing, Muse",
    "spawnMob": "Monoeye",
    "spawnConditions": [],
    "elementalNotes": [
      "Polyphemus: Ice · weak to Fire · resists Wind · match Ice defensively"
    ],
    "bosses": [
      "Polyphemus"
    ],
    "summary": "Move out after Predatorial Instincts and avoid the following 10,000-Tonze Swing and frontal cones.",
    "general": [
      "Predatorial Instincts draws players inward before the slow, large 10,000-Tonze Swing; leave melee range before it lands.",
      "100-Tonze Swipe is a frontal cleave, Eye of the Beholder is a 270° cone with lightning DoT, and Glower is a line that applies Paralysis."
    ],
    "roles": {
      "tank": [
        "Mitigate 10,000-Tonze Swing and face frontal attacks away from the group; keep the NM clear of marked AoEs."
      ],
      "healer": [
        "Heal through Eye of the Beholder and 10,000-Tonze Swing and cleanse Paralysis from Glower; prioritize tanks and players handling adds or markers."
      ],
      "dps": [
        "Avoid Glower and Eye of the Beholder and follow running out after Predatorial Instincts; maintain uptime between mechanics."
      ]
    },
    "tankFlags": [
      "Mitigation",
      "Positioning"
    ],
    "tags": [
      "Draw-in",
      "Paralysis",
      "Anemos"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/Sing,_Muse"
  },
  {
    "id": "anemos-simurghs-strider",
    "name": "Simurgh’s Strider",
    "expansion": "SB",
    "type": "field",
    "level": 70,
    "elementalLevel": 15,
    "partySize": null,
    "partyLabel": "Flexible · 1–144 players",
    "mode": "Notorious Monster",
    "roulette": "Field Operation · opt-in",
    "patch": "4.25",
    "region": "Anemos",
    "regionSync": "Lv. 70 · iLvl 300 · EL 1–20 · 180 min",
    "fate": "Simurghasbord",
    "spawnMob": "Old World Zu",
    "spawnConditions": [],
    "elementalNotes": [
      "Simurgh’s Strider: Wind · weak to Ice · resists Fire · match Wind defensively"
    ],
    "bosses": [
      "Simurgh’s Strider"
    ],
    "summary": "Avoid Horde Lullaby’s frontal Sleep and move through Tera Scream’s tornadoes and Massacre Elegy markers.",
    "general": [
      "Horde Lullaby is an unmarked frontal cone until late in the cast and grants Sleep; Massacre Elegy follows with a ground AoE that inflicts Heavy.",
      "Tera Scream spawns damaging tornadoes and Wind Slash; Giga Scream is a high-damage 360° AoE around the boss."
    ],
    "roles": {
      "tank": [
        "Mitigate Giga Scream and close-range hits and face frontal attacks away from the group; keep the NM clear of marked AoEs."
      ],
      "healer": [
        "Heal through Tera Scream and Giga Scream and cleanse Sleep and Windburn; prioritize tanks and players handling adds or markers."
      ],
      "dps": [
        "Avoid Horde Lullaby, Massacre Elegy, and tornadoes and follow moving out of Giga Scream’s radius; maintain uptime between mechanics."
      ]
    },
    "tankFlags": [
      "Mitigation",
      "Positioning"
    ],
    "tags": [
      "Sleep",
      "Tornadoes",
      "Anemos"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/Simurghasbord"
  },
  {
    "id": "anemos-king-hazmat",
    "name": "King Hazmat",
    "expansion": "SB",
    "type": "field",
    "level": 70,
    "elementalLevel": 16,
    "partySize": null,
    "partyLabel": "Flexible · 1–144 players",
    "mode": "Notorious Monster",
    "roulette": "Field Operation · opt-in",
    "patch": "4.25",
    "region": "Anemos",
    "regionSync": "Lv. 70 · iLvl 300 · EL 1–20 · 180 min",
    "fate": "To the Mat",
    "spawnMob": "Anemos Anala",
    "spawnConditions": [],
    "elementalNotes": [
      "King Hazmat: Fire · weak to Wind · resists Ice · match Fire defensively"
    ],
    "bosses": [
      "King Hazmat"
    ],
    "summary": "Mitigate Scalding Scolding and kill Dud bombs and the bonus Hazmat before their explosions overwhelm the party.",
    "general": [
      "Scalding Scolding is a tank-buster cleave; Big Burst is a large AoE and Sap marks the floor.",
      "Dud adds self-destruct after a short fuse. Bombshell Drop can spawn another Hazmat, whose repeated Blue Flames become a dangerous enrage."
    ],
    "roles": {
      "tank": [
        "Mitigate Scalding Scolding and face frontal attacks away from the group; keep the NM clear of marked AoEs."
      ],
      "healer": [
        "Heal through Big Burst and Blue Flames and cleanse called status effects; prioritize tanks and players handling adds or markers."
      ],
      "dps": [
        "Avoid Sap and Dud explosions and follow killing Duds and any bonus Hazmat immediately; maintain uptime between mechanics."
      ]
    },
    "tankFlags": [
      "Mitigation",
      "Positioning"
    ],
    "tags": [
      "Bomb adds",
      "Tank cleave",
      "Anemos"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/To_the_Mat"
  },
  {
    "id": "anemos-fafnir",
    "name": "Fafnir",
    "expansion": "SB",
    "type": "field",
    "level": 70,
    "elementalLevel": 17,
    "partySize": null,
    "partyLabel": "Flexible · 1–144 players",
    "mode": "Notorious Monster",
    "roulette": "Field Operation · opt-in",
    "patch": "4.25",
    "region": "Anemos",
    "regionSync": "Lv. 70 · iLvl 300 · EL 1–20 · 180 min",
    "fate": "Wine and Honey",
    "spawnMob": "Fossil Dragon",
    "spawnConditions": [
      "Fossil Dragons spawn only at Night (18:00–06:00 Eorzea time)."
    ],
    "elementalNotes": [
      "Fafnir: Fire · weak to Wind · resists Ice · match Fire defensively"
    ],
    "bosses": [
      "Fafnir"
    ],
    "summary": "Move from Dragon’s Breath to safety behind Fafnir, then look away from Absolute Terror.",
    "general": [
      "Dragon’s Breath is a marked frontal cone; Spiked Flail is an unmarked rear cone that follows it, so do not simply run through the boss.",
      "Heavensfall places a series of AoE markers on players. Absolute Terror is a gaze attack with extremely high damage."
    ],
    "roles": {
      "tank": [
        "Mitigate Dragon’s Breath and close-range hits and face frontal attacks away from the group; keep the NM clear of marked AoEs."
      ],
      "healer": [
        "Heal through Heavensfall and Absolute Terror and cleanse called status effects; prioritize tanks and players handling adds or markers."
      ],
      "dps": [
        "Avoid Dragon’s Breath, Spiked Flail, and Heavensfall and follow looking away before Absolute Terror completes; maintain uptime between mechanics."
      ]
    },
    "tankFlags": [
      "Mitigation",
      "Positioning"
    ],
    "tags": [
      "Front and rear cones",
      "Gaze",
      "Anemos"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/Wine_and_Honey"
  },
  {
    "id": "anemos-amarok",
    "name": "Amarok",
    "expansion": "SB",
    "type": "field",
    "level": 70,
    "elementalLevel": 18,
    "partySize": null,
    "partyLabel": "Flexible · 1–144 players",
    "mode": "Notorious Monster",
    "roulette": "Field Operation · opt-in",
    "patch": "4.25",
    "region": "Anemos",
    "regionSync": "Lv. 70 · iLvl 300 · EL 1–20 · 180 min",
    "fate": "I Amarok",
    "spawnMob": "Voidscale",
    "spawnConditions": [],
    "elementalNotes": [
      "Amarok: Ice · weak to Fire · resists Wind · match Ice defensively"
    ],
    "bosses": [
      "Amarok"
    ],
    "summary": "Silence Infernal Trinity and sidestep Hound out of Hell before avoiding the following rear Tail Blow.",
    "general": [
      "Infernal Trinity is a silenceable Damage Up buff. Hound out of Hell dashes toward a player and is always followed by Tail Blow, a 90° rear cleave.",
      "Slabber repeats player-targeted AoEs, Void Spark pulses around the arena, and Predator Claws is a tankbuster."
    ],
    "roles": {
      "tank": [
        "Mitigate Predator Claws and face frontal attacks away from the group; keep the NM clear of marked AoEs."
      ],
      "healer": [
        "Heal through Infernal Gate and Void Spark and cleanse called status effects; prioritize tanks and players handling adds or markers."
      ],
      "dps": [
        "Avoid Hound out of Hell, Tail Blow, and Slabber and follow silencing Infernal Trinity when assigned; maintain uptime between mechanics."
      ]
    },
    "tankFlags": [
      "Mitigation",
      "Positioning"
    ],
    "tags": [
      "Silence",
      "Dash and rear cleave",
      "Anemos"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/I_Amarok"
  },
  {
    "id": "anemos-lamashtu",
    "name": "Lamashtu",
    "expansion": "SB",
    "type": "field",
    "level": 70,
    "elementalLevel": 19,
    "partySize": null,
    "partyLabel": "Flexible · 1–144 players",
    "mode": "Notorious Monster",
    "roulette": "Field Operation · opt-in",
    "patch": "4.25",
    "region": "Anemos",
    "regionSync": "Lv. 70 · iLvl 300 · EL 1–20 · 180 min",
    "fate": "Drama Lamashtu",
    "spawnMob": "Val Specter",
    "spawnConditions": [
      "Val Specters spawn only at Night (18:00–06:00 Eorzea time)."
    ],
    "elementalNotes": [
      "Lamashtu: Wind · weak to Ice · resists Fire · match Wind defensively"
    ],
    "bosses": [
      "Lamashtu"
    ],
    "summary": "Follow forced movement safely, avoid Death Rings, and mitigate Lamashtu’s alternating tentacle cleaves.",
    "general": [
      "Morbid attacks inflict Forced March, turning and moving affected players in a specified direction; plan the route before the debuff lands.",
      "Death Rings leaves a damaging puddle and inflicts Doom. Ink Drops is an unmarked medium-range AoE; Left and Right Tentacle alternate heavy cleaves."
    ],
    "roles": {
      "tank": [
        "Mitigate Left and Right Tentacle and face frontal attacks away from the group; keep the NM clear of marked AoEs."
      ],
      "healer": [
        "Heal through Ink Drops and Death Rings and cleanse Doom when possible; prioritize tanks and players handling adds or markers."
      ],
      "dps": [
        "Avoid Death Rings and Ink Drops and follow following Forced March without crossing other AoEs; maintain uptime between mechanics."
      ]
    },
    "tankFlags": [
      "Mitigation",
      "Positioning"
    ],
    "tags": [
      "Forced movement",
      "Doom",
      "Anemos"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/Drama_Lamashtu"
  },
  {
    "id": "anemos-pazuzu",
    "name": "Pazuzu",
    "expansion": "SB",
    "type": "field",
    "level": 70,
    "elementalLevel": 20,
    "partySize": null,
    "partyLabel": "Flexible · 1–144 players",
    "mode": "Notorious Monster",
    "roulette": "Field Operation · opt-in",
    "patch": "4.25",
    "region": "Anemos",
    "regionSync": "Lv. 70 · iLvl 300 · EL 1–20 · 180 min",
    "fate": "Wail in the Willows",
    "spawnMob": "Shadow Wraith",
    "spawnConditions": [
      "Shadow Wraiths spawn only at Night (18:00–06:00 Eorzea time).",
      "Pazuzu itself spawns only during Gales; the Night and Gales requirements do not need to be simultaneous."
    ],
    "elementalNotes": [
      "Pazuzu: Wind · weak to Ice · resists Fire · match Wind defensively"
    ],
    "bosses": [
      "Pazuzu"
    ],
    "summary": "Read Pazuzu’s close-versus-far locust AoEs and control the Drought Dweller and Priest of Storms adds.",
    "general": [
      "Dread Wind is a medium-long 360° AoE repeated more often as the fight progresses; Cloud of Locusts is close-range while Plague of Locusts is an extreme-range donut with a close safe spot.",
      "Tartarean Storm and Dark Aero create tornadoes and lines. Camisado is a tankbuster; adds use Straight Punch, Fluid Swing, and Dark Fire III."
    ],
    "roles": {
      "tank": [
        "Mitigate Camisado and Drought Dweller’s Straight Punch and face frontal attacks away from the group; keep the NM clear of marked AoEs."
      ],
      "healer": [
        "Heal through Dread Wind and Cloud of Locusts and cleanse called status effects; prioritize tanks and players handling adds or markers."
      ],
      "dps": [
        "Avoid Plague of Locusts at range, tornadoes, and Gale Cannon and follow moving close for Plague of Locusts and killing both add types; maintain uptime between mechanics."
      ]
    },
    "tankFlags": [
      "Mitigation",
      "Positioning"
    ],
    "tags": [
      "In and out AoEs",
      "Add control",
      "Anemos"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/Wail_in_the_Willows"
  },
  {
    "id": "pagos-the-snow-queen",
    "name": "The Snow Queen",
    "expansion": "SB",
    "type": "field",
    "level": 70,
    "elementalLevel": 20,
    "partySize": null,
    "partyLabel": "Flexible · 1–144 players",
    "mode": "Notorious Monster",
    "roulette": "Field Operation · opt-in",
    "patch": "4.36",
    "region": "Pagos",
    "regionSync": "Lv. 70 · iLvl 300 · EL 20–35 · 180 min",
    "fate": "Eternity",
    "spawnMob": "Yukinko",
    "spawnConditions": [],
    "elementalNotes": [
      "The Snow Queen: Ice · weak to Fire · resists Wind · match Ice defensively"
    ],
    "bosses": [
      "The Snow Queen"
    ],
    "summary": "Avoid the Snow Queen’s Flurry and Snow Squall patterns and keep targeted ice AoEs away from allies.",
    "general": [
      "Watch Flurry and Snow Squall’s cast bars and move out of their marked ice areas before detonation.",
      "Keep the group mobile between casts so targeted circles do not overlap."
    ],
    "roles": {
      "tank": [
        "Mitigate heavy single-target attacks and face frontal attacks away from the group; keep the NM clear of marked AoEs."
      ],
      "healer": [
        "Heal through Flurry and Snow Squall and cleanse called status effects; prioritize tanks and players handling adds or markers."
      ],
      "dps": [
        "Avoid Flurry and Snow Squall markers and follow spreading targeted ice circles; maintain uptime between mechanics."
      ]
    },
    "tankFlags": [
      "Mitigation",
      "Positioning"
    ],
    "tags": [
      "Ice AoEs",
      "Positioning",
      "Pagos"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/Eternity"
  },
  {
    "id": "pagos-taxim",
    "name": "Taxim",
    "expansion": "SB",
    "type": "field",
    "level": 70,
    "elementalLevel": 21,
    "partySize": null,
    "partyLabel": "Flexible · 1–144 players",
    "mode": "Notorious Monster",
    "roulette": "Field Operation · opt-in",
    "patch": "4.36",
    "region": "Pagos",
    "regionSync": "Lv. 70 · iLvl 300 · EL 20–35 · 180 min",
    "fate": "Cairn Blight 451",
    "spawnMob": "Demon of the Incunable",
    "spawnConditions": [
      "Demons of the Incunable spawn only at Night (18:00–06:00 Eorzea time)."
    ],
    "elementalNotes": [
      "Taxim: Earth · weak to Water · resists Lightning · match Earth defensively"
    ],
    "bosses": [
      "Taxim"
    ],
    "summary": "Mitigate Glass Punch and move away from Catapult’s landing and Butterfly Float’s area.",
    "general": [
      "Glass Punch is the key heavy hit to mitigate; keep other players clear of its impact area.",
      "Catapult and Butterfly Float require movement away from the targeted location rather than holding melee uptime."
    ],
    "roles": {
      "tank": [
        "Mitigate Glass Punch and face frontal attacks away from the group; keep the NM clear of marked AoEs."
      ],
      "healer": [
        "Heal through Catapult and Butterfly Float and cleanse called status effects; prioritize tanks and players handling adds or markers."
      ],
      "dps": [
        "Avoid Catapult’s landing and Butterfly Float and follow moving marked areas away from the group; maintain uptime between mechanics."
      ]
    },
    "tankFlags": [
      "Mitigation",
      "Positioning"
    ],
    "tags": [
      "Targeted movement",
      "Mitigation",
      "Pagos"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/Cairn_Blight_451"
  },
  {
    "id": "pagos-ash-dragon",
    "name": "Ash Dragon",
    "expansion": "SB",
    "type": "field",
    "level": 70,
    "elementalLevel": 22,
    "partySize": null,
    "partyLabel": "Flexible · 1–144 players",
    "mode": "Notorious Monster",
    "roulette": "Field Operation · opt-in",
    "patch": "4.36",
    "region": "Pagos",
    "regionSync": "Lv. 70 · iLvl 300 · EL 20–35 · 180 min",
    "fate": "Ash the Magic Dragon",
    "spawnMob": "Blood Demon",
    "spawnConditions": [],
    "elementalNotes": [
      "Ash Dragon: Fire · weak to Wind · resists Ice · match Fire defensively"
    ],
    "bosses": [
      "Ash Dragon"
    ],
    "summary": "Look away from The Look and avoid Lithic Breath in front and Tail Drive behind Ash Dragon.",
    "general": [
      "The Look is a gaze mechanic; turn away before it resolves.",
      "Lithic Breath is a frontal breath while Tail Drive hits the rear, so choose a flank or leave close range instead of crossing through the boss."
    ],
    "roles": {
      "tank": [
        "Mitigate heavy single-target attacks and face frontal attacks away from the group; keep the NM clear of marked AoEs."
      ],
      "healer": [
        "Heal through Lithic Breath and Tail Drive and cleanse gaze-related status effects; prioritize tanks and players handling adds or markers."
      ],
      "dps": [
        "Avoid The Look, Lithic Breath, and Tail Drive and follow moving to a flank rather than through the boss; maintain uptime between mechanics."
      ]
    },
    "tankFlags": [
      "Mitigation",
      "Positioning"
    ],
    "tags": [
      "Gaze",
      "Front and rear cones",
      "Pagos"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/Ash_the_Magic_Dragon"
  },
  {
    "id": "pagos-glavoid",
    "name": "Glavoid",
    "expansion": "SB",
    "type": "field",
    "level": 70,
    "elementalLevel": 23,
    "partySize": null,
    "partyLabel": "Flexible · 1–144 players",
    "mode": "Notorious Monster",
    "roulette": "Field Operation · opt-in",
    "patch": "4.36",
    "region": "Pagos",
    "regionSync": "Lv. 70 · iLvl 300 · EL 20–35 · 180 min",
    "fate": "Conqueror Worm",
    "spawnMob": "Val Worm",
    "spawnConditions": [],
    "elementalNotes": [
      "Glavoid: Earth · weak to Water · resists Lightning · match Earth defensively"
    ],
    "bosses": [
      "Glavoid"
    ],
    "summary": "Move out of Glavoid’s Sand Breath and Sand Cyclone while healing through Earthquake.",
    "general": [
      "Earthquake deals area damage; keep the party healthy before the following sand mechanics.",
      "Sand Breath is a frontal attack and Sand Cyclone creates another dangerous area to leave before it resolves."
    ],
    "roles": {
      "tank": [
        "Mitigate heavy single-target attacks and face frontal attacks away from the group; keep the NM clear of marked AoEs."
      ],
      "healer": [
        "Heal through Earthquake and Sand Cyclone and cleanse called status effects; prioritize tanks and players handling adds or markers."
      ],
      "dps": [
        "Avoid Sand Breath and Sand Cyclone and follow moving out of the cyclone rather than holding position; maintain uptime between mechanics."
      ]
    },
    "tankFlags": [
      "Mitigation",
      "Positioning"
    ],
    "tags": [
      "Sand AoEs",
      "Raid damage",
      "Pagos"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/Conqueror_Worm"
  },
  {
    "id": "pagos-anapos",
    "name": "Anapos",
    "expansion": "SB",
    "type": "field",
    "level": 70,
    "elementalLevel": 24,
    "partySize": null,
    "partyLabel": "Flexible · 1–144 players",
    "mode": "Notorious Monster",
    "roulette": "Field Operation · opt-in",
    "patch": "4.36",
    "region": "Pagos",
    "regionSync": "Lv. 70 · iLvl 300 · EL 20–35 · 180 min",
    "fate": "Melting Point",
    "spawnMob": "Snowmelt Sprite",
    "spawnConditions": [
      "Snowmelt Sprites spawn only during Fog; Anapos itself has no additional Blizzard requirement."
    ],
    "elementalNotes": [
      "Anapos: Water · weak to Lightning · resists Earth · match Water defensively"
    ],
    "bosses": [
      "Anapos"
    ],
    "summary": "Avoid Inhale and Horde Lullaby, then move out of Massacre Elegy and Aetherial Spark.",
    "general": [
      "Inhale pulls players toward Anapos; move out before the following water attacks.",
      "Horde Lullaby can inflict Sleep, Massacre Elegy marks the ground and applies Heavy, and Water III plus Aetherial Spark add targeted AoEs."
    ],
    "roles": {
      "tank": [
        "Mitigate heavy single-target attacks and face frontal attacks away from the group; keep the NM clear of marked AoEs."
      ],
      "healer": [
        "Heal through Water III and Massacre Elegy and cleanse Sleep and Heavy; prioritize tanks and players handling adds or markers."
      ],
      "dps": [
        "Avoid Inhale, Horde Lullaby, and Massacre Elegy and follow killing Aetherial Spark when it appears; maintain uptime between mechanics."
      ]
    },
    "tankFlags": [
      "Mitigation",
      "Positioning"
    ],
    "tags": [
      "Draw-in",
      "Sleep",
      "Pagos"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/Melting_Point"
  },
  {
    "id": "pagos-hakutaku",
    "name": "Hakutaku",
    "expansion": "SB",
    "type": "field",
    "level": 70,
    "elementalLevel": 25,
    "partySize": null,
    "partyLabel": "Flexible · 1–144 players",
    "mode": "Notorious Monster",
    "roulette": "Field Operation · opt-in",
    "patch": "4.36",
    "region": "Pagos",
    "regionSync": "Lv. 70 · iLvl 300 · EL 20–35 · 180 min",
    "fate": "The Wobbler in Darkness",
    "spawnMob": "Blubber Eyes",
    "spawnConditions": [],
    "elementalNotes": [
      "Hakutaku: Fire · weak to Wind · resists Ice · match Fire defensively"
    ],
    "bosses": [
      "Hakutaku"
    ],
    "summary": "Control Hakutaku’s fire adds, look away from Hex Eye, and avoid Death Ray.",
    "general": [
      "Dark Fire III, Fire Whirl, Torch, and Infernal Flames create repeated fire pressure; keep moving between marked areas.",
      "Hex Eye is a gaze mechanic. Live Pyre and Live Candle adds need to be controlled before Death Ray adds another dangerous line."
    ],
    "roles": {
      "tank": [
        "Mitigate Hakutaku and its fire adds and face frontal attacks away from the group; keep the NM clear of marked AoEs."
      ],
      "healer": [
        "Heal through Infernal Flames and Fire Whirl and cleanse called status effects; prioritize tanks and players handling adds or markers."
      ],
      "dps": [
        "Avoid Hex Eye and Death Ray and follow killing Live Pyre and Live Candle adds; maintain uptime between mechanics."
      ]
    },
    "tankFlags": [
      "Mitigation",
      "Positioning"
    ],
    "tags": [
      "Fire adds",
      "Gaze",
      "Pagos"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/The_Wobbler_in_Darkness"
  },
  {
    "id": "pagos-king-igloo",
    "name": "King Igloo",
    "expansion": "SB",
    "type": "field",
    "level": 70,
    "elementalLevel": 26,
    "partySize": null,
    "partyLabel": "Flexible · 1–144 players",
    "mode": "Notorious Monster",
    "roulette": "Field Operation · opt-in",
    "patch": "4.36",
    "region": "Pagos",
    "regionSync": "Lv. 70 · iLvl 300 · EL 20–35 · 180 min",
    "fate": "Does It Have to Be a Snowman",
    "spawnMob": "Huwasi",
    "spawnConditions": [],
    "elementalNotes": [
      "King Igloo: Ice · weak to Fire · resists Wind · match Ice defensively"
    ],
    "bosses": [
      "King Igloo"
    ],
    "summary": "Avoid Snowblind and Snowcap, mitigate White Death, and control Bergy Bit adds.",
    "general": [
      "Snowblind and Snowcap require attention to the cast direction and marked safe area.",
      "White Death is the heavy hit to mitigate; Bergy Bit adds should not be left attacking the party unchecked."
    ],
    "roles": {
      "tank": [
        "Mitigate White Death and face frontal attacks away from the group; keep the NM clear of marked AoEs."
      ],
      "healer": [
        "Heal through Snowcap and White Death and cleanse Snowblind’s status effect; prioritize tanks and players handling adds or markers."
      ],
      "dps": [
        "Avoid Snowblind, Snowcap, and Bergy Bit attacks and follow killing Bergy Bit adds quickly; maintain uptime between mechanics."
      ]
    },
    "tankFlags": [
      "Mitigation",
      "Positioning"
    ],
    "tags": [
      "Ice mechanics",
      "Add control",
      "Pagos"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/Does_It_Have_to_Be_a_Snowman"
  },
  {
    "id": "pagos-asag",
    "name": "Asag",
    "expansion": "SB",
    "type": "field",
    "level": 70,
    "elementalLevel": 27,
    "partySize": null,
    "partyLabel": "Flexible · 1–144 players",
    "mode": "Notorious Monster",
    "roulette": "Field Operation · opt-in",
    "patch": "4.36",
    "region": "Pagos",
    "regionSync": "Lv. 70 · iLvl 300 · EL 20–35 · 180 min",
    "fate": "Disorder in the Court",
    "spawnMob": "Wandering Opken",
    "spawnConditions": [],
    "elementalNotes": [
      "Asag: Lightning · weak to Earth · resists Water · match Lightning defensively"
    ],
    "bosses": [
      "Asag"
    ],
    "summary": "Mitigate Body Blow and move through Bellows and Void Thunder II without stacking marked AoEs.",
    "general": [
      "Bellows and Void Thunder II create lightning pressure; watch their markers and leave the affected area before detonation.",
      "Body Blow is the heavy single-target hit to mitigate while maintaining safe positioning."
    ],
    "roles": {
      "tank": [
        "Mitigate Body Blow and face frontal attacks away from the group; keep the NM clear of marked AoEs."
      ],
      "healer": [
        "Heal through Void Thunder II and Bellows and cleanse called status effects; prioritize tanks and players handling adds or markers."
      ],
      "dps": [
        "Avoid Bellows and Void Thunder II markers and follow spreading marked lightning AoEs; maintain uptime between mechanics."
      ]
    },
    "tankFlags": [
      "Mitigation",
      "Positioning"
    ],
    "tags": [
      "Lightning AoEs",
      "Mitigation",
      "Pagos"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/Disorder_in_the_Court"
  },
  {
    "id": "pagos-surabhi",
    "name": "Surabhi",
    "expansion": "SB",
    "type": "field",
    "level": 70,
    "elementalLevel": 28,
    "partySize": null,
    "partyLabel": "Flexible · 1–144 players",
    "mode": "Notorious Monster",
    "roulette": "Field Operation · opt-in",
    "patch": "4.36",
    "region": "Pagos",
    "regionSync": "Lv. 70 · iLvl 300 · EL 20–35 · 180 min",
    "fate": "Cows for Concern",
    "spawnMob": "Pagos Billygoat",
    "spawnConditions": [],
    "elementalNotes": [
      "Surabhi: Earth · weak to Water · resists Lightning · match Earth defensively"
    ],
    "bosses": [
      "Surabhi"
    ],
    "summary": "Avoid Heave and Crumbling Crust, and react to Disorienting Groan and Khoomii.",
    "general": [
      "Heave is a frontal attack; keep it pointed away from the group.",
      "Crumbling Crust creates quick AoEs that can overlap. Disorienting Groan and Khoomii add status and raid damage to heal through."
    ],
    "roles": {
      "tank": [
        "Mitigate Heave and close-range hits and face frontal attacks away from the group; keep the NM clear of marked AoEs."
      ],
      "healer": [
        "Heal through Khoomii and Crumbling Crust and cleanse Disorienting Groan’s status effect; prioritize tanks and players handling adds or markers."
      ],
      "dps": [
        "Avoid Heave and Crumbling Crust and follow spreading quick AoEs before they overlap; maintain uptime between mechanics."
      ]
    },
    "tankFlags": [
      "Mitigation",
      "Positioning"
    ],
    "tags": [
      "Overlapping AoEs",
      "Status pressure",
      "Pagos"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/Cows_for_Concern"
  },
  {
    "id": "pagos-king-arthro",
    "name": "King Arthro",
    "expansion": "SB",
    "type": "field",
    "level": 70,
    "elementalLevel": 29,
    "partySize": null,
    "partyLabel": "Flexible · 1–144 players",
    "mode": "Notorious Monster",
    "roulette": "Field Operation · opt-in",
    "patch": "4.36",
    "region": "Pagos",
    "regionSync": "Lv. 70 · iLvl 300 · EL 20–35 · 180 min",
    "fate": "Morte Arthro",
    "spawnMob": "Val Snipper",
    "spawnConditions": [
      "King Arthro itself spawns only during Fog."
    ],
    "elementalNotes": [
      "King Arthro: Water · weak to Lightning · resists Earth · match Water defensively"
    ],
    "bosses": [
      "King Arthro"
    ],
    "summary": "Mitigate Hundred Fists and Small Claw, then avoid Bubble Shower, Flood, and High Water.",
    "general": [
      "Hundred Fists is a repeated heavy attack and Small Claw adds another heavy hit; use mitigation and keep the party clear.",
      "Waterga IV is significant water damage. Bubble Shower, Flood, High Water, and Poisonga II require movement and Poison cleansing."
    ],
    "roles": {
      "tank": [
        "Mitigate Hundred Fists and Small Claw and face frontal attacks away from the group; keep the NM clear of marked AoEs."
      ],
      "healer": [
        "Heal through Waterga IV and High Water and cleanse Poisonga II; prioritize tanks and players handling adds or markers."
      ],
      "dps": [
        "Avoid Bubble Shower, Flood, and High Water and follow moving water markers away from allies; maintain uptime between mechanics."
      ]
    },
    "tankFlags": [
      "Mitigation",
      "Positioning"
    ],
    "tags": [
      "Multi-hit tankbuster",
      "Poison",
      "Pagos"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/Morte_Arthro"
  },
  {
    "id": "pagos-mindertaur",
    "name": "Brothers — Mindertaur",
    "expansion": "SB",
    "type": "field",
    "level": 70,
    "elementalLevel": 30,
    "partySize": null,
    "partyLabel": "Flexible · 1–144 players",
    "mode": "Notorious Monster",
    "roulette": "Field Operation · opt-in",
    "patch": "4.36",
    "region": "Pagos",
    "regionSync": "Lv. 70 · iLvl 300 · EL 20–35 · 180 min",
    "fate": "Brothers",
    "spawnMob": "Lab Minotaur",
    "spawnConditions": [],
    "elementalNotes": [
      "Mindertaur: Earth · weak to Water · resists Lightning · match Earth defensively",
      "Eldertaur (same FATE): Wind · weak to Ice · resists Fire · match Wind defensively"
    ],
    "bosses": [
      "Mindertaur",
      "Eldertaur"
    ],
    "summary": "Tank Mindertaur separately from Eldertaur and avoid Triclip, Mow, and Mortal Ray.",
    "general": [
      "Mindertaur is Earth while Eldertaur is Wind; use separate attunement planning for the pair.",
      "Blood Brother links the encounter. Avoid Triclip and Mow cleaves, Frightful Roar’s AoE, and Mortal Ray’s line while both brothers are alive."
    ],
    "roles": {
      "tank": [
        "Mitigate Mindertaur’s Triclip and Mow and face frontal attacks away from the group; keep the NM clear of marked AoEs."
      ],
      "healer": [
        "Heal through Frightful Roar and Mortal Ray and cleanse called status effects; prioritize tanks and players handling adds or markers."
      ],
      "dps": [
        "Avoid Triclip, Mow, and Mortal Ray and follow keeping Mindertaur separated from Eldertaur; maintain uptime between mechanics."
      ]
    },
    "tankFlags": [
      "Mitigation",
      "Positioning"
    ],
    "tags": [
      "Dual bosses",
      "Per-boss elements",
      "Pagos"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/Brothers"
  },
  {
    "id": "pagos-eldertaur",
    "name": "Brothers — Eldertaur",
    "expansion": "SB",
    "type": "field",
    "level": 70,
    "elementalLevel": 30,
    "partySize": null,
    "partyLabel": "Flexible · 1–144 players",
    "mode": "Notorious Monster",
    "roulette": "Field Operation · opt-in",
    "patch": "4.36",
    "region": "Pagos",
    "regionSync": "Lv. 70 · iLvl 300 · EL 20–35 · 180 min",
    "fate": "Brothers",
    "spawnMob": "Lab Minotaur",
    "spawnConditions": [],
    "elementalNotes": [
      "Mindertaur (same FATE): Earth · weak to Water · resists Lightning · match Earth defensively",
      "Eldertaur: Wind · weak to Ice · resists Fire · match Wind defensively"
    ],
    "bosses": [
      "Mindertaur",
      "Eldertaur"
    ],
    "summary": "Tank Eldertaur separately from Mindertaur and avoid Triclip, Mow, and Cerulean Ray.",
    "general": [
      "Eldertaur is Wind while Mindertaur is Earth; do not use one attunement for both brothers.",
      "Blood Brother links the encounter. Avoid Triclip and Mow cleaves, Frightful Roar’s AoE, and Cerulean Ray’s line while both brothers are alive."
    ],
    "roles": {
      "tank": [
        "Mitigate Eldertaur’s Triclip and Mow and face frontal attacks away from the group; keep the NM clear of marked AoEs."
      ],
      "healer": [
        "Heal through Frightful Roar and Cerulean Ray and cleanse called status effects; prioritize tanks and players handling adds or markers."
      ],
      "dps": [
        "Avoid Triclip, Mow, and Cerulean Ray and follow keeping Eldertaur separated from Mindertaur; maintain uptime between mechanics."
      ]
    },
    "tankFlags": [
      "Mitigation",
      "Positioning"
    ],
    "tags": [
      "Dual bosses",
      "Per-boss elements",
      "Pagos"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/Brothers"
  },
  {
    "id": "pagos-holy-cow",
    "name": "Holy Cow",
    "expansion": "SB",
    "type": "field",
    "level": 70,
    "elementalLevel": 31,
    "partySize": null,
    "partyLabel": "Flexible · 1–144 players",
    "mode": "Notorious Monster",
    "roulette": "Field Operation · opt-in",
    "patch": "4.36",
    "region": "Pagos",
    "regionSync": "Lv. 70 · iLvl 300 · EL 20–35 · 180 min",
    "fate": "Apocalypse Cow",
    "spawnMob": "Elder Buffalo",
    "spawnConditions": [],
    "elementalNotes": [
      "Initial form: Wind · weak to Ice · resists Fire · match Wind defensively",
      "After Apotheosis: Water · weak to Lightning · resists Earth · match Water defensively. Prevent the transformation with enough DPS."
    ],
    "bosses": [
      "Holy Cow"
    ],
    "summary": "Burn Holy Cow before Apotheosis changes it from Wind to Water, and avoid Bull Charge and Luminous Guillotine.",
    "general": [
      "Holy Cow begins as Wind. If it is not burned down quickly, Apotheosis can transform it into Water, changing the correct offensive and defensive attunement.",
      "Avoid Bull Charge and Luminous Guillotine, mitigate Swinge and Scratch, and heal through Ancient Holy and Shrill Shriek."
    ],
    "roles": {
      "tank": [
        "Mitigate Swinge and Scratch and face frontal attacks away from the group; keep the NM clear of marked AoEs."
      ],
      "healer": [
        "Heal through Ancient Holy and Shrill Shriek and cleanse called status effects; prioritize tanks and players handling adds or markers."
      ],
      "dps": [
        "Avoid Bull Charge and Luminous Guillotine and follow burning the boss before Apotheosis completes; maintain uptime between mechanics."
      ]
    },
    "tankFlags": [
      "Mitigation",
      "Positioning"
    ],
    "tags": [
      "Element transformation",
      "Charge",
      "Pagos"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/Apocalypse_Cow"
  },
  {
    "id": "pagos-hadhayosh",
    "name": "Hadhayosh",
    "expansion": "SB",
    "type": "field",
    "level": 70,
    "elementalLevel": 32,
    "partySize": null,
    "partyLabel": "Flexible · 1–144 players",
    "mode": "Notorious Monster",
    "roulette": "Field Operation · opt-in",
    "patch": "4.36",
    "region": "Pagos",
    "regionSync": "Lv. 70 · iLvl 300 · EL 20–35 · 180 min",
    "fate": "Third Impact",
    "spawnMob": "Lesser Void Dragon",
    "spawnConditions": [
      "Hadhayosh itself spawns only during Thunder."
    ],
    "elementalNotes": [
      "Hadhayosh: Lightning · weak to Earth · resists Water · match Lightning defensively"
    ],
    "bosses": [
      "Hadhayosh"
    ],
    "summary": "Avoid Cometeor’s impact and follow-up, then move out of Ecliptic Meteor and Comet markers.",
    "general": [
      "Cometeor is followed by Cometeor Strike; keep moving rather than standing in the first impact area.",
      "Ecliptic Meteor and Comet create large marked attacks. Trounce and Death Spin are heavy close-range hits, while Wild Bolt and Wild Horn add pressure."
    ],
    "roles": {
      "tank": [
        "Mitigate Trounce and Death Spin and face frontal attacks away from the group; keep the NM clear of marked AoEs."
      ],
      "healer": [
        "Heal through Ecliptic Meteor and Comet and cleanse called status effects; prioritize tanks and players handling adds or markers."
      ],
      "dps": [
        "Avoid Cometeor, Cometeor Strike, and Comet markers and follow moving out of Death Spin’s radius; maintain uptime between mechanics."
      ]
    },
    "tankFlags": [
      "Mitigation",
      "Positioning"
    ],
    "tags": [
      "Meteor sequences",
      "Mitigation",
      "Pagos"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/Third_Impact"
  },
  {
    "id": "pagos-horus",
    "name": "Horus",
    "expansion": "SB",
    "type": "field",
    "level": 70,
    "elementalLevel": 33,
    "partySize": null,
    "partyLabel": "Flexible · 1–144 players",
    "mode": "Notorious Monster",
    "roulette": "Field Operation · opt-in",
    "patch": "4.36",
    "region": "Pagos",
    "regionSync": "Lv. 70 · iLvl 300 · EL 20–35 · 180 min",
    "fate": "Eye of Horus",
    "spawnMob": "Void Vouivre",
    "spawnConditions": [
      "Horus itself spawns only during Heat Waves."
    ],
    "elementalNotes": [
      "Horus: Fire · weak to Wind · resists Ice · match Fire defensively"
    ],
    "bosses": [
      "Horus"
    ],
    "summary": "Mitigate Death Sentence and avoid Blazing Trail, Liquid Hell, Solar Flare, and Superflare.",
    "general": [
      "Death Sentence is the major tankbuster to plan mitigation around.",
      "Blazing Trail and Liquid Hell create dangerous fire areas; Solar Flare and Superflare require raid healing and movement out of marked zones."
    ],
    "roles": {
      "tank": [
        "Mitigate Death Sentence and face frontal attacks away from the group; keep the NM clear of marked AoEs."
      ],
      "healer": [
        "Heal through Solar Flare and Superflare and cleanse called status effects; prioritize tanks and players handling adds or markers."
      ],
      "dps": [
        "Avoid Blazing Trail, Liquid Hell, and Solar Flare and follow pre-positioning before Superflare; maintain uptime between mechanics."
      ]
    },
    "tankFlags": [
      "Mitigation",
      "Positioning"
    ],
    "tags": [
      "Major tankbuster",
      "Fire AoEs",
      "Pagos"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/Eye_of_Horus"
  },
  {
    "id": "pagos-arch-angra-mainyu",
    "name": "Arch Angra Mainyu",
    "expansion": "SB",
    "type": "field",
    "level": 70,
    "elementalLevel": 34,
    "partySize": null,
    "partyLabel": "Flexible · 1–144 players",
    "mode": "Notorious Monster",
    "roulette": "Field Operation · opt-in",
    "patch": "4.36",
    "region": "Pagos",
    "regionSync": "Lv. 70 · iLvl 300 · EL 20–35 · 180 min",
    "fate": "Eye Scream for Ice Cream",
    "spawnMob": "Gawper",
    "spawnConditions": [],
    "elementalNotes": [
      "Arch Angra Mainyu: Wind · weak to Ice · resists Fire · match Wind defensively"
    ],
    "bosses": [
      "Arch Angra Mainyu"
    ],
    "summary": "Look away from Arch Angra Mainyu’s gaze attacks and kill its summons before they overwhelm the party.",
    "general": [
      "Ghastly Gaze, Stare, and Mortal Gaze are gaze mechanics; turn away before each resolves.",
      "Summon creates adds that need immediate attention. Purple Haze adds another area to avoid while managing the adds."
    ],
    "roles": {
      "tank": [
        "Mitigate heavy single-target attacks and face frontal attacks away from the group; keep the NM clear of marked AoEs."
      ],
      "healer": [
        "Heal through Purple Haze and summon attacks and cleanse gaze-related status effects; prioritize tanks and players handling adds or markers."
      ],
      "dps": [
        "Avoid Ghastly Gaze, Stare, Mortal Gaze, and Purple Haze and follow killing every summoned add quickly; maintain uptime between mechanics."
      ]
    },
    "tankFlags": [
      "Mitigation",
      "Positioning"
    ],
    "tags": [
      "Gaze",
      "Add priority",
      "Pagos"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/Eye_Scream_for_Ice_Cream"
  },
  {
    "id": "pagos-copycat-cassie",
    "name": "Copycat Cassie",
    "expansion": "SB",
    "type": "field",
    "level": 70,
    "elementalLevel": 35,
    "partySize": null,
    "partyLabel": "Flexible · 1–144 players",
    "mode": "Notorious Monster",
    "roulette": "Field Operation · opt-in",
    "patch": "4.36",
    "region": "Pagos",
    "regionSync": "Lv. 70 · iLvl 300 · EL 20–35 · 180 min",
    "fate": "Cassie and the Copycats",
    "spawnMob": "Ameretat",
    "spawnConditions": [
      "Copycat Cassie itself spawns only during Blizzards.",
      "Level 40 Ameretats spawn to the left and right of the Barren Arena; their Bad Breath is an unindicated frontal cone that inflicts multiple status ailments."
    ],
    "elementalNotes": [
      "Copycat Cassie: Ice · weak to Fire · resists Wind · match Ice defensively"
    ],
    "bosses": [
      "Copycat Cassie"
    ],
    "summary": "Prep during Blizzards and avoid the Ameretats’ unindicated Bad Breath cones and their many status ailments.",
    "general": [
      "Ameretats use Bad Breath, a frontal conal AoE with no indicator that inflicts multiple status ailments; watch their facing and cast preparation.",
      "Full Ice defense is recommended for mass-pulling Ameretats. Cassie herself is Ice, so maintain that defensive attunement and cleanse breath statuses quickly."
    ],
    "roles": {
      "tank": [
        "Mitigate Cassie and mass-pulled Ameretats and face frontal attacks away from the group; keep the NM clear of marked AoEs."
      ],
      "healer": [
        "Heal through Bad Breath and Cassie’s frontal attacks and cleanse the multiple Bad Breath statuses; prioritize tanks and players handling adds or markers."
      ],
      "dps": [
        "Avoid unindicated Bad Breath cones and follow using full Ice defense for Ameretat mass pulls; maintain uptime between mechanics."
      ]
    },
    "tankFlags": [
      "Mitigation",
      "Positioning"
    ],
    "tags": [
      "Bad Breath",
      "Status cleanse",
      "Pagos"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/Cassie_and_the_Copycats"
  },
  {
    "id": "pagos-louhi",
    "name": "Louhi",
    "expansion": "SB",
    "type": "field",
    "level": 70,
    "elementalLevel": 35,
    "partySize": null,
    "partyLabel": "Flexible · 1–144 players",
    "mode": "Notorious Monster",
    "roulette": "Field Operation · opt-in",
    "patch": "4.36",
    "region": "Pagos",
    "regionSync": "Lv. 70 · iLvl 300 · EL 20–35 · 180 min",
    "fate": "Louhi on Ice",
    "spawnMob": "Val Corpse",
    "spawnConditions": [
      "Val Corpses spawn only at Night (18:00–06:00 Eorzea time); Louhi itself can spawn at any time."
    ],
    "elementalNotes": [
      "Louhi: Ice · weak to Fire · resists Wind · match Ice defensively"
    ],
    "bosses": [
      "Louhi"
    ],
    "summary": "Mitigate Louhi’s alternating ice cleaves and Cold Kick, then avoid Snowbloom, Snowstorm, and Windlash.",
    "general": [
      "Sinistral Icecleave and Dextral Icecleave attack opposite sides; watch which side is active and keep the party clear.",
      "Force of Will, Cold Kick, Snowbloom, Snowstorm, Supercool, and Windlash combine heavy tank pressure with wider ice AoEs."
    ],
    "roles": {
      "tank": [
        "Mitigate Sinistral and Dextral Icecleave plus Cold Kick and face frontal attacks away from the group; keep the NM clear of marked AoEs."
      ],
      "healer": [
        "Heal through Snowstorm and Supercool and cleanse called status effects; prioritize tanks and players handling adds or markers."
      ],
      "dps": [
        "Avoid Snowbloom, Snowstorm, and Windlash and follow moving to the safe side of each ice cleave; maintain uptime between mechanics."
      ]
    },
    "tankFlags": [
      "Mitigation",
      "Positioning"
    ],
    "tags": [
      "Alternating cleaves",
      "Ice AoEs",
      "Pagos"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/Louhi_on_Ice"
  },
  {
    "id": "pyros-leucosia",
    "name": "Leucosia",
    "expansion": "SB",
    "type": "field",
    "level": 70,
    "elementalLevel": 35,
    "partySize": null,
    "partyLabel": "Flexible · 1–144 players",
    "mode": "Notorious Monster",
    "roulette": "Field Operation · opt-in",
    "patch": "4.45",
    "region": "Pyros",
    "regionSync": "Lv. 70 · iLvl 300 · EL 35–50 · 180 min",
    "fate": "Medias Res",
    "spawnMob": "Pyros Bhoot",
    "spawnConditions": [
      "Pyros Bhoots spawn only at Night (18:00–06:00 Eorzea time)."
    ],
    "elementalNotes": [
      "Leucosia: Water · weak to Lightning · resists Earth · match Water defensively"
    ],
    "bosses": [
      "Leucosia"
    ],
    "summary": "Avoid Debilitating Spout and Bad Water, and move correctly for Morbid Advance or Retreat.",
    "general": [
      "Debilitating Spout, Ram, Bad Water, and Stream of Filth create water pressure and targeted movement.",
      "Morbid Advance and Morbid Retreat force movement in opposite directions; Eyes of Anguish adds a gaze mechanic to read before moving."
    ],
    "roles": {
      "tank": [
        "Mitigate heavy single-target attacks and face frontal attacks away from the group; keep the NM clear of marked AoEs."
      ],
      "healer": [
        "Heal through Bad Water and Stream of Filth and cleanse Debilitating Spout’s status effect; prioritize tanks and players handling adds or markers."
      ],
      "dps": [
        "Avoid Ram, Bad Water, and Eyes of Anguish and follow following Morbid Advance or Retreat without entering water AoEs; maintain uptime between mechanics."
      ]
    },
    "tankFlags": [
      "Mitigation",
      "Positioning"
    ],
    "tags": [
      "Forced movement",
      "Water AoEs",
      "Pyros"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/Medias_Res"
  },
  {
    "id": "pyros-flauros",
    "name": "Flauros",
    "expansion": "SB",
    "type": "field",
    "level": 70,
    "elementalLevel": 36,
    "partySize": null,
    "partyLabel": "Flexible · 1–144 players",
    "mode": "Notorious Monster",
    "roulette": "Field Operation · opt-in",
    "patch": "4.45",
    "region": "Pyros",
    "regionSync": "Lv. 70 · iLvl 300 · EL 35–50 · 180 min",
    "fate": "High Voltage",
    "spawnMob": "Thunderstorm Sprite",
    "spawnConditions": [
      "Thunderstorm Sprites spawn only during Thunder; this restricts the spawn mob, not Flauros itself."
    ],
    "elementalNotes": [
      "Flauros: Lightning · weak to Earth · resists Water · match Lightning defensively"
    ],
    "bosses": [
      "Flauros"
    ],
    "summary": "Avoid Erratic Blaster and Wild Charge, and move from the front before Spike Flail’s rear attack.",
    "general": [
      "Spike Flail threatens the rear; Electrification, Crackle Hiss, and Electric Burst add lightning pressure around the boss.",
      "Erratic Blaster and Wild Charge require movement out of their paths, while Critical Rip is a heavy hit to mitigate."
    ],
    "roles": {
      "tank": [
        "Mitigate Critical Rip and face frontal attacks away from the group; keep the NM clear of marked AoEs."
      ],
      "healer": [
        "Heal through Electric Burst and Crackle Hiss and cleanse called status effects; prioritize tanks and players handling adds or markers."
      ],
      "dps": [
        "Avoid Erratic Blaster, Wild Charge, and Spike Flail and follow sidestepping Wild Charge rather than holding melee uptime; maintain uptime between mechanics."
      ]
    },
    "tankFlags": [
      "Mitigation",
      "Positioning"
    ],
    "tags": [
      "Lightning dash",
      "Front and rear",
      "Pyros"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/High_Voltage_(FATE)"
  },
  {
    "id": "pyros-the-sophist",
    "name": "The Sophist",
    "expansion": "SB",
    "type": "field",
    "level": 70,
    "elementalLevel": 37,
    "partySize": null,
    "partyLabel": "Flexible · 1–144 players",
    "mode": "Notorious Monster",
    "roulette": "Field Operation · opt-in",
    "patch": "4.45",
    "region": "Pyros",
    "regionSync": "Lv. 70 · iLvl 300 · EL 35–50 · 180 min",
    "fate": "On the Nonexistent",
    "spawnMob": "Pyros Apanda",
    "spawnConditions": [],
    "elementalNotes": [
      "The Sophist: Wind · weak to Ice · resists Fire · match Wind defensively"
    ],
    "bosses": [
      "The Sophist"
    ],
    "summary": "Use Wind attunement for the Sophist itself and avoid Ripper Claw, Bone Shaker, and Tail Smash.",
    "general": [
      "The Sophist is Wind even though some FATE trackers display the spawn encounter’s Earth element.",
      "Ripper Claw and Bone Shaker are heavy close-range attacks; Void Call and Tail Smash require add control and movement, while Wisdom of the Ancients adds AoE pressure."
    ],
    "roles": {
      "tank": [
        "Mitigate Ripper Claw and Bone Shaker and face frontal attacks away from the group; keep the NM clear of marked AoEs."
      ],
      "healer": [
        "Heal through Wisdom of the Ancients and Void Call and cleanse called status effects; prioritize tanks and players handling adds or markers."
      ],
      "dps": [
        "Avoid Tail Smash and Void Call areas and follow using Wind offensively and defensively as indicated, not the spawn mob’s element; maintain uptime between mechanics."
      ]
    },
    "tankFlags": [
      "Mitigation",
      "Positioning"
    ],
    "tags": [
      "Correct NM element",
      "Add control",
      "Pyros"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/On_the_Nonexistent"
  },
  {
    "id": "pyros-graffiacane",
    "name": "Graffiacane",
    "expansion": "SB",
    "type": "field",
    "level": 70,
    "elementalLevel": 38,
    "partySize": null,
    "partyLabel": "Flexible · 1–144 players",
    "mode": "Notorious Monster",
    "roulette": "Field Operation · opt-in",
    "patch": "4.45",
    "region": "Pyros",
    "regionSync": "Lv. 70 · iLvl 300 · EL 35–50 · 180 min",
    "fate": "Creepy Doll",
    "spawnMob": "Valking",
    "spawnConditions": [],
    "elementalNotes": [
      "Graffiacane: Ice · weak to Fire · resists Wind · match Ice defensively"
    ],
    "bosses": [
      "Graffiacane"
    ],
    "summary": "Look away from Heat Gaze and mitigate Knockout while avoiding Tag and Slapstick.",
    "general": [
      "Heat Gaze is a gaze mechanic; turn away before it resolves.",
      "Tag marks a target, Slapstick is a close-range attack, and Knockout is the heavy hit to mitigate. Keep marked players away from allies."
    ],
    "roles": {
      "tank": [
        "Mitigate Knockout and face frontal attacks away from the group; keep the NM clear of marked AoEs."
      ],
      "healer": [
        "Heal through Slapstick and Tag and cleanse Heat Gaze’s status effect; prioritize tanks and players handling adds or markers."
      ],
      "dps": [
        "Avoid Heat Gaze, Tag, and Slapstick and follow moving Tag away from the party; maintain uptime between mechanics."
      ]
    },
    "tankFlags": [
      "Mitigation",
      "Positioning"
    ],
    "tags": [
      "Gaze",
      "Targeted markers",
      "Pyros"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/Creepy_Doll"
  },
  {
    "id": "pyros-askalaphos",
    "name": "Askalaphos",
    "expansion": "SB",
    "type": "field",
    "level": 70,
    "elementalLevel": 39,
    "partySize": null,
    "partyLabel": "Flexible · 1–144 players",
    "mode": "Notorious Monster",
    "roulette": "Field Operation · opt-in",
    "patch": "4.45",
    "region": "Pyros",
    "regionSync": "Lv. 70 · iLvl 300 · EL 35–50 · 180 min",
    "fate": "Quiet, Please",
    "spawnMob": "Overdue Tome",
    "spawnConditions": [
      "Askalaphos itself spawns only during Umbral Wind."
    ],
    "elementalNotes": [
      "Askalaphos: Wind · weak to Ice · resists Fire · match Wind defensively"
    ],
    "bosses": [
      "Askalaphos"
    ],
    "summary": "Read each Properties of Darkness or Gravity cast and cleanse Soporific’s Sleep.",
    "general": [
      "Check Out and Soporific add targeted pressure; Soporific can inflict Sleep.",
      "On the Properties of Darkness and On the Properties of Gravity are distinct mechanics—read the exact cast name and move to its called safe area rather than repeating the previous response."
    ],
    "roles": {
      "tank": [
        "Mitigate heavy single-target attacks and face frontal attacks away from the group; keep the NM clear of marked AoEs."
      ],
      "healer": [
        "Heal through the active Properties cast and cleanse Soporific’s Sleep; prioritize tanks and players handling adds or markers."
      ],
      "dps": [
        "Avoid Check Out and the active Properties area and follow reading Darkness versus Gravity before moving; maintain uptime between mechanics."
      ]
    },
    "tankFlags": [
      "Mitigation",
      "Positioning"
    ],
    "tags": [
      "Cast-name mechanics",
      "Sleep",
      "Pyros"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/Quiet,_Please"
  },
  {
    "id": "pyros-grand-duke-batym",
    "name": "Grand Duke Batym",
    "expansion": "SB",
    "type": "field",
    "level": 70,
    "elementalLevel": 40,
    "partySize": null,
    "partyLabel": "Flexible · 1–144 players",
    "mode": "Notorious Monster",
    "roulette": "Field Operation · opt-in",
    "patch": "4.45",
    "region": "Pyros",
    "regionSync": "Lv. 70 · iLvl 300 · EL 35–50 · 180 min",
    "fate": "Up and Batym",
    "spawnMob": "Dark Troubadour",
    "spawnConditions": [
      "Dark Troubadours spawn only at Night (18:00–06:00 Eorzea time)."
    ],
    "elementalNotes": [
      "Grand Duke Batym: Earth · weak to Water · resists Lightning · match Earth defensively"
    ],
    "bosses": [
      "Grand Duke Batym"
    ],
    "summary": "Avoid Dark Orb and Hundredfold Gale, and mitigate Condemnation while controlling Void Call adds.",
    "general": [
      "Dark Orb and Dark Dome create marked areas; Demonic Flame adds heavy fire pressure.",
      "Void Call summons assistance, Hundredfold Gale creates a wide wind attack, and Condemnation is a heavy hit to mitigate."
    ],
    "roles": {
      "tank": [
        "Mitigate Condemnation and face frontal attacks away from the group; keep the NM clear of marked AoEs."
      ],
      "healer": [
        "Heal through Demonic Flame and Hundredfold Gale and cleanse called status effects; prioritize tanks and players handling adds or markers."
      ],
      "dps": [
        "Avoid Dark Orb, Dark Dome, and Hundredfold Gale and follow killing Void Call adds before focusing the boss; maintain uptime between mechanics."
      ]
    },
    "tankFlags": [
      "Mitigation",
      "Positioning"
    ],
    "tags": [
      "Void adds",
      "Wind and fire AoEs",
      "Pyros"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/Up_and_Batym"
  },
  {
    "id": "pyros-aetolus",
    "name": "Aetolus",
    "expansion": "SB",
    "type": "field",
    "level": 70,
    "elementalLevel": 41,
    "partySize": null,
    "partyLabel": "Flexible · 1–144 players",
    "mode": "Notorious Monster",
    "roulette": "Field Operation · opt-in",
    "patch": "4.45",
    "region": "Pyros",
    "regionSync": "Lv. 70 · iLvl 300 · EL 35–50 · 180 min",
    "fate": "Rondo Aetolus",
    "spawnMob": "Islandhander",
    "spawnConditions": [],
    "elementalNotes": [
      "Aetolus: Lightning · weak to Earth · resists Water · match Lightning defensively"
    ],
    "bosses": [
      "Aetolus"
    ],
    "summary": "Avoid Levinspitter and Aero Blast, and keep clear of Moldy Gale and Flamespitter cones.",
    "general": [
      "Aero Blast and Levinspitter create wide lightning and wind attacks; move out of their lines and marked areas.",
      "Moldy Gale leaves a dangerous area, Flamespitter is a frontal attack, and Tail Swipe threatens the rear."
    ],
    "roles": {
      "tank": [
        "Mitigate Tail Swipe and close-range hits and face frontal attacks away from the group; keep the NM clear of marked AoEs."
      ],
      "healer": [
        "Heal through Aero Blast and Levinspitter and cleanse called status effects; prioritize tanks and players handling adds or markers."
      ],
      "dps": [
        "Avoid Moldy Gale, Flamespitter, and Tail Swipe and follow choosing a safe flank instead of crossing through Aetolus; maintain uptime between mechanics."
      ]
    },
    "tankFlags": [
      "Mitigation",
      "Positioning"
    ],
    "tags": [
      "Elemental cones",
      "Line AoEs",
      "Pyros"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/Rondo_Aetolus"
  },
  {
    "id": "pyros-lesath",
    "name": "Lesath",
    "expansion": "SB",
    "type": "field",
    "level": 70,
    "elementalLevel": 42,
    "partySize": null,
    "partyLabel": "Flexible · 1–144 players",
    "mode": "Notorious Monster",
    "roulette": "Field Operation · opt-in",
    "patch": "4.45",
    "region": "Pyros",
    "regionSync": "Lv. 70 · iLvl 300 · EL 35–50 · 180 min",
    "fate": "Scorchpion King",
    "spawnMob": "Bird Eater",
    "spawnConditions": [],
    "elementalNotes": [
      "Lesath: Fire · weak to Wind · resists Ice · match Fire defensively"
    ],
    "bosses": [
      "Lesath"
    ],
    "summary": "Avoid Borehole and Flying Press, and do not stand in Molten Silk or Magma.",
    "general": [
      "Borehole and Flying Press require movement away from the targeted impact area.",
      "Molten Silk and Magma create persistent dangerous ground; reposition early so later mechanics do not force you back into them."
    ],
    "roles": {
      "tank": [
        "Mitigate heavy single-target attacks and face frontal attacks away from the group; keep the NM clear of marked AoEs."
      ],
      "healer": [
        "Heal through Magma and Flying Press and cleanse called status effects; prioritize tanks and players handling adds or markers."
      ],
      "dps": [
        "Avoid Borehole, Flying Press, Molten Silk, and Magma and follow placing persistent puddles at the arena edge; maintain uptime between mechanics."
      ]
    },
    "tankFlags": [
      "Mitigation",
      "Positioning"
    ],
    "tags": [
      "Persistent fire",
      "Targeted impacts",
      "Pyros"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/Scorchpion_King"
  },
  {
    "id": "pyros-eldthurs",
    "name": "Eldthurs",
    "expansion": "SB",
    "type": "field",
    "level": 70,
    "elementalLevel": 43,
    "partySize": null,
    "partyLabel": "Flexible · 1–144 players",
    "mode": "Notorious Monster",
    "roulette": "Field Operation · opt-in",
    "patch": "4.45",
    "region": "Pyros",
    "regionSync": "Lv. 70 · iLvl 300 · EL 35–50 · 180 min",
    "fate": "Burning Hunger",
    "spawnMob": "Pyros Crab",
    "spawnConditions": [],
    "elementalNotes": [
      "Eldthurs: Fire · weak to Wind · resists Ice · match Fire defensively"
    ],
    "bosses": [
      "Eldthurs"
    ],
    "summary": "Mitigate Mash and Buffet, and avoid Fiery Sneeze, Scoop, and Spin.",
    "general": [
      "Fiery Sneeze is a frontal fire attack; keep it pointed away from the group.",
      "Scoop targets a player, Spin attacks around the boss, and Mash and Buffet are heavy hits to mitigate."
    ],
    "roles": {
      "tank": [
        "Mitigate Mash and Buffet and face frontal attacks away from the group; keep the NM clear of marked AoEs."
      ],
      "healer": [
        "Heal through Fiery Sneeze and Spin and cleanse called status effects; prioritize tanks and players handling adds or markers."
      ],
      "dps": [
        "Avoid Scoop and Spin and follow moving Scoop targets away from allies; maintain uptime between mechanics."
      ]
    },
    "tankFlags": [
      "Mitigation",
      "Positioning"
    ],
    "tags": [
      "Frontal fire",
      "Mitigation",
      "Pyros"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/Burning_Hunger"
  },
  {
    "id": "pyros-iris",
    "name": "Iris",
    "expansion": "SB",
    "type": "field",
    "level": 70,
    "elementalLevel": 44,
    "partySize": null,
    "partyLabel": "Flexible · 1–144 players",
    "mode": "Notorious Monster",
    "roulette": "Field Operation · opt-in",
    "patch": "4.45",
    "region": "Pyros",
    "regionSync": "Lv. 70 · iLvl 300 · EL 35–50 · 180 min",
    "fate": "Dry Iris",
    "spawnMob": "Northern Swallow",
    "spawnConditions": [],
    "elementalNotes": [
      "Iris: Water · weak to Lightning · resists Earth · match Water defensively"
    ],
    "bosses": [
      "Iris"
    ],
    "summary": "Avoid Hydrocannon and Electric Whorl, and mitigate Body Slam and Electric Swipe.",
    "general": [
      "Hydrocannon and Hydrowave create water lines and wider AoEs; Immersion adds another marked water mechanic.",
      "Body Slam and Electric Swipe are heavy close-range hits, while Electric Whorl requires movement out of its area."
    ],
    "roles": {
      "tank": [
        "Mitigate Body Slam and Electric Swipe and face frontal attacks away from the group; keep the NM clear of marked AoEs."
      ],
      "healer": [
        "Heal through Hydrowave and Immersion and cleanse called status effects; prioritize tanks and players handling adds or markers."
      ],
      "dps": [
        "Avoid Hydrocannon and Electric Whorl and follow moving out of water lines before they detonate; maintain uptime between mechanics."
      ]
    },
    "tankFlags": [
      "Mitigation",
      "Positioning"
    ],
    "tags": [
      "Water lines",
      "Electric AoEs",
      "Pyros"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/Dry_Iris"
  },
  {
    "id": "pyros-lamebrix-strikebocks",
    "name": "Lamebrix Strikebocks",
    "expansion": "SB",
    "type": "field",
    "level": 70,
    "elementalLevel": 45,
    "partySize": null,
    "partyLabel": "Flexible · 1–144 players",
    "mode": "Notorious Monster",
    "roulette": "Field Operation · opt-in",
    "patch": "4.45",
    "region": "Pyros",
    "regionSync": "Lv. 70 · iLvl 300 · EL 35–50 · 180 min",
    "fate": "Thirty Whacks",
    "spawnMob": "Illuminati Escapee",
    "spawnConditions": [],
    "elementalNotes": [
      "Lamebrix Strikebocks: Earth · weak to Water · resists Lightning · match Earth defensively",
      "Use the NM’s Earth element for attunement; Lightning belongs to the encounter/spawn-mob data shown on some FATE trackers."
    ],
    "bosses": [
      "Lamebrix Strikebocks"
    ],
    "summary": "Use Lamebrix’s Earth attunement, avoid Bomb Toss, and kill the Dazzletype Magitek Vangob G-III adds.",
    "general": [
      "Bomb Toss throws a bomb that deals fire damage in an area; move out of the marked impact zone.",
      "The Vangob G-III adds use Drill Cannons, Bomb Spread, and Needle Burst. This is the Eureka encounter, not the Alexander A10 fight."
    ],
    "roles": {
      "tank": [
        "Mitigate Lamebrix and Vangob heavy hits and face frontal attacks away from the group; keep the NM clear of marked AoEs."
      ],
      "healer": [
        "Heal through Bomb Toss and Needle Burst and cleanse called status effects; prioritize tanks and players handling adds or markers."
      ],
      "dps": [
        "Avoid Bomb Toss, Drill Cannons, and Bomb Spread and follow killing Dazzletype Magitek Vangob G-III adds; maintain uptime between mechanics."
      ]
    },
    "tankFlags": [
      "Mitigation",
      "Positioning"
    ],
    "tags": [
      "Bomb AoEs",
      "Magitek adds",
      "Pyros"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/Thirty_Whacks"
  },
  {
    "id": "pyros-dux",
    "name": "Dux",
    "expansion": "SB",
    "type": "field",
    "level": 70,
    "elementalLevel": 46,
    "partySize": null,
    "partyLabel": "Flexible · 1–144 players",
    "mode": "Notorious Monster",
    "roulette": "Field Operation · opt-in",
    "patch": "4.45",
    "region": "Pyros",
    "regionSync": "Lv. 70 · iLvl 300 · EL 35–50 · 180 min",
    "fate": "Put Up Your Dux",
    "spawnMob": "Matanga Castaway",
    "spawnConditions": [
      "Dux itself spawns only during Thunder."
    ],
    "elementalNotes": [
      "Dux: Lightning · weak to Earth · resists Water · match Lightning defensively"
    ],
    "bosses": [
      "Dux"
    ],
    "summary": "Mitigate Rake and spread Spark and Plasma Drop while avoiding Lightning Bolt.",
    "general": [
      "Rake is the heavy tank hit to mitigate; Howl adds raid pressure.",
      "Lightning Bolt creates a dangerous line, while Spark and Plasma Drop mark players and should be moved away from allies."
    ],
    "roles": {
      "tank": [
        "Mitigate Rake and face frontal attacks away from the group; keep the NM clear of marked AoEs."
      ],
      "healer": [
        "Heal through Howl and Plasma Drop and cleanse called status effects; prioritize tanks and players handling adds or markers."
      ],
      "dps": [
        "Avoid Lightning Bolt and Spark markers and follow spreading Plasma Drop before it detonates; maintain uptime between mechanics."
      ]
    },
    "tankFlags": [
      "Mitigation",
      "Positioning"
    ],
    "tags": [
      "Lightning lines",
      "Spread markers",
      "Pyros"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/Put_Up_Your_Dux"
  },
  {
    "id": "pyros-weeping-willow-lumber-jack",
    "name": "The Weeping Willow & Lumber Jack",
    "expansion": "SB",
    "type": "field",
    "level": 70,
    "elementalLevel": 47,
    "partySize": null,
    "partyLabel": "Flexible · 1–144 players",
    "mode": "Notorious Monster",
    "roulette": "Field Operation · opt-in",
    "patch": "4.45",
    "region": "Pyros",
    "regionSync": "Lv. 70 · iLvl 300 · EL 35–50 · 180 min",
    "fate": "You Do Know Jack",
    "spawnMob": "Pyros Treant",
    "spawnConditions": [],
    "elementalNotes": [
      "The Weeping Willow: Earth · weak to Water · resists Lightning · match Earth defensively",
      "Lumber Jack: Earth · weak to Water · resists Lightning · match Earth defensively"
    ],
    "bosses": [
      "The Weeping Willow",
      "Lumber Jack"
    ],
    "summary": "Tank the pair separately and avoid Acorn Bomb, Arboreal Storm, Bedrock Uplift, and Rhino Wrecker.",
    "general": [
      "The Weeping Willow uses Rise and Fall, Arboreal Storm, Acorn Bomb, and Backhand Blow.",
      "Lumber Jack uses Bedrock Uplift, Subsidence, Orogeny, Rhino Guard, Rhino Attack, and Rhino Wrecker. Both bosses are Earth, but their mechanics still need separate positioning."
    ],
    "roles": {
      "tank": [
        "Mitigate Backhand Blow and Rhino Wrecker and face frontal attacks away from the group; keep the NM clear of marked AoEs."
      ],
      "healer": [
        "Heal through Arboreal Storm and Orogeny and cleanse called status effects; prioritize tanks and players handling adds or markers."
      ],
      "dps": [
        "Avoid Acorn Bomb, Bedrock Uplift, and Subsidence and follow keeping the two bosses separated and burning them together; maintain uptime between mechanics."
      ]
    },
    "tankFlags": [
      "Mitigation",
      "Positioning"
    ],
    "tags": [
      "Dual bosses",
      "Earth attunement",
      "Pyros"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/You_Do_Know_Jack"
  },
  {
    "id": "pyros-glaukopis",
    "name": "Glaukopis",
    "expansion": "SB",
    "type": "field",
    "level": 70,
    "elementalLevel": 48,
    "partySize": null,
    "partyLabel": "Flexible · 1–144 players",
    "mode": "Notorious Monster",
    "roulette": "Field Operation · opt-in",
    "patch": "4.45",
    "region": "Pyros",
    "regionSync": "Lv. 70 · iLvl 300 · EL 35–50 · 180 min",
    "fate": "Mister Bright-eyes",
    "spawnMob": "Val Skatene",
    "spawnConditions": [],
    "elementalNotes": [
      "Glaukopis: Fire · weak to Wind · resists Ice · match Fire defensively"
    ],
    "bosses": [
      "Glaukopis"
    ],
    "summary": "Read the Edict variants and avoid Break III, Rush, and Tornado without standing in Wilder Fire.",
    "general": [
      "Break III, Rush, and Tornado have corresponding Break III Edict, Rush Edict, and Tornado Edict variants; read which version is cast before moving.",
      "Wilder Fire adds another dangerous area, so preserve an exit route while handling the called line, circle, or wind pattern."
    ],
    "roles": {
      "tank": [
        "Mitigate Rush and Rush Edict and face frontal attacks away from the group; keep the NM clear of marked AoEs."
      ],
      "healer": [
        "Heal through Wilder Fire and Break III Edict and cleanse called status effects; prioritize tanks and players handling adds or markers."
      ],
      "dps": [
        "Avoid Break III, Rush, Tornado, and their Edict variants and follow reading the exact Edict cast before choosing a safe spot; maintain uptime between mechanics."
      ]
    },
    "tankFlags": [
      "Mitigation",
      "Positioning"
    ],
    "tags": [
      "Edict variants",
      "Fire and wind",
      "Pyros"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/Mister_Bright-eyes"
  },
  {
    "id": "pyros-ying-yang",
    "name": "Ying-Yang",
    "expansion": "SB",
    "type": "field",
    "level": 70,
    "elementalLevel": 49,
    "partySize": null,
    "partyLabel": "Flexible · 1–144 players",
    "mode": "Notorious Monster",
    "roulette": "Field Operation · opt-in",
    "patch": "4.45",
    "region": "Pyros",
    "regionSync": "Lv. 70 · iLvl 300 · EL 35–50 · 180 min",
    "fate": "Haunter of the Dark",
    "spawnMob": "Pyros Hecteyes",
    "spawnConditions": [],
    "elementalNotes": [
      "Ying-Yang: Water · weak to Lightning · resists Earth · match Water defensively"
    ],
    "bosses": [
      "Ying-Yang"
    ],
    "summary": "Heal Bloodburst and Dark, mitigate Sadistic Attack, and read the Yin and Yang mechanics separately.",
    "general": [
      "Bloodburst and Dark deal area damage; Sadistic Attack is a heavy hit to mitigate.",
      "Ravening Shadow and the Yin and Yang smile mechanics require different positioning—read the active cast name and move to the called safe side."
    ],
    "roles": {
      "tank": [
        "Mitigate Sadistic Attack and face frontal attacks away from the group; keep the NM clear of marked AoEs."
      ],
      "healer": [
        "Heal through Bloodburst and Dark and cleanse called status effects; prioritize tanks and players handling adds or markers."
      ],
      "dps": [
        "Avoid Ravening Shadow and the active Yin or Yang area and follow reading Yin versus Yang before moving; maintain uptime between mechanics."
      ]
    },
    "tankFlags": [
      "Mitigation",
      "Positioning"
    ],
    "tags": [
      "Paired mechanics",
      "Raid damage",
      "Pyros"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/Haunter_of_the_Dark"
  },
  {
    "id": "pyros-skoll",
    "name": "Skoll",
    "expansion": "SB",
    "type": "field",
    "level": 70,
    "elementalLevel": 50,
    "partySize": null,
    "partyLabel": "Flexible · 1–144 players",
    "mode": "Notorious Monster",
    "roulette": "Field Operation · opt-in",
    "patch": "4.45",
    "region": "Pyros",
    "regionSync": "Lv. 70 · iLvl 300 · EL 35–50 · 180 min",
    "fate": "Heavens' Warg",
    "spawnMob": "Pyros Shuck",
    "spawnConditions": [
      "Skoll itself spawns only during Blizzards."
    ],
    "elementalNotes": [
      "Skoll: Ice · weak to Fire · resists Wind · match Ice defensively"
    ],
    "bosses": [
      "Skoll"
    ],
    "summary": "Mitigate Ecliptic Bite and read Skoll’s storm inside/outside calls while avoiding Ball of Ice and Polar Roar.",
    "general": [
      "Ancient Glacier, Endless Frost, and Ball of Ice create persistent ice pressure; Hoarhound Halo adds another area to leave.",
      "Arcane Howl, Heavensward Howl, Polar Roar, and Mocking Howl deal AoE damage. The Storm Within and The Storm Without require opposite positioning, and Ecliptic Bite is a heavy hit."
    ],
    "roles": {
      "tank": [
        "Mitigate Ecliptic Bite and face frontal attacks away from the group; keep the NM clear of marked AoEs."
      ],
      "healer": [
        "Heal through Polar Roar and Arcane Howl and cleanse called status effects; prioritize tanks and players handling adds or markers."
      ],
      "dps": [
        "Avoid Ball of Ice, Hoarhound Halo, and the inactive storm area and follow reading The Storm Within versus The Storm Without before moving; maintain uptime between mechanics."
      ]
    },
    "tankFlags": [
      "Mitigation",
      "Positioning"
    ],
    "tags": [
      "Storm in/out",
      "Ice AoEs",
      "Pyros"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/Heavens'_Warg"
  },
  {
    "id": "pyros-penthesilea",
    "name": "Penthesilea",
    "expansion": "SB",
    "type": "field",
    "level": 70,
    "elementalLevel": 50,
    "partySize": null,
    "partyLabel": "Flexible · 1–144 players",
    "mode": "Notorious Monster",
    "roulette": "Field Operation · opt-in",
    "patch": "4.45",
    "region": "Pyros",
    "regionSync": "Lv. 70 · iLvl 300 · EL 35–50 · 180 min",
    "fate": "Lost Epic",
    "spawnMob": "Val Bloodglider",
    "spawnConditions": [
      "Penthesilea itself spawns only during Heat Waves. Val Bloodgliders are otherwise always present."
    ],
    "elementalNotes": [
      "Penthesilea: Fire · weak to Wind · resists Ice · match Fire defensively"
    ],
    "bosses": [
      "Penthesilea"
    ],
    "summary": "Avoid Dramatic Flare and Rain of Ire, and read Center of Convection before moving through Fire Flies.",
    "general": [
      "Dramatic Flare and Rain of Ire are major AoEs to heal and avoid; Tongues of Flame adds a frontal fire attack.",
      "Fire Flies, Center of Convection, Thrown Kiss, Burning Lover, and Ardent Caress combine targeted markers with heavy close-range pressure. Read the center marker before choosing a safe spot."
    ],
    "roles": {
      "tank": [
        "Mitigate Burning Lover and Ardent Caress and face frontal attacks away from the group; keep the NM clear of marked AoEs."
      ],
      "healer": [
        "Heal through Dramatic Flare and Rain of Ire and cleanse called status effects; prioritize tanks and players handling adds or markers."
      ],
      "dps": [
        "Avoid Fire Flies, Tongues of Flame, and Center of Convection and follow reading the center marker before moving through targeted fire; maintain uptime between mechanics."
      ]
    },
    "tankFlags": [
      "Mitigation",
      "Positioning"
    ],
    "tags": [
      "Fire AoEs",
      "Center mechanic",
      "Pyros"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/Lost_Epic"
  },
  {
    "id": "hydatos-khalamari",
    "name": "Khalamari",
    "expansion": "SB",
    "type": "field",
    "level": 70,
    "elementalLevel": 50,
    "partySize": null,
    "partyLabel": "Flexible · 1–144 players",
    "mode": "Notorious Monster",
    "roulette": "Field Operation · opt-in",
    "patch": "4.55",
    "region": "Hydatos",
    "regionSync": "Lv. 70 · iLvl 300 · EL 50–60 · 180 min",
    "fate": "I Ink, Therefore I Am",
    "spawnMob": "Level 55 Xzomit",
    "spawnConditions": [],
    "elementalNotes": [
      "Khalamari: Water · weak to Lightning · resists Earth · match Water defensively"
    ],
    "bosses": [
      "Khalamari"
    ],
    "summary": "Read Waterga III and Mantle Drill, avoid their AoEs, and mitigate Khalamari’s heavy hits.",
    "general": [
      "Waterga III and Mantle Drill are the named AoE attacks; use their cast bars and ground indicators to reposition before impact.",
      "Keep called AoEs from overlapping and watch for heavy single-target pressure between casts."
    ],
    "roles": {
      "tank": [
        "Mitigate heavy single-target hits and face frontal attacks away from the group; keep called AoEs clear of allies."
      ],
      "healer": [
        "Heal through Waterga III and Mantle Drill and prioritize players caught by overlapping AoEs."
      ],
      "dps": [
        "Move out of called Waterga III and Mantle Drill areas and maintain uptime between casts."
      ]
    },
    "tankFlags": [
      "Mitigation",
      "Positioning"
    ],
    "tags": [
      "Water AoEs",
      "Positioning",
      "Hydatos"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/I_Ink,_Therefore_I_Am"
  },
  {
    "id": "hydatos-stegodon",
    "name": "Stegodon",
    "expansion": "SB",
    "type": "field",
    "level": 70,
    "elementalLevel": 51,
    "partySize": null,
    "partyLabel": "Flexible · 1–144 players",
    "mode": "Notorious Monster",
    "roulette": "Field Operation · opt-in",
    "patch": "4.55",
    "region": "Hydatos",
    "regionSync": "Lv. 70 · iLvl 300 · EL 50–60 · 180 min",
    "fate": "From Tusk till Dawn",
    "spawnMob": "Level 56 Hydatos Primelephas",
    "spawnConditions": [],
    "elementalNotes": [
      "Stegodon: Earth · weak to Water · resists Lightning · match Earth defensively"
    ],
    "bosses": [
      "Stegodon"
    ],
    "summary": "Move out of Siphon before Trunk Butt and avoid Tusk Charge, Rear, and frontal cones.",
    "general": [
      "Siphon is a long frontal cone that drags caught players into melee, then Trunk Butt deals extreme damage in a short frontal cone; leave Siphon’s path immediately.",
      "Tusk Charge targets a random player’s current location with knockback; Trunk Tawse is a front cone, Rock of Ages a targeted circle, and Rear a large circle around Stegodon."
    ],
    "roles": {
      "tank": [
        "Mitigate Trunk Butt and other heavy frontal hits; keep Siphon and Trunk Tawse pointed away from the group."
      ],
      "healer": [
        "Heal through Rear and Rock of Ages and top players hit by Siphon and Trunk Butt."
      ],
      "dps": [
        "Move out of Siphon before Trunk Butt, sidestep Tusk Charge, and avoid Rear and the frontal cones."
      ]
    },
    "tankFlags": [
      "Mitigation",
      "Positioning"
    ],
    "tags": [
      "Siphon combo",
      "Charge",
      "Hydatos"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/From_Tusk_till_Dawn"
  },
  {
    "id": "hydatos-molech",
    "name": "Molech",
    "expansion": "SB",
    "type": "field",
    "level": 70,
    "elementalLevel": 52,
    "partySize": null,
    "partyLabel": "Flexible · 1–144 players",
    "mode": "Notorious Monster",
    "roulette": "Field Operation · opt-in",
    "patch": "4.55",
    "region": "Hydatos",
    "regionSync": "Lv. 70 · iLvl 300 · EL 50–60 · 180 min",
    "fate": "Bullheaded Berserker",
    "spawnMob": "Level 57 Val Nullchu",
    "spawnConditions": [],
    "elementalNotes": [
      "Molech: Ice · weak to Fire · resists Wind · match Ice defensively"
    ],
    "bosses": [
      "Molech"
    ],
    "summary": "Control the Adulator adds and mitigate 111-tonze Swing before Down for the Count enables 1111-tonze Swing.",
    "general": [
      "Three Adulators use 11-tonze Swipe. Order to Assault makes them charge in lines with Zoom In; Order to Stand Fast makes them use circular 111-tonze Swing. Both inflict Down for the Count.",
      "Molech uses 111-tonze Swing around itself; 1111-tonze Swing is a much larger, likely lethal AoE used after someone has Down for the Count, preceded by moving to the downed player."
    ],
    "roles": {
      "tank": [
        "Mitigate 111-tonze and 1111-tonze Swing and position away from players with Down for the Count."
      ],
      "healer": [
        "Top the party before the large Swings and prioritize players about to be targeted while Down for the Count."
      ],
      "dps": [
        "Avoid the Adulators’ charge lines and circles, then move out of 1111-tonze Swing immediately."
      ]
    },
    "tankFlags": [
      "Mitigation",
      "Positioning"
    ],
    "tags": [
      "Add orders",
      "Down for the Count",
      "Hydatos"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/Bullheaded_Berserker"
  },
  {
    "id": "hydatos-piasa",
    "name": "Piasa",
    "expansion": "SB",
    "type": "field",
    "level": 70,
    "elementalLevel": 53,
    "partySize": null,
    "partyLabel": "Flexible · 1–144 players",
    "mode": "Notorious Monster",
    "roulette": "Field Operation · opt-in",
    "patch": "4.55",
    "region": "Hydatos",
    "regionSync": "Lv. 70 · iLvl 300 · EL 50–60 · 180 min",
    "fate": "Mad, Bad, and Fabulous to Know",
    "spawnMob": "Level 58 Vivid Gastornis",
    "spawnConditions": [],
    "elementalNotes": [
      "Piasa: Wind · weak to Ice · resists Fire · match Wind defensively"
    ],
    "bosses": [
      "Piasa"
    ],
    "summary": "Avoid Feathercut and Wingbeat, and do not detonate Molt’s feathery orbs near the group.",
    "general": [
      "Feathercut is a short line and Wingbeat a short cone; Wind Unbound is unavoidable medium AoE damage.",
      "Molt creates four feathery orbs. Hitting one with Feathercut or Wingbeat causes a large-radius Sleep explosion, so check your position before using those attacks near an orb."
    ],
    "roles": {
      "tank": [
        "Mitigate close-range hits and keep Feathercut and Wingbeat pointed away from allies."
      ],
      "healer": [
        "Heal through Wind Unbound and prioritize anyone caught in Molt’s Sleep explosion."
      ],
      "dps": [
        "Avoid the line and cone, and do not strike Molt orbs with Feathercut or Wingbeat near the group."
      ]
    },
    "tankFlags": [
      "Mitigation",
      "Positioning"
    ],
    "tags": [
      "Molt orbs",
      "Sleep",
      "Hydatos"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/Mad,_Bad,_and_Fabulous_to_Know"
  },
  {
    "id": "hydatos-frostmane",
    "name": "Frostmane",
    "expansion": "SB",
    "type": "field",
    "level": 70,
    "elementalLevel": 54,
    "partySize": null,
    "partyLabel": "Flexible · 1–144 players",
    "mode": "Notorious Monster",
    "roulette": "Field Operation · opt-in",
    "patch": "4.55",
    "region": "Hydatos",
    "regionSync": "Lv. 70 · iLvl 300 · EL 50–60 · 180 min",
    "fate": "Fearful Symmetry",
    "spawnMob": "Level 59 Northern Tiger",
    "spawnConditions": [],
    "elementalNotes": [
      "Frostmane: Fire · weak to Wind · resists Ice · match Fire defensively"
    ],
    "bosses": [
      "Frostmane"
    ],
    "summary": "Read Build Up: enlarged Frostmane hits harder, loses some telegraphs, and gains a Dispelable Damage Up.",
    "general": [
      "Tail Swing and Tail Smash become Heavy variants; Ripper Claw becomes Big Ripper Claw; Head Down becomes Brutal Beast Charge. Build Up increases size, damage, and AoE ranges.",
      "Tail Swing is circular, Tail Smash a rear cone, Ripper Claw a front cone, Head Down a charge line, and Stool Pelt a targeted circle. Watch cast names because the tail-lift animation is ambiguous."
    ],
    "roles": {
      "tank": [
        "Mitigate the enlarged cleaves and charge, and preserve a safe route between frontal and rear attacks."
      ],
      "healer": [
        "Heal through the Heavy variants and coordinate Dispel for Build Up’s recurring Damage Up."
      ],
      "dps": [
        "Read each cast name, dodge the charge line and cones, and coordinate Dispel rather than relying only on orange markers."
      ]
    },
    "tankFlags": [
      "Mitigation",
      "Positioning"
    ],
    "tags": [
      "Build Up",
      "Dispel",
      "Hydatos"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/Fearful_Symmetry"
  },
  {
    "id": "hydatos-daphne",
    "name": "Daphne",
    "expansion": "SB",
    "type": "field",
    "level": 70,
    "elementalLevel": 55,
    "partySize": null,
    "partyLabel": "Flexible · 1–144 players",
    "mode": "Notorious Monster",
    "roulette": "Field Operation · opt-in",
    "patch": "4.55",
    "region": "Hydatos",
    "regionSync": "Lv. 70 · iLvl 300 · EL 50–60 · 180 min",
    "fate": "Crawling Chaos",
    "spawnMob": "Level 60 Dark Void Monk",
    "spawnConditions": [],
    "elementalNotes": [
      "Daphne: Water · weak to Lightning · resists Earth · match Water defensively"
    ],
    "bosses": [
      "Daphne"
    ],
    "summary": "Avoid Chilling Glare, Spellwind, and Roiling Reach while managing Daphne’s Hysteria and single-target pressure.",
    "general": [
      "Chilling Glare, Spellwind, and Roiling Reach are AoE attacks; read their indicators and avoid overlapping safe routes.",
      "Netherwater and Tentacle add single-target pressure. Hysteria removes free control of actions, so avoid stacking additional mechanics on affected players."
    ],
    "roles": {
      "tank": [
        "Mitigate heavy single-target hits and keep frontal pressure away from the group."
      ],
      "healer": [
        "Heal through Chilling Glare, Spellwind, and Roiling Reach; prioritize players affected by Hysteria or Vulnerability Up."
      ],
      "dps": [
        "Avoid the named AoEs and maintain uptime between Netherwater and Tentacle casts."
      ]
    },
    "tankFlags": [
      "Mitigation",
      "Positioning"
    ],
    "tags": [
      "Hysteria",
      "AoE positioning",
      "Hydatos"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/Crawling_Chaos"
  },
  {
    "id": "hydatos-king-goldemar",
    "name": "King Goldemar",
    "expansion": "SB",
    "type": "field",
    "level": 70,
    "elementalLevel": 56,
    "partySize": null,
    "partyLabel": "Flexible · 1–144 players",
    "mode": "Notorious Monster",
    "roulette": "Field Operation · opt-in",
    "patch": "4.55",
    "region": "Hydatos",
    "regionSync": "Lv. 70 · iLvl 300 · EL 50–60 · 180 min",
    "fate": "Duty-free",
    "spawnMob": "Level 61 Hydatos Wraith",
    "spawnConditions": [
      "Only level 61 Hydatos Wraiths count; level 60 Wraiths cannot spawn King Goldemar.",
      "Level 61 Hydatos Wraiths spawn only at Night (18:00–06:00 Eorzea time); eight are scattered north of the FATE, so split up to find them."
    ],
    "elementalNotes": [
      "King Goldemar: Lightning · weak to Earth · resists Water · match Lightning defensively"
    ],
    "bosses": [
      "King Goldemar"
    ],
    "summary": "Spawn only with level-61 Wraiths at Night; avoid Thundris Shriek, Dunur Strike, and Hellclap.",
    "general": [
      "Thundris Shriek, Dunur Strike, and Hellclap are AoE attacks; read the active Dunur Strike variation and move out of called areas.",
      "Necromancy adds single-target pressure. Mitigate heavy hits and heal through the lightning AoEs rather than standing in overlapping casts."
    ],
    "roles": {
      "tank": [
        "Mitigate heavy single-target hits and keep the boss clear of the party’s AoE safe routes."
      ],
      "healer": [
        "Heal through Thundris Shriek, Dunur Strike, and Hellclap and prioritize targets under Necromancy pressure."
      ],
      "dps": [
        "Read the Dunur Strike variation and move out of all three named AoEs without overlapping them."
      ]
    },
    "tankFlags": [
      "Mitigation",
      "Positioning"
    ],
    "tags": [
      "Night spawn",
      "Lightning AoEs",
      "Hydatos"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/Duty-free"
  },
  {
    "id": "hydatos-leuke",
    "name": "Leuke",
    "expansion": "SB",
    "type": "field",
    "level": 70,
    "elementalLevel": 57,
    "partySize": null,
    "partyLabel": "Flexible · 1–144 players",
    "mode": "Notorious Monster",
    "roulette": "Field Operation · opt-in",
    "patch": "4.55",
    "region": "Hydatos",
    "regionSync": "Lv. 70 · iLvl 300 · EL 50–60 · 180 min",
    "fate": "Leukewarm Reception",
    "spawnMob": "Level 62 Tigerhawk",
    "spawnConditions": [],
    "elementalNotes": [
      "Leuke: Earth · weak to Water · resists Lightning · match Earth defensively"
    ],
    "bosses": [
      "Leuke"
    ],
    "summary": "Read Fermata and Nectar Refill variations and mitigate Leuke’s single-target attacks.",
    "general": [
      "Fermata and Nectar Refill have AoE variations; use the active cast and indicator rather than assuming one fixed shape.",
      "Sweet Nectar, Mean Thrash, Shockwave, and Dissever add single-target pressure. Keep the group healthy through Vulnerability Up and avoid overlapping AoEs."
    ],
    "roles": {
      "tank": [
        "Mitigate Dissever, Mean Thrash, and other heavy single-target hits while preserving space for AoE movement."
      ],
      "healer": [
        "Heal through Fermata and Nectar Refill and prioritize players under heavy single-target pressure or Vulnerability Up."
      ],
      "dps": [
        "Read the active Fermata and Nectar Refill variation and move out of their marked areas."
      ]
    },
    "tankFlags": [
      "Mitigation",
      "Positioning"
    ],
    "tags": [
      "Cast variations",
      "Single-target pressure",
      "Hydatos"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/Leukewarm_Reception"
  },
  {
    "id": "hydatos-barong",
    "name": "Barong",
    "expansion": "SB",
    "type": "field",
    "level": 70,
    "elementalLevel": 58,
    "partySize": null,
    "partyLabel": "Flexible · 1–144 players",
    "mode": "Notorious Monster",
    "roulette": "Field Operation · opt-in",
    "patch": "4.55",
    "region": "Hydatos",
    "regionSync": "Lv. 70 · iLvl 300 · EL 50–60 · 180 min",
    "fate": "Robber Barong",
    "spawnMob": "Level 63 Laboratory Lion",
    "spawnConditions": [],
    "elementalNotes": [
      "Barong: Fire · weak to Wind · resists Ice · match Fire defensively"
    ],
    "bosses": [
      "Barong"
    ],
    "summary": "Avoid Barong’s fire AoEs, respect Blaze Spikes, and cleanse Burns.",
    "general": [
      "Firespit, Encinder, Lava Dome, and Pyroclastic Surge are AoE attacks; Magma Chamber and Volcanic Glow have variations, so read the active cast and marker.",
      "Blaze Spikes damages attackers for 60 seconds. Burns is a fire damage-over-time effect; pause attacks when the raid calls for it and cleanse Burns when safe."
    ],
    "roles": {
      "tank": [
        "Mitigate heavy single-target hits and pause attacks during Blaze Spikes when assigned."
      ],
      "healer": [
        "Heal through the fire AoEs and cleanse Burns when safe; coordinate attack pauses for Blaze Spikes."
      ],
      "dps": [
        "Read the fire AoE variations and pause attacks during Blaze Spikes instead of taking reflect damage."
      ]
    },
    "tankFlags": [
      "Mitigation",
      "Positioning"
    ],
    "tags": [
      "Blaze Spikes",
      "Burns",
      "Hydatos"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/Robber_Barong"
  },
  {
    "id": "hydatos-ceto",
    "name": "Ceto",
    "expansion": "SB",
    "type": "field",
    "level": 70,
    "elementalLevel": 59,
    "partySize": null,
    "partyLabel": "Flexible · 1–144 players",
    "mode": "Notorious Monster",
    "roulette": "Field Operation · opt-in",
    "patch": "4.55",
    "region": "Hydatos",
    "regionSync": "Lv. 70 · iLvl 300 · EL 50–60 · 180 min",
    "fate": "Stone-cold Killer",
    "spawnMob": "Level 64 Hydatos Delphine",
    "spawnConditions": [],
    "elementalNotes": [
      "Ceto: Water · weak to Lightning · resists Earth · match Water defensively"
    ],
    "bosses": [
      "Ceto"
    ],
    "summary": "Track the rotating Lifeless Slaves, look away from every Petrifaction, and prevent Abyssal Reaper deaths.",
    "general": [
      "Three untargetable Lifeless Slaves rotate 90° around Ceto and cast Petrifaction alongside her. Look away from all gaze indicators; Petrification increases damage taken and enables lethal Abyssal Reaper.",
      "Sickle Strike is a light tankbuster. Faithless Guard uses Circle of Flames, Tail Slap, and Circle Blade; its Petrattraction draws players in before more gazes, so use Arm’s Length or Surecast when called."
    ],
    "roles": {
      "tank": [
        "Mitigate Sickle Strike and Abyssal Reaper, track the rotating slaves, and keep clear of Faithless Guard."
      ],
      "healer": [
        "Prioritize anyone petrified before Abyssal Reaper and heal through Faithless Guard’s AoEs."
      ],
      "dps": [
        "Look away from every gaze, avoid Faithless Guard’s circles and cone, and use Arm’s Length or Surecast for Petrattraction."
      ]
    },
    "tankFlags": [
      "Gaze",
      "Mitigation"
    ],
    "tags": [
      "Gaze",
      "Petrification",
      "Hydatos"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/Stone-cold_Killer"
  },
  {
    "id": "hydatos-ovni",
    "name": "Ovni",
    "expansion": "SB",
    "type": "field",
    "level": 70,
    "elementalLevel": 60,
    "partySize": null,
    "partyLabel": "Flexible · 1–144 players",
    "mode": "Notorious Monster",
    "roulette": "Field Operation · opt-in",
    "patch": "4.55",
    "region": "Hydatos",
    "regionSync": "Lv. 70 · iLvl 300 · EL 50–60 · 180 min",
    "fate": "I Don't Want to Believe",
    "spawnMob": "Timed overworld event",
    "spawnConditions": [
      "Spawns during Umbral Turbulence with a notification, usually every 20–30 minutes.",
      "Cannot spawn while players are inside Baldesion Arsenal or while the instance is locked, except the first spawn in a new instance.",
      "Earn Gold at EL 60 to receive 10-minute Aetherically Primed; 48 Aetherial Nodes appear 3 minutes later for Baldesion Arsenal entry."
    ],
    "elementalNotes": [
      "Ovni: Ice · weak to Fire · resists Wind · match Ice defensively"
    ],
    "bosses": [
      "Ovni"
    ],
    "summary": "Dispel Fluorescence, move far from Ion Shower’s target, and read Pull of the Void into close or donut AoEs.",
    "general": [
      "Pull of the Void drags players inward before Concussive Oscillation (close circle) or Megastorm (outer ring with the center safe). Arm’s Length or Surecast can prevent the pull.",
      "Fluorescence stacks a drastic Damage Up and requires Dispel L. Ion Shower stuns a marked player, then three huge untelegraphed circles target their area; everyone else must move far away.",
      "Rock Hard is a targeted circle, Torrential Torment a long cone with Heavy, and Vitriolic Barrage unavoidable moderate raid damage."
    ],
    "roles": {
      "tank": [
        "Mitigate close-range hits and use Arm’s Length or Surecast for Pull of the Void when assigned."
      ],
      "healer": [
        "Heal through Vitriolic Barrage and Megastorm, cleanse Windburn and Heavy when called, and prioritize the Ion Shower target."
      ],
      "dps": [
        "Dispel Fluorescence when assigned, move far from the Ion Shower target, and react quickly to Pull of the Void’s follow-up."
      ]
    },
    "tankFlags": [
      "Dispel L",
      "Positioning"
    ],
    "tags": [
      "Dispel L",
      "Ion Shower",
      "Hydatos"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/I_Don't_Want_to_Believe",
    "spawnRules": [
      "Requires at least 8 players at EL 60 with Baldesion Arsenal unlocked in the same Hydatos instance.",
      "No spawn-mob kills or standard 2-hour NM cooldown: respawn is 20 minutes after a timeout or raid exit, and 30 minutes after a completed Ovni."
    ],
    "spawnLabel": "Format"
  },
  {
    "id": "hydatos-provenance-watcher",
    "name": "Provenance Watcher",
    "expansion": "SB",
    "type": "field",
    "level": 70,
    "elementalLevel": 60,
    "partySize": null,
    "partyLabel": "Flexible · 1–144 players",
    "mode": "Notorious Monster",
    "roulette": "Field Operation · opt-in",
    "patch": "4.55",
    "region": "Hydatos",
    "regionSync": "Lv. 70 · iLvl 300 · EL 50–60 · 180 min",
    "fate": "Crystalline Provenance",
    "spawnMob": "Level 65 Crystal Claw",
    "spawnConditions": [],
    "elementalNotes": [
      "Initial form: Fire · weak to Wind · resists Ice · match Fire defensively",
      "After Reforge: Ice · weak to Fire · resists Wind · match Ice defensively. Switch both offensive and defensive attunement when the element changes."
    ],
    "bosses": [
      "Provenance Watcher"
    ],
    "summary": "Mitigate The Scarlet Price and switch from Fire to Ice attunement when Reforge changes the boss.",
    "general": [
      "The Scarlet Price is a small unavoidable tankbuster; The Scarlet Whisper is a short cone, Diffractive Break unavoidable raid damage, Hot Tail two line AoEs, and Akh Morn a four-hit stack marker.",
      "Reforge changes Provenance Watcher to Ice for the rest of the FATE. Cauterize sends three copies across the arena in lines; Touchdown follows with raid damage, six icicle circles, then line AoEs.",
      "Ice and Levin combines an outer ring (get close) with targeted circles; Ice and Wind combines persistent tornadoes with icicle circles and lines."
    ],
    "roles": {
      "tank": [
        "Mitigate The Scarlet Price, share Akh Morn when targeted, and move out of Cauterize’s charge lines."
      ],
      "healer": [
        "Heal through Diffractive Break, Touchdown, and the icicle sequences; prioritize players sharing Akh Morn."
      ],
      "dps": [
        "Stack Akh Morn, dodge Hot Tail and Cauterize, get close for Ice and Levin, avoid tornadoes and icicle lines, and switch attunement after Reforge."
      ]
    },
    "tankFlags": [
      "Mitigation",
      "Element shift"
    ],
    "tags": [
      "Element transformation",
      "Cauterize",
      "Hydatos"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/Crystalline_Provenance"
  },
  {
    "id": "baldesion-art-owain",
    "name": "Art & Owain",
    "expansion": "SB",
    "type": "field",
    "level": 70,
    "elementalLevel": 60,
    "partySize": null,
    "partyLabel": "Up to 56 players · HP scales from 24",
    "mode": "High-end raid boss",
    "roulette": "Field Operation · opt-in",
    "patch": "4.55",
    "region": "Baldesion Arsenal",
    "regionSync": "Lv. 70 · iLvl 300 · EL 60 · 25 min + extensions",
    "fate": "West and east Basement containment units",
    "spawnMob": "Raid boss encounter",
    "spawnConditions": [
      "Enter through Aetherial Nodes after a Gold-rated Ovni. Clear the west and east Basement packs to spawn Art and Owain in separate arenas."
    ],
    "elementalNotes": [
      "Art: Earth · weak to Water · resists Lightning · match Earth defensively",
      "Owain · Fire form: Fire · weak to Wind · resists Ice · match Fire defensively",
      "Owain · Ice form: Ice · weak to Fire · resists Wind · match Ice defensively",
      "Elemental Shift can switch Owain between Fire and Ice; read the orb color and change attunement with the raid call."
    ],
    "bosses": [
      "Art",
      "Owain"
    ],
    "summary": "Engage the twins together, mitigate Thricecull, and dodge both the original spear AoEs and their repeats.",
    "general": [
      "Art (west) and Owain (east) must be engaged together; if only one is pulled, the other teleports in and enrages. Both remain at 1 HP until both are defeated.",
      "Art: mitigate Thricecull; dodge Legendcarver point-blank and Legendspinner donut AoEs, then move again for the spear repeats. Stack Spiritcall markers, move away from Gravity Ball, and do not move while the floor is black during Legendary Geas.",
      "Owain: mitigate Thricecull; during Elemental Magicks stand at an opposite-element spear. Stack marked players, and look at tethered Hands while approaching carefully to remove their Damage Resistance before killing them."
    ],
    "roles": {
      "tank": [
        "Mitigate Thricecull on both twins, position for the spear AoEs, and allow time to establish enmity before heavy damage."
      ],
      "healer": [
        "Heal through Acallam na Senorach and the spear mechanics; keep both tanks topped and cleanse called movement debuffs."
      ],
      "dps": [
        "Avoid original and spear-repeated AoEs, stack Spiritcall markers, move mobile markers away, and follow Owain’s element calls."
      ]
    },
    "tankFlags": [
      "Mitigation",
      "Dual bosses"
    ],
    "tags": [
      "Twin bosses",
      "Element shift",
      "Baldesion Arsenal"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/The_Baldesion_Arsenal",
    "spawnRules": [
      "Requires EL 60, the completed Hydatos storyline, and Baldesion Arsenal unlocked at the Expedition Scholar.",
      "Follow the raid leader’s Logos Action assignments. Standard raises are restricted inside; keep Spirit of the Remembered active. HP scales from 24 players, up to 56."
    ],
    "spawnLabel": "Format",
    "fateLabel": "Location",
    "elementalHint": "Use the raid leader’s Logos Action and magia assignments; switch attunement when the enemy’s current element changes.",
    "challenge": true
  },
  {
    "id": "baldesion-raiden",
    "name": "Raiden",
    "expansion": "SB",
    "type": "field",
    "level": 70,
    "elementalLevel": 60,
    "partySize": null,
    "partyLabel": "Up to 56 players · HP scales from 24",
    "mode": "High-end raid boss",
    "roulette": "Field Operation · opt-in",
    "patch": "4.55",
    "region": "Baldesion Arsenal",
    "regionSync": "Lv. 70 · iLvl 300 · EL 60 · 25 min + extensions",
    "fate": "Shin-Zantetsuken Containment Unit",
    "spawnMob": "Raid boss encounter",
    "spawnConditions": [
      "After Art & Owain, cross the Belly and its trapped corridors to reach the second boss."
    ],
    "elementalNotes": [
      "Raiden: Lightning · weak to Earth · resists Water · match Lightning defensively"
    ],
    "bosses": [
      "Raiden"
    ],
    "summary": "Respect Raiden’s arena-edge and half-room cleaves, and kill every spectral sword before Ultimate Zantetsuken.",
    "general": [
      "Shingan is a light tankbuster; Spirits of the Fallen and Levinwhorl deal raid damage. Thundercall electrifies the outer edge for the rest of the fight.",
      "Move away for Ame-no-Sakahoko, get inside the hitbox for Whirling Zantetsuken, and leave the front for For Honor. For Lateral Zantetsuken, dodge the targeted circles first, then move to the safe half.",
      "Lancing Bolt creates spectral swords that must all die before Ultimate Zantetsuken. During Cloud to Ground, move behind traveling exaflares; break Bitter Barbs chains while continuing to dodge."
    ],
    "roles": {
      "tank": [
        "Mitigate Shingan and position Raiden with space for his backflip and half-room charges."
      ],
      "healer": [
        "Heal through Spirits of the Fallen and Levinwhorl and keep players topped while they break chains and dodge exaflares."
      ],
      "dps": [
        "Kill every spectral sword, move behind traveling exaflares, break Bitter Barbs chains, and read each sword animation before moving."
      ]
    },
    "tankFlags": [
      "Mitigation",
      "Positioning"
    ],
    "tags": [
      "Line AoEs",
      "Add check",
      "Baldesion Arsenal"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/The_Baldesion_Arsenal",
    "spawnRules": [
      "Requires EL 60, the completed Hydatos storyline, and Baldesion Arsenal unlocked at the Expedition Scholar.",
      "Follow the raid leader’s Logos Action assignments. Standard raises are restricted inside; keep Spirit of the Remembered active. HP scales from 24 players, up to 56."
    ],
    "spawnLabel": "Format",
    "fateLabel": "Location",
    "elementalHint": "Use the raid leader’s Logos Action and magia assignments; switch attunement when the enemy’s current element changes.",
    "challenge": true
  },
  {
    "id": "baldesion-tristitia",
    "name": "Tristitia — Expedition Support",
    "expansion": "SB",
    "type": "field",
    "level": 70,
    "elementalLevel": 60,
    "partySize": null,
    "partyLabel": "Flexible · 1–144 players",
    "mode": "Support Notorious Monster",
    "roulette": "Field Operation · opt-in",
    "patch": "4.55",
    "region": "Baldesion Arsenal",
    "regionSync": "Lv. 70 · iLvl 300 · EL 60 · 15 min support FATE",
    "fate": "The Baldesion Arsenal: Expedition Support",
    "spawnMob": "Manual support event",
    "spawnConditions": [
      "Players inside Baldesion Arsenal use Perception L to find the hidden portal; six teams then press the Astral Tier buttons to manually spawn this FATE.",
      "The support group outside fights three Phuabo, five Phuabo, then Tristitia. Gold-rated EL 60 participants receive Aetherically Primed."
    ],
    "elementalNotes": [
      "Tristitia: Wind · weak to Ice · resists Fire · match Wind defensively",
      "All Phuabo and Tristitia are Wind; Feint L reduces their evasion."
    ],
    "bosses": [
      "Tristitia"
    ],
    "summary": "Dispel Mighty Strikes and Shock Spikes, read Dualcast’s untelegraphed follow-up, and complete the support FATE to weaken Absolute Virtue.",
    "general": [
      "The three waves are three Phuabo, five Phuabo, then Tristitia. Dispel L is required for Mighty Strikes and Shock Spikes; Feint L helps against Wind evasion.",
      "Spine Lash is a frontal cone and Tristitia’s version is untelegraphed. Move out of Aeroga IV, get inside Tornado II, and remember Dualcast follows the next spell with its opposite and no telegraph.",
      "Meteor is heavy unavoidable damage and is likely lethal with Mighty Strikes. Completion removes Absolute Virtue’s True Virtue buff and opens 8 support portals."
    ],
    "roles": {
      "tank": [
        "Mitigate Spine Lash and Meteor, face frontal attacks away, and coordinate Dispel L for dangerous self-buffs."
      ],
      "healer": [
        "Heal through Aeroga IV, Tornado II, and Meteor; prioritize tanks during Mighty Strikes and dispel called buffs."
      ],
      "dps": [
        "Use Feint L when assigned, dispel Mighty Strikes and Shock Spikes, and react to Dualcast without waiting for a second cast bar."
      ]
    },
    "tankFlags": [
      "Dispel L",
      "Positioning"
    ],
    "tags": [
      "Dispel L",
      "Dualcast",
      "Baldesion Arsenal"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/The_Baldesion_Arsenal%3A_Expedition_Support",
    "spawnRules": [
      "Support players fight in Hydatos; players inside Baldesion Arsenal have separate resurrection restrictions.",
      "Completion removes Absolute Virtue’s True Virtue buff and opens 8 support portals for reinforcements."
    ],
    "spawnLabel": "Format",
    "elementalHint": "Use the raid leader’s Logos Action and magia assignments; switch attunement when the enemy’s current element changes.",
    "challenge": true
  },
  {
    "id": "baldesion-absolute-virtue",
    "name": "Absolute Virtue",
    "expansion": "SB",
    "type": "field",
    "level": 70,
    "elementalLevel": 60,
    "partySize": null,
    "partyLabel": "Up to 56 players · HP scales from 24",
    "mode": "High-end raid boss",
    "roulette": "Field Operation · opt-in",
    "patch": "4.55",
    "region": "Baldesion Arsenal",
    "regionSync": "Lv. 70 · iLvl 300 · EL 60 · 25 min + extensions",
    "fate": "Lance of Virtue Containment Unit",
    "spawnMob": "Raid boss encounter",
    "spawnConditions": [
      "After Raiden, find the hidden portal and complete Expedition Support to remove True Virtue before pulling Absolute Virtue."
    ],
    "elementalNotes": [
      "Absolute Virtue: Wind · weak to Ice · resists Fire · match Wind defensively",
      "Aern’s Wynav adds: Lightning · weak to Earth · resists Water · match Lightning defensively"
    ],
    "bosses": [
      "Absolute Virtue"
    ],
    "summary": "Complete Expedition Support first, then read Eidos Light/Dark colors and kill the Lightning wyvern adds.",
    "general": [
      "Expedition Support is mandatory: True Virtue makes Absolute Virtue impossible to defeat. Use Feint L for Wind evasion; Auroral Wind is a tankbuster and Meteor is raid-wide damage.",
      "For Eidos, avoid same-color Hostile Aspect pools, stand in the opposite-color half for Impact Stream, and pop Turbulent Aether orbs inside an opposite-color circle.",
      "Move away from Explosive Impulse proximity markers and read each clone’s color. Kill both Lightning Aern’s Wynav adds before Explosion; otherwise Meteor eventually enrages the raid."
    ],
    "roles": {
      "tank": [
        "Mitigate Auroral Wind, keep the boss centered for Medusa Javelin, and pick up both Aern’s Wynav adds."
      ],
      "healer": [
        "Heal through Meteor and the Impact Stream sequences and keep tanks topped during Auroral Wind and add pressure."
      ],
      "dps": [
        "Use Feint L when assigned, read every Light/Dark callout, and burn both Lightning wyverns before Explosion."
      ]
    },
    "tankFlags": [
      "Mitigation",
      "Light / Dark"
    ],
    "tags": [
      "Light / Dark",
      "Add check",
      "Baldesion Arsenal"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/The_Baldesion_Arsenal",
    "spawnRules": [
      "Requires EL 60, the completed Hydatos storyline, and Baldesion Arsenal unlocked at the Expedition Scholar.",
      "Follow the raid leader’s Logos Action assignments. Standard raises are restricted inside; keep Spirit of the Remembered active. HP scales from 24 players, up to 56."
    ],
    "spawnLabel": "Format",
    "fateLabel": "Location",
    "elementalHint": "Use the raid leader’s Logos Action and magia assignments; switch attunement when the enemy’s current element changes.",
    "challenge": true
  },
  {
    "id": "baldesion-proto-ozma",
    "name": "Proto Ozma",
    "expansion": "SB",
    "type": "field",
    "level": 70,
    "elementalLevel": 60,
    "partySize": null,
    "partyLabel": "Up to 56 players · HP scales from 24",
    "mode": "High-end raid boss",
    "roulette": "Field Operation · opt-in",
    "patch": "4.55",
    "region": "Baldesion Arsenal",
    "regionSync": "Lv. 70 · iLvl 300 · EL 60 · 25 min + extensions",
    "fate": "Proto Ozma Containment Unit",
    "spawnMob": "Raid boss encounter",
    "spawnConditions": [
      "After Absolute Virtue, cross the Loft; stun or sleep Arsenal Strixes before they dispel Spirit of the Remembered."
    ],
    "elementalNotes": [
      "Proto Ozma: Lightning · weak to Earth · resists Water · match Lightning defensively",
      "Arsenal Urolith adds: Lightning · weak to Earth · resists Water · match Lightning defensively"
    ],
    "bosses": [
      "Proto Ozma"
    ],
    "summary": "Assign three platforms, watch Ozmashades before Ozma itself, and react to each Sphere, Star, Pyramid, and Cube form.",
    "general": [
      "Use three platforms and three main tanks. Ozmashades execute their form mechanics first, then Ozma; follow the raid’s calls rather than reacting to only one transformation.",
      "Sphere Black Hole requires at least one player on every one of the 6 panels and everyone on a panel. Star Mourning Star moves away; Pyramid Execration uses the side walkways and Feint L; Cube Flare Star moves close while avoiding tank line cleaves.",
      "Position for Shooting Star knockback and stop all actions when Acceleration Bomb reaches zero. Place meteors as called, kill Arsenal Uroliths, and keep main tanks out of Magic Vulnerability Up stacks."
    ],
    "roles": {
      "tank": [
        "Hold one platform each, mitigate heavy auto-attacks, move line cleaves and orbs as assigned, and avoid Magic Vulnerability Up stacks."
      ],
      "healer": [
        "Keep all three tanks topped, cleanse Pyramid Bleed when safe, and coordinate platform healing through stacked AoEs and Meteor."
      ],
      "dps": [
        "Read Ozmashade then Ozma forms, occupy Black Hole panels, place meteors as called, kill Uroliths, and stop moving for Acceleration Bomb."
      ]
    },
    "tankFlags": [
      "Positioning",
      "Platform assignments"
    ],
    "tags": [
      "Form shifts",
      "Platform mechanics",
      "Baldesion Arsenal"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/The_Baldesion_Arsenal",
    "spawnRules": [
      "Requires EL 60, the completed Hydatos storyline, and Baldesion Arsenal unlocked at the Expedition Scholar.",
      "Follow the raid leader’s Logos Action assignments. Standard raises are restricted inside; keep Spirit of the Remembered active. HP scales from 24 players, up to 56."
    ],
    "spawnLabel": "Format",
    "fateLabel": "Location",
    "elementalHint": "Use the raid leader’s Logos Action and magia assignments; switch attunement when the enemy’s current element changes.",
    "challenge": true
  }
];

if (typeof module !== "undefined" && module.exports) {
  module.exports = SB_FIELD_OPERATIONS;
}
