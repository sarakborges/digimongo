import type { ComponentProps } from 'react'

import type { Meta, StoryObj } from '@storybook/react-vite'

import { DataGrid } from '@/DesignSystem/DataGrid'

const meta = {
  title: 'Design System/DataGrid/DataGrid',
  component: DataGrid,
  tags: ['autodocs']
} satisfies Meta<typeof DataGrid>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    items: [{}],
    getKey: () => undefined,
    renderItem: 'Sample content'
  } as unknown as ComponentProps<typeof DataGrid>
}
