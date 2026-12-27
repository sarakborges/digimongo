import type { ComponentProps } from 'react'

import type { Meta, StoryObj } from '@storybook/react-vite'

import { CaptureScreenFailureResult } from '@/Components/Main/Game/CaptureScreenFailureResult/CaptureScreenFailureResult.component'

const meta = {
  title:
    'Components/Main/Game/CaptureScreenFailureResult/CaptureScreenFailureResult',
  component: CaptureScreenFailureResult,
  tags: ['autodocs']
} satisfies Meta<typeof CaptureScreenFailureResult>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    resultRef: { current: null },
    messageRef: { current: null },
    actionRef: { current: null },
    isSavingDismissal: true,
    dismissSaveError: true,
    onRetryDismissal: () => undefined,
    onExit: () => undefined
  } as unknown as ComponentProps<typeof CaptureScreenFailureResult>
}
