import type { ComponentProps } from 'react'

import { FaXmark } from 'react-icons/fa6'
import { GameScreenBottomControl } from './GameScreenBottomControl.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title:
    'Components/Main/Game/GameScreenBottomControl/GameScreenBottomControl',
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
