import { GameListControls } from './GameListControls.component'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { FaArrowDownAZ, FaClock } from 'react-icons/fa6'

const meta = {
  title: 'Components/Main/Game/GameListControls/GameListControls',
  component: GameListControls,
  tags: ['autodocs']
} satisfies Meta<typeof GameListControls>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    format: 'table',
    sortValue: 'recent',
    sortDirection: 'ascending',
    sortOptions: [
      {
        value: 'recent',
        label: 'Recent',
        icon: <FaClock aria-hidden="true" />
      }
    ],
    sortMenuLabel: 'Sort options',
    viewButtonLabel: 'Switch to list view',
    sortButtonLabel: 'Sort by recent, ascending',
    onFormatChange: () => undefined,
    onSortChange: () => undefined
  }
}

export const SortOnly: Story = {
  args: {
    sortValue: 'name',
    sortDirection: 'ascending',
    sortOptions: [
      {
        value: 'name',
        label: 'Name',
        icon: <FaArrowDownAZ aria-hidden="true" />
      }
    ],
    sortMenuLabel: 'Sort options',
    sortButtonLabel: 'Sort by name, ascending',
    onSortChange: () => undefined
  }
}
