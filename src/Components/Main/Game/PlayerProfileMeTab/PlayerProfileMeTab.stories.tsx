import type { ComponentProps } from 'react'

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
    experience: 1,
    digitalEnergy: 1,
    codeFragments: 1,
    discoveredPatternsCount: 1,
    statistics: {
      totalDigimonsCaught: 1,
      speciesCaught: ['Sample value'],
      fieldsCaught: ['Sample value'],
      attributesCaught: ['Data'],
      fieldCaptureCounts: {},
      attributeCaptureCounts: {},
      digitamasHatched: 1,
      digitamasFound: 1,
      digimonsComposed: 1
    },
    dailyStreaks: {
      captures: { lastDate: 'Sample value', days: 1 },
      accessPoints: { lastDate: 'Sample value', days: 1 }
    },
    onRenamePlayerName: async () => true
  } as unknown as ComponentProps<typeof PlayerProfileMeTab>
}
