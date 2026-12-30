import { GameConfirmationButtons } from './GameConfirmationButtons.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Game/GameConfirmationButtons',
  component: GameConfirmationButtons,
  tags: ['autodocs']
} satisfies Meta<typeof GameConfirmationButtons>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    cancelLabel: 'Cancel',
    confirmLabel: 'Confirm',
    onCancel: () => undefined,
    onConfirm: () => undefined
  }
}

export const CancelOnly: Story = {
  args: {
    cancelLabel: 'Close',
    confirmLabel: 'Confirm',
    onCancel: () => undefined
  }
}
