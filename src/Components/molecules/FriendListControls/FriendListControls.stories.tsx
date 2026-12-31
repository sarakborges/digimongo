import { FriendListControls } from './FriendListControls.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/molecules/FriendListControls',
  component: FriendListControls,
  tags: ['autodocs']
} satisfies Meta<typeof FriendListControls>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    searchTerm: '',
    onSearchChange: () => undefined
  }
}
