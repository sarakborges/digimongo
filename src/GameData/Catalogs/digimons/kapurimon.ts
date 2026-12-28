import type { DigimonSpecies } from '../../../Types'

// prettier-ignore
export const KAPURIMON_SPECIES = {
  "id": "kapurimon",
  "name": "Kapurimon",
  "japaneseName": "カプリモン",
  "fields": [
    "Metal Empire",
    "Nightmare Soldiers"
  ],
  "codeFragmentDrop": {
    "min": 1,
    "max": 2
  },
  "description": "A tiny Digimon wearing a metallic helmet whose antennae receive radio waves and sound, compensating for weak eyesight.",
  "referenceUrl": "https://wikimon.net/Caprimon",
  "image": "/digimons/kapurimon.png",
  "attackIds": [
    "charge",
    "howling-hertz"
  ],
  "baseStats": {
    "attack": 101,
    "defense": 110,
    "stamina": 120
  },
  "stage": "In-Training",
  "attribute": "No Attribute",
  "patternDropChance": 0.05,
  "capture": {
    "clicksRequired": 5,
    "missEscapeChanceIncrease": 0.1,
    "movementSpeed": 0,
    "hitboxWidth": 164,
    "hitboxHeight": 164,
    "movementPatterns": []
  },
  "patternIds": [
    "kapurimon-to-hagurumon"
  ]
} satisfies DigimonSpecies

export default KAPURIMON_SPECIES
