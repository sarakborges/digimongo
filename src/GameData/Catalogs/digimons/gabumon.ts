import type { DigimonSpecies } from '../../../Types'

// prettier-ignore
export const GABUMON_SPECIES = {
  "id": "gabumon",
  "name": "Gabumon",
  "japaneseName": "ガブモン",
  "image": "/digimons/gabumon.png",
  "fields": [
    "Metal Empire",
    "Nature Spirits",
    "Virus Busters"
  ],
  "codeFragmentDrop": {
    "min": 1,
    "max": 2
  },
  "description": "A Reptile Digimon that gathers data left behind by Garurumon and shapes it into a fur pelt for protection. It is extremely timid and shy without the pelt, but wearing it transforms its personality and makes it appear much bolder.",
  "referenceUrl": "https://wikimon.net/Gabumon",
  "attackIds": [
    "petit-fire",
    "little-horn"
  ],
  "baseStats": {
    "attack": 143,
    "defense": 154,
    "stamina": 174
  },
  "stage": "Rookie",
  "attribute": "Data",
  "patternDropChance": 0.05,
  "capture": {
    "clicksRequired": 5,
    "missEscapeChanceIncrease": 0.1,
    "movementSpeed": 32,
    "hitboxWidth": 164,
    "hitboxHeight": 164,
    "movementSpeedRange": {
      "min": 27,
      "max": 37
    },
    "movementFrequency": 0.68,
    "movementPatterns": [
      "horizontal",
      "vertical",
      "diagonal"
    ],
    "movementBehavior": "chaotic"
  },
  "referenceAttacks": [
    "Petit Fire",
    "Little Horn",
    "Hidden Knock",
    "Tsuno Kougeki",
    "Machine Gun Jab",
    "Drill Horn",
    "Drill Horn Special",
    "Crush Nail",
    "Fire Enbu Ken",
    "Horn Attack",
    "Gabumon Shot",
    "Beast Attack",
    "Petit Fire Hook",
    "Skull Cracker",
    "Blue Cyclone",
    "Claw Attack",
    "Upperclaw"
  ]
} satisfies DigimonSpecies

export default GABUMON_SPECIES
