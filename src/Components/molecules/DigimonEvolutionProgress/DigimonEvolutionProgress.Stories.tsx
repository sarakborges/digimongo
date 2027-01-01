import type { Meta, StoryObj } from '@storybook/react-vite'

import { DigimonEvolutionProgress } from '@/Components/molecules/DigimonEvolutionProgress/Index'

const meta = {
  title: 'Components/molecules/DigimonEvolutionProgress',
  component: DigimonEvolutionProgress,
  tags: ['autodocs']
} satisfies Meta<typeof DigimonEvolutionProgress>

export default meta
type Story = StoryObj<typeof meta>

export const Empty: Story = {
  args: { progress: 0 }
}

export const Partial: Story = {
  args: { progress: 42 }
}

export const Complete: Story = {
  args: { progress: 100 }
}

export const ClampedToComplete: Story = {
  args: { progress: 140 }
}
