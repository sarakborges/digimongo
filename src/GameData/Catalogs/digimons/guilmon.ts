import type { DigimonSpecies } from '../../../Types'

// prettier-ignore
export const GUILMON_SPECIES = {
  "id": "guilmon",
  "name": "Guilmon",
  "japaneseName": "ギルモン",
  "image": "/digimons/guilmon.png",
  "fields": [
    "Deep Savers",
    "Dragon's Roar",
    "Metal Empire",
    "Nature Spirits",
    "Virus Busters"
  ],
  "codeFragmentDrop": {
    "min": 1,
    "max": 2
  },
  "description": "A young dinosaur-like Reptile Digimon with a high instinct for combat. Beneath its playful curiosity lies the ferocity of a carnivore, and its Digital Hazard mark warns of its potential to cause major damage to computer data.",
  "referenceUrl": "https://wikimon.net/Guilmon",
  "attackIds": [
    "wild-scratch",
    "fireball"
  ],
  "baseStats": {
    "attack": 168,
    "defense": 134,
    "stamina": 174
  },
  "stage": "Rookie",
  "attribute": "Virus",
  "patternDropChance": 0.05,
  "capture": {
    "clicksRequired": 5,
    "missEscapeChanceIncrease": 0.1,
    "movementSpeed": 38,
    "hitboxWidth": 164,
    "hitboxHeight": 164,
    "movementSpeedRange": {
      "min": 34,
      "max": 44
    },
    "movementFrequency": 0.38,
    "movementPatterns": [
      "horizontal",
      "vertical",
      "diagonal"
    ],
    "movementBehavior": "chaotic"
  },
  "referenceAttacks": [
    "Rock Breaker",
    "Fireball",
    "Kūchū Fireball",
    "Fire Rock Breaker",
    "Wild Scratch",
    "Kiai Tame",
    "Kurenai-maru",
    "Neck Stretcher",
    "Surudoi Tsume",
    "Thrust",
    "Fire Mitt",
    "Guil Shot",
    "White Wings"
  ]
} satisfies DigimonSpecies

export default GUILMON_SPECIES
