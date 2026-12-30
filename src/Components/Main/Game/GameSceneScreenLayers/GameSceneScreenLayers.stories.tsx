import type { GameSceneScreenLayersProps } from '@/Components/Main/Game/GameSceneScreenLayers/GameSceneScreenLayers.type'

import { GameSceneScreenLayers } from './GameSceneScreenLayers.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const args = {
  navigation: {
    activeGameScreen: 'menu',
    screenTransitionKey: 0,
    completeTransition: () => undefined,
    transitionTo: () => undefined,
    handleBackToMenu: () => undefined,
    returnFromDetails: () => undefined
  },
  collection: {
    selectedDigimon: null,
    previousDigimon: null,
    nextDigimon: null,
    handleVisibleIdsChange: () => undefined,
    handleOpenFromCollection: () => undefined,
    handleNavigate: () => undefined,
    handleTrain: async () => true,
    handleEvolve: async () => true,
    handleRename: async () => true,
    handleDecompose: async () => true
  },
  notifications: {
    levelUpLevel: null,
    dismissLevelUp: () => undefined
  },
  capture: {
    captureFlashVisible: false,
    isSavingCapture: false,
    handleCaptureFlashEnd: () => undefined
  },
  isMapActive: true,
  onLogout: () => undefined
} as unknown as GameSceneScreenLayersProps

const meta = {
  title: 'Components/Main/Game/GameSceneScreenLayers',
  component: GameSceneScreenLayers,
  tags: ['autodocs']
} satisfies Meta<typeof GameSceneScreenLayers>

export default meta
type Story = StoryObj<typeof meta>

export const MainMenu: Story = { args }
