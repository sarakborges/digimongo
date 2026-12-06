import { createInTrainingSpecies } from '../../Helpers/Digimon/createInTrainingSpecies.helper'

export const PYOCOMON_SPECIES = createInTrainingSpecies({
  id: 'pyocomon',
  name: 'Pyocomon',
  japaneseName: 'ピョコモン',
  fields: ['Wind Guardians'],
  descriptionKey: 'DIGIMON_DESCRIPTION_PYOCOMON',
  referenceUrl: 'https://wikimon.net/Pyocomon',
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
      id: 'shabon-flower',
      name: 'Shabon Flower',
      type: 'charged',
      element: 'Water',
      damage: 32,
      cooldown: 7
    }
  ],
  baseStats: {
    attack: 55,
    defense: 50,
    stamina: 72
  }
})
