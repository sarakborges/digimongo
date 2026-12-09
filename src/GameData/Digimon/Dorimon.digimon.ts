import { createInTrainingSpecies } from '../../Helpers/Digimon/createInTrainingSpecies.helper'

export const DORIMON_SPECIES = createInTrainingSpecies(
  {
    id: 'dorimon',
    name: 'Dorimon',
    japaneseName: 'ドリモン',
    fields: ['Nature Spirits'],
    codeFragmentDrop: { min: 2, max: 5 },
    description:
      'A wild Lesser Digimon built for straight-line speed. It dislikes domestication and may charge recklessly at anything that approaches; its hardened ears act like horns.',
    referenceUrl: 'https://wikimon.net/Dorimon',
    image: '/digimons/dorimon.png',
    attackIds: ['charge', 'san-no-awa-fast', 'metal-drop'],
    baseStats: {
      attack: 40,
      defense: 38,
      stamina: 56
    }
  },
  {
    movementPattern: 'horizontal',
    movementSpeed: 44
  }
)
