import type { DigimonSpecies } from '../../../Types'

// prettier-ignore
export const PATAMON_SPECIES = {
  "id": "patamon",
  "name": "Patamon",
  "japaneseName": "パタモン",
  "image": "/digimons/patamon.png",
  "fields": [
    "Dragon's Roar",
    "Jungle Troopers",
    "Nature Spirits",
    "Virus Busters",
    "Wind Guardians"
  ],
  "codeFragmentDrop": {
    "min": 1,
    "max": 2
  },
  "description": "A Mammal Digimon characterized by its large ears, which it uses as wings to fly slowly through the air. It has an extremely obedient and straightforward personality, and can exhibit hidden holy power inherited from ancient Digimon.",
  "referenceUrl": "https://wikimon.net/Patamon",
  "attackIds": [
    "air-shot",
    "hane-binta"
  ],
  "baseStats": {
    "attack": 132,
    "defense": 137,
    "stamina": 182
  },
  "stage": "Rookie",
  "attribute": "Data",
  "patternDropChance": 0.05,
  "capture": {
    "clicksRequired": 5,
    "missEscapeChanceIncrease": 0.1,
    "movementSpeed": 28,
    "hitboxWidth": 164,
    "hitboxHeight": 164,
    "movementSpeedRange": {
      "min": 17,
      "max": 24
    },
    "movementFrequency": 0.9,
    "movementPatterns": [
      "diagonal"
    ]
  },
  "referenceAttacks": [
    "Air Shot",
    "Hane Binta",
    "Kūchū Air Shot",
    "Tai Atari",
    "Patapata Hover",
    "Air Slam",
    "Thousand Wing",
    "Sparking Air Shot",
    "Air Gust",
    "Aero Slash",
    "Spin Kick",
    "Glide",
    "Petit Tackle",
    "Tai Atari Bomb",
    "Kūchū Tai Atari Bomb",
    "Geigeki Air Shot"
  ]
} satisfies DigimonSpecies

export default PATAMON_SPECIES
