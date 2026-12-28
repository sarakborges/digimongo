import type { DigimonSpecies } from '../../../Types'

// prettier-ignore
export const GAOMON_SPECIES = {
  "id": "gaomon",
  "name": "Gaomon",
  "japaneseName": "ガオモン",
  "image": "/digimons/gaomon.png",
  "fields": [
    "Nature Spirits"
  ],
  "codeFragmentDrop": {
    "min": 1,
    "max": 2
  },
  "description": "A Beast Digimon thought to be a subspecies of the sharp-clawed Gazimon. Its keen movements make it adept at hit-and-away attacks, and it protects the claws on its hands with gloves until they are fully grown. It is calm, disciplined, and loyal to its partner.",
  "referenceUrl": "https://wikimon.net/Gaomon",
  "attackIds": [
    "rolling-upper",
    "double-backhand",
    "gao-rush"
  ],
  "baseStats": {
    "attack": 154,
    "defense": 146,
    "stamina": 174
  },
  "stage": "Rookie",
  "attribute": "Data",
  "patternDropChance": 0.05,
  "capture": {
    "clicksRequired": 5,
    "missEscapeChanceIncrease": 0.1,
    "movementSpeed": 39,
    "hitboxWidth": 164,
    "hitboxHeight": 164,
    "movementSpeedRange": {
      "min": 35,
      "max": 45
    },
    "movementFrequency": 0.38,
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
    "Rolling Upper",
    "Double Backhand",
    "Gao Rush",
    "Wild Echo",
    "Wild Bark",
    "Wild Howling"
  ]
} satisfies DigimonSpecies

export default GAOMON_SPECIES
