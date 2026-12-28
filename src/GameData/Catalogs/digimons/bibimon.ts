import type { DigimonSpecies } from '../../../Types'

// prettier-ignore
export const BIBIMON_SPECIES = {
  "id": "bibimon",
  "name": "Bibimon",
  "japaneseName": "ビビモン",
  "fields": [],
  "codeFragmentDrop": {
    "min": 1,
    "max": 2
  },
  "description": "An energetic and mischievous Digimon that is still learning to coordinate its four legs and often tumbles while running.",
  "referenceUrl": "https://wikimon.net/Bibimon",
  "image": "/digimons/bibimon.png",
  "attackIds": [
    "charge",
    "minimal-flash"
  ],
  "baseStats": {
    "attack": 101,
    "defense": 89,
    "stamina": 132
  },
  "stage": "In-Training",
  "attribute": "No Attribute",
  "patternDropChance": 0.05,
  "capture": {
    "clicksRequired": 5,
    "missEscapeChanceIncrease": 0.1,
    "movementSpeed": 23,
    "hitboxWidth": 164,
    "hitboxHeight": 164,
    "movementPatterns": [
      "horizontal",
      "vertical",
      "diagonal"
    ],
    "movementBehavior": "unpredictable"
  },
  "patternIds": [
    "bibimon-to-pulsemon"
  ]
} satisfies DigimonSpecies

export default BIBIMON_SPECIES
