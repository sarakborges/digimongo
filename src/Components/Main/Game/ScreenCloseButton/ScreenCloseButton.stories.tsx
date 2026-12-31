import { ScreenCloseButton } from './ScreenCloseButton.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/ScreenCloseButton',
  component: ScreenCloseButton,
  tags: ['autodocs']
} satisfies Meta<typeof ScreenCloseButton>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    ariaLabel: 'Close screen',
    onClick: () => undefined
  }
}
