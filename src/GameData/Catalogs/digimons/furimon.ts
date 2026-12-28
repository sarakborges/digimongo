import type { DigimonSpecies } from '../../../Types'

// prettier-ignore
export const FURIMON_SPECIES = {
  "id": "furimon",
  "name": "Furimon",
  "japaneseName": "フリモン",
  "fields": [],
  "codeFragmentDrop": {
    "min": 1,
    "max": 2
  },
  "description": "A curious Digimon with a hardened neck frill that can fold around its body as protective armor.",
  "referenceUrl": "https://wikimon.net/Frimon",
  "image": "/digimons/furimon.png",
  "attackIds": [
    "kamitsuki",
    "shippo-binta"
  ],
  "baseStats": {
    "attack": 96,
    "defense": 103,
    "stamina": 127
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
    "movementPatterns": [
      "horizontal",
      "vertical",
      "diagonal"
    ],
    "movementBehavior": "unpredictable"
  },
  "patternIds": [
    "furimon-to-liollmon"
  ]
} satisfies DigimonSpecies

export default FURIMON_SPECIES
