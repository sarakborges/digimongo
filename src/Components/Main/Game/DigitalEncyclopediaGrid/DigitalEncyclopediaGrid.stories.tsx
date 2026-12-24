import { AGUMON_SPECIES } from '../../../../GameData/Digimon/Agumon.digimon'
import { DigitalEncyclopediaGrid } from './DigitalEncyclopediaGrid.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/DigitalEncyclopediaGrid/DigitalEncyclopediaGrid',
  component: DigitalEncyclopediaGrid,
  tags: ['autodocs']
} satisfies Meta<typeof DigitalEncyclopediaGrid>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    speciesList: [AGUMON_SPECIES],
    onSelectSpecies: () => undefined
  }
}
