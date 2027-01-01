import type { Meta, StoryObj } from '@storybook/react-vite'

import { CaptureFailureResult } from '@/Components/organisms/CaptureFailureResult/Index'

const meta = {
  title: 'Components/organisms/CaptureFailureResult',
  component: CaptureFailureResult,
  tags: ['autodocs']
} satisfies Meta<typeof CaptureFailureResult>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    status: 'saving',
    onRetryDismissal: () => undefined,
    onExit: () => undefined
  }
}
