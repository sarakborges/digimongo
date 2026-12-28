import type { DigimonSpecies } from '../../../Types'

// prettier-ignore
export const DORIMON_SPECIES = {
  "id": "dorimon",
  "name": "Dorimon",
  "japaneseName": "ドリモン",
  "fields": [
    "Nature Spirits"
  ],
  "codeFragmentDrop": {
    "min": 1,
    "max": 2
  },
  "description": "A wild Lesser Digimon built for straight-line speed. It dislikes domestication and may charge recklessly at anything that approaches; its hardened ears act like horns.",
  "referenceUrl": "https://wikimon.net/Dorimon",
  "image": "/digimons/dorimon.png",
  "attackIds": [
    "charge",
    "san-no-awa-fast",
    "metal-drop"
  ],
  "baseStats": {
    "attack": 96,
    "defense": 91,
    "stamina": 134
  },
  "stage": "In-Training",
  "attribute": "No Attribute",
  "patternDropChance": 0.05,
  "capture": {
    "clicksRequired": 5,
    "missEscapeChanceIncrease": 0.1,
    "movementSpeed": 44,
    "hitboxWidth": 164,
    "hitboxHeight": 164,
    "movementPatterns": [
      "horizontal"
    ]
  },
  "patternIds": [
    "dorimon-to-dorumon"
  ]
} satisfies DigimonSpecies

export default DORIMON_SPECIES
