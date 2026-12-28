import type { ComponentProps } from 'react'

import { PlayerProfileScreenTabs } from './PlayerProfileScreenTabs.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/PlayerProfileScreenTabs/PlayerProfileScreenTabs',
  component: PlayerProfileScreenTabs,
  tags: ['autodocs']
} satisfies Meta<typeof PlayerProfileScreenTabs>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    notifyGameEvent: () => undefined,
    selectedFriend: null,
    onSelectFriend: () => undefined,
    friendSortMethod: 'name',
    friendSortDirection: 'ascending',
    onSortControlVisibilityChange: () => undefined
  } as ComponentProps<typeof PlayerProfileScreenTabs>
}
