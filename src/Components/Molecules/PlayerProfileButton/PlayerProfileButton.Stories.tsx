import { PlayerProfileButton } from './Index'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/molecules/PlayerProfileButton',
  component: PlayerProfileButton,
  tags: ['autodocs']
} satisfies Meta<typeof PlayerProfileButton>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    onClick: () => undefined
  }
}
