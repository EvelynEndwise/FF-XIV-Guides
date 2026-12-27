const HW_ALLIANCE = [
  {
    id: "void-ark",
    name: "The Void Ark",
    expansion: "HW",
    type: "alliance",
    level: 60,
    partySize: 24,
    mode: "Normal",
    roulette: "Alliance Raids",
    bosses: ["Cetus", "Irminsul and Sawtooth", "Cuchulainn", "Echidna"],
    summary: "Balance paired bosses, use the raised platforms against Cuchulainn, and keep Echidna's three split targets apart.",
    general: [
      "Cetus: kill the Hybodus during Symbiosis and destroy the Hydrocore and its tethered Hydrospheres. Each group takes a ventilator button, prioritizing Pagan's Knots and avoiding electrified buttons.",
      "Irminsul and Sawtooth: keep their HP balanced and use the damage types they are not resisting. Hide behind Irminsul for Shockwave Stomp and break Mucus Bomb tethers to free Seized players.",
      "Cuchulainn: destroy Gyrtower adds, control Foobar portals so he cannot empower Devour, and use raised platforms for Bile Below and Pestilence. Touch Black Phlegm orbs before they explode.",
      "Echidna: use the center safe lane for Sickle Slash and look away from Petrifaction. In the split phase, A, B, and C tanks keep their assigned targets separated because Provoke does not work."
    ],
    roles: {
      tank: ["Mitigate Echidna's Sickle Strike and Abyssal Reaper.", "During Echidna's split, keep your fixed A, B, or C target away from the other two; during Cuchulainn, maintain safe platform positioning."],
      healer: ["Cleanse Electrocution, Poison, and Concussion when possible.", "Plan recovery for Immersion, Cuchulainn's stacking Bleeding, Black Lung, and Echidna's Gehenna."],
      dps: ["Attack Irminsul and Sawtooth with their non-resisted damage types and break mucus tethers.", "Prioritize Hybodus, Hydrocore, Gyrtower, and Black Phlegm objectives, then keep Echidna's split targets separated."]
    },
    tankFlags: ["Tankbuster", "Major mitigation", "Add tanking"],
    tags: ["Shadow of Mhach · 1", "Alliance coordination", "Add priority"],
    source: "https://ffxiv.consolegameswiki.com/wiki/The_Void_Ark"
  },
  {
    id: "weeping-city-of-mhach",
    name: "The Weeping City of Mhach",
    expansion: "HW",
    type: "alliance",
    level: 60,
    partySize: 24,
    mode: "Normal",
    roulette: "Alliance Raids",
    bosses: ["Arachne Eve", "Forgall", "Ozma", "Calofisteri"],
    summary: "Coordinate web drops and Keyknots, survive Ozma's form changes and Ozmashade check, and read Calofisteri's hair blades.",
    general: [
      "Arachne Eve: in the web phase, one group drops through a Spitting Spider hole while others destroy Keyknots and Webmaidens. Absorb blue Earth Aether, destroy purple Deep Earth Aether, and avoid yellow webs.",
      "In Arachne's later phase, stack for Shadow Burst, look away from Frond Affeared, place orange webs at the outer edge, and use a safe sticky web during Widow's Kiss.",
      "Forgall: kill the Succubus before Haagenti and soak each Punishing Ray tower. Avoid green puddles normally, but gain Gradual Zombification from a puddle or mist before Mega Death.",
      "Ozma: spread Singularity Fragments in sphere form, move to the ring and stop all actions for Acceleration Bomb in pyramid form, and stand close before separating for tank lasers in cube form. Kill Ozmashade before Doomsday.",
      "Calofisteri: watch which side of her hair becomes a blade for Haircut, kill Entanglement and small Bijous first, use axe flowers rather than bulb flowers for cover, and look away from Penetration to be pushed toward safe space."
    ],
    roles: {
      tank: ["Mitigate Arachne Eve's Dark Spike and keep Calofisteri near the center so her hair cleaves have safe space.", "During Ozma's cube form, separate for tank lasers and soak Ozmaspheres away from the alliance."],
      healer: ["Cleanse Heavy, Doom, Poison, Timer, and Bleeding where possible.", "Plan recovery for Implosion, Hell Wind, Dancing Mad, and Mega Death; ensure players gain the required zombification debuff."],
      dps: ["Follow the web-drop, Keyknot, Echo, and Ozmashade assignments.", "Stop moving and acting for Acceleration Bomb, look away from Assimilation, and prioritize Bijous before their Energize casts empower Dancing Mad."]
    },
    tankFlags: ["Tankbuster", "Major mitigation", "Add tanking"],
    tags: ["Shadow of Mhach · 2", "Alliance coordination", "Form mechanics"],
    source: "https://ffxiv.consolegameswiki.com/wiki/The_Weeping_City_of_Mhach"
  },
  {
    id: "dun-scaith",
    name: "Dun Scaith",
    expansion: "HW",
    type: "alliance",
    level: 60,
    partySize: 24,
    mode: "Normal",
    roulette: "Alliance Raids",
    bosses: ["Deathgaze Hollow", "Ferdiad Hollow", "Proto Ultima", "Scathach", "Diabolos"],
    summary: "Use the ship's walls and ice blocks, match Ferdiad's colours, complete Scathach's add phase, and mitigate Diabolos Hollow's guaranteed crits.",
    general: [
      "Deathgaze Hollow: run out of Void Death's pull, cleanse Doomsay, and use the purple walls for Void Aero III. For Blizzard IV and Aero IV, position opposite the marker so the wind carries you into an ice block; avoid gray squares.",
      "Ferdiad Hollow: place Abyssal Scythes away from others. For Wormhole, stand under the matching Atomos linked to a yellow ring and avoid the matching one linked to a blue ball. For Debilitator, use red puddles with Water Resistance Down and blue puddles with Fire Resistance Down.",
      "Proto Ultima: avoid Magitek Ray's three lines and Diffractive Laser's frontal tankbuster. Stack for Eikonizer, move away from Flare Star markers, kill Dreadnaughts, Proto Bits, and Aether Collectors, then beat Supernova.",
      "Scathach: mitigate Thirty Thorns and move out of its follow-up, use safe wing quadrants for Shadespin, stop moving during Shadow Links, and face Shadow Limbs to halt them. Kill the cocoon adds and soak each tower.",
      "Diabolos: stun phase-one casts and destroy Lifegate and Deathgates. In Hollow form, use major cooldowns for guaranteed-crit Hollow Camisado, enter Diabolic Gate when assigned, and soak Particle Beam towers with tanks in the middle."
    ],
    roles: {
      tank: ["Use major mitigation for Jongleur's X, Diffractive Laser, Thirty Thorns, and especially shielded Hollow Camisado.", "Collect Connla and other adds away from the bosses; take the middle Particle Beam tower when assigned."],
      healer: ["Cleanse Doom, Windburn, Frostbite, Bleeding, and Flesh Wound quickly.", "Keep tanks topped up through Hollow Camisado's guaranteed crits and recover from Ruinous Omen, Hollow Omen, and Jester's Jig."],
      dps: ["Follow the ice-block, Atomos, puddle-colour, portal, and tower assignments.", "Prioritize Void Sprites, Proto Ultima's constructs, Scathach's cocoon adds, Lifegate, Deathgates, and Diabolic Gate's Shadow Dahak."]
    },
    tankFlags: ["Tankbuster", "Major mitigation", "Add tanking"],
    tags: ["Shadow of Mhach · 3", "Alliance coordination", "Major mitigation"],
    source: "https://ffxiv.consolegameswiki.com/wiki/Dun_Scaith"
  }
];

if (typeof module !== "undefined" && module.exports) {
  module.exports = HW_ALLIANCE;
}
