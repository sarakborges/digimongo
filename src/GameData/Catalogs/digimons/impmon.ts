import type { DigimonSpecies } from '../../../Types'

// prettier-ignore
export const IMPMON_SPECIES = {
  "id": "impmon",
  "name": "Impmon",
  "japaneseName": "インプモン",
  "image": "/digimons/impmon.png",
  "fields": [
    "Nightmare Soldiers"
  ],
  "codeFragmentDrop": {
    "min": 1,
    "max": 2
  },
  "description": "A Small Devil Digimon with the appearance of a young demon. It loves pranks and enjoys embarrassing its opponents, and it can cause nearby electronic devices to malfunction. Although mischievous and proud, it refuses to bow to the strong and hides a lonely side beneath its attitude.",
  "referenceUrl": "https://wikimon.net/Impmon",
  "attackIds": [
    "summon",
    "night-of-fire"
  ],
  "baseStats": {
    "attack": 160,
    "defense": 132,
    "stamina": 171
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
    "movementFrequency": 0.34,
    "movementPauseDuration": {
      "min": 0.1,
      "max": 0.3
    },
    "movementPatterns": [
      "horizontal",
      "vertical",
      "diagonal"
    ],
    "movementBehavior": "chaotic"
  },
  "referenceAttacks": [
    "Summon",
    "Night of Fire",
    "Dash Night of Fire"
  ]
} satisfies DigimonSpecies

export default IMPMON_SPECIES
