import { createRef } from 'react'

import { CaptureScreenFailureResult } from './CaptureScreenFailureResult.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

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
    resultRef: createRef<HTMLDivElement>(),
    messageRef: createRef<HTMLDivElement>(),
    actionRef: createRef<HTMLDivElement>(),
    isSavingDismissal: false,
    dismissSaveError: false,
    onRetryDismissal: () => undefined,
    onExit: () => undefined
  }
}

export const Saving: Story = {
  args: {
    resultRef: createRef<HTMLDivElement>(),
    messageRef: createRef<HTMLDivElement>(),
    actionRef: createRef<HTMLDivElement>(),
    isSavingDismissal: true,
    dismissSaveError: false,
    onRetryDismissal: () => undefined,
    onExit: () => undefined
  }
}
