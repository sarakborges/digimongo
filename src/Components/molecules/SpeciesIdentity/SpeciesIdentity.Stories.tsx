import { AGUMON_SPECIES } from '@/GameData/Digimon'

import { SpeciesIdentity } from '@/Components/molecules/SpeciesIdentity/Index'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/molecules/SpeciesIdentity',
  component: SpeciesIdentity,
  tags: ['autodocs']
} satisfies Meta<typeof SpeciesIdentity>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    displayName: 'Agumon',
    species: AGUMON_SPECIES,
    onRequestRename: () => undefined
  }
}
