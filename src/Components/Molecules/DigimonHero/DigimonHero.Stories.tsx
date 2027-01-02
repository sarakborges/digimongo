import { DigimonHero } from './Index'
import { AGUMON_SPECIES } from '@/GameData/Digimon/Index'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/molecules/DigimonHero',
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
    visualProgress: 1
  }
}
