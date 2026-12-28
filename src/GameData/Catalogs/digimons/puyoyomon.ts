import type { DigimonSpecies } from '../../../Types'

// prettier-ignore
export const PUYOYOMON_SPECIES = {
  "id": "puyoyomon",
  "name": "Puyoyomon",
  "japaneseName": "プヨヨモン",
  "fields": [],
  "codeFragmentDrop": {
    "min": 1,
    "max": 2
  },
  "description": "A jellyfish-like Baby Digimon whose body developed tentacles after absorbing jellyfish data.",
  "referenceUrl": "https://wikimon.net/Puyoyomon",
  "image": "/digimons/puyoyomon.png",
  "attackIds": [
    "awa",
    "zone-pachipachi"
  ],
  "baseStats": {
    "attack": 89,
    "defense": 103,
    "stamina": 142
  },
  "stage": "In-Training",
  "attribute": "No Attribute",
  "patternDropChance": 0.05,
  "capture": {
    "clicksRequired": 5,
    "missEscapeChanceIncrease": 0.1,
    "movementSpeed": 17,
    "hitboxWidth": 164,
    "hitboxHeight": 164,
    "movementPatterns": [
      "vertical"
    ]
  },
  "patternIds": [
    "puyoyomon-to-jellymon"
  ]
} satisfies DigimonSpecies

export default PUYOYOMON_SPECIES
