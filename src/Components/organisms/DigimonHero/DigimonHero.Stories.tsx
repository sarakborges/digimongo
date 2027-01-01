import { AGUMON_SPECIES } from '@/GameData/Digimon'

import { DigimonHero } from '@/Components/organisms/DigimonHero/Index'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/organisms/DigimonHero',
  component: DigimonHero,
  tags: ['autodocs']
} satisfies Meta<typeof DigimonHero>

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
