import type { DigimonSpecies } from '../../../Types'

// prettier-ignore
export const POROMON_SPECIES = {
  "id": "poromon",
  "name": "Poromon",
  "japaneseName": "ポロモン",
  "fields": [
    "Wind Guardians"
  ],
  "codeFragmentDrop": {
    "min": 1,
    "max": 2
  },
  "description": "A small bird Digimon that can fly at low altitude. Its wings are unusual for a Baby Digimon, and its tidy nature makes it carefully maintain the feather ornament on its head.",
  "referenceUrl": "https://wikimon.net/Poromon",
  "image": "/digimons/poromon.png",
  "attackIds": [
    "awa",
    "pororo-breeze"
  ],
  "baseStats": {
    "attack": 58,
    "defense": 94,
    "stamina": 137
  },
  "stage": "In-Training",
  "attribute": "No Attribute",
  "patternDropChance": 0.05,
  "capture": {
    "clicksRequired": 5,
    "missEscapeChanceIncrease": 0.1,
    "movementSpeed": 24,
    "hitboxWidth": 164,
    "hitboxHeight": 164,
    "movementPatterns": [
      "diagonal"
    ]
  },
  "patternIds": [
    "poromon-to-hawkmon"
  ]
} satisfies DigimonSpecies

export default POROMON_SPECIES
