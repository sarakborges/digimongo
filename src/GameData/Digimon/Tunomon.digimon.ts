import { createInTrainingSpecies } from '../../Helpers/Digimon/createInTrainingSpecies.helper'

export const TUNOMON_SPECIES = createInTrainingSpecies(
  {
    id: 'tunomon',
    name: 'Tunomon',
    japaneseName: 'ツノモン',
    fields: ['Nature Spirits'],
    codeFragmentDrop: { min: 1, max: 4 },
    description:
      'A tiny Digimon whose head feeler has hardened into a horn. Playful and mischievous, it has not yet awakened its fighting instincts.',
    referenceUrl: 'https://wikimon.net/Tunomon',
    image: '/digimons/tunomon.png',
    attackIds: ['awa', 'san-no-awa-charged', 'tackle-charged'],
    baseStats: {
      attack: 26,
      defense: 40,
      stamina: 54
    }
  },
  {
    movementPattern: 'mixed',
    movementSpeed: 20,
    movementSpeedRange: { min: 16, max: 24 },
    movementFrequency: 1.7
  }
)
