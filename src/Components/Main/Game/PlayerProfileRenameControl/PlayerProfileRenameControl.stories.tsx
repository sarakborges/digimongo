import type { ComponentProps } from 'react'

import { PlayerProfileRenameControl } from './PlayerProfileRenameControl.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title:
    'Components/Main/Game/PlayerProfileRenameControl/PlayerProfileRenameControl',
  component: PlayerProfileRenameControl,
  tags: ['autodocs']
} satisfies Meta<typeof PlayerProfileRenameControl>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    name: 'Agumon',
    onRename: async () => true
  } as unknown as ComponentProps<typeof PlayerProfileRenameControl>
}
