import { createInTrainingSpecies } from '../../Helpers/Digimon/createInTrainingSpecies.helper'

export const PYOCOMON_SPECIES = createInTrainingSpecies(
  {
    id: 'pyocomon',
    name: 'Pyocomon',
    japaneseName: 'ピョコモン',
    fields: ['Wind Guardians'],
    codeFragmentDrop: { min: 1, max: 4 },
    description:
      'A bulb-like Digimon with a large flower on its head. It travels with root-like tentacles, can float short distances, and is curious and lively, often living in flocks.',
    referenceUrl: 'https://wikimon.net/Pyocomon',
    image: '/digimons/pyocomon.png',
    attacks: [
      {
        id: 'awa',
        name: 'Awa',
        type: 'fast',
        element: 'Water',
        damage: 5,
        cooldown: 1.7
      },
      {
        id: 'shabon-flower',
        name: 'Shabon Flower',
        type: 'charged',
        element: 'Water',
        damage: 32,
        cooldown: 7
      }
    ],
    baseStats: {
      attack: 24,
      defense: 38,
      stamina: 58
    }
  },
  {
    movementPattern: 'mixed',
    movementSpeed: 29,
    movementSpeedRange: { min: 24, max: 32 },
    movementFrequency: 1.15,
    movementPauseDuration: { min: 0.5, max: 1.2 }
  }
)
