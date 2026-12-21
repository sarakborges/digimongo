import type { Meta, StoryObj } from '@storybook/react-vite'

import type { GameSceneController } from '../GameScene/GameScene.type'
import { GameSceneScreenLayers } from './GameSceneScreenLayers.component'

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

const controller = new Proxy(
  {
    activeGameScreen: 'menu',
    profile,
    collection: [],
    digitamas: [],
    selectedDigimon: null,
    previousDigimon: null,
    nextDigimon: null,
    selectedIndex: 0,
    visibleCount: 0,
    captureFlashVisible: false,
    loadingFinished: true,
    isSavingCapture: false,
    screenTransitionKey: 0,
    levelUpLevel: null,
    isMapActive: true,
    selectedEncounter: null,
    selectedSpecies: null,
    capturedSpecies: null,
    lastCaptureRewards: rewards,
    captureSaveError: null,
    selectedPointOfInterest: null,
    selectedDungeon: null,
    error: null,
    position: { latitude: -30.0346, longitude: -51.2177 },
    playerSessionReady: true,
    mapReady: true,
    pointsOfInterestReady: true,
    gameToasts: []
  },
  {
    get(target, property) {
      return Reflect.has(target, property)
        ? Reflect.get(target, property)
        : () => undefined
    }
  }
) as unknown as GameSceneController

const meta = {
  title: 'Components/Main/Game/GameSceneScreenLayers',
  component: GameSceneScreenLayers,
  tags: ['autodocs']
} satisfies Meta<typeof GameSceneScreenLayers>

export default meta
type Story = StoryObj<typeof meta>

export const MainMenu: Story = {
  args: {
    controller,
    onLogout: () => undefined
  }
}
