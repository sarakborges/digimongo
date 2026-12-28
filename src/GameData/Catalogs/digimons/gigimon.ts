import type { DigimonSpecies } from '../../../Types'

// prettier-ignore
export const GIGIMON_SPECIES = {
  "id": "gigimon",
  "name": "Gigimon",
  "japaneseName": "ギギモン",
  "fields": [
    "Dragon's Roar"
  ],
  "codeFragmentDrop": {
    "min": 1,
    "max": 2
  },
  "description": "A four-legged Baby Digimon with sharp fangs and an aggressive temperament. Though small, it is a Dragon Digimon whose bite can burn its opponent.",
  "referenceUrl": "https://wikimon.net/Gigimon",
  "image": "/digimons/gigimon.png",
  "attackIds": [
    "san-no-awa-fast",
    "hot-bite"
  ],
  "baseStats": {
    "attack": 101,
    "defense": 82,
    "stamina": 132
  },
  "stage": "In-Training",
  "attribute": "No Attribute",
  "patternDropChance": 0.05,
  "capture": {
    "clicksRequired": 5,
    "missEscapeChanceIncrease": 0.1,
    "movementSpeed": 36,
    "hitboxWidth": 164,
    "hitboxHeight": 164,
    "movementSpeedRange": {
      "min": 30,
      "max": 42
    },
    "movementFrequency": 0.8,
    "movementPatterns": [
      "horizontal",
      "vertical",
      "diagonal"
    ],
    "movementBehavior": "chaotic"
  },
  "patternIds": [
    "gigimon-to-guilmon"
  ]
} satisfies DigimonSpecies

export default GIGIMON_SPECIES
