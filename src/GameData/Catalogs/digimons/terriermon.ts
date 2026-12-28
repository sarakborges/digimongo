import type { DigimonSpecies } from '../../../Types'

// prettier-ignore
export const TERRIERMON_SPECIES = {
  "id": "terriermon",
  "name": "Terriermon",
  "japaneseName": "テリアモン",
  "image": "/digimons/terriermon.png",
  "fields": [
    "Metal Empire",
    "Nature Spirits",
    "Virus Busters",
    "Wind Guardians"
  ],
  "codeFragmentDrop": {
    "min": 1,
    "max": 2
  },
  "description": "A small Beast Digimon with long ears that can act as sensors or help it glide. Although it often appears carefree, Terriermon can focus its energy into powerful attacks and is the partner Digimon of Henry Wong in Digimon Tamers.",
  "referenceUrl": "https://wikimon.net/Terriermon",
  "attackIds": [
    "petit-twister",
    "blazing-fire"
  ],
  "baseStats": {
    "attack": 154,
    "defense": 143,
    "stamina": 179
  },
  "stage": "Rookie",
  "attribute": "Vaccine",
  "patternDropChance": 0.05,
  "capture": {
    "clicksRequired": 5,
    "missEscapeChanceIncrease": 0.1,
    "movementSpeed": 33,
    "hitboxWidth": 164,
    "hitboxHeight": 164,
    "movementSpeedRange": {
      "min": 28,
      "max": 38
    },
    "movementFrequency": 0.68,
    "movementPatterns": [
      "horizontal",
      "vertical",
      "diagonal"
    ],
    "movementBehavior": "chaotic"
  },
  "referenceAttacks": [
    "Petit Twister",
    "Blazing Fire",
    "Double Typhoon",
    "Kūchū Petit Twister Shot",
    "Kūchū Petit Twister",
    "Terrier Punch"
  ]
} satisfies DigimonSpecies

export default TERRIERMON_SPECIES
