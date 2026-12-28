import type { DigimonSpecies } from '../../../Types'

// prettier-ignore
export const KYOKYOMON_SPECIES = {
  "id": "kyokyomon",
  "name": "Kyokyomon",
  "japaneseName": "キョキョモン",
  "fields": [],
  "codeFragmentDrop": {
    "min": 1,
    "max": 2
  },
  "description": "A long-bodied Digimon that can stretch dramatically when angered, striking forward with a sudden extension.",
  "referenceUrl": "https://wikimon.net/Kyokyomon",
  "image": "/digimons/kyokyomon.png",
  "attackIds": [
    "tackle-fast",
    "metal-straw"
  ],
  "baseStats": {
    "attack": 101,
    "defense": 96,
    "stamina": 130
  },
  "stage": "In-Training",
  "attribute": "No Attribute",
  "patternDropChance": 0.05,
  "capture": {
    "clicksRequired": 5,
    "missEscapeChanceIncrease": 0.1,
    "movementSpeed": 24,
    "hitboxWidth": 164,
    "hitboxHeight": 164,
    "movementPatterns": [
      "horizontal"
    ]
  },
  "patternIds": [
    "kyokyomon-to-ryudamon"
  ]
} satisfies DigimonSpecies

export default KYOKYOMON_SPECIES
