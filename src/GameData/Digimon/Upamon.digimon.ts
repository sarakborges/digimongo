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
    attacks: [
      {
        id: 'tackle',
        name: 'Tackle',
        type: 'fast',
        element: 'Null',
        damage: 5,
        cooldown: 1.6
      },
      {
        id: 'shock-shout',
        name: 'Shock Shout',
        type: 'charged',
        element: 'Electricity',
        damage: 32,
        cooldown: 8
      }
    ],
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
