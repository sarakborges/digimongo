import type { Meta, StoryObj } from '@storybook/react-vite'

import { DIGIMON_SPECIES } from '@/Constants/Digimon.constants'
import { DigitalEncyclopediaDetailFacts } from '@/Components/molecules/DigitalEncyclopediaDetailFacts/Index'

const meta = {
  title: 'Components/molecules/DigitalEncyclopediaDetailFacts',
  component: DigitalEncyclopediaDetailFacts,
  tags: ['autodocs']
} satisfies Meta<typeof DigitalEncyclopediaDetailFacts>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    species: Object.values(DIGIMON_SPECIES)[0]
  }
}
