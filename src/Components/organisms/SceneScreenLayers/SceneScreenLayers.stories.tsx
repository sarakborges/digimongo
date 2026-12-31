import type { SceneScreenLayersProps } from '@/Components/organisms/SceneScreenLayers/SceneScreenLayers.type'

import { SceneScreenLayers } from './SceneScreenLayers.component'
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
  capture: {
    captureFlashVisible: false,
    isSavingCapture: false,
    handleCaptureFlashEnd: () => undefined
  },
  onLogout: () => undefined
} as unknown as SceneScreenLayersProps

const meta = {
  title: 'Components/organisms/SceneScreenLayers',
  component: SceneScreenLayers,
  tags: ['autodocs']
} satisfies Meta<typeof SceneScreenLayers>

export default meta
type Story = StoryObj<typeof meta>

export const MainMenu: Story = { args }
