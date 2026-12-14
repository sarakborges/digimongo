import { createInTrainingSpecies } from '../../Helpers/Digimon/createInTrainingSpecies.helper'

export const PUYOYOMON_SPECIES = createInTrainingSpecies(
  {
    id: 'puyoyomon',
    name: 'Puyoyomon',
    japaneseName: 'プヨヨモン',
    fields: [],
    codeFragmentDrop: { min: 1, max: 2 },
    description:
      'A jellyfish-like Baby Digimon whose body developed tentacles after absorbing jellyfish data.',
    referenceUrl: 'https://wikimon.net/Puyoyomon',
    image: '/digimons/puyoyomon.png',
    attackIds: ['awa', 'zone-pachipachi'],
    baseStats: {
      attack: 37,
      defense: 43,
      stamina: 59
    }
  },
  {
    movementPattern: 'vertical',
    movementSpeed: 17
  }
)
