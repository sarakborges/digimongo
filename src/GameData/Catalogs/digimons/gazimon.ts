import type { DigimonSpecies } from '../../../Types'

// prettier-ignore
export const GAZIMON_SPECIES = {
  "id": "gazimon",
  "name": "Gazimon",
  "japaneseName": "ガジモン",
  "image": "/digimons/gazimon.png",
  "fields": [
    "Nature Spirits",
    "Nightmare Soldiers"
  ],
  "codeFragmentDrop": {
    "min": 1,
    "max": 2
  },
  "description": "A bipedal Mammal Digimon with large, sharp claws. Despite its small size, it has an extremely aggressive temperament and never warms up to humans. It enjoys digging pitfalls to watch other Digimon fall into them, and attacks with its claws and poisonous breath.",
  "referenceUrl": "https://wikimon.net/Gazimon",
  "attackIds": [
    "gazimon-claw",
    "paralyze-breath"
  ],
  "baseStats": {
    "attack": 160,
    "defense": 134,
    "stamina": 171
  },
  "stage": "Rookie",
  "attribute": "Virus",
  "patternDropChance": 0.05,
  "capture": {
    "clicksRequired": 5,
    "missEscapeChanceIncrease": 0.1,
    "movementSpeed": 38,
    "hitboxWidth": 164,
    "hitboxHeight": 164,
    "movementSpeedRange": {
      "min": 33,
      "max": 44
    },
    "movementFrequency": 0.38,
    "movementPatterns": [
      "horizontal",
      "vertical",
      "diagonal"
    ],
    "movementBehavior": "chaotic"
  },
  "referenceAttacks": [
    "Paralyze Breath",
    "Pitfall",
    "Gazimon Claw",
    "Booby Pit"
  ]
} satisfies DigimonSpecies

export default GAZIMON_SPECIES
