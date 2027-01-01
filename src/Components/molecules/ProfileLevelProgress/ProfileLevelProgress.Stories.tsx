import type { Meta, StoryObj } from '@storybook/react-vite'

import { ProfileLevelProgress } from '@/Components/molecules/ProfileLevelProgress/Index'

const meta = {
  title: 'Components/molecules/ProfileLevelProgress',
  component: ProfileLevelProgress,
  tags: ['autodocs']
} satisfies Meta<typeof ProfileLevelProgress>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    experience: 1
  }
}

export const WithoutProgress: Story = {
  args: {
    experience: 1,
    showProgress: false
  }
}
