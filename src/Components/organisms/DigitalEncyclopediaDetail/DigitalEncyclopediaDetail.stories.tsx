import type { Meta, StoryObj } from '@storybook/react-vite'

import { DIGIMON_SPECIES } from '@/Constants/Digimon.constants'
import { DigitalEncyclopediaDetail } from '@/Components/organisms/DigitalEncyclopediaDetail'

const meta = {
  title: 'Components/organisms/DigitalEncyclopediaDetail',
  component: DigitalEncyclopediaDetail,
  tags: ['autodocs']
} satisfies Meta<typeof DigitalEncyclopediaDetail>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    species: Object.values(DIGIMON_SPECIES)[0],
    onSelectSpecies: () => undefined
  }
}
