const ARR_DUNGEONS = [
  {
    id: "sastasha",
    name: "Sastasha",
    expansion: "ARR",
    type: "dungeon",
    level: 15,
    partySize: 4,
    mode: "Normal",
    roulette: "Leveling",
    bosses: ["Chopper", "Captain Madison", "Denn the Orcatoothed"],
    summary: "Control Captain Madison's add waves and click Denn's bubbling grates to prevent extra spawns.",
    general: [
      "Captain Madison: kill the Scurvy Dogs that join at 50% HP and avoid the crew's frontal attacks.",
      "Denn: click bubbling grates to prevent adds, or gather and defeat any that spawn; avoid Hydroball's cone."
    ],
    roles: {
      tank: ["Heavy Swing and Fast Blade target the main player—use mitigation and gather spawned adds without losing Denn."],
      healer: ["Cleanse Accuracy Down from Sandslinger and Silence from Hydroball; keep the tank healthy during add waves."],
      dps: ["Click bubbling grates when safe and kill Scurvy Dogs and other adds quickly; avoid frontal cones."]
    },
    tankFlags: ["Mitigation", "Add tanking"],
    tags: ["Add control", "Cleanse", "Positioning"],
    source: "https://ffxiv.consolegameswiki.com/wiki/Sastasha"
  },
  {
    id: "tam-tara-deepcroft",
    name: "The Tam-Tara Deepcroft",
    expansion: "ARR",
    type: "dungeon",
    level: 16,
    partySize: 4,
    mode: "Normal",
    roulette: "Leveling",
    bosses: ["Void Soulcounter", "Galvanth the Dominator"],
    summary: "Interrupt Void Soulcounter's lightning and kill the imps tethering Galvanth to remove his invincibility.",
    general: [
      "Void Soulcounter: interrupt Enthunder when assigned and avoid Comdemnation's cone.",
      "Galvanth: kill Inconspicuous Imps tethered to the boss to make him vulnerable; avoid Mind Blast's paralysis."
    ],
    roles: {
      tank: ["Dark Orb and Drain Touch target the main player; mitigate Drain Touch's lifesteal and keep Galvanth positioned while DPS frees him."],
      healer: ["Cleanse Paralysis from Mind Blast and heal through Drain Touch and the remaining add waves."],
      dps: ["Prioritize imps tethered to Galvanth, then other adds; interrupt Enthunder when assigned."]
    },
    tankFlags: ["Mitigation", "Add tanking"],
    tags: ["Invulnerability", "Interrupts", "Add priority"],
    source: "https://ffxiv.consolegameswiki.com/wiki/The_Tam-Tara_Deepcroft"
  },
  {
    id: "copperbell-mines",
    name: "Copperbell Mines",
    expansion: "ARR",
    type: "dungeon",
    level: 17,
    partySize: 4,
    mode: "Normal",
    roulette: "Leveling",
    bosses: ["Kottos", "Ichorous Ire", "Gyges the Great"],
    summary: "Mitigate the giants' tankbusters and dodge their leap, donut, cone, and slime-split mechanics.",
    general: [
      "Kottos and Gyges: dodge Lumbering Leap, Gigantic Swing, Gigantic Smash, and Colossal Slam.",
      "Ichorous Ire: move out of Syrup and handle the Ichorous Drips created when the boss splits."
    ],
    roles: {
      tank: ["Grand Slam on Kottos and Gyges, and Fluid Spread on Ichorous Ire, are tankbusters—mitigate them and face Colossal Slam away."],
      healer: ["Top the tank before Grand Slam and Fluid Spread; heal through Burst from the split drips while avoiding Syrup."],
      dps: ["Spread for Syrup and Catapult, move into Gyges' hitbox for Gigantic Swing, and kill split drips quickly."]
    },
    tankFlags: ["Tankbuster", "Mitigation"],
    tags: ["Tankbuster", "AoE sequences", "Add priority"],
    source: "https://ffxiv.consolegameswiki.com/wiki/Copperbell_Mines"
  },
  {
    id: "halatali",
    name: "Halatali",
    expansion: "ARR",
    type: "dungeon",
    level: 20,
    partySize: 4,
    mode: "Normal",
    roulette: "Leveling",
    bosses: ["Firemane", "Thunderclap Guivre", "Tangata"],
    summary: "Use the slopes during Thunderclap's electrified water and kill Tangata's fire wisps to disable his shield.",
    general: [
      "Firemane: move into the first cone set to avoid the second.",
      "Thunderclap Guivre: retreat to the dirt slopes when the water electrifies.",
      "Tangata: kill fire wisps to remove Burning Ward; for Plain Pound, stand outside the first circle then move in."
    ],
    roles: {
      tank: ["Burning Bolt, Levinfang, and Straight Punch are tankbusters—mitigate them and face the bosses away from the party."],
      healer: ["Heal through Firewater and wisp AoEs, cleanse applicable debuffs, and keep the tank topped for Straight Punch."],
      dps: ["Prioritize Tangata's fire wisps to disable his shield and dodge the multi-stage Fireflow and Plain Pound AoEs."]
    },
    tankFlags: ["Tankbuster", "Mitigation"],
    tags: ["Tankbuster", "Invulnerability", "Positioning"],
    source: "https://ffxiv.consolegameswiki.com/wiki/Halatali"
  },
  {
    id: "thousand-maws-toto-rak",
    name: "The Thousand Maws of Toto-Rak",
    expansion: "ARR",
    type: "dungeon",
    level: 24,
    partySize: 4,
    mode: "Normal",
    roulette: "Leveling",
    bosses: ["Coeurl O' Nine Tails", "Graffias"],
    summary: "Avoid Graffias' poison pods and kill its exposed tail at 50% HP to remove Deadly Thrust.",
    general: [
      "Coeurl O' Nine Tails: spread against Acid Mist and cleanse its Poison.",
      "Graffias: avoid goo and Fleshy Pods; at 50% HP, kill the tail to remove Deadly Thrust and grant the boss Vulnerability Up."
    ],
    roles: {
      tank: ["Mitigate Realm Shaker and keep Graffias positioned so the party can attack its tail while avoiding poison puddles."],
      healer: ["Cleanse Poison from Acid Mist and Pod Burst, avoid the Leaden goo, and heal through Realm Shaker."],
      dps: ["Kill Fleshy Pods and Comesmite adds, then focus the tail at 50% HP; avoid Deadly Thrust puddles."]
    },
    tankFlags: ["Mitigation", "Positioning"],
    tags: ["Cleanse", "Add priority", "Poison"],
    source: "https://ffxiv.consolegameswiki.com/wiki/The_Thousand_Maws_of_Toto-Rak"
  },
  {
    id: "haukke-manor",
    name: "Haukke Manor",
    expansion: "ARR",
    type: "dungeon",
    level: 28,
    partySize: 4,
    mode: "Normal",
    roulette: "Leveling",
    bosses: ["Manor Claviger", "Manor Jester and Manor Steward", "Lady Amandine"],
    summary: "Interrupt the manor's casters, look away from Sentry gaze attacks, and kill Lady Amandine's Handmaiden.",
    general: [
      "Claviger: face Sweet Steel away and interrupt Void Fire or Dark Mist. Jester and Steward: kill the Jester first.",
      "Lady Amandine: look away from Sentry gaze attacks, kill the Lady's Handmaiden, and interrupt Void Thunder III."
    ],
    roles: {
      tank: ["Face Claviger's cleave away; Void Thunder III is an interruptible tankbuster—mitigate or stun it and keep clear of Sentry lines."],
      healer: ["Keep the tank topped for Void Thunder III and heal through Dark Mist and the boss's other spell damage."],
      dps: ["Kill Jester before Steward and Handmaiden before Amandine; look away from gaze attacks and interrupt assigned casts."]
    },
    tankFlags: ["Tankbuster", "Interrupts", "Positioning"],
    tags: ["Tankbuster", "Interrupts", "Gaze"],
    source: "https://ffxiv.consolegameswiki.com/wiki/Haukke_Manor"
  },
  {
    id: "brayfloxs-longstop",
    name: "Brayflox's Longstop",
    expansion: "ARR",
    type: "dungeon",
    level: 32,
    partySize: 4,
    mode: "Normal",
    roulette: "Leveling",
    bosses: ["Great Yellow Pelican", "Inferno Drake", "Hellbender", "Aiatar"],
    summary: "Free players from Queer Bubbles, cleanse the swamp's poisons, and dodge Aiatar's sequential poison pods.",
    general: [
      "Great Yellow Pelican and Hellbender: cleanse Poison and Paralysis; kill Queer Bubble adds to free and cleanse imprisoned players.",
      "Aiatar: mitigate Salivous Snap and dodge Toxic Vomit by moving into the first pod set after it explodes."
    ],
    roles: {
      tank: ["Pick up the Tempest Biast, mitigate Salivous Snap, and face Stagnant Spray and Dragon Breath away; lure Aiatar out of poison."],
      healer: ["Esuna Poison, Paralysis, and Magic Vulnerability Up; cleanse bubble debuffs after the add dies and heal Salivous Snap."],
      dps: ["Kill Queer Bubbles and Violet Back adds, then dodge Aiatar's pods by moving into the first set after it explodes."]
    },
    tankFlags: ["Tankbuster", "Mitigation", "Add tanking"],
    tags: ["Cleanse", "Add priority", "Poison"],
    source: "https://ffxiv.consolegameswiki.com/wiki/Brayflox%27s_Longstop"
  },
  {
    id: "sunken-temple-qarn",
    name: "The Sunken Temple of Qarn",
    expansion: "ARR",
    type: "dungeon",
    level: 35,
    partySize: 4,
    mode: "Normal",
    roulette: "Leveling",
    bosses: ["Teratotaur", "Temple Guardian", "Adjudicator"],
    summary: "Kill Final Sting bees, cleanse Doom on glowing plates, destroy the Guardian's Soulstone, and burst Mythril Verges.",
    general: [
      "Teratotaur: kill Dung Wespes quickly and step on the orange plate to remove Doom.",
      "Temple Guardian: destroy its Golem Soulstone.",
      "Adjudicator: kill Mythril Verges before they gain too much Haste and free chained players before Verge Pulse hits."
    ],
    roles: {
      tank: ["Triclip and Looming Judgment are tankbusters—mitigate them; keep Teratotaur near the plates and face Guardian cones away."],
      healer: ["Cleanse Physical Vulnerability Up, Poison, and Blind; heal Obliterate and Creeping Darkness while keeping the tank topped."],
      dps: ["Final Sting adds, the Soulstone, and Mythril Verges are priority targets; free chained allies and dodge their line AoEs."]
    },
    tankFlags: ["Tankbuster", "Mitigation"],
    tags: ["Doom", "Invulnerability", "Add priority"],
    source: "https://ffxiv.consolegameswiki.com/wiki/The_Sunken_Temple_of_Qarn"
  },
  {
    id: "cutters-cry",
    name: "Cutter's Cry",
    expansion: "ARR",
    type: "dungeon",
    level: 38,
    partySize: 4,
    mode: "Normal",
    roulette: "Leveling",
    bosses: ["Myrmidon Princess", "Giant Tunnel Worm", "Chimera"],
    summary: "Spread when the worm submerges and read the Chimera's eyes: violet means move in, blue means move out.",
    general: [
      "Myrmidon Princess: kill her adds, especially the tethered Marshal.",
      "Giant Tunnel Worm: spread when submerged and cleanse Sludge.",
      "Chimera: face it away; violet eyes mean move into melee for Dragon's Voice, while blue eyes mean move out for Ram's Voice."
    ],
    roles: {
      tank: ["Mitigate Trap Jaws and face the Chimera's Lion's Breath away; keep the worm positioned so the party can spread safely."],
      healer: ["Cleanse Sludge, Paralysis, Heavy, and the Chimera's other debuffs; heal through Sandstorm and Earthbreak."],
      dps: ["Kill Myrmidon adds, avoid sand traps, move in for violet eyes and out for blue, and guide Cacophony's orb away."]
    },
    tankFlags: ["Mitigation", "Positioning"],
    tags: ["Cleanse", "Positioning", "Add priority"],
    source: "https://ffxiv.consolegameswiki.com/wiki/Cutter%27s_Cry"
  },
  {
    id: "stone-vigil",
    name: "The Stone Vigil",
    expansion: "ARR",
    type: "dungeon",
    level: 41,
    partySize: 4,
    mode: "Normal",
    roulette: "Leveling",
    bosses: ["Chudo-Yudo", "Koshchei", "Isgebind"],
    summary: "Stay behind the dragons, read Koshchei's typhoon lanes, and avoid Isgebind's glowing ice strips.",
    general: [
      "Chudo-Yudo: non-tanks stay behind him.",
      "Koshchei: move into the empty typhoon lane, then behind the first pair for the second.",
      "Isgebind: avoid blue Cauterize strips, spread for Sheets of Ice, and move out of the center for Touchdown."
    ],
    roles: {
      tank: ["Spiked Tail is a tankbuster—mitigate it and keep other players clear; face both dragons' breath attacks away."],
      healer: ["Cleanse Frostbite and heal through Rime Wreath and Touchdown while keeping the tank topped for Spiked Tail."],
      dps: ["Stay behind the dragons, read the typhoon lanes, and avoid blue ice strips and targeted circles."]
    },
    tankFlags: ["Tankbuster", "Mitigation"],
    tags: ["Tankbuster", "Positioning", "AoE sequences"],
    source: "https://ffxiv.consolegameswiki.com/wiki/The_Stone_Vigil"
  },
  {
    id: "dzemael-darkhold",
    name: "Dzemael Darkhold",
    expansion: "ARR",
    type: "dungeon",
    level: 44,
    partySize: 4,
    mode: "Normal",
    roulette: "Leveling",
    bosses: ["All-seeing Eye", "Taulurd", "Batraal"],
    summary: "Read Void Matter's safe zones and kill Batraal's crystals while aiming Desolation away from the party.",
    general: [
      "All-seeing Eye: dodge to the center after the wall AoEs, then out before the final center blast.",
      "Taulurd: spread from Deepvoid Slave Firewater.",
      "Batraal: kill linked crystals to remove invulnerability; targeted players must not aim Desolation at the party."
    ],
    roles: {
      tank: ["Mitigate Grim Fate and heavy frontal attacks; face Taulurd and Batraal away while keeping crystal mechanics accessible."],
      healer: ["Heal Eyes on Me, Boulderdash, and Grim Halo; keep the tank topped for Grim Fate and avoid Desolation yourself."],
      dps: ["Kill Batraal's crystals immediately, spread from Firewater, and aim Desolation away when targeted."]
    },
    tankFlags: ["Mitigation", "Positioning"],
    tags: ["Invulnerability", "Positioning", "AoE sequences"],
    source: "https://ffxiv.consolegameswiki.com/wiki/Dzemael_Darkhold"
  },
  {
    id: "aurum-vale",
    name: "The Aurum Vale",
    expansion: "ARR",
    type: "dungeon",
    level: 47,
    partySize: 4,
    mode: "Normal",
    roulette: "Leveling",
    bosses: ["Locksmith", "Coincounter", "Miser's Mistress"],
    summary: "Eat Morbol Fruit at 2–3 stacks, read Coincounter's mace tells, and kill Miser's strange fruit before they hatch.",
    general: [
      "Locksmith and Miser's Mistress: consume Morbol Fruit at 2–3 stacks to remove Gold Lung, Burrs, or Bad Breath.",
      "Coincounter: one hand means a frontal cone; two hands means a close-range circle. Miser: kill strange fruits before they hatch."
    ],
    roles: {
      tank: ["Mitigate Hundred Lashings and frontal cleaves; face Coincounter and Miser away and avoid the 100-Tonze Swing."],
      healer: ["Bad Breath can silence you—use fruit rather than relying on Esuna; heal Burr Burrow and keep players out of Goldbile."],
      dps: ["Eat fruit at 2–3 stacks, kill strange fruits and seedlings immediately, and avoid Bad Breath and Vine Probe cones."]
    },
    tankFlags: ["Mitigation", "Positioning"],
    tags: ["Cleanse", "Add priority", "Positioning"],
    source: "https://ffxiv.consolegameswiki.com/wiki/The_Aurum_Vale"
  },
  {
    id: "praetorium",
    name: "The Praetorium",
    expansion: "ARR",
    type: "dungeon",
    level: 50,
    partySize: 4,
    mode: "Normal",
    roulette: "Main Scenario",
    bosses: ["Mark II Magitek Colossus", "Nero tol Scaeva", "Gaius van Baelsar"],
    summary: "Dodge Nero's knockbacks and Gaius' cross-shaped lasers, then kill the Phantom Gaius before the final enrage.",
    general: [
      "Colossus: spread for Prototype Laser Beta and dodge moving lasers. Nero: stack for Augmented Shatter, center for Augmented Suffering, and kill the Death Claw.",
      "Gaius: dodge Terminus Est and Phantasmata; kill all four Phantom Gaius before Veni Vidi Vici reaches 100%."
    ],
    roles: {
      tank: ["Spine Shatter and Innocence are tankbusters—mitigate them and avoid Iron Uprising's knockback into the electrical field."],
      healer: ["Ceruleum Vent and Horrida Bella are unavoidable raid damage; plan healing for the final Horrida Bella spam and tankbusters."],
      dps: ["Kill the Death Claw and Phantom Gaius quickly, stack only for assigned mechanics, and spread for Beta and Hand of the Empire."]
    },
    tankFlags: ["Tankbuster", "Mitigation", "Knockback"],
    tags: ["Tankbuster", "Raid damage", "DPS check"],
    source: "https://ffxiv.consolegameswiki.com/wiki/The_Praetorium"
  },
  {
    id: "wanderers-palace",
    name: "The Wanderer's Palace",
    expansion: "ARR",
    type: "dungeon",
    level: 50,
    partySize: 4,
    mode: "Normal",
    roulette: "High-level Dungeons",
    bosses: ["Keeper of Halidom", "Giant Bavarois", "Tonberry King"],
    summary: "Control Bavarois adds and limit Tonberry deaths so the Tonberry King does not gain too many Rancor stacks.",
    general: [
      "Keeper: spread for Inhale and avoid Moldy Phlegm. Giant Bavarois: kill Purple and White adds quickly.",
      "Tonberry King: stay in melee to avoid Scourge of Nym, limit add deaths to control Rancor, and avoid the final Slashers."
    ],
    roles: {
      tank: ["Keep Tonberry King in melee range and mitigate Sharpened Knife; face Keeper's frontal attacks away and split large trash pulls."],
      healer: ["Cleanse Reduced Immunity, Poison, Heavy, Paralysis, and Windburn as needed; heal Everybody's Grudge according to Rancor stacks."],
      dps: ["Prioritize Purple and White Bavarois, avoid killing unnecessary Tonberries, and stay away from Slashers while burning the king."]
    },
    tankFlags: ["Mitigation", "Positioning"],
    tags: ["Add control", "Cleanse", "Raid damage"],
    source: "https://ffxiv.consolegameswiki.com/wiki/The_Wanderer%27s_Palace"
  },
  {
    id: "amdapor-keep",
    name: "Amdapor Keep",
    expansion: "ARR",
    type: "dungeon",
    level: 50,
    partySize: 4,
    mode: "Normal",
    roulette: "High-level Dungeons",
    bosses: ["Lunatic Priest and Psycheflayer", "Demon Wall", "Anantaboga"],
    summary: "Control marionettes, read Demon Wall's middle-and-sides pattern, and hide behind statues for Imminent Catastrophe.",
    general: [
      "Psycheflayer: kill Stone and Marble Marionettes and avoid Megalith's Plaincracker. Demon Wall: use edges for middle, center for sides and Repel.",
      "Anantaboga: flank the boss, hide behind statues for Imminent Catastrophe, and move Plague Dance orbs away from others."
    ],
    roles: {
      tank: ["Pull Psycheflayer toward the right wall and face Anantaboga away from the group; mitigate heavy main-target attacks."],
      healer: ["Cleanse Disease and Paralysis; heal Mind Melt and Repel while keeping players safely behind statues during Catastrophe."],
      dps: ["Kill Marionettes and Bloodlapper, interrupt Obliterate and Thunderstorm, and move Plague Dance orbs away from allies."]
    },
    tankFlags: ["Mitigation", "Positioning"],
    tags: ["Line of sight", "Add priority", "Cleanse"],
    source: "https://ffxiv.consolegameswiki.com/wiki/Amdapor_Keep"
  },
  {
    id: "pharos-sirius",
    name: "Pharos Sirius",
    expansion: "ARR",
    type: "dungeon",
    level: 50,
    partySize: 4,
    mode: "Normal",
    roulette: "High-level Dungeons",
    bosses: ["Symond the Unsinkable", "Zu", "Tyrant", "Siren"],
    summary: "Manage Corrupting Crystal stacks, control Zu's egg kills, and free players imprisoned by Siren's adds.",
    general: [
      "Symond: spread and run away at three Corrupting Crystal stacks. Zu: kill only one threatening egg, or none, and kill adds while she is airborne.",
      "Siren: free players from Sergeants, heal the Deathly Verse target to full, and stand in the center for Deathly Cadenza."
    ],
    roles: {
      tank: ["Face Zu, Tyrant, and Siren away; pick up adds, kite Sergeants, and mitigate Song of Torment and other heavy hits."],
      healer: ["Cleanse Bleeding and Reduced Immunity; heal the Deathly Verse target to full within 12 seconds and prepare for AoE healing."],
      dps: ["Control egg kills carefully, kill Zombie War Hounds and imprisoning adds, and avoid Corrupting Crystal explosions."]
    },
    tankFlags: ["Mitigation", "Add tanking"],
    tags: ["Add control", "Cleanse", "Healing check"],
    source: "https://ffxiv.consolegameswiki.com/wiki/Pharos_Sirius"
  },
  {
    id: "copperbell-mines-hard",
    name: "Copperbell Mines (Hard)",
    expansion: "ARR",
    type: "dungeon",
    level: 50,
    partySize: 4,
    mode: "Hard",
    roulette: "High-level Dungeons",
    bosses: ["Hecatoncheir Mastermind", "Gogmagolem and Biggy", "Ouranos"],
    summary: "Kill Flambeau bombs, operate the blasting device, and use Crystallized Rock to distract Ouranos' Sand Worm.",
    general: [
      "Mastermind: kill Flambeau before it reaches fire or self-destructs. Gogmagolem: drop Waymaker bombs in its path and kill Kindling Sprites.",
      "Ouranos: kill Giga adds and assign someone to drop Crystallized Rock when the Sand Worm searches for fodder."
    ],
    roles: {
      tank: ["Face Plaincracker and Ouranos' frontal attacks away and mitigate heavy hits while the assigned carrier handles bombs or rocks."],
      healer: ["Heal Darkfire and bomb damage, keep the assigned carrier alive, and top the tank for Plaincracker."],
      dps: ["Prioritize Flambeau, Kindling Sprites, and Giga adds; perform bomb or rock assignments and avoid Self-Destruct AoEs."]
    },
    tankFlags: ["Mitigation", "Positioning"],
    tags: ["Duty action", "Add priority", "DPS check"],
    source: "https://ffxiv.consolegameswiki.com/wiki/Copperbell_Mines_(Hard)"
  },
  {
    id: "haukke-manor-hard",
    name: "Haukke Manor (Hard)",
    expansion: "ARR",
    type: "dungeon",
    level: 50,
    partySize: 4,
    mode: "Hard",
    roulette: "High-level Dungeons",
    bosses: ["Manor Jester", "Ash", "Halicarnassus"],
    summary: "Race Halicarnassus' add waves before absorption to limit Blood Rain, and avoid burning her too quickly before Amandine spawns.",
    general: [
      "Manor Jester: cleanse Slow and avoid ice patches.",
      "Ash: avoid spirit cutters and swords, kill adds, and cleanse Paralysis.",
      "Halicarnassus: bring each add wave to zero before absorption; manage boss HP so Lady Amandine spawns and can be defeated safely."
    ],
    roles: {
      tank: ["Face Ash and Halicarnassus away, mitigate Blood Rain and Void Fire, and drag the boss to the center for the final phase."],
      healer: ["Cleanse Slow and Paralysis, pre-shield for Blood Rain, and heal through Dark Mist and the Beguiling Mist phase."],
      dps: ["Bring each add wave to zero before absorption, use Limit Break on Amandine if assigned, and avoid overburning the boss early."]
    },
    tankFlags: ["Mitigation", "Raid damage"],
    tags: ["DPS check", "Raid damage", "Add priority"],
    source: "https://ffxiv.consolegameswiki.com/wiki/Haukke_Manor_(Hard)"
  },
  {
    id: "lost-city-amdapor",
    name: "The Lost City of Amdapor",
    expansion: "ARR",
    type: "dungeon",
    level: 50,
    partySize: 4,
    mode: "Normal",
    roulette: "High-level Dungeons",
    bosses: ["Decaying Gourmand", "Arioch", "Diabolos"],
    summary: "Free devoured players, let the tank gain Scale Flakes, and use matching doors to avoid Diabolos' Ruinous Omen.",
    general: [
      "Gourmand: kill Voracious Maw to free the devoured player. Arioch: the tank kills Ranch Wamoura to gain Scale Flakes and make the boss targetable.",
      "Diabolos: mark matching doors and use Voidbound transportation during Ruinous Omen; keep Graviball away from doors and allies."
    ],
    roles: {
      tank: ["Kill Ranch Wamoura yourself to gain Scale Flakes and hold Arioch; mitigate Camisado and face Diabolos' cleaves away."],
      healer: ["Cleanse Poison and Heavy, heal Eerie Soundwave and Ruinous Omen, and top the party before door transportation."],
      dps: ["Kill Voracious Maw, keep Graviball away from doors and allies, and open the matching door during Ruinous Omen."]
    },
    tankFlags: ["Tankbuster", "Mitigation", "Add tanking"],
    tags: ["Tankbuster", "Duty action", "Raid damage"],
    source: "https://ffxiv.consolegameswiki.com/wiki/The_Lost_City_of_Amdapor"
  },
  {
    id: "halatali-hard",
    name: "Halatali (Hard)",
    expansion: "ARR",
    type: "dungeon",
    level: 50,
    partySize: 4,
    mode: "Hard",
    roulette: "High-level Dungeons",
    bosses: ["Pyracmon", "Catoblepas", "Silent Moss and allies", "Mumuepo and Narasimha"],
    summary: "Use Manawall against Pyracmon, activate every orb for Demonic Eye, and free chained players with Thal's Scepter.",
    general: [
      "Pyracmon: activate the Mammet lever for Manawall before 1000 Tonze Swing.",
      "Catoblepas: each player activates an orb for Demonic Eye.",
      "Final fights: kill the enemy healer and Mumuepo first; use Thal's Scepter to free chained players before Thal's Fury finishes."
    ],
    roles: {
      tank: ["Kite the random-target Lancer and pick up Mumuepo and Narasimha; mitigate cyclops swings and avoid Narasimha's rear tail swipe."],
      healer: ["Keep the tank alive while adds are kited, heal Thal's Fury and room AoEs, and activate assigned orbs or levers."],
      dps: ["Kill the enemy healer first, then Mumuepo; activate assigned objects and burn Catoblepas' eye before it turns red."]
    },
    tankFlags: ["Mitigation", "Add tanking"],
    tags: ["Duty action", "Add priority", "Interrupts"],
    source: "https://ffxiv.consolegameswiki.com/wiki/Halatali_(Hard)"
  },
  {
    id: "brayfloxs-longstop-hard",
    name: "Brayflox's Longstop (Hard)",
    expansion: "ARR",
    type: "dungeon",
    level: 50,
    partySize: 4,
    mode: "Hard",
    roulette: "High-level Dungeons",
    bosses: ["Illuminati Commander", "Magitek Vangob G-III", "Gobmachine G-VI"],
    summary: "Move Vangob out of ceruleum and knock Gobmachine's bombs away from the center before they explode.",
    general: [
      "Commander: intercept Sniper tethers and dodge cardinal bomb lines. Vangob: tank the boss out of ceruleum before Oversurge and kill Gliders.",
      "Gobmachine: knock small bombs away from the center during intermissions and kill the final Giant Bomb quickly."
    ],
    roles: {
      tank: ["Move Vangob out of ceruleum, mitigate Flame Thrower and rush attacks, and intercept Sniper tethers if assigned."],
      healer: ["Heal Needle Burst and Bombardment, keep players clear of exploding puddles, and top the tank during intermissions."],
      dps: ["Kill Snipers and Gliders, knock small bombs outward, and focus the Giant Bomb and other priority adds quickly."]
    },
    tankFlags: ["Mitigation", "Positioning"],
    tags: ["Positioning", "Add priority", "Duty action"],
    source: "https://ffxiv.consolegameswiki.com/wiki/Brayflox%27s_Longstop_(Hard)"
  },
  {
    id: "hullbreaker-isle",
    name: "Hullbreaker Isle",
    expansion: "ARR",
    type: "dungeon",
    level: 50,
    partySize: 4,
    mode: "Normal",
    roulette: "High-level Dungeons",
    bosses: ["Sasquatch", "Sjoorm", "Kraken"],
    summary: "Protect Sasquatch's bananas, enter Sjoorm's bubbles only for Whirlpool, and move Kraken's tornado markers between platforms.",
    general: [
      "Sasquatch: use a banana to stop Chest Thump and kill monkeys before they eat it.",
      "Sjoorm: enter bubbles only when Whirlpool is cast.",
      "Kraken: kill arms and tentacles; World's End targets move to another platform's far edge, drop the tornado, then return."
    ],
    roles: {
      tank: ["Keep Kraken and its tentacle on one platform when possible, face Wallop away, and mitigate Surface Breach."],
      healer: ["Cleanse Inkblot's Slow and DoT, heal Surface Breach and World's End, and monitor Suppuration from waterspouts."],
      dps: ["Protect the bananas, kill arms then tentacles, and drop World's End tornadoes at the far edges of another platform."]
    },
    tankFlags: ["Mitigation", "Positioning"],
    tags: ["Duty action", "Positioning", "Add priority"],
    source: "https://ffxiv.consolegameswiki.com/wiki/Hullbreaker_Isle"
  },
  {
    id: "tam-tara-deepcroft-hard",
    name: "The Tam-Tara Deepcroft (Hard)",
    expansion: "ARR",
    type: "dungeon",
    level: 50,
    partySize: 4,
    mode: "Hard",
    roulette: "High-level Dungeons",
    bosses: ["Liavinne", "Spare Body", "Avere Bravearm"],
    summary: "Do not attack Liavinne's zombie horde, protect Paiyo Reiyo from orbs, and stop Avere's adds reaching the center.",
    general: [
      "Liavinne: do not attack the zombies; the marked player runs into the horde so the boss's AoE kills them.",
      "Spare Body: intercept orbs before they reach Paiyo Reiyo.",
      "Avere Bravearm: kill crawling zombies before they reach the center and light runes."
    ],
    roles: {
      tank: ["Hold each boss's attention and keep them at the edges away from the NPC or center; mitigate linear attacks and Red Wedding."],
      healer: ["Help intercept orbs and heal Bleeding zones; protect the NPC and tank while preparing for Red Wedding's rune stacks."],
      dps: ["Do not damage Liavinne's zombies; the marked player triggers the boss AoE. Kill Spare Body's orbs and Avere's adds quickly."]
    },
    tankFlags: ["Mitigation", "Positioning"],
    tags: ["Add control", "Protect NPC", "Positioning"],
    source: "https://ffxiv.consolegameswiki.com/wiki/The_Tam-Tara_Deepcroft_(Hard)"
  },
  {
    id: "snowcloak",
    name: "Snowcloak",
    expansion: "ARR",
    type: "dungeon",
    level: 50,
    partySize: 4,
    mode: "Normal",
    roulette: "High-level Dungeons",
    bosses: ["Wandil", "Yeti", "Fenrir"],
    summary: "Prevent Frozen stacks, dodge Yeti's snowballs, and hide behind the blue icicle that survives Fenrir's Lunar Cry.",
    general: [
      "Wandil: keep moving to avoid Frozen stacks and kill Frost Bombs.",
      "Yeti: dodge enlarged snowballs and move out then in for Spin.",
      "Fenrir: after the first Lunar Cry, hide behind the icicle that remains blue and move away when it explodes."
    ],
    roles: {
      tank: ["Ecliptic Bite is a very high-damage tankbuster—use major mitigation, face Heavensward Roar away, and prepare for the post-Lunar Cry jump."],
      healer: ["Top the party before Deep Freeze, heal Thousand Year Storm, and cleanse Frostbite after icicle explosions if needed."],
      dps: ["Kill Frost Bombs, avoid enlarged snowballs, and hide behind the icicle that remains blue during Lunar Cry."]
    },
    tankFlags: ["Major tankbuster", "Major mitigation"],
    tags: ["Major mitigation", "Line of sight", "Add priority"],
    source: "https://ffxiv.consolegameswiki.com/wiki/Snowcloak"
  },
  {
    id: "sunken-temple-qarn-hard",
    name: "The Sunken Temple of Qarn (Hard)",
    expansion: "ARR",
    type: "dungeon",
    level: 50,
    partySize: 4,
    mode: "Hard",
    roulette: "High-level Dungeons",
    bosses: ["Damaged Adjudicator", "Sabotender Emperatriz", "Vicegerent to the Warden"],
    summary: "Attack the Adjudicator's glowing core, damage Emperatriz to interrupt 100,000 Needles, and avoid the Warden's mummy curse.",
    general: [
      "Adjudicator: attack the body part with the red core and avoid sand whirlpools. Emperatriz: deal damage to interrupt 100,000 Needles and kill Guardia first.",
      "Warden: avoid mummy contact and tethers; at four Curse of the Mummy stacks, enter a corner sarcophagus."
    ],
    roles: {
      tank: ["Mitigate sword strikes and position the Warden so non-tanks can dodge behind him; have cooldowns ready if the healer is mummified."],
      healer: ["Heal 3,000 Needles and other AoEs while carefully managing Curse of the Mummy stacks and sarcophagus timing."],
      dps: ["Destroy core body parts and Sabotender Guardia, damage Emperatriz to interrupt 100,000 Needles, and avoid mummies."]
    },
    tankFlags: ["Mitigation", "Positioning"],
    tags: ["Interrupts", "Add priority", "Debuff management"],
    source: "https://ffxiv.consolegameswiki.com/wiki/The_Sunken_Temple_of_Qarn_(Hard)"
  },
  {
    id: "keeper-of-the-lake",
    name: "The Keeper of the Lake",
    expansion: "ARR",
    type: "dungeon",
    level: 50,
    partySize: 4,
    mode: "Normal",
    roulette: "High-level Dungeons",
    bosses: ["Einhander", "Magitek Gunship", "Midgardsormr"],
    summary: "Avoid ceruleum tanks and fire puddles, maintain Midgardsormr's stack, and kill Mirage Dragons before Animadversion.",
    general: [
      "Einhander: avoid glowing ceruleum tanks and line AoEs. Gunship: move out of Flame Thrower and its fire puddles, and kill adds.",
      "Midgardsormr: stack for Akh Morn, use the middle ring then center for Antipathy, and kill Mirage Dragons before Animadversion completes."
    ],
    roles: {
      tank: ["Heavy Swing and Condescension are tankbusters—mitigate them and face Admonishment and Flame Thrower away."],
      healer: ["Aero Blast and Disgust are unavoidable raid damage; plan healing and top the tank for Condescension and Inner Turmoil."],
      dps: ["Kill gunship adds and Mirage Dragons quickly, maintain the Akh Morn stack, and dodge Turmoil and Antipathy's stages."]
    },
    tankFlags: ["Tankbuster", "Mitigation"],
    tags: ["Tankbuster", "DPS check", "AoE sequences"],
    source: "https://ffxiv.consolegameswiki.com/wiki/The_Keeper_of_the_Lake"
  },
  {
    id: "wanderers-palace-hard",
    name: "The Wanderer's Palace (Hard)",
    expansion: "ARR",
    type: "dungeon",
    level: 50,
    partySize: 4,
    mode: "Hard",
    roulette: "High-level Dungeons",
    bosses: ["Frumious Koheel Ja", "Slithy Zolool Ja", "Manxome Molaa Ja Ja"],
    summary: "Kill Fire Angon spears, learn the random totem colors, and kite Molaa away from his empowering banners.",
    general: [
      "Koheel Ja: kill Fire Angon spears quickly. Zolool Ja: learn which random totem colors help or harm and avoid Fire Resist Down stacks.",
      "Molaa Ja Ja: move him away from Sacred Standard banners, kill Sacred Idol, and heal Soul Douse targets to full to remove Doom."
    ],
    roles: {
      tank: ["Kite Molaa away from banners and mitigate heavy main-target attacks while keeping him close enough to avoid his large cone."],
      healer: ["Cleanse toad and Heavy where possible, heal Soul Douse targets to full, and avoid stacking Fire Resist Down."],
      dps: ["Kill spears and Sacred Idol immediately, claim only beneficial totems, and spread when affected by Rotting Gas."]
    },
    tankFlags: ["Mitigation", "Positioning"],
    tags: ["Doom", "Add priority", "Debuff management"],
    source: "https://ffxiv.consolegameswiki.com/wiki/The_Wanderer%27s_Palace_(Hard)"
  },
  {
    id: "amdapor-keep-hard",
    name: "Amdapor Keep (Hard)",
    expansion: "ARR",
    type: "dungeon",
    level: 50,
    partySize: 4,
    mode: "Hard",
    roulette: "High-level Dungeons",
    bosses: ["Anchag", "Boogyman", "Ferdiad"],
    summary: "Preserve Anchag's statues, reveal Boogyman with Irradiance, and kill Ferdiad's tethered adds before his AoE consumes the arena.",
    general: [
      "Anchag: hide behind statues for red markers and keep his AoEs and rush attacks away from them.",
      "Boogyman: use Luminescence and Irradiance to reveal him.",
      "Ferdiad: kill tethered adds to stop the growing AoE and destroy Suppuration adds to free trapped players."
    ],
    roles: {
      tank: ["Tank Anchag away from statues and Ferdiad at the edge; mitigate cleaves and help kill tethered adds during the channel."],
      healer: ["Help free trapped players and heal during add waves; keep statue positions clear and top the tank for heavy cleaves."],
      dps: ["Kill Luminescence orbs, Bloodmoon Sacrifice, and tethered Wicked Jesters; destroy Suppuration adds to free allies."]
    },
    tankFlags: ["Mitigation", "Add tanking"],
    tags: ["Line of sight", "Add priority", "DPS check"],
    source: "https://ffxiv.consolegameswiki.com/wiki/Amdapor_Keep_(Hard)"
  }
];

if (typeof module !== "undefined" && module.exports) {
  module.exports = ARR_DUNGEONS;
}
