import { GameIconButton } from './GameIconButton.component'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { FaBars, FaXmark } from 'react-icons/fa6'
import { FaExclamation } from 'react-icons/fa'

const meta = {
  title: 'Components/Main/Game/GameIconButton/GameIconButton',
  component: GameIconButton,
  tags: ['autodocs']
} satisfies Meta<typeof GameIconButton>

export default meta
type Story = StoryObj<typeof meta>

export const MainMenu: Story = {
  args: {
    icon: <FaBars aria-hidden="true" />,
    ariaLabel: 'Open main menu',
    placement: 'main-menu',
    onClick: () => undefined
  }
}

export const Quests: Story = {
  args: {
    icon: <FaExclamation aria-hidden="true" />,
    ariaLabel: 'Open quests',
    placement: 'quests',
    stopPropagation: true,
    onClick: () => undefined
  }
}

export const Inline: Story = {
  args: {
    icon: <FaXmark aria-hidden="true" />,
    ariaLabel: 'Close screen',
    placement: 'inline',
    onClick: () => undefined
  }
}
