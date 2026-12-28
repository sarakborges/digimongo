import type { DigimonSpecies } from '../../../Types'

// prettier-ignore
export const CHIBIMON_SPECIES = {
  "id": "chibimon",
  "name": "Chibimon",
  "japaneseName": "チビモン",
  "fields": [],
  "codeFragmentDrop": {
    "min": 1,
    "max": 2
  },
  "description": "A Baby Dragon Digimon with a rare torso, hands, and feet. It moves by hopping, loves sweet foods, eats voraciously, and quickly falls asleep when left alone.",
  "referenceUrl": "https://wikimon.net/Chibimon",
  "image": "/digimons/chibimon.png",
  "attackIds": [
    "tackle-fast",
    "hop-attack"
  ],
  "baseStats": {
    "attack": 72,
    "defense": 91,
    "stamina": 132
  },
  "stage": "In-Training",
  "attribute": "No Attribute",
  "patternDropChance": 0.05,
  "capture": {
    "clicksRequired": 5,
    "missEscapeChanceIncrease": 0.1,
    "movementSpeed": 26,
    "hitboxWidth": 164,
    "hitboxHeight": 164,
    "movementPatterns": [
      "diagonal"
    ]
  },
  "patternIds": [
    "chibimon-to-v-mon"
  ]
} satisfies DigimonSpecies

export default CHIBIMON_SPECIES
