import type { DigimonSpecies } from '../../../Types'

// prettier-ignore
export const POKOMON_SPECIES = {
  "id": "pokomon",
  "name": "Pokomon",
  "japaneseName": "ポコモン",
  "fields": [],
  "codeFragmentDrop": {
    "min": 1,
    "max": 2
  },
  "description": "A nocturnal Baby Digimon that appears only on moonlit nights and is difficult to spot. It moves quickly, avoids being seen, and uses a stone-like technique that releases toxic gas.",
  "referenceUrl": "https://wikimon.net/Pokomon",
  "image": "/digimons/pokomon.png",
  "attackIds": [
    "tackle-fast",
    "sesshouseki"
  ],
  "baseStats": {
    "attack": 86,
    "defense": 84,
    "stamina": 134
  },
  "stage": "In-Training",
  "attribute": "No Attribute",
  "patternDropChance": 0.05,
  "capture": {
    "clicksRequired": 5,
    "missEscapeChanceIncrease": 0.1,
    "movementSpeed": 39,
    "hitboxWidth": 164,
    "hitboxHeight": 164,
    "movementSpeedRange": {
      "min": 32,
      "max": 44
    },
    "movementFrequency": 0.65,
    "movementPatterns": [
      "horizontal",
      "vertical",
      "diagonal"
    ],
    "movementBehavior": "chaotic"
  },
  "patternIds": [
    "pokomon-to-renamon"
  ]
} satisfies DigimonSpecies

export default POKOMON_SPECIES
