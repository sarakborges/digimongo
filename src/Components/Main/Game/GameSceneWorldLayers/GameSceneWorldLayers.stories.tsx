import type { Meta, StoryObj } from '@storybook/react-vite'

import { GameSceneWorldLayers } from './GameSceneWorldLayers.component'
import type { GameSceneController } from '../GameScene/GameScene.type'

const profile = {
  name: 'Tamer',
  experience: 125,
  digitalEnergy: 100,
  codeFragments: 12,
  discoveredPatterns: [],
  seenPages: ['encyclopedia', 'research', 'quests', 'poi', 'dungeon'],
  pointOfInterestCooldowns: {},
  digimonCollectionSort: { method: 'recent', direction: 'descending' },
  speciesCodes: {},
  statistics: {
    totalDigimonsCaught: 1,
    speciesCaught: ['Agumon'],
    fieldsCaught: ["Dragon's Roar"],
    attributesCaught: ['Vaccine'],
    fieldCaptureCounts: { "Dragon's Roar": 1 },
    attributeCaptureCounts: { Vaccine: 1 },
    digitamasHatched: 0,
    digitamasFound: 0,
    digimonsComposed: 0
  },
  dailyStreaks: {
    captures: { lastDate: '2026-12-20', days: 2 },
    accessPoints: { lastDate: '2026-12-20', days: 3 }
  }
}

const rewards = {
  digitalEnergy: 10,
  speciesCode: 1,
  fieldCodes: [{ field: "Dragon's Roar", quantity: 2 }],
  attributeCodes: [{ attribute: 'Vaccine', quantity: 1 }],
  codeFragments: 1,
  patternDiscovered: true,
  experience: 20,
  firstSpeciesBonus: 5,
  dailyBonus: 3,
  noErrorsBonus: 2
}

const controller = {
  activeGameScreen: 'menu',
  profile,
  collection: [],
  digitamas: [],
  selectedDigimon: null,
  previousDigimon: null,
  nextDigimon: null,
  selectedIndex: 0,
  visibleCount: 0,
  handleCloseMenu: () => undefined,
  handleOpenCollection: () => undefined,
  handleOpenInventory: () => undefined,
  handleOpenEncyclopedia: () => undefined,
  handleOpenResearch: () => undefined,
  handleBackToMenu: () => undefined,
  handleOpenFromCollection: () => undefined,
  handleVisibleIdsChange: () => undefined,
  saveDigimonCollectionSort: async () => undefined,
  handleTrain: async () => true,
  handleRename: async () => true,
  returnFromDetails: () => undefined,
  handleDecompose: async () => true,
  handleNavigate: () => undefined,
  markPageSeen: () => undefined,
  renamePlayerName: async () => true,
  notifyGameEvent: () => undefined,
  handleCloseProfile: () => undefined,
  isSavingCapture: false,
  captureFlashVisible: false,
  handleCaptureFlashEnd: () => undefined,
  loadingFinished: true,
  screenTransitionKey: 0,
  completeTransition: () => undefined,
  levelUpLevel: null,
  isMapActive: true,
  dismissLevelUp: () => undefined,
  selectedEncounter: null,
  selectedSpecies: null,
  capturedSpecies: null,
  lastCaptureRewards: rewards,
  captureSaveError: null,
  retryCaptureSave: () => undefined,
  handleCaptureSuccess: () => undefined,
  handleCaptureFlee: async () => true,
  handleCaptureExit: () => undefined,
  handleViewCapturedDigimon: () => undefined,
  handleSuccessReturn: () => undefined,
  selectedPointOfInterest: null,
  selectedDungeon: null,
  markPoiIntroductionSeen: () => undefined,
  markDungeonIntroductionSeen: () => undefined,
  handleCollectPointOfInterestReward: async () => true,
  handleClosePointOfInterest: () => undefined,
  handleCloseDungeon: () => undefined,
  error: null,
  position: { latitude: -30.0346, longitude: -51.2177 },
  playerSessionReady: true,
  mapReady: true,
  pointsOfInterestReady: true,
  gameToasts: [],
  handleJoystickInput: () => undefined,
  retryLocation: () => undefined,
  handleLoadingFinished: () => undefined,
  dismissGameToast: () => undefined,
  handleOpenMenu: () => undefined,
  handleOpenProfile: () => undefined,
  handleOpenQuests: () => undefined
} as unknown as GameSceneController

const meta = {
  title: 'Components/Main/Game/GameSceneWorldLayers',
  component: GameSceneWorldLayers,
  tags: ['autodocs']
} satisfies Meta<typeof GameSceneWorldLayers>

export default meta
type Story = StoryObj<typeof meta>

export const ReadyMap: Story = {
  args: {
    controller
  }
}
