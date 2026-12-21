import type { ComponentProps } from 'react'

import { GameTransitionLayer } from './GameTransitionLayer.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/GameTransitionLayer/GameTransitionLayer',
  component: GameTransitionLayer,
  tags: ['autodocs']
} satisfies Meta<typeof GameTransitionLayer>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    captureFlashVisible: true,
    loadingFinished: true,
    isSavingCapture: true,
    screenTransitionKey: 1,
    levelUpLevel: 1,
    onCaptureFlashEnd: () => undefined,
    onTransitionEnd: () => undefined,
    onCloseLevelUp: () => undefined
  } as unknown as ComponentProps<typeof GameTransitionLayer>
}
