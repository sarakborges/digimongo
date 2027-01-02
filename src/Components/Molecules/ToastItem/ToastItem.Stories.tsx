import { ToastItem } from './Index'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/molecules/ToastItem',
  component: ToastItem,
  tags: ['autodocs']
} satisfies Meta<typeof ToastItem>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    toast: { id: 1, message: 'Sample message' },
    onDismiss: () => undefined
  }
}
