import type { Meta, StoryObj } from '@storybook/react-vite'

import { AsyncOperationFeedback } from '@/Components/molecules/AsyncOperationFeedback/Index'

const meta = {
  title: 'Components/molecules/AsyncOperationFeedback',
  component: AsyncOperationFeedback,
  tags: ['autodocs']
} satisfies Meta<typeof AsyncOperationFeedback>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    isSaving: false,
    errorMessage: null,
    retryLabel: 'Retry',
    onRetry: async () => undefined
  }
}

export const Saving: Story = {
  args: {
    isSaving: true,
    errorMessage: null,
    retryLabel: 'Retry',
    onRetry: async () => undefined
  }
}

export const Error: Story = {
  args: {
    isSaving: false,
    errorMessage: 'Unable to save.',
    retryLabel: 'Retry',
    onRetry: async () => undefined
  }
}
