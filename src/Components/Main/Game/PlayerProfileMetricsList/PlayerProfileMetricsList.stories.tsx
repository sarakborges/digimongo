import type { ComponentProps } from 'react'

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
    codeFragments: 1,
    digitalEnergy: 1,
    discoveredPatternsCount: 1,
    experience: 1,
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
    }
  } as unknown as ComponentProps<typeof PlayerProfileMetricsList>
}
