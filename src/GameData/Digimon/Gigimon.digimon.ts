import { createInTrainingSpecies } from '../../Helpers/Digimon/createInTrainingSpecies.helper'

export const GIGIMON_SPECIES = createInTrainingSpecies({
  id: 'gigimon',
  name: 'Gigimon',
  japaneseName: 'ギギモン',
  fields: ["Dragon's Roar"],
  descriptionKey: 'DIGIMON_DESCRIPTION_GIGIMON',
  referenceUrl: 'https://wikimon.net/Gigimon',
  attacks: [
    {
      id: 'san-no-awa',
      name: 'San no Awa',
      type: 'fast',
      element: 'Water',
      damage: 5,
      cooldown: 1.8
    },
    {
      id: 'hot-bite',
      name: 'Hot Bite',
      type: 'charged',
      element: 'Fire',
      damage: 35,
      cooldown: 8
    }
  ],
  baseStats: {
    attack: 60,
    defense: 60,
    stamina: 60
  }
})
