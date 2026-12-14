import { createInTrainingSpecies } from '../../Helpers/Digimon/createInTrainingSpecies.helper'

export const PUCHIMERAMON_SPECIES = createInTrainingSpecies(
  {
    id: 'puchimeramon',
    name: 'Puchimeramon',
    japaneseName: 'プチメラモン',
    fields: ['Nightmare Soldiers'],
    codeFragmentDrop: { min: 1, max: 2 },
    description:
      'A tiny fire Digimon whose intensely burning Digicore keeps its body ablaze and gives it a wild temperament.',
    referenceUrl: 'https://wikimon.net/Peti_Meramon',
    image: '/digimons/puchimeramon.png',
    attackIds: ['charge', 'chisana-kaendan'],
    baseStats: {
      attack: 44,
      defense: 36,
      stamina: 52
    }
  },
  {
    movementPattern: 'chaotic',
    movementSpeed: 21
  }
)
