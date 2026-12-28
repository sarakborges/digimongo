import type { DigimonSpecies } from '../../../Types'

// prettier-ignore
export const WANYAMON_SPECIES = {
  "id": "wanyamon",
  "name": "Wanyamon",
  "japaneseName": "ワニャモン",
  "fields": [
    "Nature Spirits"
  ],
  "codeFragmentDrop": {
    "min": 1,
    "max": 2
  },
  "description": "A Digimon formed from data of small pets such as dogs and cats. It moves surprisingly fast, bonds closely when treated affectionately, and may suddenly bite after acting cute.",
  "referenceUrl": "https://wikimon.net/Wanyamon",
  "image": "/digimons/wanyamon.png",
  "attackIds": [
    "awa",
    "smile-fang"
  ],
  "baseStats": {
    "attack": 91,
    "defense": 82,
    "stamina": 134
  },
  "stage": "In-Training",
  "attribute": "No Attribute",
  "patternDropChance": 0.05,
  "capture": {
    "clicksRequired": 5,
    "missEscapeChanceIncrease": 0.1,
    "movementSpeed": 36,
    "hitboxWidth": 164,
    "hitboxHeight": 164,
    "movementSpeedRange": {
      "min": 30,
      "max": 40
    },
    "movementFrequency": 0.9,
    "movementPauseDuration": {
      "min": 0.35,
      "max": 0.85
    },
    "movementPatterns": [
      "horizontal",
      "vertical",
      "diagonal"
    ],
    "movementBehavior": "unpredictable"
  },
  "patternIds": [
    "wanyamon-to-gaomon"
  ]
} satisfies DigimonSpecies

export default WANYAMON_SPECIES
