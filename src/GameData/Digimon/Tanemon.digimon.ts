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
  attackIds: ['awa', 'nenchakusei-no-awa', 'tackle-charged'],
  baseStats: {
    attack: 22,
    defense: 51,
    stamina: 56
  }
})
