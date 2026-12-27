import type { ComponentProps } from 'react'

import { GameViewport } from '@/Components/Global/GameViewport/GameViewport.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Global/GameViewport/GameViewport',
  component: GameViewport,
  tags: ['autodocs']
} satisfies Meta<typeof GameViewport>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    children: 'Sample content'
  } as unknown as ComponentProps<typeof GameViewport>
}
