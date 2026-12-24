import { AGUMON_SPECIES } from '../../../../GameData/Digimon/Agumon.digimon'
import { DigimonCollectionList } from './DigimonCollectionList.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/DigimonCollectionList/DigimonCollectionList',
  component: DigimonCollectionList,
  tags: ['autodocs']
} satisfies Meta<typeof DigimonCollectionList>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    digimons: [
      {
        id: 'sample-id',
        speciesId: AGUMON_SPECIES.id,
        name: AGUMON_SPECIES.name,
        capturedAt: Date.parse('2026-01-01T12:00:00.000Z')
      }
    ],
    speciesById: { [AGUMON_SPECIES.id]: AGUMON_SPECIES },
    onSelect: () => undefined
  }
}
