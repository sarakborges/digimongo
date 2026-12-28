import type { DigimonSpecies } from '../../../Types'

// prettier-ignore
export const RYUDAMON_SPECIES = {
  "id": "ryudamon",
  "name": "Ryudamon",
  "japaneseName": "リュウダモン",
  "image": "/digimons/ryudamon.png",
  "fields": [
    "Dragon's Roar",
    "Nature Spirits"
  ],
  "codeFragmentDrop": {
    "min": 1,
    "max": 2
  },
  "description": "A Beast Digimon with an old-style Interface on its brow, believed to be an experimental prototype. It wears highly defensive Japanese-style armor but moves nimbly, fearlessly leaping into close combat. It has a brave samurai spirit and hidden combat data from dragons and generals of Japanese mythology.",
  "referenceUrl": "https://wikimon.net/Ryudamon",
  "attackIds": [
    "kabutogaeshi",
    "iaijin"
  ],
  "baseStats": {
    "attack": 151,
    "defense": 171,
    "stamina": 174
  },
  "stage": "Rookie",
  "attribute": "Vaccine",
  "patternDropChance": 0.05,
  "capture": {
    "clicksRequired": 5,
    "missEscapeChanceIncrease": 0.1,
    "movementSpeed": 31,
    "hitboxWidth": 164,
    "hitboxHeight": 164,
    "movementSpeedRange": {
      "min": 26,
      "max": 36
    },
    "movementFrequency": 0.68,
    "movementPatterns": [
      "horizontal",
      "vertical",
      "diagonal"
    ],
    "movementBehavior": "chaotic"
  },
  "referenceAttacks": [
    "Kabutogaeshi",
    "Iaijin",
    "Tera Burst"
  ]
} satisfies DigimonSpecies

export default RYUDAMON_SPECIES
