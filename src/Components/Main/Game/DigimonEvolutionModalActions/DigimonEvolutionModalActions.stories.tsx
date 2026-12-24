import { DigimonEvolutionModalActions } from './DigimonEvolutionModalActions.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title:
    'Components/Main/Game/DigimonEvolutionModalActions/DigimonEvolutionModalActions',
  component: DigimonEvolutionModalActions,
  tags: ['autodocs']
} satisfies Meta<typeof DigimonEvolutionModalActions>

export default meta
type Story = StoryObj<typeof meta>

export const Ready: Story = {
  args: {
    canConfirm: true,
    isSaving: false,
    hasError: false,
    onCancel: () => undefined,
    onConfirm: () => undefined
  }
}

export const NotReady: Story = {
  args: {
    canConfirm: false,
    isSaving: false,
    hasError: false,
    onCancel: () => undefined,
    onConfirm: () => undefined
  }
}

export const Failed: Story = {
  args: {
    canConfirm: true,
    isSaving: false,
    hasError: true,
    onCancel: () => undefined,
    onConfirm: () => undefined
  }
}
