import { createInTrainingSpecies } from '../../Helpers/Digimon/createInTrainingSpecies.helper'

export const CHIBIMON_SPECIES = createInTrainingSpecies({
  id: 'chibimon',
  name: 'Chibimon',
  japaneseName: 'チビモン',
  fields: [],
  descriptionKey: 'DIGIMON_DESCRIPTION_CHIBIMON',
  referenceUrl: 'https://wikimon.net/Chibimon',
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
      id: 'hop-attack',
      name: 'Hop Attack',
      type: 'charged',
      element: 'Null',
      damage: 30,
      cooldown: 7.5
    }
  ],
  baseStats: {
    attack: 60,
    defense: 60,
    stamina: 60
  }
})
