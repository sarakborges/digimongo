import { GameMenuLayer } from './GameMenuLayer.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/GameMenuLayer',
  component: GameMenuLayer,
  tags: ['autodocs']
} satisfies Meta<typeof GameMenuLayer>

export default meta
type Story = StoryObj<typeof meta>

export const MainMenu: Story = {
  args: {
    screen: 'menu',
    onCloseMenu: () => undefined,
    onLogout: () => undefined,
    onOpenDigimons: () => undefined,
    onOpenInventory: () => undefined,
    onOpenEncyclopedia: () => undefined,
    onOpenResearch: () => undefined,
    notifyGameEvent: () => undefined,
    onCloseProfile: () => undefined,
    onBackToMenu: () => undefined
  }
}
