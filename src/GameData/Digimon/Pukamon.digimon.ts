import { createInTrainingSpecies } from '../../Helpers/Digimon/createInTrainingSpecies.helper'

export const PUKAMON_SPECIES = createInTrainingSpecies(
  {
    id: 'pukamon',
    name: 'Pukamon',
    japaneseName: 'プカモン',
    fields: ['Deep Savers'],
    codeFragmentDrop: { min: 1, max: 4 },
    description:
      'A playful aquatic-dinosaur-like Digimon with seahorse-like movements. It is skittish around strangers and cannot stay long in deep, cold water.',
    referenceUrl: 'https://wikimon.net/Pukamon',
    image: '/digimons/pukamon.png',
    attacks: [
      {
        id: 'awa',
        name: 'Awa',
        type: 'fast',
        element: 'Water',
        damage: 6,
        cooldown: 1.8
      },
      {
        id: 'kuuki-no-awa',
        name: 'Kuuki no Awa',
        type: 'charged',
        element: 'Water',
        damage: 26,
        cooldown: 6.5
      },
      {
        id: 'shabon-no-awa',
        name: 'Shabon no Awa',
        type: 'charged',
        element: 'Water',
        damage: 30,
        cooldown: 7.5
      }
    ],
    baseStats: {
      attack: 32,
      defense: 36,
      stamina: 59
    }
  },
  {
    movementPattern: 'horizontal',
    movementSpeed: 17
  }
)
