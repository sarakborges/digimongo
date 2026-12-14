import { createInTrainingSpecies } from '../../Helpers/Digimon/createInTrainingSpecies.helper'

export const FURAFIMON_SPECIES = createInTrainingSpecies(
  {
    id: 'furafimon',
    name: 'Furafimon',
    japaneseName: 'フラフィモン',
    fields: [],
    codeFragmentDrop: { min: 1, max: 2 },
    description:
      'A small bird Digimon that hides among forest leaves and climbs vertical tree trunks with great agility.',
    referenceUrl: 'https://wikimon.net/Fluffymon',
    image: '/digimons/furafimon.png',
    attackIds: ['tackle-fast', 'birdy-head'],
    baseStats: {
      attack: 42,
      defense: 36,
      stamina: 54
    }
  },
  {
    movementPattern: 'diagonal',
    movementSpeed: 28
  }
)
