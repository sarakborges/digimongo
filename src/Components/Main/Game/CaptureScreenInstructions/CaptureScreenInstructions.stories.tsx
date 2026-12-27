import { CaptureScreenInstructions } from '@/Components/Main/Game/CaptureScreenInstructions/CaptureScreenInstructions.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title:
    'Components/Main/Game/CaptureScreenInstructions/CaptureScreenInstructions',
  component: CaptureScreenInstructions,
  tags: ['autodocs']
} satisfies Meta<typeof CaptureScreenInstructions>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
