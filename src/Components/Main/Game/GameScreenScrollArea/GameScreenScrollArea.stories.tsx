import type { ComponentProps } from 'react'

import { GameScreenScrollArea } from './GameScreenScrollArea.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/GameScreenScrollArea/GameScreenScrollArea',
  component: GameScreenScrollArea,
  tags: ['autodocs']
} satisfies Meta<typeof GameScreenScrollArea>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    children: 'Sample content'
  } as unknown as ComponentProps<typeof GameScreenScrollArea>
}
