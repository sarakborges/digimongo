import { PlayerAvatarIcon } from './PlayerAvatarIcon.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/PlayerAvatarIcon',
  component: PlayerAvatarIcon,
  tags: ['autodocs']
} satisfies Meta<typeof PlayerAvatarIcon>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
