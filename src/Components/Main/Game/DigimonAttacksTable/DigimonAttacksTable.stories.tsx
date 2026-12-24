import { DigimonAttacksTable } from './DigimonAttacksTable.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/DigimonAttacksTable/DigimonAttacksTable',
  component: DigimonAttacksTable,
  tags: ['autodocs']
} satisfies Meta<typeof DigimonAttacksTable>

export default meta
type Story = StoryObj<typeof meta>

const attackRows = [
  {
    id: 'baby-flame',
    name: 'Baby Flame',
    element: 'Fire',
    damage: '24',
    cooldown: '3s',
    ariaLabel: 'Baby Flame, Fire, 24 damage, 3 second cooldown'
  },
  {
    id: 'sharp-claws',
    name: 'Sharp Claws',
    element: 'Physical',
    damage: '18',
    cooldown: '2s',
    ariaLabel: 'Sharp Claws, Physical, 18 damage, 2 second cooldown'
  }
]

export const Details: Story = {
  args: {
    ariaLabel: 'Digimon attacks',
    rows: attackRows,
    variant: 'details'
  }
}

export const Reference: Story = {
  args: {
    ariaLabel: 'Digimon reference attacks',
    title: 'Attacks',
    rows: attackRows,
    variant: 'reference',
    scrollable: true
  }
}
