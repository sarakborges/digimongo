import { createInTrainingSpecies } from '../../Helpers/Digimon/createInTrainingSpecies.helper'

export const TANEMON_SPECIES = createInTrainingSpecies({
  id: 'tanemon',
  name: 'Tanemon',
  japaneseName: 'タネモン',
  fields: [],
  descriptionKey: 'DIGIMON_DESCRIPTION_TANEMON',
  referenceUrl: 'https://wikimon.net/Tanemon',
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
      id: 'nenchakusei-no-awa',
      name: 'Nenchakusei no Awa',
      type: 'charged',
      element: 'Water',
      damage: 28,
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
    attack: 54,
    defense: 64,
    stamina: 70
  }
})
