import { createInTrainingSpecies } from '../../Helpers/Digimon/createInTrainingSpecies.helper'

export const MUNMON_SPECIES = createInTrainingSpecies(
  {
    id: 'munmon',
    name: 'Munmon',
    japaneseName: 'ムンモン',
    fields: [],
    codeFragmentDrop: { min: 1, max: 2 },
    description:
      'A droplet-shaped Baby Digimon that appears on bright moonlit nights and drifts through the air.',
    referenceUrl: 'https://wikimon.net/Moonmon',
    image: '/digimons/munmon.png',
    attackIds: ['awa', 'moonlight-bubble'],
    baseStats: {
      attack: 36,
      defense: 42,
      stamina: 58
    }
  },
  {
    movementPattern: 'vertical',
    movementSpeed: 16
  }
)
