import { createInTrainingSpecies } from '../../Helpers/Digimon/createInTrainingSpecies.helper'

export const BUDMON_SPECIES = createInTrainingSpecies(
  {
    id: 'budmon',
    name: 'Budmon',
    japaneseName: 'バドモン',
    fields: ['Jungle Troopers'],
    codeFragmentDrop: { min: 1, max: 4 },
    description:
      'A Plant Digimon shaped like a flower bud, born from data of poisonous plants. It floats on a leaf and is peaceful unless provoked, when it can launch painful poisonous thorns.',
    referenceUrl: 'https://wikimon.net/Budmon',
    image: '/digimons/budmon.png',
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
      attack: 38,
      defense: 40,
      stamina: 58
    }
  },
  {
    movementPattern: 'unpredictable',
    movementSpeed: 18,
    movementSpeedRange: { min: 14, max: 20 },
    movementFrequency: 2.4,
    movementPauseDuration: { min: 1.2, max: 2.4 }
  }
)
