import { PlayerProfileMetricsList } from './PlayerProfileMetricsList.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title:
    'Components/Main/Game/PlayerProfileMetricsList/PlayerProfileMetricsList',
  component: PlayerProfileMetricsList,
  tags: ['autodocs']
} satisfies Meta<typeof PlayerProfileMetricsList>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    profile: {
      name: 'Player One',
      experience: 2450,
      digitalEnergy: 320,
      availableGifts: 2,
      speciesCodes: {},
      codeFragments: 14,
      discoveredPatterns: ['agumon', 'gabumon'],
      statistics: {
        totalDigimonsCaught: 24,
        speciesCaught: ['agumon', 'gabumon'],
        fieldsCaught: ['DR', 'NSP'],
        attributesCaught: ['Data', 'Vaccine'],
        fieldCaptureCounts: { DR: 12, NSP: 12 },
        attributeCaptureCounts: { Data: 14, Vaccine: 10 },
        digitamasHatched: 8,
        digitamasFound: 12,
        digimonsComposed: 3
      },
      seenPages: []
    }
  }
}
