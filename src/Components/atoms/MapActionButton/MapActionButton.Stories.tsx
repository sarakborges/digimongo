import type { Meta, StoryObj } from '@storybook/react-vite'
import { FaExclamation } from 'react-icons/fa'
import { FaBars } from 'react-icons/fa6'

import { MapActionButton } from '@/Components/atoms/MapActionButton/Index'

const meta = {
  title: 'Components/atoms/MapActionButton',
  component: MapActionButton,
  tags: ['autodocs']
} satisfies Meta<typeof MapActionButton>

export default meta
type Story = StoryObj<typeof meta>

export const MainMenu: Story = {
  args: {
    icon: <FaBars aria-hidden="true" />,
    label: 'Open main menu',
    position: 'center',
    onClick: () => undefined
  }
}

export const Quests: Story = {
  args: {
    icon: <FaExclamation aria-hidden="true" />,
    label: 'Open quests',
    position: 'right',
    onClick: () => undefined,
    stopPropagation: true
  }
}
