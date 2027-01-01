import type { Meta, StoryObj } from '@storybook/react-vite'

import { LogoutConfirmationModal } from '@/Components/organisms/LogoutConfirmationModal/Index'

const meta = {
  title: 'Components/organisms/LogoutConfirmationModal',
  component: LogoutConfirmationModal,
  tags: ['autodocs']
} satisfies Meta<typeof LogoutConfirmationModal>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    open: true,
    onCancel: () => undefined,
    onConfirm: () => undefined
  }
}

export const Closed: Story = {
  args: {
    open: false,
    onCancel: () => undefined,
    onConfirm: () => undefined
  }
}
