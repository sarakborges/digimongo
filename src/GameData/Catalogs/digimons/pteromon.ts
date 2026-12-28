import type { DigimonSpecies } from '../../../Types'

// prettier-ignore
export const PTEROMON_SPECIES = {
  "id": "pteromon",
  "name": "Pteromon",
  "japaneseName": "プテロモン",
  "image": "/digimons/pteromon.png",
  "fields": [
    "Wind Guardians"
  ],
  "codeFragmentDrop": {
    "min": 1,
    "max": 2
  },
  "description": "A Bird Dragon Digimon that flies freely through the skies over vast forests. The soft horns on its head act as sensory organs, helping it read the wind and detect changes in climate. It is curious about other species and can rapidly regrow its feathers to heal injuries.",
  "referenceUrl": "https://wikimon.net/Pteromon",
  "attackIds": [
    "wind-slicer",
    "rumble-claw"
  ],
  "baseStats": {
    "attack": 154,
    "defense": 143,
    "stamina": 176
  },
  "stage": "Rookie",
  "attribute": "Data",
  "patternDropChance": 0.05,
  "capture": {
    "clicksRequired": 5,
    "missEscapeChanceIncrease": 0.1,
    "movementSpeed": 37,
    "hitboxWidth": 164,
    "hitboxHeight": 164,
    "movementSpeedRange": {
      "min": 25,
      "max": 33
    },
    "movementFrequency": 1.1,
    "movementPatterns": [
      "diagonal"
    ]
  },
  "referenceAttacks": [
    "Wind Slicer",
    "Rumble Claw"
  ]
} satisfies DigimonSpecies

export default PTEROMON_SPECIES
