import type { Meta, StoryObj } from '@storybook/react-vite'

import { DigimonTrainingPanelResources } from '@/Components/molecules/DigimonTrainingPanelResources/Index'

const meta = {
  title: 'Components/molecules/DigimonTrainingPanelResources',
  component: DigimonTrainingPanelResources,
  tags: ['autodocs']
} satisfies Meta<typeof DigimonTrainingPanelResources>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    digimon: {
      id: 'sample-id',
      speciesId: 'agumon',
      name: 'Agumon',
      capturedAt: 1767268800000
    }
  }
}
