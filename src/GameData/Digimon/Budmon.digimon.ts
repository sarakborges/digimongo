import { createInTrainingSpecies } from '../../Helpers/Digimon/createInTrainingSpecies.helper'

export const BUDMON_SPECIES = createInTrainingSpecies({
  id: 'budmon',
  name: 'Budmon',
  japaneseName: 'バドモン',
  fields: [],
  descriptionKey: 'DIGIMON_DESCRIPTION_BUDMON',
  referenceUrl: 'https://wikimon.net/Budmon',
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
      id: 'dokutogetoge',
      name: 'Dokutogetoge',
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
