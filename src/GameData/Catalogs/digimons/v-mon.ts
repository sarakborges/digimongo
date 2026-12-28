import type { DigimonSpecies } from '../../../Types'

// prettier-ignore
export const VMON_SPECIES = {
  "id": "v-mon",
  "name": "V-mon",
  "japaneseName": "ブイモン",
  "image": "/digimons/v-mon.png",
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
  "description": "An energetic Small Dragon Digimon descended from an ancient Digital World species. Mischievous and fond of pranks, it also has a strong sense of justice and can unleash hidden power through Armor Evolution.",
  "referenceUrl": "https://wikimon.net/V-mon",
  "attackIds": [
    "bunbun-punch",
    "v-mon-head"
  ],
  "baseStats": {
    "attack": 165,
    "defense": 148,
    "stamina": 171
  },
  "stage": "Rookie",
  "attribute": "Vaccine",
  "patternDropChance": 0.05,
  "capture": {
    "clicksRequired": 5,
    "missEscapeChanceIncrease": 0.1,
    "movementSpeed": 36,
    "hitboxWidth": 164,
    "hitboxHeight": 164,
    "movementSpeedRange": {
      "min": 31,
      "max": 41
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
    "Bunbun Punch",
    "V-mon Head",
    "Hopping Kick",
    "Zutsuki Kougeki",
    "Kūchū V-mon Head",
    "Volley Kick",
    "V-mon Punch",
    "Victory Rush",
    "V-mon Head Drop",
    "V-mon Knockout",
    "V-shot",
    "V-mon Cluster Head",
    "Jab",
    "Handstand Kick",
    "Roundhouse Kick",
    "Repeated Stomping Attack",
    "Repeated Kick",
    "Full Power Kick",
    "Heel Kick",
    "Kyoku Bunbun Punch"
  ],
  "patternIds": [
    "v-mon-to-fladramon"
  ]
} satisfies DigimonSpecies

export default VMON_SPECIES
