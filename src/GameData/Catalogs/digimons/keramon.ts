import type { DigimonSpecies } from '../../../Types'

// prettier-ignore
export const KERAMON_SPECIES = {
  "id": "keramon",
  "name": "Keramon",
  "japaneseName": "ケラモン",
  "image": "/digimons/keramon.png",
  "fields": [
    "Dark Area",
    "Nightmare Soldiers"
  ],
  "codeFragmentDrop": {
    "min": 1,
    "max": 2
  },
  "description": "A Digimon that has grown larger than Tsumemon and can consume much greater amounts of data with its huge mouth. It is extremely cheerful and considers its destructive actions to be part of play. Its Crazy Giggle attack fires a highly destructive bullet of light.",
  "referenceUrl": "https://wikimon.net/Keramon",
  "attackIds": [
    "dark-scratch",
    "crazy-giggle"
  ],
  "baseStats": {
    "attack": 171,
    "defense": 134,
    "stamina": 168
  },
  "stage": "Rookie",
  "attribute": "Virus",
  "patternDropChance": 0.05,
  "capture": {
    "clicksRequired": 5,
    "missEscapeChanceIncrease": 0.1,
    "movementSpeed": 41,
    "hitboxWidth": 164,
    "hitboxHeight": 164,
    "movementSpeedRange": {
      "min": 37,
      "max": 48
    },
    "movementFrequency": 0.32,
    "movementPauseDuration": {
      "min": 0.08,
      "max": 0.3
    },
    "movementPatterns": [
      "horizontal",
      "vertical",
      "diagonal"
    ],
    "movementBehavior": "unpredictable"
  },
  "referenceAttacks": [
    "Crazy Giggle",
    "Fool Out"
  ]
} satisfies DigimonSpecies

export default KERAMON_SPECIES
