import type { ComponentProps } from 'react'

import { ProfileLevelProgress } from './ProfileLevelProgress.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title:
    'Components/Main/Game/ProfileLevelProgress/ProfileLevelProgress',
  component: ProfileLevelProgress,
  tags: ['autodocs']
} satisfies Meta<typeof ProfileLevelProgress>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    experience: 1
  } as unknown as ComponentProps<typeof ProfileLevelProgress>
}
