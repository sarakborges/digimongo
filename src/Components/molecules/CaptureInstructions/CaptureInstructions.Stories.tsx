import type { Meta, StoryObj } from '@storybook/react-vite'

import { CaptureInstructions } from '@/Components/molecules/CaptureInstructions/Index'

const meta = {
  title: 'Components/molecules/CaptureInstructions',
  component: CaptureInstructions,
  tags: ['autodocs']
} satisfies Meta<typeof CaptureInstructions>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
