import { createInTrainingSpecies } from '../../Helpers/Digimon/createInTrainingSpecies.helper'

export const BOSAMON_SPECIES = createInTrainingSpecies(
  {
    id: 'bosamon',
    name: 'Bosamon',
    japaneseName: 'ボサモン',
    fields: [],
    codeFragmentDrop: { min: 1, max: 2 },
    description:
      'A calm, shy Digimon with long ears and exceptional hearing that can pick up distant conversations in three dimensions.',
    referenceUrl: 'https://wikimon.net/Bosamon',
    image: '/digimons/bosamon.png',
    attackIds: ['tackle-fast', 'mikkomi'],
    baseStats: {
      attack: 37,
      defense: 45,
      stamina: 58
    }
  },
  {
    movementPattern: 'horizontal',
    movementSpeed: 12
  }
)
