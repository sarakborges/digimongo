import type { ComponentProps } from 'react'

import { GameScreenBottomControl } from './GameScreenBottomControl.component'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { FaXmark } from 'react-icons/fa6'

const meta = {
  title: 'Components/Main/Game/GameScreenBottomControl',
  component: GameScreenBottomControl,
  tags: ['autodocs']
} satisfies Meta<typeof GameScreenBottomControl>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    icon: <FaXmark aria-hidden="true" />,
    ariaLabel: 'Close screen',
    onClick: () => undefined
  } as unknown as ComponentProps<typeof GameScreenBottomControl>
}
