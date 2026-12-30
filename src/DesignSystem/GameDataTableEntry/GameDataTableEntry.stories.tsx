import type { ComponentProps } from 'react'

import { GameDataTableEntry } from './GameDataTableEntry.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Design System/GameDataTableEntry/GameDataTableEntry',
  component: GameDataTableEntry,
  tags: ['autodocs']
} satisfies Meta<typeof GameDataTableEntry>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    visual: 'Icon',
    title: 'Agumon',
    meta: 'Rookie',
    onClick: () => undefined
  } as unknown as ComponentProps<typeof GameDataTableEntry>
}
