import type { ComponentProps } from 'react'

import { ProfileStreaks } from './ProfileStreaks.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/molecules/ProfileStreaks/ProfileStreaks',
  component: ProfileStreaks,
  tags: ['autodocs']
} satisfies Meta<typeof ProfileStreaks>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    dailyStreaks: {
      captures: { lastDate: 'Sample value', days: 1 },
      accessPoints: { lastDate: 'Sample value', days: 1 }
    }
  } as unknown as ComponentProps<typeof ProfileStreaks>
}
