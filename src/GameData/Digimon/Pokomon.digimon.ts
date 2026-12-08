import { createInTrainingSpecies } from '../../Helpers/Digimon/createInTrainingSpecies.helper'

export const POKOMON_SPECIES = createInTrainingSpecies(
  {
    id: 'pokomon',
    name: 'Pokomon',
    japaneseName: 'ポコモン',
    fields: ['Nature Spirits'],
    codeFragmentDrop: { min: 3, max: 6 },
    description:
      'A nocturnal Baby Digimon that appears only on moonlit nights and is difficult to spot. It moves quickly, avoids being seen, and uses a stone-like technique that releases toxic gas.',
    referenceUrl: 'https://wikimon.net/Pokomon',
    image: '/digimons/pokomon.png',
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
        id: 'sesshouseki',
        name: 'Sesshouseki',
        type: 'charged',
        element: 'Dark',
        damage: 35,
        cooldown: 8.5
      }
    ],
    baseStats: {
      attack: 36,
      defense: 35,
      stamina: 56
    }
  },
  {
    movementPattern: 'chaotic',
    movementSpeed: 39,
    movementSpeedRange: { min: 32, max: 44 },
    movementFrequency: 0.65
  }
)
