import type { DigimonSpecies } from '../../../Types'

// prettier-ignore
export const TSUMEMON_SPECIES = {
  "id": "tsumemon",
  "name": "Tsumemon",
  "japaneseName": "ツメモン",
  "fields": [
    "Nightmare Soldiers"
  ],
  "codeFragmentDrop": {
    "min": 1,
    "max": 2
  },
  "description": "A clawed, tentacled Digimon that consumes data rapidly and can destabilize the Network.",
  "referenceUrl": "https://wikimon.net/Tsumemon",
  "image": "/digimons/tsumemon.png",
  "attackIds": [
    "kamitsuki",
    "nail-scratch"
  ],
  "baseStats": {
    "attack": 101,
    "defense": 91,
    "stamina": 130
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
      "horizontal",
      "vertical",
      "diagonal"
    ],
    "movementBehavior": "unpredictable"
  },
  "patternIds": [
    "tsumemon-to-keramon"
  ]
} satisfies DigimonSpecies

export default TSUMEMON_SPECIES
