import { DigitalEncyclopediaSpeciesList } from './Index'
import type { Meta, StoryObj } from '@storybook/react-vite'

import { DIGIMON_SPECIES } from '@/Constants/Digimon.Constants'

const meta = {
  title: 'Components/organisms/DigitalEncyclopediaSpeciesList',
  component: DigitalEncyclopediaSpeciesList,
  tags: ['autodocs']
} satisfies Meta<typeof DigitalEncyclopediaSpeciesList>

export default meta
type Story = StoryObj<typeof meta>

export const SpeciesList: Story = {
  args: {
    allSpeciesList: Object.values(DIGIMON_SPECIES).slice(0, 12)
  }
}
