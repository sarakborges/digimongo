import type { GameSceneWorldLayersProps } from '@/Components/Main/Game/GameSceneWorldLayers/GameSceneWorldLayers.type'

import { GameSceneWorldLayers } from './GameSceneWorldLayers.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const interactions = new Proxy(
  {
    selectedPointOfInterest: null,
    selectedDungeon: null,
    selectedEncounter: null,
    isCollectingReward: false
  },
  {
    get(target, property) {
      return Reflect.has(target, property)
        ? Reflect.get(target, property)
        : () => undefined
    }
  }
)

const capture = new Proxy(
  {
    lastCaptureRewards: null,
    lastCapturedDigimon: null,
    pendingSpeciesId: null,
    captureSaveError: null,
    isSavingCapture: false
  },
  {
    get(target, property) {
      return Reflect.has(target, property)
        ? Reflect.get(target, property)
        : () => undefined
    }
  }
)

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
