import { ProfileOverview } from './Index'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/organisms/ProfileOverview',
  component: ProfileOverview,
  tags: ['autodocs']
} satisfies Meta<typeof ProfileOverview>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
