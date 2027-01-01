import type { Meta, StoryObj } from '@storybook/react-vite'

import { LoadingScreen } from '@/Components/organisms/LoadingScreen/Index'

const meta = {
  title: 'Components/organisms/LoadingScreen',
  component: LoadingScreen,
  tags: ['autodocs']
} satisfies Meta<typeof LoadingScreen>

export default meta
type Story = StoryObj<typeof meta>

export const Loading: Story = {
  args: {
    error: null,
    isReady: false,
    onRetry: () => undefined,
    onFinished: () => undefined
  }
}

export const LocationError: Story = {
  args: {
    error: 'Location permission is unavailable.',
    isReady: false,
    onRetry: () => undefined,
    onFinished: () => undefined
  }
}
