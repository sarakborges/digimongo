import type { Meta, StoryObj } from '@storybook/react-vite'

import { ToastStack } from '@/Components/organisms/ToastStack/Index'

const meta = {
  title: 'Components/organisms/ToastStack',
  component: ToastStack,
  tags: ['autodocs']
} satisfies Meta<typeof ToastStack>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    toasts: [{ id: 1, message: 'Sample message' }],
    onDismiss: () => undefined
  }
}
