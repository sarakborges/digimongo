import type { DigimonSpecies } from '../../../Types'

// prettier-ignore
export const HAGURUMON_SPECIES = {
  "id": "hagurumon",
  "name": "Hagurumon",
  "japaneseName": "ハグルモン",
  "image": "/digimons/hagurumon.png",
  "fields": [
    "Metal Empire"
  ],
  "codeFragmentDrop": {
    "min": 1,
    "max": 2
  },
  "description": "A mutant Machine Digimon shaped like a gear. Countless gears rotate inside its body, and if even one is removed, all of them stop, threatening its vital functions. It can implant a computer virus in an opponent to manipulate them, though it has no sense of self and does not realize when others exploit it.",
  "referenceUrl": "https://wikimon.net/Hagurumon",
  "attackIds": [
    "command-input",
    "darkness-gear"
  ],
  "baseStats": {
    "attack": 134,
    "defense": 168,
    "stamina": 171
  },
  "stage": "Rookie",
  "attribute": "Virus",
  "patternDropChance": 0.05,
  "capture": {
    "clicksRequired": 5,
    "missEscapeChanceIncrease": 0.1,
    "movementSpeed": 27,
    "hitboxWidth": 164,
    "hitboxHeight": 164,
    "movementSpeedRange": {
      "min": 23,
      "max": 31
    },
    "movementFrequency": 0.62,
    "movementPatterns": [
      "horizontal",
      "vertical",
      "diagonal"
    ],
    "movementBehavior": "chaotic"
  },
  "referenceAttacks": [
    "Darkness Gear",
    "Command Input",
    "Makikomi",
    "Haguru Attack",
    "Crash Device",
    "Tobni Gonggyeog"
  ]
} satisfies DigimonSpecies

export default HAGURUMON_SPECIES
