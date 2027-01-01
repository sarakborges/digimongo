import type { Meta, StoryObj } from '@storybook/react-vite'

import { ProfileStreaks } from '@/Components/molecules/ProfileStreaks/Index'

const meta = {
  title: 'Components/molecules/ProfileStreaks',
  component: ProfileStreaks,
  tags: ['autodocs']
} satisfies Meta<typeof ProfileStreaks>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    dailyStreaks: {
      captures: { lastDate: '2026-12-31', days: 1 },
      accessPoints: { lastDate: '2026-12-31', days: 1 }
    }
  }
}
