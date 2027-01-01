import { AGUMON_SPECIES } from '@/GameData/Digimon'

import { EvolutionTarget } from '@/Components/molecules/EvolutionTarget/Index'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/molecules/EvolutionTarget',
  component: EvolutionTarget,
  tags: ['autodocs']
} satisfies Meta<typeof EvolutionTarget>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    species: AGUMON_SPECIES,
    onSelect: () => undefined
  }
}

export const Selectable: Story = {
  args: {
    species: AGUMON_SPECIES,
    onSelect: () => undefined
  }
}
