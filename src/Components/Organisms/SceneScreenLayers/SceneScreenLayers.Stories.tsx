import { SceneScreenLayers } from './Index'
import { useGameNavigationStore } from '@/Stores/GameNavigation.Store'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/organisms/SceneScreenLayers',
  component: SceneScreenLayers,
  tags: ['autodocs'],
  beforeEach: () => {
    useGameNavigationStore.setState({
      activeGameScreen: 'menu',
      screenTransitionKey: 0
    })
    return () => useGameNavigationStore.getState().reset()
  }
} satisfies Meta<typeof SceneScreenLayers>

export default meta
type Story = StoryObj<typeof meta>

export const MainMenu: Story = {}
