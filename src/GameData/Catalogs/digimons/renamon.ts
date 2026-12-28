import type { DigimonSpecies } from '../../../Types'

// prettier-ignore
export const RENAMON_SPECIES = {
  "id": "renamon",
  "name": "Renamon",
  "japaneseName": "レナモン",
  "image": "/digimons/renamon.png",
  "fields": [
    "Nature Spirits",
    "Nightmare Soldiers",
    "Virus Busters"
  ],
  "codeFragmentDrop": {
    "min": 1,
    "max": 2
  },
  "description": "A Beast Man Digimon with the appearance of a golden fox. Calm, disciplined, and highly intelligent, Renamon emphasizes speed and agility over raw power, using varied techniques to outmaneuver opponents.",
  "referenceUrl": "https://wikimon.net/Renamon",
  "attackIds": [
    "kohenkyo",
    "koyosetsu"
  ],
  "baseStats": {
    "attack": 160,
    "defense": 140,
    "stamina": 171
  },
  "stage": "Rookie",
  "attribute": "Data",
  "patternDropChance": 0.05,
  "capture": {
    "clicksRequired": 5,
    "missEscapeChanceIncrease": 0.1,
    "movementSpeed": 40,
    "hitboxWidth": 164,
    "hitboxHeight": 164,
    "movementSpeedRange": {
      "min": 36,
      "max": 46
    },
    "movementFrequency": 0.38,
    "movementPauseDuration": {
      "min": 0.1,
      "max": 0.35
    },
    "movementPatterns": [
      "horizontal",
      "vertical",
      "diagonal"
    ],
    "movementBehavior": "unpredictable"
  },
  "referenceAttacks": [
    "Kohenkyo",
    "Koyōsetsu",
    "Tōhakken",
    "Shōda",
    "Sōzan",
    "Kokaishū",
    "Kūchū Koyōsetsu",
    "Korenkyaku"
  ]
} satisfies DigimonSpecies

export default RENAMON_SPECIES
