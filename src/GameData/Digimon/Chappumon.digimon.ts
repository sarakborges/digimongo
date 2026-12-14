import { createInTrainingSpecies } from '../../Helpers/Digimon/createInTrainingSpecies.helper'

export const CHAPPUMON_SPECIES = createInTrainingSpecies(
  {
    id: 'chappumon',
    name: 'Chappumon',
    japaneseName: 'チャップモン',
    fields: [],
    codeFragmentDrop: { min: 1, max: 2 },
    description:
      'An aquatic Digimon found only in clear waters, where it spends much of its time floating at the surface.',
    referenceUrl: 'https://wikimon.net/Chapmon',
    image: '/digimons/chappumon.png',
    attackIds: ['awa', 'foam-shower'],
    baseStats: {
      attack: 36,
      defense: 45,
      stamina: 60
    }
  },
  {
    movementPattern: 'stationary',
    movementSpeed: 0
  }
)
