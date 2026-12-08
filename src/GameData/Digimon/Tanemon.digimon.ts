import { createInTrainingSpecies } from '../../Helpers/Digimon/createInTrainingSpecies.helper'

export const TANEMON_SPECIES = createInTrainingSpecies({
  id: 'tanemon',
  name: 'Tanemon',
  japaneseName: 'タネモン',
  fields: ['Jungle Troopers'],
  codeFragmentDrop: { min: 1, max: 4 },
  description:
    'A timid bulb Digimon with a sprout growing from its head. When threatened, it buries its body and disguises the sprout as a plant to hide, though herbivores can see through it.',
  referenceUrl: 'https://wikimon.net/Tanemon',
  image: '/digimons/tanemon.png',
  attacks: [
    {
      id: 'awa',
      name: 'Awa',
      type: 'fast',
      element: 'Water',
      damage: 5,
      cooldown: 1.8
    },
    {
      id: 'nenchakusei-no-awa',
      name: 'Nenchakusei no Awa',
      type: 'charged',
      element: 'Water',
      damage: 28,
      cooldown: 7.5
    },
    {
      id: 'tackle',
      name: 'Tackle',
      type: 'charged',
      element: 'Null',
      damage: 30,
      cooldown: 7
    }
  ],
  baseStats: {
    attack: 22,
    defense: 51,
    stamina: 56
  }
})
