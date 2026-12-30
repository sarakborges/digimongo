import type { GameSceneScreenLayersProps } from '@/Components/Main/Game/GameSceneScreenLayers/GameSceneScreenLayers.type'

import { GameSceneScreenLayers } from './GameSceneScreenLayers.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const navigation = new Proxy(
  {
    activeGameScreen: 'menu',
    screenTransitionKey: 0
  },
  {
    get(target, property) {
      return Reflect.has(target, property)
        ? Reflect.get(target, property)
        : () => undefined
    }
  }
)

const collection = new Proxy(
  {},
  {
    get: () => () => undefined
  }
)

const capture = new Proxy(
  {
    captureFlashVisible: false,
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
  navigation,
  collection,
  notifications: {
    levelUpLevel: null,
    dismissLevelUp: () => undefined,
    notifyGameEvent: () => undefined
  },
  capture,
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
