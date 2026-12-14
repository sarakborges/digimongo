import { createInTrainingSpecies } from '../../Helpers/Digimon/createInTrainingSpecies.helper'

export const BAUMON_SPECIES = createInTrainingSpecies(
  {
    id: 'baumon',
    name: 'Baumon',
    japaneseName: 'バウモン',
    fields: [],
    codeFragmentDrop: { min: 1, max: 2 },
    description:
      'A soft-furred, short-legged Digimon that often tumbles or rolls while moving and warns threats with a spark-filled bark.',
    referenceUrl: 'https://wikimon.net/Bowmon',
    image: '/digimons/baumon.png',
    attackIds: ['kamitsuki', 'puppy-spark'],
    baseStats: {
      attack: 39,
      defense: 42,
      stamina: 57
    }
  },
  {
    movementPattern: 'chaotic',
    movementSpeed: 22
  }
)
