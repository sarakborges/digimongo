import type { DigimonSpecies } from '../../../Types'

// prettier-ignore
export const HOPMON_SPECIES = {
  "id": "hopmon",
  "name": "Hopmon",
  "japaneseName": "ホップモン",
  "fields": [
    "Metal Empire"
  ],
  "codeFragmentDrop": {
    "min": 1,
    "max": 2
  },
  "description": "A Baby Dragon Digimon covered in tiny scales that make it sturdier than it looks. It has overcome its timidity and developed a strong sense of justice even while young.",
  "referenceUrl": "https://wikimon.net/Hopmon",
  "image": "/digimons/hopmon.png",
  "attackIds": [
    "tackle-fast",
    "hop-hip"
  ],
  "baseStats": {
    "attack": 72,
    "defense": 120,
    "stamina": 134
  },
  "stage": "In-Training",
  "attribute": "No Attribute",
  "patternDropChance": 0.05,
  "capture": {
    "clicksRequired": 5,
    "missEscapeChanceIncrease": 0.1,
    "movementSpeed": 20,
    "hitboxWidth": 164,
    "hitboxHeight": 164,
    "movementPatterns": [
      "horizontal"
    ]
  },
  "patternIds": [
    "hopmon-to-monodramon"
  ]
} satisfies DigimonSpecies

export default HOPMON_SPECIES
