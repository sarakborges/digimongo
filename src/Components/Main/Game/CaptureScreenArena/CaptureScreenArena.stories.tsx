import type { ComponentProps } from 'react'

import type { Meta, StoryObj } from '@storybook/react-vite'

import { CaptureScreenArena } from '@/Components/Main/Game/CaptureScreenArena/CaptureScreenArena.component'

const meta = {
  title: 'Components/Main/Game/CaptureScreenArena/CaptureScreenArena',
  component: CaptureScreenArena,
  tags: ['autodocs']
} satisfies Meta<typeof CaptureScreenArena>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    arenaRef: { current: null },
    targetRef: { current: null },
    feedback: { id: 'sample-id', type: 'success' },
    hitboxWidth: 1,
    hitboxHeight: 1,
    onPointerDown: () => undefined
  } as unknown as ComponentProps<typeof CaptureScreenArena>
}
