import type { Meta, StoryObj } from '@storybook/react-vite'

import { CaptureRewardsResourceList } from '@/Components/molecules/CaptureRewardsResourceList/Index'

const meta = {
  title: 'Components/molecules/CaptureRewardsResourceList',
  component: CaptureRewardsResourceList,
  tags: ['autodocs']
} satisfies Meta<typeof CaptureRewardsResourceList>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    entries: [{ label: 'Digital energy', value: '100' }]
  }
}

export const Compact: Story = {
  args: {
    density: 'compact',
    entries: [{ label: 'Experience earned', value: '1,250 EXP' }]
  }
}

export const WithPattern: Story = {
  args: {
    patternName: 'Agumon evolution',
    entries: [{ label: 'Species code', value: '2' }]
  }
}
