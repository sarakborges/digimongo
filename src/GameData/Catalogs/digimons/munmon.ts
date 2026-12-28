import type { DigimonSpecies } from '../../../Types'

// prettier-ignore
export const MUNMON_SPECIES = {
  "id": "munmon",
  "name": "Munmon",
  "japaneseName": "ムンモン",
  "fields": [],
  "codeFragmentDrop": {
    "min": 1,
    "max": 2
  },
  "description": "A droplet-shaped Baby Digimon that appears on bright moonlit nights and drifts through the air.",
  "referenceUrl": "https://wikimon.net/Moonmon",
  "image": "/digimons/munmon.png",
  "attackIds": [
    "awa",
    "moonlight-bubble"
  ],
  "baseStats": {
    "attack": 86,
    "defense": 101,
    "stamina": 139
  },
  "stage": "In-Training",
  "attribute": "No Attribute",
  "patternDropChance": 0.05,
  "capture": {
    "clicksRequired": 5,
    "missEscapeChanceIncrease": 0.1,
    "movementSpeed": 16,
    "hitboxWidth": 164,
    "hitboxHeight": 164,
    "movementPatterns": [
      "vertical"
    ]
  },
  "patternIds": [
    "munmon-to-lunamon"
  ]
} satisfies DigimonSpecies

export default MUNMON_SPECIES
