import { PlayerAvatarIcon } from './PlayerAvatarIcon.Component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/atoms/PlayerAvatarIcon',
  component: PlayerAvatarIcon,
  tags: ['autodocs']
} satisfies Meta<typeof PlayerAvatarIcon>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
