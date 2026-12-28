import type { DigimonSpecies } from '../../../Types'

// prettier-ignore
export const WORMMON_SPECIES = {
  "id": "wormmon",
  "name": "Wormmon",
  "japaneseName": "ワームモン",
  "image": "/digimons/wormmon.png",
  "fields": [
    "Dragon's Roar",
    "Jungle Troopers",
    "Nature Spirits",
    "Nightmare Soldiers"
  ],
  "codeFragmentDrop": {
    "min": 1,
    "max": 2
  },
  "description": "A timid and gentle Larva Digimon that is physically weak on its own, but has hidden potential to mature into a powerful adult. It is descended from an ancient species and can use Armor Evolution; its sticky threads can restrain opponents or strike with needle-like precision.",
  "referenceUrl": "https://wikimon.net/Wormmon",
  "attackIds": [
    "silk-thread",
    "nebaneba-net"
  ],
  "baseStats": {
    "attack": 132,
    "defense": 151,
    "stamina": 182
  },
  "stage": "Rookie",
  "attribute": "Virus",
  "patternDropChance": 0.05,
  "capture": {
    "clicksRequired": 5,
    "missEscapeChanceIncrease": 0.1,
    "movementSpeed": 29,
    "hitboxWidth": 164,
    "hitboxHeight": 164,
    "movementSpeedRange": {
      "min": 17,
      "max": 25
    },
    "movementFrequency": 0.9,
    "movementPauseDuration": {
      "min": 0.45,
      "max": 1.15
    },
    "movementPatterns": [
      "vertical"
    ]
  },
  "referenceAttacks": [
    "Nebaneba Net",
    "Silk Thread",
    "Random Roll",
    "Silk Thread Attack",
    "Silk Thread Gather",
    "Worm Tail",
    "Worm Wheel",
    "Worm Scratch",
    "Worm Hang",
    "Petit Tackle",
    "Thread Punch",
    "Spin Sting",
    "Thread Clump Drop",
    "Spiked Smash",
    "Worm Drill Crash",
    "Dynamic Thread Uppercut",
    "Nebaneba Net Kai"
  ]
} satisfies DigimonSpecies

export default WORMMON_SPECIES
