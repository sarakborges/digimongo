import { LoadingSpinner } from '@/DesignSystem/LoadingSpinner/LoadingSpinner.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Design System/LoadingSpinner',
  component: LoadingSpinner,
  tags: ['autodocs']
} satisfies Meta<typeof LoadingSpinner>

export default meta
type Story = StoryObj<typeof meta>

export const Small: Story = {
  args: { size: 'small', speed: 'fast' }
}

export const Large: Story = {
  args: { size: 'large', speed: 'normal' }
}
