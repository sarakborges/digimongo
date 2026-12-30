import type { GameSceneWorldLayersProps } from '@/Components/Main/Game/GameSceneWorldLayers/GameSceneWorldLayers.type'

import { GameSceneWorldLayers } from './GameSceneWorldLayers.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const interactions = {
  selectedPointOfInterest: null,
  selectedDungeon: null,
  selectedEncounter: null,
  isCollectingReward: false,
  handleCollectPointOfInterestReward: async () => undefined,
  handleClosePointOfInterest: () => undefined,
  handleCloseDungeon: () => undefined
}

const capture = {
  lastCaptureRewards: null,
  pendingSpeciesId: null,
  captureSaveError: null,
  isSavingCapture: false,
  retryCaptureSave: () => undefined,
  handleCaptureSuccess: () => undefined,
  handleCaptureFlee: async () => true,
  handleCaptureExit: () => undefined,
  handleViewCapturedDigimon: () => undefined,
  handleSuccessReturn: () => undefined
}

const args = {
  interactions,
  handleJoystickInput: () => undefined,
  capture,
  notifications: {
    gameToasts: [],
    dismissGameToast: () => undefined
  },
  onNavigate: () => undefined,
  isMapActive: true
} as unknown as GameSceneWorldLayersProps

const meta = {
  title: 'Components/Main/Game/GameSceneWorldLayers',
  component: GameSceneWorldLayers,
  tags: ['autodocs']
} satisfies Meta<typeof GameSceneWorldLayers>

export default meta
type Story = StoryObj<typeof meta>

export const ReadyMap: Story = { args }
