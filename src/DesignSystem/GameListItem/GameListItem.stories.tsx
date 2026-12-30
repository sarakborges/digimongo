import type { ComponentProps } from 'react'

import { GameListItem } from './GameListItem.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Design System/GameListItem/GameListItem',
  component: GameListItem,
  tags: ['autodocs']
} satisfies Meta<typeof GameListItem>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    leading: 'Icon',
    content: (
      <>
        <strong data-slot="title">Sample title</strong>
        <span data-slot="description">Sample description</span>
      </>
    ),
    trailing: 'Meta'
  } as unknown as ComponentProps<typeof GameListItem>
}
