import type { ComponentProps } from 'react'

import type { Meta, StoryObj } from '@storybook/react-vite'

import { DataGridEntry } from '@/DesignSystem/DataGridEntry'

const meta = {
  title: 'Design System/DataGridEntry/DataGridEntry',
  component: DataGridEntry,
  tags: ['autodocs']
} satisfies Meta<typeof DataGridEntry>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    visual: 'Icon',
    title: 'Agumon',
    meta: 'Rookie',
    onClick: () => undefined
  } as unknown as ComponentProps<typeof DataGridEntry>
}
