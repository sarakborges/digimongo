import { SceneWorldLayers } from './Index'
import type { SceneWorldLayersProps } from './SceneWorldLayers.Type'
import { useWorldInteractionStore } from '@/Stores/WorldInteraction.Store'
import type { Meta, StoryObj } from '@storybook/react-vite'

const args = {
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
