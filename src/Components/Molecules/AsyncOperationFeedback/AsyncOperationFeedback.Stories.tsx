import { AsyncOperationFeedback } from './Index'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/molecules/AsyncOperationFeedback',
  component: AsyncOperationFeedback,
  tags: ['autodocs']
} satisfies Meta<typeof AsyncOperationFeedback>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    errorMessage: null,
    retryLabel: 'Retry',
    onRetry: async () => undefined
  }
}

export const Error: Story = {
  args: {
    errorMessage: 'Unable to save.',
    retryLabel: 'Retry',
    onRetry: async () => undefined
  }
}
