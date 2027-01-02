import { DigimonClassification } from './Index'
import { AGUMON_SPECIES } from '@/GameData/Digimon/Index'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/molecules/DigimonClassification',
  component: DigimonClassification,
  tags: ['autodocs']
} satisfies Meta<typeof DigimonClassification>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    species: AGUMON_SPECIES
  }
}
