import type { DigimonSpecies } from '@/Types/Index'

export const FLADRAMON_SPECIES: DigimonSpecies = {
  id: 'fladramon',
  name: 'Fladramon',
  japaneseName: 'フレイドラモン',
  fields: [
    "Dragon's Roar",
    'Metal Empire',
    'Nature Spirits',
    'Nightmare Soldiers'
  ],
  description:
    'A Champion-level Dragon Man Digimon that evolved through the power of the Digimental of Courage. It drives its fiery fists into opponents with Knuckle Fire and transforms its body into a flaming rocket with Fire Rocket.',
  referenceUrl: 'https://wikimon.net/Fladramon',
  attackIds: ['claw-express', 'knuckle-fire', 'fire-rocket'],
  baseStats: {
    attack: 214,
    defense: 190,
    stamina: 202
  },
  codeFragmentDrop: {
    min: 1,
    max: 2
  },
  stage: 'Champion',
  attribute: 'Vaccine',
  patternDropChance: 0,
  capture: {
    clicksRequired: 6,
    missEscapeChanceIncrease: 0.1,
    movementSpeed: 32,
    hitboxWidth: 176,
    hitboxHeight: 176,
    movementPatterns: ['horizontal', 'diagonal']
  },
  referenceAttacks: ['Knuckle Fire', 'Fire Rocket', 'Claw Express']
}
