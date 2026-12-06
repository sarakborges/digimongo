import { createInTrainingSpecies } from '../../Helpers/Digimon/createInTrainingSpecies.helper'

export const WANYAMON_SPECIES = createInTrainingSpecies({
  id: 'wanyamon',
  name: 'Wanyamon',
  japaneseName: 'ワニャモン',
  fields: ["Nature Spirits"],
  descriptionKey: 'DIGIMON_DESCRIPTION_WANYAMON',
  referenceUrl: 'https://wikimon.net/Wanyamon',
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
      id: 'smile-fang',
      name: 'Smile Fang',
      type: 'charged',
      element: 'Null',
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
