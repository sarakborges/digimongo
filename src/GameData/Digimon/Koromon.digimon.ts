import { createInTrainingSpecies } from '../../Helpers/Digimon/createInTrainingSpecies.helper'

export const KOROMON_SPECIES = createInTrainingSpecies(
  {
    id: 'koromon',
    name: 'Koromon',
    japaneseName: 'コロモン',
    fields: ['Virus Busters'],
    codeFragmentDrop: { min: 2, max: 5 },
    description:
      'A tiny Digimon that has shed its fuzz and grown larger. It moves actively but is still unable to fight, using bubbles from its mouth to intimidate threats.',
    referenceUrl: 'https://wikimon.net/Koromon',
    image: '/digimons/koromon.png',
    attackIds: ['awa', 'san-no-awa-charged', 'poyoyon-tackle'],
    baseStats: {
      attack: 28,
      defense: 38,
      stamina: 56
    }
  },
  {
    movementPattern: 'mixed',
    movementSpeed: 24,
    movementSpeedRange: { min: 20, max: 26 },
    movementFrequency: 1.35
  }
)
