import type { DigimonSpecies } from '../../../Types'

// prettier-ignore
export const PAGUMON_SPECIES = {
  "id": "pagumon",
  "name": "Pagumon",
  "japaneseName": "パグモン",
  "fields": [
    "Nightmare Soldiers"
  ],
  "codeFragmentDrop": {
    "min": 1,
    "max": 2
  },
  "description": "A mischievous small Digimon that uses the ear-like growths on its head to fly close to the ground and tease others.",
  "referenceUrl": "https://wikimon.net/Pagumon",
  "image": "/digimons/pagumon.png",
  "attackIds": [
    "awa",
    "doku-no-awa"
  ],
  "baseStats": {
    "attack": 94,
    "defense": 91,
    "stamina": 132
  },
  "stage": "In-Training",
  "attribute": "No Attribute",
  "patternDropChance": 0.05,
  "capture": {
    "clicksRequired": 5,
    "missEscapeChanceIncrease": 0.1,
    "movementSpeed": 19,
    "hitboxWidth": 164,
    "hitboxHeight": 164,
    "movementPatterns": [
      "vertical"
    ]
  },
  "patternIds": [
    "pagumon-to-gazimon"
  ]
} satisfies DigimonSpecies

export default PAGUMON_SPECIES
