import type { ComponentProps } from 'react'

import { DigimonTrainingPanelResources } from './DigimonTrainingPanelResources.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title:
    'Components/Main/Game/DigimonTrainingPanelResources/DigimonTrainingPanelResources',
  component: DigimonTrainingPanelResources,
  tags: ['autodocs']
} satisfies Meta<typeof DigimonTrainingPanelResources>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    speciesName: 'Sample value',
    energyValue: 'Sample value',
    energyRequired: 'Sample value',
    energyAriaLabel: 'Sample value',
    energyInsufficient: true,
    speciesCodeValue: 'Sample value',
    speciesCodeRequired: 'Sample value',
    speciesCodeAriaLabel: 'Sample value',
    speciesCodeInsufficient: true
  } as unknown as ComponentProps<typeof DigimonTrainingPanelResources>
}
