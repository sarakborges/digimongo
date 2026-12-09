import { createInTrainingSpecies } from '../../Helpers/Digimon/createInTrainingSpecies.helper'

export const YARMON_SPECIES = createInTrainingSpecies(
  {
    id: 'yarmon',
    name: 'Yarmon',
    japaneseName: 'ヤーモン',
    fields: ['Nightmare Soldiers'],
    codeFragmentDrop: { min: 3, max: 6 },
    description:
      'A mischievous Digimon that delights in startling others by splashing them with ink. It uses the paint-like substance expelled from its mouth to cover unsuspecting playmates.',
    referenceUrl: 'https://wikimon.net/Yarmon',
    image: '/digimons/yarmon.png',
    attackIds: ['paint-splash', 'rolling-black'],
    baseStats: {
      attack: 30,
      defense: 36,
      stamina: 55
    }
  },
  {
    movementPattern: 'mixed',
    movementSpeed: 30,
    movementSpeedRange: { min: 25, max: 35 },
    movementFrequency: 0.8
  }
)
