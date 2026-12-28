import type { DigimonSpecies } from '../../../Types'

// prettier-ignore
export const HAWKMON_SPECIES = {
  "id": "hawkmon",
  "name": "Hawkmon",
  "japaneseName": "ホークモン",
  "image": "/digimons/hawkmon.png",
  "fields": [
    "Wind Guardians"
  ],
  "codeFragmentDrop": {
    "min": 1,
    "max": 2
  },
  "description": "A very polite Bird Digimon that is always calm, cool, and collected. It is a descendant of an ancient species and can borrow the power of a Digimental to Armor Evolve. Its signature Beak Pecker and Feather Slash make use of its beak and head ornament.",
  "referenceUrl": "https://wikimon.net/Hawkmon",
  "attackIds": [
    "beak-pecker",
    "feather-slash"
  ],
  "baseStats": {
    "attack": 148,
    "defense": 157,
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
      "min": 23,
      "max": 31
    },
    "movementFrequency": 1.1,
    "movementPatterns": [
      "diagonal"
    ]
  },
  "referenceAttacks": [
    "Beak Pecker",
    "Feather Slash",
    "Loop the Hawk"
  ]
} satisfies DigimonSpecies

export default HAWKMON_SPECIES
