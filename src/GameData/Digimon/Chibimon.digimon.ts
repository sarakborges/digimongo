import { createInTrainingSpecies } from '../../Helpers/Digimon/createInTrainingSpecies.helper'

export const CHIBIMON_SPECIES = createInTrainingSpecies(
  {
    id: 'chibimon',
    name: 'Chibimon',
    japaneseName: 'チビモン',
    fields: ["Dragon's Roar"],
    codeFragmentDrop: { min: 2, max: 5 },
    description:
      'A Baby Dragon Digimon with a rare torso, hands, and feet. It moves by hopping, loves sweet foods, eats voraciously, and quickly falls asleep when left alone.',
    referenceUrl: 'https://wikimon.net/Chibimon',
    image: '/digimons/chibimon.png',
    attackIds: ['tackle-fast', 'hop-attack'],
    baseStats: {
      attack: 30,
      defense: 38,
      stamina: 55
    }
  },
  {
    movementPattern: 'diagonal',
    movementSpeed: 26
  }
)
