import { KOROMON_SPECIES } from '@/GameData/Digimon'
import { getDigimonEvolutionPatterns } from '@/Helpers/DigimonEvolution'

import type { Meta, StoryObj } from '@storybook/react-vite'

import { DigimonEvolutionModal } from '@/Components/organisms/DigimonEvolutionModal/Index'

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
  title: 'Components/organisms/DigimonEvolutionModal',
  component: DigimonEvolutionModal,
  tags: ['autodocs']
} satisfies Meta<typeof DigimonEvolutionModal>

export default meta
type Story = StoryObj<typeof meta>

export const Open: Story = {
  args: {
    open: true,
    pattern,
    resources,
    onClose: () => undefined,
    onConfirm: async () => true
  }
}

export const Closed: Story = {
  args: {
    open: false,
    pattern,
    resources,
    onClose: () => undefined,
    onConfirm: async () => true
  }
}
