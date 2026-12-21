import type { ComponentProps } from 'react'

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
    speciesCodeInsufficient: true,
    open: true,
    onCancel: () => undefined,
    onConfirm: () => undefined
  } as unknown as ComponentProps<typeof DigimonTrainingConfirmationModal>
}
