import type { DigimonSpecies } from '../../../Types'

// prettier-ignore
export const SAKUTTOMON_SPECIES = {
  "id": "sakuttomon",
  "name": "Sakuttomon",
  "japaneseName": "サクットモン",
  "fields": [],
  "codeFragmentDrop": {
    "min": 1,
    "max": 2
  },
  "description": "A small blade-wielding Digimon with two cutting edges and improved balance from its newly developed feet.",
  "referenceUrl": "https://wikimon.net/Sakuttomon",
  "image": "/digimons/sakuttomon.png",
  "attackIds": [
    "kamitsuki",
    "sakusaku"
  ],
  "baseStats": {
    "attack": 110,
    "defense": 94,
    "stamina": 125
  },
  "stage": "In-Training",
  "attribute": "No Attribute",
  "patternDropChance": 0.05,
  "capture": {
    "clicksRequired": 5,
    "missEscapeChanceIncrease": 0.1,
    "movementSpeed": 25,
    "hitboxWidth": 164,
    "hitboxHeight": 164,
    "movementPatterns": [
      "diagonal"
    ]
  },
  "patternIds": [
    "sakuttomon-to-ludomon"
  ]
} satisfies DigimonSpecies

export default SAKUTTOMON_SPECIES
