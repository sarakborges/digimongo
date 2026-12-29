import { GameListSortScreen } from '@/Components/Main/Game/GameListSortScreen'

import { GameListControls } from './GameListControls.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Game/GameListControls',
  component: GameListControls,
  tags: ['autodocs']
} satisfies Meta<typeof GameListControls>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    format: 'table',
    onFormatChange: () => undefined,
    children: (
      <GameListSortScreen
        sortValue="name"
        sortDirection="ascending"
        sortMenuLabel="Sort items"
        sortOptions={[{ value: 'name', label: 'Name', icon: 'A–Z' }]}
        onSortChange={() => undefined}
      />
    )
  }
}
