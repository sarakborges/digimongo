import type { DigimonSpecies } from '../../../Types'

// prettier-ignore
export const PALMON_SPECIES = {
  "id": "palmon",
  "name": "Palmon",
  "japaneseName": "パルモン",
  "image": "/digimons/palmon.png",
  "fields": [
    "Jungle Troopers",
    "Nature Spirits",
    "Wind Guardians"
  ],
  "codeFragmentDrop": {
    "min": 1,
    "max": 2
  },
  "description": "A Plant Digimon with a tropical flower blooming on its head. It performs photosynthesis during the day and can release either a sweet fragrance or a foul odor depending on its mood. Its poisonous vines can immobilize opponents.",
  "referenceUrl": "https://wikimon.net/Palmon",
  "attackIds": [
    "root-stretch",
    "poison-ivy"
  ],
  "baseStats": {
    "attack": 143,
    "defense": 151,
    "stamina": 179
  },
  "stage": "Rookie",
  "attribute": "Data",
  "patternDropChance": 0.05,
  "capture": {
    "clicksRequired": 5,
    "missEscapeChanceIncrease": 0.1,
    "movementSpeed": 0,
    "hitboxWidth": 164,
    "hitboxHeight": 164,
    "movementPatterns": [
      "echoing"
    ]
  },
  "referenceAttacks": [
    "Poison Ivy",
    "Plant Shock",
    "Kusai Nioi",
    "Root Stretch",
    "Totemo Kusai Nioi",
    "Thorn Throw",
    "Sleep Spore",
    "Thorn Thrust",
    "Nioi Kougeki",
    "Poison Powder"
  ]
} satisfies DigimonSpecies

export default PALMON_SPECIES
