import { AGUMON_SPECIES } from '@/GameData/Digimon'

import { DigimonDetailsHero } from './DigimonDetailsHero.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/DigimonDetailsHero/DigimonDetailsHero',
  component: DigimonDetailsHero,
  tags: ['autodocs']
} satisfies Meta<typeof DigimonDetailsHero>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    displayName: 'Agumon',
    species: AGUMON_SPECIES,
    cp: 125,
    levelProgress: 1
  }
}
