import type { Meta, StoryObj } from '@storybook/react-vite'

import { useGameNavigationStore } from '@/stores/gameNavigation.store'

import type { SceneScreenLayersProps } from '@/Components/organisms/SceneScreenLayers/SceneScreenLayers.type'
import { SceneScreenLayers } from '@/Components/organisms/SceneScreenLayers'

const args: SceneScreenLayersProps = {
  collection: {
    selectedDigimon: null,
    previousDigimon: null,
    nextDigimon: null,
    handleOpenFromCollection: () => undefined,
    handleNavigate: () => undefined,
    handleTrain: async () => true,
    handleEvolve: async () => true,
    handleRename: async () => true,
    handleDecompose: async () => true
  },
  capture: {
    captureFlashVisible: false,
    isSavingCapture: false,
    handleCaptureFlashEnd: () => undefined
  },
  onLogout: () => undefined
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
