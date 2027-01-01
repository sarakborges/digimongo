import type { Meta, StoryObj } from '@storybook/react-vite'

import { ProfileRenameControl } from '@/Components/molecules/ProfileRenameControl/Index'

const meta = {
  title: 'Components/molecules/ProfileRenameControl',
  component: ProfileRenameControl,
  tags: ['autodocs']
} satisfies Meta<typeof ProfileRenameControl>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    name: 'Agumon',
    onRename: async () => true
  }
}
