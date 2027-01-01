import type { Meta, StoryObj } from '@storybook/react-vite'

import { ProfileActivity } from '@/Components/organisms/ProfileActivity/Index'

const meta = {
  title: 'Components/organisms/ProfileActivity',
  component: ProfileActivity,
  tags: ['autodocs']
} satisfies Meta<typeof ProfileActivity>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
