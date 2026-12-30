import { AGUMON_SPECIES } from '@/GameData/Digimon'

import { DigimonEvolutionTarget } from './DigimonEvolutionTarget.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/DigimonEvolutionTarget',
  component: DigimonEvolutionTarget,
  tags: ['autodocs']
} satisfies Meta<typeof DigimonEvolutionTarget>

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
    onSelect: () => window.alert('Agumon selected')
  }
}
