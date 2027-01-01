import type { Meta, StoryObj } from '@storybook/react-vite'

import { DigimonTrainingPanelAction } from '@/Components/organisms/DigimonTrainingPanelAction/Index'

const meta = {
  title: 'Components/organisms/DigimonTrainingPanelAction',
  component: DigimonTrainingPanelAction,
  tags: ['autodocs']
} satisfies Meta<typeof DigimonTrainingPanelAction>

export default meta
type Story = StoryObj<typeof meta>

export const ReadyToTrain: Story = {
  args: {
    digimon: {
      id: 'sample-id',
      speciesId: 'agumon',
      name: 'Agumon',
      capturedAt: 1767268800000
    },
    canTrain: true,
    buttonLabel: 'Train',
    onTrain: async () => true
  }
}

export const InsufficientResources: Story = {
  args: {
    digimon: {
      id: 'sample-id',
      speciesId: 'agumon',
      name: 'Agumon',
      capturedAt: 1767268800000
    },
    canTrain: false,
    buttonLabel: 'Not enough resources',
    onTrain: async () => true
  }
}
