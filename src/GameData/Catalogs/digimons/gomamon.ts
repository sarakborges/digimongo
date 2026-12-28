import type { DigimonSpecies } from '../../../Types'

// prettier-ignore
export const GOMAMON_SPECIES = {
  "id": "gomamon",
  "name": "Gomamon",
  "japaneseName": "ゴマモン",
  "image": "/digimons/gomamon.png",
  "fields": [
    "Deep Savers",
    "Nature Spirits"
  ],
  "codeFragmentDrop": {
    "min": 1,
    "max": 2
  },
  "description": "A Marine Beast Digimon that can move on land and is covered in temperature-maintaining fur. Its mischievous personality makes it fiddle with everything it sees, while its powerful claws can break through solid ice. It commands small fish followers to attack together.",
  "referenceUrl": "https://wikimon.net/Gomamon",
  "attackIds": [
    "surudoi-tsume",
    "marching-fishes"
  ],
  "baseStats": {
    "attack": 140,
    "defense": 160,
    "stamina": 182
  },
  "stage": "Rookie",
  "attribute": "Vaccine",
  "patternDropChance": 0.05,
  "capture": {
    "clicksRequired": 5,
    "missEscapeChanceIncrease": 0.1,
    "movementSpeed": 31,
    "hitboxWidth": 164,
    "hitboxHeight": 164,
    "movementSpeedRange": {
      "min": 19,
      "max": 27
    },
    "movementFrequency": 0.95,
    "movementPatterns": [
      "horizontal"
    ]
  },
  "referenceAttacks": [
    "Marching Fishes",
    "Surudoi Tsume",
    "Sharp Edge",
    "Surfer Dive",
    "Tail Slap",
    "Bubble Barrier",
    "Sliding Seal",
    "Water Shot",
    "Water Current Ball",
    "Water Current Throw",
    "Giant Water Current",
    "Giant Water Current Strike"
  ]
} satisfies DigimonSpecies

export default GOMAMON_SPECIES
