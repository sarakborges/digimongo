import type { DigimonSpecies } from '../../../Types'

// prettier-ignore
export const PUCHIMERAMON_SPECIES = {
  "id": "puchimeramon",
  "name": "Puchimeramon",
  "japaneseName": "プチメラモン",
  "fields": [],
  "codeFragmentDrop": {
    "min": 1,
    "max": 2
  },
  "description": "A tiny fire Digimon whose intensely burning Digicore keeps its body ablaze and gives it a wild temperament.",
  "referenceUrl": "https://wikimon.net/Peti_Meramon",
  "image": "/digimons/puchimeramon.png",
  "attackIds": [
    "charge",
    "chisana-kaendan"
  ],
  "baseStats": {
    "attack": 106,
    "defense": 86,
    "stamina": 125
  },
  "stage": "In-Training",
  "attribute": "No Attribute",
  "patternDropChance": 0.05,
  "capture": {
    "clicksRequired": 5,
    "missEscapeChanceIncrease": 0.1,
    "movementSpeed": 21,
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
    "puchimeramon-to-candmon"
  ]
} satisfies DigimonSpecies

export default PUCHIMERAMON_SPECIES
