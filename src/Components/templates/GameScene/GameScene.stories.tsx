import type { GameSceneController } from '@/Components/templates/GameScene/GameScene.type'

import { GameScene } from '@/Components/templates/GameScene/GameScene.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const controller = {
  location: {
    position: null,
    error: null,
    retryLocation: () => undefined
  },
  cloudSession: {
    isReady: false,
    hasError: true
  },
  navigation: {
    activeGameScreen: 'menu',
    screenTransitionKey: 0,
    completeTransition: () => undefined,
    transitionTo: () => undefined,
    handleBackToMenu: () => undefined,
    returnFromDetails: () => undefined
  },
  player: {
    profile: {
      profile: null,
      saveProfile: async () => undefined,
      renamePlayerName: async () => true
    },
    collection: {
      selectedDigimon: undefined,
      previousDigimon: undefined,
      nextDigimon: undefined,
      handleVisibleIdsChange: () => undefined,
      handleOpenFromCollection: () => undefined,
      handleNavigate: () => undefined,
      handleTrain: async () => true,
      handleEvolve: async () => true,
      handleRename: async () => true,
      handleDecompose: async () => true
    },
    notifications: {
      gameToasts: [],
      dismissGameToast: () => undefined,
      levelUpLevel: null,
      dismissLevelUp: () => undefined
    }
  },
  world: {
    map: {
      mapContainerRef: { current: null },
      mapReady: false,
      pointsOfInterestReady: false,
      handleJoystickInput: () => undefined
    },
    interactions: {
      selectedEncounter: null,
      selectedPointOfInterest: null,
      selectedDungeon: null,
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
      isSavingCapture: false,
      captureSaveError: null,
      retryCaptureSave: async () => undefined,
      handleCaptureSuccess: async () => undefined,
      handleCaptureFlee: async () => true,
      handleCaptureExit: () => undefined,
      handleViewCapturedDigimon: () => undefined,
      handleSuccessReturn: () => undefined,
      captureFlashVisible: false,
      handleCaptureFlashEnd: () => undefined
    }
  },
  loadingFinished: false,
  handleLoadingFinished: () => undefined,
  isMapActive: false
} satisfies GameSceneController

const meta = {
  title: 'Components/templates/GameScene',
  component: GameScene,
  tags: ['autodocs']
} satisfies Meta<typeof GameScene>

export default meta
type Story = StoryObj<typeof meta>

export const SessionError: Story = {
  args: {
    controller,
    onLogout: () => undefined
  }
}
