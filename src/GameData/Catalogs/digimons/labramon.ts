import type { DigimonSpecies } from '../../../Types'

// prettier-ignore
export const LABRAMON_SPECIES = {
  "id": "labramon",
  "name": "Labramon",
  "japaneseName": "ラブラモン",
  "image": "/digimons/labramon.png",
  "fields": [
    "Nature Spirits",
    "Nightmare Soldiers"
  ],
  "codeFragmentDrop": {
    "min": 1,
    "max": 2
  },
  "description": "A Beast Digimon with the appearance of a real dog. It is extremely loyal to its Tamer and considers protecting them its mission. Cure Liqueur repairs and optimizes the data of weakened Digimon, while Retriever-bark creates powerful ultrasonic vibrations with a forceful bark.",
  "referenceUrl": "https://wikimon.net/Labramon",
  "attackIds": [
    "cure-liqueur",
    "retriever-bark"
  ],
  "baseStats": {
    "attack": 137,
    "defense": 157,
    "stamina": 179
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
    "Cure Liqueur",
    "Retriever-bark"
  ]
} satisfies DigimonSpecies

export default LABRAMON_SPECIES
