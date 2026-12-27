//Test
//another test comment
const ARR_ALLIANCE = [
  {
    id: "syrcus-tower",
    name: "Syrcus Tower",
    expansion: "ARR",
    type: "alliance",
    level: 50,
    partySize: 24,
    mode: "Normal",
    roulette: "Alliance Raids",
    bosses: ["Scylla", "Glasya Labolas", "Amon", "Xande"],
    summary:
      "Coordinate elemental orbs, clockwork adds, ice-block cover, and null-gravity zones across the second Crystal Tower raid.",
    general: [
      "Scylla: guide lightning orbs into your assigned pillar, use flame orbs to thaw frozen players, stand in water for Ancient Flare, and gather on charged platforms for Daybreak.",
      "Glasya Labolas: interrupt clockwork power lines and kill the Squires. During Deathstream, use the one-way launch pads and clear the outer platforms.",
      "Amon: kill numbered adds before they reach the boss and drag purple orbs onto Kum Kums to shrink them. Hide behind ice blocks away from Amon for Curtain Call.",
      "Xande: soak golden orbs, destroy meteor Attractors, stack for marked players, then enter null-gravity zones to float through Ancient Quaga.",
    ],
    roles: {
      tank: [
        "Keep each boss in its assigned position and face Amon's heavy Coloatura cleave away from the alliance.",
        "Off-tanks collect Scylla's phase-two adds and Amon's Kum Kums; mitigate heavy boss damage and avoid Xande's Knuckle Press knockback.",
      ],
      healer: [
        "Cleanse Amon's bomb debuff quickly and plan raid recovery for Unholy, Deathstream, Firaga Forte, and Ancient Quake.",
        "Pre-shield before Curtain Call and Ancient Quaga, then recover players after the unavoidable damage.",
      ],
      dps: [
        "Follow the elemental-orb assignments: lightning to pillars and flame to frozen players. Move out of puddles until your own orb has resolved.",
        "Prioritize clockwork, numbered adds, Attractors, and Kichiknebiks. Soak Xande's golden orbs and stack only in your assigned marker.",
      ],
    },
    tankFlags: ["Tankbuster", "Mitigation", "Add tanking"],
    tags: ["Alliance coordination", "Orbs", "Add priority"],
    source: "https://ffxiv.consolegameswiki.com/wiki/Syrcus_Tower",
  },
  {
    id: "world-of-darkness",
    name: "The World of Darkness",
    expansion: "ARR",
    type: "alliance",
    level: 50,
    partySize: 24,
    mode: "Normal",
    roulette: "Alliance Raids",
    bosses: [
      "Angra Mainyu",
      "Five-headed Dragon",
      "Cerberus",
      "Cloud of Darkness",
    ],
    summary:
      "Alternate floor colours, execute the Cerberus stomach assignment, and coordinate comet soaks in the final Crystal Tower raid.",
    general: [
      "Angra Mainyu: alternate red and white floor sections, avoid Doom by turning away or using a glowing platform, and kill all four Final Hourglasses before leaving the final lit quarter.",
      "Five-headed Dragon: kill poison slimes, extra heads, and Prominence orbs. Share marked stacks, pass the Dragonfire Fly tether, and stop all actions during Heatwave.",
      "Cerberus: follow the called strategy. In the common DPS rush, shrink with Gastric Juice, enter the purple pool, and kill the stomach walls; others reattach both Open Fetters. ABC assigns adds, belly, and chains to A, B, and C.",
      "Cloud of Darkness: soak every comet, kill adds before she consumes them, and enter the boxed areas to destroy Hypercharged Clouds before Particle Beam finishes.",
    ],
    roles: {
      tank: [
        "Mitigate Cloud of Darkness's heavy auto-attack and damage-over-time effect; keep players clear of Cerberus's rear Tail Swipe.",
        "In the ABC Cerberus strategy, alliance A tanks Wolfsbane adds away from the raid while the other parties handle belly and chains.",
      ],
      healer: [
        "Keep the tank healthy through Cloud of Darkness's sustained damage and plan recovery for Hourglasses, Radiance, and the cloud phase.",
        "One healer joins the Cerberus DPS rush to sustain the stomach group; outside healers keep enough players alive to reattach the chains.",
      ],
      dps: [
        "Alternate Angra Mainyu's floor colours and prioritize Final Hourglasses and other adds. Follow the called stack and spread markers.",
        "For Cerberus, use Mini before entering the purple pool in a DPS rush, or follow your A, B, or C assignment. Soak comets and burn the boxed clouds quickly.",
      ],
    },
    tankFlags: ["Mitigation", "Add tanking"],
    tags: ["Alliance coordination", "Add priority", "Stacks"],
    source: "https://ffxiv.consolegameswiki.com/wiki/The_World_of_Darkness",
  },
];

if (typeof module !== "undefined" && module.exports) {
  module.exports = ARR_ALLIANCE;
}
