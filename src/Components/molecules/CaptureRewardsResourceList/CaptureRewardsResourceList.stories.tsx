import type { ComponentProps } from 'react'

import type { Meta, StoryObj } from '@storybook/react-vite'

import { CaptureRewardsResourceList } from '@/Components/molecules/CaptureRewardsResourceList/CaptureRewardsResourceList.component'

const meta = {
  title:
    'Components/molecules/CaptureRewardsResourceList/CaptureRewardsResourceList',
  component: CaptureRewardsResourceList,
  tags: ['autodocs']
} satisfies Meta<typeof CaptureRewardsResourceList>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    entries: [{ label: 'Sample label', value: 'Sample value' }]
  } as unknown as ComponentProps<typeof CaptureRewardsResourceList>
}
