import { DataGridEntry } from '@/DesignSystem/DataGridEntry/Index'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Design System/DataGridEntry',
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
  }
}

export const ReadOnly: Story = {
  args: {
    visual: 'Icon',
    title: 'Agumon',
    meta: 'Rookie'
  }
}
