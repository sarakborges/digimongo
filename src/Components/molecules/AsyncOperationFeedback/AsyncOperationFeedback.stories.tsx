import type { ComponentProps } from 'react'

import type { Meta, StoryObj } from '@storybook/react-vite'

import { AsyncOperationFeedback } from '@/Components/molecules/AsyncOperationFeedback/AsyncOperationFeedback.component'

const meta = {
  title: 'Components/molecules/AsyncOperationFeedback/AsyncOperationFeedback',
  component: AsyncOperationFeedback,
  tags: ['autodocs']
} satisfies Meta<typeof AsyncOperationFeedback>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    isSaving: false,
    errorMessage: null,
    retryLabel: 'Sample value',
    onRetry: async () => undefined
  } as unknown as ComponentProps<typeof AsyncOperationFeedback>
}
