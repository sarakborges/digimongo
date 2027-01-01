import { DataGrid } from './Index'
import type { Meta, StoryObj } from '@storybook/react-vite'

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
  args: {
    items,
    getKey: (item) => String((item as { id: string }).id),
    renderItem: (item) => {
      const digimon = item as (typeof items)[number]

      return (
        <div>
          <strong>{digimon.name}</strong>
          <span>{digimon.stage}</span>
        </div>
      )
    }
  }
}
