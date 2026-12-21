import type { ComponentProps } from 'react'

import { LoadingScreen } from './LoadingScreen.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/LoadingScreen/LoadingScreen',
  component: LoadingScreen,
  tags: ['autodocs']
} satisfies Meta<typeof LoadingScreen>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    error: null,
    locationReady: true,
    playerSessionReady: true,
    mapReady: true,
    pointsOfInterestReady: true,
    onRetry: () => undefined,
    onFinished: () => undefined
  } as unknown as ComponentProps<typeof LoadingScreen>
}
