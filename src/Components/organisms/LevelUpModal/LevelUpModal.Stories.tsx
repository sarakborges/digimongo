import type { Meta, StoryObj } from '@storybook/react-vite'

import { useGameNotificationsStore } from '@/stores/gameNotifications.store'

import { LevelUpModal } from '@/Components/organisms/LevelUpModal/Index'

const meta = {
  title: 'Components/organisms/LevelUpModal',
  component: LevelUpModal,
  tags: ['autodocs'],
  beforeEach: () => {
    useGameNotificationsStore.setState({ levelUpLevel: 3 })
    return () => useGameNotificationsStore.getState().reset()
  }
} satisfies Meta<typeof LevelUpModal>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
