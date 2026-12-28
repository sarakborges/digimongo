import type { DigimonSpecies } from '../../../Types'

// prettier-ignore
export const NYAROMON_SPECIES = {
  "id": "nyaromon",
  "name": "Nyaromon",
  "japaneseName": "ニャロモン",
  "fields": [
    "Nature Spirits",
    "Virus Busters"
  ],
  "codeFragmentDrop": {
    "min": 1,
    "max": 2
  },
  "description": "A cat-like Digimon that is curious, capricious, and sometimes lonely. Its tail attack has never been known to make an opponent flinch.",
  "referenceUrl": "https://wikimon.net/Nyaromon",
  "image": "/digimons/nyaromon.png",
  "attackIds": [
    "awa",
    "fox-tail"
  ],
  "baseStats": {
    "attack": 62,
    "defense": 91,
    "stamina": 134
  },
  "stage": "In-Training",
  "attribute": "No Attribute",
  "patternDropChance": 0.05,
  "capture": {
    "clicksRequired": 5,
    "missEscapeChanceIncrease": 0.1,
    "movementSpeed": 30,
    "hitboxWidth": 164,
    "hitboxHeight": 164,
    "movementSpeedRange": {
      "min": 22,
      "max": 34
    },
    "movementFrequency": 1,
    "movementPauseDuration": {
      "min": 0.5,
      "max": 1.3
    },
    "movementPatterns": [
      "horizontal",
      "vertical",
      "diagonal"
    ],
    "movementBehavior": "unpredictable"
  },
  "patternIds": [
    "nyaromon-to-plotmon"
  ]
} satisfies DigimonSpecies

export default NYAROMON_SPECIES
