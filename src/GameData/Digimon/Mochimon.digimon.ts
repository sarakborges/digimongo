import { createInTrainingSpecies } from '../../Helpers/Digimon/createInTrainingSpecies.helper'

export const MOCHIMON_SPECIES = createInTrainingSpecies(
  {
    id: 'mochimon',
    name: 'Mochimon',
    japaneseName: 'モチモン',
    fields: ['Nature Spirits'],
    codeFragmentDrop: { min: 1, max: 4 },
    description:
      'A soft-bodied Digimon with elastic skin and small protrusions beneath its body for movement. It is highly intelligent, understands human speech, and uses elastic bubbles to restrain foes.',
    referenceUrl: 'https://wikimon.net/Mochimon',
    image: '/digimons/mochimon.png',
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
        id: 'shinshukusei-no-aru-awa',
        name: 'Shinshukusei no aru Awa',
        type: 'charged',
        element: 'Water',
        damage: 34,
        cooldown: 8
      }
    ],
    baseStats: {
      attack: 30,
      defense: 48,
      stamina: 59
    }
  },
  {
    movementPattern: 'unpredictable',
    movementSpeed: 16,
    movementSpeedRange: { min: 12, max: 18 },
    movementFrequency: 2.1,
    movementPauseDuration: { min: 1.6, max: 2.8 }
  }
)
