import type { Meta, StoryObj } from '@storybook/react-vite'

import { DigimonTrainingPanelHeader } from '@/Components/molecules/DigimonTrainingPanelHeader/Index'

const meta = {
  title: 'Components/molecules/DigimonTrainingPanelHeader',
  component: DigimonTrainingPanelHeader,
  tags: ['autodocs']
} satisfies Meta<typeof DigimonTrainingPanelHeader>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    currentCp: 100,
    nextCp: 120
  }
}
