import type { Meta, StoryObj } from '@storybook/react-vite'

import { ProfileTabs } from '@/Components/organisms/ProfileTabs'

const meta = {
  title: 'Components/organisms/ProfileTabs',
  component: ProfileTabs,
  tags: ['autodocs']
} satisfies Meta<typeof ProfileTabs>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    selectedFriend: null,
    onSelectFriend: () => undefined,
    friendSortMethod: 'name',
    friendSortDirection: 'ascending',
    onSortControlVisibilityChange: () => undefined
  }
}
