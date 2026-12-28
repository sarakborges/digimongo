import type { DigimonSpecies } from '../../../Types'

// prettier-ignore
export const PIYOMON_SPECIES = {
  "id": "piyomon",
  "name": "Piyomon",
  "japaneseName": "ピヨモン",
  "image": "/digimons/piyomon.png",
  "fields": [
    "Jungle Troopers",
    "Nature Spirits",
    "Wind Guardians"
  ],
  "codeFragmentDrop": {
    "min": 1,
    "max": 2
  },
  "description": "A Chick Digimon whose wings have developed to become like arms. It uses them dexterously to grip objects, but is poor at flying and usually lives on the ground. Curious and affectionate, it can escape danger by taking to the air and attacks with ethereal flames.",
  "referenceUrl": "https://wikimon.net/Piyomon",
  "attackIds": [
    "ostri-kick",
    "magical-fire"
  ],
  "baseStats": {
    "attack": 134,
    "defense": 137,
    "stamina": 179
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
      "min": 22,
      "max": 30
    },
    "movementFrequency": 1,
    "movementPatterns": [
      "diagonal"
    ]
  },
  "referenceAttacks": [
    "Magical Fire",
    "Piyorin Attack",
    "Dash Tsuibami",
    "Katai Kuchibashi",
    "Tsuibami Attack",
    "Ostri-Kick",
    "Piyoccho Ball",
    "Charming Tweety",
    "Piyoccho Hurricane",
    "Spiral Wing",
    "Kuchibashi Attack",
    "Double Fire"
  ]
} satisfies DigimonSpecies

export default PIYOMON_SPECIES
