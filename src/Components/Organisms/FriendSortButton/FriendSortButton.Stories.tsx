import { FriendSortButton } from './Index'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/organisms/FriendSortButton',
  component: FriendSortButton,
  tags: ['autodocs']
} satisfies Meta<typeof FriendSortButton>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
