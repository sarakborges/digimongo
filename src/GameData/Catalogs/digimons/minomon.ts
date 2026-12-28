import type { DigimonSpecies } from '../../../Types'

// prettier-ignore
export const MINOMON_SPECIES = {
  "id": "minomon",
  "name": "Minomon",
  "japaneseName": "ミノモン",
  "fields": [
    "Jungle Troopers"
  ],
  "codeFragmentDrop": {
    "min": 1,
    "max": 2
  },
  "description": "A Digimon that evolved from Leafmon and lives inside a tough outer shell. It hangs from high places using the ivy-like growth on its head, can float short distances, and remains calm and self-reliant.",
  "referenceUrl": "https://wikimon.net/Minomon",
  "image": "/digimons/minomon.png",
  "attackIds": [
    "san-no-awa-fast",
    "pinecone"
  ],
  "baseStats": {
    "attack": 53,
    "defense": 132,
    "stamina": 130
  },
  "stage": "In-Training",
  "attribute": "No Attribute",
  "patternDropChance": 0.05,
  "capture": {
    "clicksRequired": 5,
    "missEscapeChanceIncrease": 0.1,
    "movementSpeed": 15,
    "hitboxWidth": 164,
    "hitboxHeight": 164,
    "movementPatterns": [
      "vertical"
    ]
  },
  "patternIds": [
    "minomon-to-wormmon"
  ]
} satisfies DigimonSpecies

export default MINOMON_SPECIES
