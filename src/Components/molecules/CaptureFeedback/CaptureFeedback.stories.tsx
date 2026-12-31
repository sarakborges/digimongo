import type { ComponentProps } from 'react'

import type { Meta, StoryObj } from '@storybook/react-vite'

import { CaptureFeedback } from '@/Components/molecules/CaptureFeedback/CaptureFeedback.component'

const meta = {
  title: 'Components/molecules/CaptureFeedback',
  component: CaptureFeedback,
  tags: ['autodocs']
} satisfies Meta<typeof CaptureFeedback>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    id: 'sample-id',
    type: 'success'
  } as unknown as ComponentProps<typeof CaptureFeedback>
}
