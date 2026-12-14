import { createInTrainingSpecies } from '../../Helpers/Digimon/createInTrainingSpecies.helper'

export const TSUMEMON_SPECIES = createInTrainingSpecies(
  {
    id: 'tsumemon',
    name: 'Tsumemon',
    japaneseName: 'ツメモン',
    fields: [],
    codeFragmentDrop: { min: 1, max: 2 },
    description:
      'A clawed, tentacled Digimon that consumes data rapidly and can destabilize the Network.',
    referenceUrl: 'https://wikimon.net/Tsumemon',
    image: '/digimons/tsumemon.png',
    attackIds: ['kamitsuki', 'nail-scratch'],
    baseStats: {
      attack: 42,
      defense: 38,
      stamina: 54
    }
  },
  {
    movementPattern: 'unpredictable',
    movementSpeed: 25
  }
)
