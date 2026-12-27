const SB_ALLIANCE = [
  {
    "id": "the-royal-city-of-rabanastre",
    "name": "The Royal City of Rabanastre",
    "expansion": "SB",
    "type": "alliance",
    "level": 70,
    "partySize": 24,
    "mode": "Normal",
    "roulette": "Alliance Raids",
    "patch": "4.1",
    "bosses": [
      "Mateus",
      "Hashmal",
      "Rofocale",
      "Argath Thadalfus"
    ],
    "summary": "Keep alliances in assigned sectors through Mateus’s ice mechanics, Hashmal’s towers, Rofocale’s charges, and Argath’s reversed demon commands.",
    "general": [
      "Mateus: kill Ice Azers, gather on alliance markers for Unbind, collect two blue orbs, destroy Blizzard III pillars, and use Flume Toad air pockets to clear Breathless.",
      "Hashmal: mitigate Rock Cutter, avoid Extreme Edge’s burning half and falling towers, kill golems and Sand Spheres, and destroy the Command Tower before Landwaster.",
      "Rofocale: watch clone charge order, assign one Archaeodemon per alliance, and avoid Trample and Cry of Victory.",
      "Argath: obey commands on the divine face and reverse them on the demon face, destroy Shards of Emptiness, and avoid the glowing outer edge."
    ],
    "roles": {
      "tank": [
        "Mitigate Rock Cutter, Crush Helm, and Crippling Blow.",
        "Separate Hashmal’s golems and Rofocale’s Archaeodemons by alliance and keep Argath’s cone away from others."
      ],
      "healer": [
        "Heal Quake IV, White Whisper, Heavenly Subjugation, and gauge-based ultimates.",
        "Cleanse Breathless with air pockets rather than waiting for lethal stacks and recover command failures."
      ],
      "dps": [
        "Kill each alliance’s assigned add and all Sand Spheres or Shards of Emptiness quickly.",
        "Read Argath’s face before every Turn or Flee command and move only in the allowed direction during Gnawing Dread."
      ]
    },
    "tankFlags": [
      "Tankbuster",
      "Major mitigation",
      "Add tanking"
    ],
    "tags": [
      "Alliance coordination",
      "Towers",
      "Command reversal"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/The_Royal_City_of_Rabanastre"
  },
  {
    "id": "the-ridorana-lighthouse",
    "name": "The Ridorana Lighthouse",
    "expansion": "SB",
    "type": "alliance",
    "level": 70,
    "partySize": 24,
    "mode": "Normal",
    "roulette": "Alliance Raids",
    "patch": "4.3",
    "bosses": [
      "Famfrit",
      "Belias",
      "Construct 7",
      "Yiazmat"
    ],
    "summary": "Coordinate three alliances through Famfrit’s rain adds, Belias’s clocks, Construct 7’s math, and Yiazmat’s polarity and heart phases.",
    "general": [
      "Famfrit: mitigate Tide Pod, avoid Tsunami’s cone and edge knockback, stack marked players for Dark Cannonade, and kill Dark Rain adds before Water IV.",
      "Belias: read fast then slow Time Eruption clocks, avoid tethers, separate three Gigas adds, and rotate Time Bomb markers before Hellfire.",
      "Construct 7: stay behind it during Dispose, solve each health division or prime-number prompt, and complete alliance-specific add mechanics before Incinerate.",
      "Yiazmat: stand on the opposite color for Magnetic Lysis, remove levitation before Cyclone, kill three Archaeodemons, then destroy the Heart of the Dragon before Solar Storm."
    ],
    "roles": {
      "tank": [
        "Mitigate Rake, Destroy, and other heavy hitters; separate Belias’s Gigas and Yiazmat’s Archaeodemons.",
        "Pass Construct 7 and Yiazmat tethers as required and keep bosses away from alliance edges."
      ],
      "healer": [
        "Heal Water IV, Fire IV, Incinerate, Dust Storm, and gauge-based ultimates.",
        "Top everyone after Construct 7’s Subtract and before Yiazmat’s Cyclone."
      ],
      "dps": [
        "Kill rain adds, Gigas, and Archaeodemons quickly and solve Construct 7’s arithmetic without guessing.",
        "Destroy Yiazmat’s heart as a focused alliance when it appears."
      ]
    },
    "tankFlags": [
      "Tankbuster",
      "Major mitigation",
      "Add tanking"
    ],
    "tags": [
      "Alliance coordination",
      "Arithmetic",
      "Polarity"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/The_Ridorana_Lighthouse"
  },
  {
    "id": "the-orbonne-monastery",
    "name": "The Orbonne Monastery",
    "expansion": "SB",
    "type": "alliance",
    "level": 70,
    "partySize": 24,
    "mode": "Normal",
    "roulette": "Alliance Raids",
    "patch": "4.5",
    "bosses": [
      "Mustadio",
      "Agrias",
      "The Thunder God",
      "Ultima"
    ],
    "summary": "Coordinate duty actions and three alliances through Mustadio’s shot lanes, Agrias’s knights, the Thunder God’s tethers, and Ultima’s demi-Lucavi combinations.",
    "general": [
      "Mustadio: mitigate Arm Shot, avoid mines and handgonne halves, read Maintenance robots, and turn Analysis gaps toward his external position.",
      "Agrias: use Shieldbearer against Judgment Blade and Divine Ruination, Swordbearer against shielded adds, and complete Cleansing Strike and Heavenly Judgment before their gauges fill.",
      "Thunder God: read T.G. Holy Sword’s animation, share Duskblade circles with three players, pass Crush Armor tethers immediately, and kill Colosseum adds before Balance Asunder.",
      "Ultima: dodge Grand Cross and demi-Lucavi combinations, enter the Zodiac Braves’ barrier for Ultimate Illusion, burn Ruination, then handle Demi-Virgo and the Cataclysm maze."
    ],
    "roles": {
      "tank": [
        "Mitigate Arm Shot, Thunder Slash, Crush Helm, and Redemption.",
        "Pass Crush Armor tethers after each hit and control knight adds for each alliance."
      ],
      "healer": [
        "Heal Energy Burst, Divine Light, Cleansing Strike, and Ultima’s repeated raid damage.",
        "Restore Cleansing Strike targets to full HP and keep barrier and maze players alive."
      ],
      "dps": [
        "Use Shieldbearer and Swordbearer only for their called mechanics.",
        "Burn Tainted and Taintless Souls, Colosseum adds, Ruination, and Demi-Virgo threats before their gauges fill."
      ]
    },
    "tankFlags": [
      "Tankbuster",
      "Major mitigation",
      "Add tanking"
    ],
    "tags": [
      "Alliance coordination",
      "Duty actions",
      "Gauge checks"
    ],
    "source": "https://ffxiv.consolegameswiki.com/wiki/The_Orbonne_Monastery"
  }
];

if (typeof module !== "undefined" && module.exports) {
  module.exports = SB_ALLIANCE;
}
