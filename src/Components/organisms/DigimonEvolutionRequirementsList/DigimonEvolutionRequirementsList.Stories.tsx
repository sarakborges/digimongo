import { KOROMON_SPECIES } from '@/GameData/Digimon'
import { getDigimonEvolutionPatterns } from '@/Helpers/DigimonEvolution'

import type { Meta, StoryObj } from '@storybook/react-vite'

import { DigimonEvolutionRequirementsList } from '@/Components/organisms/DigimonEvolutionRequirementsList/Index'

const pattern = getDigimonEvolutionPatterns(KOROMON_SPECIES).find(
  ({ id }) => id === 'koromon-to-agumon'
)!

const resources = {
  digitalEnergy: 10000,
  speciesCodes: { agumon: 10 },
  fieldCodes: {
    'Nature Spirits': 10,
    "Dragon's Roar": 30,
    'Virus Busters': 30,
    'Metal Empire': 10
  },
  attributeCodes: { Vaccine: 10 }
}

const meta = {
  title: 'Components/organisms/DigimonEvolutionRequirementsList',
  component: DigimonEvolutionRequirementsList,
  tags: ['autodocs']
} satisfies Meta<typeof DigimonEvolutionRequirementsList>

export default meta
type Story = StoryObj<typeof meta>

export const PartialSelection: Story = {
  args: {
    requirements: pattern.requirements,
    resources,
    selection: {
      'speciesCode:agumon': 1,
      'fieldCode:Nature Spirits': 1,
      "fieldCode:Dragon's Roar": 1,
      'fieldCode:Virus Busters': 1,
      'fieldCode:Metal Empire': 1,
      'attributeCode:Vaccine': 1,
      'digitalEnergy:digitalEnergy': 1
    },
    atLimit: false,
    onQuantityChange: () => undefined
  }
}
