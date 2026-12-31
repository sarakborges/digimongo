import { ConfirmationButtons } from './ConfirmationButtons.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/molecules/ConfirmationButtons',
  component: ConfirmationButtons,
  tags: ['autodocs']
} satisfies Meta<typeof ConfirmationButtons>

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
