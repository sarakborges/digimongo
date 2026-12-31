import type { ComponentProps } from 'react'

import { WorldOverlay } from './WorldOverlay.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/organisms/WorldOverlay/WorldOverlay',
  component: WorldOverlay,
  tags: ['autodocs']
} satisfies Meta<typeof WorldOverlay>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    isMapActive: true,
    toasts: [{ id: 'sample-id', message: 'Sample message' }],
    onJoystickInput: () => undefined,
    onDismissToast: () => undefined,
    onNavigate: () => undefined
  } as unknown as ComponentProps<typeof WorldOverlay>
}
