import type { Meta, StoryObj } from '@storybook/react-vite'

import { ProfileOverview } from '@/Components/organisms/ProfileOverview/Index'

const meta = {
  title: 'Components/organisms/ProfileOverview',
  component: ProfileOverview,
  tags: ['autodocs']
} satisfies Meta<typeof ProfileOverview>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
