import { DigimonEvolutionModalActions } from './DigimonEvolutionModalActions.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/DigimonEvolutionModalActions',
  component: DigimonEvolutionModalActions,
  tags: ['autodocs']
} satisfies Meta<typeof DigimonEvolutionModalActions>

export default meta
type Story = StoryObj<typeof meta>

export const ReadyToConfirm: Story = {
  args: {
    canConfirm: true,
    isSaving: false,
    hasError: false,
    onCancel: () => undefined,
    onConfirm: () => undefined
  }
}

export const RequirementsIncomplete: Story = {
  args: {
    canConfirm: false,
    isSaving: false,
    hasError: false,
    onCancel: () => undefined,
    onConfirm: () => undefined
  }
}

export const SavingWithError: Story = {
  args: {
    canConfirm: true,
    isSaving: true,
    hasError: true,
    onCancel: () => undefined,
    onConfirm: () => undefined
  }
}
