import type { Meta, StoryObj } from '@storybook/react-vite'

import { GameRequestOverlay } from './GameRequestOverlay.component'

const meta = {
  title: 'Components/Main/Game/GameRequestOverlay/GameRequestOverlay',
  component: GameRequestOverlay,
  tags: ['autodocs']
} satisfies Meta<typeof GameRequestOverlay>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
