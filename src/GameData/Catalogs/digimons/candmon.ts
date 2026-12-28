import type { DigimonSpecies } from '../../../Types'

// prettier-ignore
export const CANDMON_SPECIES = {
  "id": "candmon",
  "name": "Candmon",
  "japaneseName": "キャンドモン",
  "image": "/digimons/candmon.png",
  "fields": [
    "Nightmare Soldiers"
  ],
  "codeFragmentDrop": {
    "min": 1,
    "max": 2
  },
  "description": "A Flame Digimon with its burning Digicore mounted atop its head. If the flame goes out, it cannot maintain its life processes. Despite its fiery appearance, Candmon has a docile personality and does not harm its surroundings of its own accord.",
  "referenceUrl": "https://wikimon.net/Candmon",
  "attackIds": [
    "melt-wax",
    "bonfire"
  ],
  "baseStats": {
    "attack": 140,
    "defense": 151,
    "stamina": 176
  },
  "stage": "Rookie",
  "attribute": "Data",
  "patternDropChance": 0.05,
  "capture": {
    "clicksRequired": 5,
    "missEscapeChanceIncrease": 0.1,
    "movementSpeed": 0,
    "hitboxWidth": 164,
    "hitboxHeight": 164,
    "movementPatterns": [
      "echoing"
    ]
  },
  "referenceAttacks": [
    "Bonfire"
  ]
} satisfies DigimonSpecies

export default CANDMON_SPECIES
