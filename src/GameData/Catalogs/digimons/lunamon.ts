import type { DigimonSpecies } from '../../../Types'

// prettier-ignore
export const LUNAMON_SPECIES = {
  "id": "lunamon",
  "name": "Lunamon",
  "japaneseName": "ルナモン",
  "image": "/digimons/lunamon.png",
  "fields": [
    "Deep Savers",
    "Nature Spirits",
    "Nightmare Soldiers"
  ],
  "codeFragmentDrop": {
    "min": 1,
    "max": 2
  },
  "description": "A rabbit-like Mammal Digimon born from the fusion of moon-watching data. Its large ears can recognize sounds from far away, and although timid, it becomes attached easily and cannot stand being alone. It attacks with dark-powered claws and water orbs fired from its forehead antenna.",
  "referenceUrl": "https://wikimon.net/Lunamon",
  "attackIds": [
    "luna-claw",
    "tear-shoot"
  ],
  "baseStats": {
    "attack": 151,
    "defense": 146,
    "stamina": 182
  },
  "stage": "Rookie",
  "attribute": "Data",
  "patternDropChance": 0.05,
  "capture": {
    "clicksRequired": 5,
    "missEscapeChanceIncrease": 0.1,
    "movementSpeed": 33,
    "hitboxWidth": 164,
    "hitboxHeight": 164,
    "movementSpeedRange": {
      "min": 28,
      "max": 39
    },
    "movementFrequency": 0.62,
    "movementPauseDuration": {
      "min": 0.12,
      "max": 0.4
    },
    "movementPatterns": [
      "horizontal",
      "vertical",
      "diagonal"
    ],
    "movementBehavior": "unpredictable"
  },
  "referenceAttacks": [
    "Luna Claw",
    "Tear Shoot",
    "Lop-ear Ripple"
  ]
} satisfies DigimonSpecies

export default LUNAMON_SPECIES
