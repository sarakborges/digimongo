import { MainMenuScreenOptions } from './MainMenuScreenOptions.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/MainMenuScreenOptions',
  component: MainMenuScreenOptions,
  tags: ['autodocs']
} satisfies Meta<typeof MainMenuScreenOptions>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    onOpenDigimons: () => undefined,
    onOpenInventory: () => undefined,
    onOpenEncyclopedia: () => undefined,
    onOpenResearch: () => undefined,
    onOpenLogout: () => undefined
  }
}
