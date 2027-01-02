import { DigitalEncyclopediaContent } from './Index'
import type { Meta, StoryObj } from '@storybook/react-vite'

import { DIGIMON_SPECIES } from '@/Constants/Digimon.Constants'

const species = Object.values(DIGIMON_SPECIES)[0]

const meta = {
  title: 'Components/organisms/DigitalEncyclopediaContent',
  component: DigitalEncyclopediaContent,
  tags: ['autodocs']
} satisfies Meta<typeof DigitalEncyclopediaContent>

export default meta
type Story = StoryObj<typeof meta>

export const SpeciesList: Story = {
  args: {
    allSpeciesList: [species]
  }
}
