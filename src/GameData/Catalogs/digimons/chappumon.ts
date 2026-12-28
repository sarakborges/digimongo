import type { DigimonSpecies } from '../../../Types'

// prettier-ignore
export const CHAPPUMON_SPECIES = {
  "id": "chappumon",
  "name": "Chappumon",
  "japaneseName": "チャップモン",
  "fields": [],
  "codeFragmentDrop": {
    "min": 1,
    "max": 2
  },
  "description": "An aquatic Digimon found only in clear waters, where it spends much of its time floating at the surface.",
  "referenceUrl": "https://wikimon.net/Chapmon",
  "image": "/digimons/chappumon.png",
  "attackIds": [
    "awa",
    "foam-shower"
  ],
  "baseStats": {
    "attack": 86,
    "defense": 108,
    "stamina": 144
  },
  "stage": "In-Training",
  "attribute": "No Attribute",
  "patternDropChance": 0.05,
  "capture": {
    "clicksRequired": 5,
    "missEscapeChanceIncrease": 0.1,
    "movementSpeed": 0,
    "hitboxWidth": 164,
    "hitboxHeight": 164,
    "movementPatterns": []
  },
  "patternIds": [
    "chappumon-to-kamemon"
  ]
} satisfies DigimonSpecies

export default CHAPPUMON_SPECIES
