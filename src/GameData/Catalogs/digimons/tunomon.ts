import type { DigimonSpecies } from '../../../Types'

// prettier-ignore
export const TUNOMON_SPECIES = {
  "id": "tunomon",
  "name": "Tunomon",
  "japaneseName": "ツノモン",
  "fields": [
    "Nature Spirits"
  ],
  "codeFragmentDrop": {
    "min": 1,
    "max": 2
  },
  "description": "A tiny Digimon whose head feeler has hardened into a horn. Playful and mischievous, it has not yet awakened its fighting instincts.",
  "referenceUrl": "https://wikimon.net/Tunomon",
  "image": "/digimons/tunomon.png",
  "attackIds": [
    "awa",
    "san-no-awa-charged",
    "tackle-charged"
  ],
  "baseStats": {
    "attack": 62,
    "defense": 96,
    "stamina": 130
  },
  "stage": "In-Training",
  "attribute": "No Attribute",
  "patternDropChance": 0.05,
  "capture": {
    "clicksRequired": 5,
    "missEscapeChanceIncrease": 0.1,
    "movementSpeed": 20,
    "hitboxWidth": 164,
    "hitboxHeight": 164,
    "movementSpeedRange": {
      "min": 16,
      "max": 24
    },
    "movementFrequency": 1.7,
    "movementPatterns": [
      "horizontal",
      "vertical",
      "diagonal"
    ],
    "movementBehavior": "chaotic"
  },
  "patternIds": [
    "tunomon-to-gabumon"
  ]
} satisfies DigimonSpecies

export default TUNOMON_SPECIES
