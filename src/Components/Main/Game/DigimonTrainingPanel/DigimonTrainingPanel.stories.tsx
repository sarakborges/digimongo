import type { ComponentProps } from 'react'

import { DigimonTrainingPanel } from './DigimonTrainingPanel.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/DigimonTrainingPanel/DigimonTrainingPanel',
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
      capturedAt: '2026-01-01T12:00:00.000Z'
    },
    digitalEnergy: 1,
    speciesCodeCount: 2,
    onTrain: async () => true
  } as unknown as ComponentProps<typeof DigimonTrainingPanel>
}
