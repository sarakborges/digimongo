import type { DigimonSpecies } from '../../../Types'

// prettier-ignore
export const FURAFIMON_SPECIES = {
  "id": "furafimon",
  "name": "Furafimon",
  "japaneseName": "フラフィモン",
  "fields": [],
  "codeFragmentDrop": {
    "min": 1,
    "max": 2
  },
  "description": "A small bird Digimon that hides among forest leaves and climbs vertical tree trunks with great agility.",
  "referenceUrl": "https://wikimon.net/Fluffymon",
  "image": "/digimons/furafimon.png",
  "attackIds": [
    "tackle-fast",
    "birdy-head"
  ],
  "baseStats": {
    "attack": 101,
    "defense": 86,
    "stamina": 130
  },
  "stage": "In-Training",
  "attribute": "No Attribute",
  "patternDropChance": 0.05,
  "capture": {
    "clicksRequired": 5,
    "missEscapeChanceIncrease": 0.1,
    "movementSpeed": 28,
    "hitboxWidth": 164,
    "hitboxHeight": 164,
    "movementPatterns": [
      "diagonal"
    ]
  },
  "patternIds": [
    "furafimon-to-pteromon"
  ]
} satisfies DigimonSpecies

export default FURAFIMON_SPECIES
