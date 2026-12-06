import { createInTrainingSpecies } from '../../Helpers/Digimon/createInTrainingSpecies.helper'

export const KOROMON_SPECIES = createInTrainingSpecies({
  id: 'koromon',
  name: 'Koromon',
  japaneseName: 'コロモン',
  fields: ["Virus Busters"],
  descriptionKey: 'DIGIMON_DESCRIPTION_KOROMON',
  referenceUrl: 'https://wikimon.net/Koromon',
  attacks: [
    {
      id: 'awa',
      name: 'Awa',
      type: 'fast',
      element: 'Water',
      damage: 6,
      cooldown: 1.7
    },
    {
      id: 'san-no-awa',
      name: 'San no Awa',
      type: 'charged',
      element: 'Water',
      damage: 28,
      cooldown: 7.5
    },
    {
      id: 'poyoyon-tackle',
      name: 'Poyoyon Tackle',
      type: 'charged',
      element: 'Null',
      damage: 34,
      cooldown: 8
    }
  ],
  baseStats: {
    attack: 62,
    defense: 50,
    stamina: 68
  }
})
