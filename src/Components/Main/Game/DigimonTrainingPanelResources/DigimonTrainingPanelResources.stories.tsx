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
    speciesName: 'Agumon',
    currentCp: 120,
    nextCp: 135,
    energyValue: '10',
    energyRequired: '2',
    energyAriaLabel: 'Energy: 10 of 2',
    energyInsufficient: false,
    speciesCodeValue: '8',
    speciesCodeRequired: '1',
    speciesCodeAriaLabel: 'Species code: 8 of 1',
    speciesCodeInsufficient: false
  }
}

export const InsufficientResources: Story = {
  args: {
    speciesName: 'Agumon',
    currentCp: 120,
    nextCp: 135,
    energyValue: '1',
    energyRequired: '2',
    energyAriaLabel: 'Energy: 1 of 2',
    energyInsufficient: true,
    speciesCodeValue: '0',
    speciesCodeRequired: '1',
    speciesCodeAriaLabel: 'Species code: 0 of 1',
    speciesCodeInsufficient: true
  }
}
