import type { ComponentProps } from 'react'

import { DigimonTrainingPanelAction } from './DigimonTrainingPanelAction.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title:
    'Components/Main/Game/DigimonTrainingPanelAction/DigimonTrainingPanelAction',
  component: DigimonTrainingPanelAction,
  tags: ['autodocs']
} satisfies Meta<typeof DigimonTrainingPanelAction>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    canTrain: true,
    buttonLabel: 'Sample value',
    confirmationDetails: {
      speciesName: 'Sample value',
      currentCp: 1,
      nextCp: 1,
      energyValue: 'Sample value',
      energyRequired: 'Sample value',
      energyAriaLabel: 'Sample value',
      energyInsufficient: true,
      speciesCodeValue: 'Sample value',
      speciesCodeRequired: 'Sample value',
      speciesCodeAriaLabel: 'Sample value',
      speciesCodeInsufficient: true
    },
    onTrain: async () => true
  } as unknown as ComponentProps<typeof DigimonTrainingPanelAction>
}
