import { GameWorkInProgress } from './GameWorkInProgress.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/GameWorkInProgress/GameWorkInProgress',
  component: GameWorkInProgress,
  tags: ['autodocs']
} satisfies Meta<typeof GameWorkInProgress>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
