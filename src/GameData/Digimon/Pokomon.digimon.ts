import { createInTrainingSpecies } from '../../Helpers/Digimon/createInTrainingSpecies.helper'

export const POKOMON_SPECIES = createInTrainingSpecies({
  id: 'pokomon',
  name: 'Pokomon',
  japaneseName: 'ポコモン',
  fields: [],
  descriptionKey: 'DIGIMON_DESCRIPTION_POKOMON',
  referenceUrl: 'https://wikimon.net/Pokomon',
  attacks: [
    {
      id: 'tackle',
      name: 'Tackle',
      type: 'fast',
      element: 'Null',
      damage: 5,
      cooldown: 1.6
    },
    {
      id: 'sesshouseki',
      name: 'Sesshouseki',
      type: 'charged',
      element: 'Dark',
      damage: 35,
      cooldown: 8.5
    }
  ],
  baseStats: {
    attack: 60,
    defense: 60,
    stamina: 60
  }
})
