import { createInTrainingSpecies } from '../../Helpers/Digimon/createInTrainingSpecies.helper'

export const HOPMON_SPECIES = createInTrainingSpecies({
  id: 'hopmon',
  name: 'Hopmon',
  japaneseName: 'ホップモン',
  fields: ['Metal Empire'],
  descriptionKey: 'DIGIMON_DESCRIPTION_HOPMON',
  referenceUrl: 'https://wikimon.net/Hopmon',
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
      id: 'hop-hip',
      name: 'Hop Hip',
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
