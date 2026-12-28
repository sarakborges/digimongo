import type { DigimonSpecies } from '../../../Types'

// prettier-ignore
export const KOROMON_SPECIES = {
  "id": "koromon",
  "name": "Koromon",
  "japaneseName": "コロモン",
  "patternIds": [
    "koromon-to-agumon"
  ],
  "fields": [
    "Dragon's Roar",
    "Virus Busters"
  ],
  "codeFragmentDrop": {
    "min": 1,
    "max": 2
  },
  "description": "A tiny Digimon that has shed its fuzz and grown larger. It moves actively but is still unable to fight, using bubbles from its mouth to intimidate threats.",
  "referenceUrl": "https://wikimon.net/Koromon",
  "image": "/digimons/koromon.png",
  "attackIds": [
    "awa",
    "san-no-awa-charged",
    "poyoyon-tackle"
  ],
  "baseStats": {
    "attack": 67,
    "defense": 91,
    "stamina": 134
  },
  "stage": "In-Training",
  "attribute": "No Attribute",
  "patternDropChance": 0.05,
  "capture": {
    "clicksRequired": 5,
    "missEscapeChanceIncrease": 0.1,
    "movementSpeed": 24,
    "hitboxWidth": 164,
    "hitboxHeight": 164,
    "movementSpeedRange": {
      "min": 20,
      "max": 26
    },
    "movementFrequency": 1.35,
    "movementPatterns": [
      "horizontal",
      "vertical",
      "diagonal"
    ],
    "movementBehavior": "chaotic"
  }
} satisfies DigimonSpecies

export default KOROMON_SPECIES
