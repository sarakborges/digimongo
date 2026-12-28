import type { DigimonSpecies } from '../../../Types'

// prettier-ignore
export const LUDOMON_SPECIES = {
  "id": "ludomon",
  "name": "Ludomon",
  "japaneseName": "ルドモン",
  "image": "/digimons/ludomon.png",
  "fields": [],
  "codeFragmentDrop": {
    "min": 1,
    "max": 2
  },
  "description": "One of the Legend-Arms, a group of Digimon capable of transforming into weapons. Ludomon is the only member able to transform into a shield. It carries sturdy steel shields on its head and arms, protecting itself and others from attacks in every direction.",
  "referenceUrl": "https://wikimon.net/Ludomon",
  "attackIds": [
    "charge",
    "wall-rake"
  ],
  "baseStats": {
    "attack": 140,
    "defense": 179,
    "stamina": 182
  },
  "stage": "Rookie",
  "attribute": "Data",
  "patternDropChance": 0.05,
  "capture": {
    "clicksRequired": 5,
    "missEscapeChanceIncrease": 0.1,
    "movementSpeed": 28,
    "hitboxWidth": 164,
    "hitboxHeight": 164,
    "movementSpeedRange": {
      "min": 17,
      "max": 23
    },
    "movementFrequency": 0.9,
    "movementPatterns": [
      "horizontal"
    ]
  },
  "referenceAttacks": [
    "Wall Rake"
  ]
} satisfies DigimonSpecies

export default LUDOMON_SPECIES
