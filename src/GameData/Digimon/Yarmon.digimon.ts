import { createInTrainingSpecies } from '../../Helpers/Digimon/createInTrainingSpecies.helper'

export const YARMON_SPECIES = createInTrainingSpecies({
  id: 'yarmon',
  name: 'Yarmon',
  japaneseName: 'ヤーモン',
  fields: [],
  descriptionKey: 'DIGIMON_DESCRIPTION_YARMON',
  referenceUrl: 'https://wikimon.net/Yarmon',
  attacks: [
    {
      id: 'paint-splash',
      name: 'Paint Splash',
      type: 'fast',
      element: 'Dark',
      damage: 6,
      cooldown: 1.8
    },
    {
      id: 'rolling-black',
      name: 'Rolling Black',
      type: 'charged',
      element: 'Dark',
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
