import { createInTrainingSpecies } from '../../Helpers/Digimon/createInTrainingSpecies.helper'

export const GUMMYMON_SPECIES = createInTrainingSpecies({
  id: 'gummymon',
  name: 'Gummymon',
  japaneseName: 'グミモン',
  fields: [],
  descriptionKey: 'DIGIMON_DESCRIPTION_GUMMYMON',
  referenceUrl: 'https://wikimon.net/Gummymon',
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
