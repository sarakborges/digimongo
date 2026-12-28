import type { DigimonSpecies } from '../../../Types'

// prettier-ignore
export const PUSURIMON_SPECIES = {
  "id": "pusurimon",
  "name": "Pusurimon",
  "japaneseName": "プスリモン",
  "fields": [],
  "codeFragmentDrop": {
    "min": 1,
    "max": 2
  },
  "description": "An energetic quadruped with yellow spines that can curl into a compact, spinning ball for a jumping tackle.",
  "referenceUrl": "https://wikimon.net/Pusurimon",
  "image": "/digimons/pusurimon.png",
  "attackIds": [
    "tackle-fast",
    "chikuchiku-rolling"
  ],
  "baseStats": {
    "attack": 103,
    "defense": 96,
    "stamina": 127
  },
  "stage": "In-Training",
  "attribute": "No Attribute",
  "patternDropChance": 0.05,
  "capture": {
    "clicksRequired": 5,
    "missEscapeChanceIncrease": 0.1,
    "movementSpeed": 30,
    "hitboxWidth": 164,
    "hitboxHeight": 164,
    "movementPatterns": [
      "horizontal"
    ]
  },
  "patternIds": [
    "pusurimon-to-herissmon"
  ]
} satisfies DigimonSpecies

export default PUSURIMON_SPECIES
