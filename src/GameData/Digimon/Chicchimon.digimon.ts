import { createInTrainingSpecies } from '../../Helpers/Digimon/createInTrainingSpecies.helper'

export const CHICCHIMON_SPECIES = createInTrainingSpecies(
  {
    id: 'chicchimon',
    name: 'Chicchimon',
    japaneseName: 'チッチモン',
    fields: [],
    codeFragmentDrop: { min: 1, max: 2 },
    description:
      'A fluffy yellow chick Digimon that cannot fly yet and gets around by hopping while flapping its tiny wings.',
    referenceUrl: 'https://wikimon.net/Chicchimon',
    image: '/digimons/chicchimon.png',
    attackIds: ['san-no-awa-fast', 'petit-holy-flare'],
    baseStats: {
      attack: 38,
      defense: 40,
      stamina: 58
    }
  },
  {
    movementPattern: 'vertical',
    movementSpeed: 18
  }
)
