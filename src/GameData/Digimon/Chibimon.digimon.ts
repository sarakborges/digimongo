import { createInTrainingSpecies } from '../../Helpers/Digimon/createInTrainingSpecies.helper'

export const CHIBIMON_SPECIES = createInTrainingSpecies(
  {
    id: 'chibimon',
    name: 'Chibimon',
    japaneseName: 'チビモン',
    fields: ["Dragon's Roar"],
    codeFragmentDrop: { min: 2, max: 5 },
    description:
      'A Baby Dragon Digimon with a rare torso, hands, and feet. It moves by hopping, loves sweet foods, eats voraciously, and quickly falls asleep when left alone.',
    referenceUrl: 'https://wikimon.net/Chibimon',
    image: '/digimons/chibimon.png',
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
        id: 'hop-attack',
        name: 'Hop Attack',
        type: 'charged',
        element: 'Null',
        damage: 30,
        cooldown: 7.5
      }
    ],
    baseStats: {
      attack: 30,
      defense: 38,
      stamina: 55
    }
  },
  {
    movementPattern: 'diagonal',
    movementSpeed: 26
  }
)
