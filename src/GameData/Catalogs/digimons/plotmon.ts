import type { DigimonSpecies } from '../../../Types'

// prettier-ignore
export const PLOTMON_SPECIES = {
  "id": "plotmon",
  "name": "Plotmon",
  "japaneseName": "プロットモン",
  "image": "/digimons/plotmon.png",
  "fields": [
    "Nature Spirits",
    "Virus Busters"
  ],
  "codeFragmentDrop": {
    "min": 1,
    "max": 2
  },
  "description": "A young Holy-species Digimon with distinctive drooping ears. Still too young to manifest its holy powers or understand its mission, it is naturally insecure and can become either good or evil. It was created by Digimon researchers as an experimental Digimon modeled after household pets.",
  "referenceUrl": "https://wikimon.net/Plotmon",
  "attackIds": [
    "petit-punch",
    "puppy-howling"
  ],
  "baseStats": {
    "attack": 134,
    "defense": 146,
    "stamina": 176
  },
  "stage": "Rookie",
  "attribute": "Vaccine",
  "patternDropChance": 0.05,
  "capture": {
    "clicksRequired": 5,
    "missEscapeChanceIncrease": 0.1,
    "movementSpeed": 33,
    "hitboxWidth": 164,
    "hitboxHeight": 164,
    "movementSpeedRange": {
      "min": 28,
      "max": 39
    },
    "movementFrequency": 0.62,
    "movementPauseDuration": {
      "min": 0.12,
      "max": 0.4
    },
    "movementPatterns": [
      "horizontal",
      "vertical",
      "diagonal"
    ],
    "movementBehavior": "unpredictable"
  },
  "referenceAttacks": [
    "Puppy Howling",
    "Petit Punch",
    "Happy Paw",
    "Sledge Dash"
  ]
} satisfies DigimonSpecies

export default PLOTMON_SPECIES
