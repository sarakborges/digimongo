import { createInTrainingSpecies } from '../../Helpers/Digimon/createInTrainingSpecies.helper'

export const CHOCOMON_SPECIES = createInTrainingSpecies({
  id: 'chocomon',
  name: 'Chocomon',
  japaneseName: 'チョコモン',
  fields: ['Nature Spirits'],
  codeFragmentDrop: { min: 3, max: 6 },
  description:
    'A docile Digimon closely bonded with the energetic Gummymon. The pair usually act together and become weak when separated; Chocomon attacks by spitting adhesive bubbles.',
  referenceUrl: 'https://wikimon.net/Chocomon',
  image: '/digimons/chocomon.png',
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
      id: 'double-bobble',
      name: 'Double Bobble',
      type: 'charged',
      element: 'Water',
      damage: 32,
      cooldown: 7.5
    }
  ],
  baseStats: {
    attack: 22,
    defense: 43,
    stamina: 59
  }
})
