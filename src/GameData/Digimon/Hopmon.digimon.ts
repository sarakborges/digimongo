import { createInTrainingSpecies } from '../../Helpers/Digimon/createInTrainingSpecies.helper'

export const HOPMON_SPECIES = createInTrainingSpecies(
  {
    id: 'hopmon',
    name: 'Hopmon',
    japaneseName: 'ホップモン',
    fields: ['Metal Empire'],
    codeFragmentDrop: { min: 3, max: 6 },
    description:
      'A Baby Dragon Digimon covered in tiny scales that make it sturdier than it looks. It has overcome its timidity and developed a strong sense of justice even while young.',
    referenceUrl: 'https://wikimon.net/Hopmon',
    image: '/digimons/hopmon.png',
    attackIds: ['tackle-fast', 'hop-hip'],
    baseStats: {
      attack: 30,
      defense: 50,
      stamina: 56
    }
  },
  {
    movementPattern: 'horizontal',
    movementSpeed: 20
  }
)
