import type { DigimonSpecies } from '../../../Types'

// prettier-ignore
export const AGUMON_SPECIES = {
  "id": "agumon",
  "name": "Agumon",
  "japaneseName": "アグモン",
  "image": "/digimons/agumon.png",
  "fields": [
    "Dragon's Roar",
    "Metal Empire",
    "Nature Spirits",
    "Virus Busters"
  ],
  "codeFragmentDrop": {
    "min": 1,
    "max": 2
  },
  "description": "A small bipedal reptile Digimon resembling a dinosaur. Still growing, it is not yet especially powerful, but its fearless temperament, sharp claws, and fiery Baby Flame make it a determined fighter.",
  "referenceUrl": "https://wikimon.net/Agumon",
  "attackIds": [
    "sharp-claws",
    "baby-flame"
  ],
  "baseStats": {
    "attack": 151,
    "defense": 134,
    "stamina": 176
  },
  "stage": "Rookie",
  "attribute": "Vaccine",
  "patternDropChance": 0.05,
  "capture": {
    "clicksRequired": 5,
    "missEscapeChanceIncrease": 0.1,
    "movementSpeed": 34,
    "hitboxWidth": 164,
    "hitboxHeight": 164,
    "movementSpeedRange": {
      "min": 29,
      "max": 39
    },
    "movementFrequency": 0.72,
    "movementPatterns": [
      "horizontal",
      "vertical",
      "diagonal"
    ],
    "movementBehavior": "chaotic"
  },
  "referenceAttacks": [
    "Baby Flame",
    "Spitfire",
    "Cross Fight",
    "Surudoi Tsume",
    "Sharp Nail",
    "Baby Burner",
    "Triple Baby Flame",
    "Battle Hawk",
    "Kūchū Baby Flame",
    "Mach Jab",
    "Mach Jab Combo",
    "Dynamite Kick",
    "Uppercut",
    "Agumon Dive",
    "Wild Whip",
    "Final Claw",
    "Splash Kick"
  ]
} satisfies DigimonSpecies

export default AGUMON_SPECIES
