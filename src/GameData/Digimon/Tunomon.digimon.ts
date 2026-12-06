import { createInTrainingSpecies } from '../../Helpers/Digimon/createInTrainingSpecies.helper'

export const TUNOMON_SPECIES = createInTrainingSpecies({
  id: 'tunomon',
  name: 'Tunomon',
  japaneseName: 'ツノモン',
  fields: [],
  descriptionKey: 'DIGIMON_DESCRIPTION_TUNOMON',
  referenceUrl: 'https://wikimon.net/Tunomon',
  attacks: [
    {
      id: 'awa',
      name: 'Awa',
      type: 'fast',
      element: 'Water',
      damage: 5,
      cooldown: 1.7
    },
    {
      id: 'san-no-awa',
      name: 'San no Awa',
      type: 'charged',
      element: 'Water',
      damage: 26,
      cooldown: 7.5
    },
    {
      id: 'tackle',
      name: 'Tackle',
      type: 'charged',
      element: 'Null',
      damage: 30,
      cooldown: 7
    }
  ],
  baseStats: {
    attack: 68,
    defense: 60,
    stamina: 64
  }
})
