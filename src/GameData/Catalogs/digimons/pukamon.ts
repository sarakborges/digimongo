import type { DigimonSpecies } from '../../../Types'

// prettier-ignore
export const PUKAMON_SPECIES = {
  "id": "pukamon",
  "name": "Pukamon",
  "japaneseName": "プカモン",
  "fields": [
    "Deep Savers"
  ],
  "codeFragmentDrop": {
    "min": 1,
    "max": 2
  },
  "description": "A playful aquatic-dinosaur-like Digimon with seahorse-like movements. It is skittish around strangers and cannot stay long in deep, cold water.",
  "referenceUrl": "https://wikimon.net/Pukamon",
  "image": "/digimons/pukamon.png",
  "attackIds": [
    "awa",
    "kuuki-no-awa",
    "shabon-no-awa"
  ],
  "baseStats": {
    "attack": 77,
    "defense": 86,
    "stamina": 142
  },
  "stage": "In-Training",
  "attribute": "No Attribute",
  "patternDropChance": 0.05,
  "capture": {
    "clicksRequired": 5,
    "missEscapeChanceIncrease": 0.1,
    "movementSpeed": 17,
    "hitboxWidth": 164,
    "hitboxHeight": 164,
    "movementPatterns": [
      "horizontal"
    ]
  },
  "patternIds": [
    "pukamon-to-gomamon"
  ]
} satisfies DigimonSpecies

export default PUKAMON_SPECIES
