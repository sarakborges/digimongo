import { DIGIMON_ATTACKS } from '../../../../GameData/Attacks'
import { DigimonDetailsAttacks } from './DigimonDetailsAttacks.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/DigimonDetailsAttacks/DigimonDetailsAttacks',
  component: DigimonDetailsAttacks,
  tags: ['autodocs']
} satisfies Meta<typeof DigimonDetailsAttacks>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    attacks: [
      { label: 'Fast attack', attack: DIGIMON_ATTACKS['charge'] },
      { label: 'Charged attack', attack: DIGIMON_ATTACKS['summon'] },
      { label: 'Additional attack' }
    ]
  }
}
