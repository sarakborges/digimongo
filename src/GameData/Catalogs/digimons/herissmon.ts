import type { DigimonSpecies } from '../../../Types'

// prettier-ignore
export const HERISSMON_SPECIES = {
  "id": "herissmon",
  "name": "Herissmon",
  "japaneseName": "エリスモン",
  "image": "/digimons/herissmon.png",
  "fields": [],
  "codeFragmentDrop": {
    "min": 1,
    "max": 2
  },
  "description": "A curious but cautious Mammal Digimon with hard, needle-like quills. When frightened, it raises its quills and curls into a ball until danger passes. It becomes strongly attached to those it trusts and keeps favorite treasures hidden in its fur.",
  "referenceUrl": "https://wikimon.net/Herissmon",
  "attackIds": [
    "lightning-fur",
    "kenzan-dive"
  ],
  "baseStats": {
    "attack": 151,
    "defense": 154,
    "stamina": 176
  },
  "stage": "Rookie",
  "attribute": "Data",
  "patternDropChance": 0.05,
  "capture": {
    "clicksRequired": 5,
    "missEscapeChanceIncrease": 0.1,
    "movementSpeed": 32,
    "hitboxWidth": 164,
    "hitboxHeight": 164,
    "movementSpeedRange": {
      "min": 27,
      "max": 37
    },
    "movementFrequency": 1.05,
    "movementPatterns": [
      "horizontal",
      "vertical",
      "diagonal"
    ],
    "movementBehavior": "chaotic",
    "movementTrajectory": "curved"
  },
  "referenceAttacks": [
    "Lightning Fur",
    "Kenzan Dive"
  ]
} satisfies DigimonSpecies

export default HERISSMON_SPECIES
