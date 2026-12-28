import type { DigimonSpecies } from '../../../Types'

// prettier-ignore
export const TOKOMON_SPECIES = {
  "id": "tokomon",
  "name": "Tokomon",
  "japaneseName": "トコモン",
  "fields": [
    "Virus Busters",
    "Wind Guardians"
  ],
  "codeFragmentDrop": {
    "min": 1,
    "max": 2
  },
  "description": "A tiny Digimon with limb-like protrusions beneath its body. Despite its adorable appearance and innocent nature, it may suddenly open its wide mouth and bite with densely packed fangs.",
  "referenceUrl": "https://wikimon.net/Tokomon",
  "image": "/digimons/tokomon.png",
  "attackIds": [
    "awa",
    "kamitsuki",
    "san-no-awa-charged"
  ],
  "baseStats": {
    "attack": 91,
    "defense": 74,
    "stamina": 127
  },
  "stage": "In-Training",
  "attribute": "No Attribute",
  "patternDropChance": 0.05,
  "capture": {
    "clicksRequired": 5,
    "missEscapeChanceIncrease": 0.1,
    "movementSpeed": 34,
    "hitboxWidth": 164,
    "hitboxHeight": 164,
    "movementSpeedRange": {
      "min": 28,
      "max": 38
    },
    "movementFrequency": 1,
    "movementPatterns": [
      "horizontal",
      "vertical",
      "diagonal"
    ],
    "movementBehavior": "chaotic"
  },
  "patternIds": [
    "tokomon-to-patamon"
  ]
} satisfies DigimonSpecies

export default TOKOMON_SPECIES
