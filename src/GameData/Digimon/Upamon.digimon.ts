import { createInTrainingSpecies } from '../../Helpers/Digimon/createInTrainingSpecies.helper'

export const UPAMON_SPECIES = createInTrainingSpecies(
  {
    id: 'upamon',
    name: 'Upamon',
    japaneseName: 'ウパモン',
    fields: ['Deep Savers'],
    codeFragmentDrop: { min: 2, max: 5 },
    description:
      'An amphibian Baby Digimon with ear-like gills. It can live on land or underwater but prefers land; its carefree temperament makes it mistake bullying for play.',
    referenceUrl: 'https://wikimon.net/Upamon',
    image: '/digimons/upamon.png',
    attackIds: ['tackle-fast', 'shock-shout'],
    baseStats: {
      attack: 26,
      defense: 38,
      stamina: 56
    }
  },
  {
    movementPattern: 'vertical',
    movementSpeed: 25
  }
)
