import { createInTrainingSpecies } from '../../Helpers/Digimon/createInTrainingSpecies.helper'

export const PUSURIMON_SPECIES = createInTrainingSpecies(
  {
    id: 'pusurimon',
    name: 'Pusurimon',
    japaneseName: 'プスリモン',
    fields: [],
    codeFragmentDrop: { min: 1, max: 2 },
    description:
      'An energetic quadruped with yellow spines that can curl into a compact, spinning ball for a jumping tackle.',
    referenceUrl: 'https://wikimon.net/Pusurimon',
    image: '/digimons/pusurimon.png',
    attackIds: ['tackle-fast', 'chikuchiku-rolling'],
    baseStats: {
      attack: 43,
      defense: 40,
      stamina: 53
    }
  },
  {
    movementPattern: 'horizontal',
    movementSpeed: 30
  }
)
