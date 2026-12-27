import type { ComponentProps } from 'react'

import type { Meta, StoryObj } from '@storybook/react-vite'

import { GameListItem } from '@/DesignSystem/GameListItem/GameListItem.component'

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
    title: 'Sample title',
    description: 'Sample description',
    trailing: 'Meta'
  } as unknown as ComponentProps<typeof GameListItem>
}
