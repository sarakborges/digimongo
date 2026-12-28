import type { DigimonSpecies } from '../../../Types'

// prettier-ignore
export const YARMON_SPECIES = {
  "id": "yarmon",
  "name": "Yarmon",
  "japaneseName": "ヤーモン",
  "fields": [],
  "codeFragmentDrop": {
    "min": 1,
    "max": 2
  },
  "description": "A mischievous Digimon that delights in startling others by splashing them with ink. It uses the paint-like substance expelled from its mouth to cover unsuspecting playmates.",
  "referenceUrl": "https://wikimon.net/Yarmon",
  "image": "/digimons/yarmon.png",
  "attackIds": [
    "paint-splash",
    "rolling-black"
  ],
  "baseStats": {
    "attack": 72,
    "defense": 86,
    "stamina": 132
  },
  "stage": "In-Training",
  "attribute": "No Attribute",
  "patternDropChance": 0.05,
  "capture": {
    "clicksRequired": 5,
    "missEscapeChanceIncrease": 0.1,
    "movementSpeed": 30,
    "hitboxWidth": 164,
    "hitboxHeight": 164,
    "movementSpeedRange": {
      "min": 25,
      "max": 35
    },
    "movementFrequency": 0.8,
    "movementPatterns": [
      "horizontal",
      "vertical",
      "diagonal"
    ],
    "movementBehavior": "chaotic"
  },
  "patternIds": [
    "yarmon-to-impmon"
  ]
} satisfies DigimonSpecies

export default YARMON_SPECIES
