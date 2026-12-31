import type { ComponentProps } from 'react'

import { ToastItem } from './ToastItem.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/molecules/ToastItem/ToastItem',
  component: ToastItem,
  tags: ['autodocs']
} satisfies Meta<typeof ToastItem>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    toast: { id: 'sample-id', message: 'Sample message' },
    onDismiss: () => undefined
  } as unknown as ComponentProps<typeof ToastItem>
}
