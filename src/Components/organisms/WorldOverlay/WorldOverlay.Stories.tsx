import type { Meta, StoryObj } from '@storybook/react-vite'

import { useGameNotificationsStore } from '@/stores/gameNotifications.store'

import { WorldOverlay } from '@/Components/organisms/WorldOverlay/Index'

const meta = {
  title: 'Components/organisms/WorldOverlay',
  component: WorldOverlay,
  tags: ['autodocs'],
  beforeEach: () => {
    useGameNotificationsStore.setState({
      gameToasts: [{ id: 1, message: 'Sample message' }],
      nextToastId: 1
    })
    return () => useGameNotificationsStore.getState().reset()
  }
} satisfies Meta<typeof WorldOverlay>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    isMapActive: true,
    onJoystickInput: () => undefined
  }
}
