import { DigimonPortrait } from './Index'
import { AGUMON_SPECIES } from '@/GameData/Digimon/Index'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/molecules/DigimonPortrait',
  component: DigimonPortrait,
  tags: ['autodocs']
} satisfies Meta<typeof DigimonPortrait>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    image: AGUMON_SPECIES.image,
    alt: AGUMON_SPECIES.name
  }
}

export const WithProgress: Story = {
  args: {
    image: AGUMON_SPECIES.image,
    alt: AGUMON_SPECIES.name,
    progress: 68
  }
}
