import type { Meta, StoryObj } from '@storybook/react-vite'

import { WorldOverlay } from '@/Components/organisms/WorldOverlay'

const meta = {
  title: 'Components/organisms/WorldOverlay',
  component: WorldOverlay,
  tags: ['autodocs']
} satisfies Meta<typeof WorldOverlay>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    isMapActive: true,
    toasts: [{ id: 1, message: 'Sample message' }],
    onJoystickInput: () => undefined,
    onDismissToast: () => undefined,
    onNavigate: () => undefined
  }
}
