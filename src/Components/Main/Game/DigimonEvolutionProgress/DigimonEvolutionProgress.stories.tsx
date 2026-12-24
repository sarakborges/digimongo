import { DigimonEvolutionProgress } from './DigimonEvolutionProgress.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title:
    'Components/Main/Game/DigimonEvolutionProgress/DigimonEvolutionProgress',
  component: DigimonEvolutionProgress,
  tags: ['autodocs']
} satisfies Meta<typeof DigimonEvolutionProgress>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    progress: 72
  }
}
