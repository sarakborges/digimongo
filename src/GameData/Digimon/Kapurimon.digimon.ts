import { createInTrainingSpecies } from '../../Helpers/Digimon/createInTrainingSpecies.helper'

export const KAPURIMON_SPECIES = createInTrainingSpecies(
  {
    id: 'kapurimon',
    name: 'Kapurimon',
    japaneseName: 'カプリモン',
    fields: ['Metal Empire', 'Nightmare Soldiers'],
    codeFragmentDrop: { min: 1, max: 2 },
    description:
      'A tiny Digimon wearing a metallic helmet whose antennae receive radio waves and sound, compensating for weak eyesight.',
    referenceUrl: 'https://wikimon.net/Caprimon',
    image: '/digimons/kapurimon.png',
    attackIds: ['charge', 'howling-hertz'],
    baseStats: {
      attack: 42,
      defense: 46,
      stamina: 50
    }
  },
  {
    movementPattern: 'stationary',
    movementSpeed: 0
  }
)
