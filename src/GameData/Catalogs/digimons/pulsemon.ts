import type { DigimonSpecies } from '../../../Types'

// prettier-ignore
export const PULSEMON_SPECIES = {
  "id": "pulsemon",
  "name": "Pulsemon",
  "japaneseName": "パルスモン",
  "image": "/digimons/pulsemon.png",
  "fields": [],
  "codeFragmentDrop": {
    "min": 1,
    "max": 2
  },
  "description": "A Beast Man Digimon that evolved under the influence of pulse waveform data stored in hospitals and gyms. It has a lively personality and uses its natural agility to move in lightning-bolt patterns. Its hair is linked to its emotions and can discharge electricity.",
  "referenceUrl": "https://wikimon.net/Pulsemon",
  "attackIds": [
    "elec-rush",
    "petit-impulse"
  ],
  "baseStats": {
    "attack": 160,
    "defense": 140,
    "stamina": 174
  },
  "stage": "Rookie",
  "attribute": "Vaccine",
  "patternDropChance": 0.05,
  "capture": {
    "clicksRequired": 5,
    "missEscapeChanceIncrease": 0.1,
    "movementSpeed": 42,
    "hitboxWidth": 164,
    "hitboxHeight": 164,
    "movementSpeedRange": {
      "min": 37,
      "max": 48
    },
    "movementFrequency": 0.34,
    "movementPauseDuration": {
      "min": 0.08,
      "max": 0.3
    },
    "movementPatterns": [
      "horizontal",
      "vertical",
      "diagonal"
    ],
    "movementBehavior": "unpredictable"
  },
  "referenceAttacks": [
    "Elec Rush",
    "Petit Impulse"
  ]
} satisfies DigimonSpecies

export default PULSEMON_SPECIES
