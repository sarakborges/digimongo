import { AGUMON_SPECIES } from '../../../../GameData/Digimon/Agumon.digimon'
import { DigitalEncyclopediaEntry } from './DigitalEncyclopediaEntry.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title:
    'Components/Main/Game/DigitalEncyclopediaEntry/DigitalEncyclopediaEntry',
  component: DigitalEncyclopediaEntry,
  tags: ['autodocs']
} satisfies Meta<typeof DigitalEncyclopediaEntry>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    species: AGUMON_SPECIES,
    onSelect: () => undefined
  }
}
