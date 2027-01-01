import { DigimonEvolutionCard } from './Index'
import { KOROMON_SPECIES } from '@/GameData/Digimon/Index'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/organisms/DigimonEvolutionCard',
  component: DigimonEvolutionCard,
  tags: ['autodocs']
} satisfies Meta<typeof DigimonEvolutionCard>

export default meta
type Story = StoryObj<typeof meta>

export const Koromon: Story = {
  args: {
    species: KOROMON_SPECIES,
    onSelectSpecies: () => undefined
  }
}
