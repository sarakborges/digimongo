import { createInTrainingSpecies } from '../../Helpers/Digimon/createInTrainingSpecies.helper'

export const GUMMYMON_SPECIES = createInTrainingSpecies(
  {
    id: 'gummymon',
    name: 'Gummymon',
    japaneseName: 'グミモン',
    fields: ['Wind Guardians'],
    codeFragmentDrop: { min: 2, max: 5 },
    description:
      'An energetic, cheerful Digimon with a soft, unstable body and hardened horn tips. It intimidates opponents with headbutts and can spit adhesive bubbles.',
    referenceUrl: 'https://wikimon.net/Gummymon',
    image: '/digimons/gummymon.png',
    attacks: [
      {
        id: 'san-no-awa',
        name: 'San no Awa',
        type: 'fast',
        element: 'Water',
        damage: 5,
        cooldown: 1.8
      },
      {
        id: 'double-bobble',
        name: 'Double Bobble',
        type: 'charged',
        element: 'Water',
        damage: 32,
        cooldown: 7.5
      }
    ],
    baseStats: {
      attack: 34,
      defense: 35,
      stamina: 60
    }
  },
  {
    movementPattern: 'mixed',
    movementSpeed: 32,
    movementSpeedRange: { min: 26, max: 36 },
    movementFrequency: 1
  }
)
