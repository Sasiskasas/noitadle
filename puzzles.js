// Name followed by four progressively stronger hints
export const clues = [
  [
    "Black Hole",
    "I can open a path through even the toughest terrain.",
    "I travel slowly and leave an empty tunnel behind me.",
    "My pull can bend the paths of nearby projectiles.",
    "I am a dark orb of void with three uses by default.",
  ],
  [
    "Chainsaw",
    "I can make a sluggish wand fire incredibly fast.",
    "I deal damage at very close range.",
    "I can set the current cast delay to zero.",
    "My teeth chew through soft terrain and spray blood.",
  ],
  [
    "Bouncing Burst",
    "My damage depends on how fast I hit.",
    "Slowing me down before accelerating me can make me deadly.",
    "I ricochet off terrain.",
    "I am a tiny green starting projectile.",
  ],
  [
    "Luminous Drill",
    "I work best when cast many times per second.",
    "I cut through extremely dense rock.",
    "My reach is short unless you extend my lifetime.",
    "I look like a thin green laser blade.",
  ],
  [
    "Teleport Bolt",
    "I can save you a long climb.",
    "I move the caster when my flight ends.",
    "My smaller cousin has a shorter range.",
    "I am the standard purple travel bolt.",
  ],
  [
    "Bomb",
    "Gravity bends my flight.",
    "I can bounce before my fuse runs out.",
    "I make a round crater in soft rock.",
    "I am a classic black explosive on a starting wand.",
  ],
  [
    "Healing Bolt",
    "I am most useful when you can hit yourself.",
    "I have a limited number of casts.",
    "I can restore an enemy’s health by accident.",
    "I fire a pink heart-shaped projectile.",
  ],
  [
    "Triplicate Bolt",
    "I can multiply the benefit of a damage modifier.",
    "My projectiles leave in a spread.",
    "One cast releases three shots.",
    "I am a three-in-one bolt with a shotgun effect.",
  ],
  [
    "Spark Bolt With Trigger",
    "I can deliver something much more expensive than myself.",
    "I carry a single payload.",
    "I cast the next spell on impact.",
    "I am the single-trigger variant of a tiny pink spark.",
  ],
  [
    "Nuke",
    "I can make the ceiling your biggest problem.",
    "I combine an explosion with an earthquake.",
    "I cost 200 mana and normally have one use.",
    "My name is four letters of nuclear destruction.",
  ],
];
export const wands = [
  {
    target: "Fire a spark that releases a bomb on impact.",
    slots: ["Spark Bolt With Trigger", "Bomb"],
    pool: ["Bomb", "Double Spell", "Spark Bolt", "Spark Bolt With Trigger"],
    video: "",
  },
  {
    target: "Shoot two spark bolts together in one cast.",
    slots: ["Double Spell", "Spark Bolt", "Spark Bolt"],
    pool: ["Spark Bolt", "Triple Spell", "Spark Bolt", "Double Spell", "Bomb"],
    video: "",
  },
  {
    target: "On impact, a spark releases two bombs together.",
    slots: ["Spark Bolt With Trigger", "Double Spell", "Bomb", "Bomb"],
    pool: [
      "Bomb",
      "Spark Bolt With Trigger",
      "Bomb",
      "Double Spell",
      "Magic Bolt",
    ],
    video: "",
  },
];
