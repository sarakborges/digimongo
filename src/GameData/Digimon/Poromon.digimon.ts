import { createInTrainingSpecies } from '../../Helpers/Digimon/createInTrainingSpecies.helper'

export const POROMON_SPECIES = createInTrainingSpecies(
  {
    id: 'poromon',
    name: 'Poromon',
    japaneseName: 'ポロモン',
    fields: ['Wind Guardians'],
    codeFragmentDrop: { min: 2, max: 5 },
    description:
      'A small bird Digimon that can fly at low altitude. Its wings are unusual for a Baby Digimon, and its tidy nature makes it carefully maintain the feather ornament on its head.',
    referenceUrl: 'https://wikimon.net/Poromon',
    image: '/digimons/poromon.png',
    attacks: [
      {
        id: 'awa',
        name: 'Awa',
        type: 'fast',
        element: 'Water',
        damage: 5,
        cooldown: 1.8
      },
      {
        id: 'pororo-breeze',
        name: 'Pororo Breeze',
        type: 'charged',
        element: 'Wind',
        damage: 31,
        cooldown: 7.5
      }
    ],
    baseStats: {
      attack: 24,
      defense: 39,
      stamina: 57
    }
  },
  {
    movementPattern: 'diagonal',
    movementSpeed: 24
  }
)
