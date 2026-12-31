import { FriendSortButton } from './FriendSortButton.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/atoms/FriendSortButton',
  component: FriendSortButton,
  tags: ['autodocs']
} satisfies Meta<typeof FriendSortButton>

export default meta
type Story = StoryObj<typeof meta>

export const ByName: Story = {
  args: {
    sortMethod: 'name',
    sortDirection: 'ascending',
    onSortChange: () => undefined
  }
}

export const ByFriendCode: Story = {
  args: {
    sortMethod: 'friendCode',
    sortDirection: 'descending',
    onSortChange: () => undefined
  }
}
