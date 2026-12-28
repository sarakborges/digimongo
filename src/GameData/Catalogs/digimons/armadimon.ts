import type { DigimonSpecies } from '../../../Types'

// prettier-ignore
export const ARMADIMON_SPECIES = {
  "id": "armadimon",
  "name": "Armadimon",
  "japaneseName": "アルマジモン",
  "image": "/digimons/armadimon.png",
  "fields": [
    "Deep Savers",
    "Nature Spirits"
  ],
  "codeFragmentDrop": {
    "min": 1,
    "max": 2
  },
  "description": "A Mammal Digimon whose body is covered in a hard shell. It has a carefree, charming personality and great physical strength, and can curl up into a ball to rush an opponent. As an ancient species, it can also use special Armor Evolutions.",
  "referenceUrl": "https://wikimon.net/Armadimon",
  "attackIds": [
    "scratch-beat",
    "rolling-stone"
  ],
  "baseStats": {
    "attack": 140,
    "defense": 176,
    "stamina": 182
  },
  "stage": "Rookie",
  "attribute": "Vaccine",
  "patternDropChance": 0.05,
  "capture": {
    "clicksRequired": 5,
    "missEscapeChanceIncrease": 0.1,
    "movementSpeed": 30,
    "hitboxWidth": 164,
    "hitboxHeight": 164,
    "movementSpeedRange": {
      "min": 18,
      "max": 26
    },
    "movementFrequency": 0.9,
    "movementPatterns": [
      "horizontal"
    ]
  },
  "referenceAttacks": [
    "Scratch Beat",
    "Rolling Stone",
    "Rigid Block"
  ]
} satisfies DigimonSpecies

export default ARMADIMON_SPECIES
