import { createInTrainingSpecies } from '../../Helpers/Digimon/createInTrainingSpecies.helper'

export const POROMON_SPECIES = createInTrainingSpecies(
  {
    id: 'poromon',
    name: 'Poromon',
    japaneseName: 'ポロモン',
    fields: ['Wind Guardians'],
    codeFragmentDrop: { min: 2, max: 5 },
    description:
      'A small bird Digimon that can fly at low altitude. Its wings are unusual for a Baby Digimon, and its tidy nature makes it carefully maintain the feather ornament on its head.',
    referenceUrl: 'https://wikimon.net/Poromon',
    image: '/digimons/poromon.png',
    attackIds: ['awa', 'pororo-breeze'],
    baseStats: {
      attack: 24,
      defense: 39,
      stamina: 57
    }
  },
  {
    movementPattern: 'diagonal',
    movementSpeed: 24
  }
)
