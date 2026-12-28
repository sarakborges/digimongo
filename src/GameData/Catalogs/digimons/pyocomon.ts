import type { DigimonSpecies } from '../../../Types'

// prettier-ignore
export const PYOCOMON_SPECIES = {
  "id": "pyocomon",
  "name": "Pyocomon",
  "japaneseName": "ピョコモン",
  "fields": [
    "Jungle Troopers",
    "Wind Guardians"
  ],
  "codeFragmentDrop": {
    "min": 1,
    "max": 2
  },
  "description": "A bulb-like Digimon with a large flower on its head. It travels with root-like tentacles, can float short distances, and is curious and lively, often living in flocks.",
  "referenceUrl": "https://wikimon.net/Pyocomon",
  "image": "/digimons/pyocomon.png",
  "attackIds": [
    "awa",
    "shabon-flower"
  ],
  "baseStats": {
    "attack": 58,
    "defense": 91,
    "stamina": 139
  },
  "stage": "In-Training",
  "attribute": "No Attribute",
  "patternDropChance": 0.05,
  "capture": {
    "clicksRequired": 5,
    "missEscapeChanceIncrease": 0.1,
    "movementSpeed": 29,
    "hitboxWidth": 164,
    "hitboxHeight": 164,
    "movementSpeedRange": {
      "min": 24,
      "max": 32
    },
    "movementFrequency": 1.15,
    "movementPauseDuration": {
      "min": 0.5,
      "max": 1.2
    },
    "movementPatterns": [
      "horizontal",
      "vertical",
      "diagonal"
    ],
    "movementBehavior": "chaotic"
  },
  "patternIds": [
    "pyocomon-to-piyomon"
  ]
} satisfies DigimonSpecies

export default PYOCOMON_SPECIES
