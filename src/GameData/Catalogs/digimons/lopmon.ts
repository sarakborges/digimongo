import type { DigimonSpecies } from '../../../Types'

// prettier-ignore
export const LOPMON_SPECIES = {
  "id": "lopmon",
  "name": "Lopmon",
  "japaneseName": "ロップモン",
  "image": "/digimons/lopmon.png",
  "fields": [
    "Nature Spirits"
  ],
  "codeFragmentDrop": {
    "min": 1,
    "max": 2
  },
  "description": "A rare twin Beast Digimon distinguished by the three horns on its head. Lopmon is more timid and lonely than its twin Terriermon, but it can reveal surprising strength in battle and unleash supercooled air.",
  "referenceUrl": "https://wikimon.net/Lopmon",
  "attackIds": [
    "petit-twister",
    "blazing-ice"
  ],
  "baseStats": {
    "attack": 148,
    "defense": 160,
    "stamina": 179
  },
  "stage": "Rookie",
  "attribute": "Data",
  "patternDropChance": 0.05,
  "capture": {
    "clicksRequired": 5,
    "missEscapeChanceIncrease": 0.1,
    "movementSpeed": 32,
    "hitboxWidth": 164,
    "hitboxHeight": 164,
    "movementSpeedRange": {
      "min": 27,
      "max": 37
    },
    "movementFrequency": 0.65,
    "movementPauseDuration": {
      "min": 0.15,
      "max": 0.45
    },
    "movementPatterns": [
      "horizontal",
      "vertical",
      "diagonal"
    ],
    "movementBehavior": "unpredictable"
  },
  "referenceAttacks": [
    "Petit Twister",
    "Double Typhoon",
    "Blazing Ice",
    "Kūchū Blazing Ice",
    "Lop Punch",
    "Lop Rush",
    "Guruguru Slap",
    "Lop Balloon",
    "Dash Twister"
  ]
} satisfies DigimonSpecies

export default LOPMON_SPECIES
