import type { DigimonSpecies } from '../../../Types'

// prettier-ignore
export const CHICCHIMON_SPECIES = {
  "id": "chicchimon",
  "name": "Chicchimon",
  "japaneseName": "チッチモン",
  "fields": [
    "Virus Busters",
    "Wind Guardians"
  ],
  "codeFragmentDrop": {
    "min": 1,
    "max": 2
  },
  "description": "A fluffy yellow chick Digimon that cannot fly yet and gets around by hopping while flapping its tiny wings.",
  "referenceUrl": "https://wikimon.net/Chicchimon",
  "image": "/digimons/chicchimon.png",
  "attackIds": [
    "san-no-awa-fast",
    "petit-holy-flare"
  ],
  "baseStats": {
    "attack": 91,
    "defense": 96,
    "stamina": 139
  },
  "stage": "In-Training",
  "attribute": "No Attribute",
  "patternDropChance": 0.05,
  "capture": {
    "clicksRequired": 5,
    "missEscapeChanceIncrease": 0.1,
    "movementSpeed": 18,
    "hitboxWidth": 164,
    "hitboxHeight": 164,
    "movementPatterns": [
      "vertical"
    ]
  },
  "patternIds": [
    "chicchimon-to-falcomon-2006"
  ]
} satisfies DigimonSpecies

export default CHICCHIMON_SPECIES
