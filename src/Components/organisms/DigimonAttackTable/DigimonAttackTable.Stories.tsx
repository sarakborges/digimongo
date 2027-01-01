import { DigimonAttackTable } from '@/Components/organisms/DigimonAttackTable/Index'
import type { Meta, StoryObj } from '@storybook/react-vite'

const rows = [
  {
    id: 'pepper-breath',
    name: 'Pepper Breath',
    element: 'Fire',
    damage: '65',
    cooldown: '2.5 s',
    ariaLabel: 'Pepper Breath, Fire, 65 damage, 2.5 seconds cooldown'
  },
  {
    id: 'blue-blast',
    name: 'Blue Blast',
    element: 'Water',
    damage: '45',
    cooldown: '1.8 s',
    ariaLabel: 'Blue Blast, Water, 45 damage, 1.8 seconds cooldown'
  }
]

const meta = {
  title: 'Components/organisms/DigimonAttackTable',
  component: DigimonAttackTable,
  tags: ['autodocs']
} satisfies Meta<typeof DigimonAttackTable>

export default meta
type Story = StoryObj<typeof meta>

export const WithTitle: Story = {
  args: {
    rows,
    ariaLabel: 'Reference attacks',
    title: 'Reference attacks'
  }
}

export const WithoutTitle: Story = {
  args: {
    rows,
    ariaLabel: 'Attack statistics'
  }
}
