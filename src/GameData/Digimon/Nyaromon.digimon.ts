import { createInTrainingSpecies } from '../../Helpers/Digimon/createInTrainingSpecies.helper'

export const NYAROMON_SPECIES = createInTrainingSpecies(
  {
    id: 'nyaromon',
    name: 'Nyaromon',
    japaneseName: 'ニャロモン',
    fields: ['Virus Busters'],
    codeFragmentDrop: { min: 2, max: 5 },
    description:
      'A cat-like Digimon that is curious, capricious, and sometimes lonely. Its tail attack has never been known to make an opponent flinch.',
    referenceUrl: 'https://wikimon.net/Nyaromon',
    image: '/digimons/nyaromon.png',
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
      attack: 26,
      defense: 38,
      stamina: 56
    }
  },
  {
    movementPattern: 'unpredictable',
    movementSpeed: 30,
    movementSpeedRange: { min: 22, max: 34 },
    movementFrequency: 1,
    movementPauseDuration: { min: 0.5, max: 1.3 }
  }
)
