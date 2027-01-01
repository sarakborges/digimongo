import type { Meta, StoryObj } from '@storybook/react-vite'

import { PointOfInterestRewardControls } from '@/Components/molecules/PointOfInterestRewardControls/Index'

const meta = {
  title: 'Components/molecules/PointOfInterestRewardControls',
  component: PointOfInterestRewardControls,
  tags: ['autodocs']
} satisfies Meta<typeof PointOfInterestRewardControls>

export default meta
type Story = StoryObj<typeof meta>

export const Available: Story = {
  args: {
    isSaving: false,
    saveError: null,
    isAvailable: true,
    cooldownRemainingMs: 0,
    handleCollectReward: async () => undefined
  }
}

export const CoolingDown: Story = {
  args: {
    isSaving: false,
    saveError: null,
    isAvailable: false,
    cooldownRemainingMs: 60000,
    handleCollectReward: async () => undefined
  }
}

export const Saving: Story = {
  args: {
    isSaving: true,
    saveError: null,
    isAvailable: false,
    cooldownRemainingMs: 0,
    handleCollectReward: async () => undefined
  }
}
