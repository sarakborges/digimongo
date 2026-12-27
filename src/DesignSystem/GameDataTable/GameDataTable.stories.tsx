import type { ComponentProps } from 'react'

import type { Meta, StoryObj } from '@storybook/react-vite'

import { GameDataTable } from '@/DesignSystem/GameDataTable/GameDataTable.component'

const meta = {
  title: 'Design System/GameDataTable/GameDataTable',
  component: GameDataTable,
  tags: ['autodocs']
} satisfies Meta<typeof GameDataTable>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    items: [{}],
    getKey: () => undefined,
    renderItem: 'Sample content'
  } as unknown as ComponentProps<typeof GameDataTable>
}
