import type { DigimonSpecies } from '../../../Types'

// prettier-ignore
export const MOCHIMON_SPECIES = {
  "id": "mochimon",
  "name": "Mochimon",
  "japaneseName": "モチモン",
  "fields": [
    "Metal Empire",
    "Nature Spirits"
  ],
  "codeFragmentDrop": {
    "min": 1,
    "max": 2
  },
  "description": "A soft-bodied Digimon with elastic skin and small protrusions beneath its body for movement. It is highly intelligent, understands human speech, and uses elastic bubbles to restrain foes.",
  "referenceUrl": "https://wikimon.net/Mochimon",
  "image": "/digimons/mochimon.png",
  "attackIds": [
    "awa",
    "shinshukusei-no-aru-awa"
  ],
  "baseStats": {
    "attack": 72,
    "defense": 115,
    "stamina": 142
  },
  "stage": "In-Training",
  "attribute": "No Attribute",
  "patternDropChance": 0.05,
  "capture": {
    "clicksRequired": 5,
    "missEscapeChanceIncrease": 0.1,
    "movementSpeed": 16,
    "hitboxWidth": 164,
    "hitboxHeight": 164,
    "movementSpeedRange": {
      "min": 12,
      "max": 18
    },
    "movementFrequency": 2.1,
    "movementPauseDuration": {
      "min": 1.6,
      "max": 2.8
    },
    "movementPatterns": [
      "horizontal",
      "vertical",
      "diagonal"
    ],
    "movementBehavior": "unpredictable"
  },
  "patternIds": [
    "mochimon-to-tentomon"
  ]
} satisfies DigimonSpecies

export default MOCHIMON_SPECIES
