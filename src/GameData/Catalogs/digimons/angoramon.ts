import type { DigimonSpecies } from '../../../Types'

// prettier-ignore
export const ANGORAMON_SPECIES = {
  "id": "angoramon",
  "name": "Angoramon",
  "japaneseName": "アンゴラモン",
  "image": "/digimons/angoramon.png",
  "fields": [
    "Nature Spirits"
  ],
  "codeFragmentDrop": {
    "min": 1,
    "max": 2
  },
  "description": "A Beast Digimon characterized by its long ears and thick fur. It has a calm personality and dislikes fighting, using its excellent hearing to detect approaching enemies from a distance. Its large ears can spin like propellers, allowing it to fly slowly.",
  "referenceUrl": "https://wikimon.net/Angoramon",
  "attackIds": [
    "double-lariat",
    "petit-tornado"
  ],
  "baseStats": {
    "attack": 146,
    "defense": 165,
    "stamina": 182
  },
  "stage": "Rookie",
  "attribute": "Vaccine",
  "patternDropChance": 0.05,
  "capture": {
    "clicksRequired": 5,
    "missEscapeChanceIncrease": 0.1,
    "movementSpeed": 30,
    "hitboxWidth": 164,
    "hitboxHeight": 164,
    "movementSpeedRange": {
      "min": 18,
      "max": 26
    },
    "movementFrequency": 0.9,
    "movementPatterns": [
      "diagonal"
    ]
  },
  "referenceAttacks": [
    "Double Lariat",
    "Petit Tornado",
    "Pyon Dump"
  ]
} satisfies DigimonSpecies

export default ANGORAMON_SPECIES
