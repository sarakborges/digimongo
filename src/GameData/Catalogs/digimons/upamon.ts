import type { DigimonSpecies } from '../../../Types'

// prettier-ignore
export const UPAMON_SPECIES = {
  "id": "upamon",
  "name": "Upamon",
  "japaneseName": "ウパモン",
  "fields": [
    "Deep Savers"
  ],
  "codeFragmentDrop": {
    "min": 1,
    "max": 2
  },
  "description": "An amphibian Baby Digimon with ear-like gills. It can live on land or underwater but prefers land; its carefree temperament makes it mistake bullying for play.",
  "referenceUrl": "https://wikimon.net/Upamon",
  "image": "/digimons/upamon.png",
  "attackIds": [
    "tackle-fast",
    "shock-shout"
  ],
  "baseStats": {
    "attack": 62,
    "defense": 91,
    "stamina": 134
  },
  "stage": "In-Training",
  "attribute": "No Attribute",
  "patternDropChance": 0.05,
  "capture": {
    "clicksRequired": 5,
    "missEscapeChanceIncrease": 0.1,
    "movementSpeed": 25,
    "hitboxWidth": 164,
    "hitboxHeight": 164,
    "movementPatterns": [
      "vertical"
    ]
  },
  "patternIds": [
    "upamon-to-armadimon"
  ]
} satisfies DigimonSpecies

export default UPAMON_SPECIES
