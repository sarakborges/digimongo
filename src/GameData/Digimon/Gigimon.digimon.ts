import { createInTrainingSpecies } from '../../Helpers/Digimon/createInTrainingSpecies.helper'

export const GIGIMON_SPECIES = createInTrainingSpecies(
  {
    id: 'gigimon',
    name: 'Gigimon',
    japaneseName: 'ギギモン',
    fields: ["Dragon's Roar"],
    codeFragmentDrop: { min: 1, max: 4 },
    description:
      'A four-legged Baby Digimon with sharp fangs and an aggressive temperament. Though small, it is a Dragon Digimon whose bite can burn its opponent.',
    referenceUrl: 'https://wikimon.net/Gigimon',
    image: '/digimons/gigimon.png',
    attackIds: ['san-no-awa-fast', 'hot-bite'],
    baseStats: {
      attack: 42,
      defense: 34,
      stamina: 55
    }
  },
  {
    movementPattern: 'chaotic',
    movementSpeed: 36,
    movementSpeedRange: { min: 30, max: 42 },
    movementFrequency: 0.8
  }
)
