const HW_TRIALS = [
  {
    id: "thok-ast-thok-hard",
    name: "Thok ast Thok (Hard)",
    expansion: "HW",
    type: "trial",
    level: 53,
    partySize: 8,
    mode: "Hard",
    roulette: "Trials",
    bosses: ["Ravana"],
    summary: "Read Ravana's long AoE sequences, kill Moon Gana before Falling Laughter, and prevent swords from empowering Chandrahas.",
    general: [
      "Prelude to Slaughter and Slaughter resolve only when their long casts finish. Learn the line, cross, center, and outer safe spots, and spread the purple markers.",
      "During Chandrahas, kill Moon Gana first because its Falling Laughter cast starts quickly, then handle Spirit Gana. Every remaining sword adds a Laughing Moon stack before Chandrahas.",
      "In phase two, read Ravana's stance. Spread for Swift Slaughter, soak Rose of Hate orbs away from others, and brace against a wall for Pillars of Heaven."
    ],
    roles: {
      tank: ["Keep Ravana's cleaves faced away from the raid.", "The off-tank is often targeted by Surpanakha; move its repeated line throws away from other players."],
      healer: ["Plan recovery for Pillars of Heaven, Atma-Linga, and Chandrahas.", "Watch vulnerability stacks from Laughing Moon and heal orb handlers after Rose of Hate."],
      dps: ["Prioritize Moon Gana over Spirit Gana during Chandrahas.", "Take Rose of Hate orbs alone when assigned and follow the called safe spots for each long Slaughter sequence."]
    },
    tankFlags: ["Positioning", "Mitigation"],
    tags: ["Add priority", "Positioning", "Raid damage"],
    source: "https://ffxiv.consolegameswiki.com/wiki/Thok_ast_Thok_(Hard)"
  },
  {
    id: "limitless-blue-hard",
    name: "The Limitless Blue (Hard)",
    expansion: "HW",
    type: "trial",
    level: 57,
    partySize: 8,
    mode: "Hard",
    roulette: "Trials",
    bosses: ["Bismarck"],
    summary: "Protect the floating platform, activate its shield and harpoons, and handle Vapor Bubbles according to thunder or rain.",
    general: [
      "Activate the shield device when Bismarck begins Cetacean Rage, then activate both harpoons as soon as they become available. Board Bismarck to damage its Chitin Carapace.",
      "In phase two, tank Ul'sanuwa and So'sanuwa far apart and kill them before Breach Blast. Avoid tornadoes and exploding bubbles.",
      "In phase three, leave Vapor Bubbles alive during thunder so lightning destroys them; kill them during rain before they gain Damage Up. Attack Bismarck's Corona while it is chained."
    ],
    roles: {
      tank: ["Each tank takes one large phase-two add and keeps them separated to avoid their shared Vulnerability Down buff.", "Face both adds away from the party and mitigate their frontal cleaves."],
      healer: ["Watch the platform's HP as well as the party's HP.", "Keep both add tanks healthy through Breach Blast and heal players struck by bubbles or lightning."],
      dps: ["Use the shield and harpoons when assigned, then board Bismarck to attack its chitin or Corona.", "Follow the weather call for Vapor Bubbles and avoid stacking during thunder lightning."]
    },
    tankFlags: ["Add tanking", "Positioning", "Mitigation"],
    tags: ["Add tanking", "Platform defense", "Add priority"],
    source: "https://ffxiv.consolegameswiki.com/wiki/The_Limitless_Blue_(Hard)"
  },
  {
    id: "singularity-reactor",
    name: "The Singularity Reactor",
    expansion: "HW",
    type: "trial",
    level: 60,
    partySize: 8,
    mode: "Normal",
    roulette: "Trials",
    bosses: ["King Thordan"],
    summary: "Survive Thordan's knight mechanics, burn down Ser Zephirin and the comets, and end Ultimate End quickly.",
    general: [
      "Phase one: spread Lightning Storm markers, use the gaps in Ascalon's Mercy, stand on Ser Hermenost's three platforms, and look away from The Dragon's Gaze.",
      "Phase two: burn Ser Zephirin to weaken Sacred Cross and destroy Ser Noudenet's comets before they land. Avoid the overlapping ice, circle, column, and progressive AoE mechanics.",
      "Ultimate End's damage depends on how quickly the knights are overwhelmed. Afterward, Thordan has Damage Down and only auto-attacks, so burn him down."
    ],
    roles: {
      tank: ["Ascalon's Might and Rapid Sever are heavy tank hits—mitigate them.", "Keep Thordan and the knights positioned so line and cone attacks do not clip the group."],
      healer: ["Cleanse the Bleeding left by Ser Janlenoux and Ser Adelphel.", "Preserve recovery cooldowns for Ancient Quaga, Holiest of Holy, and Ultimate End."],
      dps: ["Take a Hermenost platform when assigned and avoid the knights' charge paths.", "Prioritize Zephirin and Noudenet's comets, then burn Thordan during his final Damage Down phase."]
    },
    tankFlags: ["Tankbuster", "Mitigation", "Tank swap"],
    tags: ["Tankbuster", "Add priority", "Raid damage"],
    source: "https://ffxiv.consolegameswiki.com/wiki/The_Singularity_Reactor"
  },
  {
    id: "containment-bay-s1t7",
    name: "Containment Bay S1T7",
    expansion: "HW",
    type: "trial",
    level: 60,
    partySize: 8,
    mode: "Normal",
    roulette: "Trials",
    bosses: ["Sephirot"],
    summary: "Stack behind Sephirot for his arm attacks, kill Storm of Words before Revelation, and soak the final red pillars.",
    general: [
      "Phase one: stack on the Fiendish Rage target and behind Sephirot for Ain, but spread for Ratzon. At the transition, kill Binah before Cochma.",
      "Phase two: remain near the center and stand inside the safe side of Pillar of Mercy's knockback circles. Split marked beam cleaves from the unmarked group.",
      "Kill Storm of Words before Revelation, use its dropped air current for the arm sweep, then spread for the beam and restack. Soak both red pillars."
    ],
    roles: {
      tank: ["Keep Sephirot turned so Ain and the beam cleaves strike away from the group.", "Tank Binah and Cochma and take one of the final red pillars when assigned."],
      healer: ["Pre-shield for Fiendish Rage stacks and the phase-two arm sweep.", "Recover players hit by Pillar of Mercy or knocked toward the platform edge."],
      dps: ["Follow the stack-behind and Ratzon spread calls.", "Kill Storm of Words immediately, then Binah and Cochma; enter the dropped air current when the arrows appear."]
    },
    tankFlags: ["Mitigation", "Add tanking", "Stacks"],
    tags: ["Stacks", "Add priority", "Knockback"],
    source: "https://ffxiv.consolegameswiki.com/wiki/Containment_Bay_S1T7"
  },
  {
    id: "final-steps-of-faith",
    name: "The Final Steps of Faith",
    expansion: "HW",
    type: "trial",
    level: 60,
    partySize: 8,
    mode: "Normal",
    roulette: "Trials",
    bosses: ["Nidhogg"],
    summary: "Meet Nidhogg's add DPS check, mitigate Akh Morn, and stay stacked through the final phase's repeated lightning bolts.",
    general: [
      "Phase one: avoid flyover lines, fire trails, and player holes while healing through repeated Deafening Bellow.",
      "Phase two is a strict add DPS check. Tank the side adds away from the arena and avoid the middle add's frontal swipes; kill everything before the transition.",
      "Phase three: mitigate Akh Morn and spread meteor circles. In phase four, stack on Akh Morn until every bolt finishes, use the safe row and column between fireballs, then move from Hot Wings' safe line before Hot Tail covers it."
    ],
    roles: {
      tank: ["Akh Morn is a heavy tankbuster in humanoid form—use strong mitigation and single-target recovery.", "Tank the two side adds during phase two and keep their cones outside the arena."],
      healer: ["Plan sustained healing for Deafening Bellow and the phase-three room-wide attack.", "Pre-shield and recover the full stack after final-phase Akh Morn; healers may need to contribute damage during the add check."],
      dps: ["Burn the phase-two adds immediately and avoid the middle add's swipe tell.", "Stay stacked through every final-phase Akh Morn bolt, then follow the fireball and Hot Wings/Hot Tail safe spots."]
    },
    tankFlags: ["Tankbuster", "Major mitigation", "Add tanking"],
    tags: ["Tankbuster", "Add priority", "Stacks"],
    source: "https://ffxiv.consolegameswiki.com/wiki/The_Final_Steps_of_Faith"
  },
  {
    id: "containment-bay-p1t6",
    name: "Containment Bay P1T6",
    expansion: "HW",
    type: "trial",
    level: 60,
    partySize: 8,
    mode: "Normal",
    roulette: "Trials",
    bosses: ["Sophia"],
    summary: "Kill Sophia's healer add first, choose the lighter Quasar scale, and pair opposite Sin & Punishment colours.",
    general: [
      "Avoid Sophia's frontal Thunder II, donut Thunder III, Daughter and Sophia Rush lines, and Aero II knockback as the platform rails break.",
      "During Cloudy Heavens, defeat all three Demiurges to clear Eternal Doom. Prioritize the Second Demiurge healer, handle the Third Demiurge's ice at the side, and avoid the First Demiurge's parry.",
      "For Quasar, move opposite the blue three-weight meteors to the lighter scale. For Sin & Punishment, each marked player stacks with someone of the opposite colour."
    ],
    roles: {
      tank: ["Tank the Third Demiurge at the edge so its ice puddle does not obstruct later mechanics.", "Move Sophia and the adds clear of Quasar's sliding path and the party's safe scale."],
      healer: ["Prioritize the Second Demiurge when it appears to end its healing and gaze pressure.", "Recover players after Aero II, Quasar slides, and Sin & Punishment pairs."],
      dps: ["Kill the Second Demiurge first, avoid the First Demiurge's parry, and defeat all three adds to clear Eternal Doom.", "Calculate Quasar's weight and pair with the opposite Sin & Punishment colour."]
    },
    tankFlags: ["Add tanking", "Positioning", "Mitigation"],
    tags: ["Add priority", "Stacks", "Positioning"],
    source: "https://ffxiv.consolegameswiki.com/wiki/Containment_Bay_P1T6"
  },
  {
    id: "containment-bay-z1t9",
    name: "Containment Bay Z1T9",
    expansion: "HW",
    type: "trial",
    level: 60,
    partySize: 8,
    mode: "Normal",
    roulette: "Trials",
    bosses: ["Zurvan"],
    summary: "Avoid Zurvan's falling platform quarters, match meteor elements during Broken Seal, and mitigate the growing Tyrfing tankbuster.",
    general: [
      "Phase one: leave each platform quarter before it falls and keep Metal Cutter faced away. Phase two adds Soar lines, Flaming Halberd puddles, Demonic Dive stacks, and Wave Cannon lines.",
      "Move behind Zurvan for Biting Halberd, close for Ciclicle, then out to the edge for Tail End. Burn each add wave, prioritizing Execrated Wit.",
      "During Broken Seal, Infinite Fire players soak red meteors and Infinite Ice players soak white meteors. Tyrfing is a multi-hit tankbuster that gains another strike on every use."
    ],
    roles: {
      tank: ["Mitigate Metal Cutter and plan increasing cooldowns for every Tyrfing sequence.", "Collect Execrated Threw and Execrated Will adds while keeping Zurvan's cone attacks away from the group."],
      healer: ["Pre-shield for Demonic Dive and the repeated Tyrfing hits.", "Recover vulnerability stacks caused by unsoaked or incorrectly soaked Broken Seal meteors."],
      dps: ["Move out of Flare Star and Flaming Halberd targets, then stack for Demonic Dive.", "Prioritize Execrated Wit and soak only the meteor matching your Infinite Fire or Infinite Ice mark."]
    },
    tankFlags: ["Tankbuster", "Major mitigation", "Add tanking"],
    tags: ["Tankbuster", "Add priority", "Elemental soak"],
    source: "https://ffxiv.consolegameswiki.com/wiki/Containment_Bay_Z1T9"
  }
];

if (typeof module !== "undefined" && module.exports) {
  module.exports = HW_TRIALS;
}
