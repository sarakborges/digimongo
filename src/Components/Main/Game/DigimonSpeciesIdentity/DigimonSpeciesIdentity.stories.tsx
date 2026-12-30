import { AGUMON_SPECIES } from '@/GameData/Digimon'

import { DigimonSpeciesIdentity } from './DigimonSpeciesIdentity.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/DigimonSpeciesIdentity/DigimonSpeciesIdentity',
  component: DigimonSpeciesIdentity,
  tags: ['autodocs']
} satisfies Meta<typeof DigimonSpeciesIdentity>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    displayName: 'Agumon',
    species: AGUMON_SPECIES,
    onRequestRename: () => undefined
  }
}
