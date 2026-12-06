import { createInTrainingSpecies } from '../../Helpers/Digimon/createInTrainingSpecies.helper'

export const MOCHIMON_SPECIES = createInTrainingSpecies({
  id: 'mochimon',
  name: 'Mochimon',
  japaneseName: 'モチモン',
  fields: ['Nature Spirits'],
  descriptionKey: 'DIGIMON_DESCRIPTION_MOCHIMON',
  referenceUrl: 'https://wikimon.net/Mochimon',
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
      id: 'shinshukusei-no-aru-awa',
      name: 'Shinshukusei no aru Awa',
      type: 'charged',
      element: 'Water',
      damage: 34,
      cooldown: 8
    }
  ],
  baseStats: {
    attack: 50,
    defense: 72,
    stamina: 63
  }
})
