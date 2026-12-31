import type { ComponentProps } from 'react'

import { ToastStack } from './ToastStack.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/organisms/ToastStack/ToastStack',
  component: ToastStack,
  tags: ['autodocs']
} satisfies Meta<typeof ToastStack>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    toasts: [{ id: 'sample-id', message: 'Sample message' }],
    onDismiss: () => undefined
  } as unknown as ComponentProps<typeof ToastStack>
}
