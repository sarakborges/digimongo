import type { DigimonSpecies } from '../../../Types'

// prettier-ignore
export const MONODRAMON_SPECIES = {
  "id": "monodramon",
  "name": "Monodramon",
  "japaneseName": "モノドラモン",
  "image": "/digimons/monodramon.png",
  "fields": [
    "Dragon's Roar",
    "Metal Empire",
    "Nature Spirits"
  ],
  "codeFragmentDrop": {
    "min": 1,
    "max": 2
  },
  "description": "A Small Dragon Digimon with bat-like wings attached to its hands, though it cannot fly. Despite its Vaccine attribute, it has a rough, brawl-loving personality and often gets into fights. Its powerful claws and biting attacks make it a tenacious combatant.",
  "referenceUrl": "https://wikimon.net/Monodramon",
  "attackIds": [
    "crack-bite",
    "beat-knuckle"
  ],
  "baseStats": {
    "attack": 162,
    "defense": 143,
    "stamina": 168
  },
  "stage": "Rookie",
  "attribute": "Vaccine",
  "patternDropChance": 0.05,
  "capture": {
    "clicksRequired": 5,
    "missEscapeChanceIncrease": 0.1,
    "movementSpeed": 39,
    "hitboxWidth": 164,
    "hitboxHeight": 164,
    "movementSpeedRange": {
      "min": 34,
      "max": 45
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
    "Crack Bite",
    "Beat Knuckle"
  ]
} satisfies DigimonSpecies

export default MONODRAMON_SPECIES
