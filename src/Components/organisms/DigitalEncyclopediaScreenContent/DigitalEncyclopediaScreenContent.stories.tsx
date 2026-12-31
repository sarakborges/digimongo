import type { Meta, StoryObj } from '@storybook/react-vite'

import { DIGIMON_SPECIES } from '@/Constants/Digimon.constants'
import { DigitalEncyclopediaScreenContent } from '@/Components/organisms/DigitalEncyclopediaScreenContent'

const species = Object.values(DIGIMON_SPECIES)[0]

const meta = {
  title: 'Components/organisms/DigitalEncyclopediaScreenContent',
  component: DigitalEncyclopediaScreenContent,
  tags: ['autodocs']
} satisfies Meta<typeof DigitalEncyclopediaScreenContent>

export default meta
type Story = StoryObj<typeof meta>

export const SpeciesList: Story = {
  args: {
    allSpeciesList: [species],
    sortMethod: 'name',
    viewFormat: 'table',
    onSelectSpecies: () => undefined
  }
}
