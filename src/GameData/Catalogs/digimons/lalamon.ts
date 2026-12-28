import type { DigimonSpecies } from '../../../Types'

// prettier-ignore
export const LALAMON_SPECIES = {
  "id": "lalamon",
  "name": "Lalamon",
  "japaneseName": "ララモン",
  "image": "/digimons/lalamon.png",
  "fields": [
    "Jungle Troopers",
    "Nature Spirits",
    "Wind Guardians"
  ],
  "codeFragmentDrop": {
    "min": 1,
    "max": 2
  },
  "description": "A Plant Digimon resembling a flower bud. It spins the leaf on its head to fly unsteadily and has a gentle, considerate personality. It attacks by firing hard nuts from its mouth or spinning its leaf into the opponent.",
  "referenceUrl": "https://wikimon.net/Lalamon",
  "attackIds": [
    "nuts-shoot",
    "lala-screw"
  ],
  "baseStats": {
    "attack": 143,
    "defense": 148,
    "stamina": 179
  },
  "stage": "Rookie",
  "attribute": "Data",
  "patternDropChance": 0.05,
  "capture": {
    "clicksRequired": 5,
    "missEscapeChanceIncrease": 0.1,
    "movementSpeed": 29,
    "hitboxWidth": 164,
    "hitboxHeight": 164,
    "movementSpeedRange": {
      "min": 17,
      "max": 25
    },
    "movementFrequency": 1,
    "movementPatterns": [
      "vertical"
    ]
  },
  "referenceAttacks": [
    "Nuts Shoot",
    "Lala Screw",
    "Sing a Song",
    "Nuts Gun",
    "Nuts Bazooka",
    "Nuts Explosion"
  ]
} satisfies DigimonSpecies

export default LALAMON_SPECIES
