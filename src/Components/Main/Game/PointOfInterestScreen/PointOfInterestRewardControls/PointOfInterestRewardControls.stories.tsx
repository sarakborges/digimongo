import type { ComponentProps } from 'react'

import { PointOfInterestRewardControls } from './PointOfInterestRewardControls.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title:
    'Components/Main/Game/PointOfInterestScreen/PointOfInterestRewardControls/PointOfInterestRewardControls',
  component: PointOfInterestRewardControls,
  tags: ['autodocs']
} satisfies Meta<typeof PointOfInterestRewardControls>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    isSaving: false,
    saveError: null,
    isAvailable: true,
    cooldownRemainingMs: 1,
    remainingTime: 'Sample value',
    handleCollectReward: async () => undefined,
    handleRetry: async () => undefined
  } as unknown as ComponentProps<typeof PointOfInterestRewardControls>
}
