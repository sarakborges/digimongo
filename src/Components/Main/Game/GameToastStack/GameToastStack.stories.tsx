import type { ComponentProps } from 'react'

import { GameToastStack } from './GameToastStack.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/GameToastStack/GameToastStack',
  component: GameToastStack,
  tags: ['autodocs']
} satisfies Meta<typeof GameToastStack>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    toasts: [{ id: 'sample-id', message: 'Sample message' }],
    onDismiss: () => undefined
  } as unknown as ComponentProps<typeof GameToastStack>
}
