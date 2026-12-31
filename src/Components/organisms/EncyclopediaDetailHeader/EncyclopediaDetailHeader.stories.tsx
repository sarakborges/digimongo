import { AGUMON_SPECIES } from '@/GameData/Digimon'

import type { Meta, StoryObj } from '@storybook/react-vite'

import { EncyclopediaDetailHeader } from '@/Components/organisms/EncyclopediaDetailHeader'

const meta = {
  title: 'Components/organisms/EncyclopediaDetailHeader',
  component: EncyclopediaDetailHeader,
  tags: ['autodocs']
} satisfies Meta<typeof EncyclopediaDetailHeader>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    species: AGUMON_SPECIES
  }
}
