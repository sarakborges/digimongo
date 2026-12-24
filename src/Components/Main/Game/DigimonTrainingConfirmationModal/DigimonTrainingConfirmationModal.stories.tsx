import { DigimonTrainingConfirmationModal } from './DigimonTrainingConfirmationModal.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title:
    'Components/Main/Game/DigimonTrainingConfirmationModal/DigimonTrainingConfirmationModal',
  component: DigimonTrainingConfirmationModal,
  tags: ['autodocs']
} satisfies Meta<typeof DigimonTrainingConfirmationModal>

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
    speciesCodeInsufficient: false,
    open: true,
    onCancel: () => undefined,
    onConfirm: () => undefined
  }
}
