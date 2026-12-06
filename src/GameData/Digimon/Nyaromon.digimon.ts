import { createInTrainingSpecies } from '../../Helpers/Digimon/createInTrainingSpecies.helper'

export const NYAROMON_SPECIES = createInTrainingSpecies({
  id: 'nyaromon',
  name: 'Nyaromon',
  japaneseName: 'ニャロモン',
  fields: ["Virus Busters"],
  descriptionKey: 'DIGIMON_DESCRIPTION_NYAROMON',
  referenceUrl: 'https://wikimon.net/Nyaromon',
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
      id: 'fox-tail',
      name: 'Fox Tail',
      type: 'charged',
      element: 'Null',
      damage: 34,
      cooldown: 8
    }
  ],
  baseStats: {
    attack: 64,
    defense: 48,
    stamina: 64
  }
})
