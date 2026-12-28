import type { DigimonSpecies } from '../../../Types'

// prettier-ignore
export const BAUMON_SPECIES = {
  "id": "baumon",
  "name": "Baumon",
  "japaneseName": "バウモン",
  "fields": [],
  "codeFragmentDrop": {
    "min": 1,
    "max": 2
  },
  "description": "A soft-furred, short-legged Digimon that often tumbles or rolls while moving and warns threats with a spark-filled bark.",
  "referenceUrl": "https://wikimon.net/Bowmon",
  "image": "/digimons/baumon.png",
  "attackIds": [
    "kamitsuki",
    "puppy-spark"
  ],
  "baseStats": {
    "attack": 94,
    "defense": 101,
    "stamina": 137
  },
  "stage": "In-Training",
  "attribute": "No Attribute",
  "patternDropChance": 0.05,
  "capture": {
    "clicksRequired": 5,
    "missEscapeChanceIncrease": 0.1,
    "movementSpeed": 22,
    "hitboxWidth": 164,
    "hitboxHeight": 164,
    "movementPatterns": [
      "horizontal",
      "vertical",
      "diagonal"
    ],
    "movementBehavior": "chaotic"
  },
  "patternIds": [
    "baumon-to-loogamon"
  ]
} satisfies DigimonSpecies

export default BAUMON_SPECIES
