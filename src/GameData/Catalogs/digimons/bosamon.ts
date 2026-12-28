import type { DigimonSpecies } from '../../../Types'

// prettier-ignore
export const BOSAMON_SPECIES = {
  "id": "bosamon",
  "name": "Bosamon",
  "japaneseName": "ボサモン",
  "fields": [],
  "codeFragmentDrop": {
    "min": 1,
    "max": 2
  },
  "description": "A calm, shy Digimon with long ears and exceptional hearing that can pick up distant conversations in three dimensions.",
  "referenceUrl": "https://wikimon.net/Bosamon",
  "image": "/digimons/bosamon.png",
  "attackIds": [
    "tackle-fast",
    "mikkomi"
  ],
  "baseStats": {
    "attack": 89,
    "defense": 108,
    "stamina": 139
  },
  "stage": "In-Training",
  "attribute": "No Attribute",
  "patternDropChance": 0.05,
  "capture": {
    "clicksRequired": 5,
    "missEscapeChanceIncrease": 0.1,
    "movementSpeed": 12,
    "hitboxWidth": 164,
    "hitboxHeight": 164,
    "movementPatterns": [
      "horizontal"
    ]
  },
  "patternIds": [
    "bosamon-to-angoramon"
  ]
} satisfies DigimonSpecies

export default BOSAMON_SPECIES
