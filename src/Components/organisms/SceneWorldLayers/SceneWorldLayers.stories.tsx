import type { Meta, StoryObj } from '@storybook/react-vite'

import { useWorldInteractionStore } from '@/stores/worldInteraction.store'

import type { SceneWorldLayersProps } from '@/Components/organisms/SceneWorldLayers/SceneWorldLayers.type'
import { SceneWorldLayers } from '@/Components/organisms/SceneWorldLayers'

const args = {
  interactions: {
    handleCollectPointOfInterestReward: async () => ({
      cooldownUntil: 0,
      rewards: {
        experience: 0,
        dailyBonus: 0,
        digitalEnergy: 0,
        items: [],
        digitamas: []
      }
    }),
    handleCloseDungeon: () => undefined
  },
  capture: {
    lastCaptureRewards: {
      digitalEnergy: 0,
      speciesCode: 0,
      fieldCodes: [],
      attributeCodes: [],
      codeFragments: 0,
      patternDiscovered: false,
      experience: 0,
      firstSpeciesBonus: 0,
      dailyBonus: 0,
      noErrorsBonus: 0
    },
    pendingSpeciesId: null,
    captureSaveError: null,
    isSavingCapture: false,
    retryCaptureSave: async () => undefined,
    handleCaptureSuccess: async () => undefined,
    handleCaptureFlee: async () => true,
    handleCaptureExit: () => undefined,
    handleViewCapturedDigimon: () => undefined,
    handleSuccessReturn: () => undefined
  }
} satisfies SceneWorldLayersProps

const meta = {
  title: 'Components/organisms/SceneWorldLayers',
  component: SceneWorldLayers,
  tags: ['autodocs'],
  beforeEach: () => {
    useWorldInteractionStore.getState().reset()
    return () => useWorldInteractionStore.getState().reset()
  }
} satisfies Meta<typeof SceneWorldLayers>

export default meta
type Story = StoryObj<typeof meta>

export const ReadyMap: Story = { args }
