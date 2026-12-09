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
    attackIds: ['san-no-awa-fast', 'double-bobble'],
    baseStats: {
    attack: 22,
    defense: 43,
    stamina: 59
  }
})
