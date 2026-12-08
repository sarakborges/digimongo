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
        id: 'hop-hip',
        name: 'Hop Hip',
        type: 'charged',
        element: 'Null',
        damage: 32,
        cooldown: 7.5
      }
    ],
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
