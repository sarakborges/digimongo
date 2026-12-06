import { createInTrainingSpecies } from '../../Helpers/Digimon/createInTrainingSpecies.helper'

export const MINOMON_SPECIES = createInTrainingSpecies({
  id: 'minomon',
  name: 'Minomon',
  japaneseName: 'ミノモン',
  fields: [],
  descriptionKey: 'DIGIMON_DESCRIPTION_MINOMON',
  referenceUrl: 'https://wikimon.net/Minomon',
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
      id: 'pinecone',
      name: 'Pinecone',
      type: 'charged',
      element: 'Plant',
      damage: 34,
      cooldown: 8
    }
  ],
  baseStats: {
    attack: 60,
    defense: 60,
    stamina: 60
  }
})
