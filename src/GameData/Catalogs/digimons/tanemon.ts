import type { DigimonSpecies } from '../../../Types'

// prettier-ignore
export const TANEMON_SPECIES = {
  "id": "tanemon",
  "name": "Tanemon",
  "japaneseName": "タネモン",
  "fields": [
    "Jungle Troopers"
  ],
  "codeFragmentDrop": {
    "min": 1,
    "max": 2
  },
  "description": "A timid bulb Digimon with a sprout growing from its head. When threatened, it buries its body and disguises the sprout as a plant to hide, though herbivores can see through it.",
  "referenceUrl": "https://wikimon.net/Tanemon",
  "image": "/digimons/tanemon.png",
  "attackIds": [
    "awa",
    "nenchakusei-no-awa",
    "tackle-charged"
  ],
  "baseStats": {
    "attack": 53,
    "defense": 122,
    "stamina": 134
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
    "tanemon-to-palmon"
  ]
} satisfies DigimonSpecies

export default TANEMON_SPECIES
