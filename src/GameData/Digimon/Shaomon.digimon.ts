import { createInTrainingSpecies } from '../../Helpers/Digimon/createInTrainingSpecies.helper'

export const SHAOMON_SPECIES = createInTrainingSpecies(
  {
    id: 'shaomon',
    name: 'Shaomon',
    japaneseName: 'シャオモン',
    fields: [],
    codeFragmentDrop: { min: 1, max: 2 },
    description:
      'An artificially created, four-legged Digimon that forms strong attachments to people.',
    referenceUrl: 'https://wikimon.net/Xiaomon',
    image: '/digimons/shaomon.png',
    attackIds: ['charge', 'tummo'],
    baseStats: {
      attack: 40,
      defense: 42,
      stamina: 52
    }
  },
  {
    movementPattern: 'diagonal',
    movementSpeed: 22
  }
)
