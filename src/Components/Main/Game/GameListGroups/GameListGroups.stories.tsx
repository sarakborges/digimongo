import type { ComponentProps } from 'react'

import { GameListGroups } from './GameListGroups.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/GameListGroups',
  component: GameListGroups,
  tags: ['autodocs']
} satisfies Meta<typeof GameListGroups>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    groups: [
      { label: 'First group', items: ['Alpha', 'Beta'] },
      { label: 'Second group', items: ['Gamma', 'Delta'] }
    ],
    renderItems: (items: readonly unknown[]) => (
      <ul>
        {items.map((item, index) => (
          <li key={index}>{String(item)}</li>
        ))}
      </ul>
    )
  } as unknown as ComponentProps<typeof GameListGroups>
}
