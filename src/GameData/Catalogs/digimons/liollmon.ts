import type { DigimonSpecies } from '../../../Types'

// prettier-ignore
export const LIOLLMON_SPECIES = {
  "id": "liollmon",
  "name": "Liollmon",
  "japaneseName": "レオルモン",
  "image": "/digimons/liollmon.png",
  "fields": [
    "Nature Spirits"
  ],
  "codeFragmentDrop": {
    "min": 1,
    "max": 2
  },
  "description": "A Holy Beast Digimon with sharp claws and fangs. It is cautious and alert, relying on its speed and instincts to protect its territory. Its Lio Claw tears at opponents, while Critical Bite targets vital points.",
  "referenceUrl": "https://wikimon.net/Liollmon",
  "attackIds": [
    "lio-claw",
    "critical-bite"
  ],
  "baseStats": {
    "attack": 154,
    "defense": 143,
    "stamina": 174
  },
  "stage": "Rookie",
  "attribute": "Vaccine",
  "patternDropChance": 0.05,
  "capture": {
    "clicksRequired": 5,
    "missEscapeChanceIncrease": 0.1,
    "movementSpeed": 38,
    "hitboxWidth": 164,
    "hitboxHeight": 164,
    "movementSpeedRange": {
      "min": 34,
      "max": 45
    },
    "movementFrequency": 0.4,
    "movementPauseDuration": {
      "min": 0.1,
      "max": 0.35
    },
    "movementPatterns": [
      "horizontal",
      "vertical",
      "diagonal"
    ],
    "movementBehavior": "unpredictable"
  },
  "referenceAttacks": [
    "Lio Claw",
    "Critical Bite"
  ]
} satisfies DigimonSpecies

export default LIOLLMON_SPECIES
