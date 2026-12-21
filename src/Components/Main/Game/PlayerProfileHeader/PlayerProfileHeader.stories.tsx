import type { ComponentProps } from 'react'

import { PlayerProfileHeader } from './PlayerProfileHeader.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/PlayerProfileHeader/PlayerProfileHeader',
  component: PlayerProfileHeader,
  tags: ['autodocs']
} satisfies Meta<typeof PlayerProfileHeader>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    name: 'Agumon'
  } as unknown as ComponentProps<typeof PlayerProfileHeader>
}
