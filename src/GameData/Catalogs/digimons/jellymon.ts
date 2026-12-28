import type { DigimonSpecies } from '../../../Types'

// prettier-ignore
export const JELLYMON_SPECIES = {
  "id": "jellymon",
  "name": "Jellymon",
  "japaneseName": "ジェリーモン",
  "image": "/digimons/jellymon.png",
  "fields": [
    "Deep Savers"
  ],
  "codeFragmentDrop": {
    "min": 1,
    "max": 2
  },
  "description": "A Mollusk Digimon with a soft, jellyfish-like head and a flexible body that can retract into its head. It prefers beautiful environments and activities, but foul behavior makes it release its body and enter Battle Mode. Its tentacles discharge static electricity, and it can electrify its fists.",
  "referenceUrl": "https://wikimon.net/Jellymon",
  "attackIds": [
    "bibi-thunder",
    "volt-knuckle"
  ],
  "baseStats": {
    "attack": 151,
    "defense": 148,
    "stamina": 179
  },
  "stage": "Rookie",
  "attribute": "Data",
  "patternDropChance": 0.05,
  "capture": {
    "clicksRequired": 5,
    "missEscapeChanceIncrease": 0.1,
    "movementSpeed": 37,
    "hitboxWidth": 164,
    "hitboxHeight": 164,
    "movementSpeedRange": {
      "min": 32,
      "max": 43
    },
    "movementFrequency": 0.48,
    "movementPauseDuration": {
      "min": 0.1,
      "max": 0.35
    },
    "movementPatterns": [
      "horizontal",
      "vertical",
      "diagonal"
    ],
    "movementBehavior": "unpredictable"
  },
  "referenceAttacks": [
    "Bibi Thunder",
    "Volt Knuckle",
    "Spiral Kick"
  ]
} satisfies DigimonSpecies

export default JELLYMON_SPECIES
