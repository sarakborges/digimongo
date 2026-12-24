import { PlayerProfileMeTab } from './PlayerProfileMeTab.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/PlayerProfileMeTab/PlayerProfileMeTab',
  component: PlayerProfileMeTab,
  tags: ['autodocs']
} satisfies Meta<typeof PlayerProfileMeTab>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    name: 'Agumon',
    experience: 120,
    digitalEnergy: 35,
    codeFragments: 12,
    discoveredPatternsCount: 3,
    statistics: {
      totalDigimonsCaught: 12,
      speciesCaught: ['Agumon', 'Gabumon'],
      fieldsCaught: ['Nature Spirits'],
      attributesCaught: ['Vaccine', 'Data'],
      fieldCaptureCounts: { 'Nature Spirits': 2 },
      attributeCaptureCounts: { Vaccine: 8, Data: 4 },
      digitamasHatched: 2,
      digitamasFound: 3,
      digimonsComposed: 1
    },
    dailyStreaks: {
      captures: { lastDate: '2026-12-24', days: 2 },
      accessPoints: { lastDate: '2026-12-24', days: 3 }
    },
    onRenamePlayerName: async () => true
  }
}
