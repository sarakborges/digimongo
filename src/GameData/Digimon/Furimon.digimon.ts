import { createInTrainingSpecies } from '../../Helpers/Digimon/createInTrainingSpecies.helper'

export const FURIMON_SPECIES = createInTrainingSpecies(
  {
    id: 'furimon',
    name: 'Furimon',
    japaneseName: 'フリモン',
    fields: [],
    codeFragmentDrop: { min: 1, max: 2 },
    description:
      'A curious Digimon with a hardened neck frill that can fold around its body as protective armor.',
    referenceUrl: 'https://wikimon.net/Frimon',
    image: '/digimons/furimon.png',
    attackIds: ['kamitsuki', 'shippo-binta'],
    baseStats: {
      attack: 40,
      defense: 43,
      stamina: 53
    }
  },
  {
    movementPattern: 'unpredictable',
    movementSpeed: 18
  }
)
