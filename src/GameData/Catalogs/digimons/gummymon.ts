import type { DigimonSpecies } from '../../../Types'

// prettier-ignore
export const GUMMYMON_SPECIES = {
  "id": "gummymon",
  "name": "Gummymon",
  "japaneseName": "グミモン",
  "fields": [
    "Nature Spirits",
    "Virus Busters"
  ],
  "codeFragmentDrop": {
    "min": 1,
    "max": 2
  },
  "description": "An energetic, cheerful Digimon with a soft, unstable body and hardened horn tips. It intimidates opponents with headbutts and can spit adhesive bubbles.",
  "referenceUrl": "https://wikimon.net/Gummymon",
  "image": "/digimons/gummymon.png",
  "attackIds": [
    "san-no-awa-fast",
    "double-bobble"
  ],
  "baseStats": {
    "attack": 82,
    "defense": 84,
    "stamina": 144
  },
  "stage": "In-Training",
  "attribute": "No Attribute",
  "patternDropChance": 0.05,
  "capture": {
    "clicksRequired": 5,
    "missEscapeChanceIncrease": 0.1,
    "movementSpeed": 32,
    "hitboxWidth": 164,
    "hitboxHeight": 164,
    "movementSpeedRange": {
      "min": 26,
      "max": 36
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
    "gummymon-to-terriermon"
  ]
} satisfies DigimonSpecies

export default GUMMYMON_SPECIES
