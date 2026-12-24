import { DigimonEvolutionRequirement } from './DigimonEvolutionRequirement.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title:
    'Components/Main/Game/DigimonEvolutionRequirement/DigimonEvolutionRequirement',
  component: DigimonEvolutionRequirement,
  tags: ['autodocs']
} satisfies Meta<typeof DigimonEvolutionRequirement>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    label: 'Digital Energy',
    quantity: 2,
    available: 8,
    percentage: 25,
    onDecrease: () => undefined,
    onIncrease: () => undefined
  }
}

export const MaximumSelected: Story = {
  args: {
    label: 'Nature Spirit',
    quantity: 5,
    available: 5,
    percentage: 100,
    onDecrease: () => undefined,
    onIncrease: () => undefined
  }
}
