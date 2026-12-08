import { createInTrainingSpecies } from '../../Helpers/Digimon/createInTrainingSpecies.helper'

export const WANYAMON_SPECIES = createInTrainingSpecies(
  {
    id: 'wanyamon',
    name: 'Wanyamon',
    japaneseName: 'ワニャモン',
    fields: ['Nature Spirits'],
    codeFragmentDrop: { min: 2, max: 5 },
    description:
      'A Digimon formed from data of small pets such as dogs and cats. It moves surprisingly fast, bonds closely when treated affectionately, and may suddenly bite after acting cute.',
    referenceUrl: 'https://wikimon.net/Wanyamon',
    image: '/digimons/wanyamon.png',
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
        id: 'smile-fang',
        name: 'Smile Fang',
        type: 'charged',
        element: 'Null',
        damage: 32,
        cooldown: 7.5
      }
    ],
    baseStats: {
      attack: 38,
      defense: 34,
      stamina: 56
    }
  },
  {
    movementPattern: 'unpredictable',
    movementSpeed: 36,
    movementSpeedRange: { min: 30, max: 40 },
    movementFrequency: 0.9,
    movementPauseDuration: { min: 0.35, max: 0.85 }
  }
)
