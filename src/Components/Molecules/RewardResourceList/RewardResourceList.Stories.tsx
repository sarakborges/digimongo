import { RewardResourceList } from './Index'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/molecules/RewardResourceList',
  component: RewardResourceList,
  tags: ['autodocs']
} satisfies Meta<typeof RewardResourceList>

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
