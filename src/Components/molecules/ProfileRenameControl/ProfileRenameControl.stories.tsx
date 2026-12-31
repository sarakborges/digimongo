import type { ComponentProps } from 'react'

import { ProfileRenameControl } from './ProfileRenameControl.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title:
    'Components/molecules/ProfileRenameControl/ProfileRenameControl',
  component: ProfileRenameControl,
  tags: ['autodocs']
} satisfies Meta<typeof ProfileRenameControl>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    name: 'Agumon',
    onRename: async () => true
  } as unknown as ComponentProps<typeof ProfileRenameControl>
}
