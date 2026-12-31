import type { Meta, StoryObj } from '@storybook/react-vite'

import { DIGIMON_SPECIES } from '@/Constants/Digimon.constants'
import { DigitalEncyclopediaList } from '@/Components/organisms/DigitalEncyclopediaList'

const meta = {
  title: 'Components/organisms/DigitalEncyclopediaList',
  component: DigitalEncyclopediaList,
  tags: ['autodocs']
} satisfies Meta<typeof DigitalEncyclopediaList>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    allSpeciesList: Object.values(DIGIMON_SPECIES),
    sortMethod: 'name',
    viewFormat: 'table',
    onSelectSpecies: () => undefined
  }
}
