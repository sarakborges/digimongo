import type { ComponentProps } from 'react'

import { GameListControls } from './GameListControls.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Design System/GameListControls/GameListControls',
  component: GameListControls,
  tags: ['autodocs']
} satisfies Meta<typeof GameListControls>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    format: 'table',
    sortValue: 'Sample value',
    sortDirection: 'ascending',
    sortOptions: [
      { value: 'Sample value', label: 'Sample label', icon: 'Sample content' }
    ],
    sortMenuLabel: 'Sample value',
    viewButtonLabel: 'Sample value',
    sortButtonLabel: 'Sample value',
    onFormatChange: () => undefined,
    onSortChange: () => undefined
  } as unknown as ComponentProps<typeof GameListControls>
}
