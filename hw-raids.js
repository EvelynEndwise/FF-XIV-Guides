const HW_RAIDS = [
  {
    id: "alexander-fist-of-the-father",
    name: "Alexander - The Fist of the Father",
    expansion: "HW",
    type: "raid",
    level: 60,
    partySize: 8,
    mode: "Normal",
    roulette: "Normal Raids",
    bosses: ["Faust", "Oppressor"],
    summary: "Kite Alarum adds under the missile beams, keep both Oppressors apart, and finish them at nearly the same time.",
    general: [
      "Faust: focus the boss while the off-tank keeps his cleaving adds away. Tank the first Oppressor in the south and kite Alarum adds away from the group.",
      "When Oppressor 0.5 arrives, tank it in the north. Kill Alarum adds beneath the orange missile beams so their purple puddles shrink the incoming missiles.",
      "Move far away for Quick Landing and pull the Oppressors apart after they land. Balance their HP because the survivor begins a rapid Self Destruct when the other dies."
    ],
    roles: {
      tank: ["Collect Faust's adds and take the second Oppressor in the north.", "Separate the Oppressors immediately after Quick Landing and mitigate Hydrothermal Missile and the final Self Destruct window."],
      healer: ["Heal Hydrothermal Missile targets and Gunnery Pod pulses.", "Move far for Quick Landing and preserve recovery for the missile and Self Destruct phases."],
      dps: ["Be the first to damage Alarum adds so their tethers do not attach to a tank.", "Kill Alarum beneath the missile beams and keep both Oppressors at similar HP for the finish."]
    },
    tankFlags: ["Tank swap", "Add tanking", "Major mitigation"],
    tags: ["Gordias · A1", "Add priority", "Tank swap"],
    source: "https://ffxiv.consolegameswiki.com/wiki/Alexander_-_The_Fist_of_the_Father"
  },
  {
    id: "alexander-cuff-of-the-father",
    name: "Alexander - The Cuff of the Father",
    expansion: "HW",
    type: "raid",
    level: 60,
    partySize: 8,
    mode: "Normal",
    roulette: "Normal Raids",
    bosses: [],
    format: "Magitek goblin waves · optional mech mount",
    summary: "Fight through prioritized goblin waves and use the optional magitek mount to drag bombs away from the party.",
    general: [
      "Prioritize Boomtype Magitek Gobwalkers, then Jagd Dolls, large goblins, small goblins, and finally Magitek Gobwidow G-IX.",
      "One or two players can mount the blue magitek armor to damage enemies, apply vulnerability, and drag bombs into a far corner.",
      "Keep the waves positioned so bomb explosions and Gobwidow AoEs do not overlap the whole party."
    ],
    roles: {
      tank: ["Collect each wave and keep it away from the bomb drop zone.", "Tank a lone Gobwidow separately from the remaining adds."],
      healer: ["Recover the party after bomb explosions and Gobwidow AoEs.", "Watch the mounted player and anyone holding several adds."],
      dps: ["Follow the called kill order, starting with Boomtype Gobwalkers.", "Use the magitek mount when assigned and drag bombs away before they explode."]
    },
    tankFlags: ["Add tanking", "Positioning"],
    tags: ["Gordias · A2", "Add priority", "Waves"],
    source: "https://ffxiv.consolegameswiki.com/wiki/Alexander_-_The_Cuff_of_the_Father"
  },
  {
    id: "alexander-arm-of-the-father",
    name: "Alexander - The Arm of the Father",
    expansion: "HW",
    type: "raid",
    level: 60,
    partySize: 8,
    mode: "Normal",
    roulette: "Normal Raids",
    bosses: ["Living Liquid"],
    summary: "Keep Living Liquid away from the electrified edge, share the hand cleave, and control adds and polarity during the tornado phase.",
    general: [
      "Tank in the center and avoid the electrified outer edge. Spread for Sluice and stand in the center for Wash Away's random knockback.",
      "During the hand phase, both tanks share the heavy cleave and take a Liquid Limb each. In the tornado phase, kill Gear and Piston Lubricant before they reach the edge; stun Piston Lubricant's rush.",
      "Pass the orange tether to a tank. Matching polarity players stack, opposite polarity players spread. In the final phase, avoid Cascade pools and swap after several Blunt Resistance Down stacks."
    ],
    roles: {
      tank: ["Share the hand cleave and take one Liquid Limb each, faced away from the raid.", "Take the orange tornado tether away from others and swap before Blunt Resistance Down becomes dangerous."],
      healer: ["Heal through repeated Splash and Wash Away.", "Keep the tethered tank alive and recover anyone struck by lubricant adds or Cascade."],
      dps: ["Spread for Sluice and avoid the center pool during the tornado phase.", "Kill lubricant adds quickly, stun Piston Lubricant when assigned, and follow the polarity stack or spread call."]
    },
    tankFlags: ["Tank swap", "Major mitigation", "Add tanking"],
    tags: ["Gordias · A3", "Tank swap", "Polarity"],
    source: "https://ffxiv.consolegameswiki.com/wiki/Alexander_-_The_Arm_of_the_Father"
  },
  {
    id: "alexander-burden-of-the-father",
    name: "Alexander - The Burden of the Father",
    expansion: "HW",
    type: "raid",
    level: 60,
    partySize: 8,
    mode: "Normal",
    roulette: "Normal Raids",
    bosses: ["The Manipulator"],
    summary: "Destroy one leg at a time, prioritize Jagd Dolls and laser interceptions, then separate the healers for Judgement Nisi.",
    general: [
      "Focus one leg at a time; when one is destroyed, the remaining leg heals fully before the next phase. Soak the blue orbs, with tanks taking most of them.",
      "In the second leg phase, intercept at least two of the three laser lines and assign players to each Jagd Doll. Kill dolls before Luminous Aetheroplasm reaches four stacks.",
      "In the final phase, spread for Carnage Zero and Discoid. Healers stay at opposite ends for Judgement Nisi; Discoid resolves as four AoEs, four more AoEs, then a growing tankbuster."
    ],
    roles: {
      tank: ["Soak most blue orbs and take Discoid orbs when assigned.", "Mitigate the final Discoid tankbuster and coordinate cooldowns as its damage grows."],
      healer: ["Stand at opposite ends of the room before Judgement Nisi and manage your own stacks.", "Pre-shield the four-plus-four Discoid AoEs and recover the tank after the final hit."],
      dps: ["Destroy one leg at a time and intercept assigned laser lines.", "Take a Jagd Doll away from others and call for a replacement if Quarantine sends you through the pipe."]
    },
    tankFlags: ["Tankbuster", "Major mitigation", "Add tanking"],
    tags: ["Gordias · A4", "Add priority", "Healer positioning"],
    source: "https://ffxiv.consolegameswiki.com/wiki/Alexander_-_The_Burden_of_the_Father"
  },
  {
    id: "alexander-fist-of-the-son",
    name: "Alexander - The Fist of the Son",
    expansion: "HW",
    type: "raid",
    level: 60,
    partySize: 8,
    mode: "Normal",
    roulette: "Normal Raids",
    bosses: ["Ratfinx Twinkledinks"],
    summary: "Swap for Ratfinx's Concussion tankbuster and use the gorilla and bird forms to control bombs and Boost.",
    general: [
      "Tank Ratfinx in a corner and move red-orange marked players away from the party. Collect the corner adds.",
      "At four Concussion stacks, the off-tank provokes before the giant form's tankbuster. The main tank can then retake the boss or the tanks can hard swap.",
      "Use the red puddle's gorilla form to knock bombs into a far corner. Use the violet puddle's bird form when the enlarged boss casts Boost."
    ],
    roles: {
      tank: ["Provoke at four Concussion stacks and mitigate the giant form's tankbuster.", "Collect corner adds and position Ratfinx so bomb explosions have a safe corner."],
      healer: ["Recover the main tank after Concussion and the off-tank after the forced tankbuster.", "Heal through Boost and anyone clipped by a bomb explosion."],
      dps: ["Move marked puddles away and enter the red or violet puddle only when your form is needed.", "As a gorilla, knock bombs into the assigned corner; as a bird, use the form skill to survive Boost."]
    },
    tankFlags: ["Tankbuster", "Tank swap", "Add tanking"],
    tags: ["Midas · A5", "Tank swap", "Transformations"],
    source: "https://ffxiv.consolegameswiki.com/wiki/Alexander_-_The_Fist_of_the_Son"
  },
  {
    id: "alexander-cuff-of-the-son",
    name: "Alexander - The Cuff of the Son",
    expansion: "HW",
    type: "raid",
    level: 60,
    partySize: 8,
    mode: "Normal",
    roulette: "Normal Raids",
    bosses: ["Blaster", "Brawler", "Swindler", "Vortexer"],
    summary: "Read Brawler's arms, take Swindler's opposite elevation, and freeze Vortexer's water sprite for cover.",
    general: [
      "Blaster: avoid mines and spread marked clone impacts in a line before they charge.",
      "Brawler: a single laser is tank-soaked, while a double laser is shared with the group.",
      "Swindler: stand at the elevation opposite your High or Low debuff and stack the number shown by Enumeration's orbs.",
      "Vortexer: use an ice ring to freeze the water sprite, then hide behind the resulting ice boulder for Ultra Flash. Swap tanks after the called vulnerability stacks."
    ],
    roles: {
      tank: ["Soak Brawler's single laser with mitigation and join the stack for a double laser.", "Swap after Brawler's Magic Vulnerability Up or Vortexer's Vulnerability Up reaches the called threshold."],
      healer: ["Recover after Swindler's unavoidable AoE and Vortexer's knockbacks.", "Watch Brawler's tank during laser soaks and anyone caught at the wrong elevation."],
      dps: ["Spread Blaster's clones and choose the correct Swindler elevation.", "Freeze the water sprite with an ice ring when assigned and hide behind the boulder for Ultra Flash."]
    },
    tankFlags: ["Tank swap", "Tankbuster", "Mitigation"],
    tags: ["Midas · A6", "Elevation", "Tank swap"],
    source: "https://ffxiv.consolegameswiki.com/wiki/Alexander_-_The_Cuff_of_the_Son"
  },
  {
    id: "alexander-arm-of-the-son",
    name: "Alexander - The Arm of the Son",
    expansion: "HW",
    type: "raid",
    level: 60,
    partySize: 8,
    mode: "Normal",
    roulette: "Normal Raids",
    bosses: ["Quickthinx Allthoughts"],
    summary: "Mitigate Uplander Doom, perform your colour-coded cage job, and kill True Heart before it reaches Quickthinx.",
    general: [
      "Avoid Sizzlebeam lines, spike floors, and the large marked AoEs. Uplander Doom is a repeated tankbuster that applies stacking Physical Vulnerability Up.",
      "Cages assign different jobs: red means stand still, purple means kill Alarum before Doom, white means fight Gobwalker away from walls, and green means stand on the vent.",
      "Kill Panzer-Doll and Sturm-Doll adds, interrupt Kugelblitz when possible, and prioritize True Heart. Avoid the untargetable Weight of the World and drag tethered bombs to a corner."
    ],
    roles: {
      tank: ["Mitigate Uplander Doom and swap before Physical Vulnerability Up becomes unmanageable.", "Take the white cage when assigned and keep Quickthinx away from True Heart."],
      healer: ["Take the green cage vent when assigned and sustain its poison safely.", "Heal through Uplander Doom and the cage phases; caged players cannot be targeted by normal healing."],
      dps: ["Perform the red or purple cage job when targeted and kill center dolls quickly.", "Kill True Heart before it heals and empowers Quickthinx, and avoid Weight of the World completely."]
    },
    tankFlags: ["Tankbuster", "Tank swap", "Add tanking"],
    tags: ["Midas · A7", "Cage assignments", "Add priority"],
    source: "https://ffxiv.consolegameswiki.com/wiki/Alexander_-_The_Arm_of_the_Son"
  },
  {
    id: "alexander-burden-of-the-son",
    name: "Alexander - The Burden of the Son",
    expansion: "HW",
    type: "raid",
    level: 60,
    partySize: 8,
    mode: "Normal",
    roulette: "Normal Raids",
    bosses: ["Onslaughter", "Brawler & Vortexer", "Swindler & Blaster", "Brute Justice"],
    summary: "Split the paired bosses to opposite sides, manage their tankbusters, and share Brute Justice's Double Rocket Punch.",
    general: [
      "Onslaughter: swap after Perpetual Ray empowers Hydrothermal Missile, burn Steam Regulators, and take Discoid orbs with the tanks.",
      "Tank Brawler and Vortexer on opposite sides, then Swindler and Blaster to the north and south. Watch single versus double cannons and take the correct height for Swindler's debuff.",
      "Brute Justice: share Double Rocket Punch, stack for Long Needle, move behind Apocalyptic Ray, and spread for Super Jump. Avoid mines and height errors when the bosses separate."
    ],
    roles: {
      tank: ["Swap for Onslaughter's empowered Hydrothermal Missile and mitigate Brute Force or Magicked Mark.", "Share Double Rocket Punch with the other tank and collect Discoid orbs."],
      healer: ["Plan cooldowns for paired-boss tankbusters and Double Rocket Punch.", "Heal through Short Needle, J Kick, Transform, and any Height Error."],
      dps: ["Burn Steam Regulators and avoid clone, missile, mine, and puddle markers.", "Choose the correct elevation, stack for Enumeration and Long Needle, and move behind Apocalyptic Ray."]
    },
    tankFlags: ["Tankbuster", "Major mitigation", "Tank swap", "Add tanking"],
    tags: ["Midas · A8", "Paired bosses", "Tank swap"],
    source: "https://ffxiv.consolegameswiki.com/wiki/Alexander_-_The_Burden_of_the_Son"
  },
  {
    id: "alexander-eyes-of-the-creator",
    name: "Alexander - The Eyes of the Creator",
    expansion: "HW",
    type: "raid",
    level: 60,
    partySize: 8,
    mode: "Normal",
    roulette: "Normal Raids",
    bosses: ["Faust Z", "Refurbisher 0"],
    summary: "Use power generators to revive scrap adds, drag Full Metal Faust to the last lava quadrant, and burn it before contact.",
    general: [
      "Move power generators beside dead enemies so the off-tank can drag the revived adds into a quadrant about to fill with lava. Kill them before the lava appears.",
      "When Full Metal Faust spawns, Refurbisher 0 becomes invulnerable. Drag Faust to the southeast quadrant, which fills last, and kill it before it touches lava.",
      "Hide behind Scrap Burst meteors, move behind Refurbisher 0 for Scrapline, and stack for Scrapbomb. Fully rebuilding the boss triggers the Scrap Storm wipe."
    ],
    roles: {
      tank: ["Share Faust Z's tankbuster cleave and mitigate Scrap's column attack.", "The off-tank moves generators and drags revived adds or Full Metal Faust into the assigned lava quadrant."],
      healer: ["Cleanse or recover players after Scrap Burst's Bleeding follow-up.", "Shield for Scrapbomb and heal anyone caught in lava or Full Metal Faust's arrival AoE."],
      dps: ["Kill revived adds before their quadrant fills and focus Full Metal Faust while the boss is invulnerable.", "Hide behind meteors, move behind for Scrapline, and stack for Scrapbomb."]
    },
    tankFlags: ["Tankbuster", "Add tanking", "Positioning"],
    tags: ["The Creator · A9", "Add priority", "Lava quadrants"],
    source: "https://ffxiv.consolegameswiki.com/wiki/Alexander_-_The_Eyes_of_the_Creator"
  },
  {
    id: "alexander-breath-of-the-creator",
    name: "Alexander - The Breath of the Creator",
    expansion: "HW",
    type: "raid",
    level: 60,
    partySize: 8,
    mode: "Normal",
    roulette: "Normal Raids",
    bosses: ["Lamebrix Strikebocks"],
    summary: "Read Lamebrix's in/out markers, avoid the button traps, and kill each steamroller before it reaches the boss.",
    general: [
      "Avoid the electrified tiles and learn the three button traps: floor spikes, falling spike balls, and side spike lines. Stand between buttons for the saw blades.",
      "Kill the steamroller before it reaches Lamebrix. For the tether line attack, only the off-tank should stand between the boss and the targeted player.",
      "Read each callout and marker carefully: red circle effects mean out, while green donut effects mean in. Prey targets move away from the group."
    ],
    roles: {
      tank: ["Take the tether line position without letting the party stand behind you.", "Position Lamebrix so its charge and donut attacks have a clear safe side."],
      healer: ["Heal through the steamroller phase and the tether target's heavy damage.", "Recover anyone immobilized by buttons or struck by saw blades."],
      dps: ["Kill the steamroller immediately and avoid every button and saw pattern.", "Move out for red circle markers and in for green donut markers; Prey targets clear the line."]
    },
    tankFlags: ["Mitigation", "Positioning", "Add priority"],
    tags: ["The Creator · A10", "Positioning", "Add priority"],
    source: "https://ffxiv.consolegameswiki.com/wiki/Alexander_-_The_Breath_of_the_Creator"
  },
  {
    id: "alexander-heart-of-the-creator",
    name: "Alexander - The Heart of the Creator",
    expansion: "HW",
    type: "raid",
    level: 60,
    partySize: 8,
    mode: "Normal",
    roulette: "Normal Raids",
    bosses: ["Cruise Chaser"],
    summary: "Complete the duct's timed maneuver, destroy Lapis Lazuli Orbs before Eternal Darkness, and attack the Plasma Shield from the front.",
    general: [
      "The off-tank collects E.D.D. before it self-destructs. Read each Optical Sight pattern and hide behind a round object for Propeller Wind.",
      "At the phase transition, click a duct and repeatedly press its button before the red progress bar empties.",
      "In phase two, kill Lapis Lazuli Orbs before Eternal Darkness, attack the Plasma Shield from the front, and pre-shield the Prey target's three large AoEs."
    ],
    roles: {
      tank: ["Collect E.D.D. and move GA-100 away so its party AoE travels farther and weakens.", "Mitigate Cruise Chaser's rush after the Plasma Shield and position the boss for Optical Sight."],
      healer: ["Cleanse Propeller Wind's Confusion and heal Photon's sudden HP drops.", "Pre-shield Prey and preserve major recovery for Eternal Darkness."],
      dps: ["Complete the duct button sequence when assigned and avoid each Optical Sight pattern.", "Destroy Lapis Lazuli Orbs and attack only the front of the Plasma Shield."]
    },
    tankFlags: ["Add tanking", "Mitigation", "Positioning"],
    tags: ["The Creator · A11", "Timed maneuver", "Add priority"],
    source: "https://ffxiv.consolegameswiki.com/wiki/Alexander_-_The_Heart_of_the_Creator"
  },
  {
    id: "alexander-soul-of-the-creator",
    name: "Alexander - The Soul of the Creator",
    expansion: "HW",
    type: "raid",
    level: 60,
    partySize: 8,
    mode: "Normal",
    roulette: "Normal Raids",
    bosses: ["Alexander Prime"],
    summary: "Use the tank Limit Break for Judgement, resolve Temporal Stasis stack and spread marks, and follow every Time Gate add.",
    general: [
      "Mitigate Punishing Heat, use the diagonal safe spots for Sacrament, and spread Blazing Scourge. During the add waves, tank General's Might separately and burn General's Wing quickly.",
      "Judgement requires the tank Limit Break. During Temporal Stasis, stack for Plaint of Solidarity, avoid the stack for Plaint of Severity, and move immediately when time resumes for Sacrament.",
      "Follow and kill every Time Gate add, use the small triangles or outer edges for Gravitational Anomaly, stack for Incinerating Heat, and take Communion puddles to the edge."
    ],
    roles: {
      tank: ["Mitigate Punishing Heat and use the tank Limit Break for Judgement.", "Take one General's Might add and face Divine Spear and other cleaves away from the party."],
      healer: ["Pre-shield Plaint of Solidarity and Incinerating Heat stacks.", "Preserve recovery for Mega Holy, Almost Holy, Temporal Stasis, and Communion damage."],
      dps: ["Burn General's Wing and follow your assigned Time Gate add through the portal.", "Stack or spread for the Plaint marks, then move for Sacrament as soon as Temporal Stasis ends."]
    },
    tankFlags: ["Tankbuster", "Major mitigation", "Add tanking", "Limit Break"],
    tags: ["The Creator · A12", "Limit Break", "Temporal Stasis"],
    source: "https://ffxiv.consolegameswiki.com/wiki/Alexander_-_The_Soul_of_the_Creator"
  }
];

if (typeof module !== "undefined" && module.exports) {
  module.exports = HW_RAIDS;
}
