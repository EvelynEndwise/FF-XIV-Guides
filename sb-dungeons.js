const SB_DUNGEONS = [
  {
    "id": "the-sirensong-sea",
    "name": "The Sirensong Sea",
    "expansion": "SB",
    "type": "dungeon",
    "level": 61,
    "partySize": 4,
    "mode": "Normal",
    "roulette": "Leveling",
    "patch": "4.0",
    "bosses": [
      "Lugat",
      "The Governor",
      "Lorelei"
    ],
    "summary": "Stay close to Lugat, break the Governor’s tethers, and read Lorelei’s forced-movement calls around her tears.",
    "general": [
      "Lugat: stack for Hydroball and return to the center after Overflow and Sea Swallows All so the following directional AoE can be dodged.",
      "The Governor: avoid shadow pools, break Enter Night’s tether by running away, and clear Shadowsplit adds.",
      "Lorelei: position for Morbid Advance or Retreat before crossing Virgin Tears."
    ],
    "roles": {
      "tank": [
        "Keep Lugat near the party so its half-room attacks leave a reachable safe spot.",
        "Face the Governor and Lorelei away from marked players and avoid their frontal attacks."
      ],
      "healer": [
        "Heal through Bloodburst and Somber Melody.",
        "Cleanse forced movement where possible and recover anyone caught in Virgin Tears or Void Water III."
      ],
      "dps": [
        "Stack for Hydroball and move back inside immediately after Lugat’s draw-in and knockback.",
        "Break the Governor’s tether and choose a safe route through Lorelei’s advancing or retreating tears."
      ]
    },
    "tankFlags": [
      "Positioning",
      "Mitigation"
    ],
    "tags": [
      "Stacks",
      "Forced movement",
      "AoE avoidance"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/The_Sirensong_Sea"
  },
  {
    "id": "shisui-of-the-violet-tides",
    "name": "Shisui of the Violet Tides",
    "expansion": "SB",
    "type": "dungeon",
    "level": 63,
    "partySize": 4,
    "mode": "Normal",
    "roulette": "Leveling",
    "patch": "4.0",
    "bosses": [
      "Amikiri",
      "Ruby Princess",
      "Shisui Yohi"
    ],
    "summary": "Break Amikiri’s leg to interrupt Shuck, assign Seduce boxes, and kill Shisui Yohi’s shark adds before Thick Fog.",
    "general": [
      "Amikiri: when Mucal Glob immobilizes a player, destroy the targeted leg during Shuck to interrupt it and expose the boss to vulnerability.",
      "Ruby Princess: use one assigned outer box per player to avoid Seduce, then dodge Coriolis Kick and Abyssal Volcano without consuming extra boxes.",
      "Shisui Yohi: look away from Mad Stare, kill all three Churns during Thick Fog, and prioritize both shark adds before their Bite and Run attacks."
    ],
    "roles": {
      "tank": [
        "Mitigate Sharp Strike, Tornadogenesis, and the two-hit Foul Nail.",
        "Move Amikiri and Shisui Yohi so leg and add hitboxes remain accessible and frontal attacks miss the party."
      ],
      "healer": [
        "Keep the Shuck target alive long enough for the leg to break.",
        "Heal through Thick Fog and Black Tide; cleanse Dropsy after the Churn phase and rescue shark-attack targets."
      ],
      "dps": [
        "Destroy Amikiri’s leg and low-HP Kamikiri adds immediately.",
        "Kill Naishi-no-jo and Naishi-no-Kami before Thick Fog hides them, and avoid the ripples where Shisui Yohi returns."
      ]
    },
    "tankFlags": [
      "Tankbuster",
      "Mitigation",
      "Add priority"
    ],
    "tags": [
      "Interrupts",
      "Add priority",
      "Gaze"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/Shisui_of_the_Violet_Tides"
  },
  {
    "id": "bardams-mettle",
    "name": "Bardam’s Mettle",
    "expansion": "SB",
    "type": "dungeon",
    "level": 65,
    "partySize": 4,
    "mode": "Normal",
    "roulette": "Leveling",
    "patch": "4.0",
    "bosses": [
      "Garula",
      "Bardam",
      "Yol"
    ],
    "summary": "Dodge Garula’s rush and pen attacks, survive Bardam’s non-combat trials, then break both of Yol’s wings.",
    "general": [
      "Garula: move out of Rush’s tether line and read the marked pen animals—Ram lines, Coeurl cones, and Kukurul circles—after War Cry.",
      "Bardam: follow each Travail pattern, soak every lightning tower, spread clockwise through firestorms, and use the final Star Shard as meteor cover.",
      "Yol: look away from Eye of the Fierce, spread for Flutterfall, kill both Corpsecleaner Eagles, then destroy both wings while avoiding rotating circles."
    ],
    "roles": {
      "tank": [
        "Face Garula and Yol away from the group; mitigate Feathercut and other heavy frontal hits.",
        "During Bardam’s golem phases, position the party for cone, tower, and knockback mechanics rather than holding a fixed boss position."
      ],
      "healer": [
        "Heal War Cry, Earthquake, Wind Unbound, and the damage from failed Bardam mechanics.",
        "Cleanse confusion and recover players knocked into overlapping AoEs."
      ],
      "dps": [
        "Move out of Rush and the called pen attack, then complete each Bardam tower and movement pattern.",
        "Burn both Yol wings and avoid the edge circles while they are targetable."
      ]
    },
    "tankFlags": [
      "Tankbuster",
      "Mitigation",
      "Positioning"
    ],
    "tags": [
      "Non-combat mechanics",
      "Add priority",
      "Gaze"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/Bardam's_Mettle"
  },
  {
    "id": "doma-castle",
    "name": "Doma Castle",
    "expansion": "SB",
    "type": "dungeon",
    "level": 67,
    "partySize": 4,
    "mode": "Normal",
    "roulette": "Leveling",
    "patch": "4.0",
    "bosses": [
      "Magitek Rearguard",
      "Magitek Hexadrone",
      "Hypertuned Grynewaht"
    ],
    "summary": "Avoid magitek beam lanes and mines, soak Hexadrone’s towers, and move Grynewaht’s targeted lasers away from the party.",
    "general": [
      "Magitek Rearguard: sidestep Garlean Fire lines and avoid Rearguard Bit beams and roaming mines; mitigate the cleaving Cermet Pile.",
      "Magitek Hexadrone: stack for 2-tonze Magitek Missile, avoid Chain Mine fields, and occupy Magitek Missile towers.",
      "Hypertuned Grynewaht: sidestep Chainsaw, spread for Delay-action Charge, move Gunsaw targets across empty ground, and drop Thermobaric Charge outside the party."
    ],
    "roles": {
      "tank": [
        "Mitigate Cermet Pile and keep its cleave away from others.",
        "Turn Grynewaht and any targeted beam away from the party while watching Clean Cut chakrams."
      ],
      "healer": [
        "Heal through beam and mine hits and recover the party after tower failures.",
        "Prioritize players tracked by Gunsaw or caught in Chain Mine knockback."
      ],
      "dps": [
        "Soak assigned towers and move marked AoEs away before rejoining.",
        "Avoid chakram lanes and kill no adds at the expense of standing in beams or mines."
      ]
    },
    "tankFlags": [
      "Tankbuster",
      "Mitigation",
      "Positioning"
    ],
    "tags": [
      "Towers",
      "Beams",
      "Targeted AoEs"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/Doma_Castle"
  },
  {
    "id": "castrum-abania",
    "name": "Castrum Abania",
    "expansion": "SB",
    "type": "dungeon",
    "level": 69,
    "partySize": 4,
    "mode": "Normal",
    "roulette": "Leveling",
    "patch": "4.0",
    "bosses": [
      "Magna Roader",
      "Subject Number XXIV",
      "Inferno"
    ],
    "summary": "Use the cannons to stop Magna Roader, read Number XXIV’s element, and stop Inferno’s adds before they empower its arms.",
    "general": [
      "Magna Roader: avoid Wild Speed and targeted fire while adds operate the cannons; defeat an Optio, then fire only when the boss pauses.",
      "Subject Number XXIV: after Elemental Overload, dodge fire cones, ice lines and circles, or thunder towers and lines as called; stack when marked.",
      "Inferno: mitigate Ketu Slash, avoid Rahu Blaster, and kill Death Claws and the Packer before Quick Charge empowers the boss again."
    ],
    "roles": {
      "tank": [
        "Mitigate Wheel and Ketu Slash, including empowered arm hits and their vulnerability stacks.",
        "Face Inferno away and intercept Death Claw tethers before they incapacitate players."
      ],
      "healer": [
        "Cleanse Bleeding from empowered Ketu and heal Elemental Overload plus failed tower or line hits.",
        "Keep Death Claw targets and the tank healthy during the add phase."
      ],
      "dps": [
        "Use a cannon when assigned and stop Wild Speed as a group.",
        "Burn Death Claws and the Packer immediately; soak thunder towers and spread for elemental markers."
      ]
    },
    "tankFlags": [
      "Tankbuster",
      "Major mitigation",
      "Add tanking"
    ],
    "tags": [
      "Cannons",
      "Elemental patterns",
      "Add priority"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/Castrum_Abania"
  },
  {
    "id": "ala-mhigo",
    "name": "Ala Mhigo",
    "expansion": "SB",
    "type": "dungeon",
    "level": 70,
    "partySize": 4,
    "mode": "Normal",
    "roulette": "High-level Dungeons",
    "patch": "4.0",
    "bosses": [
      "Magitek Scorpion",
      "Aulus mal Asina",
      "Zenos yae Galvus"
    ],
    "summary": "Spread Target Search puddles, return carefully from Out of Body, and burn Zenos’s three adds before Aether Transfer completes.",
    "general": [
      "Magitek Scorpion: move Target Search markers away before they detonate and avoid Tail Laser in front and behind.",
      "Aulus mal Asina: dodge drone circles, then navigate back to your body during Mindjack while avoiding Death Claws and Prototype Bit lines.",
      "Zenos: avoid the damaging outer ring, spread for Art of the Sword, move in for Art of the Swell, and destroy all three Aether Transfer adds quickly."
    ],
    "roles": {
      "tank": [
        "Mitigate Zenos’s untelegraphed Unmoving Troika after its “Kill!” call.",
        "Keep Zenos and Aulus away from the outer ring and face line attacks away from the party."
      ],
      "healer": [
        "Heal Mana Burst, Concentrativity, and Aether Transfer pressure.",
        "During Mindjack, recover players who return late or are stunned by adds."
      ],
      "dps": [
        "Place Target Search puddles safely and prioritize your body’s route during Out of Body.",
        "Burn Zenos’s adds and dodge Vein Splitter by staying near the center between the copy AoEs."
      ]
    },
    "tankFlags": [
      "Tankbuster",
      "Major mitigation",
      "Add tanking"
    ],
    "tags": [
      "Out of Body",
      "Add priority",
      "Knockback"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/Ala_Mhigo_(Duty)"
  },
  {
    "id": "kugane-castle",
    "name": "Kugane Castle",
    "expansion": "SB",
    "type": "dungeon",
    "level": 70,
    "partySize": 4,
    "mode": "Normal",
    "roulette": "High-level Dungeons",
    "patch": "4.0",
    "bosses": [
      "Zuiko-maru",
      "Dojun-maru",
      "Yojimbo"
    ],
    "summary": "Control bomb tethers, kill Dojun-maru’s clones, and collect Payday gold while destroying Yojimbo’s dragon heads.",
    "general": [
      "Zuiko-maru: stack for shareable damage and keep tethered bombs to one side so their death AoEs do not cover the party.",
      "Dojun-maru: avoid room-long columns, spread for electric circles, and kill clones before their heavy group damage.",
      "Yojimbo: collect Payday gold before Daigoro does, avoid Inoshi-Katcho’s center then outer circles, and destroy dragon heads during the second Payday."
    ],
    "roles": {
      "tank": [
        "Keep Zuiko-maru and Dojun-maru faced away and mitigate their heavy single-target hits.",
        "Tank dragon heads or adds away from Payday gold and marked players."
      ],
      "healer": [
        "Heal Kenki Release, Metta-Giri, and Payday damage based on the filled duty gauge.",
        "Top the party before dragon-head columns and Payday resolve."
      ],
      "dps": [
        "Kill bombs and clones quickly while moving their AoEs away.",
        "Collect gold and prioritize dragon heads during Payday."
      ]
    },
    "tankFlags": [
      "Mitigation",
      "Add tanking",
      "Positioning"
    ],
    "tags": [
      "Payday",
      "Add priority",
      "Stacks"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/Kugane_Castle"
  },
  {
    "id": "the-temple-of-the-fist",
    "name": "The Temple of the Fist",
    "expansion": "SB",
    "type": "dungeon",
    "level": 70,
    "partySize": 4,
    "mode": "Normal",
    "roulette": "High-level Dungeons",
    "patch": "4.0",
    "bosses": [
      "Coeurl Sruti & Coeurl Smriti",
      "Arbuda",
      "Ivon Coeurlfist"
    ],
    "summary": "Focus the wounded coeurl, read Arbuda’s directional cleaves and stance, and collect Ivon’s chakra orbs before Furious Fists.",
    "general": [
      "Coeurl Sruti: burst the already-wounded Sruti before Smriti, avoid Radial Blaster and Windblaster, and spread for Electric Blaster.",
      "Arbuda: stand near diagonal quarters to react to Port and Star or Fore and Aft, mitigate Fourfold Shear, use Hellseal symbols, and attack only Killer Instinct’s open side.",
      "Ivon: move out of Spirit Wave whirlwinds, dodge behind Hurricane Kick, heal Touch of Slaughter quickly, weave through Coeurl Whisper, and collect orbs for Furious Fists."
    ],
    "roles": {
      "tank": [
        "Mitigate Fourfold Shear and keep Arbuda’s cardinal cleaves away from the group.",
        "Face Ivon so Hurricane Kick and Silent Roar do not hit others; watch Touch of Slaughter targets."
      ],
      "healer": [
        "Heal Touch of Slaughter immediately, especially before Hurricane Kick.",
        "Recover from Rhalgr’s Piece, Silent Roar, and the repeated Furious Fists impacts."
      ],
      "dps": [
        "Attack only Arbuda’s open side during Killer Instinct.",
        "Collect Furious Fists orbs for Damage Up and use the called stack for The Rose of Destruction."
      ]
    },
    "tankFlags": [
      "Tankbuster",
      "Major mitigation",
      "Positioning"
    ],
    "tags": [
      "Directional cleaves",
      "Stance",
      "Stacks"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/The_Temple_of_the_Fist"
  },
  {
    "id": "the-drowned-city-of-skalla",
    "name": "The Drowned City of Skalla",
    "expansion": "SB",
    "type": "dungeon",
    "level": 70,
    "partySize": 4,
    "mode": "Normal",
    "roulette": "High-level Dungeons",
    "patch": "4.1",
    "bosses": [
      "Kelpie",
      "The Old One",
      "Hrodric Poisontongue"
    ],
    "summary": "Read Kelpie’s push and pull, destroy the Old One’s adds, and react to Hrodric’s untelegraphed claw, tail, and spin tells.",
    "general": [
      "Kelpie: move away for Hydro Pull and toward the boss for Hydro Push; spread Bloody Puddle and kite its orbs away from the platform edge.",
      "The Old One: avoid Mystic Light and Flame, kill four Subservient adds, then use the Spriggan action to destroy six adds during the second detonation.",
      "Hrodric: move from the front when claws rise and the rear when his tail rises, run out for The Spin, look away from Eye of the Fire, and follow the called chaos marker."
    ],
    "roles": {
      "tank": [
        "Mitigate Torpedo and position Kelpie so push and pull effects have safe space.",
        "Face Hrodric away and watch his body tells rather than waiting for cast bars."
      ],
      "healer": [
        "Heal Rising Seas and detonation failures.",
        "Cleanse poison and confusion where possible and recover players hit by Hrodric’s untelegraphed attacks."
      ],
      "dps": [
        "Use the Spriggan duty action during the second add wave.",
        "Stop moving for Cross of Chaos, move away for Circle of Chaos, and approach the boss for Ring of Chaos as called."
      ]
    },
    "tankFlags": [
      "Tankbuster",
      "Mitigation",
      "Add priority"
    ],
    "tags": [
      "Push and pull",
      "Duty action",
      "Untelegraphed"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/The_Drowned_City_of_Skalla"
  },
  {
    "id": "hells-lid",
    "name": "Hells’ Lid",
    "expansion": "SB",
    "type": "dungeon",
    "level": 70,
    "partySize": 4,
    "mode": "Normal",
    "roulette": "High-level Dungeons",
    "patch": "4.2",
    "bosses": [
      "Otake-maru",
      "Kamaitachi",
      "Genbu"
    ],
    "summary": "Kite Otake-maru’s lava, group Kamaitachi’s wind adds, and destroy Genbu’s Chelonian Gates before Divine Cataract.",
    "general": [
      "Otake-maru: avoid 100-tonze Swing and 10-tonze Slash, kite the boss after Grrraaarrrgh, and move away from his returning mace and shield landing.",
      "Kamaitachi: react to wind messages, group the four Tsumuji-kaze adds, avoid whirlwinds and charge lines, then move into the safe band for The Patient Blade.",
      "Genbu: avoid water arrows during Sinister Tide and destroy every Chelonian Gate during Hell of Waves to reduce Divine Cataract."
    ],
    "roles": {
      "tank": [
        "Mitigate Whipping Wittret and Caduceus after their voice or animation tells.",
        "Hold Kamaitachi’s adds together and position Genbu so gate destruction and platform movement remain safe."
      ],
      "healer": [
        "Heal through wind and water AoEs and the final Divine Cataract.",
        "Recover players struck by charges, water flows, or glowing platforms."
      ],
      "dps": [
        "Burn Tsumuji-kaze and Chelonian Gates immediately.",
        "Watch text tells for frontal, line, point-blank, and donut responses."
      ]
    },
    "tankFlags": [
      "Tankbuster",
      "Mitigation",
      "Add tanking"
    ],
    "tags": [
      "Text tells",
      "Add priority",
      "DPS check"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/Hells'_Lid"
  },
  {
    "id": "the-fractal-continuum-hard",
    "name": "The Fractal Continuum (Hard)",
    "expansion": "SB",
    "type": "dungeon",
    "level": 70,
    "partySize": 4,
    "mode": "Hard",
    "roulette": "High-level Dungeons",
    "patch": "4.2",
    "bosses": [
      "Motherbit",
      "The Ultima Warrior",
      "The Ultima Beast"
    ],
    "summary": "Read Motherbit’s add formations, resolve the Ultima Warrior’s copied primal mechanics, and react to the Beast’s untelegraphed in/out attacks.",
    "general": [
      "Motherbit: avoid gravity puddles and read Electrochemical Transfer—odd patterns fire lines while even patterns combine a line with Citadel Buster’s half-room attack.",
      "The Ultima Warrior: mitigate Aetheroplasm and follow the announced primal—spread Sephirot markers, pair Sophia’s black and white rings, and stand under the meteor matching Infinite Fire or Ice.",
      "The Ultima Beast: move out for Death Spin’s raised claw and in for Aether Bend’s upright stance, avoid Flare Star magma and Light Pillar lines, then burn the final Demi Ultima."
    ],
    "roles": {
      "tank": [
        "Mitigate Aetheroplasm and Allagan Flare while keeping the party clear of proximity damage.",
        "Position Motherbit and the Beast so their half-room and point-blank attacks have safe space."
      ],
      "healer": [
        "Cleanse Heavy after gravity puddle detonations and heal Ceruleum Vent or Demi Ultima.",
        "Watch Sophia and Zurvan targets closely; incorrect soaks cause severe debuffs and raid damage."
      ],
      "dps": [
        "Move to the safe half before Motherbit’s brown line locks movement.",
        "Match fire and ice meteors to your debuff and burn Forborn Beast’s final cast."
      ]
    },
    "tankFlags": [
      "Tankbuster",
      "Major mitigation",
      "Positioning"
    ],
    "tags": [
      "Primal copies",
      "Debuff soaks",
      "Untelegraphed"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/The_Fractal_Continuum_(Hard)"
  },
  {
    "id": "the-swallows-compass",
    "name": "The Swallow’s Compass",
    "expansion": "SB",
    "type": "dungeon",
    "level": 70,
    "partySize": 4,
    "mode": "Normal",
    "roulette": "High-level Dungeons",
    "patch": "4.3",
    "bosses": [
      "Otengu",
      "Daidarabotchi",
      "Qitian Dasheng"
    ],
    "summary": "Look away from Otengu’s eye attack, read Daidarabotchi’s arm tells, and keep Qitian Dasheng’s split copies balanced.",
    "general": [
      "Otengu: avoid Clout of the Tengu and Yama-kagura, look away from Wile of the Tengu, dodge moving embers, and mitigate Might of the Tengu.",
      "Daidarabotchi: watch arm raises and text tells, avoid tracking circles and Mountain Falls, and move out before its central lake expands.",
      "Qitian Dasheng: normal weapon means stay away for Both Ends while enlarged electrified weapon means stay close; kill Servants of the Sage before Second Heaven."
    ],
    "roles": {
      "tank": [
        "Mitigate The Short End and keep both bosses’ untelegraphed cleaves away from others.",
        "During Splitting Hairs, tank the copies apart while the party balances their shared health."
      ],
      "healer": [
        "Heal Mount Huaguo and Second Heaven based on the Monkey Magicks gauge.",
        "Cleanse Bleeding and recover players knocked into the damaging outer ring."
      ],
      "dps": [
        "Kill Servants of the Sage quickly and damage both Shadow of the Sage copies evenly.",
        "Read weapon size and arm animations instead of waiting for cast bars."
      ]
    },
    "tankFlags": [
      "Tankbuster",
      "Mitigation",
      "Add tanking"
    ],
    "tags": [
      "Untelegraphed",
      "Add priority",
      "Split copies"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/The_Swallow's_Compass"
  },
  {
    "id": "the-burn",
    "name": "The Burn",
    "expansion": "SB",
    "type": "dungeon",
    "level": 70,
    "partySize": 4,
    "mode": "Normal",
    "roulette": "High-level Dungeons",
    "patch": "4.4",
    "bosses": [
      "Hedetet",
      "Defective Drone",
      "Mist Dragon"
    ],
    "summary": "Use crystals against Hedetet, pick the safe drone lane, and free players from Mist Dragon’s ice while killing its adds.",
    "general": [
      "Hedetet: preserve white crystals for Hailfire and Shardfall cover, move inside for Dissonance, and spread Shardstrike without breaking cover.",
      "Defective Drone: avoid burning sides and sludge, mitigate Aetherochemical Coil, enter the sparking drone’s lane for Full Throttle, and avoid Rock Biter lines.",
      "Mist Dragon: avoid Frost Breath lines and puddles, break players out of Mist, kill Draconic Regard during Vaporize, and move opposite Touchdown."
    ],
    "roles": {
      "tank": [
        "Mitigate Crystal Needle and Aetherochemical Coil while keeping cone attacks away from others.",
        "Position the Mist Dragon so Frost Breath and Touchdown leave safe space."
      ],
      "healer": [
        "Heal Rime Wreath, Aetherochemical Flame, and Deep Freeze.",
        "Free trapped players quickly and cleanse Frostbite when safe."
      ],
      "dps": [
        "Destroy Draconic Regard before Cold Fog expands and break ice blocks when assigned.",
        "Read the sparking drone and star-shaped Fog Plume patterns before moving."
      ]
    },
    "tankFlags": [
      "Tankbuster",
      "Major mitigation",
      "Add priority"
    ],
    "tags": [
      "Cover",
      "Lane mechanics",
      "Ice blocks"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/The_Burn"
  },
  {
    "id": "saint-mociannes-arboretum-hard",
    "name": "Saint Mocianne’s Arboretum (Hard)",
    "expansion": "SB",
    "type": "dungeon",
    "level": 70,
    "partySize": 4,
    "mode": "Hard",
    "roulette": "High-level Dungeons",
    "patch": "4.4",
    "bosses": [
      "Nullchu",
      "Lakhamu",
      "Tokkapchi"
    ],
    "summary": "Avoid Nullchu’s Rafflesia feasts, move with Lakhamu’s conveyor arrows, and keep Tokkapchi’s Mud Slime small.",
    "general": [
      "Nullchu: mitigate Vine Whip, spread Sludge Bomb and Taproot, stack for Fault Warren, and stand near the Rafflesia before Devour’s rapid poison cone.",
      "Lakhamu: avoid thorn edges, prepare for Landslip’s forced movement and Silt Golem lines, dodge Earthquake’s in-then-out pattern, and look away from Empty Gaze.",
      "Tokkapchi: stand on solid platforms during frothing mud, keep Quagmire off those platforms, and push Mud Slime away from every AoE before Corrupture."
    ],
    "roles": {
      "tank": [
        "Mitigate Stone II and Mudsling and keep boss cones away from the party and Mud Slime.",
        "Push the Mud Slime with damage while maintaining safe boss positioning."
      ],
      "healer": [
        "Cleanse Poison and Pollen and heal Tectonics or Corrupture based on slime growth.",
        "Recover players launched by mud or pushed into Rockslide."
      ],
      "dps": [
        "Push Mud Slime away from Quagmire, Feculent Flood, and erupting puddles.",
        "Spread marked AoEs off solid platforms and kill Muddy Dorpokkur only when safe."
      ]
    },
    "tankFlags": [
      "Tankbuster",
      "Mitigation",
      "Add priority"
    ],
    "tags": [
      "Poison",
      "Forced movement",
      "Slime control"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/Saint_Mocianne's_Arboretum_(Hard)"
  },
  {
    "id": "the-ghimlyt-dark",
    "name": "The Ghimlyt Dark",
    "expansion": "SB",
    "type": "dungeon",
    "level": 70,
    "partySize": 4,
    "mode": "Normal",
    "roulette": "High-level Dungeons",
    "patch": "4.5",
    "bosses": [
      "Mark III-B Magitek Colossus",
      "Prometheus",
      "Annia quo Soranus & Julia quo Soranus"
    ],
    "summary": "Avoid the Colossus’s rotating fire, read Prometheus’s wall blast, and burn both Soranus sisters before Imperial Authority.",
    "general": [
      "Mark III-B: mitigate Jarring Blow, stack for Magitek Ray, spread Wild Fire Beam, and move through Magitek Slash’s rotating safe gaps.",
      "Prometheus: mitigate Unbreakable Cermet Drill, combine Needle Gun and Oil Shower positioning, avoid Freezing Missile cardinals, and leave the glowing wall’s fiery lane.",
      "Soranus sisters: avoid Crossbones and Order to Bombard, move Ceruleum tanks before Heirsbane, and focus both sisters through Crosshatch before Imperial Authority finishes."
    ],
    "roles": {
      "tank": [
        "Mitigate Delta Trance, Innocence, and the Colossus or Prometheus tankbusters.",
        "Keep the sisters and Prometheus positioned so cone and line attacks do not cross the party."
      ],
      "healer": [
        "Heal Ceruleum Vent, Nitrospin, Artificial Plasma, and Imperial Authority pressure.",
        "Recover players hit by Crosshatch, Covering Fire, or detonating Ceruleum tanks."
      ],
      "dps": [
        "Burn both sisters evenly through their tag-outs and final recovery.",
        "Move marked AoEs and tanks clear before Heirsbane and Order to Bombard."
      ]
    },
    "tankFlags": [
      "Tankbuster",
      "Major mitigation",
      "Add tanking"
    ],
    "tags": [
      "Rotating AoEs",
      "Dual bosses",
      "DPS check"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/The_Ghimlyt_Dark"
  }
];

if (typeof module !== "undefined" && module.exports) {
  module.exports = SB_DUNGEONS;
}
