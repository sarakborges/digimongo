import type { DigimonSpecies } from '../../../Types'

// prettier-ignore
export const LOOGAMON_SPECIES = {
  "id": "loogamon",
  "name": "Loogamon",
  "japaneseName": "ルガモン",
  "image": "/digimons/loogamon.png",
  "fields": [
    "Nightmare Soldiers"
  ],
  "codeFragmentDrop": {
    "min": 1,
    "max": 2
  },
  "description": "A Demon Beast Digimon presumed to be an experimental Prototype Digimon because of the outdated Interface on its brow. Data of the warg from real-world mythology is said to be embedded deep within its Digicore, giving it a surprisingly violent nature for a Child-level Digimon. Though it resembles a puppy, it fiercely counterattacks careless approaches and can become a reliable companion to someone it recognizes as its master.",
  "referenceUrl": "https://wikimon.net/Loogamon",
  "attackIds": [
    "howling-fire",
    "spiral-bite"
  ],
  "baseStats": {
    "attack": 168,
    "defense": 137,
    "stamina": 174
  },
  "stage": "Rookie",
  "attribute": "Virus",
  "patternDropChance": 0.05,
  "capture": {
    "clicksRequired": 5,
    "missEscapeChanceIncrease": 0.1,
    "movementSpeed": 40,
    "hitboxWidth": 164,
    "hitboxHeight": 164,
    "movementSpeedRange": {
      "min": 35,
      "max": 46
    },
    "movementFrequency": 0.32,
    "movementPatterns": [
      "horizontal",
      "vertical",
      "diagonal"
    ],
    "movementBehavior": "chaotic"
  },
  "referenceAttacks": [
    "Howling Fire",
    "Spiral Bite"
  ]
} satisfies DigimonSpecies

export default LOOGAMON_SPECIES
