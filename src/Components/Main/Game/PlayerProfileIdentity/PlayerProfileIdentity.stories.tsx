import { PlayerProfileIdentity } from './PlayerProfileIdentity.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/PlayerProfileIdentity/PlayerProfileIdentity',
  component: PlayerProfileIdentity,
  tags: ['autodocs']
} satisfies Meta<typeof PlayerProfileIdentity>

export default meta
type Story = StoryObj<typeof meta>

export const Editable: Story = {
  args: {
    name: 'Agumon',
    onRename: async () => true
  }
}

export const ReadOnly: Story = {
  args: {
    name: 'Agumon',
    readOnly: true
  }
}
