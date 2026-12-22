import type { ComponentProps } from 'react'

import { PlayerProfileScreenTabs } from './PlayerProfileScreenTabs.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/PlayerProfileScreenTabs/PlayerProfileScreenTabs',
  component: PlayerProfileScreenTabs,
  tags: ['autodocs']
} satisfies Meta<typeof PlayerProfileScreenTabs>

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
    onRenamePlayerName: async () => true,
    notifyGameEvent: () => undefined,
    selectedFriend: {
      id: 'sample-id',
      friendshipId: 'Sample value',
      name: 'Agumon',
      friendCode: '123456789012',
      pendingGiftReceivedAt: null,
      pendingGiftSentAt: null
    },
    onSelectFriend: () => undefined,
    friendSortDirection: 'ascending',
    onSortControlVisibilityChange: () => undefined
  } as unknown as ComponentProps<typeof PlayerProfileScreenTabs>
}
