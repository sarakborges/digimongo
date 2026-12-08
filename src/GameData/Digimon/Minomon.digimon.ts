import { createInTrainingSpecies } from '../../Helpers/Digimon/createInTrainingSpecies.helper'

export const MINOMON_SPECIES = createInTrainingSpecies(
  {
    id: 'minomon',
    name: 'Minomon',
    japaneseName: 'ミノモン',
    fields: ['Jungle Troopers'],
    codeFragmentDrop: { min: 1, max: 4 },
    description:
      'A Digimon that evolved from Leafmon and lives inside a tough outer shell. It hangs from high places using the ivy-like growth on its head, can float short distances, and remains calm and self-reliant.',
    referenceUrl: 'https://wikimon.net/Minomon',
    image: '/digimons/minomon.png',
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
      attack: 22,
      defense: 55,
      stamina: 54
    }
  },
  {
    movementPattern: 'vertical',
    movementSpeed: 15
  }
)
