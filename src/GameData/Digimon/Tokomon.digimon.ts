import { createInTrainingSpecies } from '../../Helpers/Digimon/createInTrainingSpecies.helper'

export const TOKOMON_SPECIES = createInTrainingSpecies({
  id: 'tokomon',
  name: 'Tokomon',
  japaneseName: 'トコモン',
  fields: ['Virus Busters'],
  descriptionKey: 'DIGIMON_DESCRIPTION_TOKOMON',
  referenceUrl: 'https://wikimon.net/Tokomon',
  attacks: [
    {
      id: 'awa',
      name: 'Awa',
      type: 'fast',
      element: 'Water',
      damage: 5,
      cooldown: 1.8
    },
    {
      id: 'kamitsuki',
      name: 'Kamitsuki',
      type: 'fast',
      element: 'Null',
      damage: 7,
      cooldown: 1.5
    },
    {
      id: 'san-no-awa',
      name: 'San no Awa',
      type: 'charged',
      element: 'Water',
      damage: 31,
      cooldown: 8
    }
  ],
  baseStats: {
    attack: 68,
    defense: 46,
    stamina: 60
  }
})
