import type { Meta, StoryObj } from '@storybook/react-vite'

import { DataGrid } from '@/DesignSystem/DataGrid/Index'

const meta = {
  title: 'Design System/DataGrid',
  component: DataGrid,
  tags: ['autodocs']
} satisfies Meta<typeof DataGrid>

export default meta
type Story = StoryObj<typeof meta>

const items = [
  { id: 'agumon', name: 'Agumon', stage: 'Rookie' },
  { id: 'gabumon', name: 'Gabumon', stage: 'Rookie' },
  { id: 'patamon', name: 'Patamon', stage: 'Rookie' }
]

export const Default: Story = {
  render: () => (
    <DataGrid
      items={items}
      getKey={(item) => item.id}
      renderItem={(item) => (
        <div>
          <strong>{item.name}</strong>
          <span>{item.stage}</span>
        </div>
      )}
    />
  )
}
