import type { ComponentProps } from 'react'

import { GameWorldOverlay } from './GameWorldOverlay.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/GameWorldOverlay/GameWorldOverlay',
  component: GameWorldOverlay,
  tags: ['autodocs']
} satisfies Meta<typeof GameWorldOverlay>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    isMapActive: true,
    loadingFinished: true,
    error: null,
    locationReady: true,
    playerSessionReady: true,
    mapReady: true,
    pointsOfInterestReady: true,
    profileName: 'Sample value',
    experience: 1,
    toasts: [{ id: 'sample-id', message: 'Sample message' }],
    onJoystickInput: () => undefined,
    onRetryLocation: () => undefined,
    onLoadingFinished: () => undefined,
    onDismissToast: () => undefined,
    onOpenMenu: () => undefined,
    onOpenProfile: () => undefined,
    onOpenQuests: () => undefined
  } as unknown as ComponentProps<typeof GameWorldOverlay>
}
