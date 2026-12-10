import { createInTrainingSpecies } from '../../Helpers/Digimon/createInTrainingSpecies.helper'

export const TOKOMON_SPECIES = createInTrainingSpecies(
  {
    id: 'tokomon',
    name: 'Tokomon',
    japaneseName: 'トコモン',
    fields: ['Virus Busters'],
    codeFragmentDrop: { min: 2, max: 5 },
    description:
      'A tiny Digimon with limb-like protrusions beneath its body. Despite its adorable appearance and innocent nature, it may suddenly open its wide mouth and bite with densely packed fangs.',
    referenceUrl: 'https://wikimon.net/Tokomon',
    image: '/digimons/tokomon.png',
    attackIds: ['awa', 'kamitsuki', 'san-no-awa-charged'],
    baseStats: {
      attack: 38,
      defense: 31,
      stamina: 53
    }
  },
  {
    movementPattern: 'chaotic',
    movementSpeed: 34,
    movementSpeedRange: { min: 28, max: 38 },
    movementFrequency: 1
  }
)
