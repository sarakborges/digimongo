import type { DigimonSpecies } from '../../../Types'

// prettier-ignore
export const BUDMON_SPECIES = {
  "id": "budmon",
  "name": "Budmon",
  "japaneseName": "バドモン",
  "fields": [
    "Jungle Troopers"
  ],
  "codeFragmentDrop": {
    "min": 1,
    "max": 2
  },
  "description": "A Plant Digimon shaped like a flower bud, born from data of poisonous plants. It floats on a leaf and is peaceful unless provoked, when it can launch painful poisonous thorns.",
  "referenceUrl": "https://wikimon.net/Budmon",
  "image": "/digimons/budmon.png",
  "attackIds": [
    "san-no-awa-fast",
    "dokutogetoge"
  ],
  "baseStats": {
    "attack": 91,
    "defense": 96,
    "stamina": 139
  },
  "stage": "In-Training",
  "attribute": "No Attribute",
  "patternDropChance": 0.05,
  "capture": {
    "clicksRequired": 5,
    "missEscapeChanceIncrease": 0.1,
    "movementSpeed": 18,
    "hitboxWidth": 164,
    "hitboxHeight": 164,
    "movementSpeedRange": {
      "min": 14,
      "max": 20
    },
    "movementFrequency": 2.4,
    "movementPauseDuration": {
      "min": 1.2,
      "max": 2.4
    },
    "movementPatterns": [
      "horizontal",
      "vertical",
      "diagonal"
    ],
    "movementBehavior": "unpredictable"
  },
  "patternIds": [
    "budmon-to-lalamon"
  ]
} satisfies DigimonSpecies

export default BUDMON_SPECIES
