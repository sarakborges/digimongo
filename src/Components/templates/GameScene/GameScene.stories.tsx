import { GameScene } from './GameScene.component'
import type { GameSceneController } from './GameScene.type'
import type { Meta, StoryObj } from '@storybook/react-vite'

const controller = {
  location: {
    position: null,
    error: null,
    retryLocation: () => undefined
  },
  cloudSession: {
    isReady: false,
    hasError: true,
    initialWorldSnapshot: null
  },
  player: {
    profile: {
      profile: null,
      saveProfile: async () => true,
      renamePlayerName: async () => true
    }
  },
  world: {
    map: {
      mapContainerRef: { current: null },
      mapReady: false,
      pointsOfInterestReady: false
    }
  },
  loadingFinished: false,
  handleLoadingFinished: () => undefined,
  isMapActive: false
} as unknown as GameSceneController

const meta = {
  title: 'Components/templates/GameScene/GameScene',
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
