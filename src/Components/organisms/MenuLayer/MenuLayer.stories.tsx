import type { Meta, StoryObj } from '@storybook/react-vite'

import { useGameNavigationStore } from '@/stores/gameNavigation.store'

import { MenuLayer } from '@/Components/organisms/MenuLayer'

const meta = {
  title: 'Components/organisms/MenuLayer',
  component: MenuLayer,
  tags: ['autodocs'],
  beforeEach: () => {
    useGameNavigationStore.setState({
      activeGameScreen: 'menu',
      screenTransitionKey: 0
    })
    return () => useGameNavigationStore.getState().reset()
  }
} satisfies Meta<typeof MenuLayer>

export default meta
type Story = StoryObj<typeof meta>

export const MainMenu: Story = {
  args: {
    onLogout: () => undefined
  }
}
