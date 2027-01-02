import type { Meta, StoryObj } from '@storybook/react-vite'

import { UserAvatar } from '@/Components/Atoms/UserAvatar/Index'

const meta = {
  title: 'Components/atoms/UserAvatar',
  component: UserAvatar,
  tags: ['autodocs']
} satisfies Meta<typeof UserAvatar>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Prominent: Story = {
  args: {
    variant: 'prominent'
  }
}
