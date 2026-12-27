const EW_DUNGEONS = [
  {
    "id": "tower-of-zot",
    "name": "The Tower of Zot",
    "expansion": "EW",
    "type": "dungeon",
    "level": 81,
    "partySize": 4,
    "mode": "Normal",
    "roulette": "Leveling",
    "patch": "6.0",
    "bosses": [
      "Minduruva",
      "Sanduruva",
      "Harbingers Elect: The Magus Sisters"
    ],
    "summary": "Read Minduruva’s transmitted spells, find Sanduruva’s real body, then focus Cinduruva during the Magus Sisters’ combined Delta Attacks.",
    "general": [
      "Minduruva: cleanse Manusya Bio, stand between Blizzard cones or inside Fire, and watch each Transmute marker before choosing the safe side.",
      "Sanduruva: use the gap and wall behind the real boss for Berserk and Confuse, spread for Stop, and dodge Prapti Siddhi’s lines.",
      "Harbingers Elect: The Magus Sisters: read Delta Attack’s callout for cones, donuts, or crosses, avoid the added lines, and defeat Cinduruva first so she cannot revive her sisters."
    ],
    "roles": {
      "tank": [
        "Mitigate Manusya Bio, Isitva Siddhi, and the sisters’ heavy hits; cleanse poison before Samsara follows.",
        "Keep the sisters positioned so Delta Attack lines and cones leave the party a clear safe route."
      ],
      "healer": [
        "Cleanse Manusya Bio and Dhrupad promptly; heal each frozen Stop target and plan recovery for repeated Samsara.",
        "Pre-shield Delta Attack follow-ups, especially when stack damage and line AoEs overlap."
      ],
      "dps": [
        "Identify Sanduruva by the clone that is not emoting, then move behind it to the wall.",
        "Focus Cinduruva first and react to the Delta Attack callout rather than assuming the same pattern repeats."
      ]
    },
    "tankFlags": [
      "Tankbuster",
      "Mitigation",
      "Cleanse"
    ],
    "tags": [
      "Transmute",
      "Delta Attack",
      "Add priority"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/The_Tower_of_Zot"
  },
  {
    "id": "tower-of-babil",
    "name": "The Tower of Babil",
    "expansion": "EW",
    "type": "dungeon",
    "level": 83,
    "partySize": 4,
    "mode": "Normal",
    "roulette": "Leveling",
    "patch": "6.0",
    "bosses": [
      "Barnabas",
      "Lugae",
      "Eikon of Eikons: Anima"
    ],
    "summary": "Match Barnabas’s polarity, use Lugae’s correct color plate, and extend Anima’s graviton tethers before destroying her lower half.",
    "general": [
      "Barnabas: read Dynamic Pound and Scrapline’s polarity so the force moves you into safety, stack for Shocking Force, and avoid the electrified edge.",
      "Lugae: dodge missiles and rays, then step on purple for Chakram or green for Downpour; retake the plate if you chose incorrectly.",
      "Eikon of Eikons: Anima: read Lunar Nail’s safe quadrants, extend Aetherial Pull tethers, escape Boundless Pain, and burn the lower half before Imperatum’s Chaos gauge fills."
    ],
    "roles": {
      "tank": [
        "Mitigate the heavy physical hits and keep Barnabas away from the electrified boundary.",
        "During Imperatum, maintain enmity on the lower Anima and help the party meet the Chaos check."
      ],
      "healer": [
        "Heal Thermal Suppression, Mega Graviton, and repeated graviton damage; top players before polarity pulls and knockbacks.",
        "Recover anyone clipped by Obliviating Claw or caught outside Boundless Pain’s expanding safe area."
      ],
      "dps": [
        "Use the purple or green plate only for the called Lugae mechanic and keep moving while transformed.",
        "Stretch Aetherial Pull tethers until they straighten, then destroy the lower Anima quickly during Imperatum."
      ]
    },
    "tankFlags": [
      "Mitigation",
      "Polarity",
      "DPS check"
    ],
    "tags": [
      "Color plates",
      "Tethers",
      "Chaos gauge"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/The_Tower_of_Babil"
  },
  {
    "id": "vanaspati",
    "name": "Vanaspati",
    "expansion": "EW",
    "type": "dungeon",
    "level": 85,
    "partySize": 4,
    "mode": "Normal",
    "roulette": "Leveling",
    "patch": "6.0",
    "bosses": [
      "Terminus Snatcher",
      "Terminus Wrecker",
      "Blasphemy: Svarbhanu"
    ],
    "summary": "Use closed mouths and water orbs as safe zones, then read Svarbhanu’s colors and three-wave meteor pattern.",
    "general": [
      "Terminus Snatcher: stand on or behind a closed mouth for Mouth Off, read the raised arm for What Is Left/Right, and spread for Wallow.",
      "Terminus Wrecker: enter a water orb before fire Aether Spray, or avoid the water variant’s knockback; stack for Poison Heart away from the burning edge.",
      "Blasphemy: Svarbhanu: move to the opposite color for Aetherial Disruption, handle Crumbling Sky’s knockback and spreads, then follow the safe lane through three meteor waves."
    ],
    "roles": {
      "tank": [
        "Mitigate Last Gasp, Total Wreck, and Gnashing of Teeth; keep the boss away from edges that inflict damage-over-time effects.",
        "Use knockback prevention only when it leaves you in a genuinely safe position during Aether Spray and Crumbling Sky."
      ],
      "healer": [
        "Heal Note of Despair, Meaningless Destruction, and Flames of Decay; cleanse or recover players suffering Burns, Bleeding, or Toxicosis.",
        "Top stack targets before Poison Heart and restore anyone caught by meteors or the arena edge."
      ],
      "dps": [
        "Orient carefully under Temporary Misdirection and choose a closed mouth early.",
        "Occupy a water orb for fire Aether Spray and memorize the meteor lane movement instead of reacting late."
      ]
    },
    "tankFlags": [
      "Tankbuster",
      "Mitigation",
      "Knockback"
    ],
    "tags": [
      "Elemental safe zones",
      "Meteor lanes",
      "Stack markers"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/Vanaspati"
  },
  {
    "id": "ktisis-hyperboreia",
    "name": "Ktisis Hyperboreia",
    "expansion": "EW",
    "type": "dungeon",
    "level": 87,
    "partySize": 4,
    "mode": "Normal",
    "roulette": "Leveling",
    "patch": "6.0",
    "bosses": [
      "Lyssa",
      "Ladon Lord",
      "Winged Defiance: Hermes"
    ],
    "summary": "Track Lyssa’s crater, read Ladon Lord’s swollen heads, and use Hermes’s meteors as cover from ordered panel volleys.",
    "general": [
      "Lyssa: emerge behind the crater with no departing tracks, dodge Icicall’s lines, and stack only after its crossing AoEs clear.",
      "Ladon Lord: note which heads swell during Inhale and stand near a normal head for Pyric Breath; find the gaps between Pyric Spheres’ cross-lines.",
      "Winged Defiance: Hermes: interrupt True Bravery, spread True Aero variants, stand by meteors for Hermetica, and move between safe cover in the panels’ firing order."
    ],
    "roles": {
      "tank": [
        "Mitigate Skull Dasher, Scratch, and True Tornado; move out of the tank’s extra circle when Double empowers it.",
        "Interrupt True Bravery and position Hermes so his frontal and line attacks do not cover the party’s cover."
      ],
      "healer": [
        "Heal Frigid Stomp, Intimidation, and every Trismegistos; keep stack targets healthy through Icicall and Pyric Blast.",
        "Recover players hit by panel knockback or caught without meteor cover during Hermetica."
      ],
      "dps": [
        "Watch head size rather than boss facing alone during Pyric Breath.",
        "Pick an intact meteor and move early between Hermetica volleys, especially when Double or Quadruple extends the sequence."
      ]
    },
    "tankFlags": [
      "Tankbuster",
      "Interrupt",
      "Mitigation"
    ],
    "tags": [
      "Line of sight",
      "Head patterns",
      "Ordered AoEs"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/Ktisis_Hyperboreia"
  },
  {
    "id": "the-aitiascope",
    "name": "The Aitiascope",
    "expansion": "EW",
    "type": "dungeon",
    "level": 89,
    "partySize": 4,
    "mode": "Normal",
    "roulette": "Leveling",
    "patch": "6.0",
    "bosses": [
      "Livia the Undeterred",
      "Rhitahtyn the Unshakable",
      "Sundered Soul: Amon the Undying"
    ],
    "summary": "Read Livia’s glowing arms, escape Rhitahtyn’s charge lane, and use Amon’s ice crystal as cover from Curtain Call.",
    "general": [
      "Livia the Undeterred: stand in a quadrant with a dark arm for Aglaea Climb, move between Aglaea Shot’s lines, and leave the stack before Disparagement’s cone.",
      "Rhitahtyn the Unshakable: avoid Shrapnel Shell’s targeted corners and watch which wall crystal drains first so you can enter its open lane before Shield Skewer.",
      "Sundered Soul: Amon the Undying: read Thundaga Forte’s slow sectors, dodge Antistrophe’s disc faces and Firaga’s named side, then hide behind the ice crystal for Curtain Call."
    ],
    "roles": {
      "tank": [
        "Mitigate Aglaea Bite, Anvil of Tartarus, and Dark Forte; avoid leading the party through Aglaea Climb’s glowing arms.",
        "Move Rhitahtyn only when it will not close the crystal lane needed for Shield Skewer."
      ],
      "healer": [
        "Heal Frustration, Tartarean Impact, and Entr’acte; top stack targets before Disparagement and Antipressure follow-ups.",
        "Recover players hit by returning Aglaea Shot crystals or caught outside Curtain Call’s cover."
      ],
      "dps": [
        "Move out of targeted circles before stacking and watch for crystals firing back toward the center.",
        "During Curtain Call, place targeted AoEs safely and get behind the central ice crystal rather than relying on invulnerability."
      ]
    },
    "tankFlags": [
      "Tankbuster",
      "Mitigation",
      "Positioning"
    ],
    "tags": [
      "Returning AoEs",
      "Charge lanes",
      "Line of sight"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/The_Aitiascope"
  },
  {
    "id": "the-dead-ends",
    "name": "The Dead Ends",
    "expansion": "EW",
    "type": "dungeon",
    "level": 90,
    "partySize": 4,
    "mode": "Normal",
    "roulette": "High-level Dungeons",
    "patch": "6.0",
    "bosses": [
      "Caustic Grebuloff",
      "Peacekeeper",
      "The Last Mercy: Ra-la"
    ],
    "summary": "Cleanse Necrosis, read Peacekeeper’s rotating turret patterns, and move with Ra-la’s delayed circles and butterfly lines.",
    "general": [
      "Caustic Grebuloff: avoid wind-driven Miasmata circles and cleanse Necrosis immediately; spread Cough Up and Befoulment, then stack for Craven Companionship and Blighted Water.",
      "Peacekeeper: stay out of its electrified hitbox, rotate with Peacefire, use turret gaps for Order to Fire, and move into recently exploded No Future circles; knock back into an Eclipsing Exhaust gap.",
      "The Last Mercy: Ra-la: enter late Prance circles then move into the first after it bursts, stand behind butterflies for Lamellar Light, and avoid the raised wing for Loving Embrace."
    ],
    "roles": {
      "tank": [
        "Mitigate Pox Flail and Elimination; turn Elimination’s wide beam away from the party.",
        "Mitigate Pity and position Ra-la so Prance and Loving Embrace leave a reachable safe side."
      ],
      "healer": [
        "Cleanse Necrosis before its timer expires and heal players hit by toxin puddles or Lamellar Light’s Doom.",
        "Plan recovery for Decimation and Warm Glow, and top Benevolence’s stack target."
      ],
      "dps": [
        "Spread targeted puddles and move with rotating Peacefire instead of against it.",
        "For Prance, wait for the early circles to detonate; for butterflies, position behind their facing direction before Lamellar Light."
      ]
    },
    "tankFlags": [
      "Tankbuster",
      "Major mitigation",
      "Cleanse"
    ],
    "tags": [
      "Rotating AoEs",
      "Delayed circles",
      "Knockback"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/The_Dead_Ends"
  },
  {
    "id": "smileton",
    "name": "Smileton",
    "expansion": "EW",
    "type": "dungeon",
    "level": 90,
    "partySize": 4,
    "mode": "Normal",
    "roulette": "High-level Dungeons",
    "patch": "6.0",
    "bosses": [
      "Face",
      "Frameworker",
      "Smilemaker: The Big Cheese"
    ],
    "summary": "Alternate Face’s blue and red beams, dodge Frameworker’s ordered leaps and cones, and read the Big Cheese’s conveyor arrows.",
    "general": [
      "Face: enter alternating blue Smiley and red Frowny beam lanes for Lines of Fire, avoid repeating a color, and spread before Off My Lawn’s knockback.",
      "Frameworker: move opposite Leap Forward, spread from the Print Workers’ copies, step into the safe gap after Omnidimensional Onslaught’s cardinal cones, and avoid Steel Beam.",
      "Smilemaker: The Big Cheese: read conveyor arrows for Explosives Distribution, stay clear of bombs before Explosive Power, avoid the named Disassembler cleave, and stack for Electric Arc."
    ],
    "roles": {
      "tank": [
        "Mitigate Heart On Fire IV, Steel Beam, and Piercing Missile; keep cleaves away from teammates.",
        "Use knockback prevention for Off My Lawn only if you have already identified a safe beam lane."
      ],
      "healer": [
        "Heal Temper’s Flare, Circular Saw, and Violent Discharge; recover players struck by repeated face-color stacks or conveyors.",
        "Top Electric Arc’s stack target and anyone clipped by the Big Cheese’s explosive tanks."
      ],
      "dps": [
        "Call out your Face color and watch Upside Down, which swaps the statues’ colors.",
        "Move with the first safe cone gap and check both conveyor arrows before choosing a Big Cheese safe zone."
      ]
    },
    "tankFlags": [
      "Tankbuster",
      "Mitigation",
      "Knockback"
    ],
    "tags": [
      "Debuff alternation",
      "Conveyors",
      "Ordered cones"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/Smileton"
  },
  {
    "id": "the-stigma-dreamscape",
    "name": "The Stigma Dreamscape",
    "expansion": "EW",
    "type": "dungeon",
    "level": 90,
    "partySize": 4,
    "mode": "Normal",
    "roulette": "High-level Dungeons",
    "patch": "6.0",
    "bosses": [
      "Proto-Omega",
      "Arch-Lambda",
      "Siege Matrix: Stigma-4"
    ],
    "summary": "Spread Proto-Omega’s missiles, dodge Arch-Lambda’s dash and wall cannon, then control Stigma-4’s adds and forced movement.",
    "general": [
      "Proto-Omega: avoid the indicated Side and Interceptor cannons, spread Chemical Missile and Guided Missile, and move in for Electric Slide’s knockback.",
      "Arch-Lambda: stand clear of Auto-mobile Assault Cannon’s four dashes, get behind it for Wave Cannon, and match Sniper Cannon’s numbered orbs.",
      "Siege Matrix: Stigma-4: kill self-destructing AI Takeover adds when assigned, find Rush gaps, react to spiral versus donut shapes, and prepare Mindhack’s forced direction before Atomic Ray."
    ],
    "roles": {
      "tank": [
        "Mitigate Mustard Bomb and Wheel; face Side Cannons and Wave Cannon away from the party.",
        "Pick up Omega Frame and Hybrid Dragon adds and interrupt or burst Self-Destruct according to the party’s plan."
      ],
      "healer": [
        "Heal Atomic Flame and Atomic Ray; cleanse Bleeding where possible and move out of missile lava puddles quickly.",
        "Recover the party through Self-Destruct and keep Electric Slide’s stack target topped before knockback."
      ],
      "dps": [
        "Place missile puddles away from the group’s next safe spot and match your Sniper Cannon number.",
        "Prioritize called AI adds, then orient for Mindhack while watching Stigma-4’s next shape."
      ]
    },
    "tankFlags": [
      "Tankbuster",
      "Add tanking",
      "Mitigation"
    ],
    "tags": [
      "Dash patterns",
      "Forced movement",
      "Add priority"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/The_Stigma_Dreamscape"
  },
  {
    "id": "alzadaals-legacy",
    "name": "Alzadaal's Legacy",
    "expansion": "EW",
    "type": "dungeon",
    "level": 90,
    "partySize": 4,
    "mode": "Normal",
    "roulette": "High-level Dungeons",
    "patch": "6.1",
    "bosses": [
      "Ambujam",
      "Armored Chariot",
      "Looming Warden: Kapikulu"
    ],
    "summary": "Read Ambujam’s water ripples, avoid Armored Chariot’s reflected lasers, and survive Kapikulu’s spinning ribbon sequence.",
    "general": [
      "Ambujam: track Tentacle Dig’s ripples—the far side opposite an outside-path tentacle’s origin is safe—and move through Toxic Fountain’s circles in detonation order.",
      "Armored Chariot: avoid Death Claw lasers reflected by the violet shields, use narrow gaps in the cross-firing pattern, and spread Graviton Cannon.",
      "Looming Warden: Kapikulu: avoid active spike traps, follow the hand while Spinning during Spin Out, dodge Basting Blade’s lines, and read rope colors for Wild Weave."
    ],
    "roles": {
      "tank": [
        "Mitigate Rail Cannon and Crewel Slice; keep the Chariot’s electrified hitbox and Kapikulu’s spike traps away from allies.",
        "Position Kapikulu so Wild Weave’s falling orbs and Basting Blade do not cover the party’s escape route."
      ],
      "healer": [
        "Heal Big Wave, Diffusion Ray, and Billowing Bolts; cleanse Bleeding and recover Toxicosis or laser damage quickly.",
        "Keep the party healthy through Spin Out’s forced movement and Magnitude Opus’s stack damage."
      ],
      "dps": [
        "Watch the tentacle that travels around the outside of Ambujam and move to the opposite far side.",
        "During Spin Out, travel along the edge then turn back through the middle as Basting Blade’s fixed line pattern requires."
      ]
    },
    "tankFlags": [
      "Tankbuster",
      "Mitigation",
      "Positioning"
    ],
    "tags": [
      "Water ripples",
      "Reflected lasers",
      "Forced movement"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/Alzadaal%27s_Legacy_(Duty)"
  },
  {
    "id": "the-fell-court-of-troia",
    "name": "The Fell Court of Troia",
    "expansion": "EW",
    "type": "dungeon",
    "level": 90,
    "partySize": 4,
    "mode": "Normal",
    "roulette": "High-level Dungeons",
    "patch": "6.2",
    "bosses": [
      "Evil Dreamers",
      "Beatrice",
      "Blighted Despot: Scarmiglione"
    ],
    "summary": "Break Evil Dreamer fusions, avoid Beatrice’s gazes and line order, then burn Scarmiglione’s Necroserfs before Corruptor’s Pitch.",
    "general": [
      "Evil Dreamers: dodge Dark Vision’s lines and Void Gravity, destroy at least one Unite Mare dreamer for a gap, and interrupt Endless Nightmare by breaking its fusions.",
      "Beatrice: look away from Eye of Troia’s converging rings, cleanse Doom, read Beatific Scorn’s color order, avoid Voidshaker, and stack for Antipressure.",
      "Blighted Despot: Scarmiglione: avoid Rotten Rampage’s repeated Brain Rot, use walls against Blighted Bedevilment, dodge Bladework then Sweep, and kill Necroserfs before Creeping Decay completes."
    ],
    "roles": {
      "tank": [
        "Mitigate Hush and Firedamp; keep Voidshaker and Blighted Sweep oriented away from the party.",
        "Tank Necroserfs while watching Scarmiglione’s Power gauge and preserve knockback prevention for Bedevilment if needed."
      ],
      "healer": [
        "Cleanse Eye of Troia’s Doom and recover Cursed Echo’s Bleeding; heal Eye of Troia and Cursed Echo party damage.",
        "Plan strong recovery for a fast Corruptor’s Pitch and heal players who accumulate Brain Rot."
      ],
      "dps": [
        "Destroy tethered or fusing Evil Dreamers before Endless Nightmare finishes.",
        "Burn every Necroserf during Creeping Decay; a full Power gauge makes Corruptor’s Pitch lethal."
      ]
    },
    "tankFlags": [
      "Tankbuster",
      "Major mitigation",
      "Add priority"
    ],
    "tags": [
      "Gaze",
      "Doom",
      "DPS gauge"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/The_Fell_Court_of_Troia_(Duty)"
  },
  {
    "id": "lapis-manalis",
    "name": "Lapis Manalis",
    "expansion": "EW",
    "type": "dungeon",
    "level": 90,
    "partySize": 4,
    "mode": "Normal",
    "roulette": "High-level Dungeons",
    "patch": "6.3",
    "bosses": [
      "Albion",
      "Galatea Magna",
      "Drowned King: Cagnazzo"
    ],
    "summary": "Use ice chunks against Albion’s roar, soak Galatea’s meteors while avoiding gazes, and kill Cagnazzo’s Fearsome Flotsam.",
    "general": [
      "Albion: read snowfall and rumbling messages for charging herds, avoid the named Slam cleave, spread Icy Throes, and hide behind an ice chunk for Roar of Albion.",
      "Galatea Magna: move out then in for Waxing Cycle and reverse that for Waning Cycle, dodge Soul Scythe and portal crosses, soak Tenebrism’s four meteors, then look away from other players.",
      "Drowned King: Cagnazzo: avoid the outer Dropsy ring and Body Slam, repeat Hydraulic Ram’s telegraph order, resolve Cursed Tide debuffs, and destroy four Fearsome Flotsam before Power reaches 100."
    ],
    "roles": {
      "tank": [
        "Mitigate Albion’s Embrace and Void Torrent; avoid dragging Cagnazzo’s line buster through the party.",
        "Tank Fearsome Flotsam away from targeted circles and keep portal cones oriented safely during Voidcleaver."
      ],
      "healer": [
        "Heal Soul Nebula, Stygian Deluge, and Tsunami; cleanse Scarecrow Chase’s Doom quickly.",
        "Top Hydrofall and Spring Tide stack targets and recover anyone petrified after Tenebrism."
      ],
      "dps": [
        "Soak one Tenebrism meteor each and look away before the final soak resolves.",
        "Kill all four Fearsome Flotsam quickly and place Cursed Tide’s spread and stack markers without overlapping."
      ]
    },
    "tankFlags": [
      "Tankbuster",
      "Mitigation",
      "Add priority"
    ],
    "tags": [
      "Soak towers",
      "Gaze",
      "DPS gauge"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/Lapis_Manalis"
  },
  {
    "id": "the-aetherfont",
    "name": "The Aetherfont",
    "expansion": "EW",
    "type": "dungeon",
    "level": 90,
    "partySize": 4,
    "mode": "Normal",
    "roulette": "High-level Dungeons",
    "patch": "6.4",
    "bosses": [
      "Lyngbakr",
      "Arkas",
      "Slumbering Scourge: Octomammoth"
    ],
    "summary": "Manage Lyngbakr’s crystals, avoid Arkas’s delayed lightning, and read Octomammoth’s platform-wide tentacle combinations.",
    "general": [
      "Lyngbakr: get behind Tidal Breath, spread Floodstide, and note crystal sizes because Upsweep makes them detonate after Body Slam.",
      "Arkas: dodge Lightning Leap and Spinning Claw’s circles plus delayed floor lines, move through Lightning Rampage’s four jumps, and stack Lightning Claw away from electrified patches.",
      "Slumbering Scourge: Octomammoth: choose a platform safe from Clearout and Tidal Breath, avoid the center ring for Vivid Eyes, use bridges for Saline Spit, and watch crystal tethers for Telekinesis."
    ],
    "roles": {
      "tank": [
        "Mitigate Sonic Bloop and Ripper Claw; position Lyngbakr and Arkas so frontal breath and leaps do not sweep the party.",
        "During Breathstroke, keep the boss’s facing and your platform’s single tentacle in view before committing to a safe spot."
      ],
      "healer": [
        "Heal Upsweep, Battle Cry, Electric Eruption, and Tidal Roar; recover players clipped by late lightning explosions.",
        "Top Lightning Claw’s stack target and pre-shield platform combinations such as Breathstroke."
      ],
      "dps": [
        "Spread Water Drop and targeted circles without blocking bridge safe spots.",
        "Read both tentacles and boss facing during Breathstroke rather than assuming the usual platform remains safe."
      ]
    },
    "tankFlags": [
      "Tankbuster",
      "Mitigation",
      "Positioning"
    ],
    "tags": [
      "Platform hazards",
      "Delayed lightning",
      "Crystal AoEs"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/The_Aetherfont"
  },
  {
    "id": "the-lunar-subterrane",
    "name": "The Lunar Subterrane",
    "expansion": "EW",
    "type": "dungeon",
    "level": 90,
    "partySize": 4,
    "mode": "Normal",
    "roulette": "High-level Dungeons",
    "patch": "6.5",
    "bosses": [
      "Dark Elf",
      "Damcyan Antlion",
      "Memoriate: Durante"
    ],
    "summary": "Remember Dark Elf’s hidden staves, use pillars during Damcyan Antlion’s charges, and read Durante’s orb grid and fang lines.",
    "general": [
      "Dark Elf: remember Hexing Staves’ cross-shaped lines after Sorcerous Shroud hides them, avoid Shadowy Sigil’s called shape, spread Void Dark II, and cleanse Ruinous Confluence’s Doom.",
      "Damcyan Antlion: use anti-knockback or positioning for Landslip, watch pillars marked during Antlion March, and leave Earthen Geyser’s quicksand before Six Fulms Under expires.",
      "Memoriate: Durante: dodge Duplicitous Battery’s spirals, move with Contrapasso’s orb arrows into the one safe grid section, avoid Twilight Phase’s fangs and Death’s Journey’s narrow cones."
    ],
    "roles": {
      "tank": [
        "Mitigate Staff Smite and Arcane Edge; avoid Hard Slash when Durante charges to the wall.",
        "Position Damcyan Antlion so its charges and collapsing pillars leave safe lanes after Landslip."
      ],
      "healer": [
        "Cleanse Dark Elf’s Doom quickly, especially with Dark Whispers stacks shortening later timers.",
        "Heal Abyssal Outburst, Sandblast, Old Magic, and Contrapasso; move the Earthen Geyser healer target out of quicksand early."
      ],
      "dps": [
        "Memorize staff positions before they vanish and move only after confirming Shadowy Sigil’s safe tiles.",
        "For Contrapasso, watch every orb arrow and find the single safe 3×3 grid section before the explosions."
      ]
    },
    "tankFlags": [
      "Tankbuster",
      "Mitigation",
      "Cleanse"
    ],
    "tags": [
      "Hidden AoEs",
      "Collapsing pillars",
      "Orb grids"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/The_Lunar_Subterrane"
  }
];

if (typeof module !== "undefined" && module.exports) {
  module.exports = EW_DUNGEONS;
}
