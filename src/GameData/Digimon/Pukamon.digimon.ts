import { createInTrainingSpecies } from '../../Helpers/Digimon/createInTrainingSpecies.helper'

export const PUKAMON_SPECIES = createInTrainingSpecies({
  id: 'pukamon',
  name: 'Pukamon',
  japaneseName: 'プカモン',
  fields: ["Deep Savers"],
  descriptionKey: 'DIGIMON_DESCRIPTION_PUKAMON',
  referenceUrl: 'https://wikimon.net/Pukamon',
  attacks: [
    {
      id: 'awa',
      name: 'Awa',
      type: 'fast',
      element: 'Water',
      damage: 6,
      cooldown: 1.8
    },
    {
      id: 'kuuki-no-awa',
      name: 'Kuuki no Awa',
      type: 'charged',
      element: 'Water',
      damage: 26,
      cooldown: 6.5
    },
    {
      id: 'shabon-no-awa',
      name: 'Shabon no Awa',
      type: 'charged',
      element: 'Water',
      damage: 30,
      cooldown: 7.5
    }
  ],
  baseStats: {
    attack: 58,
    defense: 60,
    stamina: 68
  }
})
