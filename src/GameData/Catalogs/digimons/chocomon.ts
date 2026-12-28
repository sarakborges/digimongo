import type { DigimonSpecies } from '../../../Types'

// prettier-ignore
export const CHOCOMON_SPECIES = {
  "id": "chocomon",
  "name": "Chocomon",
  "japaneseName": "チョコモン",
  "fields": [
    "Virus Busters"
  ],
  "codeFragmentDrop": {
    "min": 1,
    "max": 2
  },
  "description": "A docile Digimon closely bonded with the energetic Gummymon. The pair usually act together and become weak when separated; Chocomon attacks by spitting adhesive bubbles.",
  "referenceUrl": "https://wikimon.net/Chocomon",
  "image": "/digimons/chocomon.png",
  "attackIds": [
    "san-no-awa-fast",
    "double-bobble"
  ],
  "baseStats": {
    "attack": 53,
    "defense": 103,
    "stamina": 142
  },
  "stage": "In-Training",
  "attribute": "No Attribute",
  "patternDropChance": 0.05,
  "capture": {
    "clicksRequired": 5,
    "missEscapeChanceIncrease": 0.1,
    "movementSpeed": 0,
    "hitboxWidth": 164,
    "hitboxHeight": 164,
    "movementPatterns": []
  },
  "patternIds": [
    "chocomon-to-lopmon"
  ]
} satisfies DigimonSpecies

export default CHOCOMON_SPECIES
