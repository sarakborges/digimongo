import type { ComponentProps } from 'react'

import { LogoutConfirmationModal } from './LogoutConfirmationModal.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/LogoutConfirmationModal/LogoutConfirmationModal',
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
  } as unknown as ComponentProps<typeof LogoutConfirmationModal>
}
