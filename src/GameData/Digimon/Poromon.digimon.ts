import { createInTrainingSpecies } from '../../Helpers/Digimon/createInTrainingSpecies.helper'

export const POROMON_SPECIES = createInTrainingSpecies({
  id: 'poromon',
  name: 'Poromon',
  japaneseName: 'ポロモン',
  fields: ["Wind Guardians"],
  descriptionKey: 'DIGIMON_DESCRIPTION_POROMON',
  referenceUrl: 'https://wikimon.net/Poromon',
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
      id: 'pororo-breeze',
      name: 'Pororo Breeze',
      type: 'charged',
      element: 'Wind',
      damage: 31,
      cooldown: 7.5
    }
  ],
  baseStats: {
    attack: 60,
    defense: 60,
    stamina: 60
  }
})
