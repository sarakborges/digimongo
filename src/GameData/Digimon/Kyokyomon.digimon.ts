import { createInTrainingSpecies } from '../../Helpers/Digimon/createInTrainingSpecies.helper'

export const KYOKYOMON_SPECIES = createInTrainingSpecies(
  {
    id: 'kyokyomon',
    name: 'Kyokyomon',
    japaneseName: 'キョキョモン',
    fields: [],
    codeFragmentDrop: { min: 1, max: 2 },
    description:
      'A long-bodied Digimon that can stretch dramatically when angered, striking forward with a sudden extension.',
    referenceUrl: 'https://wikimon.net/Kyokyomon',
    image: '/digimons/kyokyomon.png',
    attackIds: ['tackle-fast', 'metal-straw'],
    baseStats: {
      attack: 42,
      defense: 40,
      stamina: 54
    }
  },
  {
    movementPattern: 'horizontal',
    movementSpeed: 24
  }
)
