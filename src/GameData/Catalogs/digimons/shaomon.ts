import type { DigimonSpecies } from '../../../Types'

// prettier-ignore
export const SHAOMON_SPECIES = {
  "id": "shaomon",
  "name": "Shaomon",
  "japaneseName": "シャオモン",
  "fields": [],
  "codeFragmentDrop": {
    "min": 1,
    "max": 2
  },
  "description": "An artificially created, four-legged Digimon that forms strong attachments to people.",
  "referenceUrl": "https://wikimon.net/Xiaomon",
  "image": "/digimons/shaomon.png",
  "attackIds": [
    "charge",
    "tummo"
  ],
  "baseStats": {
    "attack": 96,
    "defense": 101,
    "stamina": 125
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
      "diagonal"
    ]
  },
  "patternIds": [
    "shaomon-to-labramon"
  ]
} satisfies DigimonSpecies

export default SHAOMON_SPECIES
