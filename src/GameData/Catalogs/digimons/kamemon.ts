import type { DigimonSpecies } from '../../../Types'

// prettier-ignore
export const KAMEMON_SPECIES = {
  "id": "kamemon",
  "name": "Kamemon",
  "japaneseName": "カメモン",
  "image": "/digimons/kamemon.png",
  "fields": [
    "Deep Savers"
  ],
  "codeFragmentDrop": {
    "min": 1,
    "max": 2
  },
  "description": "A Cyborg Digimon with a shell resembling a mouse. It launches a guided arrow-shaped missile and can roll the ball in its abdomen to charge forward, striking with the helmet on its head. It can also retract its body into its shell and reflect incoming attacks.",
  "referenceUrl": "https://wikimon.net/Kamemon",
  "attackIds": [
    "met-tackle",
    "pointer-arrow"
  ],
  "baseStats": {
    "attack": 146,
    "defense": 165,
    "stamina": 179
  },
  "stage": "Rookie",
  "attribute": "Data",
  "patternDropChance": 0.05,
  "capture": {
    "clicksRequired": 5,
    "missEscapeChanceIncrease": 0.1,
    "movementSpeed": 31,
    "hitboxWidth": 164,
    "hitboxHeight": 164,
    "movementSpeedRange": {
      "min": 19,
      "max": 27
    },
    "movementFrequency": 0.95,
    "movementPatterns": [
      "horizontal"
    ]
  },
  "referenceAttacks": [
    "Pointer Arrow",
    "'met Tackle",
    "Koura Guard",
    "Koura Attack",
    "Water Shot"
  ]
} satisfies DigimonSpecies

export default KAMEMON_SPECIES
