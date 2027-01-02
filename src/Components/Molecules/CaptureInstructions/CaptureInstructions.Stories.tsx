import { CaptureInstructions } from './Index'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/molecules/CaptureInstructions',
  component: CaptureInstructions,
  tags: ['autodocs']
} satisfies Meta<typeof CaptureInstructions>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
