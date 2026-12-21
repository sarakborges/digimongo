import type { ComponentProps } from 'react'

import { PlayerProfileIdentity } from './PlayerProfileIdentity.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/PlayerProfileIdentity/PlayerProfileIdentity',
  component: PlayerProfileIdentity,
  tags: ['autodocs']
} satisfies Meta<typeof PlayerProfileIdentity>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    name: 'Agumon'
  } as unknown as ComponentProps<typeof PlayerProfileIdentity>
}
