import { createInTrainingSpecies } from '../../Helpers/Digimon/createInTrainingSpecies.helper'

export const PAGUMON_SPECIES = createInTrainingSpecies(
  {
    id: 'pagumon',
    name: 'Pagumon',
    japaneseName: 'パグモン',
    fields: [],
    codeFragmentDrop: { min: 1, max: 2 },
    description:
      'A mischievous small Digimon that uses the ear-like growths on its head to fly close to the ground and tease others.',
    referenceUrl: 'https://wikimon.net/Pagumon',
    image: '/digimons/pagumon.png',
    attackIds: ['awa', 'doku-no-awa'],
    baseStats: {
      attack: 39,
      defense: 38,
      stamina: 55
    }
  },
  {
    movementPattern: 'vertical',
    movementSpeed: 19
  }
)
