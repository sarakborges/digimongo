import type { Meta, StoryObj } from '@storybook/react-vite'

import { DigimonTrainingPanel } from '@/Components/organisms/DigimonTrainingPanel/Index'

const meta = {
  title: 'Components/organisms/DigimonTrainingPanel',
  component: DigimonTrainingPanel,
  tags: ['autodocs']
} satisfies Meta<typeof DigimonTrainingPanel>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    digimon: {
      id: 'sample-id',
      speciesId: 'agumon',
      name: 'Agumon',
      capturedAt: 1767268800000
    },
    onTrain: async () => true
  }
}
