import { createInTrainingSpecies } from '../../Helpers/Digimon/createInTrainingSpecies.helper'

export const SAKUTTOMON_SPECIES = createInTrainingSpecies(
  {
    id: 'sakuttomon',
    name: 'Sakuttomon',
    japaneseName: 'サクットモン',
    fields: [],
    codeFragmentDrop: { min: 1, max: 2 },
    description:
      'A small blade-wielding Digimon with two cutting edges and improved balance from its newly developed feet.',
    referenceUrl: 'https://wikimon.net/Sakuttomon',
    image: '/digimons/sakuttomon.png',
    attackIds: ['kamitsuki', 'sakusaku'],
    baseStats: {
      attack: 46,
      defense: 39,
      stamina: 52
    }
  },
  {
    movementPattern: 'diagonal',
    movementSpeed: 25
  }
)
