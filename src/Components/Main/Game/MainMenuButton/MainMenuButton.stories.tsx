import type { ComponentProps } from 'react'

import { MainMenuButton } from './MainMenuButton.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/MainMenuButton/MainMenuButton',
  component: MainMenuButton,
  tags: ['autodocs']
} satisfies Meta<typeof MainMenuButton>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    onClick: () => undefined
  } as unknown as ComponentProps<typeof MainMenuButton>
}
