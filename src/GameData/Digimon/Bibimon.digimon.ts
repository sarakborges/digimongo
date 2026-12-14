import { createInTrainingSpecies } from '../../Helpers/Digimon/createInTrainingSpecies.helper'

export const BIBIMON_SPECIES = createInTrainingSpecies(
  {
    id: 'bibimon',
    name: 'Bibimon',
    japaneseName: 'ビビモン',
    fields: [],
    codeFragmentDrop: { min: 1, max: 2 },
    description:
      'An energetic and mischievous Digimon that is still learning to coordinate its four legs and often tumbles while running.',
    referenceUrl: 'https://wikimon.net/Bibimon',
    image: '/digimons/bibimon.png',
    attackIds: ['charge', 'minimal-flash'],
    baseStats: {
      attack: 42,
      defense: 37,
      stamina: 55
    }
  },
  {
    movementPattern: 'unpredictable',
    movementSpeed: 23
  }
)
