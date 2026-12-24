import { GameScreenBackButton } from './GameScreenBackButton.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title:
    'Components/Main/Game/GameScreenBackButton/GameScreenBackButton',
  component: GameScreenBackButton,
  tags: ['autodocs']
} satisfies Meta<typeof GameScreenBackButton>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    ariaLabel: 'Close screen',
    onClick: () => undefined
  }
}
