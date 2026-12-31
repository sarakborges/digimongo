import type { ComponentProps } from 'react'

import type { Meta, StoryObj } from '@storybook/react-vite'

import { GameViewport } from '@/Components/templates/GameViewport/GameViewport.component'

const meta = {
  title: 'Components/templates/GameViewport/GameViewport',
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
