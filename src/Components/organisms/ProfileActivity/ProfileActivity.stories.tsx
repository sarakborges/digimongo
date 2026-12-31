import type { ComponentProps } from 'react'

import { ProfileActivity } from './ProfileActivity.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/organisms/ProfileActivity/ProfileActivity',
  component: ProfileActivity,
  tags: ['autodocs']
} satisfies Meta<typeof ProfileActivity>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {} as ComponentProps<typeof ProfileActivity>
}
