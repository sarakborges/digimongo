import { SceneScreenLayers } from './Index'
import type { SceneScreenLayersProps } from './SceneScreenLayers.Type'
import { useGameNavigationStore } from '@/Stores/GameNavigation.Store'
import type { Meta, StoryObj } from '@storybook/react-vite'

const args: SceneScreenLayersProps = {
  capture: {
    captureFlashVisible: false,
    isSavingCapture: false,
    handleCaptureFlashEnd: () => undefined
  }
}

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

export const MainMenu: Story = { args }
