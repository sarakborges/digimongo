import type { DigimonSpecies } from '../../../Types'

// prettier-ignore
export const FALCOMON_2006_SPECIES = {
  "id": "falcomon-2006",
  "name": "Falcomon",
  "japaneseName": "ファルコモン",
  "image": "/digimons/falcomon-2006.png",
  "fields": [
    "Wind Guardians"
  ],
  "codeFragmentDrop": {
    "min": 1,
    "max": 2
  },
  "description": "A subspecies of Falcomon whose wings have developed to allow it to fly freely in the air. Despite this ability, it enjoys making its appearance from above while riding a large kite, like a ninja. It attacks with the claws on its wings and hardened-feather shuriken.",
  "referenceUrl": "https://wikimon.net/Falcomon_%282006_Anime_Version%29",
  "attackIds": [
    "scratch-smash",
    "shuririnken"
  ],
  "baseStats": {
    "attack": 148,
    "defense": 140,
    "stamina": 174
  },
  "stage": "Rookie",
  "attribute": "Vaccine",
  "patternDropChance": 0.05,
  "capture": {
    "clicksRequired": 5,
    "missEscapeChanceIncrease": 0.1,
    "movementSpeed": 38,
    "hitboxWidth": 164,
    "hitboxHeight": 164,
    "movementSpeedRange": {
      "min": 26,
      "max": 34
    },
    "movementFrequency": 1.1,
    "movementPatterns": [
      "diagonal"
    ]
  },
  "referenceAttacks": [
    "Scratch Smash",
    "Shuririnken",
    "Uchitake Otoshi",
    "Fuujin no Jutsu",
    "Falco Rush",
    "Genwaku no Jutsu"
  ]
} satisfies DigimonSpecies

export default FALCOMON_2006_SPECIES
