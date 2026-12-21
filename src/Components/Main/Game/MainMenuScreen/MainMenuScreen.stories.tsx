import type { ComponentProps } from 'react'

import { MainMenuScreen } from './MainMenuScreen.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/MainMenuScreen/MainMenuScreen',
  component: MainMenuScreen,
  tags: ['autodocs']
} satisfies Meta<typeof MainMenuScreen>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    onClose: () => undefined,
    onLogout: () => undefined,
    onOpenDigimons: () => undefined,
    onOpenInventory: () => undefined,
    onOpenEncyclopedia: () => undefined,
    onOpenResearch: () => undefined
  } as unknown as ComponentProps<typeof MainMenuScreen>
}
