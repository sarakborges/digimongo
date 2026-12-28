import type { DigimonSpecies } from '../../../Types'

// prettier-ignore
export const DORUMON_SPECIES = {
  "id": "dorumon",
  "name": "DORUmon",
  "japaneseName": "ドルモン",
  "image": "/digimons/dorumon.png",
  "fields": [
    "Dragon's Roar",
    "Nature Spirits",
    "Virus Busters"
  ],
  "codeFragmentDrop": {
    "min": 1,
    "max": 2
  },
  "description": "A Beast Digimon with an outdated interface on its forehead, believed to be an experimental prototype. Its strong combat instincts make it bark and bite at anything, while its Digicore contains powerful life-force data associated with dragons.",
  "referenceUrl": "https://wikimon.net/DORUmon",
  "attackIds": [
    "dash-metal",
    "metal-cannon"
  ],
  "baseStats": {
    "attack": 157,
    "defense": 148,
    "stamina": 174
  },
  "stage": "Rookie",
  "attribute": "Data",
  "patternDropChance": 0.05,
  "capture": {
    "clicksRequired": 5,
    "missEscapeChanceIncrease": 0.1,
    "movementSpeed": 35,
    "hitboxWidth": 164,
    "hitboxHeight": 164,
    "movementSpeedRange": {
      "min": 30,
      "max": 40
    },
    "movementFrequency": 0.72,
    "movementPatterns": [
      "horizontal",
      "vertical",
      "diagonal"
    ],
    "movementBehavior": "chaotic"
  },
  "referenceAttacks": [
    "Dash Metal",
    "Metal Cannon",
    "Hyper Dash Metal",
    "Metal Shoot",
    "Dino Tooth"
  ]
} satisfies DigimonSpecies

export default DORUMON_SPECIES
