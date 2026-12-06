import { createInTrainingSpecies } from '../../Helpers/Digimon/createInTrainingSpecies.helper'

export const UPAMON_SPECIES = createInTrainingSpecies({
  id: 'upamon',
  name: 'Upamon',
  japaneseName: 'ウパモン',
  fields: ["Deep Savers"],
  descriptionKey: 'DIGIMON_DESCRIPTION_UPAMON',
  referenceUrl: 'https://wikimon.net/Upamon',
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
      id: 'shock-shout',
      name: 'Shock Shout',
      type: 'charged',
      element: 'Electricity',
      damage: 32,
      cooldown: 8
    }
  ],
  baseStats: {
    attack: 60,
    defense: 60,
    stamina: 60
  }
})
