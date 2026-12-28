import type { DigimonSpecies } from '../../../Types'

// prettier-ignore
export const TENTOMON_SPECIES = {
  "id": "tentomon",
  "name": "Tentomon",
  "japaneseName": "テントモン",
  "image": "/digimons/tentomon.png",
  "fields": [
    "Jungle Troopers",
    "Metal Empire",
    "Nature Spirits"
  ],
  "codeFragmentDrop": {
    "min": 1,
    "max": 2
  },
  "description": "The original type of Insect Digimon. Although it has a hard shell, it has low aggression and retains friendly sentiments, enjoying flowers and naps in the shade. Its hard claws are dexterous, and it can amplify static electricity with its wings.",
  "referenceUrl": "https://wikimon.net/Tentomon",
  "attackIds": [
    "scratch-beat",
    "petit-thunder"
  ],
  "baseStats": {
    "attack": 146,
    "defense": 162,
    "stamina": 176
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
      "min": 26,
      "max": 36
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
    "Petit Thunder",
    "Twice Arm",
    "Rolling Guard",
    "Katai Tsume",
    "Rhino Spin",
    "Dynamo Spin",
    "Shock Jaw",
    "Tai Atari",
    "Rolling Whip",
    "Stumbling Attack",
    "Electrical Discharge",
    "Claw Rush",
    "Aerial Claw Rush",
    "Nanomachine Break"
  ]
} satisfies DigimonSpecies

export default TENTOMON_SPECIES
