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
    attacks: [
      {
        id: 'charge',
        name: 'Charge',
        type: 'fast',
        element: 'Null',
        damage: 5,
        cooldown: 1.5
      },
      {
        id: 'san-no-awa',
        name: 'San no Awa',
        type: 'fast',
        element: 'Water',
        damage: 7,
        cooldown: 2
      },
      {
        id: 'metal-drop',
        name: 'Metal Drop',
        type: 'charged',
        element: 'Steel',
        damage: 60,
        cooldown: 12
      }
    ],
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
