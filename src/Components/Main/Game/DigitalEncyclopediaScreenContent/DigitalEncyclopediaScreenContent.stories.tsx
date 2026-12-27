import { DigitalEncyclopediaScreenContent } from './DigitalEncyclopediaScreenContent.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

import { DIGIMON_SPECIES } from '../../../../Constants/Digimon.constants'

const species = Object.values(DIGIMON_SPECIES)[0]

const meta = {
  title: 'Components/Main/Game/DigitalEncyclopediaScreenContent',
  component: DigitalEncyclopediaScreenContent,
  tags: ['autodocs']
} satisfies Meta<typeof DigitalEncyclopediaScreenContent>

export default meta
type Story = StoryObj<typeof meta>

export const SpeciesList: Story = {
  args: {
    allSpeciesList: [species],
    speciesById: { [species.id]: species },
    speciesList: [species],
    sortMethod: 'name',
    searchTerm: '',
    viewFormat: 'table',
    onSearchChange: () => undefined,
    onSelectSpecies: () => undefined
  }
}
