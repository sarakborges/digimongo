import { createInTrainingSpecies } from '../../Helpers/Digimon/createInTrainingSpecies.helper'

export const CHOCOMON_SPECIES = createInTrainingSpecies({
  id: 'chocomon',
  name: 'Chocomon',
  japaneseName: 'チョコモン',
  fields: [],
  descriptionKey: 'DIGIMON_DESCRIPTION_CHOCOMON',
  referenceUrl: 'https://wikimon.net/Chocomon',
  attacks: [
    {
      id: 'san-no-awa',
      name: 'San no Awa',
      type: 'fast',
      element: 'Water',
      damage: 5,
      cooldown: 1.8
    },
    {
      id: 'double-bobble',
      name: 'Double Bobble',
      type: 'charged',
      element: 'Water',
      damage: 32,
      cooldown: 7.5
    }
  ],
  baseStats: {
    attack: 60,
    defense: 60,
    stamina: 60
  }
})
