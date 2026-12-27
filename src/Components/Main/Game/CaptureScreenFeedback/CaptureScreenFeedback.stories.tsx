import type { ComponentProps } from 'react'

import type { Meta, StoryObj } from '@storybook/react-vite'

import { CaptureScreenFeedback } from '@/Components/Main/Game/CaptureScreenFeedback/CaptureScreenFeedback.component'

const meta = {
  title: 'Components/Main/Game/CaptureScreenFeedback/CaptureScreenFeedback',
  component: CaptureScreenFeedback,
  tags: ['autodocs']
} satisfies Meta<typeof CaptureScreenFeedback>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    id: 'sample-id',
    type: 'success'
  } as unknown as ComponentProps<typeof CaptureScreenFeedback>
}
