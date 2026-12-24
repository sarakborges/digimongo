import { ModalConfirmationActions } from './ModalConfirmationActions.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title:
    'Components/Main/Game/ModalConfirmationActions/ModalConfirmationActions',
  component: ModalConfirmationActions,
  tags: ['autodocs']
} satisfies Meta<typeof ModalConfirmationActions>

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

export const Saving: Story = {
  args: {
    cancelLabel: 'Cancel',
    confirmLabel: 'Confirm',
    onCancel: () => undefined,
    onConfirm: () => undefined,
    cancelDisabled: true,
    confirmDisabled: true
  }
}

export const WithoutConfirm: Story = {
  args: {
    cancelLabel: 'Close',
    confirmLabel: 'Confirm',
    onCancel: () => undefined,
    onConfirm: () => undefined,
    showConfirm: false
  }
}

export const Submit: Story = {
  args: {
    cancelLabel: 'Cancel',
    confirmLabel: 'Save',
    onCancel: () => undefined,
    onConfirm: () => undefined,
    confirmType: 'submit',
    layout: 'end'
  }
}
