import { GameStartupLayer } from './Index'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/organisms/GameStartupLayer',
  component: GameStartupLayer,
  tags: ['autodocs']
} satisfies Meta<typeof GameStartupLayer>

export default meta
type Story = StoryObj<typeof meta>

export const Loading: Story = {
  args: {
    status: 'loading',
    locationError: null,
    onRetry: () => undefined,
    onFinished: () => undefined
  }
}

export const LocationError: Story = {
  args: {
    status: 'loading',
    locationError: 'Location permission is unavailable.',
    onRetry: () => undefined,
    onFinished: () => undefined
  }
}

export const SessionError: Story = {
  args: {
    status: 'session-error',
    locationError: null,
    onRetry: () => undefined,
    onFinished: () => undefined
  }
}

export const Transitioning: Story = {
  args: {
    status: 'transitioning',
    locationError: null,
    onRetry: () => undefined,
    onFinished: () => undefined
  }
}
