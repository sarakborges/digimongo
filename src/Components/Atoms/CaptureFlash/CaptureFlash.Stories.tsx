import { CaptureFlash } from './Index'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/atoms/CaptureFlash',
  component: CaptureFlash,
  tags: ['autodocs']
} satisfies Meta<typeof CaptureFlash>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    onAnimationEnd: () => undefined
  }
}
