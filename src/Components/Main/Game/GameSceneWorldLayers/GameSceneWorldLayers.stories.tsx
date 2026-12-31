import type { GameSceneWorldLayersProps } from '@/Components/Main/Game/GameSceneWorldLayers/GameSceneWorldLayers.type'

import { GameSceneWorldLayers } from './GameSceneWorldLayers.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const interactions: GameSceneWorldLayersProps['interactions'] = {
  selectedPointOfInterest: null,
  selectedDungeon: null,
  selectedEncounter: null,
  isCollectingReward: false,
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
  handleClosePointOfInterest: () => undefined,
  handleCloseDungeon: () => undefined
}

const capture: GameSceneWorldLayersProps['capture'] = {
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

const args = { interactions, capture } satisfies GameSceneWorldLayersProps

const meta = {
  title: 'Components/Main/Game/GameSceneWorldLayers',
  component: GameSceneWorldLayers,
  tags: ['autodocs']
} satisfies Meta<typeof GameSceneWorldLayers>

export default meta
type Story = StoryObj<typeof meta>

export const ReadyMap: Story = { args }
